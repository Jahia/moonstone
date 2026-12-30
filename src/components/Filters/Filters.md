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
- Pass `values` and `onValuesChange`. You own the state, and `onValuesChange(values)` gives you the value of every filter, by its key. A filter with no value has no key.
- Use it when you save the values, such as in the URL.
- Don't mix the two modes. Passing both `values` and `defaultValues` is not supported.
- A filter shows only while it has a value, unless you set `isDisplayedByDefault` on it.
- The component does not filter the items. Filter them with the values it gives you.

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
- Use it above a list of items, to let the user choose which ones show.
- Use it when the user must confirm a value before the list changes.

## Don't
- Don't use Filters for a static label. Use a [Chip](?path=/docs/components-chip--docs) instead.
- Don't use Filters for a text search over the items. Use a [SearchInput](?path=/docs/components-searchinput--docs) instead.

## Voice and tone
- Write the `label` of a filter in sentence case.
- _Pending design guidance_ <!-- designer: how long is the name of a filter, and how is a value written on its chip? -->

## Accessibility
- Add an `aria-label` to the control that `selector` returns.
- The arrow keys, Home and End move the focus between the chips and their clear buttons.
- Enter in a field of the popup applies the value, when it changed.
- Escape closes the popup of a filter without applying its value, and returns the focus to its chip.
