import React from 'react';
import type { PeriodInfo } from '../../types';

type Season = 'chanukah' | 'omer' | 'sukkot' | 'pesach';

interface SeasonalAccentProps {
  season: Season | null;
  className?: string;
}

export function getSeasonFromPeriods(periods: PeriodInfo | null): Season | null {
  if (!periods) return null;
  if (periods.chanukahCandle) return 'chanukah';
  if (periods.omer) return 'omer';
  if (periods.cholHamoed?.festival === 'sukkot') return 'sukkot';
  if (periods.cholHamoed?.festival === 'pesach') return 'pesach';
  return null;
}

const MenorahSvg = () => (
  <svg viewBox="0 0 80 80" fill="currentColor" aria-hidden="true">
    {/* Base */}
    <rect x={30} y={70} width={20} height={6} rx={2} />
    {/* Central shaft */}
    <line x1={40} y1={20} x2={40} y2={70} stroke="currentColor" strokeWidth={3} />
    {/* Branches */}
    <path d="M15 20 Q15 50 40 50" fill="none" stroke="currentColor" strokeWidth={2} />
    <path d="M65 20 Q65 50 40 50" fill="none" stroke="currentColor" strokeWidth={2} />
    <path d="M22 20 Q22 45 40 45" fill="none" stroke="currentColor" strokeWidth={2} />
    <path d="M58 20 Q58 45 40 45" fill="none" stroke="currentColor" strokeWidth={2} />
    <path d="M29 20 Q29 40 40 40" fill="none" stroke="currentColor" strokeWidth={2} />
    <path d="M51 20 Q51 40 40 40" fill="none" stroke="currentColor" strokeWidth={2} />
    {/* Flames */}
    {[15, 22, 29, 36, 40, 44, 51, 58, 65].map((x, i) => (
      <ellipse key={i} cx={x} cy={17} rx={2} ry={4} opacity={0.7} />
    ))}
  </svg>
);

const WheatSvg = () => (
  <svg viewBox="0 0 80 80" fill="currentColor" aria-hidden="true">
    {/* Wheat sheaf / omer */}
    <line x1={40} y1={15} x2={40} y2={75} stroke="currentColor" strokeWidth={2} />
    <line x1={30} y1={20} x2={35} y2={75} stroke="currentColor" strokeWidth={1.5} />
    <line x1={50} y1={20} x2={45} y2={75} stroke="currentColor" strokeWidth={1.5} />
    {/* Kernels */}
    {[20, 28, 36, 44, 52].map((y, i) => (
      <g key={i}>
        <ellipse cx={38} cy={y} rx={3} ry={5} transform={`rotate(-15 38 ${y})`} opacity={0.6} />
        <ellipse cx={42} cy={y} rx={3} ry={5} transform={`rotate(15 42 ${y})`} opacity={0.6} />
      </g>
    ))}
  </svg>
);

const LulavSvg = () => (
  <svg viewBox="0 0 80 80" fill="currentColor" aria-hidden="true">
    {/* Lulav */}
    <line x1={40} y1={5} x2={40} y2={75} stroke="currentColor" strokeWidth={2} />
    {/* Leaves */}
    {[15, 25, 35, 45, 55].map((y, i) => (
      <g key={i}>
        <path d={`M40 ${y} Q32 ${y - 5} 28 ${y - 8}`} fill="none" stroke="currentColor" strokeWidth={1.5} />
        <path d={`M40 ${y} Q48 ${y - 5} 52 ${y - 8}`} fill="none" stroke="currentColor" strokeWidth={1.5} />
      </g>
    ))}
    {/* Etrog */}
    <ellipse cx={25} cy={68} rx={7} ry={9} opacity={0.4} />
  </svg>
);

const MatzahSvg = () => (
  <svg viewBox="0 0 80 80" fill="currentColor" aria-hidden="true">
    {/* Matzah - rounded square with score lines */}
    <rect x={10} y={15} width={60} height={50} rx={8} opacity={0.3} />
    {/* Score lines */}
    <line x1={15} y1={30} x2={65} y2={30} stroke="currentColor" strokeWidth={1} opacity={0.4} />
    <line x1={15} y1={45} x2={65} y2={45} stroke="currentColor" strokeWidth={1} opacity={0.4} />
    {/* Perforations */}
    {[25, 37.5, 50].map((y) =>
      [22, 34, 46, 58].map((x, i) => (
        <circle key={`${y}-${i}`} cx={x} cy={y} r={1.5} opacity={0.3} />
      ))
    )}
  </svg>
);

const seasonComponents: Record<Season, React.FC> = {
  chanukah: MenorahSvg,
  omer: WheatSvg,
  sukkot: LulavSvg,
  pesach: MatzahSvg,
};

export const SeasonalAccent: React.FC<SeasonalAccentProps> = ({ season, className }) => {
  if (!season) return null;
  const Component = seasonComponents[season];
  return (
    <div className={`opacity-[0.08] ${className ?? ''}`} aria-hidden="true">
      <Component />
    </div>
  );
};
