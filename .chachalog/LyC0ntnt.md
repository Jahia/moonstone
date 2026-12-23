---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Changed the scrolling area of `LayoutContent` from a `<div>` to a `<section>`. When you set the new `i18n.contentLabel`, the area becomes a landmark, and screen-reader users can jump to it. If your styles or tests target this `div`, target the `section`. (#1537)
