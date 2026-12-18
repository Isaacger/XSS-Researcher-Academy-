# Module 3 — Encoding, Sanitisation, and CSP

_Last verified: 2026-12-19_

## Objectives

- distinguish encoding, decoding, validation, and sanitisation;
- choose a defence for the final output context;
- read a basic CSP without treating it as an XSS cure;
- identify why parser differentials undermine hand-written filters.

## 1. Encoding layers

| Representation | Typical consumer | Example |
| --- | --- | --- |
| HTML character references | HTML tokenizer in data, RCDATA, and attribute states | `&lt;` |
| Percent encoding | URL or form decoding | `%3C` |
| JavaScript string escapes | JavaScript lexer inside a string literal | `\u003c` |
| Base64 | Application decoder | Application-specific |
| Nested encodings | Multiple consumers in sequence | Must be traced per layer |

An encoding matters only when its decoder and the subsequent consumer are understood. `%3C` in HTML text is not automatically decoded by the HTML tokenizer. `&lt;` in script data is not decoded as an HTML entity.

Avoid ad hoc “decode until stable” pipelines. Repeated decoding can change validation meaning and create discrepancies between components.

## 2. Output encoding

Output encoding converts data into a safe representation for a **specific output context**.

```js
// Plain text in a DOM element
output.textContent = userValue;
```

For server templates, use the engine's default escaped interpolation and keep autoescaping enabled. Do not apply one generic `escape()` result to HTML text, JavaScript source, CSS, URLs, and event handlers as if the contexts were interchangeable.

Encoding should happen near the sink, after the output context is known. Premature encoding can corrupt data and still miss the actual consumer.

## 3. Validation

Validation checks that input matches expected business structure. Use allowlists for identifiers, enums, lengths, numeric ranges, and structured fields.

Validation is useful but does not replace output encoding. A display name may legitimately contain quotes or ampersands; rejecting all such characters is not a general XSS strategy.

## 4. Sanitisation

Sanitisation parses untrusted rich HTML, applies an allowlist policy, and serialises an acceptable subset. Use it when rendering user-supplied HTML is a product requirement.

A robust approach requires:

- a maintained, well-reviewed sanitizer;
- a pinned and updated version;
- an explicit allowlist;
- URL and namespace handling;
- tests for parser differentials and mutation behaviour;
- safe placement of the sanitized result;
- defence in depth such as CSP.

This is not sanitisation:

```js
const unsafe = value.replace(/<script/gi, '');
output.innerHTML = unsafe;
```

It neither parses HTML nor handles event handlers, malformed markup, namespaces, URLs, or parser recovery.

## 5. Content Security Policy

Example defence-in-depth policy shape:

```http
Content-Security-Policy: default-src 'self'; script-src 'self' 'nonce-RANDOM_PER_RESPONSE'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'
```

Important directives include:

| Directive | Purpose |
| --- | --- |
| `default-src` | Fallback for several resource types |
| `script-src` | Script sources and inline-script allowances |
| `object-src` | Legacy plugin content; commonly `'none'` |
| `base-uri` | Allowed `base` URLs; commonly `'none'` or tightly scoped |
| `frame-ancestors` | Which ancestors may frame the page |
| `require-trusted-types-for 'script'` | Enforces Trusted Types on protected DOM sinks where supported |

Avoid `'unsafe-inline'` and `'unsafe-eval'` in production policies unless an explicitly reviewed compatibility requirement leaves no alternative. Nonces must be unpredictable and unique per response; a hard-coded demonstration nonce is not a production design.

CSP can limit execution and exfiltration paths, but it does not repair an unsafe sink. Evaluate the complete policy, application gadgets, browser support, and reporting evidence.

## 6. Defence-selection exercise

For each requirement, select the primary control:

1. Render a user's display name in a heading.
2. Render a limited rich-text comment with bold and links.
3. Store a numeric role identifier.
4. Insert a JSON value into a server-generated script block.
5. Reduce the impact of a future DOM XSS regression.

Then identify one way the wrong contextual control could fail.

## References

- [OWASP XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- [OWASP DOM-based XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html)
- [OWASP CSP Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html)
- [W3C Trusted Types](https://w3c.github.io/trusted-types/dist/spec/)
