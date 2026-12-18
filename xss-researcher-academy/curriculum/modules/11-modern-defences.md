# Module 11 — CSP, WAF, and Modern Defences

_Last verified: 2026-12-19_

## Objectives

- evaluate defence-in-depth controls without confusing them with root-cause fixes;
- assess CSP directives in relation to an actual application;
- explain Trusted Types policy risk;
- define a measured hardening and regression strategy.

## 1. Control layers

| Layer | Primary role | What it does not do |
| --- | --- | --- |
| Safe DOM APIs | Avoid parsing untrusted strings | Fix unsafe use elsewhere |
| Contextual output encoding | Keep data in the intended grammar | Sanitise intentional rich HTML |
| HTML sanitisation | Allow a controlled HTML subset | Make every URL or DOM use safe |
| CSP | Restrict execution, resources, framing, and connections | Repair the vulnerable sink |
| Trusted Types | Require typed values at protected sinks | Make a weak policy safe |
| WAF | Reduce some attack traffic | Provide contextual application encoding |
| HttpOnly cookies | Limit direct cookie reads | Prevent authenticated XSS actions |

## 2. CSP assessment

Read the effective policy from response headers and meta elements, then evaluate:

- whether `script-src` or an applicable fallback exists;
- inline script and handler allowances;
- nonce or hash design and response uniqueness;
- `strict-dynamic` interactions;
- allowed third-party hosts and application gadgets;
- `object-src`, `base-uri`, and `frame-ancestors`;
- `connect-src` and data-exfiltration constraints;
- report-only versus enforcing mode;
- Trusted Types directives and browser support.

Do not claim that the mere presence of `'unsafe-inline'` makes every policy irrelevant in every configuration. Analyse the complete policy and actual execution path.

Use report-only mode to discover breakage before enforcement, but do not mistake report-only telemetry for protection.

## 3. Trusted Types

With enforcement:

```http
Content-Security-Policy: require-trusted-types-for 'script'
```

Supported browsers require trusted values for protected sinks such as `innerHTML`. A policy can sanitize HTML:

```js
const policy = trustedTypes.createPolicy('rich-text', {
  createHTML: (value) => sanitizeWithReviewedPolicy(value),
});
output.innerHTML = policy.createHTML(userInput);
```

The policy is security-critical. A pass-through `createHTML: (value) => value` recreates the vulnerability with a typed wrapper.

Review policy names, creation restrictions, default policies, framework integrations, and unsupported-browser behaviour.

## 4. Sanitizer governance

A sanitizer is a dependency with a security maintenance lifecycle:

- pin exact versions;
- monitor advisories;
- test upgrades against bypass regressions;
- keep the allowlist minimal;
- test namespaces and URL handling;
- test serialise/reparse behaviour;
- avoid enabling dangerous configuration for convenience.

A version-specific bypass does not imply every current release is vulnerable. Record affected and fixed versions from authoritative advisories.

## 5. WAF evaluation

A WAF may block known patterns, rate-limit, or provide virtual patching. It can also produce false positives, false negatives, canonicalisation differences, and a false sense of safety.

For authorised testing, document both:

- application behaviour without the WAF in a controlled environment;
- deployed behaviour with the WAF.

Remediate the application even when a rule blocks the demonstrated request.

## 6. Supporting browser controls

- Subresource Integrity can detect unexpected changes in eligible external resources.
- `X-Content-Type-Options: nosniff` reduces MIME-sniffing ambiguity.
- `frame-ancestors` controls framing and clickjacking exposure.
- Referrer and permissions policies reduce unrelated data and feature exposure.
- Secure, HttpOnly, and SameSite cookie attributes address different transport and request risks.

None replaces output encoding or safe DOM design.

## Assessment exercise

Given a policy and a small application bundle, produce:

1. a directive inventory;
2. the specific execution paths blocked or allowed;
3. assumptions requiring browser verification;
4. root-cause code fixes;
5. CSP hardening changes;
6. regression and violation-monitoring plans.

## References

- [CSP Level 3](https://www.w3.org/TR/CSP3/)
- [Trusted Types](https://w3c.github.io/trusted-types/dist/spec/)
- [OWASP CSP Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html)
