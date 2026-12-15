# Local VM Runtime Reference Patterns — Admitted Without Dependency

Recent open-source local agent workbenches provide useful evidence that developers value one-click isolated environments, fail-closed networking, persistent runtime state, account continuity, capability-based host bridges and simple READY-first UX.

VeloTok admits the following patterns:

- READY as a revocable lease rather than a permanent boolean;
- persistent environment generations;
- transactional fast reset vs template/clean rebuild;
- capability-scoped host bridge;
- optional VM runtime adapter;
- no direct-network fallback when the approved path is lost;
- simple workbench home state instead of dashboard overload.

VeloTok intentionally does **not** admit as beta dependencies:

- BYO third-party proxy as the product's primary network model;
- VM-required architecture for every user;
- public UDP restrictions that conflict with the paid-beta SOCKS5 UDP ASSOCIATE contract;
- one shared writable environment as proof of project isolation;
- hardware-identity randomization as a Runtime Assurance objective;
- third-party source/binary archives in the formal Canonical package.
