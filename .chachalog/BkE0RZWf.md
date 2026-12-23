---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Changed the colors of the components to reach the contrast ratio of WCAG level AA. `--moon-color-gray` goes from `#7a7f88` to `#69737a`, and `--moon-color-gray20`, `--moon-color-gray40` and `--moon-color-gray60` follow it. `--moon-border-selector_focus` and `--moon-border-selector_active` no longer use `--moon-color-accent`, and their color is `#0977ba`. `Button`, `Badge`, `Chip`, the tags of `Dropdown` and other components now use fixed colors of the palette. An override of `--moon-color-accent`, `--moon-color-danger`, `--moon-color-success` or `--moon-color-warning` no longer changes them. Update the reference images of your screenshot tests. (#1706)
