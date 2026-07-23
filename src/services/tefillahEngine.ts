import { type Event, flags, HDate } from "@hebcal/core";
import type { TefillahNote } from "../types/zmanim";

function hasFlag(events: Event[], mask: number): boolean {
  return events.some((ev) => (ev.getFlags() & mask) !== 0);
}

function hasExactDesc(events: Event[], desc: string): boolean {
  return events.some((ev) => ev.getDesc() === desc);
}

/**
 * Mashiv Haruach (vs. Morid HaTal) is said from Musaf of Shmini Atzeret (22 Tishrei)
 * through the last Amidah before Musaf of the first day of Pesach (14 Nisan).
 * Uses Nisan-based month numbering (1=Nisan..7=Tishrei..12/13=Adar).
 */
function isMashivHaruachSeason(hd: HDate): boolean {
  const month = hd.getMonth();
  const day = hd.getDate();
  if (month === 7) return day >= 22; // Tishrei, from Shmini Atzeret
  if (month >= 8 && month <= 13) return true; // Cheshvan through Adar/Adar II, in full
  if (month === 1) return day <= 14; // Nisan, until the day before Pesach
  return false;
}

/** The Gregorian-calendar start date (in Diaspora) that Vesein Tal Umatar begins each winter. */
function diasporaTalUmatarStart(gregorianYear: number): Date {
  const nextFeb = new Date(gregorianYear + 1, 1, 1);
  const nextYearIsLeap = new Date(nextFeb.getFullYear(), 1, 29).getMonth() === 1;
  // Traditional rule (holds through ~2100): Dec 5 in the year before a civil leap year, else Dec 4.
  return new Date(gregorianYear, 11, nextYearIsLeap ? 5 : 4);
}

/** Vesein Tal Umatar is requested from 7 Cheshvan (Israel) / early December (Diaspora) through 14 Nisan. */
function isVeseinTalUmatarSeason(hd: HDate, date: Date, il: boolean): boolean {
  const month = hd.getMonth();
  const day = hd.getDate();
  if (month === 1) return day <= 14; // Nisan, same end as Mashiv Haruach
  if (month >= 9 && month <= 13) return true; // Kislev through Adar/Adar II
  if (il) {
    return month === 8 && day >= 7; // Cheshvan, from the 7th
  }
  if (month === 8) return true; // Cheshvan, entirely (Diaspora start precedes it)
  if (month === 7) {
    const start = diasporaTalUmatarStart(date.getFullYear());
    return date >= start;
  }
  return false;
}

type HallelLevel = "full" | "half" | null;

function getHallelLevel(events: Event[], il: boolean): HallelLevel {
  const descs = events.map((ev) => ev.getDesc());
  const isChanukah = descs.some((d) => d.startsWith("Chanukah:"));
  const isSukkotFamily =
    descs.some((d) => d.startsWith("Sukkot")) ||
    hasExactDesc(events, "Shmini Atzeret") ||
    hasExactDesc(events, "Simchat Torah");
  const isShavuot = descs.some((d) => d.startsWith("Shavuot"));
  const isPesachFirstDay = hasExactDesc(events, "Pesach I") || (!il && hasExactDesc(events, "Pesach II"));
  const isPesachOtherDay = descs.some((d) => d.startsWith("Pesach")) && !isPesachFirstDay;

  if (isChanukah || isSukkotFamily || isShavuot || isPesachFirstDay) return "full";
  if (isPesachOtherDay || hasFlag(events, flags.ROSH_CHODESH)) return "half";
  return null;
}

const HALLEL_TEXT: Record<Exclude<HallelLevel, null>, string> = {
  full: "הלל שלם",
  half: "חצי הלל",
};

/**
 * Derives today's liturgical reminders from hebcal events + the Hebrew date, applying the
 * exact-match rules needed to avoid known false-positives (e.g. "Yom Kippur Katan" must not
 * trigger a "Yom Kippur" match; "Erev Purim" must not trigger Al HaNissim).
 */
export function getTefillahNotes(hd: HDate, events: Event[], il: boolean, date: Date): TefillahNote[] {
  const notes: TefillahNote[] = [];
  const descs = events.map((ev) => ev.getDesc());

  const isRoshHashanaOrYomKippur = descs.some((d) => d.startsWith("Rosh Hashana") || d === "Yom Kippur");
  const isYaalehVeyavo =
    hasFlag(events, flags.ROSH_CHODESH) ||
    hasFlag(events, flags.CHOL_HAMOED) ||
    (hasFlag(events, flags.CHAG) && !isRoshHashanaOrYomKippur);
  if (isYaalehVeyavo) {
    notes.push({ id: "yaaleh-veyavo", text: "יעלה ויבוא" });
  }

  const isChanukah = descs.some((d) => d.startsWith("Chanukah:"));
  const isPurim = hasExactDesc(events, "Purim") || hasExactDesc(events, "Shushan Purim");
  if (isChanukah || isPurim) {
    notes.push({ id: "al-hanissim", text: "על הניסים" });
  }

  const hallel = getHallelLevel(events, il);
  if (hallel) {
    notes.push({ id: "hallel", text: HALLEL_TEXT[hallel] });
  }

  if (hasFlag(events, flags.YOM_KIPPUR_KATAN)) {
    notes.push({ id: "yom-kippur-katan", text: "יום כיפור קטן" });
  }

  const tishreiDay1To10 = hd.getMonth() === 7 && hd.getDate() <= 10;
  if (tishreiDay1To10) {
    notes.push({ id: "aseret-yemei-teshuva", text: "המלך הקדוש · המלך המשפט" });
  }

  const isMinorFast = hasFlag(events, flags.MINOR_FAST) || hasFlag(events, flags.MAJOR_FAST);
  if (isMinorFast) {
    notes.push({ id: "aneinu", text: "עננו" });
  }

  notes.push({
    id: "seasonal-rain-dew",
    text: isMashivHaruachSeason(hd) ? "משיב הרוח ומוריד הגשם" : "מוריד הטל",
  });
  if (isVeseinTalUmatarSeason(hd, date, il)) {
    notes.push({ id: "tal-umatar", text: "ותן טל ומטר לברכה" });
  }

  return notes;
}
