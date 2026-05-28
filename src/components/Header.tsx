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
    <header
      className="flex justify-between items-center border-b border-accent/30"
      style={{ padding: '1.5rem 5vw' }}
    >
      <div className="flex flex-col items-start">
        <h1 className="font-display-he text-accent" style={{ fontSize: '42px', lineHeight: '48px' }}>
          {locationName}
        </h1>
      </div>

      <div className="flex flex-col items-center gap-1">
        <div className="font-display-he text-primary" style={{ fontSize: '48px', lineHeight: '56px' }}>
          {hebrewDate}
        </div>
        <div className="font-body text-secondary" style={{ fontSize: '18px' }}>
          {civilDate}
        </div>
      </div>
    </header>
  );
};
