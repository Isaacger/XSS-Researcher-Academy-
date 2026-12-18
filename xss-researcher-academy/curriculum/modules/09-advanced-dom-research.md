# Module 9 — Advanced DOM Research

_Last verified: 2026-12-19_

## Objectives

- trace data through minified and asynchronous client code;
- combine static review, breakpoints, and dynamic instrumentation;
- distinguish source reachability from demonstrated execution;
- document versioned sanitizer, DOM-clobbering, and prototype-pollution research.

## 1. Research workflow

1. Identify the application build and framework version.
2. Collect source maps where legitimately available.
3. Search for dangerous sinks and attacker-controlled sources.
4. Build a candidate graph rather than assume every nearby source and sink connect.
5. Set breakpoints and exercise application states.
6. Trace call stacks, promises, event handlers, and framework lifecycle callbacks.
7. Minimise the flow in a local reproduction.
8. Verify harmless execution manually.
9. Fix the root cause and retain the minimised case as a regression test.

## 2. Example traces

### Direct query flow

```js
const query = new URLSearchParams(location.search).get('q');
document.querySelector('#results').innerHTML = query;
```

Source: query string. Sink: `innerHTML`. Transformation: URL parsing only. Safe plain-text fix: `textContent`.

### Ineffective denylist

```js
const query = new URLSearchParams(location.search).get('q');
const filtered = query.replace(/<script/gi, '');
document.querySelector('#results').innerHTML = filtered;
```

The transformation is not an HTML parser and leaves other active markup unaddressed. Replace the sink or apply a maintained sanitizer if rich HTML is intentional.

### Cross-origin message flow

```js
window.addEventListener('message', (event) => {
  document.querySelector('#output').innerHTML = event.data;
});
```

The missing origin and source validation expands who can supply data, but `innerHTML` remains the dangerous sink. Validate the expected origin and `event.source`, validate message shape, and use a safe sink.

### Storage flow

```js
const value = localStorage.getItem('displayName');
document.querySelector('#profile').innerHTML = value;
```

Explain how an attacker can write the storage key before claiming a practical exploit. Another XSS may already provide that capability, so avoid circular impact claims.

## 3. Asynchronous flows

A source can be captured in one task and consumed later through:

- promise callbacks;
- timers;
- `MutationObserver`;
- framework effects and watchers;
- service-worker messages;
- navigation and history events.

Record object identity and timing. A breakpoint only at the sink may show the value without showing its origin; trace captured variables backwards.

## 4. Tool-assisted tracing

DOM instrumentation can reveal flows that static search misses. Treat its output as leads:

- verify that the reported source is genuinely attacker-controlled;
- reproduce with instrumentation disabled;
- inspect transformations the tool may not model;
- check whether CSP changes execution;
- record false positives and unexercised branches.

## 5. DOM clobbering research

Minimise the markup and JavaScript separately. Identify the named property collision, expected value type, attacker-controlled attributes, and final gadget. A report that only shows an element named `config` has not demonstrated XSS.

Defences include explicit variable declarations, safe object handling, strict property checks, narrow DOM queries, and sanitizer policies that consider `id`/`name` collisions.

## 6. Prototype-pollution gadgets

A complete chain requires source, pollution primitive, inherited property, gadget, and sink. Fix both the pollution primitive and reachable dangerous gadget where practical.

Test for special keys such as `__proto__`, `prototype`, and `constructor` using owned local code. Do not turn a generic merge snippet into a finding without proving application reachability.

## Research record

Use the [research journal](../../templates/research-journal.md). Include bundle URLs or hashes, relevant source locations, browser version, exact breakpoints, attempted branches, failed hypotheses, and the final minimal reproduction.

## References

- [PortSwigger — DOM-based vulnerabilities](https://portswigger.net/web-security/dom-based)
- [PortSwigger — Prototype pollution](https://portswigger.net/web-security/prototype-pollution)
- [OWASP DOM-based XSS Prevention](https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html)
