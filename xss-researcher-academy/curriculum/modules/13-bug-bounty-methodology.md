# Module 13 — Bug-Bounty Methodology

_Last verified: 2026-12-19_

## Objectives

- convert programme rules into an explicit test plan;
- prioritise manually verifiable data flows;
- minimise data access and operational impact;
- produce reproducible evidence and a defensible severity assessment.

## 1. Authorisation first

Before testing, record the programme URL, policy version/date, in-scope assets, excluded assets, permitted automation, prohibited behaviour, disclosure rules, and safe-harbour terms.

Scope can change. Recheck the policy rather than rely on an old asset list. This course does not authorise testing any third-party target.

## 2. Test plan

For each authorised application area:

1. identify user roles and trust boundaries;
2. map input, storage, and rendering locations;
3. review client bundles for sources and sinks;
4. use benign markers to locate reflections and stored views;
5. classify each context;
6. choose the least invasive proof;
7. verify manually in a browser;
8. establish impact with owned test accounts and synthetic data;
9. document and clean up;
10. retest after remediation.

## 3. Discovery within scope

Asset and endpoint discovery can include application crawling, JavaScript review, public documentation, and permitted historical URL sources. Port scanning, broad enumeration, automated scanners, and high-rate fuzzing may be restricted or prohibited.

Do not assume a technique is allowed because a tool provides it. Translate programme rules into concrete rate, target, and data limits.

## 4. Manual verification

A scanner finding is a hypothesis. Confirm:

- attacker control of the source;
- the exact response or DOM context;
- transformations and sanitisation;
- execution in a real browser;
- required victim interaction;
- affected role and account preconditions;
- demonstrated authority and business impact.

Record failed attempts when they constrain impact or explain a mitigation. Do not inflate a report with theoretical chains that were not demonstrated.

## 5. Data minimisation

Use owned accounts and synthetic records. Stop at the minimum evidence needed to establish impact. Never access another user's private data, change real account settings, enumerate unrelated records, or retain sensitive information for a stronger screenshot.

Redact session identifiers, tokens, personal data, internal secrets, and unrelated customer information from requests and evidence.

## 6. Evidence package

Include:

- clear title and affected asset;
- vulnerability class and root cause;
- preconditions and victim interaction;
- exact reproduction steps;
- harmless proof and browser/version;
- minimal HTTP or DOM evidence;
- affected roles and demonstrated impact;
- severity rationale with any requested vector;
- remediation and regression suggestions;
- cleanup performed and remaining uncertainties.

Use the [finding template](../../templates/finding-report.md).

## 7. Common quality failures

- reporting reflection without execution;
- calling every XSS critical;
- assuming cookie theft despite HttpOnly;
- treating CORS as the root cause of same-origin XSS;
- omitting authentication or interaction requirements;
- submitting only a video without reproducible text;
- using sensitive data to demonstrate impact;
- reporting a WAF block as proof that the underlying application is safe;
- failing to distinguish self-XSS from a remotely deliverable flow.

## 8. Triage communication

Answer clarifying questions concisely. Supply additional evidence without expanding testing beyond scope. If a claim was wrong, correct it explicitly. A smaller accurate report is more valuable than a larger speculative one.

## References

- [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)
- [Project safety and ethics](../../docs/safety-and-ethics.md)
- [Reporting module](15-reporting-impact.md)
