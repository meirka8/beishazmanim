import type { RuntimeConfig } from "../config/runtimeConfig";
import type { Zman, ZmanimDay } from "../types/zmanim";
import { resolveZmanLabel } from "./zmanLabels";

/**
 * Chabad's feed sends no Access-Control-Allow-Origin header, so a static site must relay through
 * a CORS proxy. Isolated behind this one constant so the relay is a one-line swap if it goes down.
 */
const PROXY_URL = (url: string) => `https://corsproxy.io/?url=${encodeURIComponent(url)}`;

const CACHE_KEY_PREFIX = "beishazmanim:zmanim-cache:";

export function buildChabadFeedUrl(config: Pick<RuntimeConfig, "locationId" | "locationType">): string {
  const params = new URLSearchParams({
    locationId: config.locationId,
    locationType: config.locationType,
    bDef: "0",
    before: "30",
  });
  return `https://www.chabad.org/tools/rss/zmanim.xml?${params.toString()}`;
}

const TIME_RE = /^(\d{1,2}):(\d{2})\s*(AM|PM)$/i;
const DURATION_RE = /^(\d{1,2}):(\d{2})\s*min\.?$/i;
const DATE_SUFFIX_RE = /\s*--\s*\(([^)]*)\)\s*$/;
const DATE_RE = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/;

function parseClockTime(dateStr: string, timeStr: string): Date | null {
  const dateMatch = dateStr.match(DATE_RE);
  const timeMatch = timeStr.match(TIME_RE);
  if (!dateMatch || !timeMatch) return null;
  const [, mStr, dStr, yStr] = dateMatch;
  const [, hStr, minStr, meridiem] = timeMatch;
  let hour = Number(hStr) % 12;
  if (meridiem.toUpperCase() === "PM") hour += 12;
  return new Date(Number(yStr), Number(mStr) - 1, Number(dStr), hour, Number(minStr), 0, 0);
}

function toIsoDate(dateStr: string): string | null {
  const m = dateStr.match(DATE_RE);
  if (!m) return null;
  const [, mStr, dStr, yStr] = m;
  return `${yStr}-${mStr.padStart(2, "0")}-${dStr.padStart(2, "0")}`;
}

/** Pure parser: RSS XML text -> ZmanimDay. Kept separate from fetching so it's directly unit-testable. */
export function parseZmanimXml(xml: string, fetchedAt: number = Date.now()): ZmanimDay {
  const doc = new DOMParser().parseFromString(xml, "text/xml");
  if (doc.querySelector("parsererror")) {
    throw new Error("Failed to parse zmanim feed XML");
  }

  const channelTitle = doc.querySelector("channel > title")?.textContent ?? "";
  const locationMatch = channelTitle.match(/for (.+?) on [A-Za-z]+day,/);
  const locationName = locationMatch?.[1]?.trim() ?? "";

  const zmanim: Zman[] = [];
  let shaahZmanitMinutes: number | undefined;
  let date: string | null = null;

  for (const item of Array.from(doc.querySelectorAll("item"))) {
    const title = item.querySelector("title")?.textContent?.trim() ?? "";
    const category = item.querySelector("category")?.textContent?.trim() ?? "";

    const dateSuffixMatch = title.match(DATE_SUFFIX_RE);
    if (!dateSuffixMatch) continue;
    const dateStr = dateSuffixMatch[1].trim();
    date ??= toIsoDate(dateStr);

    const withoutDateSuffix = title.replace(DATE_SUFFIX_RE, "").trim();
    const lastDashIdx = withoutDateSuffix.lastIndexOf(" - ");
    if (lastDashIdx === -1) continue;
    const rawLabel = withoutDateSuffix.slice(0, lastDashIdx).trim();
    const valuePart = (category || withoutDateSuffix.slice(lastDashIdx + 3)).trim();

    const durationMatch = valuePart.match(DURATION_RE);
    if (durationMatch) {
      shaahZmanitMinutes = Number(durationMatch[1]) + Number(durationMatch[2]) / 60;
      continue;
    }

    const time = parseClockTime(dateStr, valuePart);
    if (!time) continue;

    const { key, labelHe, iconKey } = resolveZmanLabel(rawLabel);
    zmanim.push({ key, labelEn: rawLabel, labelHe, time, iconKey });
  }

  zmanim.sort((a, b) => a.time.getTime() - b.time.getTime());

  return {
    date: date ?? new Date(fetchedAt).toISOString().slice(0, 10),
    locationName,
    zmanim,
    shaahZmanitMinutes,
    fetchedAt,
  };
}

function cacheKey(locationId: string): string {
  return `${CACHE_KEY_PREFIX}${locationId}`;
}

interface SerializedZmanimDay extends Omit<ZmanimDay, "zmanim"> {
  zmanim: (Omit<Zman, "time"> & { time: string })[];
}

function loadCachedDay(locationId: string): ZmanimDay | null {
  try {
    const raw = localStorage.getItem(cacheKey(locationId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SerializedZmanimDay;
    return { ...parsed, zmanim: parsed.zmanim.map((z) => ({ ...z, time: new Date(z.time) })) };
  } catch {
    return null;
  }
}

function saveCachedDay(locationId: string, day: ZmanimDay): void {
  try {
    localStorage.setItem(cacheKey(locationId), JSON.stringify(day));
  } catch {
    // storage unavailable or full - caching is a resilience nicety, not required for correctness
  }
}

/**
 * Fetches + parses today's zmanim. On any failure (network, proxy, parse), falls back to the last
 * successfully cached day for this location (flagged `stale`) rather than surfacing a blank screen.
 */
export async function fetchZmanimDay(config: Pick<RuntimeConfig, "locationId" | "locationType">): Promise<ZmanimDay> {
  try {
    const res = await fetch(PROXY_URL(buildChabadFeedUrl(config)));
    if (!res.ok) throw new Error(`Zmanim feed request failed with status ${res.status}`);
    const xml = await res.text();
    const day = parseZmanimXml(xml);
    saveCachedDay(config.locationId, day);
    return day;
  } catch (err) {
    const cached = loadCachedDay(config.locationId);
    if (cached) return { ...cached, stale: true };
    throw err;
  }
}
