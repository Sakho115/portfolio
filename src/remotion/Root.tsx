import React from 'react';
import { Composition } from 'remotion';
import { SakhoCinematicIntro } from './SakhoCinematicIntro';

export const Root: React.FC = () => {
  return (
    <Composition
      id="SakhoCinematicIntro"
      component={SakhoCinematicIntro}
      durationInFrames={180}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{}}
    />
  );
};
