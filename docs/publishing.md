# Publication and roadmap

Public GitHub repository: `maison-dashboard`. v0.8.2 is an early-access prerelease, licensed MIT (separate OFL font licence).

## Source and privacy

The original dashboard YAML, Tobacco theme, and custom layout JavaScript were supplied privately. The theme is carried over under a new distribution name. The reusable layout contains only visual design and generic child-card rendering, with the original embedded DM Sans font retained under its separate OFL licence. The raw YAML/JS are excluded. Do not include production screenshots, live entities, real data, original service calls, device IDs, private routes, configuration history or credentials. Review Git author information and repository history before publishing.

## Stable release gate

- Run tests and the isolated HA validation described in [validation.md](validation.md).
- Add authentic, sanitized screenshots to the README.
- Retain the MIT licence for project code/theme and the separate OFL font licence in every distributed package.
- Run the Marketplace validation workflow and verify compatibility; do not suppress failures.
- Target v1.0.0 after live HA and compatibility validation.
- Suggested GitHub description: A warm glass theme and responsive tablet dashboard shell for Home Assistant.
- Topics: `home-assistant`, `home-assistant-theme`, `lovelace`, `dashboard`, `hacs`, `wall-tablet`.

## Marketplace

The root manifest is prepared for the theme category. A Marketplace installation should distribute only the theme YAML: the layout JavaScript, font and YAML examples are manually installed from GitHub. Do not claim that installing the theme also installs the layout or feature cards. A separately packaged custom card/layout can be considered after HA validation; individual feature cards will follow later.

[Theme publishing guide](https://contributors.home-assistant.io/marketplace/guides/themes/) · [Catalog requirements](https://contributors.home-assistant.io/marketplace/guides/catalog/) · [Validation](https://contributors.home-assistant.io/marketplace/reference/validation/)

No Marketplace submission until the stable release gate is met.
