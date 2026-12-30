## Example
```jsx
import {Popover} from '~/components/Popover';

<Popover anchorEl={anchorEl} title="Title" onClose={() => setAnchorEl(null)}>
    <YourContent/>
</Popover>
```

## Do
- Use it to build the popup of a control of the library that holds form controls.

## Don't
- Don't use Popover in application code. Use a [Modal](?path=/docs/components-modal--docs) for a dialog, or a [Menu](?path=/docs/components-menu--docs) for a list of actions.

## Composition
- Put the content in the order title, controls, actions. Give `overflow: auto` to the part that scrolls, so that the title and the actions stay visible.

## Accessibility
- Add `aria-haspopup="dialog"` and `aria-expanded` to the control that opens it.
- Escape closes the popup and returns the focus to the control that opened it.
- Tab past the last control closes the popup and moves the focus to the control after the one that opened it.
- Shift+Tab before the first control closes the popup and returns the focus to the control that opened it.
