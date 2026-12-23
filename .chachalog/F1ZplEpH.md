---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Changed the title of `EmptyData` from a `<p>` to an `<h3>`. Its look does not change. If your tests or styles target the title as a `p`, target the `h3`. (#1514)
