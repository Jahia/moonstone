---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Changed the images that the library renders from a URL so that screen readers skip them. The icons that `toIconComponent` makes from a URL, and the `CardSelector` thumbnail with no `thumbnailAlt`, now have `alt=""`. Before, they had no `alt`, and a query found them by the role `img`. If your tests find these images by role, find them with a selector such as `img`. (#1424)
