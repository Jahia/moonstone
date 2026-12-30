## Example
```jsx
import {ColumnChooser} from '@jahia/moonstone';

<ColumnChooser columns={[{key: 'name', label: 'Name'}, {key: 'date', label: 'Date'}]}/>
```

## Controlled
- Pass `visibleColumns` and `onVisibleColumnsChange`. You own the state, and `onVisibleColumnsChange(visibleColumns)` gives you the keys of the visible columns, in display order.
- Use it when the choice drives the table, or when you save it.
- The user can hide every column when none is locked: show an [EmptyData](?path=/docs/components-emptydata--docs) in place of the table.

```jsx
<ColumnChooser columns={columns} visibleColumns={visibleColumns} onVisibleColumnsChange={setVisibleColumns}/>
```

## Uncontrolled
- Pass `defaultVisibleColumns` (optional) and let the component manage its own state.

```jsx
<ColumnChooser columns={columns} defaultVisibleColumns={['name']}/>
```

## Do
- Use it to let the user show, hide and order the columns of a table, such as a [DataTable](?path=/docs/components-datatable--docs).
- Lock at least one column, such as the name of the item, so that the user always knows which item each row shows.

## Don't
- Don't use it to choose values that are not columns. Use a [Dropdown](?path=/docs/components-dropdown--docs) or a [ListSelector](?path=/docs/components-listselector--docs) instead.

## Accessibility
- Escape closes the popup and returns the focus to the button.
