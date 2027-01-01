# Stack

> established by the developerz.ai maintainer agent for the maintainers of this repository from what onboarding read and ran in this repo, then owned by
> its maintainers. Correct it in place; setup never overwrites a page that exists.

`.bun-version` pins Bun 1.5.0. `package.json` has no runtime dependencies and pins Bun types for development; `bun.lock` locks their resolution. `bunfig.toml` sets a seven-day install release age and scopes Bun test discovery to `test/`. `tsconfig.json` uses strict no-emit checks; `site/tsconfig.json` adds DOM types. Local setup and the full gate need no database or external credential.
