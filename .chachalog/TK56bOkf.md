---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Changed the header of `Fieldset` to a `<legend>` that holds its `label` in a `<span>`. Before, a `<div>` held the label as a `<legend>`. If your tests or styles target the old `div` or `legend`, update them. (#1426)

## Added

Added the `radiogroup` role to `RadioGroup` and the `group` role to `CheckboxGroup`. Inside a `Field`, the label of the `Field` names them. `Fieldset` is now named by its `label`. The `id` of `RadioItem` and `CheckboxItem` is now optional. (#1426)
