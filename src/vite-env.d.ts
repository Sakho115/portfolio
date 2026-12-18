/// <reference types="vite/client" />
/// <reference types="vite-plugin-glsl/ext" />

declare module 'howler' {
  export interface HowlOptions {
    src: string | string[];
    volume?: number;
    loop?: boolean;
    html5?: boolean;
    autoplay?: boolean;
    mute?: boolean;
    rate?: number;
    onload?: () => void;
    onloaderror?: (id: number, error: unknown) => void;
    onend?: (id: number) => void;
  }

  export class Howl {
    constructor(options: HowlOptions);
    play(sprite?: string): number;
    pause(id?: number): this;
    stop(id?: number): this;
    mute(muted: boolean, id?: number): this;
    volume(): number;
    volume(vol: number, id?: number): this;
    fade(from: number, to: number, duration: number, id?: number): this;
    rate(rate: number, id?: number): this;
    playing(id?: number): boolean;
    unload(): void;
  }

  export const Howler: {
    mute(muted: boolean): void;
    volume(vol?: number): number;
    ctx?: AudioContext;
  };
}
