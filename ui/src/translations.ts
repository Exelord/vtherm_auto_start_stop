/**
 * The catalogs of the plugin.
 *
 * Every text of the card, the widget and the two contribution titles comes from
 * here. English gives the keys and is complete; French is complete too. The
 * language follows the one selected in the dashboard.
 */

import { defineTranslations } from "@vtherm/dashboard-sdk";
import type { CompleteCatalog } from "@vtherm/dashboard-sdk";

export const en = {
  "config.title": "Auto start/stop",
  "config.help":
    "Each change is written immediately to the thermostat's entities. There is no save button.",
  "config.uncovered":
    "This thermostat is not covered by the auto start/stop plugin, so it has no control to show.",

  "control.enable.label": "Enable auto start/stop",
  "control.enable.helper":
    "While off, detection does not accumulate and never asks for a stop.",

  "control.stop_mode.label": "Stop mode",
  "control.stop_mode.helper":
    "The HVAC mode applied to the thermostat when a stop is detected.",

  "control.level.label": "Detection level",
  "control.level.helper":
    "Presets the minimum duration and the error threshold. “Custom” keeps the two custom values below.",

  "control.dtmin.label": "Minimum duration",
  "control.dtmin.helper":
    "How long the error must stay below its threshold before a stop is detected.",

  "control.error_threshold.label": "Error threshold",
  "control.error_threshold.helper":
    "The accumulated error below which a stop is detected.",

  "level.very_slow": "Very slow",
  "level.slow": "Slow",
  "level.medium": "Medium",
  "level.fast": "Fast",
  "level.personnalise": "Custom",

  "stop_mode.off": "Off",
  "stop_mode.fan_only": "Fan only",
  "stop_mode.dry": "Dry",

  "error.missing_configuration":
    "The thermostat no longer has the configuration this control needs.",
  "error.invalid_auto_start_stop_option":
    "This value is not accepted for this control.",
  "error.invalid_auto_start_stop_bound":
    "This value is outside the allowed range.",
  "error.level_already_named":
    "The custom level only applies to the custom parameters; the level stays as it is.",
  "error.unknown": "The change was refused.",
  "error.read_only": "This configuration is read-only.",

  "widget.title": "Auto start/stop",
  "widget.state": "Detection",
  "widget.state.on": "Active",
  "widget.state.off": "Off",
  "widget.error": "Error / threshold",
  "widget.last_switch": "Last switch",
  "widget.level": "Level",
  "widget.never": "never",
  "widget.unknown": "—",

  "contribution.config.title": "Auto start/stop",
  "contribution.widget.title": "Auto start/stop",
} as const;

const fr = {
  "config.title": "Auto start/stop",
  "config.help":
    "Chaque modification est écrite immédiatement dans les entités du thermostat. Il n'y a pas de bouton Enregistrer.",
  "config.uncovered":
    "Ce thermostat n'est pas couvert par le plugin auto start/stop : il n'a aucun contrôle à afficher.",

  "control.enable.label": "Activer l'auto start/stop",
  "control.enable.helper":
    "Tant que c'est désactivé, la détection n'accumule rien et ne demande jamais d'arrêt.",

  "control.stop_mode.label": "Mode d'arrêt",
  "control.stop_mode.helper":
    "Le mode HVAC appliqué au thermostat lorsqu'un arrêt est détecté.",

  "control.level.label": "Niveau de détection",
  "control.level.helper":
    "Prérègle la durée minimale et le seuil d'erreur. « Personnalisé » conserve les deux valeurs ci-dessous.",

  "control.dtmin.label": "Durée minimale",
  "control.dtmin.helper":
    "Durée pendant laquelle l'erreur doit rester sous son seuil avant qu'un arrêt soit détecté.",

  "control.error_threshold.label": "Seuil d'erreur",
  "control.error_threshold.helper":
    "L'erreur accumulée en dessous de laquelle un arrêt est détecté.",

  "level.very_slow": "Très lent",
  "level.slow": "Lent",
  "level.medium": "Moyen",
  "level.fast": "Rapide",
  "level.personnalise": "Personnalisé",

  "stop_mode.off": "Arrêt",
  "stop_mode.fan_only": "Ventilation seule",
  "stop_mode.dry": "Déshumidification",

  "error.missing_configuration":
    "Le thermostat n'a plus la configuration nécessaire à ce contrôle.",
  "error.invalid_auto_start_stop_option":
    "Cette valeur n'est pas acceptée pour ce contrôle.",
  "error.invalid_auto_start_stop_bound":
    "Cette valeur est hors de la plage autorisée.",
  "error.level_already_named":
    "Le niveau personnalisé ne s'applique qu'aux paramètres personnalisés ; le niveau reste inchangé.",
  "error.unknown": "La modification a été refusée.",
  "error.read_only": "Cette configuration est en lecture seule.",

  "widget.title": "Auto start/stop",
  "widget.state": "Détection",
  "widget.state.on": "Active",
  "widget.state.off": "Arrêtée",
  "widget.error": "Erreur / seuil",
  "widget.last_switch": "Dernier basculement",
  "widget.level": "Niveau",
  "widget.never": "jamais",
  "widget.unknown": "—",

  "contribution.config.title": "Auto start/stop",
  "contribution.widget.title": "Auto start/stop",
} as const satisfies CompleteCatalog<typeof en>;

export const translations = defineTranslations(en, { fr });
export const { t } = translations;

/** The keys of the English catalog. */
export type MessageKey = keyof typeof en;

/** The key of an error code, falling back to a generic key. */
export function errorKey(code: string): MessageKey {
  const candidate = `error.${code}` as MessageKey;
  return candidate in en ? candidate : "error.unknown";
}

/** The catalogue keys of the five levels, in display order. */
export const LEVEL_LABEL_KEYS = {
  auto_start_stop_very_slow: "level.very_slow",
  auto_start_stop_slow: "level.slow",
  auto_start_stop_medium: "level.medium",
  auto_start_stop_fast: "level.fast",
  auto_start_stop_personnalise: "level.personnalise",
} as const;

/** The catalogue keys of the three stop modes. */
export const STOP_MODE_LABEL_KEYS = {
  off: "stop_mode.off",
  fan_only: "stop_mode.fan_only",
  dry: "stop_mode.dry",
} as const;
