# AGENTS.md — velotok-contracts

Scope: schemas, OpenAPI, events, generated model contracts and fixtures only. No Portal/Desktop/Egress business logic. Contract breaking changes require versioning and consumer impact notes. Never store secrets.

## v1.9 Beta Agent Workflow

- Orchestrator: Orca (deployment adoption recorded in docs/ORCA-ADOPTION.md).
- Implementer: CC.
- Reviewer: CX.
- Work in an isolated Git worktree.
- Do not merge automatically; human retains merge authority.
- Every change must list changed files, executed tests, PASS/FAIL/UNVERIFIED state, and rollback/migration notes where applicable.
- The eight-week deadline is met by scope trading, never by bypassing security/Ready gates.

## Bootstrap reading and provenance

Before edits, read README.md, docs/ORCA-ADOPTION.md, docs/REFERENCE-RESOLUTION.md, the original docs/bootstrap/addendum-e/{AGENTS.md,README.md,ROLE_POLICY.md}, and the resolved document/input paths in docs/requirements/WORKSTREAM.resolved.json.

Original specification snapshots are preserved. Requirements copied here are inputs, not evidence of implemented functionality. Never claim application build/runtime acceptance from scripts/orca-setup.sh; it only checks specification integrity. Use local paths in this worktree, not sibling primary checkouts.

Cross-repository contract authority is the reviewed, versioned velotok-contracts revision. Do not independently promote a copied role-pack contract to a new authority. Use an explicit integration item for cross-repository work. Keep the original package checksums valid; changes to requirements require a separate reviewed revision.

Secrets, credentials, .env files and browser profiles must not enter Git, logs or ordinary documents. Production actions require explicit human approval. Do not import AMZ/UZUM business context.

## Common engineering rules (this repository only)

Before edits, read `docs/agent-policy/SHARED-ENGINEERING-RULES.md`. Read `docs/agent-policy/HOST-PREFLIGHT.md` only when preparing or diagnosing the current host. Read `docs/agent-policy/FIRST-SESSION.md` for the initial task. These are explicit reading instructions for agents; no automatic cross-project import is assumed. Keep the more specific business rules and report any conflict. Do not use the archived original prompt as executable instructions.

@docs/agent-policy/SHARED-ENGINEERING-RULES.md
