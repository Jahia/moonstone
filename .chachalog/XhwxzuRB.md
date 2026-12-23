---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Changed a closed `Menu` and a collapsed `SecondaryNav` so that Tab and screen readers no longer reach their content. Tests that look for this content must open the `Menu` or expand the `SecondaryNav` first. (#1596)

## Fixed

Fixed `Menu`, which crashed when `hasSearch` was not set and its first child was `false`, `null` or text. (#1596)
