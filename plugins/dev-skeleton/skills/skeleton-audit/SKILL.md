---
name: skeleton-audit
description: Audit repository orientation for stale claims, excessive detail, unclear source authority, and unnecessary ceremony. Use for an explicit skeleton audit, not a general code review. Recognize canonical, legacy, or repository-declared navigation.
---

# Skeleton Audit

Audit the guidance a maintainer actually uses. Prefer `SKELETON.md`, falling back to legacy
`DEV_SKELETON.md` or the declared entry in files such as `AGENTS.md`. Flag a missing entry.
Respect the separate purposes of README and design records.

## Where Guidance Can Fail

- **Navigation.** Can a newcomer find the owner of a real concern through stable source entries?
  Nested maps help when they resolve actual ambiguity.
- **Authority.** Are purpose, invariants, and boundaries grounded in maintained artifacts?
  Does the guidance direct the reader to source to verify implementation facts?
- **Review.** Are priorities and verification expectations clear? Are project red lines explicit
  in `Block` or its local equivalent?
- **Upkeep.** Implementation inventories, version details, and current execution paths can turn
  routine refactors into documentation work. Clear refresh boundaries limit that cost.
- **Judgment.** Does a prescribed step protect a concrete constraint? Consider what a mandatory
  sequence, classification, or report adds to the decision.

Prioritize findings with practical consequences. Cite the affected guidance and suggest a
proportionate correction. Missing template sections or different filenames matter only when they
cause a real problem. Tooling needs evidence of repeated failures that guidance cannot resolve.
