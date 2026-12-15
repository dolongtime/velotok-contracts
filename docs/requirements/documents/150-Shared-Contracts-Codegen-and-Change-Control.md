# 150 — Shared Contracts, Codegen & Change Control

`velotok-contracts` is the cross-repository source of truth.

## Contract flow

```text
Schema change
 -> review
 -> compatibility classification
 -> version
 -> generate TS/Rust/Go models
 -> consumer tests
 -> integration candidate
```

## Compatibility

- additive optional field: MINOR
- required field / semantic change: MAJOR
- enum extension: must be forward-compatible or gated
- removed field: MAJOR

No repository hand-edits generated models.

## Contract tests

Portal, Desktop and Egress CI must run fixtures from the same contract commit before a release generation can be approved.
