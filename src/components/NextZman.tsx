import React from 'react';
import type { NextZmanInfo } from '../hooks/useNextZman';

interface NextZmanProps {
  nextZman: NextZmanInfo | null;
}

export const NextZman: React.FC<NextZmanProps> = ({ nextZman }) => {
  if (!nextZman) return null;

  return (
    <div className="bg-accent/10 border border-accent/30 rounded-xl p-4 flex justify-between items-center">
      <div className="flex items-center gap-3">
        <span className="inline-block w-3 h-3 rounded-full bg-accent" style={{ animation: 'next-zman-pulse 4s ease-in-out infinite' }} />
        <span className="text-2xl font-bold text-primary">{nextZman.zman.nameHe}</span>
      </div>
      <div className="text-2xl font-bold text-accent tabular-nums">
        {nextZman.remainingFormatted}
      </div>
    </div>
  );
};
