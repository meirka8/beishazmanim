import React from 'react';

interface TorahFinialsProps {
  side: 'left' | 'right';
  className?: string;
}

export const TorahFinials: React.FC<TorahFinialsProps> = ({ side, className }) => (
  <svg
    width={20}
    height={80}
    viewBox="0 0 20 80"
    fill="currentColor"
    className={className}
    aria-hidden="true"
    style={side === 'left' ? { transform: 'scaleX(-1)' } : undefined}
  >
    {/* Crown / rimon circle */}
    <circle cx={10} cy={8} r={6} opacity={0.3} />
    {/* Crown points */}
    <path d="M4 8L7 2h2L10 5l1-3h2l3 6" fill="none" stroke="currentColor" strokeWidth="1" opacity={0.4} />
    {/* Shaft */}
    <line x1={10} y1={14} x2={10} y2={70} stroke="currentColor" strokeWidth={2} opacity={0.3} />
    {/* Decorative rings */}
    <ellipse cx={10} cy={24} rx={5} ry={2} opacity={0.2} />
    <ellipse cx={10} cy={40} rx={4} ry={1.5} opacity={0.15} />
    <ellipse cx={10} cy={56} rx={5} ry={2} opacity={0.2} />
    {/* Base */}
    <rect x={5} y={68} width={10} height={8} rx={2} opacity={0.25} />
  </svg>
);
