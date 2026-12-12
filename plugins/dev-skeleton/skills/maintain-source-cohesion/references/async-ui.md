# Async And UI Boundaries

Use the relevant sections when changing asynchronous lifecycle, state projection, gesture,
localization, or packaged UI ownership.

## Own Complete Lifecycles

- Treat independently cancellable jobs, retries, watchers, task-result types, timers, and completion
  handlers as stronger boundary evidence than line count.
- Move the workflow's admission, identity, state, and terminal handling together, including progress,
  cancellation, retry, and destruction wait where supported. Moving only the worker call leaves the
  facade as the hidden lifecycle owner.
- Keep the visible affordance equivalent to the state machine's acceptance policy. An available
  action must be admitted atomically, rejected visibly, or queued; never let a shared task slot turn
  it into a silent no-op.
- Preserve queued intent across retryable or superseded background results. Clear it only at a named
  terminal failure, cancellation, identity change, or successful handoff.
- Let the facade arbitrate genuinely shared application lifecycle, but keep operation-specific
  pacing, counters, progress snapshots, and terminal policy with the operation.
- Keep consequential recovery choices with the failure they resolve. Retry, cancel, destructive
  bypass, resume, and exit authority form one recovery contract, not presentation alone.

## Own State Projections

- Keep asynchronous collection projection with its snapshot, query identity, stale-result rejection,
  and invalidation policy. Move selection, request scheduling, and terminal cleanup with the projection
  when it owns them.
- Batch mutations need consistent item identities from normalization and deduplication through
  the backend request, partial-success reporting, and downstream invalidation.
- When queries populate incompatible subsets of one value type, use responsibility-specific
  summary/detail contracts or explicit presence. Do not overload zero or empty values to mean both
  "not requested" and valid domain data.
- A shared status display needs a clear priority policy. On locale changes, retranslating the
  selected message preserves that policy. Replaying cached messages can let callback order
  decide which one wins.
- Retranslate product-supplied display names, but preserve user-authored text byte-for-byte.

## Extract UI Components Completely

- Move a component with the state, interaction, trigger, geometry, and transient UI it owns.
- Keep anchored popups, overlays, menus, and inspectors with the trigger and coordinate conversion
  that place them.
- Extract direct manipulation as one gesture lifecycle: admission, coordinate normalization,
  drag/click classification, sampling, commit or cancel cleanup, and pointer affordance.
- Keep high-frequency gesture samples in ephemeral interaction state. Coalesce or throttle
  expensive preview work, and cross history, persistence, or authoritative model boundaries only
  at intentional checkpoints such as gesture completion.
- Treat readiness at pointer admission as permission to start, not a recurring condition that can
  silently revoke an active capture. Finish or explicitly cancel the admitted lifecycle when an
  asynchronous dependency changes.
- Views that share a drawing rule can reuse the renderer while retaining independent selection
  and gesture lifecycles.
- For complex visualizations, separate defensive semantic projection, rendering algorithms, and
  presentation controls when they evolve independently. Make renderer and shell consume the same
  validated projection.
- Treat translator context, resource namespace, component registration, imports, and helper-object
  ownership as part of a declarative component's boundary.

## Validate Runtime Ownership

The relevant evidence depends on the failure the change could introduce.

- Loading a packaged component can expose missing registration, resources, or imports.
- A representative interaction exercises pointer, focus, accessibility, signal, or control wiring
  that direct controller calls bypass.
- Switching languages on the same live object tree and back can expose stale translations.
  The project determines the scope of language coverage.
- A successful run can still emit relevant binding, resource, provider, or lifecycle warnings.
- Reject stale presentation callbacks with a complete resource or request identity. A visible
  generation counter alone is insufficient when storage, scale, color state, or backing resource
  can change independently.
- Visual checks can reveal clipping, overlap, or spacing errors in representative layouts.
- A foreground action competing for a busy background slot can appear to succeed while losing
  the user's intent. The final observable effect is what matters.
