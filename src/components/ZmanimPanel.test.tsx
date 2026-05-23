import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ZmanimPanel } from './ZmanimPanel';
import type { ZmanimDay, ZmanEntry } from '../types';

// Mock useNextZman to avoid internal hook issues
vi.mock('../hooks/useNextZman', () => ({
  useNextZman: () => null,
}));

function makeEntry(name: string, nameHe: string, hour: number, icon?: string): ZmanEntry {
  const t = new Date('2024-06-15T00:00:00');
  t.setHours(hour, 0, 0, 0);
  return { name, nameHe, time: t, category: 'morning', icon };
}

const baseZmanim: ZmanEntry[] = [
  makeEntry('Sunrise', 'הנץ החמה', 5, 'sunrise'),
  makeEntry('Sunset', 'שקיעה', 19, 'sunset'),
  makeEntry('Nightfall', 'צאת הכוכבים', 20, 'stars'),
];

const baseDay: ZmanimDay = {
  date: new Date('2024-06-15'),
  hebrewDate: '9 Sivan 5784',
  zmanim: baseZmanim,
};

describe('ZmanimPanel', () => {
  it('renders all zmanim rows', () => {
    const now = new Date('2024-06-15T04:00:00');
    render(<ZmanimPanel zmanimDay={baseDay} currentTime={now} />);
    expect(screen.getByText('הנץ החמה')).toBeTruthy();
    expect(screen.getByText('שקיעה')).toBeTruthy();
    expect(screen.getByText('צאת הכוכבים')).toBeTruthy();
  });

  it('renders SVG icons for sunrise/sunset/stars', () => {
    const now = new Date('2024-06-15T04:00:00');
    const { container } = render(<ZmanimPanel zmanimDay={baseDay} currentTime={now} />);
    const svgs = container.querySelectorAll('svg[aria-hidden="true"]');
    expect(svgs.length).toBeGreaterThanOrEqual(3);
  });

  it('shows candle lighting row when present', () => {
    const now = new Date('2024-06-15T04:00:00');
    const day: ZmanimDay = {
      ...baseDay,
      candleLighting: new Date('2024-06-15T19:30:00'),
    };
    render(<ZmanimPanel zmanimDay={day} currentTime={now} />);
    expect(screen.getByText('הדלקת נרות')).toBeTruthy();
  });

  it('does not show candle lighting when absent', () => {
    const now = new Date('2024-06-15T04:00:00');
    render(<ZmanimPanel zmanimDay={baseDay} currentTime={now} />);
    expect(screen.queryByText('הדלקת נרות')).toBeNull();
  });
});
