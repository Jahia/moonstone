## Example
```jsx
import {Filters} from '@jahia/moonstone';

<Filters
    filters={[{
        key: 'author',
        label: 'Author',
        isDisplayedByDefault: true,
        getValueLabels: author => (author ? [author] : []),
        selector: ({value, onChange}) => <YourContent value={value} onChange={onChange}/>
    }]}
/>
```

## Controlled
- Pass `values` and `onValuesChange`. You own the state, and `onValuesChange(values)` gives you the value of every filter, by its key.
- Use it when you save the values.
- Don't mix the two modes. Passing both `values` and `defaultValues` is not supported.

```jsx
<Filters filters={filters} values={values} onValuesChange={setValues}/>
```

## Uncontrolled
- Pass `defaultValues` (optional) and let the component manage its own state.
- Use it when you only need the new values, in `onValuesChange`.

```jsx
<Filters filters={filters} defaultValues={{status: ['published']}} onValuesChange={filterItems}/>
```

## Do
- Use it above a list, to let the user choose which items show. You filter the items with the values it gives you.
- Use it with a few filters shown from the start. The user adds the others with **Add filter**.

## Don't
- Don't use Filters for a static label. Use a [Chip](?path=/docs/components-chip--docs) instead.
- Don't use Filters for a text search over the items. Use a [SearchInput](?path=/docs/components-searchinput--docs) instead.

## Accessibility
- From three values, a chip shows the first one and the count of the others, such as "+2". Its tooltip and its name for screen readers hold every value.
- Add an `aria-label` to the control that `selector` returns.
- The arrow keys, Home and End move the focus between the chips, their clear buttons, **Add filter** and **Clear all**.
- Enter in a field of the popup applies the value the user changed.
- Escape closes the popup without applying the value, and returns the focus to the chip, or to **Add filter** when the chip leaves.
