# Changelog

All notable changes are documented here. The project follows [Semantic Versioning](https://semver.org/).

## [0.1.0] - 2026-12-19

### Added

- Reorganised the supplied notes into a canonical 16-module, five-level curriculum.
- Added a local-only HTML fragment parsing lab with six observable experiments.
- Added a DOM `location.hash` source-to-sink lab with vulnerable and safe rendering paths.
- Added harmless in-page execution proofs and restrictive browser network policy.
- Added gate assessment, capstone rubric, reporting, remediation, retest, and journal templates.
- Added Node HTTP/content tests and Chromium browser tests.
- Added GitHub issue forms, pull-request checklist, CI workflow, security policy, and contributor guidance.
- Added repository artwork and locally bundled Geist and JetBrains Mono fonts.

### Corrected

- Clarified that character-reference decoding does not re-tokenise decoded `<` as markup.
- Distinguished `document.write()` during parsing from its behaviour after document load.
- Distinguished textarea fragment parsing from server reflection into document markup.
- Removed fixed severity assumptions and version-uncertain framework claims.
- Refined descriptions of CSP, CORS, cookie attributes, and innerHTML script behaviour.
