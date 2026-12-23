---
name: moon-changelog
description: Write or review the changelog entries of Moonstone (the files of `.chachalog/`), and the introduction of a release. Use when a pull request needs an entry, when asked to write, fix or review the entries, or before the merge of the release pull request.
argument-hint: "[review | release] [<file> | <pull request number>…]"
---

# moon-changelog

Arguments: $ARGUMENTS — an optional `review` or `release` keyword, then entry files or pull
request numbers. With none, the skill works on the change of the current branch.

## Before anything

Read `references/rules.md` and `.github/instructions/changelog.instructions.md` whole. The first
file adds rules to the second, and wins where the two differ. This file only holds the workflow.

Find the last published version and its commit, as *What an entry describes* states. Every check
below compares the code with that commit.

## Write (default)

1. List the changes of the branch: `git diff origin/main...HEAD`, and the files that are not
   committed yet. Decide for each change whether it needs an entry, with *When an entry is
   needed*. When no change needs one, write no file. When the CI check then asks for an entry, add
   the label `🗒️ no-changelog` to the pull request.
2. For each change that needs an entry, read the code at the commit of the published version
   (`git show <commit>:<path>`) and on the branch. Write down the behavior before and after.
3. When the published version does not have the bug that the change fixes, find the pull request
   that caused the bug with `git log <commit>..HEAD -- <path>`. Correct or remove the entry of that
   pull request, and write no new entry.
4. Search `.chachalog/` for an entry on the same behavior, by the name of the component. Edit that
   entry when it exists. Otherwise create a file with a random name:
   `node -e "console.log(require('crypto').randomBytes(6).toString('base64url'))"`.
5. Write the entry: the section, the bump, the text and the reference, as `references/rules.md`
   states.
6. Verify each name in backticks in the code: an export of `src/index.ts`, a prop of
   `<Component>.types.ts`, a role or an attribute in `<Component>.tsx`. Then read the entry again
   against every rule.

## Review

Check the named entries, or all files of `.chachalog/`, against the rules and the code. Read the
code at the commit of the published version and on `main`. Check in that code that the bug of each
"Fixed" entry is in the published version, whatever an issue states. A fix of a bug that no
published version has corrects the entry of the pull request that caused the bug: check that entry.

Report each divergence with its file, the rule, and a corrected text. Report two entries on one
change as one divergence. Change nothing.
For fresh eyes, run the review in a new session, not the one that wrote the entries.

## Release

Run this before the merge of the release pull request.

1. Run *Review* on all files of `.chachalog/`, and correct the files through a pull request into
   the branch of the release. Never edit the release pull request.
2. When an entry is in the section "Changes that may break your tests or styles", write
   `.chachalog/intro.md`, as *Release* in `references/rules.md` states. Show it to the human who
   prepares the release, and wait for the approval.
3. After the merge of the corrections, read the release pull request that chachalog builds again.
   Check that the introduction comes first, and that each section title appears once.

## Report

The files written, edited and removed, with their sections and bumps. The changes that need no
entry, with the reason. The entries corrected or removed because their bug is in no published
version. The divergences of a review. The code bugs found, each with the issue opened or the issue
that already covers it.
