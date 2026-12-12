---
name: skeleton-refresh
description: Update existing repository orientation when durable intent, source authority, ownership, navigation, constraints, or review priorities change; also migrate legacy DEV_SKELETON.md. Skip first-time initialization and routine implementation edits.
---

# Skeleton Refresh

Would the existing guidance send a maintainer to the wrong place or lead them to rely on an
outdated assumption? Changes to purpose, platform or release boundaries, authority, ownership,
invariants, review priorities, or red lines can warrant a refresh. Routine implementation and
test churn rarely do.

## Existing Orientation

Prefer `SKELETON.md`, falling back to legacy `DEV_SKELETON.md` or the project's declared entry.
Respect the separate purpose of design records. If orientation is missing, flag the gap and
use `skeleton-init` only when adoption is in scope. For an intended legacy migration, carry
durable content forward and retire the superseded copy.

## Useful Changes

Ground changes in the relevant authoritative files and mark uncertainty. A corrected route or
a shorter description of a responsibility often suffices. A nested skeleton earns its place
when existing entries leave a large subsystem hard to navigate.

Trim stale guidance within scope. Current mechanics, feature status, and version constants
belong in maintained source. The map should stay useful across routine refactors.
