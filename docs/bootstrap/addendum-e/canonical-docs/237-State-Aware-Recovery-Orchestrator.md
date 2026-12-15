# State-Aware Recovery Orchestrator

Recovery is not “run a bag of commands”. It is a state-aware transaction.

## Required phases
`plan → audit → prepare → apply → verify → status → rollback`.

Default entry is read-only `plan/audit`. Mutating phases require an explicit work lease / approval gate.

## Example classification
- `FINAL_KNOWN_GOOD` → verify only.
- `KNOWN_DEGRADED` → repair eligible.
- `KNOWN_PREVIOUS_GENERATION` → rollback eligible.
- `UNKNOWN_MUTATED` → `BLOCKED_NEEDS_HUMAN`.

Recovery truth belongs to VeloTok Canonical state + observed evidence, not solely to XBoard/Provider state.
