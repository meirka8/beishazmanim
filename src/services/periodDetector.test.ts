import { describe, expect, it } from "vitest";
import { detectPeriod } from "./periodDetector";
import type { Zman } from "../types/zmanim";

function zman(key: string, labelHe: string, hour: number, minute = 0): Zman {
  return { key, labelEn: key, labelHe, time: new Date(2026, 0, 1, hour, minute), iconKey: "generic" };
}

const day: Zman[] = [
  zman("dawn", "עלות השחר", 4, 30),
  zman("sunrise", "נץ החמה", 6, 0),
  zman("midday", "חצות היום", 12, 0),
  zman("sunset", "שקיעת החמה", 18, 0),
];

describe("detectPeriod", () => {
  it("before the first zman: previous is null, progress is 0, next is the first zman", () => {
    const info = detectPeriod(day, new Date(2026, 0, 1, 3, 0));
    expect(info.previous).toBeNull();
    expect(info.next?.key).toBe("dawn");
    expect(info.progress).toBe(0);
    expect(info.label).toBe("עלות השחר");
  });

  it("midway between two zmanim computes fractional progress", () => {
    // exactly halfway between sunrise (6:00) and midday (12:00)
    const info = detectPeriod(day, new Date(2026, 0, 1, 9, 0));
    expect(info.previous?.key).toBe("sunrise");
    expect(info.next?.key).toBe("midday");
    expect(info.progress).toBeCloseTo(0.5, 5);
    expect(info.msRemaining).toBe(3 * 60 * 60 * 1000);
  });

  it("after the last zman: next is null, progress is 1, label falls back to the last zman", () => {
    const info = detectPeriod(day, new Date(2026, 0, 1, 20, 0));
    expect(info.next).toBeNull();
    expect(info.previous?.key).toBe("sunset");
    expect(info.progress).toBe(1);
    expect(info.msRemaining).toBeNull();
    expect(info.label).toBe("שקיעת החמה");
  });

  it("returns an empty/generic period for an empty zmanim list", () => {
    const info = detectPeriod([], new Date());
    expect(info.next).toBeNull();
    expect(info.previous).toBeNull();
    expect(info.label).toBe("");
    expect(info.iconKey).toBe("generic");
  });
});
