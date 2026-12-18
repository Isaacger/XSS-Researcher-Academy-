# Module 7 — Context Identification

_Last verified: 2026-12-19_

## Objectives

- classify the parser and state surrounding an attacker-controlled value;
- identify nested contexts and decoding layers;
- choose a benign structural probe before an execution proof;
- document enough context for another person to reproduce the result.

## 1. Context checklist

For every occurrence, ask:

1. What appears immediately before and after the value?
2. Which response or script produced those bytes?
3. Which parser consumes the value first?
4. Which state is that parser in?
5. Which characters are delimiters in that state?
6. Is there another parser after the first?
7. Which encoding or decoding steps occur in between?
8. Which CSP or sanitizer affects execution?
9. What harmless observation confirms the model?

## 2. Decision sequence

### Is the value in document script data?

Determine whether it is in:

- a single- or double-quoted JavaScript string;
- a template literal;
- a line or block comment;
- executable code;
- a JSON-like data block.

Also account for the HTML parser's treatment of `</script>` inside inline script source.

### Is it inside an HTML tag?

Distinguish:

- double-quoted attribute value;
- single-quoted attribute value;
- unquoted attribute value;
- attribute name;
- tag name or markup declaration.

Use quoted attributes and avoid placing untrusted data in names or unquoted positions.

### Is it in RCDATA or RAWTEXT?

For `textarea` and `title`, character references and matching end tags matter. For `style` and other RAWTEXT elements, character references do not behave as they do in data state.

### Is it a URL?

Identify the exact element and attribute or property. Apply scheme allowlists and URL validation appropriate to the business requirement. Do not assume `javascript:` or `data:` behaves identically for every URL consumer.

### Is it CSS?

Avoid inserting untrusted data into style source. Modern browsers do not support legacy IE `expression()` as a general script vector, but CSS injection can still affect presentation, requests, and data exposure depending on context.

### Is it foreign content?

SVG and MathML introduce namespaces and integration points. A sanitizer must account for parsing and serialisation across those boundaries.

### Otherwise, is it HTML data?

Markup-significant characters can create tags. For plain text, output encoding or `textContent` is the primary defence.

## 3. Nested contexts

Example:

```html
<div data-config='{"url":"USER_INPUT"}'></div>
```

The value occupies a JSON string inside a single-quoted HTML attribute. The safe design is to avoid hand-built nested grammars. Parse and serialise with the appropriate libraries, encode for the outer HTML context, and validate the URL when it is later used.

A “breakout” string is not a remediation strategy. Counting parsers is useful for analysis, but robust code removes unnecessary nesting.

## 4. Structural probes before execution

In an authorised lab, use probes such as:

| Context | Benign observation |
| --- | --- |
| HTML data | Does `<b data-marker="1">marker</b>` create an element? |
| Attribute | Does a benign `data-marker` attribute appear? |
| JavaScript | Does a syntax change alter parse behaviour without side effects? |
| URL | Does an allowed test URL resolve as expected? |
| CSS | Does a harmless colour token appear in the CSSOM? |

Only after the structural model is confirmed should you use the academy's harmless execution counter.

## 5. Context record template

```text
Occurrence:
Request/source:
Raw prefix:
Raw suffix:
Parser and state:
Transformations:
Secondary consumers:
CSP/sanitizer:
Predicted structural result:
Observed DOM:
Harmless execution result:
Recommended fix:
```

## Gate exercise

Create 20 small, synthetic response snippets covering the contexts above. For each, write the parser state and safe output-handling strategy before attempting any lab proof. Include at least three nested contexts and three cases where no XSS exists despite visible reflection.

## References

- [WHATWG HTML tokenization](https://html.spec.whatwg.org/multipage/parsing.html#tokenization)
- [OWASP XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
