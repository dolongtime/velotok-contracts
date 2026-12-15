# VeloTok / CCMFC v1.9 — Canonical Pre-Code Baseline + Addendum E

**Status:** Final canonical baseline before code implementation.  
**Brand:** VeloTok.  
**Closed-source runtime engine codename:** CCMFC.  
**Upgrade base:** VeloTok / CCMFC v1.8.0 Canonical Product & Runtime Intelligence Fabric.  
**Date:** 2026-11-23.

## Product promise

> **Before an agent runs, prove its environment is READY.**
>
> **Agent 启动之前，先证明它的运行环境已经 READY。**

VeloTok Desktop Assurance is the customer-facing product. CCMFC remains the internal closed-source Runtime Assurance Engine.

## Frozen beta scope

The first paid beta is intentionally narrow:

- **United States only**;
- **Windows only**;
- **one target required for first paid beta; second target is a stretch goal**;
- **Dedicated Static ISP** egress;
- **single Xray-core, three controlled transport lanes** on each US relay: `VLESS + XHTTP`, `VLESS + REALITY`, and Xray-native `Hysteria2`;
- **four repositories**: `velotok-contracts`, `velotok-portal`, `velotok-desktop`, `velotok-egress`;
- existing VeloTok Portal repository continues in place; it is not rewritten into a new repository.

## v1.9 implementation additions

v1.9 does not change the v1.8 commercial architecture. It freezes the implementation discipline required to reach paid beta:

- self-owned network critical path and Repair Ownership Matrix;
- Detect -> Repair -> Re-Detect as a mandatory mutation pattern;
- explicit Repair Receipt and evidence;
- Next Action First desktop home-screen policy;
- Runtime Environment Consistency checks for timezone / locale / language / region where applicable;
- shared host/network baseline may inform multiple targets, while final target readiness remains target-specific;
- CC Runtime Safety Reference 1.7.1 is admitted as a reference implementation and regression source, not a product dependency;
- MacBook Pro development control plane with isolated Agent worktrees;
- independent Windows physical test machine required for privileged-network acceptance;
- Omnigent as development orchestration baseline, with fixed CC implementer / CX reviewer roles in every repository;
- eight-week Windows + US paid-beta execution target with scope trading, never safety-gate deletion.

## Development model

One product Program, four independent Agent projects:

1. `velotok-contracts`
2. `velotok-portal`
3. `velotok-desktop`
4. `velotok-egress`

**Wave 0 contracts first.** Portal, Desktop and Egress then run in parallel. Cross-repository work requires an explicit contract change or integration work item.

## Canonical customer UX principle

The home screen follows **Next Action First**: show the one most important next action for the current authoritative runtime state. Detailed evidence, topology, history and diagnostics belong in secondary views.

## Reality labels

This package is a specification and implementation baseline, not compiled product code. An eight-week paid-beta deadline is a program target, not evidence that runtime implementation or production acceptance has already passed.

## v1.9 Addendum B — Support Intelligence & Endpoint Compatibility

The canonical product architecture remains v1.9. Addendum B adds two implementation-critical domains without creating a new control plane:

- **Support Intelligence:** existing self-hosted helpdesk + hybrid knowledge retrieval + Runtime Intelligence API/MCP + verified-resolution flywheel.
- **Endpoint Security Compatibility:** Windows installer/security preflight, AV/EDR/firewall/VPN/TUN/WFP coexistence, ownership-safe repair, allowlisting policy and regression corpus.

These additions are implementation requirements for a robust Windows paid beta and do **not** justify a v2.0 architecture reset. See documents 201–214.


## v1.9 Addendum C — Security, Resilience, Neutral Targets & Evidence Governance

Addendum C keeps the v1.9 product architecture frozen and adds implementation-grade requirements for:

- self-owned network path fail-closed and verified recovery after sudden path loss;
- multi-failure-domain Path Assurance and control/data-plane separation;
- ordinary-user runtime safety guidance grounded in evidence grades rather than invented risk scores;
- product-policy vs upstream-policy separation;
- XBoard source/image/runtime security approval gates;
- neutral target naming (`cc` / `cx`) in active product code, schemas, UI and documentation;
- package governance: current canonical + core history only, no third-party/reference source archives in formal delivery.

See documents 215–230.


## v1.9 Addendum D — Protocol Convergence, Egress Assurance, Privacy Guard & Recovery Hardening

Addendum D supersedes only the paid-beta transport-scope clauses that previously described the critical path generically as “Xray-to-Xray”. The core remains Xray-to-Xray, but every beta US relay now exposes three deliberately different transport lanes under one pinned Xray-core: `VLESS + XHTTP`, `VLESS + REALITY`, and Xray-native `Hysteria2`. All lanes converge on the same Runtime Slot egress binding and the same Dedicated Static SOCKS5 identity.

Addendum D also freezes:

- SOCKS5 `CONNECT` and `UDP ASSOCIATE` as paid-beta P0 capabilities;
- TCP and UDP observations MUST resolve to the same fixed public egress identity;
- transport failover changes Path Generation, not Egress Identity, unless the egress endpoint itself is unhealthy;
- candidate-based recovery: block, prepare, probe, Re-Detect, then resume;
- Local Runtime Privacy Guard for VeloTok-owned AI requests;
- evidence-safe benchmark semantics and health hysteresis;
- signed component/helper manifests;
- six development delivery packs over the frozen four-repository topology.

See documents 231–247.


## v1.9 Addendum E — Runtime Lease, Native Reset, VM Optionality & Capability Boundaries

Addendum E keeps the Windows + US paid-beta architecture native and lightweight. It does **not** add a VM to the paid-beta critical path. It formalizes the runtime lifecycle patterns learned from current local-VM agent workbenches without making them product dependencies:

- **Runtime Ready Lease:** READY is scoped to explicit generations and freshness; material network, target, config, credential or environment changes revoke READY and force Re-Detect.
- **Fast Runtime Reset (`RESET_IN_PLACE`):** preserve Windows, projects and approved toolchain while rebuilding VeloTok-owned target/account/config/network state.
- **Clean Runtime Rebuild (`CLEAN_REBUILD`):** create a fresh Runtime Generation, reinstall the approved target, restore only explicit Project Continuity, verify, then commit; the old generation remains recoverable until success.
- **Native-first runtime:** `NATIVE_PROTECTED_RUNTIME` remains the Windows paid-beta default. `ISOLATED_VM_RUNTIME` is a P2 mode for workloads that truly need a kernel/hypervisor boundary.
- **Host capability boundaries:** external/isolated runtimes may access host abilities only through explicit capability declarations, least privilege and user/policy approval.
- **Virtualization bypass regression:** QEMU/WHPX, virtual NIC, local proxy cores, TUN/TAP, forwarded traffic and raw/UDP paths are mandatory WFP bypass test cases before claiming Full Device Protection.
- **Project filesystem safety:** a VM or sandbox does not make a writable shared project safe; Worktree Guard / Project Continuity remain independent controls.
- **No hardware-identity marketing:** native reset/rebuild cleans the managed runtime; it does not claim to become a new physical machine or spoof hardware identity.

See documents 248–260.
