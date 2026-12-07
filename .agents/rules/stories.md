# Component stories

A story has three uses:

- **The documentation**: the Docs page of the component, and an example of implementation for a
  developer or an agent. The manifest of `@storybook/addon-mcp` holds the code of each story.
- **A visual test**, with one screenshot for each story (`src/visualStoriesSuite.tsx`).
- **The development of the component**: a place where the maintainers of Moonstone develop and
  test it.

A story that serves one of these uses stays, also when only the maintainers use it. A story that
serves none is removed.

## The stories of a component

- **The first story of the file is the preview of the Docs page.** Make it representative of the
  component, and driven by its args.
- **A family**, a parent and its sub-components as *Families* in
  `.agents/skills/moon-doc/references/structure.md` defines it: every component of the family has
  its own stories file, so each page has its own interactive Controls. Titles are flat,
  `Components/TabItem` and never `Components/Tab/TabItem`. The parent's meta declares
  `subcomponents: { TabItem }`, which the manifest uses to tie the family together. A group of
  standalone components declares no `subcomponents`.
- **One story for each feature or usage** of the component. A story shows one thing, and its name
  says which.
- **One story for each `variant`, `color` and `size` prop**, which shows all its values side by
  side: see *The props stories*.
- **One `States` story for an interactive component**, which shows its default, hover, active,
  focus and disabled states side by side. The state at rest is named `default`: in its label,
  and in its `id` or `value`.
  <!-- PENDING Jahia/moonstone#1732: how a story declares a hover, active or focus state. -->
- **An overlay is shown open.** A menu, a modal, a tooltip or a calendar is shown open, not only
  its trigger. Open it with a prop when the component has one. Otherwise, open it with a `play`
  function. The story keeps the interaction of the component: it still opens and closes as the
  component does.
- **Two stories never have the same screenshot.** Merge them, or remove one. When both stay as
  examples of implementation, such as `Controlled` and `Uncontrolled`, one of them leaves the
  visual tests: see *The visual tests*.

## The code of a story

The code of a story is a correct example of the use of the component:

- Type the meta and every story (`Meta<typeof Component>`, `StoryObj`), so the type check refuses
  an arg that the component refuses.
- Give an icon as an element, `icon: <Love/>`, never by its name, and never add `iconArgType` to
  the `argTypes` of a story: the Controls already give every icon prop its select.
- No workaround for a test: no `data-testid`, no delay, no mock of a component. A fixed value that
  makes the render the same on every run, such as a fixed date, is not a workaround.
- A short `play` function. It only brings the story to what the story shows: the action that
  opens the overlay, found by its role or by its text when it has no role, then the wait for the
  overlay. No assertion: a test goes in `<Component>.spec.tsx` or `<Component>.browser.spec.tsx`.

```tsx
play: async ({ canvasElement }) => {
    await userEvent.click(within(canvasElement).getByRole('listbox', { name: 'Select something' }));
    await within(document.body).findByRole('list');
},
```

- Every story stays in the manifest: never add `!manifest` to a story. The meta of an internal
  component is the one exception: see *Internal components* in
  `.agents/skills/moon-doc/references/structure.md`.

## The props stories

- The story of a `variant`, `color` or `size` prop is named `Variants`, `Colors` or `Sizes`. Render
  it with `PropValues` (`src/__storybook__/PropValues.tsx`), and take the values from the
  `as const` array of `<Component>.types.ts`, such as `buttonSizes`:

```tsx
export const Sizes: Story = {
    args: { label: 'Button' },
    render: args => <PropValues args={args} component={Button} prop="size" values={buttonSizes}/>,
};
```

- Two props share one story only when their values change the render together, such as the
  `variant` and the `color` of `Button`. The story is named after both, `VariantsAndColors`, and
  `PropValues` renders a table with `rowProp` and `rowValues`. The ban of a combined matrix in
  *The Appearance pattern* of `.agents/skills/moon-doc/references/structure.md` covers the tables
  of `<Component>.md` only.
- A component too big for one screenshot, such as a `Modal` that covers the page, has one story
  for each value, named after the prop and the value: `SizeSmall`, `SizeLarge`.

## The visual tests

- **Every story has one screenshot, and is static and deterministic**: no network request, no
  random image or value, no current date, no animation. The same code gives the same screenshot
  on every run.
- **A story leaves the visual tests with the `!visual` tag**, in two cases only: its
  screenshot repeats the screenshot of another story, or its content is dynamic and serves the
  documentation only. Never add `!visual` to a story because its test fails.

```tsx
export const Uncontrolled: Story = {
    tags: ['!visual'],
};
```

## Storybook 11 and CSF 4

Stories stay in the CSF 3 format (`Meta`, `StoryObj`) until Jahia/moonstone#1714 ends. Never write
a story in CSF 4 before, and never mix the two formats.

This rule states what a story shows, its `args`, its `tags` and its `play` function. It does not
depend on the format: the move to CSF 4 changes how a story is declared, and keeps the list of
stories, their names and their screenshots.
