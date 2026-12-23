# Engineering Discovery, Development and Operating Language

**Scope:** this repository's roadmaps, engineering queues, research, dashboards, issues and delivery reports.

## What research means
**Research is engineering work that reduces uncertainty and produces a buildable result.** It is not complete when a document is written. Every assignment must produce a reproducible problem and baseline, verified evidence, an architecture or interface decision, prototype, executable test, implementation plan, code/schema/infrastructure/product change, or measured outcome. A report alone does not complete an engineering task.

Market and competitor research matters only when it changes a product decision, engineering design, buyer definition, cost model, security boundary or roadmap priority.

## Delivery sequence
DISCOVER → VERIFY THE PROBLEM → DEFINE THE OUTCOME → DESIGN THE SMALLEST SYSTEM → BUILD → TEST → INDEPENDENTLY REVIEW → VERIFY THE RESULT → RECORD → CONTINUE.

Each task names its actual purpose, canonical repository, files, owner role, dependencies, next action, acceptance criteria, evidence source and recovery path. Prefer modular components, explicit interfaces, reversible changes and measurable outcomes.

## Clear operational language
Avoid generic dashboard/report labels "Blockers" and "Blocked". State the exact condition:
- WAITING ON PROVIDER EVIDENCE
- OWNER INPUT REQUIRED
- DEPENDENCY NOT READY
- RESTRICTED BY CURRENT SCOPE
- FAILED — name the check and evidence
- READY
- VERIFIED
- DEFERRED

Every waiting condition names the missing item, responsible party/system, next action and evidence needed to resume. Never disguise a failure as waiting or a policy restriction as a technical defect.

For compatibility, do not casually rename machine identifiers, API fields, persisted enum values, security decisions, route identifiers or historical evidence. Change human-facing labels first; migrate machine contracts only with versioning, tests, consumer inventory and a reversible migration plan.

## Roadmap achievement
APPROVED is an achievement label only. Use it only after authoritative live data proves PRESENCE, its context is understood (MEANING), it logically supports the full intended outcome (LOGIC), and it passes explicit acceptance criteria (VERIFICATION). Record authorization separately. No live evidence means no APPROVED.

## Long-horizon principles
Irreversible in vision; reversible in execution. Preserve owner authority, provenance, privacy and rollback. Prefer replaceable modules and clear data ownership. Build around durable customer or infrastructure needs, not temporary vendor novelty. Test competitor and substitute explanations before committing to a roadmap. Keep public claims tied to observed capability.


**Display rule for authorization states:** do not present APPROVED as a PR, permission, payment, provider, policy, workflow or general authorization status. Keep any legacy serialized enum internal for compatibility and render it as OWNER AUTHORIZATION RECORDED or OWNER DECISION RECORDED. The word APPROVED is reserved for a roadmap goal that has actually been reached and passed all four live-evidence conditions.