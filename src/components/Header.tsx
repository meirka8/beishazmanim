import React from 'react';

interface HeaderProps {
  locationName: string;
  hebrewDate: string;
}

export const Header: React.FC<HeaderProps> = ({ locationName, hebrewDate }) => {
  const civilDate = new Date().toLocaleDateString('he-IL', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <header className="flex justify-between items-center p-6 bg-gradient-to-b from-primary/10 to-transparent">
      <div className="flex flex-col items-start gap-1">
        <h1 className="text-4xl font-bold tracking-tight text-accent drop-shadow-sm">{locationName}</h1>
      </div>

      <div className="flex flex-col items-center gap-1">
        <div className="text-4xl font-extrabold text-primary">{hebrewDate}</div>
        <div className="text-xl opacity-70 font-medium">{civilDate}</div>
      </div>
    </header>
  );
};
