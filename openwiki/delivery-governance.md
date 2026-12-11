---
doc_id: TAS-BIZ-GOV-001
title: Delivery Governance
status: approved
owner: Delivery Lead
reviewers: [Principal Advisor, Method Lead, Quality Owner, Commercial Owner]
classification: internal
version: 1.0.0
created: 2026-12-10
updated: 2026-12-10
source_of_truth: openwiki
public_derivative: none
related_docs: [TAS-BIZ-UNIT-001, TAS-BIZ-COST-001, TAS-BIZ-CAP-001, TAS-BIZ-EVD-001, TAS-BIZ-COM-001]
---

# Delivery Governance — Thinking as a Service

> **Canonical internal source for delivery lifecycle, stage gates, team roles, quality rules, and performance measures.** No public derivative.

---

## 1. Delivery Lifecycle

One lifecycle across all units, with different depth and output per unit:

1. **Qualify** — Confirm buyer, business problem, sponsor, urgency, fit, decision context.
2. **Frame** — Define unit, scope, value stream, assumptions, boundaries, stakeholders, acceptance criteria.
3. **Mobilize** — Form delivery team, align roles, plan interviews/meetings, confirm access, prepare evidence requests.
4. **Investigate / Design / Execute** — Perform activities specific to the contracted unit.
5. **Assure** — Evidence review, architecture/quality checkpoints, peer review, sponsor alignment.
6. **Accept** — Present deliverables, collect one consolidated review, resolve in-scope corrections, obtain acceptance.
7. **Handoff / Learn** — Transfer artifacts and ownership, record lessons, update internal method, decide next unit.

> **Iteration rule:** Evidence that invalidates an assumption may return the team to framing or design; a failed validation may return a pilot to configuration. Rework caused by TaaS failing acceptance criteria is handled within the contracted correction cycle. Scope expansion → change request.

---

## 2. Stage Gates

| Gate | Name | Required Evidence | Decision Owner |
|---|---|---|---|
| **G0** | Commercial Fit | Business problem, sponsor, fit, domain, timing, buyer decision, budget path | TaaS Commercial Lead + Buyer Sponsor |
| **G1** | Scope Lock | Signed SOW, boundaries, inputs, assumptions, client responsibilities, acceptance criteria, payment milestones | TaaS Delivery Lead + Client Sponsor |
| **G2** | Mobilization Readiness | Team formed, kickoff held, stakeholder schedule, access, evidence request, risk log | TaaS Delivery Lead |
| **G3** | Evidence/Design Review | Evidence ledger + preliminary findings (U01), or future-state design (U02), or governance design (U03) | Method Lead / Architecture Lead; Client validates business context |
| **G4** | Quality/Acceptance Readiness | Deliverable review, evidence traceability, open issues, limitations, acceptance checklist | TaaS Quality Owner; Client Sponsor accepts business deliverables |
| **G5** | Handoff and Closure | Final pack, owners, open risks, lessons, access/retention disposition, next-step decision | TaaS Delivery Lead + Client Sponsor |

---

## 3. Delivery Assurance & Alignment (DAA)

**[CURRENT USER REQUIREMENT]** Delivery must reserve explicit time for:
- Team building and points of encounter
- Stakeholder engagement / lobby
- Preplanning
- Quality alignment

**Internal label:** **Delivery Assurance & Alignment (DAA)**

### DAA Includes

- Team formation and role alignment
- Internal kick-off and recurring coordination points
- Stakeholder engagement and executive alignment
- Interview and fieldwork planning
- Preplanning and dependency resolution
- Cross-review of artifacts and decisions
- Quality gates and delivery readiness
- Handoff preparation

### DAA Reserve

**[PROPOSED]** 12% reserve on direct specialist labor allocation (Astudillo, Artunduaga, Architecture, FDE, DevOps).

- Initial planning factor, not a validated productivity constant.
- Recalibrate from actual time records after first 3 engagements or 3 months, whichever comes first.
- Recorded as distinct internal activity code, allocated to each fixed-scope unit.
- Client buys fixed result; DAA is part of internal capacity/cost model, not a separate hourly charge.

---

## 4. Delivery Quality Rules

- Each material finding must have an evidence reference or be explicitly labelled as hypothesis.
- Each score must state its rubric, evidence confidence, period, and scope.
- Each recommendation must connect to: finding, decision, owner to confirm, dependency, expected outcome.
- Each technical pilot must be evaluated end-to-end against agreed scenarios, not merely demonstrate a single model/agent response.
- Human approval required for: business risk acceptance, production release, material changes to decision authority.
- No team member or agent may present an unverified benefit as realized financial value.
- Client-facing pack must distinguish: observed facts, stakeholder reports, inferences, recommendations.

---

## 5. Responsibilities and Commercial Treatment

| Role / Asset | Primary Business Responsibility | Commercial Treatment |
|---|---|---|
| **Andrés López Astudillo** | Principal direction, executive consulting, methodological leadership, selected interviews, architecture-level judgment | Fixed monthly asset cost: **USD 8,000** |
| **Artunduaga** | Business/system analysis, research operations, artifact creation, delivery integration, methodology-to-operation translation | Fixed monthly asset cost: **USD 6,000** |
| **Architecture Specialists** | Workflow/system architecture and design review across delivery stages | Architecture pool: **USD 6,000/month**. Allocate by actual planned/recorded hours using approved capacity convention. |
| **FDE Specialist** | Configure and validate bounded solutions in client operating context | Pivot asset: **USD 9,000/month reference cost**; allocate only hours actually used; no minimum monthly dedication |
| **Architecture Solutions / DevOps** | Technical architecture, configuration, integration, DevOps within agreed pilot | Pivot asset: **USD 9,000/month reference cost**; allocate only hours actually used; no minimum monthly dedication |
| **QA / Evaluation / Application / Partners / Licenses Pool** | Quality evaluation, application support, external partner effort, licenses per project budget | **USD 6,000 per active project-month** (planning assumption); confirm itemization and partial-month rule |
| **Client Executive Sponsor** | Business mandate, priority, access, decisions, escalation, final business acceptance | Client responsibility; not a TaaS cost asset |
| **Client Process Owner / Operators** | Operational context, evidence, participation, pilot use, process ownership | Client responsibility; participation is a prerequisite |
| **Client IT/Security/Data Owners** | Access, security, data classification, architecture approval, production decision, technical constraints | Client responsibility unless separately contracted |

> **Names and individual compensation/cost data are internal.** Public templates use role names, not internal asset names or monthly costs.

---

## 6. Internal Delivery Metrics (Track by Project and Unit)

- Planned vs. actual hours by role/asset
- DAA hours planned vs. used
- FDE and DevOps hours actually used (no minimum monthly dedication)
- Fixed-asset utilization and unallocated capacity
- Rework hours and cause
- Milestone timeliness and acceptance cycle
- Change requests and scope leakage
- Actual direct cost vs. estimate
- Contribution before corporate overhead
- Client availability delays and blocked days

> **These metrics are internal and must not appear in public commercial templates.**

---

## 7. Client Outcome Measures

Measures chosen per value stream; may include:

- Cycle time / decision latency
- Handoff count and waiting time
- Rework or exception rate
- Cost per transaction / service event (where data reliable)
- Quality, accuracy, or defect escape rate
- Service reliability, availability, recovery time (where relevant)
- Adoption and completion of redesigned workflow
- Human intervention, escalation, override rates in AI-enabled workflows
- Business outcome agreed with client sponsor

> **Baseline, measurement period, segment, data owner, and calculation must be documented before comparison.**
> **Do not use** activity volume, number of agents, prompt volume, or test pass rate as proxy for business value.

---

## 8. Review Rhythm

| Review | Cadence | Participants |
|---|---|---|
| Internal delivery alignment | Kickoff + agreed weekly; additional points in DAA | Delivery team |
| Sponsor alignment | Agreed milestones + material risk/decision blocks | Sponsor + Delivery Lead |
| Quality/architecture review | Before any client-facing major output + before pilot acceptance | Architecture Lead + Quality Owner |
| Project financial review | Kickoff, midpoint, close | Delivery Lead + Finance |
| Method retrospective | After each unit | Method Lead + Delivery Lead; update OpenWiki after reviewed conclusions |

---

## 9. Business Risks and Safeguards

| Risk | Consequence | Safeguard |
|---|---|---|
| Scope too broad for hours/duration | Shallow fieldwork, weak evidence, missed dates | Bound value stream and caps before contract signature |
| Interviews dominate evidence | Diagnostic reproduces narratives, not operating reality | Triangulate with work samples, artifacts, telemetry |
| CEMSTWO/ISQDM/5C/MTI merged indiscriminately | Methodological confusion, false precision | Define each as separate lens/module with applicability rules |
| Fixed assets underutilized | Actual contribution lower than project model | Track utilization and idle capacity monthly |
| 12% DAA reserve too low/high | Quality failure or unnecessary cost | Track DAA as separate activity code; recalibrate after initial projects |
| QA pool charged full month vs. proration | Direct cost understated | Confirm partial-month billing rule with QA/partner pool |
| FDE/DevOps capacity shared but not reserved | Schedule conflict, delivery delay | Capacity allocation and resource confirmation at G2 |
| Client delays access/decisions | Schedule drift under fixed fee | Define client dependencies, pause rules, schedule relief in SOW |
| Pilot mistaken for production readiness | Operational/security/compliance exposure | Separate pilot acceptance from production authorization |
| Claims overstate financial outcome/standards | Reputational and contractual risk | Evidence review and public-claim approval |
| Internal cost/method data leaks to public repo | Commercial/confidentiality exposure | OpenWiki-first, public sanitization, classification, reviewer approval |

---

## 10. Definition of Ready (Unit-Level)

A unit may start only when:

- [ ] SOW signed and fee/milestones agreed
- [ ] Scope, caps, deliverables, exclusions, acceptance criteria explicit
- [ ] Sponsor and client process owner named
- [ ] Required stakeholders and availability confirmed
- [ ] Data/evidence access and security constraints understood
- [ ] TaaS assets and pivot capacity scheduled
- [ ] DAA activities and quality checkpoints planned
- [ ] Travel and on-site mobilization (if any) approved
- [ ] Baseline and outcome measures defined or explicitly marked unavailable

---

## 11. Definition of Done (Unit-Level)

A unit is complete only when:

- [ ] All contracted deliverables delivered in agreed format
- [ ] Evidence, assumptions, limitations, unresolved findings documented
- [ ] Acceptance criteria checked and client review completed
- [ ] In-scope corrections resolved
- [ ] Handoff and ownership explicit
- [ ] Actual hours, resource usage, cost, DAA, changes, rework recorded internally
- [ ] Client-confidential materials stored and retained per agreed rules
- [ ] OpenWiki updated with sanitized delivery lessons (not raw client-confidential data)
- [ ] Next-unit recommendation presented without presuming purchase

---

## 12. Traceability

- **Specification source:** TAS-BIZ-DELIVERY-001 Sections 4, 9, 10, 12
- **Internal dependents:** `delivery-units.md`, `delivery-cost-model.md`, `capacity-allocation.md`, `fieldwork-and-evidence-protocol.md`, `commercial-contracting.md`
- **Public derivatives:** None (this is internal governance only)