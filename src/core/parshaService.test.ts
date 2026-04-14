import { describe, it, expect } from 'vitest';
import { getParsha } from './parshaService';
import { HDate } from '@hebcal/core';

describe('parshaService', () => {
  it('returns a double parsha', () => {
    // Vayakhel-Pekudei in 5783 is on 25 Adar / March 18, 2023
    const p = getParsha(new Date('2023-03-18T12:00:00Z'));
    expect(p?.isDouble).toBe(true);
    expect(p?.name).toContain('Vayakhel');
  });

  it('returns Yom Tov reading when Shabbat coincides with Yom Tov', () => {
    // 15 Nissan 5782 (Pesach 1) was Saturday (April 16, 2022)
    const p = getParsha(new Date('2022-04-16T12:00:00Z'));
    expect(p?.name).toContain('Pesach');
    expect(p?.isDouble).toBe(false);
  });

  it('returns Shabbat Zachor', () => {
    // March 23, 2024 is Shabbat Zachor (Vayikra)
    const p = getParsha(new Date('2024-03-23T12:00:00Z'));
    expect(p?.specialShabbat).toContain('Zachor');
  });

  it('returns Shabbat HaGadol', () => {
    // April 20, 2024 is Shabbat HaGadol (Metzora)
    const p = getParsha(new Date('2024-04-20T12:00:00Z'));
    expect(p?.specialShabbat).toContain('HaGadol');
  });

  it('handles upcoming Shabbat calculation (asking on Friday)', () => {
    // April 19, 2024 is Friday. Should return Metzora / HaGadol for the 20th
    const p = getParsha(new Date('2024-04-19T12:00:00Z'));
    expect(p?.name).toBe('Metzora');
    expect(p?.specialShabbat).toContain('HaGadol');
  });

  it('returns Shabbat Shira', () => {
    // Jan 27, 2024 is Beshalach -> Shabbat Shirah
    const p = getParsha(new Date('2024-01-27T12:00:00Z'));
    expect(p?.specialShabbat).toBe('Shabbat Shirah');
  });
});
