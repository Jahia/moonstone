## Example
```jsx
import {Filters} from '@jahia/moonstone';

<Filters filters={[{key: 'path', label: 'Path', content: <YourContent/>}]}/>
```

## Do
- Use it in a [CollectionBar](?path=/docs/components-collectionbar--docs), for the filters of a set of items. Each filter is a chip, whose value the user edits in a popup.
- Use it for the filters the user needs only now and then too: the user adds them with **Add filter**.
- Use it for a filter that is on or off too: its chip is a toggle button, with no popup.

## Don't
- Don't use it for a static label. Use a [Chip](?path=/docs/components-chip--docs) instead.
- Don't use it for a text search over the items. Use a [SearchInput](?path=/docs/components-searchinput--docs) at the `end` of the [CollectionBar](?path=/docs/components-collectionbar--docs).

## Voice and tone
- _Pending design guidance_ <!-- designer: how long is a filter name, and how is a value written on the chip? -->

## Accessibility
- Give each control in a popup a label, visible or in `aria-label`.
- Escape closes a popup and gives the focus back to its chip.
- Delete or Backspace on a chip with a value clears it, when the filter has an `onClear`.
- When a chip leaves, the focus goes to **Add filter**.
