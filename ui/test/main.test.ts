import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createFakeHost } from "@vtherm/dashboard-sdk/testing";
import type { FakeHost } from "@vtherm/dashboard-sdk/testing";
import type { PlacedEntry } from "@vtherm/dashboard-sdk";

let host: FakeHost;
let counter = 0;

beforeEach(() => {
  host = createFakeHost();
  host.install();
});

afterEach(() => {
  host.uninstall();
  vi.resetModules();
});

/**
 * Import the entry point of the plugin.
 *
 * The module registers its contributions as a side effect, so it must be
 * imported once the fake dashboard is in the page. `vi.resetModules` gives each
 * test its own module instance, because an ES module is evaluated only once.
 */
async function loadPlugin(): Promise<void> {
  await import("../src/main.js");
}

/** The contributions the plugin placed for a hook. */
function placed(
  hook: "thermostat_config" | "thermostat_widget",
): readonly PlacedEntry[] {
  return host
    .resolved(hook)
    .filter((entry) => entry.id.startsWith("vtherm_auto_start_stop."));
}

describe("the plugin registration (task 4.4 and 5.3)", () => {
  it("defines both elements before registering", async () => {
    await loadPlugin();
    expect(customElements.get("vtherm-auto-start-stop-config")).toBeDefined();
    expect(customElements.get("vtherm-auto-start-stop-widget")).toBeDefined();
  });

  it("places exactly one card and one widget", async () => {
    await loadPlugin();
    expect(placed("thermostat_config")).toHaveLength(1);
    expect(placed("thermostat_widget")).toHaveLength(1);
  });

  it("places the config card in the features group, with no save footer", async () => {
    await loadPlugin();
    const [card] = placed("thermostat_config");
    expect(card?.id).toBe("vtherm_auto_start_stop.tab.main");
    expect(card?.hook).toBe("thermostat_config");
    expect(card?.contribution).toMatchObject({
      title: "contribution.config.title",
      component: "vtherm-auto-start-stop-config",
      placement: { after: "core_auto_start_stop.tab.main" },
      on_missing: "last",
      group: "core:features",
      save_actions: "component",
    });
  });

  it("declares a 1x2 widget placed after the native one", async () => {
    await loadPlugin();
    const [widget] = placed("thermostat_widget");
    expect(widget?.contribution).toMatchObject({
      component: "vtherm-auto-start-stop-widget",
      size: { columns: 1, rows: 2 },
      placement: { after: "core_auto_start_stop.widget.auto_start_stop" },
      on_missing: "last",
    });
  });

  it("never removes nor replaces a native contribution", async () => {
    await loadPlugin();
    for (const entry of [
      ...host.resolved("thermostat_config"),
      ...host.resolved("thermostat_widget"),
    ]) {
      expect(entry.id.startsWith("remove:")).toBe(false);
      expect(entry.id.startsWith("replace:")).toBe(false);
    }
  });

  it("falls back to last without error when the native target is absent", async () => {
    await loadPlugin();
    // The native contributions are not registered in the fake dashboard, which
    // is the case of a thermostat migrated by the core. `on_missing: "last"`
    // turns the missing target into a warning, never a failure.
    const issues = host.issues();
    expect(issues.map((issue) => issue.code)).toEqual([
      "target_missing",
      "target_missing",
    ]);
    for (const issue of issues) {
      expect(issue.level).toBe("warning");
    }
    // Both contributions still resolved, at the end of their hook.
    expect(placed("thermostat_config")).toHaveLength(1);
    expect(placed("thermostat_widget")).toHaveLength(1);
  });
});
