---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": patch
---

## Fixed

Fixed `Button`, `ButtonToggle`, `CardSelector`, `EmptyCardSelector` and `Collapsible`, which crashed on a click with no `onClick`. The error was `onClick is not a function`. `ButtonToggle` crashed only with `isPressed`, and `Collapsible` only with `isExpanded`. (#1506)
