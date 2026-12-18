# XSS Researcher Academy

![XSS Researcher Academy — browser mechanics, safe labs, professional reporting](assets/social-preview.png)

A documentation-first, beginner-to-advanced curriculum for understanding cross-site scripting through browser mechanics, source-to-sink analysis, controlled experiments, remediation, and professional reporting.

> **Safety boundary:** This repository contains deliberately vulnerable training code. Run it only on your own machine or in an isolated environment you own. Never expose the lab to the public internet, and never use course techniques against a system without explicit authorisation.

## What is included

- **16 structured modules** across five competency levels, adapted from the supplied training notes.
- **Two working browser laboratories** covering fragment parsing and DOM source-to-sink flows.
- **Harmless execution proofs** that update an in-page counter—no credential access, storage reads, telemetry, or callbacks.
- **Content corrections** that resolve inaccuracies and contradictions in the original notes.
- **Assessments and professional templates** for gate checks, findings, remediation, retesting, and research journals.
- **Automated tests** for server boundaries, documentation integrity, and real Chromium behaviour.
- **Local-only serving defaults** with an explicit route allowlist and restrictive security headers.

The first release is intentionally honest about scope: Modules 1–16 are structured learning material; only the parser and DOM labs are executable in this release. Server-side reflected, stored, second-order, and blind XSS labs are planned in the [roadmap](ROADMAP.md).

## Quickstart

### Prerequisites

- Node.js 20 or later
- A current Chromium-based browser for manual exploration
- Git for contributing

### Run the local labs

```bash
cd xss-researcher-academy
npm ci
npm start
```

Open **http://127.0.0.1:4173**. Stop the server with `Ctrl+C`.

The server binds to `127.0.0.1` by default. Do not change `HOST` to expose the lab on a shared or public interface. The experiment pages permit inline event handlers so learners can observe XSS behaviour; their CSP sets `connect-src 'none'` to prevent browser callbacks.

### Run verification

```bash
npm test
npx playwright install chromium
npm run test:browser
```

Expected result: all unit, content, HTTP boundary, and browser tests pass. See the [testing guide](docs/testing.md) for CI and troubleshooting.

## Learning path

| Level | Modules | Focus | Advancement gate |
| --- | --- | --- | --- |
| Foundations | [01](curriculum/modules/01-browser-interpretation.md)–[03](curriculum/modules/03-encoding-sanitisation-csp.md) | Browser parsing, origin model, encoding, defences | Explain parser state and encoding behaviour |
| Classification | [04](curriculum/modules/04-reflected-xss.md)–[07](curriculum/modules/07-context-identification.md) | Reflected, stored, DOM, context analysis | Classify and explain a complete data flow |
| Construction | [08](curriculum/modules/08-payload-taxonomy-filter-analysis.md)–[09](curriculum/modules/09-advanced-dom-research.md) | Controlled proof construction and DOM research | Trace and verify without scanner-only claims |
| Research | [10](curriculum/modules/10-framework-specific-xss.md)–[14](curriculum/modules/14-tooling.md) | Frameworks, modern defences, blind XSS, methodology, tools | Reproduce manually and document limitations |
| Professional practice | [15](curriculum/modules/15-reporting-impact.md)–[16](curriculum/modules/16-capstone.md) | Reporting, impact, remediation, capstone | Deliver evidence, fixes, and a clean retest |

Start with the [curriculum guide](curriculum/README.md), then complete the [Module 1 gate](assessments/module-01-gate.md) before treating later payload material as a practical exercise.

## Repository map

```text
.
├── .github/                 # CI, issue forms, and pull-request checklist
├── assessments/             # Gate assessment and capstone rubric
├── assets/                  # Local lab assets, fonts, and repository artwork
├── curriculum/modules/      # Canonical 16-module curriculum
├── docs/                    # Safety, architecture, references, and corrections
├── labs/                    # Browser-only training workbench
├── templates/               # Finding, remediation, retest, and journal templates
├── tests/                   # Node and Playwright verification
├── package.json
└── server.mjs               # Local-only static lab server
```

## Documentation

- [Safety and ethics](docs/safety-and-ethics.md)
- [Lab architecture](docs/architecture.md)
- [Content review and corrections](docs/content-review.md)
- [Authoritative references](docs/references.md)
- [Contributing](CONTRIBUTING.md)
- [Security policy](SECURITY.md)
- [Changelog](CHANGELOG.md)

## Publish your own GitHub repository

Review the files and choose your visibility before publishing. A private repository is recommended while you customise the course.

```bash
git init
git add .
git commit -m "feat: establish XSS researcher academy"
git branch -M main
gh repo create xss-researcher-academy --private --source=. --remote=origin --push
```

Do not enable GitHub Pages for the lab. The project intentionally has no public-deployment workflow; see [ADR 0001](docs/adr/0001-local-only-training-lab.md).

## Licence

Code and original educational material in this repository are available under the [MIT Licence](LICENSE). Bundled fonts retain their SIL Open Font Licences; see [CREDITS.md](CREDITS.md).
