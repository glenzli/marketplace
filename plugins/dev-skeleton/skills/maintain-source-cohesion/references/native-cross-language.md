# Native And Cross-Language Boundaries

Use the relevant sections when changing ABI, FFI mappings, translation-unit ownership, embedded
language ownership, generated bindings, or build registration.

## Preserve Public Contracts

- Keep a centralized declarative ABI, wire schema, or ordered variant registry together when its
  namespace, field order, membership, generated header, or type identity is the auditable contract.
  Extract behavior-rich conversion and lifecycle policy behind it instead of fragmenting declarations.
- PIMPL, opaque storage, or a single facade can hide independent protocol families, lifecycles,
  and groups of consumers. Their reasons to change reveal the actual boundaries.
- When splitting an interleaved public hub, account for its types, functions, overloads, aliases,
  constants, and forward declarations so none lose their intended owner or visibility.
- Types in affected public signatures, including requests, results, errors, callbacks, and aliases,
  must remain nameable through the intended public surface.
- Use declarations without definitions only where the language safely permits incomplete types.
  Require complete owners for by-value state, variants, optionals, and inline behavior.
- Keep a complete sum type with the family it closes over when ordering or membership affects
  persistence, ABI, wire identity, or exhaustive dispatch.
- Let the owner of a complete sum type also own exhaustive dispatch and representation-specific
  validation. Do not make every workflow reopen the aggregate with parallel visits.

## Complete Compilation Ownership

- Move declarations, out-of-line implementation, private helpers, and focused validation to the
  same semantic owner.
- Expose the smallest responsibility-named internal contract between translation units. Do not
  recreate a hub as `internal`, `common`, or `helpers`.
- Moving a file-local or anonymous-namespace helper across units can change linkage or expose
  private names. A new module or namespace level can also change package-private, `protected`,
  friend, or parent-relative access.
- Direct includes and imports expose dependencies that an incidental include order, umbrella
  prelude, or transitive import can hide.
- Keep compatibility or umbrella headers as stable public indexes when needed, but make production
  implementations consume narrow responsibility-named headers.
- Treat an embedded shader, SQL program, generated-language block, or other independently evolving
  DSL as its own language owner even when hosted in one native source file.

## Own Bridge Contracts

- A shared projection can keep both directions of a bridge consistent when surrounding workflows
  diverge. Nested identities, bounded collections, optional fields, geometry, and history metadata
  are easy to lose in translation.
- Give cross-language values explicit presence and units. Do not let default values hide fields that
  one route forgot to populate.
- Keep structural boundary validation separate from route-dependent capability negotiation. The
  selected backend owns executability and provider policy.

## Validate Affected Build and Consumer Contracts

- Compilation and dependency tracking need to cover the same units. Explicit source lists,
  generated-binding dependencies, rerun manifests, IDE projects, packaging targets, and
  registration tables can drift independently. Reuse maintained checks where available.
- A missing object behind a language bridge can survive type checking and compilation. Linking
  a real consumer exposes the omission. A clean build helps when stale objects could mask it.
- A production-linked mapping check can reveal dropped fields or changes in optionality, units,
  enum values, and identities that lower-level codec tests miss.
- Where canonical bytes or digests define identity, fixtures can reveal compatibility breaks
  that a behavioral check misses.
- Comparing declarations or symbols across a split can expose omissions. Definitions and
  intentional forward declarations carry different obligations.
