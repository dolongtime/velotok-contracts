# Host Capability Bridge and Permission Boundaries

Isolation is not absolute once an isolated runtime can act on the host. The safe model is **default deny + explicit capabilities**, not a generic unrestricted host shell.

## Capability classes

- `files.read` / `files.write` with path scope;
- `commands.exec` with allowlisted command/tool scope;
- `screen.observe`;
- `input.control`;
- `network.connect` with destination/protocol scope;
- `app.open` / `app.automation` where supported.

## Requirements

Every capability has owner, scope, risk tier, user/policy approval, audit receipt and revocation. High-risk capability grants are never inferred from a lower-risk grant.

A broad `run_any_shell_command` bridge is treated as equivalent to a major trust-boundary expansion.

## VeloTok mapping

Native target/tool adapters already implement much of this boundary. If future VM or external harness integration is added, it must use the same Capability Registry instead of inventing a separate permission universe.
