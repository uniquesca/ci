# Release finish

Merges a release or hotfix branch into the main branch and `develop`, tags the version and deletes
the branch, as `git flow release finish` does. Used by the
[release tracker](../workflows/release-tracker.md) for `/release` and `autoRelease`.

```yaml
      - uses: uniquesca/ci/release-finish@v11
        with:
          branch: release/1.2.0
          version: 1.2.0
          sha: ${{ steps.checks.outputs.sha }}
          token: ${{ steps.app-token.outputs.token }}
```

## Inputs

| Input | Required | Default | Description |
|---|---|---|---|
| `branch` | yes | | The release or hotfix branch |
| `version` | yes | | The version to tag, `x.y.z` |
| `sha` | yes | | The branch commit the checks passed on. Only this commit is merged, and the release stops if the branch has moved on |
| `token` | yes | | Token to push with. Not GITHUB_TOKEN: the tag has to start the publishing |
| `config_file` | no | `.github/release-tracker.json` | Release tracker settings on `develop`, read for `mainBranch` |

## Outputs

| Output | Description |
|---|---|
| `main_sha` | The main branch commit the release was merged as |
| `develop_sha` | The `develop` commit the release was merged as |
