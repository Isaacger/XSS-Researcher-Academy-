# Module 14 — Tooling

_Last verified: 2026-12-19_

## Objectives

- select tools for a specific evidence gap;
- combine proxy, browser, static, and dynamic analysis;
- recognise false positives, blind spots, and version dependence;
- keep every automated result subject to manual verification.

## 1. Browser DevTools

Use DevTools to inspect:

- response bodies and request parameters in Network;
- resulting elements and attributes in Elements;
- source formatting, breakpoints, and call stacks in Sources;
- CSP violations and execution evidence in Console;
- cookies and storage only in owned lab accounts.

A breakpoint at a sink often provides stronger evidence than a payload screenshot alone.

## 2. Intercepting proxies

Burp Suite, Caido, and OWASP ZAP support request capture, modification, replay, and organisation. Typical workflow:

1. proxy only the authorised lab or target;
2. send a unique marker;
3. replay with minimal structural changes;
4. compare raw responses;
5. confirm the result in the browser;
6. save redacted evidence.

Community and paid features differ by version. Consult current official documentation rather than copy edition-specific claims.

## 3. DOM instrumentation

DOM Invader and similar instrumentation help discover source-to-sink flows, clobbering candidates, and message handlers. Instrumentation can change timing and may miss unexercised branches.

Reproduce the final finding without instrumentation where practical.

## 4. Specialised scanners

Dalfox, XSStrike, Nuclei templates, and other scanners can help identify candidates within authorised scope. They may produce:

- false positives from reflection without execution;
- false negatives from unusual contexts or client-side conditions;
- excessive requests or unsafe side effects;
- payload evidence that does not establish impact.

Check programme automation rules before use. Rate-limit and target only owned or explicitly authorised assets.

## 5. Static analysis

Semgrep, CodeQL, ESLint rules, and framework-specific checks can locate dangerous APIs. A useful rule should model the exact source, sink, and sanitisation semantics rather than merely flag every `innerHTML` occurrence.

Triage static findings by reachability and trust boundaries. Add a regression rule after fixing a recurring root cause.

## 6. Dependency analysis

Retire.js, software composition analysis, and advisory databases can flag affected client libraries. Verify:

- the actual loaded version;
- whether vulnerable code is reachable;
- whether the advisory affects the configured use;
- fixed versions and upgrade compatibility.

A vulnerable-version banner alone may not prove XSS in the application.

## 7. Academy tooling

The repository itself uses:

- Node's test runner for route and content contracts;
- Playwright for real Chromium DOM and execution assertions;
- GitHub Actions for clean-checkout verification.

Run:

```bash
npm test
npm run test:browser
```

## 8. Tool output record

For each candidate, record:

```text
Tool and version:
Configuration:
Target and authorisation:
Input/marker:
Raw output:
Manual reproduction:
False-positive checks:
Final conclusion:
Limitations:
```

## References

- [Burp Suite documentation](https://portswigger.net/burp/documentation)
- [Caido documentation](https://docs.caido.io/)
- [OWASP ZAP documentation](https://www.zaproxy.org/docs/)
- [Semgrep documentation](https://semgrep.dev/docs/)
- [Playwright documentation](https://playwright.dev/)
