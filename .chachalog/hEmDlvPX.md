---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Changed `Switch` and `Checkbox` so that their `<input>` gives their state:

- `Switch` has the role `switch` instead of `checkbox`;
- `Switch` and `Checkbox` no longer have `aria-checked`;
- `Checkbox` sets the `indeterminate` property of its `<input>`;
- Enter toggles a `Switch` on key down instead of key up;
- the `onChange` of `Switch` receives the change event of its `<input>`, instead of the click or the key event.

If your tests find a `Switch` with `getByRole('checkbox')`, use `getByRole('switch')`. If they fire `keyUp` for Enter on a `Switch`, fire `keyDown`. If your styles or tests use `[aria-checked]`, use `:checked` or `:indeterminate`. (#1427)
