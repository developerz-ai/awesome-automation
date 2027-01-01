# Maintenance

```text
data/<section>.yml · data/stopped.yml · docs/readme.template.md ─► scripts/build.ts ─► README.md · llms.txt
GitHub and websites ─► scripts/health.ts ─► data/status.json ─► the pages
data/ + site/ ─► scripts/site.ts ─► dist/ ─► GitHub Pages
```

| When | What | Who |
| --- | --- | --- |
| Monday 05:41 UTC | `weekly.yml`: looks at every project, saves, opens or closes one issue | GitHub Actions |
| Monday 10:00 UTC | [weekly look](../.dz/schedules/weekly-look.md): the lines of that issue, and people who wait | dz |
| each pull request | `check`, then a review | CI, dz |
| each new entry or pick | yes or no | a person |
| once a month | dependency updates, two weeks old | Dependabot |

## When something is red

| You see | Do |
| --- | --- |
| a project is archived | read why. Move it to `data/stopped.yml` and name what to use instead |
| a page is missing | open it in a browser. Moved: change the link. Closed: move it to "stopped" |
| `no answer` in the log | nothing: many sites refuse programs. It does not count against them |
| `pages do not match data/` | `bun run build`, and commit |
| `weekly` has not run | GitHub stops schedules after 60 days without a commit. Turn it on again in the Actions tab |

## Limits

We do not test the tools. Prices, plans and licences change: when somebody reports one, read the page again and fix the line.
