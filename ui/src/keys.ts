/**
 * The vocabulary the plugin shares with the entities it publishes on the
 * thermostat's device.
 *
 * The keys below are the `translation_key` of the five control entities, which
 * is also the suffix of their `unique_id` in Python (`const.py`). Reading them
 * through `byKey` therefore survives any `entity_id` rename.
 */

/** The five control entities, in display order. */
export const CONTROL_KEYS = [
  "auto_start_stop_enable",
  "auto_start_stop_stop_mode",
  "auto_start_stop_level",
  "auto_start_stop_dtmin",
  "auto_start_stop_error_threshold",
] as const;

export type ControlKey = (typeof CONTROL_KEYS)[number];

/** The enable switch. */
export const KEY_ENABLE: ControlKey = "auto_start_stop_enable";

/** The stop-mode select. */
export const KEY_STOP_MODE: ControlKey = "auto_start_stop_stop_mode";

/** The derived-level select. */
export const KEY_LEVEL: ControlKey = "auto_start_stop_level";

/** The custom minimum duration, in minutes. */
export const KEY_DT_MIN: ControlKey = "auto_start_stop_dtmin";

/** The custom accumulated-error threshold. */
export const KEY_ERROR_THRESHOLD: ControlKey = "auto_start_stop_error_threshold";

/** The two numeric controls that a complete configuration requires. */
export const NUMERIC_KEYS: readonly ControlKey[] = [KEY_DT_MIN, KEY_ERROR_THRESHOLD];

/** The five level values, verbatim from the core. */
export const LEVELS = [
  "auto_start_stop_very_slow",
  "auto_start_stop_slow",
  "auto_start_stop_medium",
  "auto_start_stop_fast",
  "auto_start_stop_personnalise",
] as const;

export type Level = (typeof LEVELS)[number];

/** The three stop-mode values, verbatim from the core. */
export const STOP_MODES = ["off", "fan_only", "dry"] as const;

export type StopMode = (typeof STOP_MODES)[number];

/** The attribute section the core publishes on the thermostat state. */
export const MANAGER_ATTRIBUTES_KEY = "auto_start_stop_manager";

/** The boolean sibling attribute telling whether the feature is configured. */
export const ATTR_IS_CONFIGURED = "is_auto_start_stop_configured";

/** Keys inside the manager attribute section. */
export const ATTR_ENABLE = "auto_start_stop_enable";
export const ATTR_LEVEL = "auto_start_stop_level";
export const ATTR_STOP_MODE = "auto_start_stop_stop_mode";
export const ATTR_ACCUMULATED_ERROR = "auto_start_stop_accumulated_error";
export const ATTR_ACCUMULATED_ERROR_THRESHOLD =
  "auto_start_stop_accumulated_error_threshold";
export const ATTR_LAST_SWITCH_DATE = "auto_start_stop_last_switch_date";
export const ATTR_IS_STOP_DETECTED = "is_auto_stop_detected";

/** The domains of the control entities, used when calling a service. */
export const DOMAIN_SWITCH = "switch";
export const DOMAIN_SELECT = "select";
export const DOMAIN_NUMBER = "number";

/** The domain that owns each control. */
export const CONTROL_DOMAIN: Readonly<Record<ControlKey, string>> = {
  [KEY_ENABLE]: DOMAIN_SWITCH,
  [KEY_STOP_MODE]: DOMAIN_SELECT,
  [KEY_LEVEL]: DOMAIN_SELECT,
  [KEY_DT_MIN]: DOMAIN_NUMBER,
  [KEY_ERROR_THRESHOLD]: DOMAIN_NUMBER,
};
