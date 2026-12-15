# Clean Runtime Rebuild — CLEAN_REBUILD

Purpose: create a clean VeloTok-managed runtime generation without reinstalling the operating system.

## Transaction

1. preflight and verify rollback readiness;
2. checkpoint project continuity;
3. capture current recovery generation;
4. create a new runtime generation;
5. install the pinned/approved target version;
6. create new account/config/environment/network projections;
7. restore only explicitly portable project continuity;
8. start target;
9. run full Ready Contract;
10. commit new generation;
11. archive/reclaim old generation only after retention policy permits.

If the candidate fails, discard it and keep/restore the previous known-good generation.

## Clears common contamination

Broken cache, stale sessions, invalid target config, MCP/Skill drift, bad environment variables, wrong target version, stale network projection and corrupt VeloTok-owned local state.

## Does not claim

A new physical PC, new motherboard, spoofed SMBIOS/GPU/CPU, or platform-enforcement evasion.
