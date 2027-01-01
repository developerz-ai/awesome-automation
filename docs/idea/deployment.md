# Deployment

> established by the developerz.ai maintainer agent for the maintainers of this repository from what onboarding read and ran in this repo, then owned by
> its maintainers. Correct it in place; setup never overwrites a page that exists.

`.github/workflows/pages.yml` checks out main, builds with `bun run site`, and uploads the static output to GitHub Pages. It runs on relevant main pushes, after the weekly workflow completes, and on manual dispatch. `.github/workflows/weekly.yml` runs Monday at 05:41 UTC, refreshes health and generated docs, runs the gate and maintains one attention issue. Local preview returned HTTP 200-class success; the live health and Pages workflows were inspected, not run.
