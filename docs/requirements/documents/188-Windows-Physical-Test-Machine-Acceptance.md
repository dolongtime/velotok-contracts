# 188 — Windows Physical Test Machine Acceptance

At least one independent Windows 11 x64 physical machine is required before paid-beta approval.

VM-only acceptance is insufficient for the following areas:

- WFP boot-time enforcement;
- Windows Service lifecycle;
- reboot persistence;
- Full Device Protection;
- Emergency Recovery;
- device binding;
- installer/UAC behavior;
- Xray networking under real adapters;
- update/rollback;
- recovery after process/service/network faults.

VMs remain useful for UI, ordinary service logic, migration and disposable tests. Physical-machine evidence is required for privileged-network acceptance.
