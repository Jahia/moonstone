---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Changed the id of the checkbox of `FieldBoolean` from `moonstone-fieldBoolean-checkbox` to a generated id. You can set it in `checkboxAttributes.id`. Before, the label of a second `FieldBoolean` toggled the checkbox of the first one. If your tests or styles use the old id, pass your own in `checkboxAttributes`. (#1426)

## Added

Added links between a `Field` and its control. The label names the control, and the helper and the error describe it. The error has `role="alert"`, so screen readers announce it. Custom controls can use the exported `useFieldAria` hook. (#1426)
