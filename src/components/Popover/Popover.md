## Example
```jsx
import {Popover} from '~/components/Popover';

<Popover anchor={anchor} title="Title" onClose={reason => close(reason)}>
    <YourContent/>
</Popover>
```

## Do
- Use it to build the popup of a control of the library, such as the popup of a chip of [Filters](?path=/docs/components-filters--docs) or of the [ColumnChooser](?path=/docs/components-columnchooser--docs).

## Don't
- Don't use Popover in application code. Use [Filters](?path=/docs/components-filters--docs) or the [ColumnChooser](?path=/docs/components-columnchooser--docs) instead.

## Accessibility
- Escape closes the popup while the focus is in it. Handle Escape on the control that opens it too, for the focus that went back to it.
