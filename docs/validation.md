# Validation and release gate

## Passed locally

- Unique-key YAML parsing and structural checks for the native main view, three optional detail views and custom panel.
- Static sample cards only, with no entities, service calls, private URLs or template executable content.
- Original theme accent, card radius and spacing, custom column order and example configuration.
- JavaScript syntax and component logic tests with a mock DOM: 7 child cards, configuration rejection, local clock, Home Assistant state propagation, contrast, safe text, per-card failure, stale async mount and interval cleanup.
- Font header and original OFL licence verification.
- Calculated high-contrast palette exceeds 4.5:1 for text on the tested solid endpoint. Original light palette does not.

## Browser test

The browser harness at `tests/browser.html` loads the real layout module with a fake HA card helper, then checks column counts at 1280, 800, 390 and 320px, width overflow, child mounting, hass, updates, clock, contrast, safe text, invalid configuration, error isolation, stale mount and timer cleanup.

Serve the repo locally with `python3 -m http.server 8000 --bind 127.0.0.1`. Open `http://127.0.0.1:8000/tests/browser.html` in a recent Chromium browser; it reports PASS or FAIL. Executed successfully in Chromium on 2026-12-27 via a private preview: PASS at all four widths, including all listed lifecycle and layout checks. The release module was loaded with a mock Home Assistant helper, not a live Home Assistant instance. The renamed Maison layout also passed tests for inherited amber and ON/OFF switch tokens, and browser preview switches and mutually exclusive selection buttons were manually exercised. The rendered example was visually inspected at 1348×926.

## Pending before stable v1.0.0 / Marketplace release

- Import the theme and both dashboard examples into isolated test dashboards on HA. Confirm resource loading, font, panel card helpers, child cards, theme variables and the absence of startup/console errors.
- Check responsive rendering at actual tablet viewport, 1280×800 and narrow phone widths; test orientation and scrolling, touch targets, focus, contrast and high-contrast preference. Compare with the production panel without touching it.
- Replace a placeholder with a real benign native card in the isolated dashboard and test updates; confirm uninstall.
- Capture authentic sanitized HA screenshots with mock/static data in both normal and high-contrast appearances. Do not present the conceptual preview as an HA screenshot.
- Verify minimum supported HA version, run Marketplace validation, review licence attribution before a stable release.

No live Home Assistant operation has been performed by this package.
