# 187 — MacBook Pro Development Control Environment

The MacBook Pro is the development and multi-Agent control plane, not the Windows production acceptance environment.

Permitted development stack:

- Shadowrocket global/TUN networking for the developer machine;
- CC Runtime Safety Reference as a CC-specific development environment guard/reference;
- Omnigent orchestration;
- CC implementer;
- CX reviewer;
- Git worktrees and four isolated repositories.

## Important routing exceptions

Developer networking must preserve required local paths such as:

- loopback/localhost;
- LAN services intentionally used for development;
- Tailscale/private infrastructure;
- Docker/local development endpoints.

## Scope boundary

CC Runtime Safety Reference may validate useful host/network properties, but it is not the VeloTok product and does not establish CX target readiness. It must never become a production dependency.
