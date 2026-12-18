# Module 6 — DOM-Based XSS

_Last verified: 2026-12-19_

## Objectives

- identify common attacker-controlled browser sources;
- distinguish HTML, code, and URL sinks;
- trace transformations through client-side code;
- verify a harmless proof and a safe alternative in the DOM lab.

## 1. Mechanism

DOM-based XSS arises when client-side code passes attacker-controlled data to an unsafe sink. The server response may contain no reflected payload.

```text
Attacker-controlled browser state
  → JavaScript source
  → transformations and conditional logic
  → HTML/code/URL sink
  → browser interpretation
```

A flow can span modules, framework lifecycle hooks, asynchronous callbacks, and storage events.

## 2. Sources

Common sources include:

- `location.href`, `search`, `hash`, and `pathname`;
- `URLSearchParams` values derived from the URL;
- `document.referrer` and `window.name`;
- `postMessage` event data;
- `localStorage`, `sessionStorage`, and IndexedDB values;
- non-HttpOnly cookies;
- `history.state`;
- API responses containing attacker-controlled records.

A source is not automatically exploitable. Establish attacker control, preconditions, and the complete flow.

## 3. Sinks

| Sink category | Examples | Required reasoning |
| --- | --- | --- |
| HTML parsing | `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write` | Markup and active attributes |
| Code evaluation | `eval`, `Function`, string timers | JavaScript execution |
| Handler creation | `setAttribute('onclick', value)` | Event-driven code execution |
| URL/navigation | `location`, `href`, `action`, selected `src` cases | Element, scheme, browser, and CSP |
| Framework escape hatches | `dangerouslySetInnerHTML`, `v-html`, `{@html}` | Framework sanitisation boundaries |

Do not treat every property assignment as equivalent. Verify the exact consumer.

## 4. Manual tracing workflow

1. Search sources and sinks in readable and minified bundles.
2. Pretty-print only for navigation; preserve original source maps and file names.
3. Set breakpoints at candidate sinks.
4. Trigger the flow with a unique marker.
5. Inspect the call stack and each transformation.
6. Identify validation, encoding, sanitisation, and trust decisions.
7. Test a harmless proof in the lab.
8. Repeat after replacing the sink with a safe API.

Static search can miss dynamically computed property names and conditional flows. Dynamic instrumentation can miss branches you did not trigger. Combine both.

## 5. DOM clobbering

DOM clobbering occurs when named or identified markup changes how application JavaScript resolves properties or globals. Sanitised HTML can still alter application assumptions if `id` and `name` values collide with sensitive lookups.

Review:

- undeclared globals;
- named form properties;
- assumptions about configuration objects;
- DOM collections and named access;
- allowlisted `id` and `name` attributes.

Use explicit declarations, DOM APIs with narrow queries, and object maps with safe property handling. Test clobbering separately from direct script injection.

## 6. Prototype pollution chains

Prototype pollution is a separate class in which attacker-controlled keys modify inherited object state. It becomes DOM XSS only when a reachable gadget passes polluted data to a dangerous sink.

A complete report identifies:

1. the pollution source and vulnerable merge path;
2. the polluted property;
3. the gadget that reads it;
4. the final sink and harmless execution evidence.

Do not label a standalone `__proto__` input as DOM XSS without the complete chain.

## Practical work

Use the [DOM Lab](../../labs/dom.html):

1. Load the harmless example.
2. Render through `innerHTML` and record the image node and proof count.
3. Clear the target.
4. Render the same value through `textContent`.
5. Explain why the same string is no longer markup.
6. Replace the source value with ordinary text containing `&`, `<`, and quotes; verify literal rendering.

## References

- [OWASP DOM-based XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html)
- [PortSwigger — DOM-based XSS](https://portswigger.net/web-security/cross-site-scripting/dom-based)
- [PortSwigger — DOM clobbering](https://portswigger.net/web-security/dom-based/dom-clobbering)
