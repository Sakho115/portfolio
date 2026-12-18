import React from 'react';
import { AbsoluteFill, Img, staticFile } from 'remotion';
import { CinematicCamera } from './components/Camera/CinematicCamera';
import { LivingAtmosphere } from './components/Environment/LivingAtmosphere';
import { LaptopTerminal } from './components/Environment/LaptopTerminal';
import { CharacterDetailOverlay } from './components/Character/CharacterDetailOverlay';
import { CardFlourish } from './components/Cardistry/CardFlourish';
import { ColorGrade } from './components/Cinematics/ColorGrade';
import { FilmGrain } from './components/Cinematics/FilmGrain';

export const SakhoCinematicIntro: React.FC = () => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: '#0a0c10',
        overflow: 'hidden',
        userSelect: 'none',
      }}
    >
      {/* Cinematic Camera Dolly & Pan Container */}
      <CinematicCamera>
        {/* Layer 1: High-Definition Painterly Anime Base Matte */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            width: 1920,
            height: 1080,
          }}
        >
          <Img
            src={staticFile('assets/sakho-anime-scene.jpg')}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
          />
        </div>

        {/* Layer 2: Volumetric Sunbeams & Sunlit Dust Particles */}
        <LivingAtmosphere />

        {/* Layer 3: Character Facial Details (Glasses Sheen & Eye Blinks) */}
        <CharacterDetailOverlay />

        {/* Layer 4: Glowing Terminal Display on Laptop Screen */}
        <LaptopTerminal />

        {/* Layer 5: Cardistry Flourish System (Positioned at Sakho's Hand on Desk) */}
        <CardFlourish baseX={745} baseY={880} />
      </CinematicCamera>

      {/* Optical Overlays */}
      <ColorGrade />
      <FilmGrain />
    </AbsoluteFill>
  );
};
