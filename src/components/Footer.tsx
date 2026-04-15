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
    <footer className="flex justify-between items-center px-8 py-4 bg-primary/5 border-t border-primary/10">
      <div className="flex items-center gap-6">
        <div className="text-5xl font-extrabold tabular-nums tracking-wider text-primary">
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
          <div className="text-2xl font-bold text-accent">{specialShabbat}</div>
        )}
        {shabbatEnd && (
          <div className="text-2xl font-bold text-secondary">
            צאת שבת: <span className="text-primary">{formatTime(shabbatEnd)}</span>
          </div>
        )}
      </div>

      <div className="text-sm opacity-50">
        Powered by Hebcal.com
      </div>
    </footer>
  );
};
