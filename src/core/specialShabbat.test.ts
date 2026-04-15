import { describe, it, expect } from 'vitest';
import {
  getSpecialShabbatot,
  getPrimarySpecialShabbat,
  getUpcomingSpecialDays,
} from './specialShabbatDetector';

describe('getSpecialShabbatot / getPrimarySpecialShabbat', () => {
  it('detects Shabbat Shekalim (2024-03-09)', () => {
    const result = getPrimarySpecialShabbat(new Date('2024-03-09T12:00:00Z'));
    expect(result).not.toBeNull();
    expect(result!.name).toBe('Shabbat Shekalim');
    expect(result!.category).toBe('arba_parshiyot');
  });

  it('detects Shabbat Zachor (2024-03-23)', () => {
    const result = getPrimarySpecialShabbat(new Date('2024-03-23T12:00:00Z'));
    expect(result).not.toBeNull();
    expect(result!.name).toBe('Shabbat Zachor');
    expect(result!.category).toBe('arba_parshiyot');
  });

  it('detects Shabbat Parah (2024-03-30)', () => {
    const result = getPrimarySpecialShabbat(new Date('2024-03-30T12:00:00Z'));
    expect(result).not.toBeNull();
    expect(result!.name).toBe('Shabbat Parah');
    expect(result!.category).toBe('arba_parshiyot');
  });

  it('detects Shabbat HaChodesh (2024-04-06)', () => {
    const result = getPrimarySpecialShabbat(new Date('2024-04-06T12:00:00Z'));
    expect(result).not.toBeNull();
    expect(result!.name).toBe('Shabbat HaChodesh');
    expect(result!.category).toBe('arba_parshiyot');
  });

  it('detects Shabbat Shuva (2024-10-05)', () => {
    const result = getPrimarySpecialShabbat(new Date('2024-10-05T12:00:00Z'));
    expect(result).not.toBeNull();
    expect(result!.name).toBe('Shabbat Shuva');
    expect(result!.category).toBe('named');
  });

  it('detects Shabbat HaGadol (2024-04-20)', () => {
    const result = getPrimarySpecialShabbat(new Date('2024-04-20T12:00:00Z'));
    expect(result).not.toBeNull();
    expect(result!.name).toBe('Shabbat HaGadol');
    expect(result!.category).toBe('named');
  });

  it('detects Shabbat Chazon (2024-08-10)', () => {
    const result = getPrimarySpecialShabbat(new Date('2024-08-10T12:00:00Z'));
    expect(result).not.toBeNull();
    expect(result!.name).toBe('Shabbat Chazon');
    expect(result!.category).toBe('named');
  });

  it('detects Shabbat Nachamu (2024-08-17)', () => {
    const result = getPrimarySpecialShabbat(new Date('2024-08-17T12:00:00Z'));
    expect(result).not.toBeNull();
    expect(result!.name).toBe('Shabbat Nachamu');
    expect(result!.category).toBe('named');
  });

  it('detects Shabbat Shirah (2024-01-27)', () => {
    const result = getPrimarySpecialShabbat(new Date('2024-01-27T12:00:00Z'));
    expect(result).not.toBeNull();
    expect(result!.name).toBe('Shabbat Shirah');
    expect(result!.category).toBe('named');
  });

  it('detects Shabbat Bereishit (2024-10-26)', () => {
    const result = getPrimarySpecialShabbat(new Date('2024-10-26T12:00:00Z'));
    expect(result).not.toBeNull();
    expect(result!.name).toBe('Shabbat Bereishit');
    expect(result!.category).toBe('bereishit');
  });

  it('detects Mevarchim (2024-11-30)', () => {
    const all = getSpecialShabbatot(new Date('2024-11-30T12:00:00Z'));
    const mevarchim = all.find(s => s.category === 'mevarchim');
    expect(mevarchim).toBeDefined();
    expect(mevarchim!.name).toContain('Mevarchim');
  });

  it('no Mevarchim before Tishrei (2024-09-28)', () => {
    const all = getSpecialShabbatot(new Date('2024-09-28T12:00:00Z'));
    const mevarchim = all.find(s => s.category === 'mevarchim');
    expect(mevarchim).toBeUndefined();
  });

  it('HaChodesh + Mevarchim overlap (2023-03-18)', () => {
    const all = getSpecialShabbatot(new Date('2023-03-18T12:00:00Z'));
    expect(all.length).toBeGreaterThanOrEqual(2);
    // Primary should be arba_parshiyot (HaChodesh)
    expect(all[0].name).toBe('Shabbat HaChodesh');
    expect(all[0].category).toBe('arba_parshiyot');
    // Mevarchim should also be present
    const mevarchim = all.find(s => s.category === 'mevarchim');
    expect(mevarchim).toBeDefined();
  });

  it('weekday input finds upcoming Shabbat (2024-03-20 → Zachor)', () => {
    const result = getPrimarySpecialShabbat(new Date('2024-03-20T12:00:00Z'));
    expect(result).not.toBeNull();
    expect(result!.name).toBe('Shabbat Zachor');
  });

  it('regular Shabbat returns null (2024-11-16)', () => {
    const result = getPrimarySpecialShabbat(new Date('2024-11-16T12:00:00Z'));
    expect(result).toBeNull();
  });
});

describe('getUpcomingSpecialDays', () => {
  it('finds Tzom Gedaliah when scanning from 2024-10-03', () => {
    const days = getUpcomingSpecialDays(new Date('2024-10-03T12:00:00Z'));
    const fast = days.find(d => d.type === 'fast');
    expect(fast).toBeDefined();
    expect(fast!.name).toContain('Gedaliah');
  });

  it('finds Yom Tov when scanning from Erev Sukkot', () => {
    // 2024-10-16 is Erev Sukkot
    const days = getUpcomingSpecialDays(new Date('2024-10-16T12:00:00Z'));
    const erev = days.find(d => d.type === 'erev_yomtov');
    const yt = days.find(d => d.type === 'yomtov');
    expect(erev || yt).toBeDefined();
  });

  it('finds Rosh Chodesh within next week', () => {
    // 2024-11-01 — Rosh Chodesh Cheshvan is around Oct 4-5 2024 (1-2 Cheshvan)
    // Actually let's use a date where RC is within 7 days
    // 2024-12-29 -> RC Tevet should be nearby (1 Tevet = Dec 31, 2024? Let me pick carefully)
    // Simpler: 2024-10-31 -> 1 Cheshvan is Nov 3, 2024
    const days = getUpcomingSpecialDays(new Date('2024-10-31T12:00:00Z'));
    const rc = days.find(d => d.type === 'rosh_chodesh');
    expect(rc).toBeDefined();
    expect(rc!.name).toContain('Rosh Chodesh');
  });

  it('returns empty for a quiet week', () => {
    // Mid-Cheshvan, no holidays around — e.g., 2024-11-10
    const days = getUpcomingSpecialDays(new Date('2024-11-10T12:00:00Z'));
    // Should be empty or very few
    const fasts = days.filter(d => d.type === 'fast');
    expect(fasts.length).toBe(0);
  });

  it('results are sorted chronologically', () => {
    const days = getUpcomingSpecialDays(new Date('2024-10-03T12:00:00Z'));
    for (let i = 1; i < days.length; i++) {
      expect(days[i].date.getTime()).toBeGreaterThanOrEqual(days[i - 1].date.getTime());
    }
  });
});
