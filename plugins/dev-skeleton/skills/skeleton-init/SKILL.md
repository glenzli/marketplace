---
name: skeleton-init
description: Initialize SKELETON.md, REVIEW_SKELETON.md, and AGENTS.md for a repository adopting dev-skeleton, or replace an explicitly selected context setup. Use skeleton-refresh for existing orientation or legacy migration.
---

# Skeleton Init

Give a new maintainer enough context to find the right source and understand the project's
durable constraints.

## Scope

For first adoption, create the missing files using their respective bundle templates.

- [SKELETON.md](../../templates/SKELETON.md) for purpose, boundaries, sources of fact, and navigation.
- [REVIEW_SKELETON.md](../../templates/REVIEW_SKELETON.md) for priorities, red lines, and verification.
- [AGENTS.md](../../templates/AGENTS.md) for project instructions and where to verify facts.

Preserve existing files unless replacement is explicitly in scope. Use `skeleton-refresh` for
existing orientation or migration from `DEV_SKELETON.md`. Report a missing required template as
an incomplete bundle. Avoid inventing a replacement.

## What Belongs

Adapt the templates to the repository. Ground durable choices and invariants in relevant source,
configuration, tests, or maintained documentation. Mark uncertainty. Omit sections that add no
project-specific information.

A compact map helps when it shortens the route from a concern to a stable entry and its owner.
Keep README focused on its audience. Leave current behavior and function-level details in source.
Exclude call graphs, generated indexes, and module or test inventories. The guidance should
survive routine edits.
