# Component stories

The rules of a `<Component>.stories.tsx` file: its skeleton, its tags, its stories and their code.
The fields of the meta that the Docs page reads follow
`.agents/skills/moon-doc/references/structure.md`.

## The skeleton of a stories file

A stories file uses the CSF 3 format, and never mixes it with another format.

```tsx
import markdownNotes from './Button.md?raw';
import { Button } from './index';

import type { Meta, StoryObj } from '@storybook/react-vite';

import '~/__storybook__/storybook.scss';

const meta = {
    title: 'Components/Button',
    component: Button,
    tags: ['interactive', 'test-dark-theme'],
    parameters: {
        componentSubtitle: 'The control that triggers an action when clicked.',
        docs: { description: { component: markdownNotes } },
    },
} satisfies Meta<typeof Button>;
export default meta;

type Story = StoryObj<typeof meta>;

export const Default = {
    args: { label: 'Save' },
} satisfies Story;
```

- The meta ends with `satisfies Meta<typeof <Component>>`, and each story with `satisfies Story`,
  where `type Story = StoryObj<typeof meta>`. The type check then refuses an arg that the
  component refuses, and a missing required arg.
- The title is `Components/<Component>`, or `Layouts/<Layout>` for a layout of `src/layouts/`. It
  has one level under its group, also for a sub-component: `Components/TabItem`, never
  `Components/Tab/TabItem`.
- The file imports `~/__storybook__/storybook.scss` when a story uses one of its classes.

## Tags

A tag is in lowercase: one word, or words joined by hyphens. A component can have several tags.
Each family below states the form of the name of its tags.

### Status

A status tag is an adjective. `.storybook/manager.ts` shows it as a badge in the sidebar. A
component has at most one of `new`, `beta` and `updated`.

| Tag | Where | When |
|---|---|---|
| `internal` | meta | The component is not for the code of an application: Moonstone uses it to build other components. It always comes with `!manifest`, which keeps the component out of the manifest of the agents. `!manifest` never comes without `internal`. |
| `new` | meta | The component has never been in a released version, or it left `beta`. A component can get `new` without `beta` before it. It loses the tag in the next minor version. |
| `beta` | meta | The component is in development: a released version can hold it, and its API can still change. When it leaves `beta`, `new` replaces `beta`. |
| `updated` | meta | The component has changed since the last minor version. It loses the tag in the next minor version. |

### Behaviours

A behaviour tag states what the component does when the user acts, and *The stories of a
component* gives it its stories. Its name is a word that a design system or WAI-ARIA uses for the
same group of components.

| Tag | Where | The component |
|---|---|---|
| `interactive` | meta | reacts to the pointer or the keyboard: a user can hover it, press it or focus it. |
| `expandable` | meta | shows or hides one of its parts when the user acts, in the flow of the page: the part pushes the content that follows it. |
| `overlay` | meta | shows itself above the content of the page, such as a modal or a tooltip. A component that opens a popup is `combobox`, never `overlay`. |
| `combobox` | meta | opens a popup whose content it renders itself: a list, a tree or a calendar. A component whose popup comes from another `combobox` component, which it renders or receives in a prop, is not `combobox`. |

### Tests

A test tag is `test-` followed by the name of the test.

| Tag | Where | When |
|---|---|---|
| `test-dark-theme` | meta | The component, or the parent that its `Default` story renders it in, has an `isReversed` prop. The tests of the dark theme render only the stories of a meta with this tag. |
| `!test-visual` | story | Only on `Controlled`: see *Two stories with the same screenshot*. The story leaves the visual tests. `.storybook/preview.jsx` gives the `test-visual` tag to every story, so a story never writes `test-visual`. Never add `!test-visual` to a story because its test fails. |

## The stories of a component

A component has the required stories of this list whose condition it meets, in this order. Its
example stories come after them.

| Story | When | What it shows |
|---|---|---|
| `Default` | always | The component rendered from its `args`, which are the props of the Example of `<Component>.md`, except a data set: `Default` takes the data set of `src/data/` named after the component, such as `dropdownData`. When the component has both modes, `Default` uses the uncontrolled mode: it passes no prop of the controlled mode. It has a `render` function only to add what the component needs around it: the trigger of an `overlay`, or the parent of a sub-component. The Docs page shows it first, and its Controls act on it. |
| `Overview` | the component has a `variant` prop, a `color` prop, an optional part or the `interactive` tag | The component with each optional part, in each variant, color and state: see *The Overview and Reversed stories*. |
| `Sizes` | the component has a `size` prop | Every value of `size`: see *The Sizes story*. |
| `Reversed` | the component has an `isReversed` prop | The `Overview` stories with `isReversed: true`, or `Default` with `isReversed: true` when the component has no `Overview` story. |
| `Expanded` or `Collapsed` | `expandable` | The state of the expandable part that `Default` does not show. |
| `Open` | `combobox`, and no other story opens the popup | The popup open: see *Overlays and popups*. |
| `Controlled` | the component has both modes | The `args` of `Default`, with the value held in a state. The initial value of the state is the value that `Default` shows. |

A component has both modes when it has a prop for a value and a prop for the initial value of
that value, whose name starts with `default` or `isDefault`: `value` and `defaultValue`,
`isPressed` and `defaultPressed`, `isExpanded` and `isDefaultExpanded`. The first prop of each
pair is a prop of the controlled mode, which only `Controlled` passes. A component with both
modes has no `Uncontrolled` story: `Default` shows the uncontrolled mode.

### Example stories

Every other story of the file is an example story. An example story shows one usage of the
component that no required story shows, and its name says which usage, such as `OnlyIcon`.

- Once its code obeys the rules, an example story does at least one of these things:
  - it has a `render` of its own that composes the component, such as several components
    stacked. Repeating the component for the values of `variant`, `color` or `size` does not
    count;
  - it passes a data set other than the data set of `Default`;
  - it passes a prop that no required story passes and that changes the elements that the
    component renders or what it does, such as `values` or `imageSize`;
  - it leaves out a prop that `Default` passes, such as `label` for `OnlyIcon`.

  Any other story shows only what a required story shows.
- An example story does not repeat the component to show the values of `variant`, `color` or
  `size`: an `Overview` story or `Sizes` shows them.
- When an example story renders the component several times with different data sets, it becomes
  one example story for each data set. The first one keeps the name of the story. Each other one
  is named after the story, followed by the last word of the name of its data set: `FlatDataImages`
  for `dropdownDataImages`.

## The Overview and Reversed stories

An optional part is an optional prop, other than a flag (`is…`, `has…`) or a callback (`on…`),
whose element the component renders only when the prop is set, such as `icon`, `iconEnd` or
`title`.

- When the component has a `variant` prop, it has one `Overview` story for each value of
  `variant`, named `Overview` followed by the value: `OverviewDefault`, `OverviewGhost`,
  `OverviewOutlined`. Otherwise, it has one `Overview` story.
- An `Overview` story has one `storyGrid` section for each value of `color`, or one section when
  the component has no `color` prop.
- In each section, an `interactive` component has one item for each state of *The states*, in
  its order. Any other component has one item, at rest.
- Each item passes the `args` of `Default` and each optional part. An icon prop gets `<Love/>`.
  Another optional part gets the value that a story of the file gives it.
- The values of `variant` and `color` come from the `as const` constants of
  `<Component>.types.ts`, such as `buttonVariants`, and the type of each prop derives from its
  constant. When a constant is missing, add it to `<Component>.types.ts` and derive the type of
  the prop from it.
- When the component has an `isReversed` prop, each `Overview` story has a `Reversed` story with
  the same items and `isReversed: true`. It is named `Reversed` followed by the same value, such as `ReversedGhost`, or `Reversed` when the
  component has one `Overview` story.

```tsx
export const OverviewGhost = {
    args: { label: 'Save', icon: <Love/>, iconEnd: <Love/>, variant: 'ghost' },
    render: args => (
        <>
            {buttonColors.map(color => (
                <section className="storyGrid" key={color}>
                    <Button {...args} color={color} data-state="default" label="Default"/>
                    <Button {...args} color={color} data-state="hover" label="Hover"/>
                    <Button {...args} color={color} data-state="active" label="Active"/>
                    <Button {...args} color={color} data-state="focus-visible" label="Focus"/>
                    <Button
                        {...args}
                        isDisabled
                        color={color}
                        data-state="disabled"
                        label="Disabled"
                    />
                </section>
            ))}
        </>
    ),
    parameters: {
        pseudo: {
            hover: '[data-state="hover"]',
            active: '[data-state="active"]',
            focusVisible: '[data-state="focus-visible"]',
        },
    },
} satisfies Story;
```

## The Sizes story

- The values come from the `as const` constant of `<Component>.types.ts`, such as `buttonSizes`,
  as for the values of `variant` and `color`.
- The story maps the constant in a `storyGrid` section. Each item passes the `args` of `Default`
  and each optional part, as an item of an `Overview` story does. When the component has a
  `label` prop that is not `@deprecated`, the label of each item is its value.

```tsx
export const Sizes = {
    args: { label: 'Save', icon: <Love/>, iconEnd: <Love/> },
    render: args => (
        <section className="storyGrid">
            {buttonSizes.map(size => <Button key={size} {...args} label={size} size={size}/>)}
        </section>
    ),
} satisfies Story;
```

## The states

An item for each state, in this order:

| State | Label of the item | `data-state` of the item | How the story shows it |
|---|---|---|---|
| default | `Default` | `default` | nothing to add |
| hover | `Hover` | `hover` | `parameters.pseudo.hover` |
| active | `Active` | `active` | `parameters.pseudo.active` |
| focus | `Focus` | `focus-visible` | `parameters.pseudo.focusVisible` |
| disabled | `Disabled` | `disabled` | `isDisabled`, only when the component has this prop |

- The label of an item is its `label` prop. An item of a component with no `label` prop, or with
  a `@deprecated` one, has no label.
- The state at rest is named `default`, in the label of its item and in its `data-state`.
- `parameters.pseudo` selects the items of each forced state by their `data-state`, and forces
  the state in Storybook and in the screenshot. A `play` function cannot show the hover and active states.

## Overlays and popups

A story opens an overlay or a popup in its `play` function, never with a prop. The Docs page does
not run the `play` functions, so it shows the story closed, and the reader opens it. Storybook and
the tests run them, so the screenshot shows the overlay or the popup open.

- `overlay`: every story opens the overlay, and one overlay at most is open in a story. Each item
  of its `Overview`, `Reversed` and `Sizes` stories becomes a story of its own instead, named after
  the props and the values, such as `SizeSmall`.
- `combobox`:
  - `Default`, the `Overview`, `Sizes` and `Reversed` stories, and `Controlled` show the control
    closed. `Open` opens the popup.
  - An example story opens the popup when the popup uses one of the props where its `args`
    differ from `Default`, such as `data`. When the popup uses none of these props, such as
    `icon`, the story shows the control closed.

## The play function

A `play` function only opens the overlay or the popup of its story:

1. It finds the trigger in `within(canvasElement)`: by its role and its whole accessible name,
   written as a string, or by its text when the trigger has no role.
2. It clicks the trigger with `userEvent`, or hovers it when the overlay opens on hover.
3. It waits for the outermost element of the overlay or the popup, by its role, with `screen`,
   because the overlay renders outside the canvas.

`within`, `userEvent` and `screen` come from `storybook/test`. The visual tests give a `play`
function only its `canvasElement`.

```tsx
play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole('button', { name: 'Open modal' }));
    await screen.findByRole('dialog');
},
```

A `play` function makes no assertion. A test goes in `<Component>.spec.tsx` or
`<Component>.browser.spec.tsx`.

## The code of a story

The code of a story is an example of implementation: the manifest gives it to the agents.

- The story renders the component as the code of an application does. No component made for the
  stories wraps it. Only the classes of `src/__storybook__/storybook.scss` lay out several items.
- A story writes its own `args`, `render` and `play`. It reuses nothing from another story, such
  as `Default.args` or a shared `play` function.
- A `render` function passes its `args` to the component.
- A story never passes a prop marked `@deprecated`.
- A prop that takes an array of data objects, such as `data`, `treeData` or `options`, gets a data
  set of `src/data/`, never data written in the story.
- An icon prop gets an element, such as `icon: <Love/>`, never the name of an icon.
- A story never adds `iconArgType` to its `argTypes`: `.storybook/preview.jsx` gives each icon
  prop its control.
- A story passes a callback prop only when the Example of `<Component>.md` or its usage passes it.
  A callback that the story passes and does not use gets `fn()` from `storybook/test` in the
  `args`, never `action()`.
- The story passes what the *Accessibility* section of `<Component>.md` asks the developer to
  pass, such as an `aria-label`.
- An arg that the type requires, or that the *Accessibility* section asks for, and that the story
  lacks, takes its value in `Default`.
- An `id` that a story adds to make each `id` unique is the `id` of `Default`, followed by `-` and
  the `data-state` of the item, or by `-` and its position from 1: `content-hover`, `content-1`.
- A story never passes a prop with its default value, such as `isDisabled: false`.
- A story holds no state, except `Controlled` and an example story whose name starts with
  `Controlled`, such as `ControlledMultiple`.
- The story gives the same screenshot on every run: no network request, no random value, no
  current date or time, no animation. A fixed date is allowed.
- The story holds no code for a test: no `data-testid`, no delay, no mock of a Moonstone
  component.

## Two stories with the same screenshot

Two reference screenshots never have the same bytes:

- Two stories never have the same `args` and the same `render`.
- Two stories that differ in their `args` never render the same.
- `Controlled` renders the same as `Default` at rest, so it has the `!test-visual` tag.

```tsx
export const Controlled = {
    tags: ['!test-visual'],
    args: { 'aria-label': 'Select row' },
    render: (args) => {
        const [checked, setChecked] = useState(false);
        return <Checkbox {...args} checked={checked} onChange={(event, value, isChecked) => setChecked(isChecked)}/>;
    },
} satisfies Story;
```
