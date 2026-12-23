---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Changed `TreeView` so that its icons no longer have an `aria-label`, and screen readers skip them. Before, the label was the function name of the icon, or `moonstone-treeView-icon`. If your tests find a `TreeView` icon by this label, find the item by its label. (#1423)

## Changed

Changed the icons of the library so that screen readers skip them by default. Give an icon an `aria-label` when screen readers must read it. (#1423)
