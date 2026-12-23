---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Changed the expansion of a row of a structured `DataTable`. Its chevron is now a `<button>`, so the keyboard expands the row too. `aria-expanded` moves from the first `<td>` to this button. Each expandable row has one more Tab stop.

Before, an `onClick` in the `cellProps` of the first column replaced the expansion. Now both run, and `preventDefault()` in your handler stops the expansion. If your tests read `aria-expanded` on the cell, read it on the button. (#1578)
