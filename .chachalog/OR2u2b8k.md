---
# Allowed version bumps: patch, minor, major
"@jahia/moonstone": minor
---

## Changes that may break your tests or styles

Changed roles, attributes, ids and classes that tests or styles can target:

- `Accordion`: the header `<header role="accordion-item">` is now an `<h3>` that contains a `<button>`, so Enter acts on key down. The class `moonstone-accordionItem_iconContainer` and its wrapper are removed.
- `Banner`: `role="alert"` (warning, danger) or `role="status"` (neutral, info) replaces `aria-label`.
- `ListSelector`: `role="left-list"`, `role="right-list"`, `role="add-all"` and `role="remove-all"` are removed.
- `Modal`: the dialog no longer has an id that starts with `moonstone-modal_`. Its name is the title of its `ModalHeader` instead of its whole text. A press outside closes it on `click` instead of `mousedown`.
- `PrimaryNav`: `aria-expanded` moves from the `<nav>` to the toggle button. An item `<li>` loses `role="button"`, `tabindex="0"` and `aria-current="true"`. Its link, or a new `<button>`, takes the focus, the click and `aria-current="page"`. Enter acts on key down, and Space no longer activates an item with a `url`. The class `moonstone-primaryNavItem_content` and its wrapper are removed.
- `ResizableBox`: `role="region"` and `aria-label="resizable-panel"` are removed.
- `SecondaryNav`: the root has `role="navigation"` and the name "Secondary", instead of `role="region"` and "resizable-panel". `aria-expanded` moves to the toggle button, and the id `moonstone-secondaryNav_wrapper` is now generated. The header no longer has `aria-label="moonstone-secondaryNavHeader"`.
- `Tooltip`: the fixed id `moonstone-tooltip_label` is removed. The child has `aria-describedby` only while the bubble shows.

Update the tests and styles that use these selectors. (#1428)
