import React from 'react';
import type { NextZmanInfo } from '../hooks/useNextZman';

interface NextZmanProps {
  nextZman: NextZmanInfo | null;
}

export const NextZman: React.FC<NextZmanProps> = ({ nextZman }) => {
  if (!nextZman) return null;

  return (
    <div
      className="border border-accent/40 rounded-sm flex justify-between items-center bg-accent/[0.06]"
      style={{ padding: '0.75rem 1rem' }}
    >
      <div className="flex items-center gap-3">
        <span
          className="inline-block w-3 h-3 rounded-full bg-accent"
          style={{ animation: 'next-zman-pulse 4s ease-in-out infinite' }}
        />
        <span className="font-display-he text-primary" style={{ fontSize: '24px' }}>
          {nextZman.zman.nameHe}
        </span>
      </div>
      <div className="font-zmanim-num text-accent" style={{ fontSize: '28px' }}>
        {nextZman.remainingFormatted}
      </div>
    </div>
  );
};
