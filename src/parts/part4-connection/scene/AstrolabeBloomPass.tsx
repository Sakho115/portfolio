import React from 'react';
import { EffectComposer, Bloom } from '@react-three/postprocessing';

/**
 * Isolated HIGH-tier selective bloom pass so MEDIUM-tier devices never download
 * or parse @react-three/postprocessing and postprocessing shader passes.
 */
export const AstrolabeBloomPass: React.FC = () => {
  return (
    <EffectComposer multisampling={0}>
      <Bloom
        mipmapBlur
        luminanceThreshold={1.0}
        luminanceSmoothing={0.25}
        intensity={0.48}
      />
    </EffectComposer>
  );
};

export default AstrolabeBloomPass;
