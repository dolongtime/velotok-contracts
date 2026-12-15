# 186 — Fixed Agent Roles: CC Implementer / CX Reviewer

For the eight-week paid-beta sprint, role assignment is deliberately fixed across all four repositories:

- **CC = implementer**
- **CX = reviewer**

This avoids per-task role churn and makes defects attributable to a stable workflow.

## Reviewer responsibilities

CX review must inspect:

- contract compliance;
- security invariants;
- ownership boundaries;
- tests and failure cases;
- migration/rollback safety;
- secret leakage;
- concurrency/race risks;
- false PASS conditions;
- evidence and acceptance coverage.

## Implementer responsibilities

CC implementation work must include:

- smallest reviewable change;
- updated tests;
- changed-file list;
- execution/test evidence;
- known failures / UNVERIFIED items;
- rollback/migration notes when relevant.

No agent may report a test as passed unless it actually executed the test and captured the result.
