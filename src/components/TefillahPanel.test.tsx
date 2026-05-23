import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { TefillahPanel } from './TefillahPanel';
import type { ParshaInfo } from '../types';
import type { TefillahInserts, TachanunStatus } from '../core/tefillahEngine';

const parsha: ParshaInfo = {
  name: 'Bereshit',
  nameHe: 'בראשית',
  isDouble: false,
};

const inserts: TefillahInserts = {
  yaalehVyavo: false,
  alHanissim: false,
  hallel: null,
  mashivHaruach: true,
  vtenTalUmatar: true,
  aneinu: false,
};

const tachanunYes: TachanunStatus = { say: true, reason: '' };
const tachanunNo: TachanunStatus = { say: false, reason: 'ראש חודש' };

describe('TefillahPanel', () => {
  it('renders parsha name', () => {
    render(
      <TefillahPanel parsha={parsha} inserts={inserts} tachanunShacharit={tachanunYes} tachanunMincha={tachanunYes} />
    );
    expect(screen.getByText('בראשית')).toBeTruthy();
  });

  it('renders Torah finial SVGs flanking parsha', () => {
    const { container } = render(
      <TefillahPanel parsha={parsha} inserts={inserts} tachanunShacharit={tachanunYes} tachanunMincha={tachanunYes} />
    );
    // Two TorahFinials (left + right)
    const svgs = container.querySelectorAll('svg[aria-hidden="true"]');
    expect(svgs.length).toBeGreaterThanOrEqual(2);
  });

  it('shows tachanun reason when not saying', () => {
    render(
      <TefillahPanel parsha={parsha} inserts={inserts} tachanunShacharit={tachanunNo} tachanunMincha={tachanunYes} />
    );
    expect(screen.getByText(/ראש חודש/)).toBeTruthy();
  });

  it('renders insert badges for active inserts', () => {
    const activeInserts: TefillahInserts = {
      ...inserts,
      yaalehVyavo: true,
      hallel: 'full',
    };
    render(
      <TefillahPanel parsha={parsha} inserts={activeInserts} tachanunShacharit={tachanunYes} tachanunMincha={tachanunYes} />
    );
    expect(screen.getByText('יעלה ויבוא')).toBeTruthy();
    expect(screen.getByText('הלל שלם')).toBeTruthy();
  });
});
