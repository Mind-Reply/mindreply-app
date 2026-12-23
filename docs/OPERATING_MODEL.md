# MindReply Operating Model

**Status:** proposed; human review required  
**Product root:** `Mind-Reply/mindreply-app` (repository identity verified; live deployment binding is a separate check)  
**Operations root:** `angellllkr-eng/agent-control-plane`

## Why this document exists

The estate works best with a clean split between product runtime and owner operations. Product code, customer surfaces, and prototype work belong here. Release governance, fleet policy, and owner-only command surfaces belong in the operational root.

## Source-of-truth split

### This repository owns
- product applications and public sites;
- reusable packages;
- product services and bridges;
- product-facing infrastructure definitions;
- product tests and deployment configuration;
- product documentation;
- Elysium Stack packages and architecture docs.

### `agent-control-plane` owns
- fleet definitions and task contracts;
- orchestration and scheduling policy;
- model/provider routing policy;
- ownership and approval policy;
- security and secret-handling policy;
- evidence, audit, and Reality Delta reporting;
- owner-only command surfaces.

## Product architecture

The product should be organized around four planes:

| Plane | Job |
|---|---|
| **Control** | owner-facing decisions, approvals, and release gates |
| **Data** | storage, retrieval, analytics, and evidence |
| **Agent** | bounded assistant workflows and sub-agents |
| **Edge** | phone-first UI, web delivery, and external touchpoints |

## Product vocabulary

Use the following names here:

- **Proofline** — verified path from change to release
- **Reality Delta** — difference between a claim and the current verified state
- **ReplyRail** — approved communications and delivery path
- **Continuity Ledger** — durable operational memory and decision history
- **Signal Watch** — runtime monitoring and anomaly review

## Execution rule

Any claim about health, delivery, or automation should be backed by evidence from at least two sources when possible: system response, database record, or artifact hash. That mirrors the tri-agent validation model, which requires independent evidence sources rather than a single trust path.

## Change path

The control plane may propose bounded pull requests into this repository. Every proposal should include scope, tests, evidence, risks, and rollback. Human review is required before merge. Production deployment, billing, DNS, credentials, and external communication remain owner-approved actions.

## State vocabulary

Use these terms precisely:
- **planned:** documented intent only;
- **built:** code or configuration exists at a commit;
- **tested:** repeatable checks passed for that commit;
- **deployed:** an identified environment reports the commit or version;
- **live:** the intended user path works and has fresh operational evidence.

Do not promote a claim without the evidence required by the next state.

## Acceptance criteria for operational consolidation

Operational consolidation is complete only when:
- both roots link to each other and agree on authority boundaries;
- cross-repository pull requests work with least privilege;
- required product checks run consistently;
- production surfaces are explicitly named and verified;
- stale or duplicate repositories have evidence-backed dispositions;
- Reality Delta reporting catches documentation/runtime contradictions;
- the owner retains final approval for high-risk actions.


## Estate-wide engineering and roadmap truth contract

This contract applies to every file and work item in this repository: source code, tests, schemas, API contracts, workflows, configuration, documentation, roadmap entries, issues, dashboards and generated status surfaces. Apply it by meaning and scope; do not blindly replace technically valid identifiers or control-flow terms.

### Research means engineering development

A technical request to research a system, feature, capability, integration or product is an engineering-development workstream. Research is discovery and validation within the workstream, not a report-only endpoint unless the owner explicitly requests report-only analysis.

Advance the work toward a real engineering outcome:

DISCOVER → DEFINE REQUIREMENTS → DESIGN → BUILD / IMPLEMENT → TEST → VERIFY → DOCUMENT → RECORD EVIDENCE → HAND OFF

Expected artifacts include an architecture decision, specification, prototype, source change, integration, migration, test suite, benchmark, build artifact or verified capability. Findings-only output does not complete a build request. If an external prerequisite prevents one action, document the exact dependency and continue independent safe engineering work.

### BLOCKED / block / blocks

BLOCKED is a scoped operational state, never a vague synonym for unfinished, unknown or awaiting routine work. Use it only when a named task, action, file change, capability, build or release cannot take its next step because a specific prerequisite, authorization, security control, dependency or technical failure prevents progress.

Every BLOCKED record must name: affected scope; concrete reason; current evidence; exact unlock condition; responsible owner/provider when known; next safe action; and independent work that continues.

A repository is not BLOCKED because one file, issue or operation is blocked. Scope the state to the smallest accurate unit. Use NEEDS_INPUT for missing external facts/credentials/decisions; IN_PROGRESS for active work; READY for prepared next authorized step (not live); VERIFIED only with direct current evidence; FAILED only after an attempted operation/check returns failure.

Preserve legitimate technical uses of block/blocked/blocks in code, security enforcement, branch protection, API states, schemas, tests, layout/components and historical provenance. Clarify human-facing status wording; never run destructive global replacements.

### APPROVED — roadmap achievement only

In roadmap and progress reporting, display APPROVED only after the specific roadmap goal has actually been reached and independently verified against current live evidence. The evidence must establish the relevant system or feature is present, its intended meaning and logical behavior are correct, and its acceptance criteria are met. Record the source, timestamp, environment, commit/build or version, observed result and verification method.

APPROVED must never mean planned, permitted, authorized, accepted in principle, drafted, merged, deployed-but-not-tested, or merely reported. If live evidence is absent, stale, contradictory or unavailable, do not display APPROVED. Keep the actual state as IN_PROGRESS, READY, NEEDS_INPUT, BLOCKED or FAILED as applicable, and state the missing evidence.

This roadmap achievement label is distinct from internal authorization fields or workflow states such as `approvalState=approved`; do not rename or weaken those controls. Authorization never proves goal completion, and goal completion never grants permission for a separate consequential action.

### Evidence hierarchy

Repository text and a successful commit prove only that source changed. They do not prove build success, deployment, runtime presence, correct behavior, user availability, commercial outcome or roadmap completion. Match every claim to direct evidence from the relevant live system and record limitations.
