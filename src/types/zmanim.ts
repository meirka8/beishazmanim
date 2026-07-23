export type PeriodIconKey =
  | "dawn"
  | "misheyakir"
  | "sunrise"
  | "shema"
  | "shacharit"
  | "midday"
  | "minchaGedolah"
  | "minchaKetanah"
  | "plagHamincha"
  | "candleLighting"
  | "sunset"
  | "nightfall"
  | "havdalah"
  | "fastBegins"
  | "fastEnds"
  | "midnight"
  | "generic";

export interface Zman {
  /** Stable slug: a known key (e.g. "sunrise") or a slugified fallback of the raw English label. */
  key: string;
  labelEn: string;
  labelHe: string;
  time: Date;
  iconKey: PeriodIconKey;
}

export interface ZmanimDay {
  /** Local calendar date (YYYY-MM-DD) this data represents. */
  date: string;
  locationName: string;
  /** Chronologically sorted clock-time zmanim (excludes durations like Shaah Zmanit). */
  zmanim: Zman[];
  shaahZmanitMinutes?: number;
  fetchedAt: number;
  /** True when served from cache after a failed live refetch. */
  stale?: boolean;
}

export interface PeriodInfo {
  /** Hebrew name of the upcoming zman - drives the hero heading. */
  label: string;
  next: Zman | null;
  previous: Zman | null;
  msRemaining: number | null;
  /** 0..1 progress across the previous -> next span. */
  progress: number;
  iconKey: PeriodIconKey;
}

export interface TefillahNote {
  id: string;
  text: string;
}

export type ThemeName = "kodesh" | "aurelian";
