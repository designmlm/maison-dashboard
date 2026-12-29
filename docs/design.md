# Visual foundation

Two distinct style layers were supplied: the native Tobacco theme YAML, and the Champagne token layer in the custom panel's JavaScript. They are intentionally retained separately.

| Design role | Native theme | Custom layout shell |
| --- | --- | --- |
| Accent | #F5C267 | #f3c36f |
| Primary text | #FFF8EC | #fff8ea |
| Secondary text | #F2E2D0 | #fff2df |
| Canvas | radial/linear Tobacco gradient | #bca88d → #ad967c → #9a846f |
| Cards | transparent gradient glaze, inset highlight | textured gradient #cab291 → #bfa788 → #b39a7d |
| Radius | 22px | 24px |
| Gap | 14px | 14px, reduced at ≤1180px |
| Fonts | Avenir Next/system & Georgia headings | bundled DM Sans variable |
| Native minimum column width | 258px | ratios 1.08 : 1 : .92 |

The visual shell is extracted from the rendered arrangement, not the order of the raw dashboard inputs. Left: thermostat/weather and shutters. Center: music and lights/controls. Right: vehicle and server health. The original shared title, central scene rail and right-aligned clock are retained. The installed scene preview has local selection state. The six body cards are static. The browser-only design preview uses local selectable pills and switches to demonstrate the source amber selected-state and golden ON-switch colors; none control a real device.

The shell's layout uses original gradient, grain, shadow, radius, proportions, max width (1490px), responsive breakpoints (1180, 1030, 880, 710, 385px), and font. The six-card example uses [Bento](layout.md#flow-and-bento) for shared rows and gives the right column to Vehicle and Server. It omits conditional activity tiles, app launch buttons, live scene states, background picker, dialogs and all device behavior. Its child content is rendered by generic Home Assistant cards; exact feature-card typography and sizing will differ.

## Contrast

The authentic warm canvas is intentionally preserved. Calculated shell white/cream contrast on the lightest named card color is about 1.85–1.93:1, well under 4.5:1 for ordinary text. The darker optional shell surfaces give 6.76–7.06:1 against the brighter dark endpoint, before texture or child-card styling. This does not constitute a complete WCAG audit: actual rendered cards, controls and state colors still require inspection. Prefer `contrast: true` for installations where readability is more important than exact champagne styling.

## Feature-card documentation contract

Each future independently packaged card should include a genuine screenshot using synthetic data, supported entity types, prerequisites, minimal and advanced YAML, field/default tables, explicit actions and side effects, unavailable-state behavior, keyboard/touch support and responsive styling, tests, licence, changelog, and uninstall instructions. Keep them optional; the shell must continue working without them.
