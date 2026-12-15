# 185 — Development Control Plane: Omnigent & Worktree Model

## Baseline

The single human developer uses a MacBook Pro as the development/Agent control machine. Omnigent is the orchestration baseline; CC and CX remain the native coding harnesses.

## Repository isolation

Each repository is opened as an independent Agent project. Parallel implementation uses isolated Git worktrees. Routine agents do not receive unrestricted write access to all four repositories.

## Program layout

```text
Omnigent
├── Program Lead
├── velotok-contracts Session
│   ├── CC implementer
│   └── CX reviewer
├── velotok-portal Session
│   ├── CC implementer
│   └── CX reviewer
├── velotok-desktop Session
│   ├── CC implementer
│   └── CX reviewer
└── velotok-egress Session
    ├── CC implementer
    └── CX reviewer
```

Agent review does not equal merge approval. Human review/integration remains the final merge authority for cross-repository or high-risk changes.
