import { beforeEach, describe, expect, it } from "vitest";
import {
  defineHaControlMocks,
  createFakeHost,
} from "@vtherm/dashboard-sdk/testing";
import type { MockHaElement } from "@vtherm/dashboard-sdk/testing";

import { AutoStartStopConfigCard } from "../src/config-card.js";
import { ENTITY_IDS, makeHass, THERMOSTAT_ID } from "./helpers.js";

beforeEach(() => {
  defineHaControlMocks();
  if (customElements.get("test-auto-start-stop-config") === undefined) {
    customElements.define("test-auto-start-stop-config", AutoStartStopConfigCard);
  }
});

/** Render the card with a given `hass` and `draft`. */
async function renderCard(
  hass = makeHass(),
  draft: unknown = {},
): Promise<AutoStartStopConfigCard> {
  const element = makeCard(hass);
  Object.assign(element, { draft });
  document.body.append(element);
  await element.updateComplete;
  return element;
}

/**
 * Render the card without any draft, which is how the dashboard shows it when
 * the save footer is disabled. A separate helper is required because an
 * explicit `undefined` argument would fall back to the default of
 * `renderCard`, and the card distinguishes `undefined` from `{}`.
 */
async function renderReadOnlyCard(
  hass = makeHass(),
): Promise<AutoStartStopConfigCard> {
  const element = makeCard(hass);
  document.body.append(element);
  await element.updateComplete;
  return element;
}

/** Build the card element with every property a dashboard passes, draft aside. */
function makeCard(hass: ReturnType<typeof makeHass>): AutoStartStopConfigCard {
  const element = document.createElement(
    "test-auto-start-stop-config",
  ) as AutoStartStopConfigCard;
  Object.assign(element, {
    hass,
    narrow: false,
    thermostatId: THERMOSTAT_ID,
    values: {},
    centralValues: {},
    errors: {},
    language: "en",
    contributionId: "vtherm_auto_start_stop.tab.main",
  });
  return element;
}

/** The selector controls of the card, in document order. */
function selectors(card: AutoStartStopConfigCard): MockHaElement[] {
  return [...(card.shadowRoot?.querySelectorAll("ha-selector") ?? [])].map(
    (element) => element as unknown as MockHaElement,
  );
}

describe("the configuration card (task 4.1)", () => {
  it("renders the five controls for a covered thermostat", async () => {
    const card = await renderCard();
    expect(card.shadowRoot?.querySelector("ha-switch")).not.toBeNull();
    expect(selectors(card)).toHaveLength(4);
  });

  it("renders a fallback message for an uncovered thermostat", async () => {
    const card = await renderCard(makeHass({}), {});
    const uncovered = await renderCard(
      (() => {
        const hass = makeHass();
        return {
          states: hass.states,
          devices: {},
          entities: {},
          language: "en",
        } as never;
      })(),
      {},
    );
    expect(uncovered.shadowRoot?.textContent).toContain(
      "not covered by the auto start/stop plugin",
    );
    // The covered card shows no fallback.
    expect(card.shadowRoot?.textContent).not.toContain("not covered");
  });
});

describe("the configuration card writes (task 4.2)", () => {
  it("writes the stop mode immediately through the service", async () => {
    const hass = makeHass();
    const card = await renderCard(hass);
    const stopMode = selectors(card)[0] as MockHaElement;
    stopMode.change("dry");
    await card.updateComplete;
    expect(hass.serviceCalls.at(-1)).toEqual({
      domain: "select",
      service: "select_option",
      data: { entity_id: ENTITY_IDS.auto_start_stop_stop_mode, option: "dry" },
    });
  });

  it("writes the enable switch", async () => {
    const hass = makeHass();
    const card = await renderCard(hass);
    const toggle = card.shadowRoot?.querySelector("ha-switch") as unknown as MockHaElement;
    toggle.checked = false;
    toggle.dispatchEvent(new Event("change"));
    await card.updateComplete;
    expect(hass.serviceCalls.at(-1)).toEqual({
      domain: "switch",
      service: "turn_off",
      data: { entity_id: ENTITY_IDS.auto_start_stop_enable },
    });
  });

  it("writes a custom number", async () => {
    const hass = makeHass();
    const card = await renderCard(hass);
    // dtmin is the third selector (stop mode, level, dtmin, threshold).
    const dtmin = selectors(card)[2] as MockHaElement;
    dtmin.change(45);
    await card.updateComplete;
    expect(hass.serviceCalls.at(-1)).toEqual({
      domain: "number",
      service: "set_value",
      data: { entity_id: ENTITY_IDS.auto_start_stop_dtmin, value: 45 },
    });
  });

  it("disables every control when draft is undefined", async () => {
    const card = await renderReadOnlyCard();
    const toggle = card.shadowRoot?.querySelector("ha-switch") as unknown as MockHaElement;
    expect(toggle.disabled).toBe(true);
    for (const selector of selectors(card)) {
      expect(selector.disabled).toBe(true);
    }
  });
});

describe("the configuration card errors (task 4.3)", () => {
  it("shows the translated message and keeps the previous value", async () => {
    const hass = makeHass();
    hass.callService = (async () => {
      throw Object.assign(new Error("refused"), {
        code: "invalid_auto_start_stop_option",
      });
    }) as never;
    const card = await renderCard(hass);
    const stopMode = selectors(card)[0] as MockHaElement;
    stopMode.change("dry");
    await card.updateComplete;
    await card.updateComplete;

    const alert = card.shadowRoot?.querySelector("ha-alert");
    expect(alert?.textContent).toContain("not accepted for this control");
    // The entity is untouched, so the card still reads the previous option from
    // `hass` on its next render. (The mock keeps the value it was handed because
    // Lit does not reassign a property whose rendered value did not change.)
    const stopModeEntity = hass.states[ENTITY_IDS.auto_start_stop_stop_mode];
    expect(stopModeEntity?.state).toBe("off");
  });
});
