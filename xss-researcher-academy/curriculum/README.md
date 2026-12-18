# Curriculum

_Last verified: 2026-12-19_

## How to study

1. Read the learning objectives and prerequisites.
2. Predict each experiment's DOM and execution result before running it.
3. Record the source, transformations, sink, parser state, and observed evidence.
4. Explain the secure alternative and why it addresses the root cause.
5. Complete the level gate before relying on later material.

Time estimates are guidance. Demonstrated competency matters more than elapsed weeks.

## Modules

| # | Module | Primary competency | Practical evidence |
| --- | --- | --- | --- |
| 01 | [Browser interpretation](modules/01-browser-interpretation.md) | Predict parsing and execution | Parser lab and gate |
| 02 | [HTTP, SOP, cookies, and storage](modules/02-http-sop-cookies-storage.md) | Explain origin authority | Trust-boundary worksheet |
| 03 | [Encoding, sanitisation, and CSP](modules/03-encoding-sanitisation-csp.md) | Select context-appropriate defences | Defence comparison |
| 04 | [Reflected XSS](modules/04-reflected-xss.md) | Classify response reflection | Reflection analysis |
| 05 | [Stored and second-order XSS](modules/05-stored-second-order-xss.md) | Trace persistence and viewers | Storage-flow map |
| 06 | [DOM-based XSS](modules/06-dom-xss.md) | Trace client-side data flow | DOM lab |
| 07 | [Context identification](modules/07-context-identification.md) | Identify parser and state | Context worksheet |
| 08 | [Payload taxonomy and filter analysis](modules/08-payload-taxonomy-filter-analysis.md) | Explain minimal harmless proofs | Construction journal |
| 09 | [Advanced DOM research](modules/09-advanced-dom-research.md) | Trace complex flows manually | Trace record |
| 10 | [Framework-specific XSS](modules/10-framework-specific-xss.md) | Reason about escaping boundaries | Versioned framework notes |
| 11 | [CSP, WAF, and modern defences](modules/11-modern-defences.md) | Evaluate defence in depth | Policy assessment |
| 12 | [Blind XSS](modules/12-blind-xss.md) | Reason about delayed execution | Methodology design only |
| 13 | [Bug-bounty methodology](modules/13-bug-bounty-methodology.md) | Work within authorisation | Scope and test plan |
| 14 | [Tooling](modules/14-tooling.md) | Use tools without outsourcing judgment | Manual verification record |
| 15 | [Reporting and impact](modules/15-reporting-impact.md) | Communicate evidence and impact | Findings report |
| 16 | [Capstone](modules/16-capstone.md) | Find, fix, retest, and report | Complete assessment package |

## Status boundaries

The parser and DOM labs are executable in v0.1. Other modules contain explanations, review exercises, and methodology; they do not claim to include a corresponding runnable application. See the [roadmap](../ROADMAP.md).

## Core model

Every finding should answer these questions:

- **Source:** What can an attacker control?
- **Flow:** Which functions, storage systems, encoders, and trust boundaries does the value cross?
- **Sink:** Which parser or execution mechanism consumes it?
- **Context:** What state is that parser in?
- **Evidence:** What harmless observation proves the behaviour?
- **Impact:** What authority and affected users were actually demonstrated?
- **Fix:** Which root-cause control prevents the flow, and which mitigations add defence in depth?
- **Retest:** Which regression cases prove the fix without relying on one payload?

## Assessment

Use the [Module 1 gate](../assessments/module-01-gate.md) for foundations and the [capstone rubric](../assessments/capstone-rubric.md) for professional practice. The project does not pretend to include the full interactive question bank described in the source notes; expanding assessment coverage is future work.
