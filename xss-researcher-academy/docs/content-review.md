# Content Review and Corrections

_Last verified: 2026-12-19_

The supplied notes provided the programme architecture and most module topics. Publishing them unchanged would have preserved malformed tables, duplicated sections, inconsistent module numbering, and several technically important errors. This file records the editorial decisions that affect technical meaning.

## 1. Character references do not create a second tag-parsing pass

**Original claim:** After assigning `&lt;img ...&gt;` to `div.innerHTML`, the decoded `<` starts a tag, creates an image, and fires its handler.

**Correction:** The HTML tokenizer resolves the character reference while producing character tokens. The resulting `<` is text data; it is not reconsumed in tag-open state. The div contains a text node whose value looks like markup. No image element is created and no handler fires.

This distinction also corrects the broader phrase “decoded before the HTML parser sees them.” Character references are decoded **by the HTML tokenizer during tokenization**, not in a pre-parser pass.

**Verification:** Parser Lab experiment 01 and its browser regression test.

## 2. `document.write()` after parsing can execute scripts in the replacement document

**Original issue:** One table said scripts inserted by `document.write()` after parsing do not execute; a later continuation correctly described the document being reopened and replaced.

**Correction:** Calling `document.write()` after the document has finished loading implicitly opens a new document, replacing the current document. Markup is then processed by the document parser, and scripts can execute. This is destructive and not equivalent to fragment parsing.

The curriculum avoids using late `document.write()` in the interactive lab because it destroys the workbench.

## 3. Textarea fragment parsing differs from server reflection

**Original claim:** `</textarea><img ...>` assigned to `textarea.innerHTML` can close the textarea and create a sibling image in a parent context.

**Correction:** In the fragment parsing case, the context element determines tokenizer state but is not an ordinary open element that the input can escape into an outer document. The supplied closing tag does not create the claimed sibling execution path.

By contrast, when a server reflects input into document source such as `<textarea>USER_INPUT</textarea>`, a matching `</textarea>` end tag can close that parser-created element and subsequent markup is parsed in the surrounding insertion mode. These are different scenarios.

**Verification:** Parser Lab experiment 05 and its browser regression test.

## 4. `innerHTML` script behaviour is not a complete security defence

**Original issue:** The notes called the script “already started” behaviour the browser's primary defence against script injection.

**Correction:** It is specified parser/script behaviour, not an application security boundary. Fragment-created script elements do not execute through this path, but event handlers and other active content can remain dangerous. Applications must use safe sinks or appropriate sanitisation rather than rely on one element's non-execution.

## 5. CORS is not universally “bypassed” by XSS

**Original claim:** XSS bypasses CORS entirely.

**Correction:** JavaScript executing in an origin can make same-origin requests without CORS being the control that authorises them. Requests to other origins remain subject to the browser's cross-origin rules and server permissions. XSS impact depends on the victim origin's authority, credentials, reachable data, and any cross-origin policies.

## 6. Cookie and storage impact requires nuance

**Original issue:** Some statements implied that HttpOnly determines whether XSS is serious or that a parent-domain cookie is always available to every subdomain.

**Correction:** HttpOnly prevents direct reads through `document.cookie`; it does not prevent same-origin authenticated actions or access to page data. Cookie visibility depends on host-only versus `Domain` scope, path, protocol, and other attributes. Path is not a robust security boundary. Token storage in browser storage has different exposure and persistence trade-offs.

## 7. URL execution is element- and scheme-specific

**Original issue:** Sink tables treated assigning `javascript:` or `data:` to generic `src` properties as reliably executable.

**Correction:** Execution depends on the element, attribute or property, URL scheme, navigation or resource-loading algorithm, browser, and CSP. For example, a `javascript:` value should not be taught as a generic image-source execution vector. Each lab claim must identify the exact element and browser behaviour.

## 8. Framework claims require versioned verification

**Original issue:** The notes included an uncertain statement about current React handling of `javascript:` URLs.

**Correction:** The curriculum describes stable escaping boundaries and dangerous escape hatches, then directs learners to the exact framework version's official documentation and source. It does not publish a guessed current-version claim.

## 9. Severity is not a fixed score by XSS category

**Original issue:** The notes assigned typical fixed scores such as 8.8 or 9.0 to broad stored or blind XSS categories.

**Correction:** Reflected, stored, DOM, and blind describe delivery and persistence, not business impact. Assess preconditions, affected roles, reachable authority, data sensitivity, scope change, and programme rules. Use the current FIRST CVSS specification and calculator when CVSS is requested, and show the vector justification rather than copy a category score.

## 10. Canonical module numbering

The programme roadmap and later module headings used different orders. This repository adopts the following canonical sequence:

1. Browser interpretation
2. HTTP, SOP, cookies, and storage
3. Encoding, sanitisation, and CSP
4. Reflected XSS
5. Stored and second-order XSS
6. DOM-based XSS
7. Context identification
8. Payload taxonomy and filter analysis
9. Advanced DOM research
10. Framework-specific XSS
11. CSP, WAF, and modern defences
12. Blind XSS
13. Bug-bounty methodology
14. Tooling
15. Reporting and impact
16. Capstone

## Review policy

A future correction should include a minimal reproduction, browser/version evidence where relevant, and an authoritative reference. Historical behaviour must be labelled as historical. The correction log is append-oriented: add a dated entry rather than silently rewriting technical history.
