# Proposal

## Why

Le plugin est aujourd'hui **visuellement incohérent** avec le dashboard qui
l'héberge, sur deux points indépendants, tous deux constatés en conditions
réelles.

**La section de configuration n'a pas de cadre.** `vtherm_dashboard` rend une
contribution `thermostat_config` comme un `<vtherm-contribution>` nu
(`panel.ts`, `renderPage`). Les tabs natifs, eux, dessinent leur propre carte :
`<ha-card .header=${title}><div class="card-content section-body">…</div></ha-card>`,
avec un repli `.card` bordé quand `ha-card` n'est pas défini
(`native-tab.ts`). Notre contribution déclare `save_actions: "component"`, ce
qui a une conséquence décisive lue dans `panel.ts` :

```ts
// The card of the save actions under a configuration component that does not
// draw them itself (`save_actions` is not `component`).
if (entry.contribution.save_actions === "component") {
  return undefined;
}
```

Le dashboard ne dessine donc **rien** sous notre composant : ni cadre, ni pied
de carte. `config-card.ts` ne rend qu'une liste de `.row` — d'où une section
flottante, sans bordure ni titre, seule dans le menu du thermostat. Le libellé
`contribution.config.title` existe déjà dans les deux catalogues de traduction
mais n'est affiché nulle part.

**Le widget dessine un cadre imbriqué.** `widgets.ts` du dashboard enveloppe
chaque contribution `thermostat_widget` dans `<ha-card class="widget">`, qui
porte déjà fond, bordure et rayon. Nos widgets natifs de référence
(`vtherm-widget-card`) n'en dessinent pas : « the grid of the widgets draws the
border around it ». Notre `widget.ts` rend en plus son propre `<ha-card>`, ce qui
produit une bordure dans la bordure.

Aucun de ces deux défauts ne demande de code Python ni de changement de
comportement : ce sont des défauts de rendu.

## What Changes

- **La section de configuration dessine son propre cadre**, à parité exacte avec
  les tabs natifs : `padding: 16px` sur `:host`, `ha-card` avec `.header` portant
  `contribution.config.title` et `.card-content` en `padding: 0 16px 16px`, et un
  repli `.card` bordé (`background-color: var(--card-background-color)`,
  `border: 1px solid var(--divider-color)`,
  `border-radius: var(--ha-card-border-radius, 12px)`) quand `ha-card` n'est pas
  défini. `max-width: 1240px`, comme les tabs natifs.
- **L'écriture immédiate est conservée.** La section n'affiche **aucun** pied
  d'actions : il n'y a pas de brouillon, donc ni Save ni Discard. Ce choix est
  explicite et documenté dans le `design.md` ; la migration vers la sémantique
  de brouillon attendue par `save_actions: "component"` est laissée à un change
  ultérieur.
- **Le widget cesse de dessiner son cadre.** Le `<ha-card>` interne est retiré
  et la hiérarchie interne (`.header`, `.row`, `.value`) est conservée, le cadre
  étant laissé au conteneur du dashboard.
- **Aucune couleur n'est introduite.** Conformément à
  `docs/plugins/theming.md` du dashboard (« it has no color of its own », « never
  write a color »), seuls des jetons Home Assistant sont utilisés, sans valeur de
  repli littérale.

## Non-goals

- **Palette de couleurs et thèmes interchangeables** : explicitement hors
  périmètre. Le dashboard est en train d'introduire sa propre palette et un
  sélecteur de thème utilisateur ; ce change se limitera aux jetons Home
  Assistant et sera repris quand cette base sera stabilisée.
- **Migration de la section vers un brouillon Save/Discard** : changement de
  comportement, pas de style. À traiter dans un change dédié.
- Aucune modification du côté Python : ni `manifest.json`, ni `__init__.py`, ni
  les entités.
