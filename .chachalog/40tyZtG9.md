---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": patch
---

## Fixed

Fixed `Accordion`, `ButtonToggle` and `TreeView`, whose types rejected three usages that the documentation shows. These usages are `openedItem={null}` on `Accordion`, an `onChange(event, isPressed)` handler on `ButtonToggle`, and `ul` attributes such as `aria-label` on `TreeView`. (#1781)
