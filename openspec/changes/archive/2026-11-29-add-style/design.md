# Design

## Context

Voir `proposal.md` — Why pour la motivation, et
`specs/auto-start-stop-plugin/spec.md` pour le contrat de comportement.

État actuel, tel qu'il contraint la conception :

- `config-card.ts` rend une liste de `.row` nus (`_renderEnable`,
  `_renderSelect`, `_renderNumber`) sans conteneur : `:host { display: block }`
  et c'est tout. Aucune bordure, aucun titre.
- `widget.ts` rend `<ha-card>` avec `padding: 12px` à l'intérieur d'un composant
  que `widgets.ts` enveloppe déjà dans `<ha-card class="widget">`.
- La contribution de configuration porte `save_actions: "component"`, et
  `panel.ts` ne dessine alors **aucun** pied de carte.

Contraintes du dashboard, vérifiées dans son code, qui dictent les décisions :

| Contrainte | Source | Conséquence |
| --- | --- | --- |
| Une contribution `thermostat_config` est rendue nue | `panel.ts`, `renderPage` | Le cadre et le titre sont **entièrement** à notre charge |
| `save_actions: "component"` supprime le pied dessiné par le dashboard | `panel.ts`, `renderActionsCard` | Sans brouillon, il n'y a **aucun** bouton : ni Save ni Discard |
| Les tabs natifs se dessinent ainsi | `native-tab.ts:1425-1440` | C'est le modèle à copier pour la parité |
| Les widgets sont déjà enveloppés dans `<ha-card class="widget">` | `widgets.ts` | Un `<ha-card>` interne produit une bordure dans la bordure |
| Les widgets natifs ne dessinent pas de cadre | `vtherm-widget-card` | Confirme que le cadre doit rester au dashboard |
| « it has no color of its own », « never write a color », « Do not give a color as a fallback » | `docs/plugins/theming.md` | Jetons Home Assistant uniquement, sans littéral de repli |
| `surface-styles.ts` du dashboard n'est **pas** exporté par le SDK | `packages/sdk/src` | Les jetons doivent être réécrits localement, pas importés |

## Goals / Non-Goals

**Goals**

- Rendre la section de configuration indiscernable d'un tab natif.
- Supprimer le cadre imbriqué du widget.
- N'introduire aucune couleur propre.

**Non-Goals**

- Palette et thèmes : dépendent du travail en cours sur `vtherm_dashboard`.
- Sémantique de brouillon Save/Discard.
- Tout changement Python ou de comportement fonctionnel.

## Decisions

### D1 — La section de configuration dessine son propre cadre

Puisque `panel.ts` rend la contribution nue, le cadre est à notre charge. On
copie la structure des tabs natifs plutôt que d'en inventer une, pour que la
parité soit vérifiable ligne à ligne :

| Élément | Valeur retenue | Référence |
| --- | --- | --- |
| `:host` | `display: block; padding: 16px; color: var(--primary-text-color)` | `native-tab.ts` |
| `ha-card` | `display: block; max-width: 1240px` | `native-tab.ts` |
| `.card-content` | `padding: 0 16px 16px` | `native-tab.ts` |
| `.card` (repli) | `padding: 16px; background-color: var(--card-background-color); border: 1px solid var(--divider-color); border-radius: var(--ha-card-border-radius, 12px); max-width: 1240px` | `native-tab.ts` |

Le titre passe par `ha-card .header` (rendu par le composant Home Assistant), et
non par un `<h2>` maison : c'est ce que font les tabs natifs, et cela garantit le
même interligne, la même taille et le même alignement sans réécrire de style.

**Pourquoi pas un `<h2>` maison** : il faudrait répliquer `font-size: 20px`,
`font-weight: 500` et les marges, avec un risque de dérive à chaque évolution du
dashboard. Le `.header` de `ha-card` donne la parité gratuitement.

**Conséquence sur le repli** : quand `ha-card` n'est pas défini, `.header` ne
peut pas être utilisé ; le repli `.card` doit donc rendre le titre lui-même. La
détection se fait comme dans le dashboard, par `customElements.get("ha-card")`.

### D2 — Aucun pied d'actions

`save_actions: "component"` indique que le composant dessine ses actions. Or
`config-card.ts` n'a pas de brouillon : il écrit immédiatement par
`hass.callService` et affiche ses erreurs en ligne (`_renderError`,
`<ha-alert alert-type="error">`). Il n'y a donc rien à sauvegarder ni à annuler.

Décision : **assumer l'absence de pied**, et le documenter ici pour que
l'ambiguïté ne soit pas relue plus tard comme un oubli. Le contrat du dashboard
reste satisfait au sens littéral — le composant ne délègue pas ses actions au
dashboard, il n'en a pas.

**Alternative écartée** : basculer `save_actions` à `"dashboard"` pour laisser le
dashboard dessiner un pied Save/Discard. Le dashboard appellerait alors
`draftControls` sur un composant tiers, où `proposeChanges` est un no-op
(contrainte documentée dans le change `dashboard-config-card`) : les boutons
seraient inertes ou trompeurs. Écarté.

### D3 — Le widget ne dessine plus de cadre

`widgets.ts` enveloppe déjà la contribution dans `<ha-card class="widget">`. On
retire donc le `<ha-card>` interne de `widget.ts` et on conserve la hiérarchie
interne telle quelle, en déplaçant le `padding` sur `:host`. Les widgets natifs
n'ont pas de cadre propre : c'est le comportement de référence.

**Alternative écartée** : garder le `<ha-card>` et retirer le style du conteneur
du dashboard. Impossible — il appartient au dashboard, pas au plugin.

### D4 — Jetons réécrits localement, jamais de littéral de couleur

`frontend/src/components/surface-styles.ts` du dashboard contient exactement les
constantes utiles (`SURFACE_RADIUS`, `SURFACE_BACKGROUND`, `SURFACE_BORDER`,
`CARD_PADDING`, `COMPACT_GAP`), mais **le SDK ne les exporte pas**. Un plugin ne
peut donc pas les importer.

Décision : réécrire les rares valeurs nécessaires directement dans les styles
`css` de chaque composant, en référençant uniquement des variables Home
Assistant. Pas de nouveau module partagé tant qu'il n'y a que deux composants —
un fichier `ui/src/style.ts` serait une abstraction prématurée pour quatre
déclarations.

**Point à soulever auprès du dashboard** : exporter `surface-styles.ts` via le
SDK éviterait cette duplication. À proposer, mais **hors périmètre de ce
change** — on ne dépend pas d'une évolution du dashboard pour avancer.

### D5 — Aucune couleur de repli

`theming.md` l'interdit explicitement (« Do not give a color as a fallback »).
On écrit `var(--divider-color)`, jamais `var(--divider-color, #e0e0e0)`. Un jeton
absent doit rester absent : c'est au thème de le fournir, pas au plugin de
deviner.

## Risks / Trade-offs

| Risque | Mitigation |
| --- | --- |
| Divergence du cadre si le dashboard change `native-tab.ts` | Les valeurs sont copiées, pas partagées ; un changement côté dashboard ne nous casse pas, mais peut créer un écart visuel. À revérifier si le dashboard retouche ses cartes. |
| `max-width: 1240px` inadapté en mode étroit | Les tabs natifs ne le réduisent pas non plus ; la valeur est identique pour rester cohérent. `narrow` n'est pas utilisé. |
| Le repli `.card` diverge du repli natif | On copie aussi le repli, avec le même `border-radius` et le même bord. |
| Suppression du `<ha-card>` du widget : perte du `padding: 12px` | Le `padding` est déplacé sur `:host`, le rendu interne reste identique. |
| `ha-card` absent (mode test ou ancien frontend) | Le repli `.card` couvre les deux composants. |

## Migration Plan

Aucune migration de données. Déploiement = `npm run build` dans `ui/`, le bundle
étant écrit directement dans `custom_components/vtherm_auto_start_stop/www/`.
L'URL portant `?v=<manifest.version>`, un changement purement stylistique ne
modifie pas la version : un rechargement forcé du navigateur est nécessaire pour
voir le résultat.

## Open Questions

Aucune. Les cinq décisions de cadrage ont été tranchées : cadre seul sans pied
(D2), parité exacte avec les tabs natifs (D1), suppression du cadre imbriqué du
widget (D3), palette hors périmètre, et création de ces artefacts.
