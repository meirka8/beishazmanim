import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

export const SunsetIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    {/* Horizon line */}
    <line x1="1" y1="18" x2="23" y2="18" />
    {/* Sun at horizon */}
    <path d="M5 18a7 7 0 0 1 14 0" />
    {/* Down arrow */}
    <line x1="12" y1="3" x2="12" y2="9" />
    <polyline points="9 6 12 9 15 6" />
  </svg>
);
