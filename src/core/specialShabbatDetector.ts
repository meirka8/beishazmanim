import { HDate, HebrewCalendar, flags } from '@hebcal/core';

export interface SpecialShabbatInfo {
  name: string;
  nameHe: string;
  category: 'arba_parshiyot' | 'named' | 'mevarchim' | 'bereishit';
}

export interface UpcomingSpecialDay {
  name: string;
  nameHe: string;
  date: Date;
  type: 'fast' | 'yomtov' | 'erev_yomtov' | 'rosh_chodesh';
}

const ARBA_PARSHIYOT = new Set(['Shabbat Shekalim', 'Shabbat Zachor', 'Shabbat Parah', 'Shabbat HaChodesh']);

const CATEGORY_PRIORITY: Record<SpecialShabbatInfo['category'], number> = {
  arba_parshiyot: 0,
  named: 1,
  bereishit: 2,
  mevarchim: 3,
};

function categorize(name: string): SpecialShabbatInfo['category'] {
  if (ARBA_PARSHIYOT.has(name)) return 'arba_parshiyot';
  return 'named';
}

/**
 * Returns all special Shabbat designations for the upcoming (or current) Shabbat.
 * Sorted by priority: arba_parshiyot > named > bereishit > mevarchim.
 */
export function getSpecialShabbatot(date: Date | HDate, inIsrael: boolean = true): SpecialShabbatInfo[] {
  const hdate = date instanceof HDate ? date : new HDate(date);
  const shabbat = hdate.getDay() === 6 ? hdate : hdate.onOrAfter(6);

  const result: SpecialShabbatInfo[] = [];

  // Check SPECIAL_SHABBAT events via getHolidaysOnDate
  const holidays = HebrewCalendar.getHolidaysOnDate(shabbat, false) || [];
  for (const ev of holidays) {
    if (ev.getFlags() & flags.SPECIAL_SHABBAT) {
      result.push({
        name: ev.basename(),
        nameHe: ev.render('he-x-NoNikud'),
        category: categorize(ev.basename()),
      });
    }
  }

  // Check Mevarchim via calendar API (shabbatMevarchim option)
  const cal = HebrewCalendar.calendar({
    start: shabbat.greg(),
    end: shabbat.greg(),
    il: inIsrael,
    shabbatMevarchim: true,
    noHolidays: true,
  });
  for (const ev of cal) {
    if (ev.getFlags() & flags.SHABBAT_MEVARCHIM) {
      result.push({
        name: ev.basename(),
        nameHe: ev.render('he-x-NoNikud'),
        category: 'mevarchim',
      });
    }
  }

  // Check Bereishit manually (not detected by hebcal as special shabbat)
  if (!result.some(s => s.category !== 'mevarchim')) {
    const sedrotCal = HebrewCalendar.calendar({
      start: shabbat.greg(),
      end: shabbat.greg(),
      il: inIsrael,
      sedrot: true,
      noHolidays: true,
    });
    for (const ev of sedrotCal) {
      if ((ev.getFlags() & flags.PARSHA_HASHAVUA) && ev.basename() === 'Bereshit') {
        result.push({
          name: 'Shabbat Bereishit',
          nameHe: 'שבת בראשית',
          category: 'bereishit',
        });
      }
    }
  }

  // Sort by priority
  result.sort((a, b) => CATEGORY_PRIORITY[a.category] - CATEGORY_PRIORITY[b.category]);

  return result;
}

/**
 * Returns the highest-priority special Shabbat designation, or null for a regular Shabbat.
 */
export function getPrimarySpecialShabbat(date: Date | HDate, inIsrael: boolean = true): SpecialShabbatInfo | null {
  const all = getSpecialShabbatot(date, inIsrael);
  return all.length > 0 ? all[0] : null;
}

/**
 * Scans the next 7 days for notable days: fast days, Yom Tov, Erev Yom Tov, Rosh Chodesh.
 * Returns sorted chronologically.
 */
export function getUpcomingSpecialDays(date: Date | HDate, inIsrael: boolean = true): UpcomingSpecialDay[] {
  const hdate = date instanceof HDate ? date : new HDate(date);
  const start = hdate.greg();
  const end = hdate.add(6, 'd').greg();

  const cal = HebrewCalendar.calendar({
    start,
    end,
    il: inIsrael,
  });

  const result: UpcomingSpecialDay[] = [];
  const seen = new Set<string>();

  for (const ev of cal) {
    const mask = ev.getFlags();
    let type: UpcomingSpecialDay['type'] | null = null;

    if (mask & (flags.MINOR_FAST | flags.MAJOR_FAST)) {
      type = 'fast';
    } else if (mask & flags.CHAG) {
      type = 'yomtov';
    } else if (mask & flags.EREV) {
      type = 'erev_yomtov';
    } else if (mask & flags.ROSH_CHODESH) {
      type = 'rosh_chodesh';
    }

    if (type) {
      const key = ev.basename() + '|' + ev.getDate().abs();
      if (!seen.has(key)) {
        seen.add(key);
        result.push({
          name: ev.basename(),
          nameHe: ev.render('he-x-NoNikud'),
          date: ev.getDate().greg(),
          type,
        });
      }
    }
  }

  result.sort((a, b) => a.date.getTime() - b.date.getTime());
  return result;
}
