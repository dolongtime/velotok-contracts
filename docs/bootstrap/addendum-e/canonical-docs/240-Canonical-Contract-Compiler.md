# Canonical Contract Compiler

A Runtime’s desired state is authored once and projected into owned enforcement surfaces.

```text
Desired Runtime Contract
  ├→ WFP policy
  ├→ Xray client/server config
  ├→ Egress binding
  ├→ DNS policy
  ├→ Target runtime profile
  └→ Doctor expected state
```

This prevents five manually-maintained configurations from becoming five competing truths.

Compiler output is derived state. READY still requires independent observation.
