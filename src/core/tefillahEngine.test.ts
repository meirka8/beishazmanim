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

  it('No Tachanun on Purim (14 Adar)', () => {
    const d = new HDate(14, 'Adar', 5783); // non-leap year
    expect(shouldSayTachanun(d, 'shacharit').say).toBe(false);
    expect(shouldSayTachanun(d, 'shacharit').reason).toBe('פורים');
  });

  it('No Tachanun on Lag BaOmer', () => {
    const d = new HDate(18, 'Iyar', 5784);
    expect(shouldSayTachanun(d, 'shacharit').say).toBe(false);
    expect(shouldSayTachanun(d, 'shacharit').reason).toBe('ל״ג בעומר');
  });

  it('No Tachanun on Erev Rosh Hashanah (29 Elul)', () => {
    const d = new HDate(29, 'Elul', 5784);
    expect(shouldSayTachanun(d, 'shacharit').say).toBe(false);
    expect(shouldSayTachanun(d, 'shacharit').reason).toBe('ערב ראש השנה');
  });

  it('No Tachanun on Erev Yom Kippur (9 Tishrei)', () => {
    const d = new HDate(9, 'Tishrei', 5784);
    expect(shouldSayTachanun(d, 'shacharit').say).toBe(false);
    expect(shouldSayTachanun(d, 'shacharit').reason).toBe('ערב יום כיפור');
  });

  it('Chabad: No Tachanun 9-13 Tishrei', () => {
    for (let day = 9; day <= 13; day++) {
      const d = new HDate(day, 'Tishrei', 5784);
      expect(shouldSayTachanun(d, 'shacharit', 'chabad').say).toBe(false);
    }
  });

  it('No Tachanun on Isru Chag', () => {
    // Isru Chag Sukkot: 23 Tishrei 5784 (can't test Pesach since entire Nissan has no tachanun)
    const d = new HDate(23, 'Tishrei', 5784);
    expect(shouldSayTachanun(d, 'shacharit').say).toBe(false);
  });

  it('No Tachanun at Erev Rosh Chodesh Mincha', () => {
    // 29 Cheshvan 5784: Erev Rosh Chodesh Kislev
    const d = new HDate(29, 'Cheshvan', 5784);
    expect(shouldSayTachanun(d, 'shacharit').say).toBe(true);
    expect(shouldSayTachanun(d, 'mincha').say).toBe(false);
  });

  it('No Tachanun on Chol HaMoed', () => {
    const d = new HDate(17, 'Tishrei', 5784); // Chol HaMoed Sukkot
    expect(shouldSayTachanun(d, 'shacharit').say).toBe(false);
    expect(shouldSayTachanun(d, 'shacharit').reason).toBe('חול המועד');
  });

  it('No Tachanun on Shabbat', () => {
    // Find a Shabbat: 14 Elul 5784 is Saturday (Sep 14, 2024 is Shabbat)
    const d = new HDate(new Date('2024-09-14T12:00:00Z'));
    expect(shouldSayTachanun(d, 'shacharit').say).toBe(false);
    expect(shouldSayTachanun(d, 'shacharit').reason).toBe('שבת');
  });

  it('Chabad: No Tachanun on 12-13 Tammuz', () => {
    const d12 = new HDate(12, 'Tamuz', 5784);
    const d13 = new HDate(13, 'Tamuz', 5784);
    expect(shouldSayTachanun(d12, 'shacharit', 'chabad').say).toBe(false);
    expect(shouldSayTachanun(d13, 'shacharit', 'chabad').say).toBe(false);
  });

  it('Returns correct reason strings', () => {
    expect(shouldSayTachanun(new HDate(15, 'Shvat', 5784), 'shacharit').reason).toBe('ט״ו בשבט');
    expect(shouldSayTachanun(new HDate(1, 'Nisan', 5784), 'shacharit').reason).toBe('חודש ניסן');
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
    // Use 5783 where 17 Tammuz was Thu, July 6 (not postponed)
    const d = new HDate(17, 'Tamuz', 5783);
    expect(getTefillahInserts(d).aneinu).toBe(true);
  });

  it('Ya\'aleh V\'yavo on Chol HaMoed Sukkot', () => {
    const d = new HDate(17, 'Tishrei', 5784);
    expect(getTefillahInserts(d).yaalehVyavo).toBe(true);
  });

  it('Al HaNissim on last day of Chanukah', () => {
    const last = new HDate(25, 'Kislev', 5784).add(7, 'd');
    expect(getTefillahInserts(last).alHanissim).toBe(true);
  });

  it('No Al HaNissim on 13 Adar (Ta\'anit Esther)', () => {
    const d = new HDate(13, 'Adar', 5783);
    expect(getTefillahInserts(d).alHanissim).toBe(false);
  });

  it('Full Hallel on all 8 days of Chanukah', () => {
    const start = new HDate(25, 'Kislev', 5784);
    for (let i = 0; i < 8; i++) {
      const day = start.add(i, 'd');
      expect(getTefillahInserts(day).hallel).toBe('full');
    }
  });

  it('No Hallel on regular weekday', () => {
    const d = new HDate(15, 'Cheshvan', 5784);
    expect(getTefillahInserts(d).hallel).toBeNull();
  });

  it('Mashiv HaRuach active after Shmini Atzeret', () => {
    const d = new HDate(23, 'Tishrei', 5784);
    expect(getTefillahInserts(d).mashivHaruach).toBe(true);
  });

  it('Mashiv HaRuach not active in summer', () => {
    const d = new HDate(15, 'Iyar', 5784);
    expect(getTefillahInserts(d).mashivHaruach).toBe(false);
  });

  it('V\'ten Tal Umatar active on 8 Cheshvan (Eretz Yisrael)', () => {
    const d = new HDate(8, 'Cheshvan', 5784);
    expect(getTefillahInserts(d, true).vtenTalUmatar).toBe(true);
  });

  it('V\'ten Tal Umatar not active before 7 Cheshvan (EY)', () => {
    const d = new HDate(5, 'Cheshvan', 5784);
    expect(getTefillahInserts(d, true).vtenTalUmatar).toBe(false);
  });

  it('No Aneinu on a regular weekday', () => {
    const d = new HDate(15, 'Cheshvan', 5784);
    expect(getTefillahInserts(d).aneinu).toBe(false);
  });

  it('Full Hallel on Shavuot', () => {
    const d = new HDate(6, 'Sivan', 5784);
    expect(getTefillahInserts(d, true).hallel).toBe('full');
  });

  it('Half Hallel on Pesach day 7 (EY)', () => {
    const d = new HDate(21, 'Nisan', 5784);
    expect(getTefillahInserts(d, true).hallel).toBe('half');
  });
});
