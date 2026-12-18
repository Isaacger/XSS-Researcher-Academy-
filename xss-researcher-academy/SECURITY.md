# Security Policy

## Scope

This project intentionally contains XSS vulnerabilities inside `labs/` for local education. Those documented behaviours are expected and are not security reports.

Report unintended problems that weaken the training boundary, including:

- server exposure beyond the documented loopback default;
- routes that disclose arbitrary repository or filesystem content;
- unexpected outbound network capability in an included proof;
- unsafe changes that execute outside the local lab origin;
- malicious or vulnerable project dependencies;
- documentation that encourages unauthorised testing or sensitive-data collection.

## Report privately

Use the repository's **Security → Advisories → Report a vulnerability** workflow on GitHub. Include the affected file, reproduction steps, expected boundary, observed behaviour, and a minimal fix suggestion when possible.

Do not open a public issue for an unintended security-boundary defect. Do not include real credentials, third-party data, or information about an unrelated target.

## Supported version

Only the latest commit on the default branch receives fixes. This is an educational project, not a production application or a hosted training service.

## Safe-harbour expectation

Security research against this repository must remain limited to your own local copy or an environment you are explicitly authorised to test. This policy does not grant permission to test any deployed copy, account, infrastructure, or third-party service.
