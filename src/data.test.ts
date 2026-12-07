import { describe, expect, it } from "vitest";
import { blank, buildQrText, hasContent, QR_LIMIT } from "./data";
import { LANGS, LANG_CODES } from "./i18n";

describe("buildQrText", () => {
  it("includes only the fields that were filled in", () => {
    const d = blank();
    d.name = "Ada Obi";
    d.allergies = "Penicillin\nPeanuts";
    d.contacts[0] = { name: "Chidi Obi", relation: "brother", phone: "+234 803 000 0000" };
    const { text, truncated } = buildQrText(d);
    expect(truncated).toBe(false);
    expect(text).toContain("Name: Ada Obi");
    expect(text).toContain("ALLERGIES: Penicillin; Peanuts");
    expect(text).toContain("Contact 1: Chidi Obi (brother) +234 803 000 0000");
    expect(text).not.toContain("Conditions");
    expect(text).not.toContain("Contact 2");
  });

  it("keeps the payload scannable by truncating long text", () => {
    const d = blank();
    d.name = "Test";
    d.notes = "x".repeat(3000);
    const { text, truncated } = buildQrText(d);
    expect(truncated).toBe(true);
    expect(text.length).toBeLessThanOrEqual(QR_LIMIT);
  });

  it("puts the most critical information first when truncating", () => {
    const d = blank();
    d.name = "Test";
    d.allergies = "Latex";
    d.notes = "y".repeat(3000);
    expect(buildQrText(d).text).toContain("ALLERGIES: Latex");
  });
});

describe("hasContent", () => {
  it("is false for a blank card and true once something useful is entered", () => {
    const d = blank();
    expect(hasContent(d)).toBe(false);
    d.contacts[1].phone = "123";
    expect(hasContent(d)).toBe(true);
  });
});

describe("translations", () => {
  it("define every field for every language", () => {
    for (const code of LANG_CODES) {
      const s = LANGS[code];
      for (const [key, value] of Object.entries(s)) {
        if (key === "rtl") continue;
        expect(String(value).trim().length, `${code}.${key}`).toBeGreaterThan(0);
      }
    }
  });

  it("marks Arabic as right-to-left and nothing else", () => {
    expect(LANG_CODES.filter((c) => LANGS[c].rtl)).toEqual(["ar"]);
  });
});
