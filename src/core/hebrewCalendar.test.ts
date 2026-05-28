import { describe, it, expect } from 'vitest';
import { getHebrewDate, getHolidays, isRoshChodesh, isShabbat, getHalachicDate } from './hebrewCalendar';
import { HDate } from '@hebcal/core';

describe('hebrewCalendar', () => {
  it('returns correct Hebrew date for 2024-09-15', () => {
    // 2024-09-15 is 12 Elul 5784
    const date = new Date('2024-09-15T12:00:00Z');
    const hdate = getHebrewDate(date);
    expect(hdate.day).toBe(12);
    expect(hdate.month).toBe('Elul');
    expect(hdate.year).toBe(5784);
  });

  it('returns Rosh Hashanah holidays for 1 Tishrei', () => {
    const rh = new HDate(1, 'Tishrei', 5785);
    const holidays = getHolidays(rh.greg());
    expect(holidays.some(h => h.getDesc().includes('Rosh Hashana'))).toBe(true);
  });

  it('advances halachic date after sunset', () => {
    const civilDate = new Date('2024-09-15T18:05:00Z'); // After sunset
    const sunset = new Date('2024-09-15T18:00:00Z');
    
    const hdateInfo = getHalachicDate(civilDate, sunset);
    expect(hdateInfo.day).toBe(13); // Advancing from 12 Elul to 13 Elul
  });

  it('handles leap year detection', () => {
    const leapYearDate = new Date('2024-02-15T12:00:00Z'); // 5784 is leap
    expect(getHebrewDate(leapYearDate).isLeapYear).toBe(true);
    
    const regularYearDate = new Date('2023-02-15T12:00:00Z'); // 5783 is regular
    expect(getHebrewDate(regularYearDate).isLeapYear).toBe(false);
  });

  it('correctly identifies Rosh Chodesh', () => {
    const rc = new HDate(30, 'Av', 5784).greg();
    expect(isRoshChodesh(rc)).toBe(true);
    
    const notRc = new HDate(15, 'Av', 5784).greg();
    expect(isRoshChodesh(notRc)).toBe(false);
  });

  it('identifies Shabbat correctly', () => {
    const shabbat = new Date('2024-09-14T12:00:00Z'); // Saturday
    expect(isShabbat(shabbat)).toBe(true);
    
    const sunday = new Date('2024-09-15T12:00:00Z');
    expect(isShabbat(sunday)).toBe(false);
  });
});
