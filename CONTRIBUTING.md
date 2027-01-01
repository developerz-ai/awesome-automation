# Contributing

Thank you. One tool per pull request, please.

## Add a tool

1. Open the file of its section in [`data/`](data), for example `data/browser.yml`.
2. Add one line. After the picks, entries go from A to Z:

   ```yaml
   - { name: Example, repo: owner/example, licence: open, what: "Says what it does in one sentence." }
   ```

3. Run `bin/setup` once, then `bin/check --fix`. No Bun at hand? Skip this, or open an issue: we do the rest.

| Key | Meaning |
| --- | --- |
| `name` | as the project writes it |
| `repo` | `owner/name` on GitHub |
| `url` | the website, for a closed product |
| `licence` | `open`: all of it. `core`: open, with paid parts. `source`: you can read it, its use is limited. `closed` |
| `free` | `true` when the hosted service has a free plan |
| `what` | what it does, 170 characters at most, no praise |
| `note` | something to know first |
| `pick`, `when` | ours to set: what we would look at first, and for whom |

**A tool stopped?** Add it to [`data/stopped.yml`](data/stopped.yml), with the month and what to use instead. Those lines help people most.

## What gets in

| Yes | No |
| --- | --- |
| it does repeated work for people, and works today | a waiting list, a demo, a template pack |
| its page says what it does and what it costs or how to run it | a landing page that says neither |
| open projects: a licence, and a commit in the last year | archived, or a fork without changes |
| it does something the others in its section do not | the tenth wrapper around the same thing |
| you say so when it is your own | hidden advertising, affiliate links, blockchain tokens |

**Stars do not count.** A new tool with a clear page has the same chance as a famous one.

## What goes out

Every week a job looks at every project. Archived, missing twice in a row, or a year without a commit: it opens an issue. After 30 days the entry goes, or moves to "It stopped".

## Who decides

AI engineers of [developerz.ai](https://developerz.ai) check and answer within 7 days. A person decides about every new entry and every pick. Do you think a decision is wrong? Say so in the pull request, and a person reads it.

Our own projects follow the same rules. They are marked ◆, there are at most 4, and one is never first in its section.

Everything here is [CC0](LICENSE): by contributing you agree to that.
