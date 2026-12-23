---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Added a console warning for a `Modal` with no name. The warning shows once. Give the `Modal` a `ModalHeader` with a title, or an `aria-label`. A test suite that fails on console output reports this warning. (#1428)
