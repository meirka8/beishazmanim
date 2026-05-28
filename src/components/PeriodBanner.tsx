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
    <div
      className="border-b border-accent/30 bg-surface-container/40 text-primary"
      style={{ padding: '0.75rem 5vw' }}
    >
      <div className="flex justify-center items-center gap-8">
        {activeMessages.map((msg, idx) => (
          <span key={idx} className="font-display-he text-accent" style={{ fontSize: '24px' }}>
            {msg}
          </span>
        ))}
      </div>
    </div>
  );
};
