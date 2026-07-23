import { flags, getHolidaysOnDate, HDate, type HolidayEvent } from "@hebcal/core";
import { describe, expect, it } from "vitest";
import { getTefillahNotes } from "./tefillahEngine";

const IL = true;

function eventsOn(hd: HDate): HolidayEvent[] {
  return getHolidaysOnDate(hd, IL) ?? [];
}

/** Scans `month` (1-30 range clamped to the month's real length) of `hyear` for the first day matching `pred`. */
function findDate(hyear: number, month: number, pred: (events: HolidayEvent[]) => boolean): HDate {
  const daysInMonth = HDate.daysInMonth(month, hyear);
  for (let day = 1; day <= daysInMonth; day++) {
    const hd = new HDate(day, month, hyear);
    if (pred(eventsOn(hd))) return hd;
  }
  throw new Error(`No matching date found in month ${month} of ${hyear}`);
}

function notesOf(hd: HDate) {
  return getTefillahNotes(hd, eventsOn(hd), IL, hd.greg()).map((n) => n.id);
}

describe("getTefillahNotes", () => {
  it("flags Rosh Chodesh Nisan with Yaaleh V'Yavo and Chatzi Hallel, not Al HaNissim", () => {
    const roshChodeshNisan = new HDate(1, "Nisan", 5785);
    const ids = notesOf(roshChodeshNisan);
    expect(ids).toContain("yaaleh-veyavo");
    expect(ids).toContain("hallel");
    expect(ids).not.toContain("al-hanissim");
  });

  it("flags Purim with Al HaNissim but NOT Erev Purim (exact-match, no .includes false-positive)", () => {
    const purim = findDate(5785, 12, (evs) => evs.some((e) => e.getDesc() === "Purim"));
    const erevPurim = new HDate(purim.getDate() - 1, purim.getMonth(), purim.getFullYear());

    expect(notesOf(purim)).toContain("al-hanissim");
    expect(notesOf(erevPurim)).not.toContain("al-hanissim");
  });

  it("flags Chanukah with Al HaNissim and Full Hallel", () => {
    const chanukahDay1 = findDate(5785, 9, (evs) => evs.some((e) => e.getDesc() === "Chanukah: 1 Candle"));
    const ids = notesOf(chanukahDay1);
    expect(ids).toContain("al-hanissim");
    expect(ids).toContain("hallel");
    const notes = getTefillahNotes(chanukahDay1, eventsOn(chanukahDay1), IL, chanukahDay1.greg());
    expect(notes.find((n) => n.id === "hallel")?.text).toBe("הלל שלם");
  });

  it("flags Yom Kippur Katan without matching plain Yom Kippur logic", () => {
    const ykk = findDate(5785, 2, (evs) => evs.some((e) => (e.getFlags() & flags.YOM_KIPPUR_KATAN) !== 0));
    const ids = notesOf(ykk);
    expect(ids).toContain("yom-kippur-katan");
    expect(ids).not.toContain("aseret-yemei-teshuva");
  });

  it("gives Chol HaMoed Sukkot both Yaaleh V'Yavo and Full Hallel", () => {
    const cholHamoedSukkot = findDate(5785, 7, (evs) => evs.some((e) => (e.getFlags() & flags.CHOL_HAMOED) !== 0));
    const ids = notesOf(cholHamoedSukkot);
    expect(ids).toContain("yaaleh-veyavo");
    expect(ids).toContain("hallel");
  });

  it("marks the Aseret Yemei Teshuva window (Tishrei 1-10) without tagging later Tishrei days", () => {
    const roshHashana = new HDate(1, "Tishrei", 5785);
    const tishrei15 = new HDate(15, "Tishrei", 5785);
    expect(notesOf(roshHashana)).toContain("aseret-yemei-teshuva");
    expect(notesOf(tishrei15)).not.toContain("aseret-yemei-teshuva");
  });

  it("switches the seasonal rain/dew phrase around Pesach and Shmini Atzeret", () => {
    const midWinter = new HDate(1, "Tevet", 5785);
    const midSummer = new HDate(1, "Tammuz", 5785);
    const winterNotes = getTefillahNotes(midWinter, eventsOn(midWinter), IL, midWinter.greg());
    const summerNotes = getTefillahNotes(midSummer, eventsOn(midSummer), IL, midSummer.greg());
    expect(winterNotes.find((n) => n.id === "seasonal-rain-dew")?.text).toBe("משיב הרוח ומוריד הגשם");
    expect(summerNotes.find((n) => n.id === "seasonal-rain-dew")?.text).toBe("מוריד הטל");
  });

  it("requests Vesein Tal Umatar in Israel from 7 Cheshvan", () => {
    const before = new HDate(6, "Cheshvan", 5785);
    const on = new HDate(7, "Cheshvan", 5785);
    expect(notesOf(before)).not.toContain("tal-umatar");
    expect(notesOf(on)).toContain("tal-umatar");
  });
});
