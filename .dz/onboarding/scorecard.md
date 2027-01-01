# AI-first scorecard

> This card is the repository's own — established by the developerz.ai maintainer agent for the maintainers of this repository; each onboarding run rewrites the file whole, the latest run wins, and the same card is stored on the platform.

- Run: `run_f0b074fba0b34e198704198b1a147df5`
- Computed: 2027-01-01T19:22:16.829Z
- Proof: **unprovable** — `bin/check` did not run green at head on this box. Nothing in the repository’s own code was changed to force it; the excerpt below is the record.
- Score: 11 of 15 items ok

## `policy` — ok

- .dz/maintainer/maintainer.yml already present, left alone
- .dz/maintainer/reviewer.md already present, left alone

## `brain` — ok

- CLAUDE.md already present, left alone

## `roster` — ok

- .claude/agents already present, left alone

## `skills` — ok

- .claude/skills already present, left alone

## `scripts` — ok

- bin/setup already present, left alone
- bin/dev established
- bin/check already present, left alone
- bin/stop established
- down: ./bin/stop (bin)
- ./bin/setup exited 0 at head (0.0s)

## `wiring` — ok

- .mcp.json already present, left alone

## `commands` — ok

- .claude/commands/planx.md established
- .claude/commands/feature.md established
- .claude/commands/bug-sweep.md established
- .claude/commands/release.md established
- .claude/commands/ci-repair.md established
- .claude/commands/dependency-bump.md established

## `access` — gap

- landed 0 of 2 asked
- still missing: GH_TOKEN, ulsp

## `layout` — gap

- move to the house layout planned, not offered
- nothing moves until someone asks for it in an issue
- apps/awesome-automation: 12 move(s)

## `smoke_test` — unprovable

- test/list.test.ts in the repository
- ./bin/check at head: red, exit 1 (0.1s)

## `env_example` — ok

- .env.example established

## `agents_md` — ok

- AGENTS.md already present, left alone

## `per_workspace_brains` — ok

- single-package repository: 0 workspaces
- CLAUDE.md already present, left alone

## `docs_readme` — ok

- docs/README.md already present, left alone

## `gate_proved` — unprovable

- ./bin/check at head: red, exit 1 (0.1s)
