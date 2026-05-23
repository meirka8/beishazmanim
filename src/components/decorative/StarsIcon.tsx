import React from 'react';

interface IconProps {
  className?: string;
  size?: number;
}

export const StarsIcon: React.FC<IconProps> = ({ className, size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    {/* Three 4-pointed stars */}
    <path d="M12 2l1 3.5L16.5 6l-3.5 1L12 10.5 11 7 7.5 6l3.5-1z" />
    <path d="M5 12l0.7 2.3L8 15l-2.3 0.7L5 18l-0.7-2.3L2 15l2.3-0.7z" />
    <path d="M18 14l0.6 1.8L20.5 16.5l-1.9 0.7L18 19l-0.6-1.8L15.5 16.5l1.9-0.7z" />
  </svg>
);
