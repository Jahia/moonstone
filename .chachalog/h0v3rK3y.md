---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Changed a `DataTable` row with a status panel so that Escape hides the panel that keyboard focus shows, and stops there. A `Modal` or a listener around the table receives the next Escape. (#1446)

## Changed

Changed `DataTable` and `ListSelector` so that the content that shows on hover also shows on keyboard focus. In a `DataTable` row, this content is the row actions and the status panel. In `ListSelector`, it is the arrow or cross icon of an option. A `Tooltip` now stays open while the pointer moves onto it. (#1446)
