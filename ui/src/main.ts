/**
 * The entry point of the plugin: define the elements, then register the two
 * contributions with the dashboard.
 *
 * The contributions are added next to the native ones, never replacing or
 * removing them. For a migrated installation the native contributions are
 * already invisible (their `use_auto_start_stop_feature` gate is written to
 * `false` by the core migration), so `on_missing: "last"` makes ours fall back to
 * the end of the list without breaking anything.
 */

import {
  CORE_MENU_GROUPS,
  registerUiPlugin,
} from "@vtherm/dashboard-sdk";

import { AutoStartStopConfigCard } from "./config-card.js";
import { covered, sectionStatus } from "./entities.js";
import { translations } from "./translations.js";
import { AutoStartStopWidget } from "./widget.js";

/** Define an element once: a module can be imported again in a test or a reload. */
function define(tag: string, element: CustomElementConstructor): void {
  if (customElements.get(tag) === undefined) {
    customElements.define(tag, element);
  }
}

define("vtherm-auto-start-stop-config", AutoStartStopConfigCard);
define("vtherm-auto-start-stop-widget", AutoStartStopWidget);

registerUiPlugin({
  id: "vtherm_auto_start_stop",
  translations,
  contributions: {
    thermostat_config: [
      {
        id: "vtherm_auto_start_stop.tab.main",
        title: "contribution.config.title",
        icon: "mdi:power-cycle",
        component: "vtherm-auto-start-stop-config",
        placement: { after: "core_auto_start_stop.tab.main" },
        on_missing: "last",
        group: CORE_MENU_GROUPS.features,
        save_actions: "component",
        visible: ({ hass, thermostatId }) => covered(hass, thermostatId),
        status: ({ hass, thermostatId }) => sectionStatus(hass, thermostatId),
      },
    ],
    thermostat_widget: [
      {
        id: "vtherm_auto_start_stop.widget.auto_start_stop",
        component: "vtherm-auto-start-stop-widget",
        size: { columns: 1, rows: 2 },
        placement: { after: "core_auto_start_stop.widget.auto_start_stop" },
        on_missing: "last",
        visible: ({ hass, thermostatId }) => covered(hass, thermostatId),
      },
    ],
  },
});
