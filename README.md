# hammersmith-ci-test

A fixture repository for exercising the [hammersmith.dev](https://hammersmith.dev) CI platform.

Point a Hammersmith repository at this repo (leave its **Commands** field empty
so it runs these workflows) and every push exercises a slice of the runner.
The default branch stays green on purpose; the failure paths live behind
branch filters so you can trigger them only when you want to watch something
break.

## Workflows

| Workflow | Trigger | What it exercises |
|---|---|---|
| [`ci.yml`](.github/workflows/ci.yml) | push to `main` | matrix fan-out (`exclude` + `include`, `fail-fast: false`), `needs` ordering, job outputs over two hops, env at workflow/job/step level, `GITHUB_ENV` / `GITHUB_OUTPUT` / `GITHUB_PATH` / `GITHUB_STEP_SUMMARY`, `::notice::` / `::warning::` / `::debug::` / `::add-mask::`, expressions (`format`, `toJSON`, `fromJSON`, `contains`, `startsWith`, `endsWith`), `if:` conditions, step-level `continue-on-error` with `steps.<id>.outcome/conclusion`, bash/node/python shells, `working-directory` via job `defaults`, and a local composite + local node action |
| [`cache-drill.yml`](.github/workflows/cache-drill.yml) | push to `main` | `actions/cache` round-trip with a stable key: first push misses and saves, later pushes restore |
| [`artifacts-drill.yml`](.github/workflows/artifacts-drill.yml) | push to `main` | `upload-artifact` → `download-artifact` across a `needs` boundary |
| [`failure-drill.yml`](.github/workflows/failure-drill.yml) | push to `drill/**` | everything that is *supposed* to fail or skip: a red job with `if: failure()` / `if: always()` steps, job- and step-level `continue-on-error`, macOS/Windows `runs-on` legs (skipped on this Linux-only fleet), `container:` jobs, `docker://` actions, the `pwsh` shell, and step/job `timeout-minutes` |

## Using it

**Happy path** — add this repository in the Hammersmith panel (or run a worker
with `JOB_REPO` pointing at it and `JOB_REF=main`) and push to `main`. All
jobs should be green. Things worth eyeballing in the logs:

- the `build` job fans out to 4 legs (node 22 × shard 1, node 24 × shards 1–3)
- the first run of *Cache drill* logs `Cache not found for key:` and later
  runs log `Cache restored from key: cache-drill-v1`
- the masked-token step prints `****` instead of `hammer-time-token`
- `runtime report` prints the VM's real arch (`aarch64`) and Python/Node versions

**Failure path** — push any commit to a `drill/` branch:

```bash
git commit --allow-empty -m "drill" && git push origin main:drill/failure
```

Every job in *Failure drill* is expected to fail, skip or time out; the point
is to check the panel and logs show each of those states clearly. Never merge
a drill branch.

## Notes and limits

- **No secrets.** Hammersmith does not support secrets yet, so none are used.
- **No `paths:` filters.** The runner does not evaluate them (it logs a note
  and runs the workflow anyway), so they are omitted.
- **Push triggers only.** `workflow_dispatch` and `pull_request` are not
  supported by the runner; everything here is `on: push` with branch filters.
- The `runtime report` action is a *local JavaScript action* (`runs.using:
  node20` inside `.github/actions/runtime-report/`). Hammersmith supports
  those; GitHub Actions proper only allows local *composite* actions, so the
  `runtime` job would not run on github.com as written. Everything else in
  this repo is standard GitHub Actions syntax.
- `scripts/platform-report.py` is called through a `GITHUB_PATH` entry, so it
  needs its executable bit — keep it set (`chmod +x`).

## Layout

```
app/                              tiny Node library (node --test suite)
scripts/platform-report.py         JSON report of the CI runtime
.github/actions/banner/            local composite action
.github/actions/runtime-report/    local JavaScript (node20) action
.github/workflows/ci.yml           happy-path matrix pipeline
.github/workflows/cache-drill.yml  actions/cache round-trip
.github/workflows/artifacts-drill.yml              artifact upload/download
.github/workflows/failure-drill.yml               failure paths (drill/** only)
```
