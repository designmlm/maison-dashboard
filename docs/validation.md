# Validation and release gate

## Scene preview in v0.8.2 · 2026-12-29

[Home Assistant screenshot](images/scene-rail-ha.jpg) · [Previous header](images/bento-ha.jpg)

In the same isolated HA setup described below, Chrome touch emulation and keyboard tests passed at 1280×800, 1024×768, 800×1024, 390×844, 320×640 and 1280×550. The test switched to Day, toggled Holidays with Enter and Space, verified that disabled presets became available again with Day restored, then selected Evening. All targets measured at least 44×44 CSS pixels. The original Markdown header still mounted on the flow dashboard. No production devices or physical tablet were used.

## Bento in Home Assistant · 2026-12-29

Two separate YAML dashboards on a loopback-only Home Assistant Core 2026.12.4 instance used frontend 20261125.7 and Chrome 159.0.8154.113. Both loaded the v0.8.1 module and Maison theme. One used the unchanged v0.8.0 example to test default flow, the other used the new Bento example. All seven native Markdown cards mounted, including the header. Screenshots contain only sample content.

| Default flow | Bento |
| --- | --- |
| ![Flow at 1280×800](images/flow-ha.jpg) | ![Bento at 1280×800](images/bento-ha.jpg) |

- At 1280×800 both lower cards started at y=567 and ended at y=788. At 1024×768 they started at y=543 and ended at y=756. Expanding Music to 60 paragraphs created internal overflow without moving the lower row.
- At 800×1024 the first two pairs aligned above Vehicle and Server. At 390×844 and 320×640 the cards stacked in source order. A 1280×550 viewport exercised the minimum panel height. No horizontal layout overflow was measured.
- These were emulated viewports. Physical tablet testing, live device actions and minimum-version verification remain open.

## Passed locally

- Unique-key YAML parsing and structural checks for the native main view, three optional detail views and custom panel.
- Static body cards and a local scene preview, with no entities, service calls, private URLs or template executable content.
- Original theme accent, card radius and spacing, custom column order and example configuration.
- JavaScript syntax and component logic tests with a mock DOM: 7 child cards, configuration rejection, local clock, Home Assistant state propagation, contrast, safe text, per-card failure, stale async mount and interval cleanup.
- Font header and original OFL licence verification.
- Calculated high-contrast palette exceeds 4.5:1 for text on the tested solid endpoint. Original light palette does not.

## Browser test

The browser harness at `tests/browser.html` loads the real layout module with a fake HA card helper, then checks column counts at 1280, 1024, 881, 880, 800, 711, 710, 390 and 320px, width overflow, child mounting, hass, updates, clock, contrast, safe text, invalid configuration, error isolation, stale mount and timer cleanup.

Serve the repo locally with `python3 -m http.server 8000 --bind 127.0.0.1`. Open `http://127.0.0.1:8000/tests/browser.html` in a recent Chromium browser; it reports PASS or FAIL. Passed in Chrome on 2026-12-29. The harness also verifies the row ratio, alignment as Music expands, tile scrolling, a tall wrapped header and fallback to flow.

## Pending before stable v1.0.0 / Marketplace release

- Extend isolated testing to the native starter and detail views. Confirm resource loading, font, panel card helpers, child cards, theme variables and the absence of startup/console errors.
- Check responsive rendering at actual tablet viewport, 1280×800 and narrow phone widths; test orientation and scrolling, touch targets, focus, contrast and high-contrast preference. Compare with the production panel without touching it.
- Replace a placeholder with a real benign native card in the isolated dashboard and test updates; confirm uninstall.
- Capture authentic sanitized HA screenshots with mock/static data in both normal and high-contrast appearances. Do not present the conceptual preview as an HA screenshot.
- Verify minimum supported HA version, run Marketplace validation, review licence attribution before a stable release.
