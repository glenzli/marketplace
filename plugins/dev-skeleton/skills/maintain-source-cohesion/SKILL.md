---
name: maintain-source-cohesion
description: Assess ownership when adding, sharing, or splitting responsibilities, moving code or tests across boundaries, or revisiting recurring fixes and exceptions. Also use for substantial changes that put established behavior at risk, even within one owner. Skip routine low-risk edits.
---

# Maintain Source Cohesion

A semantic owner is the module, component, type, or package responsible for a behavior's state,
mutation authority, lifecycle, invariants, and failure policy.

## Orient

Use the nearest `SKELETON.md`, falling back to legacy `DEV_SKELETON.md`. If neither exists, follow
the repository's declared orientation entry, such as `AGENTS.md` and its design record or architecture
map. Reuse unchanged orientation already read unless entering a new subsystem. Verify implementation
facts in the relevant source.

## Judge the Boundary

- A useful boundary keeps ordinary changes local. Direct wiring, branches, and some repetition are
  reasonable when dependencies are explicit and the effects stay contained.
- A cohesive domain, pipeline, or ABI can be large. Size, churn, and contention are clues. A routine
  change that requires understanding unrelated concerns is stronger evidence of misplaced ownership.
- Which callers should receive the same fix? Repeated fixes across call sites can reveal a shared
  rule. One owner keeps the rule consistent. Share the wider flow when that simplifies changes too.
- Accumulating caller-specific exceptions can expose independent policies, lifecycles, or failure
  modes. A narrower shared operation or separate flows may fit better.
- State that must change or roll back atomically belongs together, even across models, caches,
  and projections.

## When Responsibilities Move

- Favor the smallest complete responsibility that helps the task. Narrow temporary wiring can be safer
  when concurrency, migration risk, or an unstable contract complicates extraction.
- A new owner needs a clear responsibility and a reason to evolve independently. Wrappers that
  leave decisions in the old owner rarely reduce coupling.
- State, helpers, lifecycle policy, and focused tests usually follow the responsibility. Public
  declarations may still belong at a compatibility boundary. Preserving behavior during a move
  makes the effects of later changes easier to see.
- Keep entries and facades focused on composition, compatibility, and shared lifecycle coordination.
  Let implementations consume direct dependencies instead of an umbrella or lexical prelude.
- Remove obsolete implementations and navigation links within scope. Refresh orientation only
  when a stable responsibility or route changes. A nested skeleton can help when source entries
  alone leave a large subsystem hard to navigate.

## Preserve the Affected Contracts

- Preserve public APIs, reachable signature types, schemas, ABI, serialization, ordering, numeric
  behavior, and identity unless the task changes them.
- For risky changes, a few representative cases can provide a useful baseline. Comparisons work
  best with the same inputs at real entry points under similar conditions. Let the cases evolve
  as usage and failures reveal gaps or misleading examples.
- Before-and-after results show what changed. The intended contract determines whether a difference
  is a regression. A revised expectation needs a reason independent of the new output.
- Private invariants are easiest to test with their owner. Integration claims depend on the actual
  boundary between owners. Keep production internals private and exercise the production logic.
- A move can break build, binding, packaging, or registration paths independently. Production and
  test builds can expose different dependencies. Linking or loading the real consumer can reveal
  omissions that compilation misses.
- Where a split risks losing declarations, tests, or registrations, comparing their identities
  can catch omissions even when totals match.

## Load Guidance for the Changed Boundary

- [async-ui.md](references/async-ui.md): moving asynchronous lifecycle, state projection, gesture,
  localization, or packaged UI ownership.
- [native-cross-language.md](references/native-cross-language.md): changing ABI, FFI mappings,
  translation-unit or embedded-language ownership, generated bindings, or build registration.
- [durable-state-and-handoffs.md](references/durable-state-and-handoffs.md): changing durable mutation
  authority, external handoffs, publication, or recovery.
- [large-payload-and-acceleration.md](references/large-payload-and-acceleration.md): changing buffer
  lifetime, cache identity, resource admission, execution paths, or preview geometry.
- [test-topology-and-migration.md](references/test-topology-and-migration.md): reorganizing mixed
  suites, test visibility, runner reachability, or a repository-defined topology migration.

Use only the notes relevant to the risk at hand. The project defines required checks, layouts,
and commands. Explain a design choice when the tradeoff is likely to surprise the next maintainer.
