import { ThemeMode, ZmanimDay, AppConfig } from '../types';
import { HalachicDateInfo } from './hebrewCalendar';
import { flags } from '@hebcal/core';

export function getCurrentTheme(
  hdateInfo: HalachicDateInfo,
  currentTime: Date,
  zmanimDay: ZmanimDay,
  config: AppConfig
): ThemeMode {
  if (config.theme !== 'auto') {
      return config.theme === 'dark' ? 'shabbat' : 'weekday';
  }

  // Determine if it's currently a holiday/shabbat
  const isShabbat = hdateInfo.dayOfWeek === 6;
  const isYomTov = hdateInfo.holidays.some(e => e.getFlags() & flags.CHAG);
  
  // Is it Erev Shabbat/YT after candle lighting?
  let afterCandleLighting = false;
  if (zmanimDay.candleLighting) {
      afterCandleLighting = currentTime >= zmanimDay.candleLighting;
  }

  // Is it Motzaei Shabbat/YT before midnight? 
  // (Halachic date might advance, but we want to know if shabbat is over)
  // Our system advances halachic date of InfoScreen at sunset. So after sunset on Saturday,
  // hdateInfo will represent Sunday. But zmanimDay is still Saturday's zmanim if civil date hasn't changed.
  // Wait, if it's Saturday night and civil date is Saturday, hdateInfo is Sunday, zmanimDay (Saturday's) shabbatEnd can be used.
  // Let's rely on civil day of week for Shabbat transitions to avoid confusion.
  
  const civilDay = currentTime.getDay();

  // If it's Friday and after candle lighting, it's Shabbat theme.
  if (civilDay === 5 && afterCandleLighting) {
      // Could be Yom Tov, let's just use shabbat theme which is same colors basically
      return 'shabbat';
  }

  // If it's Saturday
  if (civilDay === 6) {
      // If it's after Shabbat end, back to weekday
      if (zmanimDay.shabbatEnd && currentTime >= zmanimDay.shabbatEnd) {
          return 'weekday';
      }
      return 'shabbat';
  }

  // If it's Erev Yom Tov (not Friday)
  const isErevYomTov = civilDay !== 5 && hdateInfo.holidays.some(e => e.getDesc().includes('Erev Yom Tov'));
  if (isErevYomTov && afterCandleLighting) {
      return 'yomtov';
  }

  // If it's properly Yom Tov today
  if (isYomTov) {
       if (zmanimDay.shabbatEnd && currentTime >= zmanimDay.shabbatEnd) {
           return 'weekday';
       }
       return 'yomtov';
  }

  // Fast Day
  if (zmanimDay.fastStart && zmanimDay.fastEnd) {
      if (currentTime >= zmanimDay.fastStart && currentTime < zmanimDay.fastEnd) {
          return 'fast';
      }
  }

  return 'weekday';
}

export function applyTheme(theme: ThemeMode) {
  // During transitions like just after candle lighting, we want a slow crossfade
  // This is handled by CSS: html { transition: background-color 30s, color 30s; }
  document.documentElement.setAttribute('data-theme', theme);
}
