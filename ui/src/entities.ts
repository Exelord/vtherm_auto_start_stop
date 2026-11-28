/**
 * The shared notion of "covered" and the section status of the plugin's card.
 *
 * Both the visibility predicate, the card and the widget use these helpers, so
 * there is exactly one definition of coverage. Coverage is the presence of the
 * five control entities on the thermostat's device, read from the registries
 * `hass` already holds: nothing is asked to the server, so a visibility
 * condition can use it.
 */

import { getEntryEntities } from "@vtherm/dashboard-sdk";
import type { Hass } from "@vtherm/dashboard-sdk";

import { CONTROL_KEYS, KEY_DT_MIN, KEY_ENABLE, KEY_ERROR_THRESHOLD } from "./keys.js";

/** The shape of a section status, as the dashboard menu reads it. */
export type SectionState =
  | { readonly kind: "off" }
  | { readonly kind: "complete" }
  | { readonly kind: "incomplete"; readonly missing: number };

/**
 * Whether the plugin covers the thermostat with the given identifier.
 *
 * A thermostat is covered exactly when all five control entities exist on its
 * device. It is a pure function: it reads the registries and never calls the
 * server. When a registry is missing, or anything throws, the answer is `false`
 * rather than an exception, because a visibility predicate that raises would
 * hide the contribution and log a `visibility_error`.
 *
 * @param hass - The Home Assistant state, as the dashboard gives it.
 * @param thermostatId - The identifier of the thermostat's configuration entry.
 */
export function covered(hass: Hass, thermostatId: string): boolean {
  try {
    const { byKey } = getEntryEntities(hass, thermostatId);
    return CONTROL_KEYS.every((key) => key in byKey);
  } catch {
    return false;
  }
}

/** Whether a state is a readable number. */
export function isNumeric(value: string | undefined): boolean {
  if (value === undefined) {
    return false;
  }
  const trimmed = value.trim();
  return trimmed !== "" && Number.isFinite(Number(trimmed));
}

/**
 * The status of the plugin's section, for the dashboard menu.
 *
 * - `off` when the enable switch is not `on`;
 * - `incomplete{missing}` when the enable switch is on but one of the two
 *   numeric controls has no readable value;
 * - `complete` otherwise;
 * - `undefined` when the entities are missing, so the menu shows no badge.
 *
 * It never returns an inherited status: the plugin has no central override for
 * these per-thermostat controls.
 *
 * @param hass - The Home Assistant state.
 * @param thermostatId - The identifier of the thermostat's configuration entry.
 */
export function sectionStatus(
  hass: Hass,
  thermostatId: string,
): SectionState | undefined {
  try {
    const { byKey } = getEntryEntities(hass, thermostatId);
    if (!CONTROL_KEYS.every((key) => key in byKey)) {
      return undefined;
    }
    const stateOf = (key: string): string | undefined => {
      const entityId = byKey[key];
      return entityId === undefined ? undefined : hass.states[entityId]?.state;
    };
    if (stateOf(KEY_ENABLE) !== "on") {
      return { kind: "off" };
    }
    const missing = [KEY_DT_MIN, KEY_ERROR_THRESHOLD].filter(
      (key) => !isNumeric(stateOf(key)),
    ).length;
    return missing > 0 ? { kind: "incomplete", missing } : { kind: "complete" };
  } catch {
    return undefined;
  }
}

/**
 * The entity id of one control, by key, or `undefined` when it does not exist.
 *
 * @param hass - The Home Assistant state.
 * @param thermostatId - The identifier of the thermostat's configuration entry.
 * @param key - The control key.
 */
export function controlEntityId(
  hass: Hass,
  thermostatId: string,
  key: string,
): string | undefined {
  try {
    return getEntryEntities(hass, thermostatId).byKey[key];
  } catch {
    return undefined;
  }
}

/**
 * The state of one control entity, by key, or `undefined` when it does not
 * exist.
 *
 * @param hass - The Home Assistant state.
 * @param thermostatId - The identifier of the thermostat's configuration entry.
 * @param key - The control key.
 */
export function controlState(
  hass: Hass,
  thermostatId: string,
  key: string,
): string | undefined {
  const entityId = controlEntityId(hass, thermostatId, key);
  return entityId === undefined ? undefined : hass.states[entityId]?.state;
}
