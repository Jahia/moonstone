## Example
```jsx
import {CollectionBar} from '@jahia/moonstone';

<CollectionBar aria-label="Label" start={<YourContent/>} end={<YourContent/>}/>
```

## Do
- Use it above a set of items, such as a table or thumbnails, to hold the controls that change which items are shown, or how.

## Don't
- Don't use it for an action that doesn't change the items shown, such as a Create button. Put it in the [Header](?path=/docs/components-header--docs) instead.

## Composition
- Put the filters in `start`.
- Put the search in `end`, before the choice of columns.
- Give a [SearchInput](?path=/docs/components-searchinput--docs) a width, with its `className` or a wrapper. By default, it takes a full line of its side.

## Accessibility
- Add an `aria-label` that names the bar, such as "User filters".
