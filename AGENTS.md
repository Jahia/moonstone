## Commands (yarn)

- `yarn start` — Storybook dev server on :6006
- `yarn lint` / `yarn lint:fix` — oxlint (js/ts, type-aware) + stylelint (scss)

## Layout

- `src/components/<Name>/` — one folder per component. A component is a multi-file contract, colocated and kept in sync: `<Name>.tsx`, `<Name>.types.ts`, `<Name>.module.scss`, `<Name>.spec.tsx`, `<Name>.stories.tsx`, `<Name>.md` (docs), `index.ts` (+ `variants/` when applicable).
- `src/icons/components/` is **generated** from `src/icons/assets/` by svgr (`yarn build:icons`) — never edit these files by hand.
- `src/tokens/` — design tokens. `src/index.ts` — the public API of the library.

## Working rules

- **Ground every claim in the code.** Read the relevant source before asserting a prop, a
  behaviour, or which component to use. Never guess.
- **Never invent design intent.** Subjective "when to use / how it should look" calls belong to
  the designer. Mark the gap for the human instead of guessing.
- **Respect the public / internal API boundary.** Only what `src/index.ts` exports is public.
  A component tagged `internal` in its stories is internal even if it is still exported.
- **Stay in your declared scope.** Emit out-of-scope changes as a suggestion; do not apply them.
- **Every code bug becomes a GitHub issue.** Verify a bug found during any task in the code, look
  for an issue that already covers it, and open one when none does. Never record bugs in another
  file.
- **"(soon)" is not a bug.** A doc line that ends with "(soon)" states a behaviour that an
  `it.fails` test pins: it is planned, not built yet. Remove "(soon)" when `.fails` is removed.
- **Verify before claiming done.** Run the relevant check and report the real result, including
  failures.
- A behavior or props change must update every affected file of the component contract (code, types, spec, stories, docs) — not just the code.
- Ongoing migration to CSS Modules: never use them as selectors in tests, stories, or docs examples.
- Files synced from the org's `.github` repo (such as `.github/instructions/changelog.instructions.md`)
  are out of scope: do not edit them.

## `data-moonstone`

Product tests select a component by `data-moonstone="<ComponentName>"`, set on the root element of
each exported component. It is public: never rename or remove it.

- The name comes after `{...props}`, so a consumer cannot replace it.
- A component that another Moonstone component uses as its root sets the name before `{...props}`,
  so the outer component shows its own name: `Typography`, `ListItem`, `Table`, `Button`, `Paper`,
  `Dropdown`, `SearchInput`, `ResizableBox` and the two `ButtonToggle` variants.
- Where the props go to an inner element (`Checkbox`, `CheckboxItem`, `Switch`, `RadioItem`,
  `BreadcrumbItem`, the inputs, `CardSelector`), `rootAttributes` carries the `data-*` attributes
  of the root, such as `data-sel-role`.
- The spec of each component checks the name on its root. When the name comes after `{...props}`,
  the check passes `data-moonstone="Foo"`.
- Not named: inner parts, such as the overlay of `Menu` or the bubble of `Tooltip`, the layouts and
  `GlobalStyle`. A `Dropdown` list shows `Menu` with `data`, `TreeViewMenu` with `treeData`.

## Skills

Skills live in `.agents/skills/<name>/`: `SKILL.md` holds the workflow, `references/` holds the
rules. `.claude/skills/<name>` is a symlink to that folder. Each rule is written once.

Naming: `moon-<artifact>`, one skill per artifact, covering both writing and reviewing it.

- `moon-doc` — a component's `.md`, the props' JSDoc, and its Storybook wiring.
