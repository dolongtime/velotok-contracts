# Static SOCKS5 Capability Contract

Paid beta requires a Dedicated Static SOCKS5 endpoint to prove more than the label “SOCKS5”.

## Required commands

```text
SOCKS5 CONNECT        REQUIRED
SOCKS5 UDP ASSOCIATE  REQUIRED
SOCKS5 BIND           NOT REQUIRED
```

## Required properties
- username/password or equivalent non-exported server-side authentication;
- IPv4 destination support;
- domain-name destination support;
- same-IP renewal for long-lived active binding;
- stable endpoint credentials or secret-reference rotation that does not expose raw credentials to Desktop;
- TCP and UDP traffic must observe the **same fixed public IP**;
- no request/session-level public-IP rotation.

## Acceptance probes
1. TCP CONNECT to HTTPS/443.
2. UDP ASSOCIATE to controlled UDP echo/DNS probe.
3. UDP/443 or QUIC-capable controlled probe where available.
4. TCP observed IP vs UDP observed IP equality.
5. long-lived UDP association stability.
6. provider lease renewal preserving the same IP.

Unknown capability is `UNVERIFIED`, never assumed PASS from marketing copy.
