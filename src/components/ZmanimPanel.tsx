import React from 'react';
import { ZmanimDay } from '../types';
import { useNextZman } from '../hooks/useNextZman';
import { NextZman } from './NextZman';
import { SunriseIcon, SunsetIcon, StarsIcon, CandleIcon } from './decorative';

function getZmanIcon(icon?: string): React.ReactNode {
  switch (icon) {
    case 'sunrise': return <SunriseIcon size={22} className="text-accent" />;
    case 'sunset': return <SunsetIcon size={22} className="text-accent" />;
    case 'stars': return <StarsIcon size={22} className="text-accent" />;
    default: return null;
  }
}

interface ZmanimPanelProps {
  zmanimDay: ZmanimDay;
  currentTime: Date;
}

export const ZmanimPanel: React.FC<ZmanimPanelProps> = ({ zmanimDay, currentTime }) => {
  const formatTime = (d: Date) => d.toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit', hour12: false });

  const entries = zmanimDay.zmanim;
  const nextZman = useNextZman(entries, currentTime);

  return (
    <div className="flex flex-col h-full border border-accent/30 rounded-sm overflow-hidden bg-surface-container/30">
      {/* Panel header */}
      <div className="border-b border-accent/30" style={{ padding: '1.25rem 2rem' }}>
        <h2 className="font-display-he text-primary text-center" style={{ fontSize: '36px', lineHeight: '42px' }}>
          זמני היום
        </h2>
      </div>

      {/* Zmanim rows */}
      <div className="flex-1 flex flex-col justify-center" style={{ padding: '1rem 2rem', gap: '2px' }}>
        {entries.map((zman, idx) => {
          const isPast = currentTime > zman.time;
          const isNext = !isPast && (idx === 0 || currentTime > entries[idx - 1].time);
          const isAlternate = idx % 2 === 1;

          return (
            <div
              key={idx}
              className={`flex justify-between items-center rounded-sm transition-all duration-500
                ${isNext ? 'border border-accent/60 bg-accent/10' : isAlternate ? 'bg-primary/[0.02]' : ''}
                ${isPast ? 'opacity-40' : 'opacity-100'}
              `}
              style={{ padding: '0.75rem 1rem' }}
            >
              <div className="flex items-center gap-2">
                {getZmanIcon(zman.icon)}
                <span className="font-display-he text-primary" style={{ fontSize: '28px', lineHeight: '36px' }}>
                  {zman.nameHe}
                </span>
              </div>
              <div
                className={`font-zmanim-num ${isNext ? 'text-accent' : 'text-primary'}`}
                style={{ fontSize: '42px', lineHeight: '42px' }}
              >
                {formatTime(zman.time)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Next zman countdown */}
      {nextZman && (
        <div style={{ padding: '0 2rem 1rem' }}>
          <NextZman nextZman={nextZman} />
        </div>
      )}

      {/* Candle lighting */}
      {zmanimDay.candleLighting && (
        <div
          className="border-t border-accent/30 flex justify-between items-center bg-accent/[0.08]"
          style={{ padding: '1rem 2rem' }}
        >
          <div className="flex items-center gap-2">
            <CandleIcon count={2} className="text-accent" />
            <span className="font-display-he text-accent" style={{ fontSize: '28px' }}>הדלקת נרות</span>
          </div>
          <div className="font-zmanim-num text-accent" style={{ fontSize: '42px', lineHeight: '42px' }}>
            {formatTime(zmanimDay.candleLighting)}
          </div>
        </div>
      )}

      {/* Shabbat end */}
      {zmanimDay.shabbatEnd && (
        <div
          className="border-t border-accent/30 flex justify-between items-center"
          style={{ padding: '1rem 2rem' }}
        >
          <span className="font-display-he text-primary" style={{ fontSize: '28px' }}>צאת השבת</span>
          <div className="font-zmanim-num text-primary" style={{ fontSize: '42px', lineHeight: '42px' }}>
            {formatTime(zmanimDay.shabbatEnd)}
          </div>
        </div>
      )}
    </div>
  );
};
