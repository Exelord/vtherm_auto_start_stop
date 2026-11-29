# Tasks

## 1. Cadre de la section de configuration

- [x] 1.1 Dans `ui/src/config-card.ts`, remplacer le rendu nu par une structure
      à parité avec les tabs natifs de `vtherm_dashboard` : un `ha-card` dont le
      `.header` porte le titre de la contribution
      (`t("contribution.config.title")`) et qui enveloppe le corps de la section
      dans un `.card-content`. Conserver les `.row` existants inchangés.
      Vérifier que `npm run typecheck` passe et que la section s'affiche encadrée.
- [x] 1.2 Ajouter le repli quand `ha-card` n'est pas défini, sur le modèle de
      `native-tab.ts` : un conteneur `.card` qui dessine le titre, un
      `background-color: var(--card-background-color)`, un
      `border: 1px solid var(--divider-color)` et un
      `border-radius: var(--ha-card-border-radius, 12px)`. La détection se fait
      par `customElements.get("ha-card")`. Vérifier que le rendu est encadré et
      titré quand `ha-card` est indéfini.
- [x] 1.3 Appliquer la géométrie des tabs natifs dans `config-card.ts` :
      `padding: 16px` sur `:host`, `max-width: 1240px` sur la carte,
      `padding: 0 16px 16px` sur `.card-content`. Vérifier visuellement que les
      marges sont identiques à celles d'un tab natif affiché côte à côte.
- [x] 1.4 Vérifier qu'aucune couleur littérale n'est introduite : toutes les
      couleurs sont des `var(--…)` sans valeur de repli. Vérifier par une
      recherche des motifs `#` suivi d'un hexadécimal et `rgb(`/`hsl(` dans les
      styles des composants modifiés.
- [x] 1.5 Vérifier que la section n'affiche aucun pied d'actions : ni Save ni
      Discard, et que le dashboard n'en ajoute pas non plus. Vérifier que les
      erreurs d'écriture restent affichées en ligne par `_renderError`, sous
      forme de `ha-alert`, à côté du contrôle concerné.

## 2. Retrait du cadre imbriqué du widget

- [x] 2.1 Dans `ui/src/widget.ts`, retirer le `ha-card` du rendu et déplacer son
      `padding: 12px` sur `:host`, en conservant à l'identique les styles
      `.header`, `.row` et `.value`. Vérifier que le widget affiche un seul
      cadre, celui du conteneur du dashboard.
- [x] 2.2 Vérifier que le masquage du widget est inchangé : il ne rend toujours
      rien quand le thermostat n'est pas couvert, n'est pas actif, ou quand
      `detectionSummary` ne peut pas être lu. Vérifier par `npm test` que les
      tests existants du widget passent toujours.

## 3. Validation

- [x] 3.1 Exécuter `npm run typecheck` puis `npm test` dans `ui/`. Vérifier que
      les deux commandes terminent sans erreur.
- [x] 3.2 Exécuter `npm run build` et vérifier que
      `custom_components/vtherm_auto_start_stop/www/vtherm-auto-start-stop.js`
      est régénéré.
- [x] 3.3 Dans le devcontainer, après un rechargement forcé du navigateur,
      vérifier côte à côte que la section de configuration et un tab natif sont
      encadrés de façon indiscernable, et que le widget ne montre qu'un seul
      cadre. Noter que la palette de couleurs reste hors périmètre.
