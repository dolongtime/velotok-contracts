# Virtualization and Proxy Bypass Regression Corpus

Full Device Protection must prove that alternate host processes and virtual networking cannot silently bypass the approved path.

## Paid-beta/P1 regression cases

- QEMU/WHPX process creates outbound TCP;
- guest traffic NATed/forwarded through host;
- virtual NIC traffic;
- local proxy core process (for example a generic proxy runtime);
- TUN/TAP adapter;
- host system proxy disabled/enabled;
- forwarded UDP;
- raw/alternate socket paths where Windows permits;
- IPv4 TCP and UDP;
- DNS outside managed path;
- local LAN forwarding attempt;
- VM guest attempting direct egress while VeloTok path is blocked.

## Acceptance

When Full Device Protection is ON, any unapproved path is `BLOCKED`, regardless of whether the originating workload is the CC/CX target, a VM process, a proxy process or a virtual adapter.

Until these tests pass on supported physical Windows, the claim remains `UNVERIFIED`.
