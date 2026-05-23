import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

export const SunriseIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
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
    {/* Sun half-circle above horizon */}
    <path d="M5 18a7 7 0 0 1 14 0" />
    {/* Rays */}
    <line x1="12" y1="3" x2="12" y2="6" />
    <line x1="4.22" y1="7.22" x2="5.64" y2="8.64" />
    <line x1="19.78" y1="7.22" x2="18.36" y2="8.64" />
  </svg>
);
