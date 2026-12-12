# Large Payload And Acceleration Boundaries

Use the relevant sections when changing buffer lifetime, cache identity, resource admission,
execution paths, or preview geometry for large payloads.

## Own The Payload Lifecycle

- Treat allocation, ownership, format, dimensions, stride, color or sample interpretation,
  synchronization, and release as one payload contract.
- Budget copies across the full producer-to-consumer path. Removing one obvious copy is not useful
  if encoding, bridge conversion, upload, or presentation immediately recreates it.
- Let zero-copy views borrow from a stable owner whose lifetime is explicit. A pointer plus length
  is not an ownership model.
- Keep immutable source data separate from mutable working state and presentation caches. Make each
  invalidation boundary name the identity it invalidates.
- Use byte or resource cost for admission and eviction, then enforce aggregate resident limits.
  Entry count alone does not bound memory when payload dimensions vary.
- Keep visibility, readiness, and residency distinct. Something may be visible but backed by stale
  data, ready but not admitted to memory, or resident but no longer current.

## Keep Execution Decisions Consistent

- Query, cache lookup, scheduling, and execution need to agree on normalized inputs, chosen path,
  resource requirements, and provenance. A shared plan can help when independent decisions drift.
- Keep fallback selection and accelerated execution behind one semantic contract. Record which path
  produced an output so failures and performance regressions remain diagnosable.
- Portable fallback behavior should remain available without the optional adapter. Changes to
  that dependency boundary can warrant checking builds with and without it.
- Cache compiled or prepared resources by their complete semantic identity, not a convenient subset
  of visible parameters.

## Preserve Authored Topology When Present

Apply this section only when a payload derives from authored continuous geometry or time-domain intent.

- Model authored input as paths, regions, envelopes, kernels, or other semantic primitives before
  sampling it into execution-specific points, frames, or tiles.
- Keep coordinate transforms explicit and invariant across preview scale, full resolution, tiles,
  crop, orientation, and display projection.
- Define overlap and boundary policy with the algorithm owner. Tiling must not introduce seams,
  truncate support regions, or change edge behavior.
- Keep sampling density an execution detail derived from scale and support radius, not persisted
  user intent unless the product contract explicitly requires it.

## Measure The Final Consumer

Performance claims need evidence at the level users experience. Existing measurements may suffice
when their inputs and execution path still apply.

- Select metrics for the risk: copies and peak memory for ownership changes; first-use and warm
  latency for execution changes; cancellation delay and stale results for scheduling changes.
- Separate preparation, execution, transfer, and presentation timing when locating a bottleneck.
  Kernel time alone cannot establish interactive performance.
- Keep any added diagnostics bounded. Do not introduce a full metric matrix for a mechanical move.

## Validate Parity And Pressure

- Portable checks can cover coordinate math, plan identity, admission, eviction, cancellation,
  and fallback behavior.
- Hardware parity needs representative outputs from the actual accelerated path and an accepted
  reference with domain-appropriate tolerances. Tile borders or odd dimensions can expose errors
  that ordinary inputs miss.
- Pressure, supersession, scale changes, or resource loss can reveal stale work and failed memory
  recovery after changes to lifetime, admission, or invalidation.
- Broader hardware and performance matrices belong to the repository's validation policy.
