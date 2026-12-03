# Reusable workflows and actions

Everything this repository offers comes in one of two shapes, and the shape decides how you call it.

A **reusable workflow** is a whole pipeline stage - run the QA checks, cut the release, deploy. You
call it at *job* level with `uses:`, it brings its own runners, jobs and matrix, and it takes
`secrets:` from you:

```yaml
jobs:
  php-qa:
    uses: uniquesca/ci/.github/workflows/php-qa-checks.yml@v11
    secrets:
      COMPOSER_ACCESS_TOKEN: ${{ secrets.COMPOSER_ACCESS_TOKEN }}
```

An **action** is one step. You call it at *step* level inside a job you already own, it runs on your
runner alongside your other steps, and it takes tokens as ordinary inputs:

```yaml
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - uses: uniquesca/ci/install-packages@v11
        with:
          composer_access_token: ${{ secrets.COMPOSER_ACCESS_TOKEN }}
```

Two consequences worth knowing before you pick:

* **A `permissions:` block belongs on the calling job either way**, and a reusable workflow can only
  narrow the token it is given, never widen it.
* **A workflow cannot be dropped into a job you already have.** If your job needs one more step, you
  want an action; if you want the whole stage to be somebody else's problem, you want a workflow.

Reach for the workflows first - they are the supported path, and each one is built out of the actions
below. Reach for an action when your pipeline does something the workflows do not cover.

## Reusable workflows

### AI assisted development

How the three fit together, and the setup they share: [AI assisted development](ai.md).

| Workflow | What it does |
|---|---|
| [`ai-plan.yml`](ai/ai-plan.md) | Turns an issue into an implementation plan, on `/ai-plan` |
| [`ai-implement.yml`](ai/ai-implement.md) | Implements the plan on a branch, opens a pull request, and runs another round for every review or red check |
| [`ai-assist.yml`](ai/ai-assist.md) | Does a job asked for on a pull request a person opened and pushes it to the branch, on `/ai-do` |
| [`ai-review.yml`](ai/ai-review.md) | Reviews a pull request as a real Github review, on `/ai-review` or on what an implementing round pushed |
| [`ai-harness-hint.yml`](ai/ai-harness-hint.md) | Comments on a merged hand-written pull request that went back and forth in a way the harness would have handled itself |
| [`ai-retro.yml`](ai/ai-retro.md) | Comments on a merged AI Implement pull request that took too many rounds, with what would have saved them |
| [`ai-test-advice.yml`](ai/ai-test-advice.md) | Comments on a pull request whose code no test covers yet, naming the unit or end-to-end tests to add |
| [`ai-affected-modules.yml`](ai/ai-affected-modules.md) | Lists the modules a pull request affects, so a caller runs only the end-to-end tests for them |

### QA

| Workflow | What it does |
|---|---|
| [`php-qa-checks.yml`](qa-checks.md#php-qa-checks-workflow) | PHPUnit, PHP_CodeSniffer and Psalm across the repository's PHP version matrix, with an optional MySQL. Fixes the code style and commits it |
| [`npm-qa-checks.yml`](qa-checks.md#npm-qa-checks-workflow) | The `lint` and `test` scripts from `package.json`, run by NPM or Yarn |
| [`scan-docker-images.yml`](workflows/scan-docker-images.md) | Scans Docker images for vulnerabilities with Trivy, and alerts Teams on a critical one |

### Dependencies

| Workflow | What it does |
|---|---|
| [`bump-dependencies.yml`](workflows/bump-dependencies.md) | Bumps Composer or Yarn packages to given versions, updates the lock files and opens a pull request |
| [`auto-merge.yml`](workflows/auto-merge.md) | Merges a pull request without a review when the repository's merge policy allows it, once the required checks pass |

### Release

| Workflow | What it does |
|---|---|
| [`get-version.yml`](workflows/get-version.md) | Works out the version from a `release/**` or `hotfix/**` branch, or a tag |
| [`prepare-release.yml`](workflows/prepare-release.md) | Writes the version and changelog, optionally migrates the DB dump and builds a coverage badge and report, and commits it all |
| [`release-flow.yml`](workflows/release-flow.md) | Releases a version from one button: creates and prepares the release branch, merges it into the main branch and `develop`, and tags it |
| [`release-start.yml`, `release-commands.yml`, `release-refresh.yml`](workflows/release-tracker.md) | A release that stays open while it is tested: an issue tracks its checks, `/release` on it merges and tags, and it follows the publication |
| [`publish-npm.yml`](workflows/publish-npm.md) | Builds and publishes the package to the Github registry, and publishes a Github release |

### Deployment

| Workflow | What it does |
|---|---|
| [`deploy.yml`](workflows/deploy.md) | Deploys over SSH to a server that runs the application directly |
| [`docker-deploy.yml`](workflows/docker-deploy.md) | Deploys over SSH to a Docker host, through `task.sh` |
| [`compose-deploy.yml`](workflows/compose-deploy.md) | Deploys one directory over SSH to a Docker host and runs Docker Compose there |

## Actions

### Environment and config

| Action | What it does |
|---|---|
| [`prepare-environment`](actions/prepare-environment.md) | Renders every config template `_ci_environment.json` declares, with token fallbacks and references |
| [`prepare-config`](actions/prepare-config.md) | Renders one template with the variables you pass it |
| [`merge-environment-variables`](actions/merge-environment-variables.md) | Merges two variable objects, so a workflow can lay defaults under a caller's values |

### CI matrix

| Action | What it does |
|---|---|
| [`qa-ci-matrix`](actions/qa-ci-matrix.md) | The whole job matrix from `_ci_environment.json`, for a `strategy.matrix` |
| [`get-default-ci-environment`](actions/get-default-ci-environment.md) | The one matrix entry a job that should run once ought to run on |
| [`ci-matrix-from-file`](actions/ci-matrix-from-file.md) | The contents of any JSON file, as a matrix |

### Dependencies

| Action | What it does |
|---|---|
| [`install-packages`](actions/install-packages.md) | Installs Composer, NPM and Yarn dependencies with caching, against the Uniques private registries |

### Database

| Action | What it does |
|---|---|
| [`mysql-import`](actions/mysql-import.md) | Imports a dump into an existing database |
| [`mysql-export`](actions/mysql-export.md) | Dumps a database in a form stable enough to commit |
| [`migrate-db-dump`](actions/migrate-db-dump.md) | Runs the migrations against a committed dump and writes it back |

### Release

| Action | What it does |
|---|---|
| [`update-changelog`](actions/update-changelog.md) | Generates a changelog section for a version out of the git log |
| [`set-package-versions`](actions/set-package-versions.md) | Sets the release version in `package.json` files and on dependencies between them |
| [`release-tracker`](actions/release-tracker.md) | The release issue behind the release-tracker workflows, and posting release notes into it |
| [`release-finish`](actions/release-finish.md) | Merges a release branch into the main branch and `develop`, tags it and deletes the branch |
| [`github-release`](actions/github-release.md) | Publishes a Github release with the changelog as its body |
| [`docker-prepare-release`](actions/docker-prepare-release.md) | The release bookkeeping for a Docker-based repository, committed |
| [`coverage-report`](actions/coverage-report.md) | Writes a Markdown coverage report from PHPUnit's Clover output |

### QA

| Action | What it does |
|---|---|
| [`cs-fix`](actions/cs-fix.md) | Runs a code style fixer and commits what it fixed to the pull request branch |
| [`qa-report`](actions/qa-report.md) | Runs a check and keeps what it printed for an implementing agent, when it failed |
| [`failure-history`](actions/failure-history.md) | Says whether each failed job of a run is flaky, broken by this branch or broken outside it, from earlier runs. No AI |
| [`docker-qa-checks`](actions/docker-qa-checks.md) | Tests, code style and Psalm through `task.sh`, with the output uploaded as an artifact |
| [`send-event`](actions/send-event.md) | Sends an event about the job, such as a test report, to the Events API for the CI reports in Grafana |

### Docker

| Action | What it does |
|---|---|
| [`setup-app`](actions/setup-app.md) | The whole starting point of a job: the application up, its dependencies installed, the database migrated and the cache cleared |
| [`docker-spin-up`](actions/docker-spin-up.md) | Brings the application up in Docker on the runner and waits for MySQL |
| [`docker-image-cache`](actions/docker-image-cache.md) | Loads the third-party images a compose profile uses from the Actions cache, so parallel jobs do not each pull them |

### AI

These are the pieces the AI workflows are built from. A workflow talks to an agent through files in
the checkout, so most of them either write something in for it to read or post what it wrote back
out.

| Action | What it does |
|---|---|
| [`ai-stage-issue`](actions/ai-stage-issue.md) | Writes an issue, its comments and its latest plan into the checkout |
| [`ai-stage-clickup`](actions/ai-stage-clickup.md) | Writes a ClickUp task, its comments and its latest plan into the checkout |
| [`ai-work-order`](actions/ai-work-order.md) | Builds the coding agent's work order, posts it on the pull request, or reads it back |
| [`ai-stage-pull-request`](actions/ai-stage-pull-request.md) | Writes a pull request into the checkout: what is asking for changes on it, and what is already settled |
| [`ai-post-review`](actions/ai-post-review.md) | Submits the review an agent wrote, with its inline comments validated against the diff |
| [`ai-post-review-replies`](actions/ai-post-review-replies.md) | Posts an agent's answer to each review thread it was given |
| [`ai-qa-criteria`](actions/ai-qa-criteria.md) | Copies the plan's QA acceptance criteria into the pull request body, and keeps them in step with the plan |
| [`ai-run-report`](actions/ai-run-report.md) | Reads an agent execution log - the final message, the cost, and why the run stopped |
| [`ai-react`](actions/ai-react.md) | Reacts on the comment or review that started an AI run, to show it was picked up and how it ended |
| [`ai-cut-off`](actions/ai-cut-off.md) | Cleans up after an AI run that stopped before its own clean-up ran, most likely because it ran out of time |
| [`ai-command-hint`](actions/ai-command-hint.md) | Answers an AI command that will not run, because it is not at the start of the comment or is on the wrong page |
| [`ai-style-guide`](actions/ai-style-guide.md) | The writing rules every AI agent's prompt carries |
| [`ai-folder-map`](actions/ai-folder-map.md) | A short map of the repository's folders for an agent's prompt |
| [`ai-render-report`](actions/ai-render-report.md) | Renders an implementing agent's report into the pull request, and keeps the status at its top current |
| [`ai-render-plan`](actions/ai-render-plan.md) | Checks a plan's ids against the plan before it, and renders it for the issue |
| [`ai-render-scope`](actions/ai-render-scope.md) | Checks whether a ClickUp task fits one repository, and lays out its parts when it does not |
| [`ai-failure-summary`](actions/ai-failure-summary.md) | Writes why a run failed into its summary page, and whether each failure is flaky or broken going by earlier runs |
| [`ai-prepare-workspace`](actions/ai-prepare-workspace.md) | Brings the application up and installs its dependencies, so an agent can run CI's checks on its own work |
| [`ai-hold-workflow-changes`](actions/ai-hold-workflow-changes.md) | Takes an agent's workflow file edits out before the push, and posts them as a patch |

## Pinning a version

Every example here uses `@v11` - the branch that carries the latest v11 release, and the one to reach
for. The workflows and actions reference each other at `@v11` too, so a `@v11` caller stays inside
v11 code, and a change that breaks a caller goes to `v12` instead. Tags exist for each release, and
pinning to one - `uniquesca/ci/install-packages@11.1.7` - freezes your pipeline exactly. `@main` is
the tip, for a repository whose CI you are actively working on.

## Choosing the runner

Every job runs on the label in the `CI_RUNNER` variable, and the arm64 Docker builds on
`CI_RUNNER_ARM`. Set them once at organisation level, e.g. `depot-ubuntu-24.04` and
`depot-ubuntu-24.04-arm`; a repository variable of the same name overrides them for that repository.
Unset, jobs run on `ubuntu-latest` and `ubuntu-24.04-arm`. A CI matrix entry with an `os` other than
`ubuntu-latest` keeps its own runner.

## Not on this page

`.github/workflows` also holds this repository's own CI - `self-qa-checks.yml`,
`self-prepare-release.yml`, `self-github-release.yml`, `build-docker-images.yml` and
`update-current-version.yml`. None of them declares `on: workflow_call`, so **none of them can be
called from another repository.** They are here to test and release the framework itself.

The base Docker images are documented separately, in [Docker Images](docker-images.md).
