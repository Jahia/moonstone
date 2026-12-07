---
name: moon-story
description: Write or review the stories of a Moonstone component (its `<Component>.stories.tsx`). Use when asked to write, add, fix or review the stories of a component, or when another skill reports a story change.
argument-hint: "[review] <Component> [<Component>…]"
---

# moon-story

Arguments: $ARGUMENTS — an optional `review` keyword, then one or more component names.

## Before anything

Read `.agents/references/stories.md` whole. It holds every rule; this file only holds the
workflow.

Read `<Component>.types.ts`, `<Component>.tsx`, `<Component>.stories.tsx`, `<Component>.md`, and
the reference screenshots of the component. They are in the folder of
`src/__screenshots__/visual.spec.tsx/` that mirrors the folder of the stories file under `src/`,
such as `components/SecondaryNav/SecondaryNavHeader/` for
`src/components/SecondaryNav/SecondaryNavHeader/`.

## Write (default)

1. Read the tags of the meta. A human decides the status tags and the behaviour tags: never add,
   remove or change one. When the component seems to have a behaviour that its meta lacks, or a
   behaviour tag that does not fit, write the stories of the tags that the meta has, and report
   the behaviour as a question. Report a status tag that breaks a rule.
2. Compare the reference screenshots of the stories, in the file as you received it, before any
   change. When two of them have the same bytes and neither story is `Controlled`, remove the
   second story of the file if the two stories have the same `args` and the same `render`.
   Otherwise, remove neither story, and report them.
3. Write the required stories that *The stories of a component* gives to the component, in its
   order. Report each optional part, other than an icon prop, that no story of the file gives a
   value to.
4. Remove each story that shows only what a required story shows. Correct the code of each
   example story so that it obeys the rules, and keep its usage. Write a new example story only
   for a usage that the human names. When the human names a usage that needs a state, the example
   story keeps it, and its name starts with `Controlled`, such as `ControlledMultiple`.
5. Add the `as const` constants that *The Overview and Reversed stories* and *The Sizes story*
   require. When `Default` needs a data set that `src/data/` lacks, add `<component>Data` with the
   data of the Example, and export it from `src/data/index.ts`. Change nothing else outside the
   stories file.
6. Change only what a rule names. Keep every other field of the meta and of the stories, and the
   value of each prop that no rule names, such as an existing `aria-label`.
7. Verify: run `yarn lint` and `yarn exec tsc --noEmit -p tsconfig.json`, and report their real
   result. In a checkout with no `src/icons/components/`, run `yarn build:icons` first. Never
   change or delete a reference screenshot.

## Review

Check the stories file of the component against `.agents/references/stories.md`. Report each
divergence with its file and line. Report a doubt on a behaviour tag as a question. Change nothing.
For fresh eyes, run the review in a new session, not the one that wrote the stories.

## Report

For each component: the stories added, changed and removed, the tags of the meta, the `as const`
constants added, the questions on the behaviour tags, the stories with `!test-visual`, the
reference screenshots that the change leaves missing or without a story, for a human to
regenerate, and the result of each check.
