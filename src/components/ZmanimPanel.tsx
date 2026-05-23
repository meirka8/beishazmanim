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
    <div className="flex flex-col h-full bg-white/5 backdrop-blur-md rounded-2xl shadow-xl border border-primary/10 overflow-hidden">
      <div className="bg-primary/10 py-4 px-6 border-b border-primary/10">
        <h2 className="text-3xl font-bold text-primary text-center tracking-wide">זמני היום</h2>
      </div>
      <div className="flex-1 p-6 flex flex-col gap-3 justify-center">
        {entries.map((zman, idx) => {
          const isPast = currentTime > zman.time;
          // Determine if it's the *next* zman
          const isNext = !isPast && (idx === 0 || currentTime > entries[idx-1].time);
          
          return (
            <div 
              key={idx} 
              className={`flex justify-between items-center py-3 px-4 rounded-xl transition-all duration-500
                ${isNext ? 'bg-accent/20 border border-accent/40 scale-[1.02] shadow-md' : 'bg-primary/5'}
                ${isPast ? 'opacity-40 grayscale' : 'opacity-100'}
              `}
            >
              <div className="flex items-center gap-2 text-2xl font-medium text-primary">
                {getZmanIcon(zman.icon)}
                <span>{zman.nameHe}</span>
              </div>
              <div className={`text-3xl font-bold tabular-nums tracking-wider ${isNext ? 'text-accent' : 'text-primary'}`}>
                {formatTime(zman.time)}
              </div>
            </div>
          );
        })}
      </div>
      {nextZman && (
        <div className="px-6 pb-4">
          <NextZman nextZman={nextZman} />
        </div>
      )}
      {zmanimDay.candleLighting && (
        <div className="bg-accent/10 py-4 px-6 border-t border-accent/20 flex justify-between items-center">
             <div className="flex items-center gap-2 text-2xl font-bold text-accent">
               <CandleIcon count={2} className="text-accent" />
               <span>הדלקת נרות</span>
             </div>
             <div className="text-3xl font-extrabold text-accent">{formatTime(zmanimDay.candleLighting)}</div>
        </div>
      )}
      {zmanimDay.shabbatEnd && (
        <div className="bg-primary/10 py-4 px-6 border-t border-primary/20 flex justify-between items-center">
             <div className="text-2xl font-bold text-primary">צאת השבת</div>
             <div className="text-3xl font-extrabold text-primary">{formatTime(zmanimDay.shabbatEnd)}</div>
        </div>
      )}
    </div>
  );
};
