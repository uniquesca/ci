# AI render scope

Checks the scope a planning agent wrote for a ClickUp task, and lays a split one out as ClickUp
comment blocks. Never fails the job: a scope it cannot use reads as a task that fits one repository.

Used by [`ai-plan`](../ai/ai-plan.md).

```yaml
- uses: uniquesca/ci/ai-render-scope@v11
  id: scope_read
  with:
    repository: ${{ inputs.repository || github.repository }}
```

## Inputs

| Input | Required | Default | Description |
|---|---|---|---|
| `scope_file` | no | `.ai-plan/scope.json` | File the agent wrote. See `src/ai-scope.js` for its shape |
| `repository` | yes | | Repository being planned in, `owner/name`. A part naming a repository without its owner gets this one's |

## Outputs

| Output | Description |
|---|---|
| `single` | Whether the task fits this one repository - `true` or `false`. `true` when the scope is missing or unusable |
| `parts` | How many parts a split task has, `0` otherwise |
| `json_file` | The checked scope, as JSON. Empty unless the task is split |
| `clickup_file` | The scope as a JSON list of ClickUp comment blocks. Empty unless the task is split |

## Dig deeper

### What makes a scope unusable

A part needs an id `P1` to `P99` and a repository; one without either is dropped, and a part can
only wait on parts before it. More than six parts, or no JSON object at all, and the whole scope is
not used. One part in the repository being planned is the ordinary task; one part anywhere else is
a split task, because only a subtask can send the work to another repository.
