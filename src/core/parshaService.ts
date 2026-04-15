import { HDate, HebrewCalendar, flags } from '@hebcal/core';
import { ParshaInfo } from '../types';
import { getPrimarySpecialShabbat } from './specialShabbatDetector';

export function getParsha(date: Date | HDate, inIsrael: boolean = true): ParshaInfo | null {
  const hdate = date instanceof HDate ? date : new HDate(date);

  // Find upcoming Shabbat (or today if it is Shabbat)
  const shabbat = hdate.getDay() === 6 ? hdate : hdate.onOrAfter(6);

  const events = HebrewCalendar.calendar({
    start: shabbat.greg(),
    end: shabbat.greg(),
    il: inIsrael,
    sedrot: true,
  });

  let parshaName = '';
  let parshaNameHe = '';
  let isDouble = false;

  for (const ev of events) {
    if (ev.getFlags() & flags.PARSHA_HASHAVUA) {
      parshaName = ev.basename();
      parshaNameHe = ev.render('he-x-NoNikud');
      if (parshaName.includes('-')) {
        isDouble = true;
      }
    }
  }

  // If no regular parsha, it implies Yom Tov falls on Shabbat or it's Chol HaMoed
  if (!parshaName) {
    const ytEvent = events.find(e => {
        const mask = e.getFlags();
        return (mask & flags.CHAG) || (mask & flags.CHOL_HAMOED);
    });
    if (ytEvent) {
      parshaName = ytEvent.basename();
      parshaNameHe = ytEvent.render('he-x-NoNikud');
    }
  }

  if (!parshaName) return null;

  // Delegate special Shabbat detection to specialShabbatDetector
  const special = getPrimarySpecialShabbat(shabbat, inIsrael);

  return {
    name: parshaName,
    nameHe: parshaNameHe.replace('פרשת ', ''),
    isDouble,
    specialShabbat: special?.name ?? undefined,
    specialShabbatHe: special ? special.nameHe.replace('שבת ', '') : undefined,
  };
}
