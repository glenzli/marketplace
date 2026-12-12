# Test Topology And Migration

Use the relevant sections when reorganizing mixed suites, test visibility, runner reachability,
or a repository-defined topology migration. Inline tests or a large suite alone are not a trigger.

## Respect Local Test Shape

- Follow language-native mechanisms and the repository's maintained test conventions unless the
  task explicitly changes that policy.
- Do not impose one physical layout, inline-test cap, or migration gate from this reference. Keep
  those choices in the repository that owns their costs and enforcement.
- Reconsider the current shape when tests obscure the production owner, require unrelated fixtures
  or setup, or repeatedly force one concern to change another concern's suite.
- Keep private-invariant tests with the production owner and cross-owner tests at the real product
  boundary. Shared runner registration is fine when it does not hide the tested responsibility.
- Name suites by production responsibility. Existing `unit` or `integration` directories may still
  organize test levels; avoid using broad labels or numbered parts as the only ownership signal.

## Preserve Real Reachability

- Integration evidence depends on the real build or import boundary. Compiling a private
  implementation separately in a test can hide missing registration or different build flags.
- Code reached only by tests may be test support, an experiment, or a missed production dependency.
  Its intended use determines where it belongs.
- Moving a nested test can change what it can access. Adjacent tests or narrow internal visibility
  can preserve coverage without expanding the public API.
- Tests that need external fixtures should remain buildable, with discoverable prerequisites and
  a way to run them. Permanently disabled code can silently drift.
- Retire assertions and registrations that the migration demonstrably supersedes. A disabled
  test may still describe a supported contract with an unmet prerequisite.

## Keep Test Support Owned

- Local fixtures keep setup easy to understand. Shared builders or harnesses help when callers
  rely on the same setup and would otherwise have to keep it in sync.
- Let fixtures construct inputs and record observable effects. Keep pass/fail conclusions in the
  consuming test instead of hiding assertions in shared mutable support.
- Import production contracts and fixtures directly. Do not recreate an umbrella prelude through
  wildcard imports or a generic support module.
- Test production-owned validators, parsers, normalizers, and policy directly through narrow
  internal visibility. Do not copy their implementation into test support.
- Separate local invariants from orchestration checks when they fail for independent reasons.
  Keep a scenario intact when the interaction itself is the contract.

## Respect Repository-Owned Migration Policy

- Introduce or enforce a cap, baseline, ratchet, or history requirement only when the repository
  explicitly owns that migration policy. Do not create enforcement tooling merely because legacy
  test debt exists.
- Tracking the identities of legacy exceptions can reveal new violations even as the total
  count falls. Follow the project's rules for retiring exceptions.
- Validate against the review base or history required by the local contract. If that evidence is
  unavailable, report the gap instead of inventing a weaker comparison.
- Keep migration policy, exceptions, commands, and checker implementation in the repository. Apply
  cohesion review to the checker so enforcement does not become another generic hub.

## Split Suites Without Losing Contracts

- Focused tests usually follow the responsibility. Facade and cross-owner contracts may still
  belong at the original boundary.
- A suite can compile while tests silently disappear. Comparing runner registrations by name
  helps when discovery or registration changes.
- A moved suite still needs its compile definitions, generated fixtures, dependencies, environment,
  platform gates, labels, and timeouts. The generated registry can reveal overwritten properties.
- When imports or build settings diverge, production and test configurations can each hide
  missing dependencies in the other.
