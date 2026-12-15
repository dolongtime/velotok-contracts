# ISOLATED_VM_RUNTIME — P2 Optional Mode

A virtual machine is **not** required for the Windows + US paid beta. Native WFP + Runtime Capsule remains the default because it is lighter, integrates better with the host and avoids a second OS maintenance surface.

## Use VM mode only when the workload requires

- an explicit kernel/hypervisor boundary;
- untrusted/high-risk agent execution;
- a separate guest OS;
- disposable/templated desktop state;
- stronger host filesystem default-deny than native process controls can provide.

## Costs

- RAM/CPU/disk/boot overhead;
- guest patching and image lifecycle;
- virtual networking/MTU/DNS complexity;
- GPU/audio/USB/desktop bridge complexity;
- writable shared folders can still damage host projects;
- host capability bridges reopen selected attack surface.

## Architectural rule

VM mode must implement the same Ready Contract, Egress policy, Privacy Guard, Evidence and Recovery semantics as native mode. VM is a runtime adapter, not a second product architecture.
