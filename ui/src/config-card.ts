/**
 * The configuration card of the plugin, shown as a section of the menu of a
 * thermostat.
 *
 * The card writes each control immediately, through `hass.callService`, and
 * declares `save_actions: "component"` in its contribution so the dashboard
 * draws no save footer: there is no draft and nothing to persist. A refused
 * write is shown above the faulty control, because the entity reverts its value
 * before raising and the user would otherwise see the control snap back without
 * explanation.
 */

import { selectorOf } from "@vtherm/dashboard-sdk";
import type { FieldDefinition, Hass } from "@vtherm/dashboard-sdk";
import { LitElement, css, html, nothing } from "lit";
import type { TemplateResult } from "lit";

import { controlEntityId, controlState, covered, isNumeric } from "./entities.js";
import {
  CONTROL_DOMAIN,
  KEY_DT_MIN,
  KEY_ENABLE,
  KEY_ERROR_THRESHOLD,
  KEY_LEVEL,
  KEY_STOP_MODE,
  LEVELS,
  STOP_MODES,
  type ControlKey,
} from "./keys.js";
import {
  LEVEL_LABEL_KEYS,
  STOP_MODE_LABEL_KEYS,
  errorKey,
  t,
  type MessageKey,
} from "./translations.js";

const DT_MIN_FIELD: FieldDefinition = {
  type: "number",
  key: KEY_DT_MIN,
  min: 5,
  max: 120,
  step: 1,
  unit: "min",
};

const ERROR_THRESHOLD_FIELD: FieldDefinition = {
  type: "number",
  key: KEY_ERROR_THRESHOLD,
  min: 1,
  max: 50,
  step: 0.5,
};

const LABELS: Readonly<Record<ControlKey, { label: MessageKey; helper: MessageKey }>> = {
  auto_start_stop_enable: {
    label: "control.enable.label",
    helper: "control.enable.helper",
  },
  auto_start_stop_stop_mode: {
    label: "control.stop_mode.label",
    helper: "control.stop_mode.helper",
  },
  auto_start_stop_level: {
    label: "control.level.label",
    helper: "control.level.helper",
  },
  auto_start_stop_dtmin: {
    label: "control.dtmin.label",
    helper: "control.dtmin.helper",
  },
  auto_start_stop_error_threshold: {
    label: "control.error_threshold.label",
    helper: "control.error_threshold.helper",
  },
};

/** The configuration card of a thermostat. */
export class AutoStartStopConfigCard extends LitElement {
  static override styles = css`
    :host {
      display: block;
      padding: 16px;
      color: var(--primary-text-color);
    }
    /* The card uses the width of the page, up to a width that stays readable. */
    ha-card {
      display: block;
      max-width: 1240px;
    }
    .card-content {
      padding: 0 16px 16px;
    }
    /* fallback: the card of the section when ha-card is not defined. */
    .card {
      max-width: 1240px;
      padding: 16px;
      background-color: var(--card-background-color);
      border: 1px solid var(--divider-color);
      border-radius: var(--ha-card-border-radius, 12px);
    }
    h2 {
      margin: 0 0 8px;
      font-size: 20px;
      font-weight: 500;
    }
    .row {
      display: block;
      margin-bottom: 16px;
    }
    .label {
      font-weight: 500;
      margin-bottom: 4px;
    }
    .helper {
      color: var(--secondary-text-color);
      font-size: 0.875rem;
      margin-top: 4px;
    }
    ha-alert {
      display: block;
      margin-bottom: 12px;
    }
    .uncovered {
      color: var(--secondary-text-color);
    }
  `;

  static override properties = {
    hass: { attribute: false },
    narrow: { attribute: false },
    thermostatId: { type: String },
    values: { attribute: false },
    centralValues: { attribute: false },
    errors: { attribute: false },
    draft: { attribute: false },
    language: { type: String },
    contributionId: { type: String },
  };

  declare hass: Hass | undefined;
  declare narrow: boolean;
  declare thermostatId: string;
  declare values: Record<string, unknown>;
  declare centralValues: Record<string, unknown>;
  declare errors: Record<string, string>;
  declare draft: unknown;
  declare language: string;
  declare contributionId: string;

  /** The message of the last refused write, by control key. */
  private _writeErrors: Partial<Record<ControlKey, string>> = {};

  constructor() {
    super();
    this.narrow = false;
    this.thermostatId = "";
    this.values = {};
    this.centralValues = {};
    this.errors = {};
    this.draft = undefined;
    this.language = "";
    this.contributionId = "";
  }

  /** Whether every control is read-only: only when no draft exists. */
  private get _readOnly(): boolean {
    return this.draft === undefined;
  }

  protected override render(): TemplateResult {
    const hass = this.hass;
    if (hass === undefined) {
      return html``;
    }
    if (!covered(hass, this.thermostatId)) {
      return html`<p class="uncovered">${t("config.uncovered")}</p>`;
    }
    return this._renderCard(hass);
  }

  /**
   * Draw the card of the section, at parity with the native tabs of the
   * dashboard.
   *
   * The dashboard renders a `thermostat_config` contribution bare and, because
   * this contribution declares `save_actions: "component"`, draws neither a
   * frame nor a footer under it. The frame and the title are therefore ours.
   * `ha-card` renders the title itself in its `header`; the plain fallback has
   * to draw it, since `.header` belongs to that component.
   */
  private _renderCard(hass: Hass): TemplateResult {
    const body = html`
      <p class="helper">${t("config.help")}</p>
      ${this._renderEnable(hass)}
      ${this._renderSelect(hass, KEY_STOP_MODE, STOP_MODES, STOP_MODE_LABEL_KEYS)}
      ${this._renderSelect(hass, KEY_LEVEL, LEVELS, LEVEL_LABEL_KEYS)}
      ${this._renderNumber(hass, KEY_DT_MIN, DT_MIN_FIELD)}
      ${this._renderNumber(hass, KEY_ERROR_THRESHOLD, ERROR_THRESHOLD_FIELD)}
    `;
    const title = t("contribution.config.title");
    if (customElements.get("ha-card") === undefined) {
      return html`<div class="card"><h2>${title}</h2>${body}</div>`;
    }
    return html`
      <ha-card .header=${title}>
        <div class="card-content">${body}</div>
      </ha-card>
    `;
  }

  private _renderError(key: ControlKey): TemplateResult | typeof nothing {
    const message = this._writeErrors[key];
    return message === undefined
      ? nothing
      : html`<ha-alert alert-type="error">${message}</ha-alert>`;
  }

  private _renderEnable(hass: Hass): TemplateResult {
    const state = controlState(hass, this.thermostatId, KEY_ENABLE);
    const labels = LABELS[KEY_ENABLE];
    return html`
      <div class="row">
        ${this._renderError(KEY_ENABLE)}
        <div class="label">${t(labels.label)}</div>
        <ha-switch
          .checked=${state === "on"}
          .disabled=${this._readOnly || state === undefined}
          @change=${(event: Event) =>
            this._writeSwitch((event.target as HTMLInputElement).checked)}
        ></ha-switch>
        <div class="helper">${t(labels.helper)}</div>
      </div>
    `;
  }

  private _renderSelect<const Value extends string>(
    hass: Hass,
    key: ControlKey,
    values: readonly Value[],
    labelKeys: Readonly<Record<Value, MessageKey>>,
  ): TemplateResult {
    const state = controlState(hass, this.thermostatId, key);
    const labels = LABELS[key];
    const field: FieldDefinition = {
      type: "select",
      key,
      options: values.map((value) => ({ value, label: t(labelKeys[value]) })),
    };
    return html`
      <div class="row">
        ${this._renderError(key)}
        <ha-selector
          .hass=${hass}
          .selector=${selectorOf(field)}
          .value=${state}
          .label=${t(labels.label)}
          .helper=${t(labels.helper)}
          .disabled=${this._readOnly || state === undefined}
          @value-changed=${(event: CustomEvent<{ value: string }>) =>
            this._writeSelect(key, event.detail.value)}
        ></ha-selector>
      </div>
    `;
  }

  private _renderNumber(
    hass: Hass,
    key: ControlKey,
    field: FieldDefinition,
  ): TemplateResult {
    const state = controlState(hass, this.thermostatId, key);
    const labels = LABELS[key];
    return html`
      <div class="row">
        ${this._renderError(key)}
        <ha-selector
          .hass=${hass}
          .selector=${selectorOf(field)}
          .value=${isNumeric(state) ? Number(state) : undefined}
          .label=${t(labels.label)}
          .helper=${t(labels.helper)}
          .disabled=${this._readOnly || state === undefined}
          @value-changed=${(event: CustomEvent<{ value: number }>) =>
            this._writeNumber(key, event.detail.value)}
        ></ha-selector>
      </div>
    `;
  }

  private async _writeSwitch(value: boolean): Promise<void> {
    const entityId = this._entityId(KEY_ENABLE);
    if (entityId === undefined || this.hass === undefined) {
      return;
    }
    await this._call(
      KEY_ENABLE,
      CONTROL_DOMAIN[KEY_ENABLE],
      value ? "turn_on" : "turn_off",
      { entity_id: entityId },
    );
  }

  private async _writeSelect(key: ControlKey, value: string | undefined): Promise<void> {
    const entityId = this._entityId(key);
    if (entityId === undefined || value === undefined || this.hass === undefined) {
      return;
    }
    await this._call(key, CONTROL_DOMAIN[key], "select_option", {
      entity_id: entityId,
      option: value,
    });
  }

  private async _writeNumber(key: ControlKey, value: number | undefined): Promise<void> {
    const entityId = this._entityId(key);
    if (
      entityId === undefined ||
      value === undefined ||
      !Number.isFinite(value) ||
      this.hass === undefined
    ) {
      return;
    }
    await this._call(key, CONTROL_DOMAIN[key], "set_value", {
      entity_id: entityId,
      value,
    });
  }

  private _entityId(key: ControlKey): string | undefined {
    return this.hass === undefined
      ? undefined
      : controlEntityId(this.hass, this.thermostatId, key);
  }

  /** Call a service, recording the translated error when it is refused. */
  private async _call(
    key: ControlKey,
    domain: string,
    service: string,
    data: Record<string, unknown>,
  ): Promise<void> {
    const hass = this.hass;
    if (hass === undefined) {
      return;
    }
    try {
      await hass.callService(domain, service, data);
      this._setWriteError(key, undefined);
    } catch (error) {
      const code = extractErrorCode(error);
      this._setWriteError(key, t(code === undefined ? "error.unknown" : errorKey(code)));
    }
  }

  private _setWriteError(key: ControlKey, message: string | undefined): void {
    const next = { ...this._writeErrors };
    if (message === undefined) {
      delete next[key];
    } else {
      next[key] = message;
    }
    this._writeErrors = next;
    this.requestUpdate();
  }
}

/** Pull a stable error code out of a refused service call. */
function extractErrorCode(error: unknown): string | undefined {
  if (typeof error !== "object" || error === null) {
    return undefined;
  }
  const record = error as Record<string, unknown>;
  for (const value of [record["code"], nestedCode(record["data"])]) {
    if (typeof value === "string" && value !== "") {
      return value;
    }
  }
  const message = record["message"];
  if (typeof message === "string") {
    for (const candidate of [
      "missing_configuration",
      "invalid_auto_start_stop_option",
      "invalid_auto_start_stop_bound",
      "level_already_named",
    ]) {
      if (message.includes(candidate)) {
        return candidate;
      }
    }
  }
  return undefined;
}

function nestedCode(data: unknown): unknown {
  return typeof data === "object" && data !== null
    ? (data as Record<string, unknown>)["code"]
    : undefined;
}
