# Fast Runtime Reset — RESET_IN_PLACE

Purpose: recover from configuration/session/cache/runtime drift without rebuilding Windows or using a VM.

## Preserve

- Windows installation;
- user project files and Git history;
- approved development toolchain;
- explicit Project Continuity;
- non-VeloTok user data.

## Rebuild / rotate

- Runtime ID / generation;
- account-bound local state when policy allows;
- target cache/session state;
- VeloTok-owned target config;
- MCP/Skill projection;
- environment profile projection;
- network/path generation;
- target process graph.

## State machine

`REQUESTED -> PREFLIGHT -> QUIESCING -> CHECKPOINTING -> SNAPSHOTTING -> RESETTING -> PROJECTING -> STARTING -> VERIFYING -> COMMITTING -> READY`

Failure after mutation enters rollback/recovery. Success requires a new Ready Lease.

## UX

Expose as an advanced action named **Fast Runtime Reset / 快速重置 Runtime**. The receipt lists exactly what was preserved, reset, rebuilt and re-verified.
