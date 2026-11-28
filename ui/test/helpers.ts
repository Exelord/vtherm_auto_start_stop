/** Shared helpers to build a fake `hass` covering a thermostat. */

import { createFakeHass } from "@vtherm/dashboard-sdk/testing";
import type { FakeHass } from "@vtherm/dashboard-sdk/testing";

import { CONTROL_KEYS } from "../src/keys.js";

/** The identifier of the thermostat's configuration entry used by the tests. */
export const THERMOSTAT_ID = "entry_salon";

/** The five entity ids, by control key. */
export const ENTITY_IDS = {
  auto_start_stop_enable: "switch.salon_auto_start_stop_enable",
  auto_start_stop_stop_mode: "select.salon_auto_start_stop_stop_mode",
  auto_start_stop_level: "select.salon_auto_start_stop_level",
  auto_start_stop_dtmin: "number.salon_auto_start_stop_dtmin",
  auto_start_stop_error_threshold:
    "number.salon_auto_start_stop_error_threshold",
} as const;

/** The climate entity of the thermostat. */
export const CLIMATE_ID = "climate.salon";

const DOMAINS = {
  auto_start_stop_enable: "switch",
  auto_start_stop_stop_mode: "select",
  auto_start_stop_level: "select",
  auto_start_stop_dtmin: "number",
  auto_start_stop_error_threshold: "number",
} as const;

/**
 * Create a fake `hass` whose thermostat publishes the five control entities.
 *
 * @param options - Override some control states and the climate attributes.
 */
export function makeHass(options: {
  states?: Partial<Record<(typeof CONTROL_KEYS)[number], string>>;
  attributes?: Record<string, unknown>;
} = {}): FakeHass {
  const hass = createFakeHass();
  hass.setDevice({
    id: "device_salon",
    identifiers: [["versatile_thermostat", THERMOSTAT_ID]],
  });
  for (const key of CONTROL_KEYS) {
    hass.setEntity({
      entity_id: ENTITY_IDS[key],
      device_id: "device_salon",
      platform: "vtherm_auto_start_stop",
      translation_key: key,
    });
    const state = options.states?.[key] ?? defaultState(key);
    hass.setState(ENTITY_IDS[key], state);
  }
  hass.setEntity({
    entity_id: CLIMATE_ID,
    device_id: "device_salon",
    platform: "versatile_thermostat",
  });
  hass.setState(CLIMATE_ID, "heat", options.attributes ?? defaultAttributes());
  return hass;
}

function defaultState(key: (typeof CONTROL_KEYS)[number]): string {
  switch (DOMAINS[key]) {
    case "switch":
      return "on";
    case "select":
      return key === "auto_start_stop_level"
        ? "auto_start_stop_slow"
        : "off";
    default:
      return key === "auto_start_stop_dtmin" ? "30" : "10";
  }
}

/** The detection attributes of a covered, active thermostat. */
export function defaultAttributes(
  overrides: Record<string, unknown> = {},
): Record<string, unknown> {
  return {
    is_auto_start_stop_configured: true,
    auto_start_stop_manager: {
      auto_start_stop_enable: true,
      auto_start_stop_level: "auto_start_stop_slow",
      auto_start_stop_dtmin: 30,
      auto_start_stop_accumulated_error: 4.5,
      auto_start_stop_accumulated_error_threshold: 10,
      auto_start_stop_last_switch_date: new Date(Date.now() - 120_000).toISOString(),
      is_auto_stop_detected: false,
      auto_start_stop_stop_mode: "off",
      ...overrides,
    },
  };
}
