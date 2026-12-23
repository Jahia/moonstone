---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Changed a clickable `DataTable` row, which has `rowProps.onClick`. Enter and Space now activate the row, as a click does. A click on a control inside a cell no longer calls the `onClick` of the row. If a control must also activate the row, call the handler of the row from the `onClick` of the control. (#1588)
