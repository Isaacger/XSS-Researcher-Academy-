# Testing Guide

_Last verified: 2026-12-19_

## Test layers

| Layer | Command | What it proves |
| --- | --- | --- |
| Node unit and integration | `npm test` | Route boundaries, headers, curriculum completeness, local links |
| Chromium behaviour | `npm run test:browser` | Real fragment parsing, event execution, safe sinks, responsive navigation |
| CI | GitHub Actions | Repeatable clean-checkout verification |

## Run locally

```bash
npm ci
npm test
npx playwright install chromium
npm run test:browser
```

On a minimal Linux system, Playwright may require operating-system packages:

```bash
npx playwright install --with-deps chromium
```

## Manual browser check

Automated tests do not replace visual inspection.

1. Start `npm start` and open `http://127.0.0.1:4173`.
2. Confirm there are no unexpected console errors or failed asset requests.
3. Run every parser example and compare the observed result with its expectation.
4. In the DOM lab, render the same payload through both sinks.
5. Verify the proof counter only changes for the HTML-parsing paths that create an event handler.
6. Inspect keyboard focus, mobile navigation, 375 px layout, and reduced-motion behaviour.
7. Stop the server when finished.

## Add a regression test

Write the smallest test that fails before a fix and passes after it. For browser claims, assert DOM structure and proof count, not only whether an element is visible. For safe paths, assert that no executable element was created.

Do not weaken an assertion to accommodate an unverified browser claim. First determine whether the application or the expected behaviour is wrong, then record the evidence.

## Intentional vulnerabilities

Security scanners may flag `innerHTML` and `'unsafe-inline'` in the lab. These are scoped teaching behaviours. A finding becomes a project security issue when it escapes the documented local boundary, not when it merely identifies the intentional exercise.
