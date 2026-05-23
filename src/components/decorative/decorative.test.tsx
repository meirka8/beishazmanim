import { describe, it, expect } from 'vitest';
import { render } from '@testing-library/react';
import { CandleIcon } from './CandleIcon';
import { TorahFinials } from './TorahFinials';
import { SeasonalAccent, getSeasonFromPeriods } from './SeasonalAccent';
import { SunriseIcon } from './SunriseIcon';
import { SunsetIcon } from './SunsetIcon';
import { StarsIcon } from './StarsIcon';
import { MoonIcon } from './MoonIcon';

describe('CandleIcon', () => {
  it('renders 2 flames by default', () => {
    const { container } = render(<CandleIcon />);
    const flames = container.querySelectorAll('.candle-flame');
    expect(flames).toHaveLength(2);
  });

  it('renders 1 flame when count=1', () => {
    const { container } = render(<CandleIcon count={1} />);
    const flames = container.querySelectorAll('.candle-flame');
    expect(flames).toHaveLength(1);
  });

  it('renders 8 flames for Chanukah', () => {
    const { container } = render(<CandleIcon count={8} />);
    const flames = container.querySelectorAll('.candle-flame');
    expect(flames).toHaveLength(8);
  });

  it('applies staggered animation-delay to flames', () => {
    const { container } = render(<CandleIcon count={3} />);
    const flames = container.querySelectorAll('.candle-flame');
    expect((flames[0] as HTMLElement).style.animationDelay).toBe('0s');
    expect((flames[1] as HTMLElement).style.animationDelay).toBe('0.7s');
    expect((flames[2] as HTMLElement).style.animationDelay).toBe('1.4s');
  });
});

describe('TorahFinials', () => {
  it('renders an SVG', () => {
    const { container } = render(<TorahFinials side="right" />);
    expect(container.querySelector('svg')).toBeTruthy();
  });

  it('mirrors for left side', () => {
    const { container } = render(<TorahFinials side="left" />);
    const svg = container.querySelector('svg') as SVGElement;
    expect(svg.style.transform).toBe('scaleX(-1)');
  });

  it('does not mirror for right side', () => {
    const { container } = render(<TorahFinials side="right" />);
    const svg = container.querySelector('svg') as SVGElement;
    expect(svg.style.transform).toBe('');
  });
});

describe('SeasonalAccent', () => {
  it('renders nothing for null season', () => {
    const { container } = render(<SeasonalAccent season={null} />);
    expect(container.firstChild).toBeNull();
  });

  it.each(['chanukah', 'omer', 'sukkot', 'pesach'] as const)('renders SVG for %s', (season) => {
    const { container } = render(<SeasonalAccent season={season} />);
    expect(container.querySelector('svg')).toBeTruthy();
  });
});

describe('getSeasonFromPeriods', () => {
  it('returns null for null periods', () => {
    expect(getSeasonFromPeriods(null)).toBeNull();
  });

  it('returns chanukah when chanukahCandle is set', () => {
    expect(getSeasonFromPeriods({ chanukahCandle: 3 })).toBe('chanukah');
  });

  it('returns omer when omer is set', () => {
    expect(getSeasonFromPeriods({ omer: { day: 5, weeksAndDays: '', sefirah: '', sefirahHe: '' } })).toBe('omer');
  });

  it('returns sukkot for cholHamoed sukkot', () => {
    expect(getSeasonFromPeriods({ cholHamoed: { festival: 'sukkot', dayNumber: 1 } })).toBe('sukkot');
  });

  it('returns pesach for cholHamoed pesach', () => {
    expect(getSeasonFromPeriods({ cholHamoed: { festival: 'pesach', dayNumber: 2 } })).toBe('pesach');
  });
});

describe('Small icons', () => {
  it('SunriseIcon renders SVG', () => {
    const { container } = render(<SunriseIcon />);
    expect(container.querySelector('svg')).toBeTruthy();
  });

  it('SunsetIcon renders SVG', () => {
    const { container } = render(<SunsetIcon />);
    expect(container.querySelector('svg')).toBeTruthy();
  });

  it('StarsIcon renders SVG', () => {
    const { container } = render(<StarsIcon />);
    expect(container.querySelector('svg')).toBeTruthy();
  });

  it('MoonIcon renders SVG', () => {
    const { container } = render(<MoonIcon />);
    expect(container.querySelector('svg')).toBeTruthy();
  });
});
