---
doc_id: TAS-BIZ-UNIT-001
title: Delivery Units Specification
status: approved
owner: Delivery Lead + Business Architecture
reviewers: [Principal Advisor, Method Lead, Commercial Owner, Finance]
classification: internal
version: 1.0.0
created: 2026-12-10
updated: 2026-12-10
source_of_truth: openwiki
public_derivative: docs/commercial/service-catalogue.md, docs/commercial/proposal-template.md, docs/commercial/statement-of-work-template.md, src/content/site.ts
related_docs: [TAS-BIZ-OFFER-001, TAS-BIZ-GOV-001, TAS-BIZ-COST-001, TAS-BIZ-CAP-001, TAS-BIZ-EVD-001, TAS-BIZ-COM-001]
---

# Delivery Units Specification — Thinking as a Service

> **Canonical internal source for Unit 01, 02, 03 scope, activities, deliverables, acceptance, prerequisites, exclusions.** Public derivatives: service catalogue, proposal/SOW templates, website pricing.

---

## Portfolio Logic

**[PROPOSED]** Three-unit Land & Expand model:

1. **Unit 01 — Diagnose:** Executive Complexity X-Ray
2. **Unit 02 — Redesign and Validate:** Forward Deployed Simplification
3. **Unit 03 — Institutionalize:** Enterprise Systems Governance & Autonomy

Each unit: fixed scope, fixed fee, duration, capacity plan, deliverables, acceptance criteria, exclusions. Client may contract independently where prerequisites met. Preferred route: sequential. No automatic obligation to buy next phase.

---

## Unit 01 — Executive Complexity X-Ray

### Specification

| Attribute | Value |
|---|---|
| **Purpose** | Establish an evidence-led view of how a selected part of the organization actually operates and where complexity destroys or constrains value. |
| **Buyer Decision** | What should be fixed, preserved, redesigned, or investigated further before additional technology investment? |
| **Duration** | ~14 days (basis: calendar vs. working days to be confirmed in SOW) |
| **Recommended Fixed Fee** | **USD 28,500** |
| **Reference Effort** | 115 baseline delivery hours + 12% DAA reserve = **~126 planned team hours** |
| **Scope Boundary** | One priority value stream or operating domain |
| **Method** | Rapid Organizational Fieldwork + CEMSTWO; ISQDM or 5C only where relevant |

### Proposed Standard Scope Caps (Commercial Controls — Require Approval)

- Up to 10 semi-structured interviews
- Up to 2 contextual walkthrough / observation sessions
- Review of up to 20 relevant operating artifacts or work samples
- One executive sponsor and up to two executive alignment sessions
- One bounded value stream / operating domain
- One CEMSTWO structural snapshot; specialist scorecards only where domain justifies them

### Delivery Activities

1. **Executive Framing** — Define business question, value stream, decision to enable, period, stakeholders, constraints, success criteria.
2. **Fieldwork** — Interview selected stakeholders; observe/walk through work and handoffs.
3. **Evidence Collection** — Inspect relevant documents, work samples, system records, available metrics.
4. **Triangulation** — Compare stated practice with observed practice and operating evidence.
5. **System Mapping** — Reconstruct relevant CEMSTWO relationships, decisions, ownership, dependencies, interfaces.
6. **Diagnosis** — Classify supported friction, structural exposure, knowledge dependencies, opportunities.
7. **Executive Alignment** — Validate material findings and prioritize decisions with sponsor.

### Client-Facing Deliverables

| Deliverable | Minimum Content |
|---|---|
| **Organizational Reality Map** | Bounded view of actors, work, decision routes, dependencies, material interfaces. |
| **CEMSTWO Structural Snapshot** | Seven dimensions, key findings, source references, limitations. |
| **Evidence & Friction Register** | Findings with evidence type, source, period, confidence, counterevidence. |
| **Pre-AI Investment Decision Matrix** | What to stop, preserve, simplify, redesign, augment, automate, investigate. |
| **Operational Simplification Playbook** | Prioritized interventions, reasons, dependencies, owners to confirm, expected outcomes. |
| **Executive Decision Briefing** | Decision-oriented readout for sponsor and relevant leadership. |
| **30–60–90-Day Action Outline** | Initial actions, owners to assign, outcome measures, review points. |

### Acceptance Criteria

Unit 01 is accepted when:

- [ ] Contracted value stream and stakeholders within agreed boundary.
- [ ] Material findings link to recoverable evidence or explicitly marked as hypotheses / low confidence.
- [ ] Contradictions and access limitations recorded.
- [ ] Client can distinguish observed facts, reported views, consultant interpretations.
- [ ] Each priority identifies: decision required, likely owner, dependency, expected outcome.
- [ ] Executive readout delivered and one consolidated correction pass completed.

### Exclusions

- Full enterprise-wide organizational census or mapping of every department.
- Unlimited interviews or observation.
- Formal employee climate survey or representative quantitative survey.
- Financial audit, legal opinion, cybersecurity certification, ISO certification.
- Software development, production deployment, open-ended implementation.
- Guaranteed savings, EBITDA recovery, or investment outcome.

### Entry Prerequisites (for Unit 01)

- Signed SOW with agreed scope, fee, milestones.
- Named executive sponsor.
- Identified priority value stream / operating domain.
- Client commitment to stakeholder availability for interviews/observation.

---

## Unit 02 — Forward Deployed Simplification

### Specification

| Attribute | Value |
|---|---|
| **Purpose** | Redesign a diagnosed workflow and configure/validate a bounded working solution with the client's operational team. |
| **Buyer Decision** | Can the redesigned way of working produce a better operational result, and is it safe and useful to scale? |
| **Duration** | 8 weeks |
| **Recommended Fixed Fee** | **USD 79,000** |
| **Reference Effort** | 310 baseline delivery hours + 12% DAA reserve = **~341 planned team hours** |
| **Scope Boundary** | One priority value stream with up to two connected workflows |
| **Execution Model** | Hybrid: TaaS leads diagnosis-to-redesign logic, solution configuration, validation; client retains business/process ownership and production authorization; external partners execute separately scoped specialist work when needed |

### Entry Prerequisites

- [ ] Current Unit 01 diagnosis, or equivalent client-provided diagnosis accepted after bounded readiness review.
- [ ] Named executive sponsor and process owner.
- [ ] Access to relevant SMEs, process evidence, test data, authorized environments.
- [ ] Agreed baseline measures or explicit decision that baseline data unavailable and must be collected.
- [ ] Agreed security, privacy, architecture, production approval responsibilities.

### Proposed Standard Scope Caps

- One priority value stream
- Up to two connected workflows within that value stream
- One future-state workflow architecture
- One working pilot configured using available client infrastructure and approved tools
- Up to two existing, bounded integrations where access and documentation available
- One pilot user/team group
- One structured evaluation cycle plus one remediation/retest cycle within contracted scope
- One consolidated implementation and scale recommendation

> **Note:** Limits above are proposed commercial assumptions. Complex custom integrations, net-new platforms, data migration, production-grade application development require separate fixed-scope work orders.

### Delivery Activities

1. **Design the Future State** — Define target workflow, roles, decision rights, exception paths, handoffs, outcome measures.
2. **Define Human–AI Operating Model** — Specify human-led work, AI-assisted work, bounded automated actions; define approval, escalation, override points.
3. **Architect the Intervention** — Identify workflow components, knowledge requirements, integrations, constraints, risks, acceptance scenarios.
4. **Configure the Pilot** — Participate directly in configuring bounded solution using available client systems and approved tools.
5. **Evaluate** — Test end-to-end process, not only isolated model/agent response.
6. **Compare** — Review pilot results against agreed baseline or reference period.
7. **Transfer** — Document operating procedure, ownership, limitations, next decision.

### Client-Facing Deliverables

| Deliverable | Minimum Content |
|---|---|
| **Future-State Workflow Architecture** | Workflow, handoffs, roles, decision rights, exceptions, dependencies, control points. |
| **Human–AI Responsibility Model** | Human decisions, AI support, authorized actions, approval gates, escalation, accountability. |
| **Configured Working Pilot** | Bounded, demonstrable pilot in agreed test/pilot environment. |
| **Evaluation & Quality Report** | Test scenarios, expected outcomes, actual results, failure modes, exceptions, limitations. |
| **Operational Performance Comparison** | Baseline and pilot measures, measurement window, observed change, attribution caveats. |
| **Implementation & Scaling Roadmap** | Required decisions, dependencies, production prerequisites, ownership, scale/stop criteria. |

### Acceptance Criteria

Unit 02 is accepted when:

- [ ] Future-state workflow and Human–AI responsibilities reviewed by process owner.
- [ ] Bounded pilot demonstrated against agreed scenarios.
- [ ] Evaluation evidence and known limitations documented.
- [ ] Baseline-to-pilot comparison delivered where data available; otherwise absence of valid baseline explicit.
- [ ] Security, privacy, operational, production risks requiring client action listed with owners.
- [ ] Sponsor receives recommendation to scale, revise, or stop intervention.

> **Critical:** A working pilot is **not** automatically a production release. Production deployment requires client authorization and any separately scoped hardening, security, compliance, operational readiness work.

### Exclusions

- Full enterprise platform or product development from scratch.
- Unlimited integrations or custom API development.
- Data migration or enterprise-wide system replacement.
- Production operations, 24/7 support, incident response, service-level guarantees.
- Third-party licenses, cloud consumption, external vendor fees unless explicitly itemized.
- Unbounded partner development or subcontracting.
- Guaranteed financial return or predetermined improvement percentage.

---

## Unit 03 — Enterprise Systems Governance & Autonomy

### Specification

| Attribute | Value |
|---|---|
| **Purpose** | Institutionalize governance, knowledge ownership, performance monitoring, and internal capability for the redesigned operating model. |
| **Buyer Decision** | Can the organization maintain, govern, and improve the redesigned workflows without rebuilding external dependency? |
| **Duration** | 12 weeks |
| **Recommended Fixed Fee** | **USD 120,000** |
| **Reference Effort** | 470 baseline delivery hours + 12% DAA reserve = **~517 planned team hours** |
| **Scope Boundary** | Up to two connected value streams and up to three priority processes |

### Entry Prerequisites

- [ ] Completed Unit 02 or equivalent implemented process with agreed owners, usable evidence, baseline/operating measures.
- [ ] Named governance sponsors for the scoped domain.

### Proposed Standard Scope Caps

- Up to two connected value streams
- Up to three priority processes
- One governance model for the scoped operating domain
- Consolidation and governance of one previously validated pilot
- Evaluation of up to two bounded extensions; implementation of extensions must be explicitly included in SOW or separately priced
- Up to three capability-transfer sessions
- One autonomy and capability assessment
- One executive governance and performance review cadence for the 12-week engagement

### Delivery Activities

1. **Institutionalize Ownership** — Assign business, process, data/knowledge, technology, risk ownership.
2. **Establish Governance** — Define decision rights, approval thresholds, exceptions, escalation, change control, review cadence.
3. **Monitor Operational Health** — Track workflow outcomes, quality, exceptions, dependencies, complexity drift.
4. **Govern AI/Automation Changes** — Assess proposals to add, modify, scale, or retire workflow automations and agents.
5. **Maintain Organizational Knowledge** — Update scoped operating maps and decision/knowledge records.
6. **Transfer Capability** — Coach and equip client owners to run governance routines.
7. **Assess Autonomy** — Verify client can maintain agreed controls and identify future intervention needs.

### Client-Facing Deliverables

| Deliverable | Minimum Content |
|---|---|
| **Living Operating / Knowledge Map** | Scoped actors, process ownership, decision routes, knowledge dependencies, update rules. |
| **AI & Automation Governance Framework** | Intake, assessment, approval, risk acceptance, monitoring, change, retirement rules. |
| **Operational Health Scorecard** | Agreed measures, baseline, owner, reporting frequency, thresholds, interpretation. |
| **Complexity Drift Register** | New or recurring friction, added interfaces, unmanaged dependencies, corrective decisions. |
| **Knowledge & Decision Ownership Matrix** | Named accountable roles and escalation routes. |
| **Capability Transfer Pack** | Playbooks, operating routines, training materials, handover records. |
| **Autonomy & Governance Assessment** | Evidence of client ability to maintain operating model and unresolved dependencies. |

### Acceptance Criteria

Unit 03 is accepted when:

- [ ] Governance roles, decision rights, review cadence documented and acknowledged by client sponsor.
- [ ] Scorecard has measures, definitions, owners, periods, baselines where available.
- [ ] Knowledge/operating maps have documented update owners and rules.
- [ ] Capability-transfer sessions delivered and attendance/outputs recorded.
- [ ] Autonomy assessment identifies what client can own and what remains unsupported.
- [ ] Open risks and unresolved decisions have owners and next actions.

### Exclusions

- Permanent transformation office or open-ended management retainer.
- Unlimited operation, maintenance, monitoring, or support of AI agents.
- Unbounded technical development or continuous feature delivery.
- Enterprise-wide governance beyond contracted value streams.
- Legal certification, formal ISO certification, external audit opinion.

---

## Unit Independence and Readiness Rules

### Entering at Unit 02 (without Unit 01)

**Readiness Review Required** — Bounded assessment of client-provided diagnosis:

- Scope and boundary of prior diagnosis matches Unit 01 standard.
- Evidence ledger with source references and confidence levels.
- CEMSTWO (or equivalent structural) mapping of the value stream.
- Pre-AI Investment Decision Matrix or equivalent prioritization.
- Identified process owner and executive sponsor for the target workflow.
- Agreed baseline measures or plan to establish them.

If gaps exist → Unit 01 (or a scoped diagnostic supplement) required before Unit 02.

### Entering at Unit 03 (without Unit 02)

**Readiness Review Required** — Bounded assessment of implemented process:

- Completed pilot with evaluation evidence and known limitations documented.
- Baseline-to-pilot comparison with measures, measurement window, attribution caveats.
- Future-state workflow architecture and Human–AI model documented.
- Named governance sponsors and process owners.
- Security, privacy, operational risks identified with owners.

If gaps exist → Unit 02 (or scoped remediation) required before Unit 03.

---

## Traceability

- **Specification source:** TAS-BIZ-DELIVERY-001 Section 3
- **Public derivatives:** `docs/commercial/service-catalogue.md`, `docs/commercial/proposal-template.md`, `docs/commercial/statement-of-work-template.md`, `src/content/site.ts` (pricing, packages, deliverables)
- **Internal dependents:** `delivery-governance.md`, `delivery-cost-model.md`, `capacity-allocation.md`, `commercial-contracting.md`