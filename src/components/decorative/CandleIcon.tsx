import React from 'react';

interface CandleIconProps {
  count?: number;
  className?: string;
}

export const CandleIcon: React.FC<CandleIconProps> = ({ count = 2, className }) => {
  const candleWidth = 6;
  const gap = 4;
  const totalWidth = count * candleWidth + (count - 1) * gap;
  const padding = 4;
  const viewWidth = totalWidth + padding * 2;
  const viewHeight = 40;

  return (
    <svg
      width={viewWidth}
      height={viewHeight}
      viewBox={`0 0 ${viewWidth} ${viewHeight}`}
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      {Array.from({ length: count }, (_, i) => {
        const x = padding + i * (candleWidth + gap);
        return (
          <g key={i}>
            {/* Candle body */}
            <rect x={x} y={18} width={candleWidth} height={18} rx={1} opacity={0.7} />
            {/* Flame (teardrop) */}
            <path
              d={`M${x + candleWidth / 2} 6 Q${x + candleWidth / 2 + 3} 12 ${x + candleWidth / 2} 18 Q${x + candleWidth / 2 - 3} 12 ${x + candleWidth / 2} 6z`}
              className="candle-flame"
              style={{ animationDelay: `${i * 0.7}s` }}
              opacity={0.9}
            />
          </g>
        );
      })}
    </svg>
  );
};
