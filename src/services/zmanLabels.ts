import type { PeriodIconKey } from "../types/zmanim";

interface LabelInfo {
  key: string;
  labelHe: string;
  iconKey: PeriodIconKey;
}

/** Strip curly quotes / extra whitespace so feed text matches dictionary keys reliably. */
function normalize(label: string): string {
  return label
    .toLowerCase()
    .replace(/[‘’“”"]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

const DICTIONARY: Record<string, LabelInfo> = {
  "dawn (alot hashachar)": { key: "dawn", labelHe: "עלות השחר", iconKey: "dawn" },
  "earliest tallit and tefillin (misheyakir)": {
    key: "misheyakir",
    labelHe: "משיכיר (טלית ותפילין)",
    iconKey: "misheyakir",
  },
  "sunrise (hanetz hachamah)": { key: "sunrise", labelHe: "נץ החמה", iconKey: "sunrise" },
  "latest shema": { key: "latestShema", labelHe: "סוף זמן קריאת שמע", iconKey: "shema" },
  "latest shacharit": { key: "latestShacharit", labelHe: "סוף זמן תפילה", iconKey: "shacharit" },
  "midday (chatzot hayom)": { key: "midday", labelHe: "חצות היום", iconKey: "midday" },
  "earliest mincha (mincha gedolah)": {
    key: "minchaGedolah",
    labelHe: "מנחה גדולה",
    iconKey: "minchaGedolah",
  },
  "mincha ketanah (small mincha)": {
    key: "minchaKetanah",
    labelHe: "מנחה קטנה",
    iconKey: "minchaKetanah",
  },
  "plag hamincha (half of mincha)": {
    key: "plagHamincha",
    labelHe: "פלג המנחה",
    iconKey: "plagHamincha",
  },
  "candle lighting": { key: "candleLighting", labelHe: "הדלקת נרות", iconKey: "candleLighting" },
  "sunset (shkiah)": { key: "sunset", labelHe: "שקיעת החמה", iconKey: "sunset" },
  "nightfall (tzeit hakochavim)": { key: "nightfall", labelHe: "צאת הכוכבים", iconKey: "nightfall" },
  havdalah: { key: "havdalah", labelHe: "הבדלה", iconKey: "havdalah" },
  "fast begins": { key: "fastBegins", labelHe: "תחילת הצום", iconKey: "fastBegins" },
  "fast ends": { key: "fastEnds", labelHe: "צאת הצום", iconKey: "fastEnds" },
  "midnight (chatzot halailah)": { key: "midnight", labelHe: "חצות הלילה", iconKey: "midnight" },
};

function slugify(label: string): string {
  return (
    label
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "zman"
  );
}

/**
 * Resolves a raw English feed label (possibly compound, e.g. "Nightfall (Tzeit Hakochavim) | Fast Ends")
 * into a stable key + Hebrew display text + icon. Unknown labels fall back to the raw text rather than
 * throwing, so an unexpected feed entry doesn't blank the screen.
 */
export function resolveZmanLabel(rawLabel: string): LabelInfo {
  const parts = rawLabel
    .split("|")
    .map((p) => p.trim())
    .filter(Boolean);

  const resolved = parts.map((part) => DICTIONARY[normalize(part)]);
  const known = resolved.filter((r): r is LabelInfo => Boolean(r));

  if (known.length === 0) {
    return { key: slugify(rawLabel), labelHe: rawLabel, iconKey: "generic" };
  }
  if (known.length === parts.length) {
    return {
      key: known.map((r) => r.key).join("+"),
      labelHe: known.map((r) => r.labelHe).join(" / "),
      // prefer the last (most specific, e.g. Fast Ends) part's icon
      iconKey: known[known.length - 1].iconKey,
    };
  }
  // partial match: use whichever part resolved, keep the raw text for the unresolved part
  return {
    key: parts.map((part, i) => resolved[i]?.key ?? slugify(part)).join("+"),
    labelHe: parts.map((part, i) => resolved[i]?.labelHe ?? part).join(" / "),
    iconKey: known[known.length - 1].iconKey,
  };
}
