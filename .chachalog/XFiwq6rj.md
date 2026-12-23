---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": patch
---

## Fixed

Fixed `Drawer` so that it no longer slides in when it is rendered already open. It now slides only when `isOpen` changes. To animate an opening, keep the `Drawer` rendered and toggle `isOpen`. (#1696)
