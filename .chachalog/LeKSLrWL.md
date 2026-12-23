---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Changed the label of a sortable column header of `DataTable` to a `<button>`, so that Enter or Space sorts the column. Each sortable column has one more Tab stop. Update the tests that press Tab through the table. (#1576)
