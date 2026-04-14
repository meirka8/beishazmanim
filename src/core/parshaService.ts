import { HDate, HebrewCalendar, flags } from '@hebcal/core';
import { ParshaInfo } from '../types';

export function getParsha(date: Date | HDate, inIsrael: boolean = true): ParshaInfo | null {
  const hdate = date instanceof HDate ? date : new HDate(date);
  
  // Find upcoming Shabbat (or today if it is Shabbat)
  const shabbat = hdate.getDay() === 6 ? hdate : hdate.onOrAfter(6);
  
  // getHolidaysOnDate does not include sedrot by default, we need to use the calendar options
  const events = HebrewCalendar.calendar({
    start: shabbat.greg(),
    end: shabbat.greg(),
    il: inIsrael,
    sedrot: true,
  });
  
  let parshaName = '';
  let parshaNameHe = '';
  let isDouble = false;
  
  let specialShabbat = '';
  let specialShabbatHe = '';

  for (const ev of events) {
    if (ev.getFlags() & flags.PARSHA_HASHAVUA) {
      parshaName = ev.basename();
      parshaNameHe = ev.render('he-x-NoNikud');
      if (parshaName.includes('-')) {
        isDouble = true;
      }
    } else if (ev.getFlags() & flags.SPECIAL_SHABBAT) {
      specialShabbat = ev.basename();
      specialShabbatHe = ev.render('he-x-NoNikud');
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

  // Also manually check named shabbatot based on parsha or date, as some aren't flagged as SPECIAL_SHABBAT explicitly in hebcal?
  // Hebcal covers: Shabbat Mevarchim, Shabbat HaGadol, Shabbat Hazon, Shabbat Nachamu, Shabbat Shira, Shabbat Rosh Chodesh.
  if (parshaName && !specialShabbat) {
     if (parshaName === 'Beshalach') {
         specialShabbat = 'Shabbat Shirah';
         specialShabbatHe = 'שבת שירה';
     } else if (parshaName === 'Bereshit') {
         specialShabbat = 'Shabbat Bereishit';
         specialShabbatHe = 'שבת בראשית';
     }
  }

  if (!parshaName) return null;

  return {
    name: parshaName,
    nameHe: parshaNameHe.replace('פרשת ', ''), // Clean up common prefix if present
    isDouble,
    specialShabbat: specialShabbat || undefined,
    specialShabbatHe: specialShabbat ? specialShabbatHe.replace('שבת ', '') : undefined
  };
}
