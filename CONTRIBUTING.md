# Contributing

Jahia respect some rules before committing. If your are in the company, you must respect these rules.
If your are a generous contributor, you are encouraged to follow those rules, but every help is accepted.

-   [Development Flow](#development-flow)
-   [Coding Rules](#rules)
-   [Visual tests](#visual-tests)
-   [Commit Message Guidelines](#commit)

## <a name="development-flow"></a> Development flow

Each released Jahia product has its own lifecycle. Each release has a maintenance lifecycle too.

In order to simplify, the release process we use respects the [Trunk Based Git Flow](https://trunkbaseddevelopment.com/).

The main branch on each of Jaha's reposirory is named _master_. This is our trunk.

![Diagram trunk base](https://trunkbaseddevelopment.com/trunk1.png)

### Pull request

As team at Jahia is composed of more than two people, as Trunk Based documentation say, you cannot directly push commit to _master_ branch. You have to create a branch, code by respecting [Coding Rules](#rules), [Commit](#commit) and push. At this point, your code will be reviewed by an employee of Jahia.

In case of fixes requested by the reviewer, you should:

-   Make the required updates.
-   Re-run test, lint and make sur your code is OK
-   Rebase your branch and force push to your GitHub repository (this will update your Pull Request):

```
    git rebase master -i
    git push -f
```

Then another review will occur and you pull request will probably be accepted.

### Forks

Even if you don't have write access to the repositories, you can still do a Pull Request to propose your patch. You need to create a fork of the repositories you want to change. Once your fork is created, you will use it to push your changes and create the Pull Request. Pull Request generic usage can be seen at : https://help.github.com/articles/using-pull-requests/

On repository page, click on "Fork" button on the top-right. Jahia Employees can directly fork private repositories, they can't make them public accidentally.

On a pull request from a fork, the `update-screenshots` label does nothing, because the workflow cannot write to a fork. To update the reference screenshots from your fork: enable its Actions, sync its `main` with `Jahia/moonstone`, merge `main` into your branch, then run the Update Visual Regression Screenshots workflow on your branch from the Actions tab. The branch cannot be the `main` of your fork, where the workflow does nothing.

### Release process

A release ships from `main`. On each push to `main`, the changelog bot updates the release pull request from the entries of `.chachalog/`. The merge of that pull request starts the Release workflow, which publishes the new version to npm and creates the GitHub release and its tag.

A patch of an older version ships from its maintenance branch, named `<major>_<minor>_x`, such as `2_22_x`. The Maintenance branches ruleset protects each branch whose name matches `*_*_x`, except `release-*` and `chachalog-tmp-*`. The ruleset refuses a deletion and a force push, and it takes each change through a pull request that merges with a squash. Give no other branch a name that ends in `_x`, because the ruleset protects it too.

1. If the maintenance branch does not exist yet, create it from the commit that npm published for the version. `npm view @jahia/moonstone@<version> gitHead` prints that commit. Do not use the tag of the version, because an older tag can point to another commit. For example, run `gh api -X POST repos/Jahia/moonstone/git/refs -f ref=refs/heads/2_22_x -f sha=<gitHead>`.
2. Compare the workflows of the branch with the workflows of `main`. The release needs the `.github/workflows/release.yml` of `main`. The release pull request gets its checks only when `on-code-change.yml` and `pkg-pr-new.yml` have a `workflow_dispatch` trigger. The first pull request into the branch brings what is missing, and keeps each job that runs a script of the branch.
3. Fix the bug on `main` first. Then cherry-pick the squash commit of the fix and its `.chachalog/` entry into the maintenance branch, through a pull request. When the code of `main` has changed too much, write the fix for the maintenance branch. To update its screenshots by hand, run the Update Visual Regression Screenshots workflow on the branch of that pull request. When the workflow has a `base` input, set it to the maintenance branch.
4. From the Actions tab, run the Chachalog - Prepare Changelog workflow on the maintenance branch. The changelog bot opens the release pull request into that branch.
5. Merge that pull request, then run the Release workflow on the maintenance branch from the Actions tab. The workflow tags the commit that it publishes. When the patch is not the highest version, npm gets the patch under the tag `maintenance-<branch>`. The highest version then stays the latest release on GitHub.
6. Once npm has the patch, open a pull request into `main`. The pull request adds the section of the patch to `CHANGELOG.md`, and removes the `.chachalog/` entries that the patch shipped. When the version of `main` is lower than the patch, it also sets the `version` of `package.json` to the patch. The Release workflow runs on each push to `main`. With that version before npm has the patch, it would publish the code of `main` under that version.

## <a name="rules"></a> Coding Rules

To ensure consistency throughout the source code, keep these rules in mind as you are working:

-   Code should compile
-   Respect rule of the Linter
-   Test should pass
-   Code must be consistent with the rest of the code of the repository (big refactoring must be in a specific commit)
-   Code should be reviewed by someone from Jahia

### CSS rules

Each component may have a single scss file associated to a component, named like the component, which need to be imported as a classnames mapping object into the component : `import styles from './[Component].scss';
`. You should always takes the classnames from this object as the names will be modified at compilation time.

List of classes applied on an element is generated with [clsx](https://www.npmjs.com/package/clsx).

CSS files follow BEM like rules, with some syntactic modification : A class must follow the following convention : `[Block]_[Element].[Modifier]`, (with `_[Element]` and `.[Modifier]` being optional). 
Note that using `.` as separator for [Modifier] actually declares a separate class, but you should not use a `.[Modifier]` rule directly.

- [Block] is always the component name - so all classes inside a component scss file must start with the same [Block] prefix. The `[Block]` class is unconditionnaly set on the root element of the component.
- [Element] is a name describing an internal element of the component. `[Block]_[Element]` class is unconditionnally set on this (these) element(s). 
- [Modifier] is the name variant, that can be conditionnaly applied or not on an element. A `[Modifier]` class is added based on internal conditions on any element, along with the `[Block]` or `[Block]_[Element]` class.

Global classes are available for flexbox layout, and can be found in `globals` folder. 

Colors and spacings should be defined using only the variables defined in `tokens` folder. 

## <a name="visual-tests"></a> Visual tests

The `visual` job of each pull request takes a screenshot of each story and compares it with its reference screenshot in `src/__screenshots__`.

When the job fails, its summary lists the failed stories, and its `visual-test-screenshots` artifact holds the reference, actual and diff images:

-   The render changed by mistake: fix the code.
-   The change is intended: add the `update-screenshots` label to the pull request. A workflow commits the new reference screenshots on the branch, removes the label and runs the visual tests again. Pull that commit before you push again. The reviewer checks the changed images in the Files changed tab.
-   The story fails in some runs and passes in others on the same commit: the story is unstable. Open a Bug issue, and add the story to the `ignore` set of `src/visualStoriesSuite.tsx` with its link.
-   The story fails in the same suite only, `visual.spec.tsx` or `visual-legacy.spec.tsx`, in each run: the two suites share one reference, so the label cannot fix it. Fix the styles.

A new story has no reference screenshot, so its test fails until the `update-screenshots` label adds one.

Never commit a screenshot made on a local machine: the fonts differ from the fonts of the CI, so the test would fail. Locally, `yarn test:visual` fails on many stories for the same reason.

## <a name="commit"></a> Commit Message Guidelines

Jahia rely a lot on Jira for development process.

### Commit Message Format

Each commit message consists of a header and a body. The header has a special format that includes a _TaskID_ and a _subject_:

```
<TaskID>: <subject>
<BLANK LINE>
<body>
```

Only the _header_ is mandatory.

The _TaskID_ is the task from Jira, for example **BACKLOG-10153** or **QA-11717**.

The _subject_ contains a succinct description of the change:

-   use the imperative, present tense: "change" not "changed" nor "changes"
-   don't capitalize the first letter
-   no dot (.) at the end

#### Samples

```
BACKLOG-10153: handle simple click in image picker
```

or with more details:

```
BACKLOG-10153: handle simple click in image picker

Handle simple click meant to add the selectable variant to Card in the design system
```
