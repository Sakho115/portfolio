import {
  Bloom,
  EffectComposer,
  Noise,
  Vignette,
} from '@react-three/postprocessing';
import { BlendFunction } from 'postprocessing';
import { OBSERVATORY_MOOD } from '../lib/config';

/**
 * Restrained selective postprocessing for HIGH desktop capability tiers.
 * High luminanceThreshold (0.72) ensures only active neural sparks and crown ruby highlights
 * bloom subtly while aged bone (#D5C5A5) and antique gold (#B08A42) stay sharp.
 */
export function PostProcessing() {
  const { post } = OBSERVATORY_MOOD;

  return (
    <EffectComposer multisampling={0}>
      <Bloom
        intensity={post.bloomIntensity}
        luminanceThreshold={post.bloomThreshold}
        luminanceSmoothing={0.45}
        radius={post.bloomRadius}
        mipmapBlur
      />
      <Noise opacity={post.grain} premultiply />
      <Vignette
        offset={0.28}
        darkness={post.vignetteDarkness}
        blendFunction={BlendFunction.NORMAL}
      />
    </EffectComposer>
  );
}

export default PostProcessing;
