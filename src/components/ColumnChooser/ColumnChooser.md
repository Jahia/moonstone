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
- Use it to let the user show and hide the columns of a table, such as a [DataTable](?path=/docs/components-datatable--docs). Give the table the columns whose key is in `value`.

## Don't
- Don't use it above a view that has no columns, such as thumbnails.

## Accessibility
- Escape closes the popup and gives the focus back to the button.
