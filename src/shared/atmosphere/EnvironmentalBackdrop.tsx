import React from 'react';
import { PART1_ASSETS } from '../assets/AssetLoader';

export type BackdropMood =
  | 'human-atelier'
  | 'human-library'
  | 'human-gallery'
  | 'human-mind'
  | 'skeleton-cathedral'
  | 'skeleton-vault'
  | 'skeleton-codex'
  | 'skeleton-laboratory'
  | 'convergence-horizon';

export interface EnvironmentalBackdropProps {
  mood: BackdropMood;
}

/**
 * Shared art-directed chapter environment compositor.
 * Ensures every section possesses distinct environmental depth, architectural silhouette,
 * or directional sunlight/moonlight rather than flat empty fills, while maintaining high contrast.
 */
export const EnvironmentalBackdrop: React.FC<EnvironmentalBackdropProps> = ({ mood }) => {
  switch (mood) {
    case 'human-atelier':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <div
            className="absolute -top-28 -right-24 w-[48rem] h-[48rem] opacity-55"
            style={{
              background:
                'radial-gradient(circle at 60% 35%, rgba(255, 224, 166, 0.5) 0%, rgba(232, 219, 199, 0.16) 46%, transparent 74%)',
            }}
          />
          <img
            src={PART1_ASSETS.artwork.gothicArch.src}
            alt=""
            loading="lazy"
            className="hidden lg:block absolute -left-16 bottom-0 w-96 h-[75%] object-cover object-right opacity-[0.14] mix-blend-multiply"
            style={{
              maskImage: 'linear-gradient(to right, rgba(0,0,0,0.85) 25%, transparent 96%)',
              WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,0.85) 25%, transparent 96%)',
            }}
          />
        </div>
      );

    case 'human-library':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <div
            className="absolute inset-0 opacity-70"
            style={{
              background:
                'linear-gradient(180deg, rgba(232,219,199,0.45) 0%, rgba(249,244,233,0.12) 45%, rgba(212,183,159,0.28) 100%)',
            }}
          />
          <div
            className="hidden md:block absolute right-0 top-12 w-[34rem] h-[34rem] opacity-30"
            style={{
              background:
                'radial-gradient(circle, rgba(122, 30, 32, 0.16) 0%, rgba(212, 183, 159, 0) 68%)',
            }}
          />
        </div>
      );

    case 'human-gallery':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 18% 18%, rgba(255, 234, 196, 0.42) 0%, transparent 52%), radial-gradient(ellipse at 86% 78%, rgba(122, 30, 32, 0.07) 0%, transparent 56%)',
            }}
          />
          <img
            src={PART1_ASSETS.artwork.botanicalRoses.src}
            alt=""
            loading="lazy"
            className="hidden lg:block absolute -right-12 top-10 w-64 h-64 object-contain opacity-[0.14] rotate-12 mix-blend-multiply"
          />
        </div>
      );

    case 'human-mind':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 45%, rgba(232, 219, 199, 0.6) 0%, rgba(249, 244, 233, 0.1) 62%, rgba(212, 183, 159, 0.3) 100%)',
            }}
          />
          <img
            src={PART1_ASSETS.artwork.gothicArch.src}
            alt=""
            loading="lazy"
            className="hidden lg:block absolute right-0 bottom-0 w-80 h-full object-cover opacity-[0.1] mix-blend-multiply"
            style={{
              maskImage: 'linear-gradient(to left, rgba(0,0,0,0.85) 18%, transparent 92%)',
              WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,0.85) 18%, transparent 92%)',
            }}
          />
        </div>
      );

    case 'skeleton-cathedral':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <img
            src={PART1_ASSETS.artwork.darkRuinsBackdrop.src}
            alt=""
            className="w-full h-full object-cover opacity-35 scale-[1.04]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 72% 24%, rgba(122, 30, 32, 0.34) 0%, rgba(11, 11, 11, 0.8) 54%, #0B0B0B 95%)',
            }}
          />
          <div className="absolute inset-0 sakho-obsidian-mist" />
        </div>
      );

    case 'skeleton-vault':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <img
            src={PART1_ASSETS.artwork.gothicArch.src}
            alt=""
            loading="lazy"
            className="hidden lg:block absolute right-0 top-0 w-[30rem] h-full object-cover opacity-[0.07] invert"
            style={{
              maskImage: 'linear-gradient(to left, rgba(0,0,0,0.85) 15%, transparent 95%)',
              WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,0.85) 15%, transparent 95%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 20% 25%, rgba(122, 30, 32, 0.14) 0%, transparent 55%), radial-gradient(ellipse at 82% 85%, rgba(43, 17, 19, 0.4) 0%, transparent 52%)',
            }}
          />
        </div>
      );

    case 'skeleton-codex':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <img
            src={PART1_ASSETS.artwork.darkRuinsBackdrop.src}
            alt=""
            loading="lazy"
            className="w-full h-full object-cover opacity-[0.14]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, #0B0B0B 0%, rgba(16, 10, 11, 0.86) 45%, #0B0B0B 100%)',
            }}
          />
        </div>
      );

    case 'skeleton-laboratory':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <img
            src={PART1_ASSETS.artwork.skeletonWorldPortrait.src}
            alt=""
            loading="lazy"
            className="hidden lg:block absolute -right-12 bottom-0 h-[85%] w-auto object-cover opacity-[0.13]"
            style={{
              maskImage: 'linear-gradient(to left, rgba(0,0,0,0.85) 20%, transparent 90%)',
              WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,0.85) 20%, transparent 90%)',
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 22% 50%, rgba(56, 189, 248, 0.04) 0%, transparent 40%), linear-gradient(180deg, rgba(11,11,11,0.92) 0%, rgba(26,15,15,0.65) 55%, #0B0B0B 100%)',
            }}
          />
        </div>
      );

    case 'convergence-horizon':
      return (
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
          <div
            className="hidden lg:block absolute inset-y-0 left-0 w-1/2 opacity-30"
            style={{
              background:
                'radial-gradient(circle at 25% 40%, rgba(232, 219, 199, 0.25) 0%, transparent 65%)',
            }}
          />
          <div
            className="hidden lg:block absolute inset-y-0 right-0 w-1/2 opacity-35"
            style={{
              background:
                'radial-gradient(circle at 75% 40%, rgba(122, 30, 32, 0.26) 0%, transparent 65%)',
            }}
          />
          <img
            src={PART1_ASSETS.artwork.botanicalRoses.src}
            alt=""
            loading="lazy"
            className="hidden lg:block absolute -left-14 bottom-4 w-52 h-52 object-contain opacity-[0.14] pointer-events-none"
          />
        </div>
      );
  }
};
