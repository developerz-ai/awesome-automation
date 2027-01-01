# Brief: the weekly look

After the `weekly` workflow on Monday. Read `CLAUDE.md` first. At most three small pull requests. Nothing to do is a good result: open nothing.

1. `gh run list --workflow weekly --limit 1`: red? Find the cause and fix it. A network error: run it again once.
2. The open issue with the label `weekly-check`: for each line, open the project and read why. Archived or ended: a pull request that moves it to `data/stopped.yml` with a replacement. Moved: fix the link.
3. Pull requests and issues from people that wait longer than 5 days: answer.

## Rows

- `weekly-green`: the newest run of the `weekly` workflow passed; `gh run list --workflow weekly --limit 1`.
- `broken-entries`: no line in the open `weekly-check` issue is older than 30 days.
- `people-wait`: no pull request or issue from a person waits longer than 7 days for an answer.
