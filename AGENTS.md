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

## Skills

Skills live in `.agents/skills/<name>/`: `SKILL.md` holds the workflow, `references/` holds the
rules of that skill. The rules that several skills share are in `.agents/references/`. `.claude/skills/<name>` is a symlink to that folder. Each rule is written once.

Naming: `moon-<artifact>`, one skill per artifact, covering both writing and reviewing it.

- `moon-doc` — a component's `.md`, the props' JSDoc, and the doc fields of its stories meta.
- `moon-story` — a component's stories.

## References

`.agents/references/` holds the rules that several skills apply, one file for each subject. A
skill names a file by its path from the root of the repository.

- `stories.md` — the stories file of a component: its skeleton, its tags, its stories and their
  code.

A rule leaves no choice to its reader: it gives a closed list, or a criterion that the reader
checks in the code. When a rule needs more and more exceptions, write it from the other side: list
the cases that make the action happen. A rule states how things are done now, and names no ticket and no role, such as a
reviewer: the actions go in the skill.
