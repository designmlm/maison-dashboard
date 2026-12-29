# Maison layout configuration

Custom card type: `custom:maison-layout`. Use a Panel view with exactly one instance. This is a layout container, not a home automation controller.

## Minimal example

```yaml
type: custom:maison-layout
title: Maison
subtitle: Home controls
contrast: true
columns:
  - - type: markdown
      content: "Climate"
  - - type: markdown
      content: "Music"
  - - type: markdown
      content: "System"
```

| Key | Type | Default / behavior |
| --- | --- | --- |
| `columns` | list of exactly 3 nonempty lists | Required. Each child is a standard HA card configuration with a `type`. |
| `layout` | `flow` or `bento` | Defaults to `flow`. Bento requires two cards in each column. |
| `title` | string | Maison |
| `subtitle` | string | Home controls |
| `header_cards` | list of card configs | Empty. Optional central header content. |
| `show_clock` | boolean | true. Local 24-hour time and date. |
| `time_zone` | IANA timezone string | Browser timezone. Invalid values throw a configuration error. |
| `locale` | BCP 47 locale string | Browser default. |
| `contrast` | boolean | false. Darker glass surface; browser preference can also enable it. |

## Scene preview

The same JavaScript module provides an optional example header. Use this inside the Maison layout, at the same level as `columns`. Keep your current header cards if they already run actions.

```yaml
subtitle: Scene preview
header_cards:
  - type: custom:maison-scene-rail
    initial: evening
```

Choose `morning`, `day`, `evening` (default) or `off` for the starting selection. Tap a preset or focus it and press Enter or Space. Holidays temporarily disables the lighting choices. Press it again to restore the previous selection. The preview resets when the card is recreated or reconfigured. It has no entity bindings, persistence, service calls or scheduling. The home icon is decorative.

Labels stay visible as the icons disappear on narrow rails. At 300 px of available rail space or less, the buttons wrap into two rows to maintain touch targets.

## Flow and Bento

The default `flow` layout keeps each column independent. The [six-card dashboard](../dashboards/maison.yaml) sets `layout: bento` alongside `columns` on the custom card. If any column has more or fewer than two cards, or CSS subgrid is unavailable, the layout falls back to flow. Card order and the highlight on the first card stay the same.

| Available panel width | Bento behavior |
| --- | --- |
| Above 880 px | Climate and Music share 65% of the row space. Shutters and Lights share 35%. Vehicle and Server split the full right column 1.15 to 1. Long content scrolls inside its tile. |
| Above 710 through 880 px | The first two columns share natural-height rows. Vehicle and Server sit side by side below them. |
| 710 px or less | A single stack follows the YAML order. |

Widths refer to the layout container. Opening the HA sidebar can change the number of columns. On wide panels the shell subtracts the HA header height and vertical padding from the viewport, with a 680 px minimum for the inner wrapper. Short screens and tall headers can require page scrolling. Use `layout: flow` if individual cards need unrestricted height.

The header rail is optional. No fixed installation location, device names, network calls to external sites, or service calls are built in.

Children receive the Home Assistant `hass` object and are created through `window.loadCardHelpers()`. User-supplied child cards can perform their normal actions; the included examples are static and do not. Other custom card resources must be installed separately, and compatibility with their styling and sizing must be tested. The shell's own error display uses text, not injected markup. Some HA card helpers can return their own error cards, which are passed through as normal.

The layout is intended for a tablet with a standard modern browser that supports container queries and custom elements. It does not itself implement kiosk mode or hide the HA sidebar/header. It uses a locally hosted font; if its file fails to load, it falls back to system fonts. The included texture is an embedded small procedural SVG, not an external image. For a lower-power client the glass texture may be disabled by removing the `--grain` layer from the CSS; no blur or animation is required by the shell.

If a card cannot be created, an inline message is shown while the remaining cards mount. If the shell itself is not recognized, verify the resource URL, type and cache. Use the native starter if the installed HA frontend does not expose usable card helpers.

## Safe uninstall

Remove only the new dashboard and its resource entry if it is not used by other dashboards; delete only the two installed module/font files. Remove the theme file and reload themes only after no other views use it.

## Shared state styling

The shell exports inherited CSS custom properties for child card authors: `--maison-accent` (#f3c36f) and `--maison-accent-ink` (#3f2c17) for selected controls; `--maison-control-on` (#d7a553), `--maison-control-on-edge` (#ffdfab), `--maison-control-off` (#8a735c), and `--maison-control-off-edge` (#ddc7aa) for switches. The rail, soft surface and pill radius tokens are also available. The native theme and custom shell expose standard HA primary, active and switch color variables; actual support for those variables depends on the HA card and frontend version. Independent custom cards can consume the Maison tokens directly.

The browser-only preview demonstrates selected pills and ON/OFF switches using these variables. These local controls are not installed as Home Assistant resources, do not access HA, and are not the as-yet-unreleased feature-specific cards.
