# Runtime Mode Selection Matrix

| Mode | Isolation | Overhead | Host integration | Beta | Primary use |
|---|---|---:|---|---|---|
| `NATIVE_PROTECTED_RUNTIME` | OS policy + capsule | Low | Best | **Default** | Normal paid-beta development |
| `COLD_RUNTIME` | Sequential semantic isolation | Low | Best | Yes | Account/runtime transition |
| `ISOLATED_PARALLEL` | Separate runtime/worktree | Medium | High | P1 | Controlled concurrent work |
| `ISOLATED_VM_RUNTIME` | Hypervisor/guest boundary | High | Bridge required | **P2** | High-risk/untrusted workloads |

The product home screen does not expose runtime-mode complexity unless user action is required. `Next Action First` remains authoritative.
