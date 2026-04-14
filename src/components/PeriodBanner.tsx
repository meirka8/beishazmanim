import React from 'react';
import { PeriodInfo } from '../types';

interface PeriodBannerProps {
  periods: PeriodInfo | null;
}

export const PeriodBanner: React.FC<PeriodBannerProps> = ({ periods }) => {
  if (!periods) return null;

  const activeMessages: string[] = [];

  if (periods.omer) {
    activeMessages.push(`ספירת העומר: ${periods.omer.day} לעומר (${periods.omer.weeksAndDays}) - ${periods.omer.sefirahHe}`);
  }
  
  if (periods.cholHamoed) {
    // In real app, localize the festival String
    activeMessages.push(`חול המועד ${periods.cholHamoed.festival === 'pesach' ? 'פסח' : 'סוכות'} - יום ${periods.cholHamoed.dayNumber}`);
  }

  if (periods.chanukahCandle) {
    activeMessages.push(`חנוכה - נר ${periods.chanukahCandle}`);
  }

  if (periods.specialPeriod === 'nine_days') activeMessages.push('תשעת הימים');
  if (periods.specialPeriod === 'three_weeks') activeMessages.push('ימי בין המצרים');
  if (periods.specialPeriod === 'aseret_yemei_teshuvah') activeMessages.push('עשרת ימי תשובה');

  if (activeMessages.length === 0) return null;

  return (
    <div className="bg-accent/20 border-y border-accent/40 text-primary py-3 px-6 overflow-hidden relative shadow-sm">
      <div className="flex justify-center items-center h-full">
         {/* Simple marquee could be added here, for now flex center */}
         <div className="flex gap-8 text-2xl font-bold animate-pulse">
           {activeMessages.map((msg, idx) => (
             <span key={idx}>✤ {msg} ✤</span>
           ))}
         </div>
      </div>
    </div>
  );
};
