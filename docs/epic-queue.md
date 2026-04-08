# EPIC QUEUE

> Epics that were blocked by domain locks during concurrent execution. Entries are added automatically when `/architect` or `/epic` hits a locked domain. Entries are marked READY automatically when `/seal` frees the blocking domain.

## STATUS LEGEND

- **BLOCKED** — Waiting for another epic to seal the domain.
- **READY** — Blocking domain has been sealed. Safe to re-run.

## QUEUE

| Status | Epic | Blocked On Domain | Blocked By Epic | Queued At |
|--------|------|-------------------|-----------------|-----------|
