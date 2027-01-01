# Data model

> established by the developerz.ai maintainer agent for the maintainers of this repository from what onboarding read and ran in this repo, then owned by
> its maintainers. Correct it in place; setup never overwrites a page that exists.

`data/sections.yml` defines order, job prompts and cross-references by entry name. `src/data.ts` loads each section’s YAML by ID. An entry has a name, source link, licence and short description, with optional hosting, free-plan and editorial metadata. `data/stopped.yml` records the reason, month and live replacement names. `data/status.json` stores the last check date and observations keyed by repository or URL, including last commit date, archived state and consecutive misses.
