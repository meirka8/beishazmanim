import { describe, expect, it } from "vitest";
import { selectTheme } from "./selectTheme";
import type { Zman, ZmanimDay } from "../types/zmanim";

function zman(key: string, hour: number, day = 1): Zman {
  return { key, labelEn: key, labelHe: key, time: new Date(2026, 0, day, hour, 0), iconKey: "generic" };
}

function day(zmanim: Zman[]): ZmanimDay {
  return { date: "2026-01-01", locationName: "Test", zmanim, fetchedAt: 0 };
}

describe("selectTheme", () => {
  it("defaults to kodesh with no data", () => {
    expect(selectTheme(null, new Date())).toBe("kodesh");
  });

  it("respects an explicit override regardless of data", () => {
    expect(selectTheme(null, new Date(), "aurelian")).toBe("aurelian");
  });

  it("stays kodesh on an ordinary weekday with no candle lighting/havdalah", () => {
    const d = day([zman("sunrise", 6), zman("sunset", 18)]);
    expect(selectTheme(d, new Date(2026, 0, 1, 12, 0))).toBe("kodesh");
  });

  it("switches to aurelian at candle lighting time and stays through midnight", () => {
    const d = day([zman("candleLighting", 17)]);
    expect(selectTheme(d, new Date(2026, 0, 1, 16, 59))).toBe("kodesh");
    expect(selectTheme(d, new Date(2026, 0, 1, 17, 0))).toBe("aurelian");
    expect(selectTheme(d, new Date(2026, 0, 1, 23, 59))).toBe("aurelian");
  });

  it("switches back to kodesh at havdalah time", () => {
    const d = day([zman("havdalah", 18)]);
    expect(selectTheme(d, new Date(2026, 0, 1, 8, 0))).toBe("aurelian");
    expect(selectTheme(d, new Date(2026, 0, 1, 18, 0))).toBe("kodesh");
  });

  it("falls back to a Saturday nightfall entry as the havdalah boundary", () => {
    // 2026-01-03 is a Saturday.
    const saturday = day([zman("nightfall", 18, 3)]);
    const beforeNightfall = new Date(2026, 0, 3, 10, 0);
    const afterNightfall = new Date(2026, 0, 3, 18, 0);
    expect(selectTheme(saturday, beforeNightfall)).toBe("aurelian");
    expect(selectTheme(saturday, afterNightfall)).toBe("kodesh");
  });

  it("does not use a weekday nightfall entry as a havdalah boundary", () => {
    const weekday = day([zman("nightfall", 18)]);
    expect(selectTheme(weekday, new Date(2026, 0, 1, 10, 0))).toBe("kodesh");
  });
});
