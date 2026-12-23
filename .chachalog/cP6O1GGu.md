---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": patch
---

## Fixed

Fixed `Button`, `ButtonGroup`, `ButtonToggle`, `Checkbox`, `Switch`, `Tab`, `Textarea` and `TreeView`, whose `ref` stayed `null`. The `ref` of `Checkbox` and `Switch` points to the `<input>`. (#1466)
