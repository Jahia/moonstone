---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Added

Added the `data-moonstone` attribute to the root element of the components. Its value is the component name, so that tests and styles can target the component. The layouts, `GlobalStyle`, the icons and the inner parts of a component, such as the bubble of `Tooltip`, do not have it. (#1708)
