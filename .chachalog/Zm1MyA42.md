---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Added

Added names to the page buttons of `Pagination` and `TablePagination`, and to the selection checkboxes of `DataTable`. The page buttons are the first, previous, next and last buttons. The `i18n` prop translates these names, and `TablePagination` uses its `label` prop. The clear button keeps its name, "Reset", and the new `i18n.clearButton` translates it in `Input`, `SearchInput`, `SearchContextInput`, `NumberInput`, `DateTimeInput` and `Dropdown`. (#1526)
