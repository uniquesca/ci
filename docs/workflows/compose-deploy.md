# Compose deploy

Deploys one directory of the repository over SSH to a Docker host. Renders its configs on the
runner, copies the directory to the server, runs `docker compose up -d` there, then the deployment
commands from `_ci_environment.json`. No git or `task.sh` is needed on the server.

For a whole repository with a `task.sh` use [`docker-deploy`](docker-deploy.md).

```yaml
jobs:
  deploy:
    uses: uniquesca/ci/.github/workflows/compose-deploy.yml@v11
    with:
      host: apps.example.com
      username: deploy
      source_directory: stacks/grafana
      deployment_path: /srv/grafana
      exclude: |
        data/
    secrets:
      SSH_KEY: ${{ secrets.SSH_KEY }}
      ENV_VARIABLES: ${{ secrets.ENV_VARIABLES }}
```

The commands go in `_ci_environment.json` in the source directory. Each is optional, and they run
in this order, from `deployment_path` on the server:

```json
{
  "deploy": {
    "init": "docker compose exec -T app ./bin/setup",
    "start": "docker compose exec -T app ./bin/warm-up",
    "migrate": "docker compose exec -T app ./bin/migrate",
    "cache": "docker compose exec -T app ./bin/clear-cache"
  }
}
```

`init` runs only on the first deployment, when `deployment_path` was missing or empty.

## Secrets

| Secret | Required | Description |
|---|---|---|
| `SSH_KEY` | yes | SSH private key used to connect to the host |
| `GITHUB_ACCESS_TOKEN` | no | Token the server logs into ghcr.io with, for images pulled from there |
| `ENV_VARIABLES` | no | JSON object of variables the config files are rendered with |

## Inputs

| Input | Type | Default | Description |
|---|---|---|---|
| `host` | string | | **Required.** Address of the server |
| `username` | string | | **Required.** SSH login |
| `source_directory` | string | | **Required.** Directory of the repository to deploy. Must hold a compose file |
| `deployment_path` | string | | **Required.** Absolute path on the server it is copied into |
| `port` | string | `22` | SSH port |
| `ref` | string | `''` | Branch, tag or sha to deploy. Empty deploys the one that triggered the run |
| `exclude` | string | `''` | Paths on the server the sync leaves alone, one rsync pattern per line |
| `docker_up_args` | string | `--remove-orphans --build` | Arguments for `docker compose up -d` |
| `timeout_minutes` | number | `15` | Timeout for the deployment |

## Outputs

None.

## Dig deeper

### The sync deletes

The directory is copied with `rsync --delete`, so **anything on the server that is not in the
directory is removed**, including data a container writes into a bind mount. List such paths in
`exclude`: they are neither copied nor deleted. The server needs `rsync`, `bash` and Docker Compose.

### How a failure is detected

The commands run in one `bash` script under `set -euo pipefail`, so the first command that fails
stops the deployment and names itself. As with [`docker-deploy`](docker-deploy.md), a command that
fails and exits 0 cannot be caught. Commands run without a TTY, so `docker compose exec` needs `-T`.
