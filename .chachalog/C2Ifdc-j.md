---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Changed the selection count of `ListSelector` so that it stays in the page at 0, visually hidden. Its default text now gives the number of selected items, as in "2 item(s) selected". Before, the count always read "0 item selected". The count, and the "no results" text of `Menu` and `Dropdown`, now sit in a `<div role="status">`, and screen readers read them when they change. If your tests expect no count at 0, read its old text, or select these texts by their parent, update them. (#1447)
