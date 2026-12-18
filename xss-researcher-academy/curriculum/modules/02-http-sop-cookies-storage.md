# Module 2 — HTTP, SOP, Cookies, and Storage

_Last verified: 2026-12-19_

## Objectives

- explain an origin and the authority XSS inherits;
- distinguish SOP, CORS, CSRF, and XSS;
- assess cookie and browser-storage exposure without relying on cookie theft;
- map attacker-controlled inputs across server and browser trust boundaries.

## 1. HTTP inputs and outputs

Attacker-controlled data can arrive through query strings, paths, fragments, form bodies, JSON, headers, cookies, file metadata, and stored records. Fragments are handled by the browser and are not normally sent in the HTTP request target.

For every reflection, capture:

- request method and URL;
- parameter location and encoding;
- response content type;
- exact surrounding response bytes;
- later client-side transformations;
- relevant CSP and cookie attributes.

A JSON response is not automatically an XSS sink. Risk appears when another consumer interprets the value as HTML, code, a dangerous URL, or another active grammar.

## 2. Origin and Same-Origin Policy

An origin is defined by **scheme, host, and port**. For example, these are different origins:

```text
https://app.example:443
http://app.example:443
https://api.example:443
https://app.example:8443
```

SOP restricts cross-origin reads and access between browsing contexts. It does not prevent every cross-origin request or navigation, and it is not an output-encoding control.

When script executes in an application's origin, it can generally act with the authority available to that page: read accessible DOM content, call same-origin endpoints, and use ambient credentials subject to browser rules.

## 3. CORS and XSS

Cross-Origin Resource Sharing lets a server permit specified cross-origin reads. Important rules include:

- validate allowed origins rather than reflect arbitrary `Origin` values;
- do not treat `null` as a universal safe origin;
- remember that `Access-Control-Allow-Origin: *` is not compatible with credentialed response access;
- audit allowed methods, headers, and exposed response headers.

Same-origin requests made by injected script are not authorised by CORS. Cross-origin requests remain subject to browser and server cross-origin controls. “XSS bypasses all CORS” is therefore too broad.

## 4. Cookies

| Attribute | Primary purpose | XSS relevance |
| --- | --- | --- |
| `HttpOnly` | Prevent JavaScript cookie reads | Reduces direct cookie theft, not authenticated actions |
| `Secure` | Send only over secure transport | Protects transport, not script execution |
| `SameSite=Strict` | Restrict cross-site sending | Primarily CSRF-related; not an XSS fix |
| `SameSite=Lax` | Allow limited top-level cross-site cases | Primarily CSRF-related |
| `SameSite=None` | Permit cross-site sending with `Secure` | Requires careful embedding and CSRF review |
| `Domain` | Share with a domain and subdomains | Increases cookie visibility across hosts |
| `Path` | Limit request paths that carry the cookie | Not a robust script-access security boundary |

A host-only cookie differs from a `Domain` cookie. Do not assume every subdomain can read every parent-domain cookie. Assess actual scope and attributes.

## 5. Browser storage

| Storage | JavaScript access | Persistence | Typical concern |
| --- | --- | --- | --- |
| `localStorage` | Origin scripts | Until cleared | Long-lived tokens or sensitive cached data |
| `sessionStorage` | Origin scripts in the tab context | Tab/session lifetime | Sensitive session data |
| IndexedDB | Origin scripts | Until cleared | Structured application data |
| Cache Storage | Origin scripts/service workers | Until cleared | Cached responses and offline data |

Do not present localStorage tokens as universally worse or better than cookies. Compare token lifetime, audience, rotation, XSS exposure, CSRF exposure, transport, and application architecture.

## 6. Trust-boundary worksheet

For a search feature, map:

```text
URL parameter
  → server parser and validation
  → template context
  → response HTML
  → HTML tokenizer
  → DOM
  → later JavaScript transformations
```

For a stored comment, extend the map through the database, every renderer, every role, exports, emails, and moderation views.

## Defensive review

1. Encode at the final output context.
2. Keep sensitive cookies `HttpOnly`, `Secure`, and appropriately `SameSite`.
3. Minimise sensitive data available to browser JavaScript.
4. Use explicit CORS allowlists.
5. Treat XSS as an origin-authority problem even when cookies cannot be read.

## Review exercise

Explain why each statement is incomplete:

- “The session cookie is HttpOnly, so the XSS has no account impact.”
- “CORS blocks injected JavaScript from calling the application's API.”
- “The cookie path is `/admin`, so JavaScript on `/profile` provides a strong isolation boundary.”
- “The payload is only in the fragment, so the server log can disprove DOM XSS.”

## References

- [WHATWG origin model](https://html.spec.whatwg.org/multipage/browsers.html#origin)
- [WHATWG Fetch and CORS](https://fetch.spec.whatwg.org/)
- [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
