# Safety and Ethics

_Last verified: 2026-12-19_

## The training contract

Use this repository to understand and prevent XSS. All practical exercises must run in this local lab, another intentionally vulnerable application you own, or a target covered by explicit written authorisation.

Reading about a technique does not grant permission to use it. Programme scope and rules of engagement always take precedence over a course example.

## Approved execution proofs

The included proofs call `window.__xssLabProof()` and update a counter. They demonstrate that an attacker-controlled string reached an executable browser state without causing harm.

Acceptable alternatives in your own lab include:

- `console.log('xss-lab-proof')`;
- changing a dedicated marker element's text;
- incrementing an in-memory counter;
- sending a request to a receiver you own when a blind-XSS module explicitly requires it and sensitive data is excluded.

Do not read cookies, tokens, personal data, page contents, or browser storage to make a proof look more severe. Impact can be established with test accounts, synthetic data, and an explanation of the reachable authority.

## Local containment

The included server:

- binds to `127.0.0.1` by default;
- serves only explicitly listed HTML and asset routes;
- accepts only `GET` and `HEAD`;
- sets `connect-src 'none'` in every lab page;
- disables object content, base elements, framing, and form submission through CSP;
- stores no submitted data and includes no analytics.

The parser and DOM pages deliberately include `'unsafe-inline'` so event-handler experiments can run. That directive is not a production recommendation.

## Authorised testing outside the lab

Before testing another system, record:

1. the exact assets and organisations in scope;
2. permitted techniques, automation limits, and testing windows;
3. prohibited actions such as denial of service or social engineering;
4. data-minimisation and evidence-handling requirements;
5. the required disclosure channel and safe-harbour conditions.

Stop when a test could affect real users, persistent data, availability, or another tenant. Use the least invasive proof that establishes the issue. Never pivot, enumerate unrelated data, or access another account to increase impact.

## Reporting and disclosure

Provide reproducible evidence, affected roles, preconditions, root cause, and a practical fix. Distinguish demonstrated impact from plausible impact. Redact secrets and third-party data from screenshots, requests, and logs.

Follow the programme's disclosure policy. Do not publicly release technical details, evidence, or callback data before permission.

## Teaching contributions

Every new offensive example must include:

- its learning objective;
- its trust boundary and parser context;
- a harmless proof;
- the reason it works;
- the reason a safe alternative prevents it;
- cleanup or reset instructions;
- automated regression coverage where practical.
