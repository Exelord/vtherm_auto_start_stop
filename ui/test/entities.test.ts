import { describe, expect, it } from "vitest";
import { createFakeHass } from "@vtherm/dashboard-sdk/testing";

import { covered, isNumeric, sectionStatus } from "../src/entities.js";
import { makeHass, THERMOSTAT_ID } from "./helpers.js";

describe("covered (task 3.1)", () => {
  it("is true when the five keys exist", () => {
    expect(covered(makeHass(), THERMOSTAT_ID)).toBe(true);
  });

  it("is false when one key is missing", () => {
    const base = makeHass();
    // A plain snapshot without the enable switch, so the getter cannot block us.
    const entities = { ...base.entities } as Record<string, unknown>;
    delete entities["switch.salon_auto_start_stop_enable"];
    const hass = {
      states: base.states,
      devices: base.devices,
      entities,
      language: "en",
    } as never;
    expect(covered(hass, THERMOSTAT_ID)).toBe(false);
  });

  it("is false, not throwing, when hass raises", () => {
    const broken = {
      get states() {
        throw new Error("boom");
      },
      get entities() {
        throw new Error("boom");
      },
      get devices() {
        throw new Error("boom");
      },
    } as never;
    expect(covered(broken, THERMOSTAT_ID)).toBe(false);
  });

  it("is false for an unknown entry", () => {
    expect(covered(createFakeHass(), "entry_unknown")).toBe(false);
  });
});

describe("isNumeric", () => {
  it("accepts numbers and refuses the rest", () => {
    expect(isNumeric("12")).toBe(true);
    expect(isNumeric("12.5")).toBe(true);
    expect(isNumeric("")).toBe(false);
    expect(isNumeric("unknown")).toBe(false);
    expect(isNumeric(undefined)).toBe(false);
  });
});

describe("sectionStatus (task 3.2)", () => {
  it("reports off when the enable switch is off", () => {
    const hass = makeHass({ states: { auto_start_stop_enable: "off" } });
    expect(sectionStatus(hass, THERMOSTAT_ID)).toEqual({ kind: "off" });
  });

  it("reports complete when enabled and both numbers are readable", () => {
    expect(sectionStatus(makeHass(), THERMOSTAT_ID)).toEqual({ kind: "complete" });
  });

  it("reports incomplete with the number of missing parameters", () => {
    const hass = makeHass({ states: { auto_start_stop_dtmin: "unknown" } });
    expect(sectionStatus(hass, THERMOSTAT_ID)).toEqual({
      kind: "incomplete",
      missing: 1,
    });
  });

  it("returns undefined when the entities are missing", () => {
    expect(sectionStatus(createFakeHass(), "entry_unknown")).toBeUndefined();
  });

  it("never returns an inherited status", () => {
    for (const states of [
      { auto_start_stop_enable: "off" as const },
      {},
      { auto_start_stop_error_threshold: "unknown" },
    ]) {
      const status = sectionStatus(makeHass({ states }), THERMOSTAT_ID);
      expect(status?.kind).not.toBe("inherited");
    }
  });
});
