import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export const LaptopTerminal: React.FC = () => {
  const frame = useCurrentFrame();

  // Terminal cursor blink
  const cursorBlink = Math.floor(frame / 14) % 2 === 0;

  // Luminous screen glow breathing
  const screenGlow = interpolate(
    Math.sin(frame * 0.06),
    [-1, 1],
    [0.88, 1.12]
  );

  return (
    <div
      style={{
        position: 'absolute',
        left: 422,
        top: 572,
        width: 278,
        height: 195,
        transform: 'rotate(1.2deg) skewX(-1.5deg)',
        borderRadius: 4,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
    >
      {/* Semi-translucent screen tint with screen blend mode for seamless optical integration */}
      <div
        style={{
          width: '100%',
          height: '100%',
          backgroundColor: 'rgba(9, 12, 18, 0.72)',
          border: '1px solid rgba(56, 189, 248, 0.4)',
          boxShadow: `inset 0 0 25px rgba(56, 189, 248, ${0.15 * screenGlow}), 0 0 ${16 * screenGlow}px rgba(56, 189, 248, 0.35)`,
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
          padding: '7px 9px',
          fontFamily: 'monospace',
          position: 'relative',
        }}
      >
        {/* Terminal Header Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 5,
            paddingBottom: 5,
            borderBottom: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <div style={{ width: 5.5, height: 5.5, borderRadius: '50%', backgroundColor: '#ef4444' }} />
          <div style={{ width: 5.5, height: 5.5, borderRadius: '50%', backgroundColor: '#eab308' }} />
          <div style={{ width: 5.5, height: 5.5, borderRadius: '50%', backgroundColor: '#22c55e' }} />
          <span style={{ fontSize: 7, color: 'rgba(255,255,255,0.45)', marginLeft: 6 }}>
            sakho@core:~/portfolio
          </span>
        </div>

        {/* Terminal Body */}
        <div style={{ marginTop: 7, display: 'flex', flexDirection: 'column', gap: 3.5 }}>
          <div style={{ fontSize: 7.2, color: '#38bdf8', fontWeight: 600 }}>
            system: identity verified [200 OK]
          </div>
          <div style={{ fontSize: 7.2, color: '#4ade80' }}>
            sakho@core:~$ ./init --cinematic
          </div>

          {/* SAKHO115 Hero Glow Signature */}
          <div
            style={{
              marginTop: 5,
              padding: '6px 8px',
              backgroundColor: 'rgba(14, 165, 233, 0.16)',
              border: '1px solid rgba(56, 189, 248, 0.5)',
              borderRadius: 3,
            }}
          >
            <div
              style={{
                fontSize: 14.5,
                fontWeight: 900,
                color: '#ffffff',
                letterSpacing: 2,
                fontFamily: 'sans-serif',
                textShadow: '0 0 8px rgba(255,255,255,0.6), 0 0 16px rgba(56,189,248,0.5)',
              }}
            >
              SAKHO115
            </div>
            <div
              style={{
                fontSize: 7.5,
                fontWeight: 700,
                color: '#f43f5e',
                letterSpacing: 1.2,
                textShadow: '0 0 6px rgba(244,63,94,0.6)',
              }}
            >
              SKELETON, BLOOD & ROSES
            </div>
          </div>

          {/* Status line & Cursor */}
          <div
            style={{
              marginTop: 5,
              fontSize: 7.2,
              color: '#38bdf8',
              display: 'flex',
              alignItems: 'center',
              gap: 4,
            }}
          >
            <span>status: sequence ready</span>
            {cursorBlink && (
              <span
                style={{
                  display: 'inline-block',
                  width: 5,
                  height: 9,
                  backgroundColor: '#38bdf8',
                  boxShadow: '0 0 6px #38bdf8',
                }}
              />
            )}
          </div>
        </div>

        {/* Subtle Specular Glass Sheen */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0) 55%)',
            pointerEvents: 'none',
          }}
        />
      </div>
    </div>
  );
};
