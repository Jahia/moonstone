## Example
```jsx
import {SvgWrapper} from '@jahia/moonstone';

const logo = (
    <svg fill="none" viewBox="0 0 24 24">
        <path d="M22 16V4c0-1.1-.9-2-2-2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2zm-11-4l2.03 2.71L16 11l4 5H8l3-4zM2 6v14c0 1.1.9 2 2 2h14v-2H4V6H2z" fill="currentColor"/>
    </svg>
);

<SvgWrapper svg={logo} role="img" aria-label="Company logo"/>
```

## Do
- Use it to render an inline SVG element at the same scale as Moonstone's built-in icon set.
- Use it when a component's icon-like prop accepts a custom SVG element instead of one of the built-in icon components, such as a mark that isn't part of Moonstone's icon set.

## Don't
- Don't use SvgWrapper for an icon that already exists in Moonstone's icon set. Import the generated icon component instead.
- Don't use SvgWrapper to display a photo, a preview, or any other content image. Use a [Thumbnail](?path=/docs/components-thumbnail--docs) instead.

## Appearance

Sizes match the scale used across Moonstone's icon set, so an SvgWrapper renders at the same visual size as an icon component placed next to it.

### `size` for prominence

| Value | Use it for |
|---|---|
| `small` | _Pending design guidance_ <!-- designer: when to size an SvgWrapper down from default --> |
| `default` | _Pending design guidance_ <!-- designer: the default usage context --> |
| `big` | _Pending design guidance_ <!-- designer: when to size an SvgWrapper up from default --> |

## Accessibility
- The rendered `<svg>` has no automatic label. Pass `aria-label` and `role="img"` when it conveys meaning, or `aria-hidden="true"` when it is purely decorative.
