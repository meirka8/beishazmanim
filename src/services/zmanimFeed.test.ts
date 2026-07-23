import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { buildChabadFeedUrl, parseZmanimXml } from "./zmanimFeed";

const fixturePath = join(process.cwd(), "src/services/__fixtures__/sample-zmanim.xml");
const sampleXml = readFileSync(fixturePath, "utf-8");

describe("buildChabadFeedUrl", () => {
  it("builds the expected chabad.org query", () => {
    const url = buildChabadFeedUrl({ locationId: "704", locationType: "1" });
    expect(url).toBe(
      "https://www.chabad.org/tools/rss/zmanim.xml?locationId=704&locationType=1&bDef=0&before=30",
    );
  });
});

describe("parseZmanimXml", () => {
  it("extracts location, date, and chronologically sorted zmanim", () => {
    const day = parseZmanimXml(sampleXml);
    expect(day.locationName).toBe("Kfar Chabad, Israel");
    expect(day.date).toBe("2026-07-23");
    expect(day.stale).toBeUndefined();

    const times = day.zmanim.map((z) => z.time.getTime());
    expect(times).toEqual([...times].sort((a, b) => a - b));
    expect(day.zmanim.length).toBe(12);
  });

  it("translates known labels to Hebrew with the right icon", () => {
    const day = parseZmanimXml(sampleXml);
    const sunrise = day.zmanim.find((z) => z.key === "sunrise");
    expect(sunrise?.labelHe).toBe("נץ החמה");
    expect(sunrise?.iconKey).toBe("sunrise");
    expect(sunrise?.time.getHours()).toBe(5);
    expect(sunrise?.time.getMinutes()).toBe(50);
  });

  it("resolves compound pipe-separated labels (fast day nightfall)", () => {
    const day = parseZmanimXml(sampleXml);
    const nightfall = day.zmanim.find((z) => z.key === "nightfall+fastEnds");
    expect(nightfall?.labelHe).toBe("צאת הכוכבים / צאת הצום");
    expect(nightfall?.iconKey).toBe("fastEnds");
  });

  it("extracts the Shaah Zmanit duration separately, excluded from the clock-time list", () => {
    const day = parseZmanimXml(sampleXml);
    expect(day.shaahZmanitMinutes).toBeCloseTo(70 + 8 / 60, 5);
    expect(day.zmanim.some((z) => z.labelEn.includes("Shaah Zmanit"))).toBe(false);
  });

  it("falls back to the raw label for an unrecognized zman", () => {
    const xml = sampleXml.replace(
      "Dawn (Alot Hashachar) - 4:21 AM -- (7/23/2026)",
      "Some New Zman Nobody Has Seen - 4:21 AM -- (7/23/2026)",
    );
    const day = parseZmanimXml(xml);
    const fallback = day.zmanim.find((z) => z.labelEn === "Some New Zman Nobody Has Seen");
    expect(fallback?.labelHe).toBe("Some New Zman Nobody Has Seen");
    expect(fallback?.iconKey).toBe("generic");
  });

  it("throws on unparseable XML", () => {
    expect(() => parseZmanimXml("<not valid")).toThrow();
  });
});
