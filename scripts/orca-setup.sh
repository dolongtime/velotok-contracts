#!/bin/bash
# Specification bootstrap check. This is not an application build or runtime test.
set -euo pipefail
orca_setup_root="$(CDPATH= cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd -P)"
cd "$orca_setup_root"
for orca_setup_file in AGENTS.md CLAUDE.md README.md orca.yaml docs/ORCA-ADOPTION.md docs/REFERENCE-RESOLUTION.md docs/requirements/WORKSTREAM.resolved.json; do
  if [ ! -f "$orca_setup_file" ]; then
    printf 'FAILED: missing bootstrap file: %s\n' "$orca_setup_file" >&2
    exit 1
  fi
done
if ! command -v shasum >/dev/null 2>&1; then
  printf 'BLOCKED: shasum is required for the specification integrity check.\n' >&2
  exit 2
fi
for orca_setup_dir in docs/bootstrap/addendum-e docs/requirements; do
  (cd "$orca_setup_dir" && shasum -a 256 -c SHA256SUMS.txt >/dev/null)
done
printf '%s\n' 'BOOTSTRAP_DOCS=VERIFIED' 'REFERENCE_RESOLUTION=PROVIDED_IN_docs/requirements/WORKSTREAM.resolved.json' 'APPLICATION_BUILD=NOT_RUN' 'RUNTIME_ACCEPTANCE=NOT_RUN'
