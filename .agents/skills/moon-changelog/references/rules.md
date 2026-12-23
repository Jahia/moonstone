# The rules of a changelog entry

An entry of Moonstone follows the Changelog Notes style guide, which
`.github/instructions/changelog.instructions.md` copies, and the rules below. When the style guide
and a rule below differ, the rule below wins. The reader of Moonstone is a developer who uses the
library, and not a user of a product.

## The file

- An entry is a file of `.chachalog/`. The front matter gives the bump of `"@jahia/moonstone"`. The
  body gives the heading of a section, then the text of the entry:

  ```markdown
  ---
  # Allowed version bumps: patch, minor, major
  "@jahia/moonstone": patch
  ---

  ## Fixed

  Fixed `Drawer` so that it no longer slides in when it is rendered open. It now slides only when `isOpen` changes. To animate an opening, keep the `Drawer` rendered and toggle `isOpen`. (#1696)
  ```

- A new file has a random name of 8 characters, such as `MwiJ4fZ5.md`. An existing file keeps its
  name.
- chachalog makes one item of the text under each heading of a file. A pull request whose changes go
  to two sections writes one heading for each section in its file. The headings follow the order of
  the list of *Sections*. A pull request with two changes in one section writes one file for each change.

## When an entry is needed

- A change needs an entry when a user of the library can see it:
  - through what `src/index.ts` exports: a behavior, the DOM, a style, a type or the console output;
  - in the documentation that the release publishes on the Storybook site. A Docs page shows the
    `.md`, the JSDoc of the public props, the doc fields of the stories meta and the `Default`
    story.
- A change of the documentation needs an entry when it adds or corrects information. Examples are a
  new page, a new section, a newly described prop, or a statement that was wrong. A change of
  wording or layout needs no entry.
- A change of a spec, of a story other than `Default`, of the build or of the CI needs no entry.

## What an entry describes

- An entry describes a change compared with the last version published on npm:
  - on `main`, the version that `npm view @jahia/moonstone version` gives;
  - on a maintenance branch `<major>_<minor>_x`, the highest `<major>.<minor>.*` version that
    `npm view @jahia/moonstone versions` lists.
- `npm view @jahia/moonstone@<version> gitHead` gives the commit of that version. The Git tag can
  point at another commit.
- A pull request that fixes a bug that no published version has adds no entry. It corrects or
  removes the entry of the pull request that caused the bug. The author checks the bug in the code
  of the published version, and not in the text of an issue.
- An entry on a changed behavior states the behavior before and after the change. The author checks
  the entry in the code, not in the title of the pull request.
- One change has one entry. A later pull request on the same behavior, before the release, edits the
  existing entry.
- An entry ends with one reference, `(#N)`, after its last sentence:
  - the issue that the pull request closes, when the title of the issue names this change;
  - otherwise, the pull request.
- When several pull requests build one entry, the entry keeps the reference of the first one. The
  author checks that the number points at this change.

## Names

- What `src/index.ts` exports is public, and its names are the language of the library. These names
  cover a component, a prop, a handler, a hook, a CSS variable, a role, an attribute, a class and
  `data-moonstone`. The entry writes such a name exactly, in backticks.
- A component that `src/index.ts` does not export, or that its stories tag `internal` at the commit
  of the published version, stays out of the entry. The entry names the public component that shows
  the change.
- A component that gets the tag `internal` after the published version keeps its entries. An entry
  in "Changed" says that the component is now internal.
- The first sentence names each component that shows the change, or says "the components" when all
  of them show it. In a "Fixed" or a "Changed" entry, the name comes right after the verb, or after
  "the <part> of". Examples are "Fixed `Tooltip`, whose bubble…" and "Changed the scale of
  `Typography`".
- The first sentence has 120 characters or fewer, counted in the rendered text.

## Sections

- Each entry starts with one of these headings, written exactly so, and in this order in a file:
  - `## Changes that may break your tests or styles`: a change in the list of the section of that
    name below;
  - `## Added`: a new export, prop, value of a prop, key, attribute, CSS variable or default name,
    or a type that accepts more values;
  - `## Changed`: another change of a behavior or of a look, an improvement, a deprecation, or a
    component that is now internal;
  - `## Fixed`: a behavior of the last published version that contradicts its documentation, its
    types or the ARIA pattern of its role, a security fix included;
  - `## Documentation`: a change of the published documentation, as *When an entry is needed*
    states.
- A missing capability goes to "Added" or "Changed", and not to "Fixed".
- chachalog merges two sections only when their titles are identical. An entry with no heading goes
  to "New Features" or "Bug Fixes", after the other sections.
- chachalog shows the sections in the order of their first appearance. It reads the files in the
  order of the file system, without a sort, so no name of a file sets the order.
- The bump sets the version number only, and not the section:
  - `patch` for an entry in "Fixed" or "Documentation";
  - `minor` for an entry in "Added", "Changed" or "Changes that may break your tests or styles".
    The team publishes no `major` version.

## Changes that may break your tests or styles

- This section takes each change that alters or removes one of these items of a public component:
  - the DOM structure, a new element around existing content included;
  - a role, an ARIA attribute, an id, a class or `data-moonstone`;
  - a role or an accessible name that a query found, also when an added attribute changes or hides
    it, such as `aria-hidden` or `alt=""`;
  - a default text that the component shows;
  - the value of a CSS variable, or a variant of `Typography`;
  - the focus order, a key, or the event that starts an action, such as `keydown` instead of
    `keyup`;
  - when a handler of the application runs, or what its `preventDefault()` cancels. A listener on
    an ancestor that no longer receives an event, because of `stopPropagation()`, counts;
  - the type of a prop, so that code that compiled before fails;
  - an export, a prop or a value of a prop that is removed;
  - the console output, such as a new warning.
- A new Tab stop changes the focus order, and a new warning changes the console output, so both
  take this section. The focus that a component moves when it opens does not change the focus
  order.
- An attribute, a role, a name or a key that the change only adds, where the element had none, goes
  to "Added", "Changed" or "Fixed". So does a new element inside an element that stays, such as a
  visually hidden `<span>`.
- The entry gives what the style guide asks for a breaking change. It also states the behavior
  before and after, and the change to make in a test, a stylesheet or the code. Example: "If your
  tests use `getByRole('checkbox')` for a `Switch`, use `getByRole('switch')`." When no change keeps
  the old result, the entry says so.

## Fixed entries

- A "Fixed" entry names the symptom that the user saw, and when it happened. It states the new
  behavior only when the new behavior is not the plain absence of the symptom.
- When an application must change its code to keep its result, the entry says what to change.
- A change in the list of the section "Changes that may break your tests or styles" goes to that
  section instead.

## Form

- A sentence has one idea and 25 words or fewer, in the active voice.
- A list of four phrases or more becomes a sub-list, and a shorter list stays in the text. A list of
  names stays in the sentence.
- An entry that has a sub-list ends with a sentence after it, then the reference.

## Release

- A release that has an entry in the section "Changes that may break your tests or styles" has an
  introduction in `.chachalog/intro.md`. The introduction names the theme of the release, and tells
  the reader to read that section before the upgrade. When the release adds attributes or names to
  the DOM, the introduction says that DOM snapshots change. It has no heading. The person who
  prepares the release writes it.
- chachalog puts the introduction before the sections, and deletes the file at the release.
- A correction goes into the entry file, never into the release pull request. chachalog builds the
  release pull request again from the files, and an edit by hand is lost.
