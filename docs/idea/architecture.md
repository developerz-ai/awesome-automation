# Architecture

> established by the developerz.ai maintainer agent for the maintainers of this repository from what onboarding read and ran in this repo, then owned by
> its maintainers. Correct it in place; setup never overwrites a page that exists.

`src/data.ts` loads and validates the YAML catalog. `scripts/build.ts` renders `README.md` and `llms.txt` from the catalog, the health snapshot and `docs/readme.template.md`. `scripts/health.ts` refreshes `data/status.json` independently of local builds. `scripts/site.ts` renders static HTML and bundles `site/app.ts` and `site/style.css`; the browser filters pre-rendered markup without a backend.
