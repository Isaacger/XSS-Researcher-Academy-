# Lab Architecture

_Last verified: 2026-12-19_

## System context

```mermaid
flowchart LR
    L[Learner] -->|HTTP on loopback| S[Local static server]
    S -->|Allowlisted files| B[Browser laboratory]
    B -->|Text input| P[HTML fragment parser]
    B -->|URL fragment| D[DOM source-to-sink experiment]
    P --> E[In-page evidence panel]
    D --> E
    E -->|Harmless counter only| L
    B -. blocked by CSP .-> X[Outbound connections]
```

## Components

### Local static server

`server.mjs` uses Node's built-in HTTP and filesystem modules. It maps explicit URL paths to known files instead of exposing a general static directory. The default listener is loopback-only.

### Laboratory pages

`labs/parser.html` demonstrates fragment parsing with selectable context and sink. `labs/dom.html` demonstrates a URL-fragment source flowing to either `innerHTML` or `textContent`.

### Evidence utilities

`assets/lab.js` supplies the harmless proof counter, DOM-tree serialisation, and event-log helper. Proof code cannot send a network request under the delivered CSP.

### Verification

Node tests inspect HTTP routing and headers, curriculum completeness, templates, and local Markdown links. Playwright tests execute the real experiments in Chromium and verify both vulnerable and safe outcomes.

## Trust boundaries

| Boundary | Untrusted side | Trusted side | Control |
| --- | --- | --- | --- |
| URL to server | Request method and path | Filesystem | Method and exact-route allowlists |
| Input to parser | Learner-controlled string | Browser DOM | Deliberately removed for the exercise; safe sink available |
| Lab page to network | Injected active markup | External origins | `connect-src 'none'`, no callback code |
| Curriculum to learner | Example technique | Real systems | Written authorisation requirement and harmless-proof policy |

## Deliberate limitations

- No database, accounts, session cookies, file uploads, or server-side state exist in v0.1.
- No Internet-facing callback receiver is provided.
- No public-hosting workflow is provided.
- Chromium is the automated browser target; manual cross-engine validation remains necessary before making engine-independent claims.
- The HTML-parsing experiment intentionally allows inline handlers and must not be reused as a production application shell.

## Extension contract

A new lab must define its route, threat model, harmless proof, expected evidence, reset behaviour, secure counterpart, and tests before implementation. Shared utilities belong in `assets/lab.js`; lab-specific state stays in the lab module.
