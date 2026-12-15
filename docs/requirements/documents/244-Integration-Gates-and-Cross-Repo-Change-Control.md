# Integration Gates & Cross-Repo Change Control

## Gates
- **G0 Contract Gate:** schemas/examples/codegen agreed before implementation merge.
- **G1 Component Gate:** each repo passes local unit/static tests.
- **G2 W4 Path Gate:** Windows device reaches target only through approved managed path; deliberate path removal blocks immediately.
- **G3 W6 E2E Gate:** purchase → device → egress → Desktop → Doctor → target READY → recovery → renewal.
- **G4 W8 Paid Beta Gate:** signed build, rollback, physical Windows evidence, support playbook and incident capture.

Cross-repo behavior changes require a contract PR first. Human retains final merge authority; CC implements, CX reviews.
