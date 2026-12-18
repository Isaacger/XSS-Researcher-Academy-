# Contributing

Thank you for improving the academy. Contributions should make browser behaviour clearer, experiments safer, or professional reporting more useful.

## Ground rules

1. Keep all offensive exercises local, isolated, and harmless.
2. Do not add credential theft, token collection, persistence, covert callbacks, targeting instructions for real services, or unauthorised exfiltration.
3. Pair every vulnerable example with an explanation and a secure alternative.
4. Cite a primary specification, official documentation, or reproducible browser evidence for behavioural claims.
5. Distinguish observed facts, version-dependent behaviour, and historical techniques.
6. Update tests and documentation in the same change.

## Set up

```bash
npm ci
npm test
npx playwright install chromium
npm run test:browser
```

Node.js 20 or later is required. The runtime lab has no third-party production dependencies.

## Content corrections

Use the **Content correction** issue form. Include:

- the file and section;
- the current claim;
- the corrected claim;
- an authoritative reference;
- browser and version, if the claim is implementation-dependent.

Test browser claims in a real engine. A scanner result, snippet, or recollection is not sufficient evidence. Record surprising outcomes in a minimal lab before changing the curriculum.

## Add an experiment

1. Start from an existing lab page and its external JavaScript module.
2. Use `window.__xssLabProof('unique-label')` as the execution proof.
3. Do not add network requests. Keep `connect-src 'none'` intact.
4. Provide the expected DOM and execution outcome before the learner runs the experiment.
5. Include a safe sink or remediation comparison.
6. Add Playwright coverage for both the vulnerable behaviour and its safe counterpart.
7. Verify desktop and mobile layouts, keyboard operation, and reduced motion.

## Documentation style

- Write in imperative, present tense for procedures.
- Define a term before relying on it.
- Prefer one complete example over a list of unexplained payloads.
- Label historical behaviour explicitly.
- Keep the root README concise and place deep material in `docs/` or `curriculum/`.
- Update the last-verified date when checking references or browser behaviour.

## Commit and pull requests

Use focused commits, for example:

```text
docs: correct fragment parsing explanation
test: cover textarea RCDATA behaviour
feat: add harmless postMessage lab
```

Pull requests must explain the learning outcome, evidence, tests run, and residual risk. Intentional vulnerabilities inside documented lab boundaries are not security defects; accidental exposure outside those boundaries is.
