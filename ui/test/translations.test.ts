import { describe, expect, it } from "vitest";
import { assertCompleteTranslations, findTranslationProblems } from "@vtherm/dashboard-sdk/testing";

import { en, translations } from "../src/translations.js";

describe("the translation catalogs (task 6.1)", () => {
  it("has the same keys in English and in French", async () => {
    // The list is empty when every language is complete with no unknown key.
    await expect(findTranslationProblems(translations, ["fr"])).resolves.toEqual([]);
  });

  it("declares French as complete", async () => {
    await expect(assertCompleteTranslations(translations, ["fr"])).resolves.toBeUndefined();
  });

  it("has an English catalog with no empty value", () => {
    const keys = Object.keys(en);
    expect(keys.length).toBeGreaterThan(30);
    for (const [key, value] of Object.entries(en)) {
      expect(value, `key ${key} is empty`).not.toBe("");
      expect(value.trim(), `key ${key} is blank`).not.toBe("");
    }
  });

  it("covers every label the card and the widget need", () => {
    const keys = Object.keys(en);
    for (const prefix of [
      "config.",
      "control.",
      "level.",
      "stop_mode.",
      "error.",
      "widget.",
      "contribution.",
    ]) {
      expect(
        keys.some((key) => key.startsWith(prefix)),
        `no key for the prefix ${prefix}`,
      ).toBe(true);
    }
  });
});
