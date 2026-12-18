# Module 15 — Reporting and Impact

_Last verified: 2026-12-19_

## Objectives

- write a report that another person can reproduce without guesswork;
- distinguish code execution from demonstrated security impact;
- justify severity from evidence rather than XSS category;
- provide actionable remediation and retest criteria.

## 1. Report structure

Use this order:

1. specific title;
2. concise summary;
3. affected asset, parameter, and role;
4. classification and root cause;
5. preconditions and user interaction;
6. numbered reproduction steps;
7. harmless proof and evidence;
8. demonstrated impact and affected users;
9. severity rationale;
10. remediation;
11. retest criteria;
12. references and cleanup notes.

Start from the [finding template](../../templates/finding-report.md).

## 2. Titles that communicate

Weak:

```text
Critical XSS found
```

Better:

```text
Stored XSS in moderation dashboard via unescaped support-ticket subject
```

The better title identifies persistence, location, affected surface, and root cause.

## 3. Execution is not impact

An alert, console message, or local counter proves execution. Impact requires evidence about authority:

- which synthetic victim role was affected;
- which same-origin data was demonstrably readable;
- which state-changing action was available;
- whether a session or token was actually accessible;
- whether a privilege or tenant boundary was crossed;
- what victim interaction was required.

Do not collect real sensitive data to prove these points. Use test accounts and synthetic records.

## 4. Demonstrated versus theoretical impact

Use separate statements:

> **Demonstrated:** Script executed in the owned moderator test account when viewing a ticket. The test script submitted a harmless update to a dedicated synthetic ticket.

> **Not demonstrated:** Access to other tenants, persistent administrator takeover, or availability impact.

This distinction helps triagers trust the report.

## 5. Severity

Reflected, stored, DOM, and blind describe mechanics, not fixed scores. Evaluate:

- attack preconditions and complexity;
- required privileges and user interaction;
- affected scope and security authority;
- confidentiality, integrity, and availability consequences;
- exploit delivery and persistence;
- programme-specific severity rules.

When CVSS is requested, use the current FIRST specification and calculator, include the full vector, and explain each chosen metric. Do not copy a generic “stored XSS = high/critical” score.

## 6. Evidence quality

Good evidence includes:

- exact request or source value;
- response or DOM before and after the sink;
- browser and version;
- minimal screenshot or recording with redaction;
- relevant CSP and cookie facts when impact depends on them;
- a statement of what the evidence does and does not prove.

A video alone is not a substitute for text steps. An HTTP request alone is not proof of browser execution.

## 7. Remediation quality

Weak:

```text
Filter <script> and onerror.
```

Better:

```text
Render the ticket subject with textContent in the moderation component. Keep rich HTML disabled for this field. Add a regression test containing angle brackets, quotes, ampersands, and a matching textarea end tag where relevant. Deploy a nonce-based CSP as defence in depth.
```

Address every affected renderer and preserve legitimate characters.

## 8. Retest

Retest:

- the original harmless proof;
- nearby contexts and alternate roles;
- direct API and client-side paths;
- encoded and malformed variants justified by the parser model;
- ordinary benign input to detect over-filtering;
- every renderer identified during remediation.

Use the [remediation and retest template](../../templates/remediation-retest.md).

## References

- [FIRST CVSS v4.0](https://www.first.org/cvss/v4.0/specification-document)
- [CWE-79](https://cwe.mitre.org/data/definitions/79.html)
- [OWASP XSS Prevention](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
