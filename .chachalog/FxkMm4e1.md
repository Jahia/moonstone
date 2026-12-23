---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Changed the root element of `CardSelector` from a `<button>` to a `<div>`, so that `cardAction` is no longer inside a button. The root keeps `className` and the classes `moonstone-cardSelector` and `moonstone-cardSelector_disabled`. `id`, `ref`, the `disabled` attribute and the other props go to the inner `<button>`. With `hasError`, the root stays a `<button>`. If your tests or styles target the root `button`, or `[disabled]` on the root, target the inner `button`. (#1440)
