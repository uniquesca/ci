# Cache Docker images

Loads the third-party images a compose profile uses from the Actions cache. On a miss it pulls them
and saves them for the next job. Our own `ghcr.io/uniquesca/` images and services with a `build:`
are left out.

```yaml
# One job warms the cache, so the parallel jobs after it only load
warm-up:
  runs-on: ${{ vars.CI_RUNNER }}
  steps:
    - uses: actions/checkout@v6
    - uses: uniquesca/ci/docker-image-cache@v11
      with:
        profile: ci

test:
  needs: [ warm-up ]
  steps:
    - uses: uniquesca/ci/setup-app@v11
      with:
        image_cache: true
```

## Inputs

| Input | Required | Default | Description |
|---|---|---|---|
| `working_directory` | no | `.` | Directory with the compose file |
| `profile` | no | `''` | Docker Compose profile whose images are cached |
| `exclude` | no | `ghcr.io/uniquesca/` | Image name prefix left out of the cache |

## Outputs

| Output | Description |
|---|---|
| `cache_hit` | `'true'` when the images came from the cache |

## Dig deeper

### Keys and branches

The key is made of the runner's OS and architecture, a hash of the image list and the ISO week, so a
changed image list misses at once and a moving tag such as `latest` is pulled fresh every week. A
branch reads caches saved on the default branch but not on other branches, so **the default branch
has to run the warm-up**, or every new branch pulls on its first run. A job that cannot pull an image
logs a warning, caches nothing and carries on, and compose then pulls it again and reports the error.
The warm-up must see the same images as the jobs after it: a variable that only the jobs set, such as
a version in an image tag, gives them a different key and they miss.
