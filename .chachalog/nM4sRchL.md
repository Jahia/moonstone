---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Changed the accessible name of a `Dropdown`. The `aria-label` or `aria-labelledby` that you pass now names the trigger instead of the outer `<div>`. The name of the trigger ends with the text that it shows, as in "Language French". Before, this text alone named the trigger. If your tests find the trigger by its value, use the full name. If they find the outer `<div>` by its `aria-label`, they now find the trigger. (#1572)

## Added

Added names to the search inputs of `Menu`, `Dropdown` and `ListSelector`. The search input of `Menu` and `Dropdown` has the name "Search", which the new `i18n.searchLabel` translates. Each search input of `ListSelector` has the title of its list as its name, or "Search" when the list has no title. (#1572)
