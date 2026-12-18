# Module 1 — Browser Interpretation

_Last verified: 2026-12-19_

## Objectives

By the end of this module, you should be able to:

- distinguish HTML tokenization from tree construction;
- identify data, RCDATA, RAWTEXT, script-data, and attribute states;
- explain why the same string produces different DOM in different contexts;
- predict fragment parsing results for markup, character references, and script elements;
- trace a simple DOM source-to-sink flow;
- select a text-only sink for untrusted plain text.

## 1. The browser is a parsing pipeline

A document is not interpreted by one grammar. HTML tokenization and tree construction create the DOM; CSS, JavaScript, and URL algorithms interpret particular values and elements.

```text
Bytes
  → character decoding
  → HTML tokenizer
  → HTML tree construction
  → DOM
      ├─ CSS parser for style content
      ├─ JavaScript parser for script and handler code
      └─ URL algorithms for navigations and resource URLs
```

XSS occurs when attacker-controlled data reaches a consumer that interprets it as active content. The central question is not “Does the input contain `<script>`?” It is:

> Which parser consumes the value, in which state, and what DOM or execution behaviour follows?

## 2. Tokenization and tree construction

The **tokenizer** emits start-tag, end-tag, character, comment, and other tokens. The **tree constructor** consumes tokens and builds or repairs a DOM tree. These stages are interleaved: tree construction can change tokenizer state.

### Content models that matter

| Content model | Examples | Important behaviour |
| --- | --- | --- |
| Data | Most elements | `<` can begin markup; character references are decoded |
| RCDATA | `title`, `textarea` | Tags are text except an appropriate matching end tag; character references are decoded |
| RAWTEXT | `style`, `xmp`, `iframe`, `noembed`, `noframes` | Content is text until an appropriate end tag; character references are not decoded |
| Script data | `script` | Content is script text with special handling for script end tags and comment-like sequences |
| PLAINTEXT | `plaintext` | The rest of the input is text |

Examples:

```html
<textarea><img src=x onerror=console.log(1)></textarea>
```

The image markup is textarea text in this document-parsing example.

```html
<script>
  const value = '<img src=x onerror=console.log(1)>';
</script>
```

The image markup is JavaScript string content, not an HTML element.

### Attribute states

Given:

```html
<div title="USER_INPUT">content</div>
```

The input begins in the **attribute value (double-quoted)** state. A literal `"` can end that value. A single quote has no such role in this state.

Encoding is preferable to breakout. For an attribute value, encode at least `&`, `<`, and the relevant quote using a well-reviewed contextual encoder; use quoted attributes consistently.

## 3. Character references are decoded during tokenization

Consider:

```js
const div = document.createElement('div');
div.innerHTML = '&lt;img src=x onerror=console.log(1)&gt;';
```

The result is a **text node** whose value is:

```text
<img src=x onerror=console.log(1)>
```

There is no image element. The decoded `<` is emitted as character-token data and is not fed back into tag-open state. Serialising `div.innerHTML` will encode the text again.

Character-reference behaviour depends on state:

| Input location | `&lt;` behaviour |
| --- | --- |
| HTML data state | Produces a literal `<` in text data |
| Attribute value | Produces a literal `<` in the attribute value |
| RCDATA | Produces a literal `<` in text data |
| Script data | Characters `&lt;` remain literal script source; no HTML entity decoding |
| Tag or attribute name | Does not provide a general way to synthesise syntax |

**Defensive implication:** HTML output encoding works because it keeps markup-significant characters in text or attribute data. Do not describe it as an “entity smuggling” mechanism.

## 4. Tree construction repairs malformed markup

The parser has defined error-recovery algorithms. Examples include:

- closing a paragraph before certain block elements;
- foster-parenting unexpected content around tables;
- reconstructing formatting elements after misnested tags;
- ignoring or relocating tokens in select and table insertion modes;
- applying different rules in SVG and MathML foreign content.

Example:

```html
<table><div id="fostered">text</div><tr><td>cell</td></tr></table>
```

The `div` is foster-parented before the table. Run Parser Lab experiment 06 and inspect the serialized DOM.

Never use regular expressions as an HTML security parser. They do not implement tokenization, insertion modes, namespaces, or error recovery.

## 5. The DOM and fragment parsing

`innerHTML` parses a string in the context of an element and replaces that element's children. The fragment algorithm selects tokenizer state from the context element.

```js
target.innerHTML = userValue;
```

For a `div` context, markup can create elements. Fragment-created `script` elements do not execute through this insertion path. That does **not** make the sink safe: event-handler attributes and other active content can still execute.

```js
target.innerHTML = '<img src="data:image/png;base64,invalid" onerror="console.log(1)">';
```

The image element is created and its error event can invoke the handler.

### Fragment context is not server reflection

These cases are different:

```html
<!-- Server reflection into document source -->
<textarea>USER_INPUT</textarea>
```

```js
// Fragment assignment
const textarea = document.createElement('textarea');
textarea.innerHTML = USER_INPUT;
```

In the document-source case, an appropriate `</textarea>` can close the textarea. In the fragment case, input does not break out into an imagined parent document in the same way. Verify the exact path rather than transfer a payload from one to the other.

## 6. DOM API selection

| API or operation | Parses HTML? | Security relevance |
| --- | --- | --- |
| `element.textContent = value` | No | Preferred for untrusted plain text |
| `element.innerText = value` | No | Text rendering with layout-related semantics; not an HTML sink |
| `element.innerHTML = value` | Yes | Dangerous for untrusted HTML |
| `element.outerHTML = value` | Yes | Replaces the element and parses markup |
| `insertAdjacentHTML()` | Yes | Parses markup at a chosen position |
| `document.write()` | Yes | Feeds document parsing; late use can replace the document |
| `setAttribute('onclick', value)` | No HTML parse | Creates event-handler code |
| `eval()` / `Function()` | No HTML parse | Executes JavaScript strings |
| `setTimeout(string)` | No HTML parse | String form evaluates code; pass a function instead |

Do not generalise URL behaviour across elements. `href`, `src`, `action`, and other URL consumers have different algorithms and scheme restrictions. Test the exact property, element, browser, and CSP.

## 7. JavaScript execution and timing

Classic parser-inserted scripts, deferred scripts, async scripts, modules, and dynamically inserted scripts have different scheduling rules. Event handlers execute when their event is dispatched, not when an attribute is merely parsed.

The event loop runs a task, drains microtasks, and may render before the next task. An image error handler therefore runs asynchronously relative to element creation.

Inline handler attributes also have special scope behaviour. `this` commonly refers to the element, and handler code can resolve browser globals. Do not rely on a simplified scope-chain mnemonic for security decisions; use the specification and a minimal reproduction.

## 8. Source-to-sink model

```js
const value = location.hash.slice(1); // source and minimal transformation
document.querySelector('#output').innerHTML = value; // HTML-parsing sink
```

- **Source:** `location.hash`
- **Transformation:** removes `#`; performs no sanitisation
- **Sink:** `innerHTML`
- **Safe plain-text alternative:** `textContent`

A template literal does not make this safe:

```js
output.innerHTML = `<h2>${value}</h2>`;
```

The resulting string still enters the HTML parser.

## Practical work

Complete the [Parser Lab](../../labs/parser.html) experiments in a running local server and the [DOM Lab](../../labs/dom.html). For each case, record:

1. input and context;
2. predicted tokenizer state;
3. predicted DOM;
4. observed DOM;
5. harmless execution count;
6. secure alternative.

Then complete the [Module 1 gate](../../assessments/module-01-gate.md).

## Key references

- [WHATWG HTML tokenization](https://html.spec.whatwg.org/multipage/parsing.html#tokenization)
- [WHATWG HTML fragment parsing](https://html.spec.whatwg.org/multipage/parsing.html#parsing-html-fragments)
- [WHATWG DOM](https://dom.spec.whatwg.org/)
- [OWASP DOM-based XSS Prevention](https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html)
