import * as THREE from 'three';
import { OBSERVATORY_COLORS, OBSERVATORY_MOOD, RENDER_CONFIG } from './config';

export interface SharedUniforms {
  uTime: { value: number };
  uCascadeTime: { value: number };
  uPointer: { value: THREE.Vector2 };
  uAspect: { value: number };

  uDriftScale: { value: number };
  uDriftAmp: { value: number };
  uDriftSpeed: { value: number };

  uPointerRadius: { value: number };
  uPointerBrightness: { value: number };
  uPointerAttraction: { value: number };

  uCascadeStep: { value: number };
  uCascadeWidth: { value: number };
  uCascadeBrightness: { value: number };

  uFogNear: { value: number };
  uFogFar: { value: number };

  uColorBone: { value: THREE.Color };
  uColorOuter: { value: THREE.Color };
  uColorAccent: { value: THREE.Color };
  uColorSignalBlue: { value: THREE.Color };
  uColorGold: { value: THREE.Color };
  uColorDarkGold: { value: THREE.Color };
  uBlueSignalRatio: { value: number };

  uActiveRegion: { value: number };
  uRegionMix: { value: number };
  uCrownPulse: { value: number };
  uEyeGlow: { value: number };
  uCrownOffset: { value: THREE.Vector3 };
}

export function createSharedUniforms(): SharedUniforms {
  return {
    uTime: { value: 0 },
    uCascadeTime: { value: 0 },
    uPointer: { value: new THREE.Vector2(999, 999) },
    uAspect: { value: 1 },

    uDriftScale: { value: OBSERVATORY_MOOD.drift.scale },
    uDriftAmp: { value: OBSERVATORY_MOOD.drift.amplitude },
    uDriftSpeed: { value: OBSERVATORY_MOOD.drift.speed },

    uPointerRadius: { value: OBSERVATORY_MOOD.pointer.radius },
    uPointerBrightness: { value: OBSERVATORY_MOOD.pointer.brightness },
    uPointerAttraction: { value: OBSERVATORY_MOOD.pointer.attraction },

    uCascadeStep: { value: OBSERVATORY_MOOD.cascade.step },
    uCascadeWidth: { value: OBSERVATORY_MOOD.cascade.width },
    uCascadeBrightness: { value: OBSERVATORY_MOOD.cascade.brightness },

    uFogNear: { value: RENDER_CONFIG.fogNear },
    uFogFar: { value: RENDER_CONFIG.fogFar },

    uColorBone: { value: new THREE.Color(OBSERVATORY_COLORS.boneHighlight) },
    uColorOuter: { value: new THREE.Color(OBSERVATORY_COLORS.crimson) },
    uColorAccent: { value: new THREE.Color(OBSERVATORY_COLORS.brightCrimson) },
    uColorSignalBlue: { value: new THREE.Color(OBSERVATORY_COLORS.signalBlue) },
    uColorGold: { value: new THREE.Color(OBSERVATORY_COLORS.antiqueGold) },
    uColorDarkGold: { value: new THREE.Color(OBSERVATORY_COLORS.darkGold) },
    uBlueSignalRatio: { value: OBSERVATORY_MOOD.signal.blueRatio },

    uActiveRegion: { value: -1.0 },
    uRegionMix: { value: 0.0 },
    uCrownPulse: { value: 0.0 },
    uEyeGlow: { value: 0.0 },
    uCrownOffset: { value: new THREE.Vector3(0, 0, 0) },
  };
}
