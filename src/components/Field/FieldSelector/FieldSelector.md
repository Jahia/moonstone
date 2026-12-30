## Example
```jsx
import {Field, FieldSelector, Input} from '@jahia/moonstone';

<Field id="keyword" label="Keyword">
    <FieldSelector selector={<Input/>}/>
</Field>
```

## Do
- Use it to place each control of a [Field](?path=/docs/components-field--docs) on its own row.
- Use it for each value of a multi-value field, where every row carries its own actions. `isDraggable` only shows a drag handle: you implement the drag and drop.

## Don't
- Don't use a FieldSelector on its own. Place it inside a [Field](?path=/docs/components-field--docs), which provides the label and the error message.
- Don't use a FieldSelector for a single checkbox that holds a yes/no value. Use a [FieldBoolean](?path=/docs/components-fieldboolean--docs) instead.
- Don't use a FieldSelector to group several fields under a heading. Use a [Fieldset](?path=/docs/components-fieldset--docs) instead.

## Accessibility
- An icon-only [Button](?path=/docs/components-button--docs) in `buttons` must have an `aria-label` that describes the action.
