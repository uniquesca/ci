# AI Plan

Part of [AI assisted development](../ai.md).

Turns a Github issue into an implementation plan. Somebody comments `/ai-plan` on an issue, an
agent reads the issue and the real code, and the plan is posted back as a comment on the same
issue.

## Integrating a repository

This is its own workflow file, subscribed to issue comments and nothing else. The setup all three
share is in [AI assisted development](../ai.md#integrating-a-repository).

```yaml
name: AI Plan
# Every comment starts a run, so without this the Actions list cannot tell them apart
run-name: 'AI Plan #${{ github.event.issue.number }}'

on:
  issue_comment:
    types: [ created ]

# One planner per issue. Keyed on the issue rather than on `github.ref`, which an
# `issue_comment` event reports as the default branch whichever issue it came from
concurrency:
  group: ai-plan-${{ github.event.issue.number }}
  cancel-in-progress: false

jobs:
  ai-plan:
    permissions:
      contents: read
      issues: write
      # Buys one comment - telling an open pull request its plan moved
      pull-requests: write
      # Mints the agent's Claude credential from this run's own identity
      id-token: write
    uses: uniquesca/ci/.github/workflows/ai-plan.yml@v11
    with:
      # Identifiers, not secrets. Organisation-level Actions variables, so rotating the rule
      # is one edit rather than one per repository
      anthropic_federation_rule_id: ${{ vars.ANTHROPIC_FEDERATION_RULE_ID }}
      anthropic_organization_id: ${{ vars.ANTHROPIC_ORGANIZATION_ID }}
      anthropic_service_account_id: ${{ vars.ANTHROPIC_SERVICE_ACCOUNT_ID }}
    secrets:
      # The agent plans against this project's dependencies. Pass whichever of the two
      # ecosystems this repository has private packages in
      COMPOSER_ACCESS_TOKEN: ${{ secrets.SATIS_COMPOSER_ACCESS_TOKEN }}
      NPM_ACCESS_TOKEN: ${{ secrets.GHA_PRIVATE_ACCESS_TOKEN }}
```

## Triggering the planner

Comment `/ai-plan` on an issue, with the command at the very beginning. **The issue body is what
gets planned.** Text after the command is read like any other comment - feedback on the previous
plan, or a steer for the first one - so put the task itself in the issue. Only
collaborators with admin or write access can run it, and the plan comes back as a single comment a
few minutes later.

**From ClickUp**, comment `/ai-plan` on a task. [`infra-api`](https://github.com/uniquesca/infra-apps/blob/develop/docs/plans/infra-api.md) checks who asked
and which repository the task belongs to, and starts this workflow in `uniquesca/ci-private`, which
plans in that repository and posts the plan back on the task. A task that needs a library changed
first gets a **scope** instead: one part per repository, in order. `/ai-approve` makes a subtask of
each part, and each subtask is planned with `/ai-plan` on its own.

### Planning against another branch

The planner reads the default branch unless you name another, and it only needs naming once - the
plan records the branch, and later commands follow it:

```
/ai-plan base=develop     # plans against develop, and records it
/ai-plan                  # replans against develop - no need to say it again
/ai-do                    # branch cut from develop, pull request targets develop
```

`base=` is only read as the first thing after the command. Replanning with a different one overrides
what the last plan recorded, which is how you correct a plan written against the wrong branch;
`/ai-do` inherits the same way, described under
[basing the work on another branch](ai-implement.md#basing-the-work-on-another-branch).

### Continuing an earlier issue

For work split across several issues, name the issue before this one. Its plan is what the planner
starts from, so it does not work out the series again from the code:

```
/ai-plan from=#1212       # plans what is next after #1212's plan, and records it
/ai-plan                  # a revision still starts from #1212
/ai-plan base=develop from=#1212    # with base=, in either order
```

## How the plan is numbered

You see a short summary of what is to be done and where, the risks with any question for you, the
steps with one line each on what they touch, and the QA criteria. The whole plan - every step's
detail, the checks - is folded underneath as JSON, which is what the agents work from.

Every item carries an id, and feedback can use it - "S4 and S5 are the wrong way round" lands
precisely without quoting a paragraph back:

| Prefix | Section | What it is |
|---|---|---|
| `R1`, `R2` | Risks, unknowns and assumptions | Something that could go wrong, or a bug found outside the issue that the plan leaves alone, in one sentence. **Needs your decision:** follows when only you can settle it |
| `U1`, `U2` | Risks, unknowns and assumptions | Something the agent could not determine, or is assuming |
| `S1`, `S2` | Steps | The work, in the order it should be done. The title and a line on what it touches are shown, the detail is folded |
| `QA1`, `QA2` | QA acceptance criteria | What to test by hand, written for somebody who will not read the code: where in the interface to go and what should happen. Each names the steps it covers, as `QA1 (S2, S5)`. As much as the risk warrants: for code users run that is not meant to change - a refactor, real type changes, an upgrade - the flows to check still work. A flow an end-to-end test covers is a check instead. No section at all when no user can reach the change - formatting, type annotations, CI |
| `C1`, `C2` | The folded plan | A check that proves the work is done. The [implementing agent](ai-implement.md) runs these itself |

**Ids are stable across revisions.** An item that survives keeps its number even if it was
reworded, new work takes the next number the plan has never used, and a dropped one is listed as
retired in the folded plan rather than renumbered away - so gaps are normal, and steps are listed in
the order to work in rather than in numeric order. An id the previous plan had and the revision
neither keeps nor retires is retired for it.

## Adjusting the plan

Three ways, depending on how wrong it is. **A small correction** - edit the comment. The
implementing agent reads the comment as it stands, and the next revision starts from it. **Feedback and revision** - say what you
want in the thread and run `/ai-plan` again; the agent takes the most recent plan as its starting
point and applies what was asked for after it was posted, so parts nobody objected to survive.
**The task itself was wrong** - edit the issue body and run `/ai-plan` again.

Work already started is no obstacle: revise the plan on the issue, then ask for an
[implementing round](ai-implement.md#when-the-plan-is-revised-under-the-work) when the branch
should be brought in line. Expect a large one - it takes out the code for a step the revision
dropped as well as adding what it now asks for.

## Secrets

| Secret | Required | Description |
|---|---|---|
| `COMPOSER_ACCESS_TOKEN` | no | Token for cloning Uniques private Composer repositories, so the agent plans against [the source of what this project depends on](#what-the-agent-can-and-cannot-do). A repository whose dependencies are all public installs without it; one with private dependencies is planned without them |
| `NPM_ACCESS_TOKEN` | no | Token for `npm.pkg.github.com`, where the `@uniquesca` NPM scope is served from. The Composer token's counterpart for a JavaScript repository, on the same terms |
| `CLICKUP_TOKEN` | no | API token of the ClickUp user that reads the task and posts the plan (System Bot). Needed with `clickup_task` |
| `CHECKOUT_TOKEN` | no | Token that can read `repository` when it is not the calling repository. Defaults to the job's own token |

## Inputs

| Input | Type | Default | Description |
|---|---|---|---|
| `anthropic_federation_rule_id` | string | *required* | Identity federation rule the job authenticates against. The agent is called with a token minted from this run's own Github OIDC identity, and the rule is what decides which repositories and branches may mint one. An identifier rather than a secret |
| `anthropic_organization_id` | string | *required* | Anthropic organization the rule belongs to. In the Claude Console under **Settings → Organization** |
| `anthropic_service_account_id` | string | *required* | Service account the minted token acts as. Usage and rate limits are attributed to it |
| `anthropic_workspace_id` | string | *(none)* | Workspace the minted token is scoped to. Only needed when the rule covers more than one workspace - a rule bound to a single workspace resolves it on its own |
| `command` | string | `/ai-plan` | Comment command that triggers the planning. Has to be at the very beginning of the comment |
| `allowed_permissions` | string | `admin write` | Space-separated repository permission levels allowed to run the command. Github reports the maintain role as `write` and triage as `read`, so this covers owners, maintainers and developers |
| `model` | string | `claude-opus-5-5` | Model used to produce the plan |
| `scope_model` | string | `claude-sonnet-5-5` | Model that decides, before a ClickUp task is planned, whether it fits one repository |
| `scope_effort` | string | `low` | How much reasoning the scoping agent spends - `low`, `medium`, `high`, `xhigh` or `max` |
| `effort` | string | `'medium'` | How much reasoning the agent spends - `low`, `medium`, `high`, `xhigh` or `max`. Empty leaves the model on whatever the CLI defaults it to |
| `max_turns` | number | `80` | How many turns the agent may spend reading the repository before it has to plan with what it found |
| `agent_timeout_minutes` | number | `30` | How long the planning agent itself may run before it is given up on |
| `timeout_minutes` | number | `45` | How long the whole job may run. Keep it above `agent_timeout_minutes` plus what installing this project's dependencies costs |
| `install_dependencies` | boolean | `true` | Install this project's Composer and NPM dependencies before the agent starts, so it plans against [what the project really depends on](#what-the-agent-can-and-cannot-do). Detected from the repository - a manifest is what decides |
| `node_working_directory` | string | `.` | Directory holding the `package.json` the JavaScript dependencies are installed from, when it is not the repository root - `ng-src` for a PHP repository with an Angular workspace under it. Composer is always installed from the root |
| `node_version` | number | `20` | Node version the JavaScript dependencies are installed under. The same default as [`npm-qa-checks`](../qa-checks.md#npm-qa-checks-workflow) |
| `branch_prefix` | string | `ai-feature/` | Prefix of the branch [`ai-implement`](ai-implement.md) pushes to, used to find the pull request already implementing this issue. Keep the two the same |
| `progress_label` | string | `ai:planning` | Label put on the issue while the run is planning, and taken off however it ends. Created if the repository has not got it, then left alone, so recolouring it there sticks. Empty to not label anything |
| `clickup_task` | string | *(none)* | ClickUp task ID to plan, instead of the issue a comment was made on. The plan is read from and posted to the task |
| `requested_by` | string | *(none)* | GitHub login of whoever asked for the plan in ClickUp, for the plan's footer |
| `repository` | string | *(none)* | Repository to plan in, `owner/name`, when it is not the calling one |
| `debug` | boolean | `false` | Log the raw agent transcript as JSON. **Not for a public repository** - tool results contain whatever the agent read |

## Outputs

None. The plan is posted as a comment on the issue, or on the ClickUp task.

## Dig deeper

### Getting better plans

The most effective thing is an `AGENTS.md` or `CLAUDE.md` in the repository being planned - the
agent reads it first, and it saves several turns of inferring conventions from a sample of files.
Worth putting in it: how to build and test, what each folder is for, and the conventions a change
is expected to follow. The agent already gets the folders themselves from
[`ai-folder-map`](../actions/ai-folder-map.md), as does AI Implement's first build.

### What the agent can and cannot do

It has **no shell and no network**, and only ever reads files - the issue and its comments are
written into the checkout by [`ai-stage-issue`](../actions/ai-stage-issue.md) first, which is also
what keeps issue text out of the workflow file. Dependencies reach it the same way, a
`composer.json` getting `vendor/` and a `package.json` getting `node_modules`, so it plans against
the signature a library actually exposes; an install that fails leaves a warning and a plan written
from the code alone. The installed copy answers which version resolves today and not which versions
exist, so every release of this project's private `@uniquesca` packages is read out of the
registries beforehand and staged as `.ai-plan/private-packages.json`, with the dependency and peer
ranges each one declares - which is what lets a plan for an upgrade name a version rather than a
step to go and find one. Public packages are not in there, and a question about one of those stays
an unknown in the plan. With `from=`, the earlier issue, its plan and the comments since it are
staged under `.ai-plan/from/`; the branch is not taken from that plan.

The step is read-only in two independent ways: the job holds `contents: read`, and the editing and
shell tools are switched off. The one file it may write is the plan itself, `.ai-plan/new-plan.json`,
which the workflow lays out and folds into the comment for the agents and the next revision. If you
extend this workflow, keep `contents: read` - it does more work than the tool list.

On a ClickUp task that is not a subtask, a cheaper agent (`scope_model`) first writes
`.ai-plan/scope.json` from the same files, and [`ai-render-scope`](../actions/ai-render-scope.md)
checks it. A part is only ever another repository's when the change has to be made in a library
this one depends on. A scope that is missing, unreadable or fits one repository leaves the run
planning as usual, so scoping never stops a plan; a split one is posted and attached as
`ai-scope.json` in place of a plan.

### When a run goes wrong

A failed run comments on the issue rather than going red where nobody looking at the issue can see
it, and says why the agent stopped wherever the log recorded a reason.

**A run that overran `max_turns` is not a failed run, whatever its step says.** `claude-code-action`
checks the turn count after the agent has already stopped and fails its own step when the count came
out over the limit, which happens because the limit is not enforced on a long run
([#1577](https://github.com/anthropics/claude-code-action/issues/1577)). The plan is complete, so it
is posted with a warning on the run instead. A run genuinely cut off part-way reports
`error_max_turns`, and that one fails with nothing posted.

**A plan without `### Steps` or any `C` check is not posted.** The model sometimes ends its turn on the
opening paragraph alone. The run fails with `Incomplete plan`; request the plan again.

The `Show what the agent did` step is printed on every run, failed ones included, and the run
summary carries a copy of the finished plan. `debug: true` adds the raw transcript - never on a
public repository, because a tool result is whatever the agent just read out of the code.

Every run uploads what was staged for it as an `ai-context-plan` artifact, so the issue and comments
the agent planned from can be opened without turning the transcript on.
