# Roadmap Achievement Evidence Standard

**Scope:** every roadmap, milestone, programme, release report and status board in this repository.

## APPROVED — achievement only

**APPROVED may be presented only when a roadmap goal has actually been reached and all four live-evidence conditions have passed.** APPROVED is never a permission, consent, readiness, review, planned-work or authorization status. Record authorization separately, scoped to actor, action, target and time.

A roadmap goal may be marked APPROVED only when all four conditions pass:

1. **PRESENCE** — relevant live data has been retrieved from the authoritative source for the exact target system and environment. The data exists, is current for the claim, and is linked to the goal, artifact and time window. Static documents, screenshots alone, mocks, fixtures, cached assertions and code existence do not satisfy this condition.
2. **MEANING** — the data has been interpreted correctly in its operational context. State what each material signal proves, what it does not prove, and why the source is authoritative for the claim.
3. **LOGIC** — the evidence is logically consistent with the stated roadmap outcome, dependencies and expected result. Evidence must support the whole claimed outcome, not merely an adjacent event or intermediate step.
4. **VERIFICATION** — compare the observed result with explicit acceptance criteria. Record the check, result, source references, timestamp, repository/branch/commit and relevant environment. Confirm that no contradictory evidence or unmet critical criterion remains.

If any condition is missing, stale, ambiguous, contradictory or incomplete, do not use APPROVED. Retain the factual operational status **READY**, **BLOCKED**, **FAILED** or **VERIFIED**, and record the exact evidence gap or next action. VERIFIED may describe a completed technical check; it does not automatically mean the broader roadmap goal has been achieved.

## Required achievement record

- Goal identifier and exact outcome claimed.
- Authoritative live-data source and retrieval timestamp.
- Traceable record identifiers or evidence links, with secrets and personal data excluded.
- Interpretation, limitations and source authority.
- Logic check against the expected outcome and dependencies.
- Explicit acceptance criteria and pass/fail results.
- Repository, branch, commit/artifact and environment where applicable.
- Contradictory evidence, residual risk and recovery path.

**Rule:** no live data → no APPROVED.

**Display rule for authorization states:** do not present APPROVED as a PR, permission, payment, provider, policy, workflow or general authorization status. Keep any legacy serialized enum internal for compatibility and render it as OWNER AUTHORIZATION RECORDED or OWNER DECISION RECORDED. The word APPROVED is reserved for a roadmap goal that has actually been reached and passed all four live-evidence conditions.