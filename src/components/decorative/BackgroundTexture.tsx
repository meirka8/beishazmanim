import React from 'react';

export const BackgroundTexture: React.FC = () => (
  <div
    className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]"
    aria-hidden="true"
    style={{ animation: 'bg-texture-drift 120s linear infinite' }}
  >
    <svg width="100%" height="100%">
      <filter id="noise">
        <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
      </filter>
      <rect width="100%" height="100%" filter="url(#noise)" />
    </svg>
  </div>
);
