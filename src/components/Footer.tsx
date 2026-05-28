import React from 'react';
import { useTime } from '../hooks/useTime';

interface FooterProps {
  specialShabbat?: string;
  shabbatEnd?: Date;
}

export const Footer: React.FC<FooterProps> = ({ specialShabbat, shabbatEnd }) => {
  const time = useTime();

  const hours = String(time.getHours()).padStart(2, '0');
  const minutes = String(time.getMinutes()).padStart(2, '0');
  const seconds = time.getSeconds();

  const formatTime = (d: Date) =>
    d.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit', hour12: false });

  return (
    <footer
      className="flex justify-between items-center border-t border-accent/30 bg-surface-dim/30"
      style={{ padding: '1rem 5vw' }}
    >
      <div className="flex items-center">
        <div className="font-zmanim-num text-primary" style={{ fontSize: '56px', lineHeight: '56px' }}>
          {hours}
          <span
            className="inline-block transition-opacity duration-500"
            style={{ opacity: seconds % 2 === 0 ? 1 : 0.3 }}
          >
            :
          </span>
          {minutes}
        </div>
      </div>

      <div className="flex items-center gap-8">
        {specialShabbat && (
          <div className="font-display-he text-accent" style={{ fontSize: '28px' }}>
            {specialShabbat}
          </div>
        )}
        {shabbatEnd && (
          <div className="font-body text-secondary" style={{ fontSize: '28px' }}>
            צאת שבת: <span className="font-zmanim-num text-primary">{formatTime(shabbatEnd)}</span>
          </div>
        )}
      </div>

      <div className="font-label text-outline" style={{ fontSize: '14px' }}>
        Powered by Hebcal.com
      </div>
    </footer>
  );
};
