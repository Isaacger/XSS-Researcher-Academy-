# Module 4 — Reflected XSS

_Last verified: 2026-12-19_

## Objectives

- identify reflection points and their exact output contexts;
- distinguish response reflection from DOM-only processing;
- construct the smallest harmless proof appropriate to a lab context;
- recommend root-cause remediation and regression tests.

## 1. Mechanism

Reflected XSS occurs when request-controlled data is included in an immediate response and interpreted as active content without appropriate handling.

```text
Crafted request
  → application reads parameter
  → response template inserts value
  → browser parses response
  → active content executes in the application origin
```

The victim commonly needs to follow a crafted link or submit a request. That interaction affects severity but does not change the root cause.

## 2. Reflection analysis workflow

1. Send a unique, benign marker such as `reflection-7f3a`.
2. Search the raw response for every occurrence.
3. Record whether each occurrence is encoded and how.
4. Identify the surrounding grammar and parser state.
5. Trace later JavaScript consumption before choosing a proof.
6. Make the smallest structural change that confirms the context.
7. Verify harmless execution in a real browser inside an authorised lab.
8. Test the secure fix with multiple context-appropriate regression cases.

Do not start with a long payload list. Start with evidence.

## 3. Context examples

The examples below use `console.log('lab-proof')` as a harmless proof and belong only in local or authorised labs.

### HTML data context

```html
<h1>Results for USER_INPUT</h1>
```

Structural probe:

```html
<b>lab-marker</b>
```

If markup is intentionally interpreted in the lab, an event-driven image can prove execution. The fix for plain text is HTML output encoding or a text-only DOM sink.

### Double-quoted attribute

```html
<input value="USER_INPUT">
```

The relevant delimiter is `"`. A structural probe tests whether a new benign attribute appears. Do not transfer a single-quote breakout from another context.

Secure handling uses quoted attributes and correct attribute encoding, or DOM property assignment that does not parse markup.

### JavaScript string in document source

```html
<script>
  const query = "USER_INPUT";
</script>
```

HTML tags are not the primary injection grammar here. The JavaScript string and the surrounding HTML script-data state both matter. A literal `</script>` can terminate the outer script element even when it appears inside a JavaScript string.

The preferred fix is not hand-built JavaScript escaping. Move data into JSON with safe serialisation, a data attribute with correct encoding, or a separate endpoint, and avoid inline executable templates.

### RCDATA context

```html
<textarea>USER_INPUT</textarea>
```

An appropriate `</textarea>` end tag can close the document-parser element. Encoding markup-significant characters for RCDATA prevents this structural escape.

## 4. Failure analysis

| Observation | Likely next question |
| --- | --- |
| Marker appears as `&lt;` | Is this final encoding, or does another consumer decode and reuse it? |
| Marker appears only in JavaScript | Which string/comment state and HTML script-data rules apply? |
| Marker appears in a JSON response | Where is the JSON consumed? |
| DOM changes but no execution | Did the chosen sink or CSP block the proof? |
| Scanner reports XSS | Can you reproduce the exact flow manually in a browser? |
| Payload works only without CSP | Distinguish injection from execution mitigation in the report |

## 5. Remediation

- Use autoescaped templates for plain text.
- Encode for the precise output context.
- Avoid inline JavaScript containing dynamic values.
- Validate URLs and permit only expected schemes.
- Use safe DOM APIs in client rendering.
- Add strict CSP as defence in depth.
- Add tests for quotes, ampersands, angle brackets, matching end tags, and nested contexts.

## Review exercise

Given:

```html
<div data-search="USER_INPUT"></div>
<script src="/assets/read-search.js"></script>
```

Explain what you must inspect in `read-search.js` before classifying exploitability. Then describe why encoding for HTML attributes alone may not protect every later DOM use.

## References

- [PortSwigger — Reflected XSS](https://portswigger.net/web-security/cross-site-scripting/reflected)
- [OWASP XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
