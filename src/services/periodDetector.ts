import type { PeriodInfo, Zman } from "../types/zmanim";

function clamp01(n: number): number {
  return Math.min(1, Math.max(0, n));
}

/**
 * Finds where `now` sits within today's chronologically-sorted zmanim: the next upcoming one
 * (drives the hero heading/countdown) and the one before it (start of the current halachic period).
 */
export function detectPeriod(zmanim: Zman[], now: Date): PeriodInfo {
  const nowMs = now.getTime();
  const nextIndex = zmanim.findIndex((z) => z.time.getTime() > nowMs);
  const next = nextIndex === -1 ? null : zmanim[nextIndex];
  const previous = nextIndex === -1 ? (zmanim[zmanim.length - 1] ?? null) : zmanim[nextIndex - 1] ?? null;

  let progress = 0;
  if (previous && next) {
    const total = next.time.getTime() - previous.time.getTime();
    const elapsed = nowMs - previous.time.getTime();
    progress = total > 0 ? clamp01(elapsed / total) : 0;
  } else if (!next && previous) {
    progress = 1;
  }

  const active = next ?? previous;

  return {
    label: active?.labelHe ?? "",
    next,
    previous,
    msRemaining: next ? next.time.getTime() - nowMs : null,
    progress,
    iconKey: active?.iconKey ?? "generic",
  };
}
