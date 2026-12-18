# ADR 0001: Keep the Training Lab Local-Only

- Status: Accepted
- Date: 2026-12-19

## Context

The curriculum needs executable XSS demonstrations. Deliberately vulnerable pages create risk if they are deployed publicly, framed by another site, or able to send callback traffic. The first release also needs a small, auditable setup that learners can run without provisioning infrastructure.

## Options considered

1. **Hosted multi-user platform.** Convenient, but requires authentication, tenant isolation, persistent-data controls, abuse prevention, monitoring, and a much larger threat model.
2. **Third-party vulnerable targets.** Low implementation cost, but weaker reproducibility and unnecessary external dependencies.
3. **Local static application.** Small setup, reproducible parser and DOM exercises, no shared state, and a narrow exposure boundary.
4. **Documentation only.** Safe, but does not let learners verify parsing and execution behaviour.

## Decision

Use a dependency-light local static application served by Node on `127.0.0.1`. Do not provide GitHub Pages or another public-deployment workflow. Use exact route allowlists and CSP. Limit execution evidence to an in-page counter and block browser connections with `connect-src 'none'`.

Defer reflected, stored, second-order, and blind XSS applications until they can be added with isolated state, explicit reset, integration tests, and the same local-only boundary.

## Consequences

### Positive

- No shared learner data or Internet-facing attack surface by default.
- No production runtime dependencies.
- Experiments are inspectable and reproducible.
- CI can exercise the complete core learning flow.

### Negative

- The first release cannot demonstrate server-side reflection, persistence, or blind callbacks.
- Learners must run Node locally.
- A user can weaken containment by changing the host or CSP; documentation must continue to warn against doing so.

### Residual risk

The lab still executes injected inline handlers in a browser origin. Use a dedicated browser profile when experimenting beyond the supplied examples, keep the listener on loopback, and stop the server after use.
