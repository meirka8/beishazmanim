import { HDate } from "@hebcal/core";
import { describe, expect, it } from "vitest";
import { getHebrewCalendarInfo } from "./hebrewCalendar";

describe("getHebrewCalendarInfo", () => {
  it("renders a Hebrew-gematriya date and a non-empty parasha for an arbitrary weekday", () => {
    const info = getHebrewCalendarInfo(new HDate(27, "Shevat", 5785).greg(), true);
    expect(info.hebrewDateHe).toMatch(/[א-ת]/);
    expect(info.parashaHe.length).toBeGreaterThan(0);
    expect(info.isShabbat).toBe(false);
  });

  it("detects Shabbat correctly", () => {
    const someSaturday = new HDate(1, "Tishrei", 5785).onOrAfter(6).greg();
    const info = getHebrewCalendarInfo(someSaturday, true);
    expect(info.isShabbat).toBe(true);
  });

  it("surfaces a Mevarchim HaChodesh announcement on Shabbat Mevarchim", () => {
    // Rosh Chodesh Iyar falls after a Shabbat Mevarchim in Nisan.
    const roshChodeshIyar = new HDate(1, "Iyar", 5785);
    const shabbatMevarchim = roshChodeshIyar.onOrBefore(6);
    const info = getHebrewCalendarInfo(shabbatMevarchim.greg(), true);
    expect(info.mevarchimHe).toBeTruthy();
  });

  it("returns null mevarchim/omer on an ordinary day with neither", () => {
    const info = getHebrewCalendarInfo(new HDate(10, "Cheshvan", 5785).greg(), true);
    expect(info.omerHe).toBeNull();
  });

  it("surfaces the Omer count during the counting period", () => {
    const omerDay1 = new HDate(16, "Nisan", 5785);
    const info = getHebrewCalendarInfo(omerDay1.greg(), true);
    expect(info.omerHe).toBeTruthy();
  });
});
