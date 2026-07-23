import { Event, flags, getSedra, HDate, HebrewCalendar, Locale } from "@hebcal/core";
// Not re-exported from the package's public barrel in this version, despite being documented -
// import from the maintainers' own wildcard subpath export (`"./dist/esm/*"` in their package.json).
import { tachanun, type TachanunResult } from "@hebcal/core/dist/esm/tachanun";

export interface HebrewCalendarInfo {
  hdate: HDate;
  /** e.g. "כ״ז שבט תשפ״ה" */
  hebrewDateHe: string;
  /** This week's Torah portion, e.g. "משפטים" or "מטות-מסעי" */
  parashaHe: string;
  mevarchimHe: string | null;
  omerHe: string | null;
  tachanun: TachanunResult;
  /** Raw hebcal events occurring today - the input to tefillahEngine. */
  todaysEvents: Event[];
  isShabbat: boolean;
}

function renderParasha(hd: HDate, il: boolean): string {
  const sedra = getSedra(hd.getFullYear(), il).lookup(hd);
  return sedra.parsha.map((p) => Locale.gettext(p, "he-x-NoNikud")).join("-");
}

export function getHebrewCalendarInfo(date: Date, il: boolean): HebrewCalendarInfo {
  const hd = new HDate(date);

  // Look a week ahead so we can surface "Mevarchim HaChodesh" / Omer count alongside today's events.
  const events = HebrewCalendar.calendar({
    start: hd,
    end: hd.add(7, "d"),
    il,
    omer: true,
    shabbatMevarchim: true,
    noModern: true,
  });

  const todaysEvents = events.filter((ev) => ev.getDate().isSameDate(hd));
  const mevarchimEvent = events.find((ev) => (ev.getFlags() & flags.SHABBAT_MEVARCHIM) !== 0);
  const omerEvent = todaysEvents.find((ev) => (ev.getFlags() & flags.OMER_COUNT) !== 0);

  return {
    hdate: hd,
    hebrewDateHe: hd.renderGematriya(true),
    parashaHe: renderParasha(hd, il),
    mevarchimHe: mevarchimEvent?.render("he") ?? null,
    omerHe: omerEvent?.renderBrief("he") ?? null,
    tachanun: tachanun(hd, il),
    todaysEvents,
    isShabbat: date.getDay() === 6,
  };
}
