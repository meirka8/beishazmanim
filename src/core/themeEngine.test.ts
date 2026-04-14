import { describe, it, expect } from 'vitest';
import { getCurrentTheme } from './themeEngine';
import { HalachicDateInfo, getHebrewDate } from './hebrewCalendar';
import { ZmanimDay } from '../types';
import { defaultConfig } from '../config/defaultConfig';

describe('themeEngine', () => {
  it('returns weekday normally', () => {
    const d = new Date('2024-03-20T12:00:00Z'); // Wed
    const h = getHebrewDate(d);
    expect(getCurrentTheme(h, d, { date: d } as ZmanimDay, defaultConfig)).toBe('weekday');
  });

  it('returns shabbat on Saturday', () => {
    const d = new Date('2024-03-23T12:00:00Z'); // Sat
    const h = getHebrewDate(d);
    expect(getCurrentTheme(h, d, { date: d } as ZmanimDay, defaultConfig)).toBe('shabbat');
  });

  it('returns shabbat on Friday after candle lighting', () => {
    const d = new Date('2024-03-22T17:00:00Z'); // Fri
    const h = getHebrewDate(d);
    const z: ZmanimDay = {
      date: d,
      hebrewDate: '',
      zmanim: [],
      candleLighting: new Date('2024-03-22T16:50:00Z')
    };
    expect(getCurrentTheme(h, d, z, defaultConfig)).toBe('shabbat');
  });

  it('returns weekday on Saturday after shabbat end', () => {
    const d = new Date('2024-03-23T20:00:00Z'); // Sat night
    const h = getHebrewDate(d);
    const z: ZmanimDay = {
      date: d,
      hebrewDate: '',
      zmanim: [],
      shabbatEnd: new Date('2024-03-23T19:00:00Z')
    };
    expect(getCurrentTheme(h, d, z, defaultConfig)).toBe('weekday');
  });
});
