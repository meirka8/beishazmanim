import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';

// Mock hooks to avoid hebcal computation
vi.mock('../hooks/useTime', () => ({
  useTime: () => new Date('2024-06-15T10:00:00'),
}));

vi.mock('../hooks/useInfoscreenData', () => ({
  useInfoscreenData: () => ({
    zmanimDay: {
      date: new Date('2024-06-15'),
      hebrewDate: '9 Sivan 5784',
      zmanim: [
        { name: 'Sunrise', nameHe: 'הנץ החמה', time: new Date('2024-06-15T05:30:00'), category: 'morning', icon: 'sunrise' },
        { name: 'Sunset', nameHe: 'שקיעה', time: new Date('2024-06-15T19:45:00'), category: 'evening', icon: 'sunset' },
      ],
    },
    hdateInfo: {
      hdate: { render: () => 'ט׳ סיון תשפ״ד' },
      day: 9,
      month: 'Sivan',
      year: 5784,
      dayOfWeek: 6,
      holidays: [],
      isRoshChodesh: false,
    },
    parsha: { name: 'Naso', nameHe: 'נשא', isDouble: false },
    inserts: { yaalehVyavo: false, alHanissim: false, hallel: null, mashivHaruach: false, vtenTalUmatar: false, aneinu: false },
    tachanunShacharit: { say: true, reason: '' },
    tachanunMincha: { say: true, reason: '' },
    periods: null,
    theme: 'weekday',
  }),
}));

vi.mock('../hooks/useNextZman', () => ({
  useNextZman: () => null,
}));

import { Layout } from './Layout';

describe('Layout', () => {
  it('renders without crashing', () => {
    const { container } = render(<Layout />);
    expect(container.querySelector('main')).toBeTruthy();
  });

  it('has background texture element', () => {
    const { container } = render(<Layout />);
    // BackgroundTexture renders a fixed div with noise filter
    const fixedDivs = container.querySelectorAll('.fixed');
    expect(fixedDivs.length).toBeGreaterThanOrEqual(1);
  });
});
