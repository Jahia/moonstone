---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Removed the names of the `SortIndicator` icon, so that screen readers skip it. Before, the icon had the name "Icon for sorting in ascending order" or "Icon for sorting in descending order". A sorted `TableHeadCell` now has `aria-sort` instead. Update the tests that find the icon by these names: find the sorted column by `th[aria-sort]`. (#1572)
