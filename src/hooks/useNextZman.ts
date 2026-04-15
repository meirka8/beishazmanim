import { useMemo } from 'react';
import type { ZmanEntry } from '../types';

export interface NextZmanInfo {
  zman: ZmanEntry;
  remainingMs: number;
  remainingFormatted: string;
}

export function useNextZman(zmanim: ZmanEntry[], currentTime: Date): NextZmanInfo | null {
  return useMemo(() => {
    const upcoming = zmanim.find(z => z.time > currentTime);
    if (!upcoming) return null;

    const remainingMs = upcoming.time.getTime() - currentTime.getTime();
    const totalMinutes = Math.floor(remainingMs / 60000);
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;

    const remainingFormatted = hours > 0
      ? `${hours} שע׳ ${String(minutes).padStart(2, '0')} דק׳`
      : `${minutes} דק׳`;

    return { zman: upcoming, remainingMs, remainingFormatted };
  }, [zmanim, currentTime]);
}
