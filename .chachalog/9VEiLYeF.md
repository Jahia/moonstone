---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Added a console warning when an `ImgWrapper`, or a `Thumbnail` that renders a URL, has no `alt`. The warning shows once. Pass `alt=""` for a decorative image. A test suite that fails on console output reports this warning. (#1424)
