# Remediation and Retest: <finding title>

## Root-cause decision

- Unsafe source-to-sink flow:
- Selected fix:
- Why this layer owns the fix:
- Other affected renderers:
- Defence-in-depth measures:

## Implementation

### Before

```text
<Minimal vulnerable excerpt.>
```

### After

```text
<Minimal secure excerpt.>
```

## Why the fix works

<Explain the parser or trust-boundary change, not only the code difference.>

## Regression coverage

| Case | Input/condition | Expected DOM/behaviour | Result |
| --- | --- | --- | --- |
| Original harmless proof | | No active content or execution | |
| Nearby delimiter cases | | Safely encoded/text-only | |
| Matching end-tag case | | No structural escape | |
| Nested/secondary consumer | | Safe in each context | |
| Alternate role/viewer | | Safe in every renderer | |
| Ordinary benign markup-like text | | Preserved as text without corruption | |
| Unicode and normal business input | | No over-filtering | |

## Retest environment

- Application commit/version:
- Browser and version:
- Test accounts and synthetic records:
- CSP and relevant response headers:

## Residual risk

<Record unsupported browsers, legacy renderers, third-party components, and remaining unverified paths.>

## Cleanup

<Confirm test records, accounts, callback logs, and temporary infrastructure were removed as appropriate.>
