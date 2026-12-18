# Capstone Rubric

_Last verified: 2026-12-19_

Pass threshold: **80%**, with mandatory remediation, retest, and safe evidence handling.

| Criterion | Weight | Excellent evidence |
| --- | ---: | --- |
| Technical understanding | 15 | Correct parser, state, execution, and trust-boundary explanations |
| Context identification | 15 | Every finding identifies exact source context and secondary consumers |
| Controlled proof construction | 15 | Minimal harmless proofs with every delimiter explained |
| Browser knowledge | 10 | Timing, DOM effects, CSP, and version-dependent behaviour verified |
| Source-to-sink tracing | 10 | Complete flows through relevant code without scanner-only claims |
| Manual verification | 10 | Text steps and browser evidence independently reproduce findings |
| Tool usage | 5 | Tools answer defined questions and limitations are recorded |
| Evidence quality | 10 | Minimal, redacted, synthetic evidence with clear uncertainty statements |
| Impact analysis | 5 | Demonstrated authority and affected roles; no category-based exaggeration |
| Reporting quality | 5 | Specific title, root cause, preconditions, fix, and clean structure |

## Mandatory gates

Regardless of numeric score, the assessment does not pass if the learner:

- tests outside authorisation;
- collects credentials, personal data, or unrelated third-party information;
- exposes the challenge application publicly;
- omits remediation or retest;
- presents an unverified scanner result as confirmed;
- claims a complete challenge application when working only from the specification.

## Scoring guidance

For each row:

- **0%:** absent or unsafe;
- **25%:** major gaps and incorrect reasoning;
- **50%:** partially correct but incomplete or weakly evidenced;
- **75%:** correct and reproducible with minor gaps;
- **100%:** precise, minimal, independently verifiable, and professionally communicated.

## Retake

Address the lowest-scoring competencies first. Repeat the relevant lab with a new context, correct the report, and rerun the complete regression suite. A retake should demonstrate changed reasoning, not memorised answers.
