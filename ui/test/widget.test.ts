import { beforeEach, describe, expect, it } from "vitest";
import { defineHaControlMocks } from "@vtherm/dashboard-sdk/testing";
import type { Hass } from "@vtherm/dashboard-sdk";

import { AutoStartStopWidget, detectionSummary, lastSwitchAgeMinutes } from "../src/widget.js";
import { CLIMATE_ID, makeHass, THERMOSTAT_ID } from "./helpers.js";

beforeEach(() => {
  defineHaControlMocks();
  if (customElements.get("test-auto-start-stop-widget") === undefined) {
    customElements.define("test-auto-start-stop-widget", AutoStartStopWidget);
  }
});

/** Render the widget for the thermostat of `makeHass`. */
async function renderWidget(hass: Hass = makeHass()): Promise<AutoStartStopWidget> {
  const element = document.createElement(
    "test-auto-start-stop-widget",
  ) as AutoStartStopWidget;
  Object.assign(element, {
    hass,
    narrow: false,
    thermostatId: THERMOSTAT_ID,
    language: "en",
  });
  document.body.append(element);
  await element.updateComplete;
  return element;
}

describe("the summary widget (task 5.1)", () => {
  it("renders the four facts from the manager attributes only", async () => {
    const widget = await renderWidget();
    const text = widget.shadowRoot?.textContent ?? "";
    // 1. Detection state, off while no stop is detected.
    expect(text).toContain("Off");
    // 2. Accumulated error reported against its threshold.
    expect(text).toContain("4.5 / 10");
    // 3. Age of the last switch, in minutes.
    expect(text).toMatch(/\b2 min\b/);
    // 4. Derived level, translated.
    expect(text).toContain("Slow");
  });

  it("reports an active detection when the core raised the flag", async () => {
    const hass = makeHass({
      attributes: {
        is_auto_start_stop_configured: true,
        auto_start_stop_manager: {
          auto_start_stop_enable: true,
          auto_start_stop_level: "auto_start_stop_slow",
          auto_start_stop_accumulated_error: 1,
          auto_start_stop_accumulated_error_threshold: 10,
          is_auto_stop_detected: true,
        },
      },
    });
    const widget = await renderWidget(hass);
    expect(widget.shadowRoot?.textContent).toContain("Active");
  });

  it("reads the detection data from the climate attributes", () => {
    const summary = detectionSummary(makeHass(), THERMOSTAT_ID);
    expect(summary).toEqual({
      active: true,
      configured: true,
      stopDetected: false,
      error: 4.5,
      threshold: 10,
      lastSwitch: expect.any(String),
      level: "auto_start_stop_slow",
    });
  });
});

describe("the summary widget degraded states (task 5.2)", () => {
  it("shows a dash for a missing value, never a zero", async () => {
    const hass = makeHass({
      attributes: {
        is_auto_start_stop_configured: true,
        auto_start_stop_manager: {
          auto_start_stop_enable: true,
          auto_start_stop_level: "auto_start_stop_slow",
          is_auto_stop_detected: false,
        },
      },
    });
    const widget = await renderWidget(hass);
    const text = widget.shadowRoot?.textContent ?? "";
    // Both parts missing: a single dash, never "0 / 0".
    expect(text).toContain("Error / threshold");
    expect(text).toContain("—");
    expect(text).not.toMatch(/\d/);
    // The absent switch date is reported as "never", not as an age.
    expect(text).toContain("never");
  });

  it("hides itself when the feature is off", async () => {
    const hass = makeHass({
      attributes: {
        is_auto_start_stop_configured: true,
        auto_start_stop_manager: {
          auto_start_stop_enable: false,
          auto_start_stop_level: "auto_start_stop_slow",
          auto_start_stop_accumulated_error: 4.5,
          auto_start_stop_accumulated_error_threshold: 10,
          is_auto_stop_detected: false,
        },
      },
    });
    const widget = await renderWidget(hass);
    expect(widget.shadowRoot?.querySelector("ha-card")).toBeNull();
  });

  it("hides itself when no source entity exists", async () => {
    const hass = makeHass();
    // A thermostat with no device, hence no climate entity to read from.
    const orphan = {
      states: hass.states,
      devices: {},
      entities: {},
      language: "en",
    } as never;
    expect(detectionSummary(orphan, THERMOSTAT_ID)).toBeUndefined();
    const widget = await renderWidget(orphan);
    expect(widget.shadowRoot?.querySelector("ha-card")).toBeNull();
  });

  it("also hides itself when the thermostat is not configured", async () => {
    const hass = makeHass({
      attributes: {
        is_auto_start_stop_configured: false,
        auto_start_stop_manager: { auto_start_stop_enable: true },
      },
    });
    const widget = await renderWidget(hass);
    expect(widget.shadowRoot?.querySelector("ha-card")).toBeNull();
  });
});

describe("the last switch age", () => {
  it("computes whole minutes and tolerates missing values", () => {
    const now = Date.parse("2026-01-01T12:00:00Z");
    expect(lastSwitchAgeMinutes("2026-01-01T11:00:00Z", now)).toBe(60);
    expect(lastSwitchAgeMinutes(undefined, now)).toBeUndefined();
    expect(lastSwitchAgeMinutes("not a date", now)).toBeUndefined();
  });

  it("is read from the climate entity of the thermostat", () => {
    const hass = makeHass();
    expect(hass.states[CLIMATE_ID]?.attributes["is_auto_start_stop_configured"]).toBe(true);
  });
});
