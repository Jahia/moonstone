---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Added a console warning for an icon-only `Button` with no name. The warning shows once. Give the `Button` a `label`, an `aria-label`, an `aria-labelledby` or a `title`. A test suite that fails on console output reports this warning. (#1527)

## Added

Added the name "Loading" to `Loader`, which `i18n.loadingLabel` of `Loader` and `LayoutContent` translates. A loading `Button` has `aria-busy`. (#1527)
