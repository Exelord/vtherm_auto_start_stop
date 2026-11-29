# Delta for auto-start-stop-plugin

## ADDED Requirements

### Requirement: Configuration section card parity

The configuration section SHALL draw its own card, because the dashboard renders
a `thermostat_config` contribution bare and, with `save_actions: "component"`,
draws neither a frame nor a footer beneath it. The card SHALL be visually
indistinguishable from a native configuration tab of `vtherm_dashboard`.

The card SHALL consist of a `ha-card` carrying the contribution title in its
`header`, wrapping the section body in a `.card-content` container.

#### Scenario: The section draws a card at parity with a native tab

- **WHEN** the configuration section of a covered thermostat is displayed in the
  thermostat configuration menu
- **THEN** it is framed by a `ha-card` whose geometry, inset and maximum width
  match a native configuration tab
- **AND** its body sits in a `.card-content` container with a `16px` horizontal
  inset and a `16px` bottom inset

#### Scenario: The title of the contribution is displayed

- **WHEN** the configuration section is displayed
- **THEN** the title declared by the contribution's `title` key is visible in the
  card header, in the language currently selected in the dashboard

### Requirement: Card geometry

The card SHALL use the geometry of the native configuration tabs: `16px` padding
around the section, a `16px` horizontal inset plus a `16px` bottom inset on the
card content, and a maximum width of `1240px`.

#### Scenario: The card matches the native geometry

- **WHEN** the card of the configuration section is measured against the card of
  a native configuration tab
- **THEN** their padding, their content inset and their maximum width are equal

### Requirement: Card fallback without ha-card

When `ha-card` is not defined, the section SHALL fall back to a plain container
that draws its own border, background and radius, and that displays the title
itself.

#### Scenario: The card falls back when ha-card is not defined

- **WHEN** the section is displayed in an environment where the `ha-card`
  element is not defined
- **THEN** the section is still framed, by a plain container that draws the
  `--card-background-color` background, a `1px solid var(--divider-color)` border
  and a `var(--ha-card-border-radius, 12px)` radius, and that displays the title
  itself

### Requirement: No proprietary color

The card SHALL introduce no color of its own: it SHALL reference Home Assistant
CSS variables only, and SHALL never supply a literal fallback value for a color.

#### Scenario: No color of its own is introduced

- **WHEN** the styles of the configuration section are inspected
- **THEN** every color is a `var(--…)` reference to a Home Assistant variable
- **AND** no color literal is used as a fallback for a variable

### Requirement: Configuration section has no action footer

Because the section writes each change immediately through `hass.callService`
and has no draft, it SHALL NOT display any save or discard action, and it SHALL
NOT delegate its actions to the dashboard. Its write errors SHALL remain reported
inline, next to the control that failed.

#### Scenario: The section displays no save or discard action

- **WHEN** the configuration section is displayed
- **THEN** it shows neither a save action nor a discard action beneath the card
- **AND** the dashboard draws none either, since the contribution declares
  `save_actions: "component"`

#### Scenario: A failed write is reported inline

- **WHEN** a change made through the section is refused by Home Assistant
- **THEN** the error is displayed inside the card, next to the control that
  produced it, and no footer action appears

### Requirement: Thermostat widget draws no frame

The thermostat widget SHALL NOT draw its own card. `vtherm_dashboard` already
wraps every `thermostat_widget` contribution in a `ha-card` that carries the
background, border and radius, so a second card inside it would show a frame
within a frame. The widget SHALL render only its internal content, and SHALL
leave the padding that its former card provided applied to its host.

#### Scenario: The widget shows a single frame

- **WHEN** the widget of a covered thermostat is displayed in the overview
- **THEN** it is framed once, by the container drawn by the dashboard
- **AND** no second border appears inside that frame

#### Scenario: The widget content keeps its layout

- **WHEN** the widget is displayed after its own card is removed
- **THEN** its header, its rows and its values keep the same spacing as before,
  the padding being applied to the widget host instead of an inner card

#### Scenario: The widget still hides itself when the thermostat is not covered

- **WHEN** the thermostat is not covered, is inactive, or its detection summary
  cannot be read
- **THEN** the widget renders nothing, and the removal of its card does not
  change that behaviour
