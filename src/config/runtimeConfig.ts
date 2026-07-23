import type { ThemeName } from "../types/zmanim";

export const DEFAULT_LOCATION_ID = "704";
export const DEFAULT_CONGREGATION_NAME = "לוח זמנים";

export interface RuntimeConfig {
  locationId: string;
  locationType: string;
  /** Israel (default) vs Diaspora calendar rules - affects Yom Tov day count and some Parasha splits. */
  diaspora: boolean;
  /** Force a theme instead of auto-switching for Shabbat/Yom Tov. */
  themeOverride?: ThemeName;
  congregationName: string;
}

function parseTheme(value: string | null): ThemeName | undefined {
  return value === "kodesh" || value === "aurelian" ? value : undefined;
}

export function getRuntimeConfig(): RuntimeConfig {
  const params = new URLSearchParams(window.location.search);
  return {
    locationId: params.get("locationId") ?? DEFAULT_LOCATION_ID,
    locationType: params.get("locationType") ?? "1",
    diaspora: params.get("diaspora") === "1",
    themeOverride: parseTheme(params.get("theme")),
    congregationName: params.get("name") ?? DEFAULT_CONGREGATION_NAME,
  };
}
