import { describe, it, expect } from 'vitest';
import { shouldSayTachanun, getTefillahInserts } from './tefillahEngine';
import { HDate } from '@hebcal/core';

describe('Tachanun Rules', () => {
  it('No Tachanun on Rosh Chodesh', () => {
    // 30 Av 5784 is Rosh Chodesh
    const d = new HDate(30, 'Av', 5784);
    expect(shouldSayTachanun(d, 'shacharit').say).toBe(false);
    expect(shouldSayTachanun(d, 'mincha').say).toBe(false);
  });

  it('No Tachanun on 15 Shvat', () => {
    const d = new HDate(15, 'Shvat', 5784);
    expect(shouldSayTachanun(d, 'shacharit').say).toBe(false);
  });

  it('No Tachanun entire month of Nissan', () => {
    const d = new HDate(8, 'Nisan', 5784);
    expect(shouldSayTachanun(d, 'shacharit').say).toBe(false);
  });

  it('No Tachanun on Chanukah', () => {
    const d = new HDate(28, 'Kislev', 5784);
    expect(shouldSayTachanun(d, 'shacharit').say).toBe(false);
  });

  it('No Tachanun on Friday Mincha', () => {
    const d = new HDate(new Date('2024-09-13T12:00:00Z')); // Friday
    expect(shouldSayTachanun(d, 'shacharit').say).toBe(true); // Assuming regular day
    expect(shouldSayTachanun(d, 'mincha').say).toBe(false);
  });

  it('Says Tachanun on a regular weekday', () => {
    const d = new HDate(15, 'Cheshvan', 5784); 
    // Wait, let's pick a known normal day
    // Cheshvan 15 5784 was Monday, Oct 30, 2023. No holiday.
    expect(shouldSayTachanun(d, 'shacharit').say).toBe(true);
  });

  it('Chabad: No Tachanun on 19 Kislev', () => {
    const d = new HDate(19, 'Kislev', 5784);
    expect(shouldSayTachanun(d, 'shacharit', 'chabad').say).toBe(false);
  });
});

describe('Tefillah Inserts', () => {
  it('Yaaleh Vyavo on Rosh Chodesh', () => {
    const d = new HDate(30, 'Av', 5784);
    expect(getTefillahInserts(d).yaalehVyavo).toBe(true);
  });

  it('Al HaNissim on Chanukah', () => {
    const d = new HDate(28, 'Kislev', 5784);
    expect(getTefillahInserts(d).alHanissim).toBe(true);
  });

  it('Full Hallel on Sukkot day 1', () => {
    const d = new HDate(15, 'Tishrei', 5784);
    expect(getTefillahInserts(d).hallel).toBe('full');
  });

  it('Half Hallel on Rosh Chodesh', () => {
    const d = new HDate(30, 'Av', 5784);
    expect(getTefillahInserts(d).hallel).toBe('half');
  });

  it('Aneinu on 17 Tammuz', () => {
    const d = new HDate(17, 'Tamuz', 5784);
    // Might be Sabbath causing a push, let's use 5783 where it was Thu, July 6
    const d2 = new HDate(17, 'Tamuz', 5783);
    expect(getTefillahInserts(d2).aneinu).toBe(true);
  });
});
