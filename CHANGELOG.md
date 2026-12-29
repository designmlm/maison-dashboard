# Changelog

## v0.8.2 — 2026-12-29 · early access

- Add an optional [scene preview](docs/layout.md#scene-preview) with four lighting presets and a Holidays toggle. Selection stays in the card and never sends device commands.
- Update the home icon and adapt the scene buttons to narrow screens, touch and keyboard use.
- Keep existing header configurations working. The example uses the new rail from the same layout module. Refresh the resource with `?v=0.8.2`.

## v0.8.1 — 2026-12-29 · early access

- Add optional `layout: bento` and enable it in the six-card custom dashboard example. On wide panels, Shutters and Lights stay aligned as Music expands.
- Fit the grid below the header, scroll long tiles independently, align tablet rows and preserve phone reading order.
- Keep flow as the default for existing dashboards and the fallback for other card counts. The native starter and theme are unchanged.
- Add layout regression tests and [Home Assistant comparison screenshots](docs/validation.md). Update the module resource to `?v=0.8.1` when upgrading.

## v0.8.0 — 2026-12-27 · early access

- Official name: Maison; package and resource names unified.
- Exposed original amber state and switch tokens, with interactive preview-only examples.

- Recovered original native Tobacco theme and exact custom Champagne surface tokens.
- Added independent layout shell with original header, three unequal columns, responsive breakpoints, locally bundled DM Sans and optional high-contrast mode.
- Reconstructed the rendered climate/shutters, music/controls and vehicle/system groupings with static native card examples.
- Retained optional native starter and three detail layouts.
- Removed all production-specific feature behavior and bindings.
- Added static and mock-DOM tests, browser harness, installation, configuration and release documentation.

Browser smoke test passed in Chromium at 1280, 800, 390 and 320 px; inherited state tokens, demonstration switches and selected pills verified.

Pending for a stable release: actual HA rendering, live HA demo screenshots, compatible HA version and Marketplace validation.
