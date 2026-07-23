import type { ThemeName, Zman, ZmanimDay } from "../types/zmanim";

function findByKey(day: ZmanimDay, key: string): Zman | undefined {
  return day.zmanim.find((z) => z.key.split("+").includes(key));
}

/**
 * Aurelian (Shabbat/Yom Tov) theme runs from the feed's own Candle Lighting time through local
 * midnight, then from midnight through Havdalah - entirely derived from already-fetched feed data,
 * no extra network calls or lat/long config needed. Falls back to a Saturday "Nightfall" entry as
 * the Havdalah boundary if the feed doesn't label it "Havdalah" outright.
 */
export function selectTheme(day: ZmanimDay | null, now: Date, override?: ThemeName): ThemeName {
  if (override) return override;
  if (!day) return "kodesh";

  const candleLighting = findByKey(day, "candleLighting");
  if (candleLighting && now.getTime() >= candleLighting.time.getTime()) return "aurelian";

  const isSaturday = now.getDay() === 6;
  const havdalah = findByKey(day, "havdalah") ?? (isSaturday ? findByKey(day, "nightfall") : undefined);
  if (havdalah && now.getTime() < havdalah.time.getTime()) return "aurelian";

  return "kodesh";
}
