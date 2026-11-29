/**
 * The summary widget of the plugin, shown on the overview of a thermostat.
 *
 * The widget reads only the attributes the core publishes on the thermostat's
 * `climate` state: the `auto_start_stop_manager` section and its
 * `is_auto_start_stop_configured` sibling. It calls no service. A value that is
 * absent is shown as "—", never as `0`, and the widget hides itself when the
 * feature is off or when the thermostat publishes no detection data.
 */

import { getEntryEntities } from "@vtherm/dashboard-sdk";
import type { Hass } from "@vtherm/dashboard-sdk";
import { LitElement, css, html, nothing } from "lit";
import type { TemplateResult } from "lit";

import {
  ATTR_ACCUMULATED_ERROR,
  ATTR_ACCUMULATED_ERROR_THRESHOLD,
  ATTR_IS_CONFIGURED,
  ATTR_IS_STOP_DETECTED,
  ATTR_LAST_SWITCH_DATE,
  ATTR_LEVEL,
  MANAGER_ATTRIBUTES_KEY,
} from "./keys.js";
import { LEVEL_LABEL_KEYS, t, type MessageKey } from "./translations.js";

/** The detection data the widget shows, read from the thermostat attributes. */
export interface DetectionSummary {
  readonly active: boolean;
  readonly configured: boolean;
  readonly stopDetected: boolean | undefined;
  readonly error: number | undefined;
  readonly threshold: number | undefined;
  readonly lastSwitch: string | undefined;
  readonly level: string | undefined;
}

/** Turn an unknown attribute value into a finite number, or `undefined`. */
function asNumber(value: unknown): number | undefined {
  if (typeof value === "number") {
    return Number.isFinite(value) ? value : undefined;
  }
  if (typeof value === "string" && value.trim() !== "") {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : undefined;
  }
  return undefined;
}

/** Turn an unknown attribute value into a string, or `undefined`. */
function asString(value: unknown): string | undefined {
  return typeof value === "string" && value !== "" ? value : undefined;
}

/** Turn an unknown attribute value into a boolean, or `undefined`. */
function asBoolean(value: unknown): boolean | undefined {
  return typeof value === "boolean" ? value : undefined;
}

/**
 * Read the detection summary of a thermostat, or `undefined` when the
 * thermostat publishes no detection data.
 *
 * @param hass - The Home Assistant state.
 * @param thermostatId - The identifier of the thermostat's configuration entry.
 */
export function detectionSummary(
  hass: Hass,
  thermostatId: string,
): DetectionSummary | undefined {
  try {
    const climate = getEntryEntities(hass, thermostatId).climate;
    if (climate === undefined) {
      return undefined;
    }
    const attributes = hass.states[climate]?.attributes;
    if (attributes === undefined) {
      return undefined;
    }
    const section = attributes[MANAGER_ATTRIBUTES_KEY];
    if (typeof section !== "object" || section === null) {
      return undefined;
    }
    const manager = section as Record<string, unknown>;
    return {
      active: asBoolean(manager["auto_start_stop_enable"]) ?? false,
      configured: asBoolean(attributes[ATTR_IS_CONFIGURED]) ?? false,
      stopDetected: asBoolean(manager[ATTR_IS_STOP_DETECTED]),
      error: asNumber(manager[ATTR_ACCUMULATED_ERROR]),
      threshold: asNumber(manager[ATTR_ACCUMULATED_ERROR_THRESHOLD]),
      lastSwitch: asString(manager[ATTR_LAST_SWITCH_DATE]),
      level: asString(manager[ATTR_LEVEL]),
    };
  } catch {
    return undefined;
  }
}

/**
 * The age of the last switch in whole minutes, or `undefined` when the date is
 * absent or unparseable.
 *
 * @param lastSwitch - An ISO 8601 date, as the core publishes it.
 * @param now - The current time in milliseconds, for the tests.
 */
export function lastSwitchAgeMinutes(
  lastSwitch: string | undefined,
  now: number = Date.now(),
): number | undefined {
  if (lastSwitch === undefined) {
    return undefined;
  }
  const then = Date.parse(lastSwitch);
  return Number.isNaN(then) ? undefined : Math.max(0, Math.round((now - then) / 60000));
}

/** The summary widget of a thermostat. */
export class AutoStartStopWidget extends LitElement {
  static override styles = css`
    :host {
      display: block;
      padding: 12px;
      color: var(--primary-text-color);
    }
    .header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      font-weight: 500;
      margin-bottom: 8px;
    }
    .row {
      display: flex;
      justify-content: space-between;
      font-size: 0.875rem;
      margin-top: 4px;
    }
    .value {
      font-variant-numeric: tabular-nums;
    }
  `;

  static override properties = {
    hass: { attribute: false },
    narrow: { attribute: false },
    thermostatId: { type: String },
    language: { type: String },
  };

  declare hass: Hass | undefined;
  declare narrow: boolean;
  declare thermostatId: string;
  declare language: string;

  constructor() {
    super();
    this.narrow = false;
    this.thermostatId = "";
    this.language = "";
  }

  protected override render(): TemplateResult | typeof nothing {
    const hass = this.hass;
    if (hass === undefined) {
      return html``;
    }
    const summary = detectionSummary(hass, this.thermostatId);
    // No source data, or the feature is off: the widget disappears rather than
    // showing invented values.
    if (summary === undefined || !summary.configured || !summary.active) {
      return html``;
    }
    const unknown = t("widget.unknown");
    const age = lastSwitchAgeMinutes(summary.lastSwitch);
    // The dashboard already frames every widget contribution in a card that
    // carries the background, border and radius, so this element draws only its
    // content: a second card here would show a frame within a frame.
    return html`
      <div class="header">
        <span>${t("widget.title")}</span>
        <span>${summary.stopDetected ? t("widget.state.on") : t("widget.state.off")}</span>
      </div>
      <div class="row">
        <span>${t("widget.error")}</span>
        <span class="value">${formatError(summary, unknown)}</span>
      </div>
      <div class="row">
        <span>${t("widget.last_switch")}</span>
        <span class="value">${age === undefined ? t("widget.never") : `${age} min`}</span>
      </div>
      <div class="row">
        <span>${t("widget.level")}</span>
        <span class="value">${levelLabel(summary.level, unknown)}</span>
      </div>
    `;
  }
}

/** The "error / threshold" value, with "—" for a missing part. */
function formatError(summary: DetectionSummary, unknown: string): string {
  if (summary.error === undefined && summary.threshold === undefined) {
    return unknown;
  }
  const error = summary.error === undefined ? unknown : String(summary.error);
  const threshold = summary.threshold === undefined ? unknown : String(summary.threshold);
  return `${error} / ${threshold}`;
}

/** The translated label of a level, or "—" for a missing or unknown level. */
function levelLabel(level: string | undefined, unknown: string): string {
  if (level === undefined) {
    return unknown;
  }
  const key = (LEVEL_LABEL_KEYS as Readonly<Record<string, MessageKey>>)[level];
  return key === undefined ? unknown : t(key);
}
