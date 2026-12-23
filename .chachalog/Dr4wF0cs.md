---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Changed `Menu` and `Drawer` so that Escape pressed inside them no longer reaches the handlers of your app. This applies to a `Menu` that has `onClose`, such as the menu of `Dropdown` and `CustomDropdown`, and to a `Drawer` that has `onOpenChange`. If your app reacts to this Escape, do it in `onClose` or `onOpenChange`. (#1432)

## Added

Added focus management to `Drawer` and `Menu`. When one opens, the focus moves inside it, and the focus goes back when it closes. Escape calls `onClose` of a `Menu`, and `onOpenChange(false)` of a `Drawer`, a new prop. Enter and Space click a `MenuItem`. (#1432)
