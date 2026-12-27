# Tests

`npm run check` type-checks, builds, then runs everything here.

- `site.test.mjs` starts the production build and crawls it: every sitemap page, every internal link, structured data, and the lead API. Needs `npm run build` first. Set `BASE_URL` to crawl another copy of the site.
- `copy-rules.test.mjs` checks the wording rules for the site's copy.
- `releases.test.mjs` checks the release schedule: real pages only, never more than one a day.
- `fit-check.test.mjs` and `attribution.test.mjs` cover scoring and lead sources.
