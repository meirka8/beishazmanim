import { describe, it, expect } from 'vitest';
import { getActivePeriods } from './periodDetector';
import { HDate } from '@hebcal/core';

describe('periodDetector', () => {
  it('detects Omer properly', () => {
    // 16 Nissan is Omer Day 1
    const p1 = getActivePeriods(new HDate(16, 1, 5784));
    expect(p1.omer?.day).toBe(1);
    expect(p1.omer?.sefirah).toBe("Chesed she'b'Chesed");

    // 18 Iyar is Lag BaOmer, Day 33
    const p33 = getActivePeriods(new HDate(18, 2, 5784));
    expect(p33.omer?.day).toBe(33);
    expect(p33.omer?.weeksAndDays).toBe("4 שבועות ו5 ימים"); // 4 weeks and 5 days
    expect(p33.omer?.sefirah).toBe("Hod she'b'Hod");
  });

  it('detects Chol HaMoed', () => {
    const p = getActivePeriods(new HDate(16, 1, 5784), true); // IL
    expect(p.cholHamoed?.festival).toBe('pesach');
    expect(p.cholHamoed?.dayNumber).toBe(1);

    const outside = getActivePeriods(new HDate(16, 1, 5784), false); // Diaspora
    expect(outside.cholHamoed).toBeUndefined(); // 16 Nissan is Yom Tov
    const chmOut = getActivePeriods(new HDate(17, 1, 5784), false);
    expect(chmOut.cholHamoed?.dayNumber).toBe(1);
  });

  it('detects Chanukah', () => {
    const chanukah1 = getActivePeriods(new HDate(25, 9, 5784));
    expect(chanukah1.chanukahCandle).toBe(1);

    const chanukah8 = getActivePeriods(new HDate(2, 10, 5784)); 
    // Wait, let's just make sure we hit the 8th day based on month length.
    // Kislev can be 29 or 30 days. Let's use `add`
    const d8 = new HDate(25, 9, 5784).add(7, 'd');
    expect(getActivePeriods(d8).chanukahCandle).toBe(8);
  });

  it('detects Three Weeks and Nine Days', () => {
    const p1 = getActivePeriods(new HDate(18, 4, 5784));
    expect(p1.specialPeriod).toBe('three_weeks');

    const p2 = getActivePeriods(new HDate(8, 5, 5784));
    expect(p2.specialPeriod).toBe('nine_days');
  });

  it('detects Aseret Yemei Teshuvah', () => {
    const p = getActivePeriods(new HDate(4, 7, 5784));
    expect(p.specialPeriod).toBe('aseret_yemei_teshuvah');
  });
});
