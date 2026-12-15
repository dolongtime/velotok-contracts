# 148 — Development Program: Four Repo Agent Boundaries

VeloTok is one product Program but is not developed as one unrestricted Agent project.

## Repo 1 — velotok-portal

Owns:
- Next.js Portal
- auth/RBAC
- products/plans/subscriptions/orders/payments
- Runtime Slot entitlement
- device enrollment control records
- Portal DB migrations
- mail/support/admin
- XBoard/NewAPI/Egress control adapters
- Runtime Intelligence ingest/query domain (MVP)
- Owned Distribution Graph and Lead Attribution

Does not own Windows WFP or relay packet-path implementation.

## Repo 2 — velotok-desktop

Owns:
- Rust/Tauri application
- Windows Core Service
- WFP enforcement
- Doctor
- target adapters
- account vault/runtime capsule
- compatibility lock
- recovery/evidence
- signed updater

Does not own billing truth or provider procurement.

## Repo 3 — velotok-egress

Owns:
- relay agent
- XBoard execution integration
- Xray transport generation
- provider lease adapter
- egress endpoint lifecycle
- server-side secret references
- bandwidth/device enforcement integration
- health/probe/failover logic

Does not own customer plans or Desktop account credentials.

## Repo 4 — velotok-contracts

Owns:
- JSON Schema
- OpenAPI
- event schemas
- enum/state-machine contracts
- generated TypeScript/Rust/Go models
- compatibility fixtures

No business logic.

## Agent rule

Each repository has its own AGENTS.md and task context. A task may cross repositories only through a declared contract change and integration work item.
