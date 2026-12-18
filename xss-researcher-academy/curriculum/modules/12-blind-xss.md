# Module 12 — Blind XSS

_Last verified: 2026-12-19_

## Objectives

- explain delayed execution in a viewer the submitter cannot observe;
- design a data-minimising methodology for owned or authorised environments;
- distinguish callback evidence from demonstrated privilege impact;
- avoid sensitive-data collection and uncontrolled third-party exposure.

## 1. Mechanism

Blind XSS is stored input executed in a later or separate context, often an administrative viewer, support console, or internal tool.

```text
Controlled submission
  → persistence
  → privileged viewer opens the record
  → active content executes
  → a minimal interaction confirms the execution path
```

The defining research challenge is lack of immediate visibility, not permission to collect sensitive information.

## 2. Ethical boundary

The academy does not provide an Internet-facing callback service. Build callback exercises only inside infrastructure you own or where the programme explicitly permits them.

Never include cookies, tokens, personal data, page content, screenshots, keystrokes, or environment fingerprints in a proof. Use a random test identifier and nothing more.

Do not place active content into an unknown third-party support, logging, or analytics workflow. Real staff should not become unwitting test participants.

## 3. Methodology design

For an authorised lab:

1. Identify the permitted submission fields and viewer roles.
2. Use a unique non-sensitive identifier per experiment.
3. Use a receiver under your control with minimal logs.
4. Restrict retention and access to the evidence.
5. Record submission and callback timestamps.
6. Correlate the identifier with the exact field and viewer.
7. Confirm the execution context with owned test accounts.
8. Delete test records and callback logs as required.

## 4. What a callback proves

A minimal callback may prove that a resource loaded or script executed in some browser context. It does not automatically prove:

- the viewer was an administrator;
- a particular tenant or account was affected;
- session cookies were readable;
- sensitive actions were available;
- persistence beyond the observed record;
- the maximum plausible business impact.

Use synthetic accounts and controlled viewer sessions to establish those facts without collecting real data.

## 5. Evidence record

```text
Authorisation reference:
Submission identifier:
Submitted field and timestamp:
Viewer used for verification:
Callback identifier and timestamp:
Request metadata necessary for correlation:
Sensitive fields collected: none
Observed origin/context, if deliberately logged:
Affected synthetic role:
Data and record cleanup:
Residual uncertainty:
```

Avoid logging full headers unless they are necessary and approved; they may contain personal or session data.

## 6. Remediation

- encode stored plain text in every viewer;
- use safe DOM APIs in administrative interfaces;
- sanitize intentional rich content with a maintained allowlist;
- treat log and analytics values as untrusted;
- apply least privilege to internal tools;
- use CSP as defence in depth;
- test submission and every viewer as separate regression cases.

## Review exercise

A callback arrives three days after a test submission. Write five conclusions that are **not** justified by that event alone, then design an owned test-account workflow that would establish the affected role and authority without exfiltrating real data.

## References

- [OWASP XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- [Project safety and ethics](../../docs/safety-and-ethics.md)
