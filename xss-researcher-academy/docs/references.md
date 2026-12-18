# Authoritative References

_Last verified: 2026-12-19_

Use specifications for normative behaviour, official project documentation for tool and framework behaviour, and reproducible lab evidence for claims about a specific browser version.

## Browser and web standards

- [WHATWG HTML — Parsing HTML documents](https://html.spec.whatwg.org/multipage/parsing.html)
- [WHATWG HTML — Parsing HTML fragments](https://html.spec.whatwg.org/multipage/parsing.html#parsing-html-fragments)
- [WHATWG HTML — Dynamic markup insertion](https://html.spec.whatwg.org/multipage/dynamic-markup-insertion.html)
- [WHATWG HTML — Origin model](https://html.spec.whatwg.org/multipage/browsers.html#origin)
- [WHATWG DOM](https://dom.spec.whatwg.org/)
- [WHATWG Fetch](https://fetch.spec.whatwg.org/)
- [WHATWG URL](https://url.spec.whatwg.org/)
- [ECMAScript Language Specification](https://tc39.es/ecma262/)
- [Content Security Policy Level 3](https://www.w3.org/TR/CSP3/)
- [Trusted Types](https://w3c.github.io/trusted-types/dist/spec/)

## Prevention and testing

- [OWASP Cross-Site Scripting Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- [OWASP DOM-based XSS Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html)
- [OWASP Content Security Policy Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Content_Security_Policy_Cheat_Sheet.html)
- [OWASP Session Management Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
- [OWASP Web Security Testing Guide](https://owasp.org/www-project-web-security-testing-guide/)
- [PortSwigger Web Security Academy — XSS](https://portswigger.net/web-security/cross-site-scripting)
- [MDN — Cross-site scripting](https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/XSS)
- [MDN — DOM XSS and Trusted Types](https://developer.mozilla.org/en-US/docs/Web/API/Trusted_Types_API)

## Severity and classification

- [CWE-79: Improper Neutralization of Input During Web Page Generation](https://cwe.mitre.org/data/definitions/79.html)
- [FIRST CVSS v4.0 specification](https://www.first.org/cvss/v4.0/specification-document)
- [FIRST CVSS v4.0 calculator](https://www.first.org/cvss/calculator/4.0)

## Structured practice platforms

- [PortSwigger Web Security Academy](https://portswigger.net/web-security)
- [OWASP Juice Shop](https://owasp.org/www-project-juice-shop/)
- [OWASP WebGoat](https://owasp.org/www-project-webgoat/)

Use only intentionally vulnerable applications you run yourself or hosted labs whose terms explicitly authorise the exercise.

## Research sources

- [PortSwigger Research](https://portswigger.net/research)
- [Google Project Zero](https://googleprojectzero.blogspot.com/)
- [Mozilla Security Blog](https://blog.mozilla.org/security/)
- [GitHub Advisory Database](https://github.com/advisories)

Research posts are not normative specifications. Reproduce version-specific claims in a controlled lab and identify the affected library or browser version.

## Tool documentation

- [Burp Suite](https://portswigger.net/burp/documentation)
- [DOM Invader](https://portswigger.net/burp/documentation/desktop/tools/dom-invader)
- [Caido](https://docs.caido.io/)
- [OWASP ZAP](https://www.zaproxy.org/docs/)
- [Dalfox](https://github.com/hahwul/dalfox)
- [Semgrep](https://semgrep.dev/docs/)
- [Playwright](https://playwright.dev/)

## Source-review protocol

When sources disagree:

1. minimise the reproduction;
2. record exact input, code path, browser/library version, and observed DOM;
3. read the relevant specification algorithm;
4. test a second engine when making a cross-browser claim;
5. label uncertainty rather than generalise from one observation;
6. add the outcome to the correction log and regression tests.
