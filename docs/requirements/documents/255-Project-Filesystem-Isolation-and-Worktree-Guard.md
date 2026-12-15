# Project Filesystem Isolation and Worktree Guard

A VM, container or sandbox does not protect a project if the host project directory is mounted read-write. Runtime isolation and project-write isolation are separate concerns.

## Rules

- high-risk/parallel agent work uses dedicated Git worktree or an explicitly managed writable clone;
- Project Continuity points to a project identity, not an arbitrary mutable path;
- destructive target/tool operations remain subject to project ownership and rollback policy;
- a VM shared folder is never considered proof of filesystem isolation;
- clean rebuild/reset must preserve project source by default and never silently delete it.

## Desired outcome

`Runtime compromised` must not automatically mean `canonical project history lost`.
