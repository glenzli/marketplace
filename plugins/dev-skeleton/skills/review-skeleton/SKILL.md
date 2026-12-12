---
name: review-skeleton
description: Use for code review (CR), PR review, design or documentation review, and change assessment in repositories using dev-skeleton. Ground findings in source and use REVIEW_SKELETON.md for project priorities.
---

# Review Skeleton

Use `REVIEW_SKELETON.md` for priorities and red lines in `Block`, or follow the project's equivalent
guidance. Consult `SKELETON.md` or its legacy fallback `DEV_SKELETON.md` when purpose or ownership
matters. Reuse relevant guidance while it remains current.

Ground findings in the material under review, including the actual diff when available.
Verify implementation claims against relevant source, config, tests, or release artifacts.
If guidance conflicts with implementation facts, trust the source and flag the drift.

## Focus

- Purpose, scope, and risks to runtime, compatibility, or release contracts.
- Concrete costs of misplaced ownership or needless layers, such as a rule drifting across
  implementations or a shared abstraction forcing unrelated callers to change together.
- Evidence proportionate to risk. Do representative cases reveal unintended changes?
  What supports a change to expected results?
- Conflicting sources of truth or stale guidance.

## Findings

Prioritize concrete findings by severity, citing files and lines where useful. Distinguish
correctness issues from design preferences and identify material gaps in verification.
