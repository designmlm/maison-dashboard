# Maison for Home Assistant

A warm, tablet-first wall dashboard with textured champagne glass, amber accents, three responsive columns, and a shared header and clock. Adapted from an existing personal Home Assistant wall panel, without its device bindings or home-specific application logic.

**v0.8.2 — early access. Bento and scene preview tested in Home Assistant 2026.12.4.** The theme palette is taken directly from the original theme. The custom layout is a smaller, reusable implementation of the original visual shell, not the original application. The optional scene rail changes selection locally. It cannot operate lights or schedule holidays. The six example cards use static data.

![Maison Bento in Home Assistant with six static cards](docs/images/scene-rail-ha.jpg)

*The installed example in an isolated Home Assistant dashboard at 1280×800. Compare [the original flow layout](docs/images/flow-ha.jpg) and the [browser-only demo with simulated controls](docs/images/maison-preview.jpg).*

## Packages

| Component | Purpose | Installation |
| --- | --- | --- |
| [Theme](themes/maison.yaml) | Original Tobacco color palette and native card styling | Theme YAML; planned Marketplace theme |
| [Maison layout](www/maison-layout.js) | Optional independent three-column shell; accepts HA cards | Manual JavaScript module |
| [Maison example](dashboards/maison.yaml) | Bento panel with scene preview and six static examples | Manual dashboard import |
| [Native starter](dashboards/starter.yaml) | Same grouping using built-in Sections, no JavaScript | Manual dashboard import |
| [Detail layouts](dashboards/detail-layouts.yaml) | Optional Shutters, Music and Overview views | Separate manual dashboard import |

The example cards are not the full climate, music, shutter, vehicle or server-monitoring features. Those are deliberately separate future modules. No production configuration is copied.

## Install the theme

1. Back up your HA configuration.
2. Copy `themes/maison.yaml` into the `themes` directory alongside `configuration.yaml`.
3. Ensure your configuration includes the theme directory. Merge the following into the existing frontend block rather than creating duplicate keys:

   ```yaml
   frontend:
     themes: !include_dir_merge_named themes
   ```

4. Run `frontend.reload_themes` in Developer Tools, or restart if needed.
5. The theme appears as **Maison**. Select it only for a new view or dashboard to avoid changing other dashboards.

## Option A: Maison custom layout (closest to the original)

1. Copy both `www/maison-layout.js` and `www/dm-sans.woff2` into a new `www/maison/` folder under HA's configuration directory. The font must be beside the module.
2. Under Settings → Dashboards → Resources (advanced mode may be necessary), add `/local/maison/maison-layout.js?v=0.8.2` as a JavaScript module. If resources are managed in YAML, add the same resource in your existing Lovelace resource configuration instead.
3. Create a **new empty dashboard** in Settings → Dashboards. In its raw configuration editor paste the full [Maison example](dashboards/maison.yaml).
4. Save, refresh if needed, and check the new dashboard on tablet and phone. Do not edit the existing production dashboard.
5. Replace the static example Markdown cards with your own HA card configurations as needed.

**Upgrading from v0.8.0 or v0.8.1** — Replace the module, update its resource query to `?v=0.8.2` and refresh the browser. Existing layouts and header cards keep their behavior. To try the new controls, use the [scene preview example](docs/layout.md#scene-preview) in the header of a test dashboard. To align rows, add `layout: bento` beside `columns` with two cards per column.

See the [layout configuration reference](docs/layout.md) for all settings, behavior, and troubleshooting. The module uses HA's frontend card-helper interface; compatibility must be verified on your installed HA version.

## Option B: Native layout (no custom resource)

Create a separate empty dashboard and paste [starter.yaml](dashboards/starter.yaml) into its raw editor. The theme applies to native cards. HA controls the precise responsive layout; the custom shell's independent header, unequal columns, texture and font do not apply. This simpler version has no custom module dependency.

The [optional detail layouts](dashboards/detail-layouts.yaml) can be imported into a second empty dashboard or appended as non-conflicting views. They use visible tabs instead of the original private navigation and dialogs.

## Appearance and accessibility

The source theme is warm, not a dark gray imitation. Native theme accent is `#F5C267`; the custom shell uses `#f3c36f`, the original panel's own gold. The shared header, 1.08:1:0.92 column proportions, 24px textured shell surfaces, light text, and breakpoints are recovered from the original layout stylesheet.

The original champagne surfaces do **not** meet ordinary-text WCAG AA contrast in a conservative color calculation. The custom layout supports `contrast: true` and automatically uses darker surfaces with the browser's increased-contrast preference. Native theme colors remain faithful to the source; they are not an accessibility-certified theme. See [design reference](docs/design.md).

## Testing and compatibility

The custom panel was tested on Home Assistant 2026.12.4. The proposed minimum of 2026.11 is still unverified.

Run from repository root:

```sh
python3 -m pip install -r requirements-dev.txt
python3 tests/check.py
node --check www/maison-layout.js
node tests/layout.test.mjs
```

The Python checks validate example YAML, public-safe card configuration, metadata, source-derived design values and calculated contrast. Node tests use a mock DOM and card helpers to verify configuration, child mounting, state propagation, errors, safe text and interval cleanup. A real Chromium test harness is included; see [validation](docs/validation.md). The browser harness covers nine widths. Separate Home Assistant tests exercised the six-card example, responsive layout and expanding Music content with native Markdown cards.

For a local conceptual preview, serve the repository with `python3 -m http.server 8000 --bind 127.0.0.1`, then open `http://127.0.0.1:8000/docs/design-preview.html`. This uses the layout module and mock cards with fictional values, amber selected states and local demonstration switches, not the HA frontend or live data.

## Distribution and licence

Repository: `maison-dashboard`. v0.8.2 is a prerelease for feedback, not a Marketplace listing. The Marketplace manifest targets the theme only; the custom layout and YAML examples are manual installs from GitHub pending separate packaging/validation. See [publication plan](docs/publishing.md).

Code and theme: [MIT](LICENSE). The bundled original DM Sans variable font is separately licensed under the [SIL Open Font License 1.1](licenses/DM-Sans-OFL.txt); it is not covered by the MIT licence. Keep the font licence with any redistribution.

## References

- [Home Assistant Sections](https://www.home-assistant.io/dashboards/sections/)
- [Home Assistant frontend](https://www.home-assistant.io/integrations/frontend/)
- [Publishing themes](https://contributors.home-assistant.io/marketplace/guides/themes/)
- [Theme variables](https://contributors.home-assistant.io/marketplace/reference/theme-variables/)
