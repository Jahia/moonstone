## Example
```jsx
import {ColumnChooser} from '@jahia/moonstone';

const [value, setValue] = useState(['date', 'user']);

<ColumnChooser
    columns={[{key: 'date', label: 'Date'}, {key: 'user', label: 'User'}, {key: 'path', label: 'Path'}]}
    value={value}
    onChange={setValue}
/>
```

## Do
- Use it to let the user show and hide the columns of a table, such as a [DataTable](?path=/docs/components-datatable--docs).

- Give `groups` to sort the hidden columns, such as the fields of the current content type and the fields of every content.

## Don't
- Don't use it above a view that has no columns, such as thumbnails.

## Accessibility
- Escape closes the popup and gives the focus back to the button.
- The mouse drags a visible column by its handle. The move buttons of each row do the same from the keyboard, and a screen reader announces the new position.
