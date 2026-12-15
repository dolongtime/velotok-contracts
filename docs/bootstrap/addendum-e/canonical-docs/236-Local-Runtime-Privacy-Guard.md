# Local Runtime Privacy Guard

VeloTok-owned AI features MUST inspect and protect sensitive material before a request leaves the device.

## Position

```text
Doctor / Support / Runtime Intelligence
              │
              ▼
     Local Runtime Privacy Guard
       ├ Secret Detector
       ├ PII Detector
       ├ Custom Rules
       ├ MASK / WARN / BLOCK
       ├ SecretRef Resolver
       └ Audit Receipt
              │
              ▼
          AI Connector
              │
           Backend
```

## Default handling
- API key: MASK.
- private key: BLOCK.
- password: MASK or BLOCK by policy.
- session cookie/token: BLOCK by default.
- email/phone: configurable MASK.
- internal host/project codename: custom rule.

## SecretRef rule
Prefer opaque `SecretRef` over unconditional placeholder rehydration. A tool executor may resolve a SecretRef only for an allowlisted parameter and target connector. Model-visible text never receives the raw value.

## Boundary
The guard applies to VeloTok-owned AI requests. It does not silently MITM or inspect the native CC/CX provider traffic outside VeloTok ownership.
