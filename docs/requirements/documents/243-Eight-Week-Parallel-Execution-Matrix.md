# Eight-Week Parallel Execution Matrix

| Week | Contracts | Portal | Desktop | Egress | Integration/QA |
|---|---|---|---|---|---|
| W1 | Slot/Device/Egress/Ready schemas | DB migrations | skeleton/service IPC | relay/provider skeleton | fixtures + CI smoke |
| W2 | protocol/privacy contracts | subscription/entitlement | installer/Doctor skeleton | Xray three lanes + SOCKS harness | contract parity |
| W3 | compatibility/events | device lease/admin | WFP + compatibility lock | provider lease + endpoint states | path fault fixtures |
| W4 | freeze beta interfaces | activation UX | WFP protected path | three-lane E2E | **Critical Path Gate** |
| W5 | recovery contracts | support/intelligence hooks | capsule/recovery/privacy | egress recovery/hysteresis | fault injection |
| W6 | only approved changes | renewal/billing | target READY + recovery | same-IP path recovery | **E2E Gate** |
| W7 | release schemas | support/admin hardening | installer/updater/rollback | soak/provider failure | physical-machine alpha |
| W8 | compatibility freeze | paid beta ops | beta build | beta relay | **5–10 Paid Beta Gate** |

If W4 critical path fails, all non-critical feature work pauses.
