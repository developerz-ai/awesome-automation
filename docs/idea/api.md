# API

> established by the developerz.ai maintainer agent for the maintainers of this repository from what onboarding read and ran in this repo, then owned by
> its maintainers. Correct it in place; setup never overwrites a page that exists.

The catalog is static; `site/app.ts` reads the rendered markup and preserves the search term as the `q` URL parameter. The separate health command in `scripts/health.ts` reads repository archive and commit metadata through GitHub GraphQL via `gh`, or checks the website if no repository is listed. Website HTTP 404 or 410 counts as missing; a network error is not a miss.
