import React from 'react';
import { useTime } from '../hooks/useTime';

interface HeaderProps {
  locationName: string;
  hebrewDate: string;
}

export const Header: React.FC<HeaderProps> = ({ locationName, hebrewDate }) => {
  const time = useTime();

  const formattedTime = time.toLocaleTimeString('en-US', {
    hour12: false,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit'
  });

  const formattedDate = time.toLocaleDateString('he-IL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <header className="flex justify-between items-center p-6 bg-gradient-to-b from-primary/10 to-transparent">
      <div className="flex flex-col items-start gap-1">
        <h1 className="text-4xl font-bold tracking-tight text-accent drop-shadow-sm">{locationName}</h1>
        <div className="text-xl opacity-80 font-medium">{formattedDate}</div>
      </div>
      
      <div className="flex flex-col items-end gap-1">
        <div className="text-6xl font-extrabold text-primary tabular-nums tracking-wider drop-shadow-md">
          {formattedTime}
        </div>
        <div className="text-2xl font-bold text-secondary">
          {hebrewDate}
        </div>
      </div>
    </header>
  );
};
