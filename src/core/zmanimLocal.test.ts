import { describe, it, expect } from 'vitest';
import { computeLocalZmanim } from './zmanimService';
import { defaultConfig } from '../config/defaultConfig';

describe('zmanimService local', () => {
  it('returns all standard zmanim', () => {
    const d = new Date('2024-03-20T12:00:00Z'); // Equinox
    const z = computeLocalZmanim(d, defaultConfig);
    expect(z.zmanim.length).toBeGreaterThanOrEqual(12);
    expect(z.zmanim.map(x => x.name)).toContain('Dawn (Alot)');
    expect(z.zmanim.map(x => x.name)).toContain('Sunset');
  });

  it('zmanim are in chronological order', () => {
    const d = new Date('2024-03-20T12:00:00Z');
    const z = computeLocalZmanim(d, defaultConfig);
    for (let i = 0; i < z.zmanim.length - 1; i++) {
        expect(z.zmanim[i].time.getTime()).toBeLessThanOrEqual(z.zmanim[i+1].time.getTime());
    }
  });

  it('candle lighting is returned on Friday', () => {
    const d = new Date('2024-03-22T12:00:00Z'); // Friday
    const z = computeLocalZmanim(d, defaultConfig);
    expect(z.candleLighting).toBeDefined();
  });

  it('candle lighting is NOT returned on Tuesday', () => {
    const d = new Date('2024-03-19T12:00:00Z'); // Tuesday
    const z = computeLocalZmanim(d, defaultConfig);
    expect(z.candleLighting).toBeUndefined();
  });

  it('Shabbat end is returned on Shabbat', () => {
    const d = new Date('2024-03-23T12:00:00Z'); // Saturday
    const z = computeLocalZmanim(d, defaultConfig);
    expect(z.shabbatEnd).toBeDefined();
  });

  it('Fast times on 17 Tammuz', () => {
    // 5783 17 Tammuz is July 6, 2023
    const d = new Date('2023-07-06T12:00:00Z');
    const z = computeLocalZmanim(d, defaultConfig);
    expect(z.fastStart).toBeDefined();
    expect(z.fastEnd).toBeDefined();
  });

  it('Erev Pesach chametz times', () => {
    // 14 Nisan 5784 is April 22, 2024
    const d = new Date('2024-04-22T12:00:00Z');
    const z = computeLocalZmanim(d, defaultConfig);
    expect(z.zmanim.map(x => x.name)).toContain('Latest Chametz Eating');
    expect(z.zmanim.map(x => x.name)).toContain('Latest Chametz Burning');
  });
});
