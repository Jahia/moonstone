## Example
```jsx
import {CollectionBar} from '@jahia/moonstone';

<CollectionBar aria-label="Label">
    <YourContent/>
</CollectionBar>
```

## Do
- Use it above a set of items, such as a table or thumbnails, to hold the controls that filter or arrange them.
- Use it to give these controls the same layout in every product: it holds no data and no state, and only lays out its blocks.

## Don't
- Don't use it for the main actions of a page. Put them in the main actions of the [Header](?path=/docs/components-header--docs).
- Don't use it for a form whose fields are required or validated. Use a [Fieldset](?path=/docs/components-fieldset--docs) instead.

## Composition
- `children` holds the blocks at the start of the bar, in your order, such as the [Filters](?path=/docs/components-filters--docs).
- `end` pushes a group of blocks to the end of the bar, and keeps them together when the bar wraps. Put there the blocks that act on the view, such as a [SearchInput](?path=/docs/components-searchinput--docs) or a [ColumnChooser](?path=/docs/components-columnchooser--docs).
- Give a SearchInput the width your page needs with a class of yours in its `className`, which reaches its outer box, or with a wrapper of that width. A SearchInput takes the full width of its row by default.
- Put only the blocks your view needs, and any control of your own in a zone, such as a sort or a view switch.
- Put a block in a layout of your own when the bar does not fit your page: every block also works without it.

## Accessibility
- `aria-label` is required: name the set of items the bar filters, such as `History filters`.
