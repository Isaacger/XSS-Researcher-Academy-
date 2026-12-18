# Module 16 — Capstone

_Last verified: 2026-12-19_

## Status

The capstone specification and rubric are included. The full multi-context challenge application is **not implemented in v0.1**; it is planned in the [roadmap](../../ROADMAP.md). Until then, use this module as the assessment contract for an instructor-supplied or locally built authorised application.

## Objective

Complete a full professional cycle: understand, discover, verify, report, remediate, and retest. Scanner output alone does not satisfy any stage.

## Target coverage

The eventual challenge application is intended to include:

1. reflected HTML-data injection;
2. reflected double-quoted attribute injection;
3. stored comment rendering;
4. second-order profile rendering in a moderation view;
5. `location.hash` to `innerHTML` DOM flow;
6. unvalidated `postMessage` to an unsafe sink;
7. inline JavaScript string context;
8. regex-based pseudo-sanitisation;
9. a framework raw-HTML escape hatch;
10. a controlled blind-viewer simulation;
11. a defence and regression-testing exercise.

Do not treat this list as a claim that all eleven routes already exist.

## Required deliverables

### 1. Findings report

Cover every verified finding with the [finding template](../../templates/finding-report.md). Include source, transformations, sink, parser context, harmless evidence, preconditions, demonstrated impact, and root cause.

### 2. Remediation document

Use the [remediation and retest template](../../templates/remediation-retest.md). Explain why each fix belongs at the selected layer and identify defence-in-depth measures separately.

### 3. Retest report

Show original and additional regression cases, safe behaviour, ordinary benign-input handling, and every affected renderer.

### 4. Research journal

Use the [journal template](../../templates/research-journal.md). Record failed hypotheses, tool limitations, browser versions, and what changed in your mental model.

## Constraints

- use only the supplied local application or another explicitly authorised environment;
- use harmless proofs and synthetic data;
- do not access cookies, tokens, personal data, or unrelated records;
- do not expose the application publicly;
- do not submit scanner-only findings;
- do not conceal uncertainty or unverified impact.

## Completion standard

Pass with at least 80% under the [capstone rubric](../../assessments/capstone-rubric.md), with mandatory completion of remediation and retest. A high discovery score cannot compensate for unsafe evidence handling or missing fixes.

## Self-review before submission

- Can each finding be reproduced from text alone?
- Does every payload have a context explanation?
- Is execution distinguished from impact?
- Are affected roles and preconditions explicit?
- Does every fix address a root cause?
- Do tests cover benign input and multiple renderers?
- Are secrets and third-party data absent from evidence?
- Is unfinished work labelled honestly?
