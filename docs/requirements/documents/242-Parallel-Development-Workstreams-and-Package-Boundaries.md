# Parallel Development Workstreams & Package Boundaries

The product remains **one Program / four code repositories**. Addendum D packages work into six delivery workstreams:

0. **Program Lead** — orchestration, dependency/ADR/merge/go-no-go; no fifth repo.
1. **Contracts** — Wave 0 first, then continuous stewardship; `velotok-contracts`.
2. **Portal** — commerce, subscription, slot/device, support/intelligence integration; existing `velotok-portal`.
3. **Desktop** — Windows Service, WFP, Doctor, target adapter, Privacy Guard; `velotok-desktop`.
4. **Egress** — XBoard/Xray three-lane relay, Static SOCKS5, provider leases, recovery; `velotok-egress`.
5. **Integration & QA** — cross-repo harness, Windows physical acceptance, W4/W6/W8 gates; no additional product repo.

Contracts establish machine agreements before the three implementation repos diverge. Integration/QA starts early but cannot silently patch another repository’s contract.
