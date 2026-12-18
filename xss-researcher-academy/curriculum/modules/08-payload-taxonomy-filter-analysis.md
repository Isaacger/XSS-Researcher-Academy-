# Module 8 — Payload Taxonomy and Filter Analysis

_Last verified: 2026-12-19_

## Objectives

- organise proofs by context and execution mechanism rather than collect strings;
- explain the purpose of every delimiter in a lab proof;
- analyse a filter's actual transformation instead of guessing;
- turn every successful lab proof into a remediation and regression case.

## 1. Taxonomy

A useful taxonomy has at least five dimensions:

1. **Injection context:** HTML data, attribute, RCDATA, script, URL, CSS, SVG/MathML.
2. **Execution mechanism:** event handler, script element, code evaluation, navigation, dynamic script creation.
3. **Encoding layer:** HTML references, percent encoding, JavaScript escapes, application decoding.
4. **Persistence and delivery:** reflected, stored, DOM, second-order, blind.
5. **Controls:** output encoding, sanitizer, CSP, Trusted Types, framework escaping.

A proof is meaningful only relative to those dimensions.

## 2. Minimal harmless proofs

The academy uses:

```js
window.__xssLabProof('context-label')
```

The function increments a local counter. In an external training application, use an equally non-sensitive marker approved by that lab.

For HTML event-driven experiments, the included lab uses an invalid `data:` image. This avoids network requests:

```html
<img src="data:image/png;base64,invalid" onerror="window.__xssLabProof('image-error')">
```

Why each part exists:

- `img` creates an element with a resource error path;
- the invalid `data:` source fails without contacting another host;
- `onerror` is the event callback under study;
- the proof function provides observable evidence without sensitive access.

This string is not universal. It does not belong in a JavaScript string or an already quoted attribute without a separate context analysis.

## 3. Filter analysis workflow

1. Send a benign marker containing individually identifiable characters.
2. Compare exact input and output.
3. Determine whether characters are removed, replaced, encoded, decoded, or rejected.
4. Identify whether the filter operates before storage, before output, or in the browser.
5. Test structural alternatives justified by the parser model.
6. Verify in the DOM and observe execution separately.
7. Document why the filter fails and replace it with a root-cause defence.

## 4. Filter types and failure modes

| Filter type | Typical failure |
| --- | --- |
| Fixed-string denylist | Other elements, attributes, or grammars remain |
| Case-only matching | Canonicalisation differs |
| Single-pass removal | Output may differ after removal; do not assume a specific bypass without testing |
| Regular-expression HTML filter | Cannot model parser states, namespaces, and recovery |
| URL substring block | Parsing, normalisation, and scheme checks differ |
| Sanitizer with broad allowlist | Dangerous URLs, DOM clobbering, or parser differentials may remain |
| Encoding for the wrong context | Data is safe in one grammar but unsafe in another |

Do not treat a WAF rule as the vulnerable application's fix. The application still needs context-appropriate output handling.

## 5. Encoding analysis

For each transformation, record:

```text
Original value:
Decoder and location:
Validation result:
Encoder and location:
Final consumer:
```

Examples of incorrect generalisations to reject:

- “URL encoding always bypasses HTML filters.”
- “HTML entities work inside script source.”
- “Base64 sanitises input.”
- “Decoding twice is universally required.”
- “Escaping quotes makes every attribute and JavaScript context safe.”

## 6. Mutation and sanitizer differentials

Mutation XSS can arise when a value that appears safe after one parse becomes active after serialisation and reparsing. Namespace transitions, formatting elements, comments, and scripting-dependent parsing can contribute.

Research requires:

- exact sanitizer and browser versions;
- input and every intermediate serialisation;
- a minimal reproduction;
- comparison with current patched versions;
- responsible disclosure for newly discovered defects.

Do not copy a historical sanitizer bypass into the curriculum without labelling affected versions and verifying that the example is still appropriate.

## 7. Construction journal

For every lab proof, record:

- context and parser state;
- minimal structural probe;
- final harmless proof;
- purpose of each delimiter;
- execution timing;
- CSP interaction;
- why naïve filters miss it;
- root-cause fix;
- regression tests, including ordinary benign input.

## References

- [WHATWG HTML parsing](https://html.spec.whatwg.org/multipage/parsing.html)
- [PortSwigger Research](https://portswigger.net/research)
- [OWASP XSS Filter Evasion Cheat Sheet — historical context](https://cheatsheetseries.owasp.org/cheatsheets/XSS_Filter_Evasion_Cheat_Sheet.html)

The filter-evasion reference contains historical material. Specifications and current browser evidence take precedence.
