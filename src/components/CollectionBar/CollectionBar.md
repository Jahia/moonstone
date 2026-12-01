## Example
```jsx
import {CollectionBar} from '@jahia/moonstone';

<CollectionBar aria-label="Label" end={<YourEndContent/>}>
    <YourContent/>
</CollectionBar>
```

## Do
- Use it above a set of items, such as a table or thumbnails, to hold the controls that filter or arrange them.
- Use it with any view: it holds no data and no state, and only lays out its blocks.

## Don't
- Don't use it for the main actions of a page. Put them in the main actions of the [Header](?path=/docs/components-header--docs).
- Don't use it for a form whose fields are required or validated. Use a [Fieldset](?path=/docs/components-fieldset--docs) instead.

## Composition
- `children` holds the blocks at the start of the bar, in your order. Every block can go there, a [SearchInput](?path=/docs/components-searchinput--docs) before the [Filters](?path=/docs/components-filters--docs) for instance.
- `end` is optional: it pushes a group of blocks to the end of the bar, and keeps them together when the bar wraps. Use it for the blocks that act on the view, such as a [ColumnChooser](?path=/docs/components-columnchooser--docs).
- Put only the blocks your view needs. The bar wraps when room lacks.
- Put any control of your own in a zone, such as a sort or a view switch: the bar needs no change for it.

## Search width
Pass `searchInputWidth` to give a [SearchInput](?path=/docs/components-searchinput--docs) in the bar the width your page needs. It takes any CSS width, so one value can follow the size of the screen. Without it, the SearchInput takes the width of its content.

```jsx
<CollectionBar aria-label="Label" end={<SearchInput/>} searchInputWidth="clamp(140px, 30vw, 320px)"/>
```

## Accessibility
- Add an `aria-label` that names the set of items the bar filters.
- Each control of the bar is a Tab stop.
