## Example
```jsx
import {ColumnChooser} from '@jahia/moonstone';

<ColumnChooser columns={[{key: 'name', label: 'Name'}, {key: 'date', label: 'Date'}]}/>
```

## Controlled
- Pass `visibleColumns` and `onVisibleColumnsChange`. You own the state, and `onVisibleColumnsChange(visibleColumns)` gives you the keys of the visible columns, in display order.
- Use it when the choice drives the table, or when you save it.
- Don't mix the two modes. Passing both `visibleColumns` and `defaultVisibleColumns` is not supported.
- The user can hide every column when none is locked. The list of keys is then empty: show an [EmptyData](?path=/docs/components-emptydata--docs) in place of the table.

```jsx
<ColumnChooser columns={columns} visibleColumns={visibleColumns} onVisibleColumnsChange={setVisibleColumns}/>
```

## Uncontrolled
- Pass `defaultVisibleColumns` (optional) and let the component manage its own state.
- Use it when you only need the choice in `onVisibleColumnsChange`.

```jsx
<ColumnChooser columns={columns} defaultVisibleColumns={['name']}/>
```

## Do
- Use it to let the user show, hide and order the columns of a table, such as a [DataTable](?path=/docs/components-datatable--docs).
- Use it to tell apart the hidden columns that come from different places, such as the fields of one content type and the fields of every content.
- Use it to let the user go back to the default columns in one step.
- Use it when a table has dozens of columns: the user can search them by name, whatever the case and the accents.
- Use it with at least one locked column, such as the name of the item, so that the user always knows which item each row shows.

## Don't
- Don't use it to choose values that are not columns. Use a [Dropdown](?path=/docs/components-dropdown--docs) or a [ListSelector](?path=/docs/components-listselector--docs) instead.

## Voice and tone
- Write column labels in sentence case, using a few words (3 maximum), such as "Last modified". Never write a full sentence.

## Accessibility
- Escape closes the popup and returns the focus to the button.
- Tab past the last control of the popup closes it and moves the focus to the control after the button.
- Shift+Tab before the first control of the popup closes it and returns the focus to the button.
