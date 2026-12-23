---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Changed the loaders inside `Button`, `Dropdown` and `TreeView` so that screen readers skip them. Before, each one was a `role="status"` element. If your tests find these loaders by role, find them by `data-moonstone="Loader"`. (#1527)
