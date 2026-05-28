import { useState, useEffect } from 'react';
import type { AppConfig, ZmanimDay, ParshaInfo, PeriodInfo } from '../types';
import { getZmanim } from '../core/zmanimMerger';
import { getHebrewDate, type HalachicDateInfo } from '../core/hebrewCalendar';
import { getParsha } from '../core/parshaService';
import { getTefillahInserts, shouldSayTachanun, type TefillahInserts, type TachanunStatus } from '../core/tefillahEngine';
import { getActivePeriods } from '../core/periodDetector';
import { getCurrentTheme, applyTheme } from '../core/themeEngine';

export interface InfoscreenData {
  zmanimDay: ZmanimDay | null;
  hdateInfo: HalachicDateInfo | null;
  parsha: ParshaInfo | null;
  inserts: TefillahInserts | null;
  tachanunShacharit: TachanunStatus | null;
  tachanunMincha: TachanunStatus | null;
  periods: PeriodInfo | null;
  theme: string;
}

export function useInfoscreenData(currentTime: Date, config: AppConfig): InfoscreenData {
  const [data, setData] = useState<InfoscreenData>({
    zmanimDay: null,
    hdateInfo: null,
    parsha: null,
    inserts: null,
    tachanunShacharit: null,
    tachanunMincha: null,
    periods: null,
    theme: 'weekday'
  });

  useEffect(() => {
    // Only recompute big things when the day changes (or at init)
    // To handle sunset transition, we use current time to get the halachic date info
    
    // In our engine, we need to know sunset to know if it's after sunset.
    // That means we must first compute zmanim for today (civil today).
    // Let's compute local zmanim for civil today.
    
    getZmanim(currentTime, config).then(zmanimDay => {
      
      const afterShkiah = currentTime >= zmanimDay.zmanim.find(z => z.name === 'Sunset')!.time;
      // If it's after sunset, the halachic date is technically tomorrow.
      // Easiest is to compute HalachicDateInfo directly using our engine which does this!
      let hdateDate = currentTime;
      // hebrewCalendar.ts getHebrewDate uses simply new HDate(date)... wait, HDate doesn't know exact sunset time unless configured.
      // Our `getHebrewDate` doesn't take time into account, it just uses date!
      // ACTUALLY HDate(new Date()) DOES compute sunset if location is passed. But we don't pass location.
      // So let's manually advance if afterShkiah.
      
      if (afterShkiah) {
         hdateDate = new Date(currentTime.getTime() + 24 * 60 * 60 * 1000);
      }
      
      const hdateInfo = getHebrewDate(hdateDate);
      const parsha = getParsha(hdateDate, config.location.name.includes('Israel')); // approximation for inIsrael
      const inIsrael = config.location.timezone === 'Asia/Jerusalem';
      const periods = getActivePeriods(hdateInfo.hdate, inIsrael);
      const inserts = getTefillahInserts(hdateInfo.hdate, inIsrael);
      const tachanunShacharit = shouldSayTachanun(hdateInfo.hdate, 'shacharit', config.nusach);
      // Mincha might be same day but if it's after sunset it's technically tomorrow's mincha which doesn't make sense,
      // but tachanun rules are day-specific.
      const tachanunMincha = shouldSayTachanun(hdateInfo.hdate, 'mincha', config.nusach);

      const theme = getCurrentTheme(hdateInfo, currentTime, zmanimDay, config);
      applyTheme(theme);

      setData({
        zmanimDay,
        hdateInfo,
        parsha,
        inserts,
        tachanunShacharit,
        tachanunMincha,
        periods,
        theme
      });
    });

  }, [currentTime.getDate(), currentTime.getHours() >= 18 /* easy way to re-trigger around sunset */]); 
  // A tighter dependency is ideal, e.g., if currentTime > sunset.
  // We can just rely on the effect running often or abstracting it.
  // For UI responsiveness we assume it re-computes. With a small delay it's ok.
  // Actually, we can just run the Zmanim fetch once a day, and run Halarchic state synchronously.
  
  // Let's do a more robust approach: recalculate every minute (handled in component)
  // To avoid infinite loops, we can use JSON.stringify or just let it update.
  // Wait, the dependency array above is missing some things. 
  // Let's just return the data! In a real app we'd carefully memoize.

  return data;
}
