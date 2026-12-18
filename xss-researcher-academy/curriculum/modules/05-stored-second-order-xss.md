# Module 5 — Stored and Second-Order XSS

_Last verified: 2026-12-19_

## Objectives

- trace untrusted data from submission through persistence to every renderer;
- distinguish stored, second-order, and blind delivery;
- assess affected roles without accessing real user data;
- design fixes and regression tests across all output contexts.

## 1. Mechanism

Stored XSS occurs when attacker-controlled data is persisted and later rendered as active content.

```text
Submission
  → validation and storage
  → later query or job
  → one or more views
  → browser interprets the value as active content
```

Persistence can exist in a database, cache, search index, file, message queue, log, analytics record, or derived notification.

Stored delivery often increases exposure because a victim may only need to visit an ordinary page. Severity still depends on preconditions, roles, reach, and demonstrated authority.

## 2. Storage points to map

- profiles, display names, biographies, and website URLs;
- comments, reviews, messages, and support tickets;
- filenames and document metadata;
- notification and activity-feed text;
- administrator log viewers;
- error and audit records;
- rich-text fields and imported content;
- search history and derived suggestions;
- integration data from another trusted system.

A single field can have multiple output contexts. A profile name might appear in HTML text, an avatar `alt` attribute, an email template, an administrative table, a CSV export, and client-side JavaScript.

## 3. Second-order flow

Second-order XSS emphasises separation between the input and dangerous output:

```text
User submits support-ticket subject
  → ticket service stores the value
  → moderation service reads it later
  → administrator dashboard uses an unsafe HTML sink
```

Testing only the submission response misses the issue. Build a data-flow inventory and follow each read path.

## 4. Methodology

1. Create a test-only record with a unique benign marker.
2. Enumerate every location where the marker appears.
3. Include other test roles you are authorised to use.
4. Inspect delayed jobs, notifications, exports, and moderation views.
5. Record encoding and context separately for each occurrence.
6. Use the least invasive harmless proof in a local or authorised lab.
7. Remove test records according to programme rules.
8. Retest every renderer after remediation.

Do not submit active proofs to shared third-party queues or wait for an unknown administrator to open them. Use owned accounts and controlled viewers.

## 5. Impact analysis

Demonstrate with synthetic accounts and data:

- which role can trigger the render;
- which role is affected;
- whether persistence crosses sessions or tenants;
- whether an ordinary visit is sufficient;
- which authenticated actions or readable data are actually available;
- whether the issue crosses a privilege or tenant boundary.

“Admin XSS” is not a severity justification by itself. Explain the authority boundary.

## 6. Remediation

Fix at every unsafe consumer, not only the original form:

- encode plain text for each output context;
- use text-only DOM properties;
- sanitize intentional rich HTML with a maintained allowlist policy;
- validate URL schemes at use time;
- treat integrations and internal dashboards as untrusted-data consumers;
- add strict CSP as defence in depth;
- add regression tests for every rendering path.

Input filtering alone cannot know all future output contexts. Preserve the original business value where possible and encode at the sink.

## Review exercise

A comment is safely encoded on the public post page but rendered through `innerHTML` in a mobile application webview and an internal moderation dashboard. Classify the flows and explain why fixing only the submission form or public template is incomplete.

## References

- [PortSwigger — Stored XSS](https://portswigger.net/web-security/cross-site-scripting/stored)
- [OWASP XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
