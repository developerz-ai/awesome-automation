# Standards

> established by the developerz.ai maintainer agent for the maintainers of this repository from what onboarding read and ran in this repo, then owned by
> its maintainers. Correct it in place; setup never overwrites a page that exists.

| Rule | Check |
| --- | --- |
| Preserve formatting, lint cleanliness and strict TypeScript in the scripts and browser code. | `bin/check`: format, lint and both type checks; also run by `.githooks/pre-push` and `.github/workflows/ci.yml`. |
| Edit sources and regenerate both tracked pages, never hand-edit them. | `bun scripts/build.ts --check` compares `README.md` and `llms.txt` against the generated output. |
| Keep ordered picks, alphabetized remaining entries, valid source and licence fields, disclosed maintainer projects and live replacements. | `problems()` in `src/data.ts`, called by the build check and `test/list.test.ts`. |
| Preserve relative site links, HTML escaping and the distinction between a miss and no answer. | `test/list.test.ts` and the site build in `bin/check`. |
| Verify claims and licences, keep runtime dependencies out, and document human agreement for new entries or picks. | Review against `CONTRIBUTING.md` and `.dz/maintainer/reviewer.md`; factual and approval checks are not automated. |
