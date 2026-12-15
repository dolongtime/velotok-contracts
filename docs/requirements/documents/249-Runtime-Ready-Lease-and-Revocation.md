# Runtime Ready Lease and Revocation

`READY` is not a permanent boolean. It is a **lease over a specific observed generation set**.

## Lease key

A Ready Lease binds at minimum:

- device generation;
- target version/runtime generation;
- config projection generation;
- credential generation;
- environment profile generation;
- network/path generation;
- egress generation;
- project/worktree binding;
- verification timestamp and policy TTL.

## Mandatory revocation

Any material change to a bound generation revokes the lease immediately. The UI becomes `RECHECK_REQUIRED`/`BLOCKED` according to policy; it must never retain the previous green state.

Examples: provider path changes, Egress Binding changes, target update, credential replacement, config drift repair, security-product policy change, reset/rebuild.

## Freshness

The lease TTL is policy-driven. Long-running stable facts may have longer freshness than volatile network/path facts. A stale fact is not PASS.

## Recovery

Recovery creates a candidate generation, validates it, then issues a new lease. A hidden switch that preserves the old READY badge is forbidden.
