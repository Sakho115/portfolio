import { useCallback, useEffect, useState } from 'react';
import type { Howl as HowlInstance } from 'howler';

export type SoundWorldMode = 'human' | 'skeleton';

const STORAGE_KEY = 'sakho115-audio-preference';

function encodeWavDataUri(samples: Float32Array, sampleRate = 22050): string {
  const buffer = new ArrayBuffer(44 + samples.length * 2);
  const view = new DataView(buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + samples.length * 2, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM
  view.setUint16(20, 1, true);
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * 2, true);
  view.setUint16(32, 2, true);
  view.setUint16(34, 16, true);
  writeStr(36, 'data');
  view.setUint32(40, samples.length * 2, true);

  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  const blob = new Blob([buffer], { type: 'audio/wav' });
  return URL.createObjectURL(blob);
}

/**
 * Generates seamless 4-second ambient harmonic loop tailored to Human (warm open chord)
 * or Skeleton (cathedral void wind & deep sub-drone).
 */
function buildAmbientLoopUri(mode: SoundWorldMode): string {
  const sr = 22050;
  const dur = 4.0;
  const len = Math.floor(sr * dur);
  const out = new Float32Array(len);

  const freqs =
    mode === 'human'
      ? [110.0, 164.81, 220.0, 277.18, 329.63] // Warm A-major9 room resonance
      : [55.0, 82.41, 123.47, 164.81]; // Deep obsidian cathedral fifths

  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const phaseLoop = (t / dur) * Math.PI * 2;
    const swell = 0.78 + 0.22 * Math.sin(phaseLoop);

    let sum = 0;
    for (let f = 0; f < freqs.length; f++) {
      // Integer multiples ensure seamless zero-click loop boundaries
      const cycles = Math.round(freqs[f] * dur);
      const exactFreq = cycles / dur;
      const detune = Math.sin(phaseLoop * (f + 1)) * 0.15;
      sum += Math.sin(2 * Math.PI * exactFreq * t + detune) / (freqs.length * (1 + f * 0.35));
    }

    // Add gentle wind shimmer for Skeleton Cathedral atmosphere
    const noiseMod =
      mode === 'skeleton'
        ? Math.sin(t * 97.3) * Math.cos(t * 211.7) * (0.045 + 0.025 * Math.sin(phaseLoop * 2))
        : Math.sin(t * 143.1) * 0.012;

    out[i] = (sum * 0.38 + noiseMod) * swell;
  }

  return encodeWavDataUri(out, sr);
}

function buildPluckUri(freq: number): string {
  const sr = 22050;
  const dur = 1.2;
  const len = Math.floor(sr * dur);
  const out = new Float32Array(len);

  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const attack = Math.min(1, t / 0.012);
    const decay = Math.exp(-t * 4.4);
    const tone =
      Math.sin(2 * Math.PI * freq * t) * 0.65 +
      Math.sin(2 * Math.PI * freq * 2 * t) * 0.22 * Math.exp(-t * 7) +
      Math.sin(2 * Math.PI * freq * 3 * t) * 0.1 * Math.exp(-t * 11);
    out[i] = tone * attack * decay * 0.42;
  }

  return encodeWavDataUri(out, sr);
}

function buildTransitionSweepUri(kind: 'burn' | 'ash-dissolve'): string {
  const sr = 22050;
  const dur = 1.65;
  const len = Math.floor(sr * dur);
  const out = new Float32Array(len);

  for (let i = 0; i < len; i++) {
    const t = i / sr;
    const norm = t / dur;
    const env = Math.sin(norm * Math.PI);
    const baseFreq = kind === 'burn' ? 92 - norm * 34 : 74 + norm * 146;
    const carrier = Math.sin(2 * Math.PI * baseFreq * t);
    const texture = Math.sin(t * (kind === 'burn' ? 377 : 541)) * Math.cos(t * 193);
    out[i] = (carrier * 0.22 + texture * 0.16) * env * 0.5;
  }

  return encodeWavDataUri(out, sr);
}

const GUITAR_STRING_FREQS = [82.41, 110.0, 146.83, 196.0, 246.94, 329.63];

class SakhoAudioDirector {
  private enabled = false;
  private currentWorld: SoundWorldMode = 'human';
  private initialized = false;
  private humanHowl: HowlInstance | null = null;
  private skeletonHowl: HowlInstance | null = null;
  private pluckHowls: HowlInstance[] = [];
  private burnHowl: HowlInstance | null = null;
  private ashHowl: HowlInstance | null = null;
  private objectUrls: string[] = [];
  private listeners = new Set<(enabled: boolean) => void>();

  public isEnabled(): boolean {
    return this.enabled;
  }

  public hasSavedPreference(): boolean {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem(STORAGE_KEY) === 'on';
  }

  public subscribe(listener: (enabled: boolean) => void): () => void {
    this.listeners.add(listener);
    listener(this.enabled);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach((fn) => fn(this.enabled));
  }

  private async ensureLoaded(): Promise<void> {
    if (this.initialized) return;
    this.initialized = true;

    const { Howl } = await import('howler');

    const humanUrl = buildAmbientLoopUri('human');
    const skeletonUrl = buildAmbientLoopUri('skeleton');
    const burnUrl = buildTransitionSweepUri('burn');
    const ashUrl = buildTransitionSweepUri('ash-dissolve');
    const pluckUrls = GUITAR_STRING_FREQS.map((f) => buildPluckUri(f));

    this.objectUrls.push(humanUrl, skeletonUrl, burnUrl, ashUrl, ...pluckUrls);

    this.humanHowl = new Howl({ src: [humanUrl], loop: true, volume: 0, html5: false });
    this.skeletonHowl = new Howl({ src: [skeletonUrl], loop: true, volume: 0, html5: false });
    this.burnHowl = new Howl({ src: [burnUrl], loop: false, volume: 0.28, html5: false });
    this.ashHowl = new Howl({ src: [ashUrl], loop: false, volume: 0.26, html5: false });
    this.pluckHowls = pluckUrls.map(
      (u) => new Howl({ src: [u], loop: false, volume: 0.24, html5: false })
    );
  }

  public async toggle(world?: SoundWorldMode): Promise<boolean> {
    if (world) this.currentWorld = world;
    if (this.enabled) {
      this.disable();
      return false;
    }
    await this.enable(this.currentWorld);
    return true;
  }

  public async enable(world: SoundWorldMode = this.currentWorld): Promise<void> {
    this.currentWorld = world;
    this.enabled = true;
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, 'on');
    }
    this.notify();

    await this.ensureLoaded();
    if (!this.enabled) return;

    this.syncWorldAmbience(this.currentWorld);
  }

  public disable(): void {
    this.enabled = false;
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, 'off');
    }
    if (this.humanHowl) {
      this.humanHowl.fade(this.humanHowl.volume(), 0, 420);
      setTimeout(() => {
        if (!this.enabled) this.humanHowl?.pause();
      }, 450);
    }
    if (this.skeletonHowl) {
      this.skeletonHowl.fade(this.skeletonHowl.volume(), 0, 420);
      setTimeout(() => {
        if (!this.enabled) this.skeletonHowl?.pause();
      }, 450);
    }
    this.notify();
  }

  public syncWorldAmbience(world: SoundWorldMode): void {
    this.currentWorld = world;
    if (!this.enabled || !this.initialized) return;

    const targetHuman = world === 'human' ? 0.34 : 0;
    const targetSkeleton = world === 'skeleton' ? 0.36 : 0;

    if (this.humanHowl) {
      if (targetHuman > 0 && !this.humanHowl.playing()) this.humanHowl.play();
      this.humanHowl.fade(this.humanHowl.volume(), targetHuman, 950);
    }

    if (this.skeletonHowl) {
      if (targetSkeleton > 0 && !this.skeletonHowl.playing()) this.skeletonHowl.play();
      this.skeletonHowl.fade(this.skeletonHowl.volume(), targetSkeleton, 950);
    }
  }

  public playStringPluck(stringIndex: number): void {
    if (!this.enabled || !this.initialized) return;
    const idx = ((stringIndex % this.pluckHowls.length) + this.pluckHowls.length) % this.pluckHowls.length;
    this.pluckHowls[idx]?.play();
  }

  public playTransitionCue(kind: 'burn' | 'ash-dissolve'): void {
    if (!this.enabled || !this.initialized) return;
    if (kind === 'burn') {
      this.burnHowl?.play();
    } else {
      this.ashHowl?.play();
    }
  }
}

export const audioDirector = new SakhoAudioDirector();

export function useAudioDirector(worldMode?: SoundWorldMode) {
  const [enabled, setEnabled] = useState(audioDirector.isEnabled());

  useEffect(() => audioDirector.subscribe(setEnabled), []);

  useEffect(() => {
    if (worldMode) {
      audioDirector.syncWorldAmbience(worldMode);
    }
  }, [worldMode]);

  const toggle = useCallback(() => {
    void audioDirector.toggle(worldMode);
  }, [worldMode]);

  const pluckString = useCallback((idx: number) => {
    audioDirector.playStringPluck(idx);
  }, []);

  return {
    audioEnabled: enabled,
    toggleAudio: toggle,
    pluckString,
  };
}
