import { HDate, HebrewCalendar, Event, flags } from '@hebcal/core';

export interface HalachicDateInfo {
  day: number;
  month: string;
  monthHe: string;
  year: number;
  dayOfWeek: number; // 0 = Sunday, 6 = Saturday
  isLeapYear: boolean;
  isRoshChodesh: boolean;
  isShabbat: boolean;
  holidays: Event[];
  hdate: HDate;
}

export function getHebrewDate(date: Date): HalachicDateInfo {
  const hdate = new HDate(date);
  return getHebrewDateFromHDate(hdate);
}

function getHebrewDateFromHDate(hdate: HDate): HalachicDateInfo {
  const events = HebrewCalendar.getHolidaysOnDate(hdate, false) || [];
  
  return {
    day: hdate.getDate(),
    month: hdate.getMonthName(),
    monthHe: hdate.renderGematriya(true).replace(/[0-9\s]/g, '').replace(' ', ''), // A bit hacky, Hebcal provides render() methods but maybe not direct Hebrew month name without day/year easily. Or use predefined mappings. Let's write a helper.
    year: hdate.getFullYear(),
    dayOfWeek: hdate.getDay(), // 0 = Sunday
    isLeapYear: HDate.isLeapYear(hdate.getFullYear()),
    isRoshChodesh: isRoshChodesh(hdate),
    isShabbat: isShabbat(hdate),
    holidays: events,
    hdate
  };
}

// Helper to get Hebrew month name
export function getHebrewMonthName(hdate: HDate): string {
    // hebcal has localization, we can use `hdate.renderGematriya()` and extract it, or use locale 'he' on Event.
    // For simplicity, we can just use mapping.
    const monthId = hdate.getMonth();
    const monthsHe: Record<number, string> = {
        1: 'ניסן',
        2: 'אייר',
        3: 'סיון',
        4: 'תמוז',
        5: 'אב',
        6: 'אלול',
        7: 'תשרי',
        8: 'חשון',
        9: 'כסלו',
        10: 'טבת',
        11: 'שבט',
        12: 'אדר', // regular
        13: 'אדר ב׳', // leap
        14: 'אדר א׳' // leap month 1 is historically mapped to 14 in hebcal optionally?
        // Wait, hebcal mapping: 1=Nisan... 12=Adar, 13=Adar II. If leap, Adar I is 12, Adar II is 13.
    };
    if (HDate.isLeapYear(hdate.getFullYear())) {
        if (monthId === 12) return 'אדר א׳';
        if (monthId === 13) return 'אדר ב׳';
    }
    return monthsHe[monthId] || '';
}

export function getHolidays(date: Date | HDate): Event[] {
  const hdate = date instanceof HDate ? date : new HDate(date);
  return HebrewCalendar.getHolidaysOnDate(hdate, false) || [];
}

export function isRoshChodesh(date: Date | HDate): boolean {
  const events = getHolidays(date);
  return events.some(ev => ev.getFlags() & flags.ROSH_CHODESH);
}

export function isShabbat(date: Date | HDate): boolean {
  const hdate = date instanceof HDate ? date : new HDate(date);
  return hdate.getDay() === 6; // 6 is Saturday
}

/**
 * Returns the halachic date. If the current time is after sunset,
 * it returns the next day.
 */
export function getHalachicDate(civilDate: Date, sunset: Date): HalachicDateInfo {
  let hdate = new HDate(civilDate);
  if (civilDate > sunset) {
    hdate = hdate.next();
  }
  const info = getHebrewDateFromHDate(hdate);
  info.monthHe = getHebrewMonthName(hdate);
  return info;
}
