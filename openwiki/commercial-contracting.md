---
doc_id: TAS-BIZ-COM-001
title: Commercial Contracting
status: approved
owner: Commercial Owner
reviewers: [Principal Advisor, Delivery Lead, Finance, Legal]
classification: internal
version: 1.0.0
created: 2026-12-10
updated: 2026-12-10
source_of_truth: openwiki
public_derivative: docs/commercial/proposal-template.md, docs/commercial/statement-of-work-template.md, docs/commercial/change-request-template.md
related_docs: [TAS-BIZ-UNIT-001, TAS-BIZ-COST-001, TAS-BIZ-GOV-001, TAS-BIZ-EVD-001]
---

# Commercial Contracting — Thinking as a Service

> **Canonical internal source for fixed-scope/fixed-fee rules, milestone payments, SOW structure, assumptions, client inputs, acceptance, change control, travel, pause/restart conditions, exclusions.** Public derivatives: sanitized proposal, SOW, and change request templates.

---

## 1. Contract Model

**Primary commercial model (MUST be):**

- **Fixed scope:** Defined service boundary, caps, deliverables, assumptions, exclusions, responsibilities.
- **Fixed fee:** One total price agreed before work begins.
- **Milestone-based payments:** Payment events linked to start, approved intermediate deliverable, final acceptance.
- **Change control:** Scope additions require separate fixed-fee change request or new SOW.

> **Prohibited as default:** Open-ended hourly consumption, monthly FDE retainer as Unit 02 model.
> **FDE/DevOps** are internal capacity assets scheduled and costed by hours actually used; this does not change the client's fixed fee.

---

## 2. Unit Specifications (Commercial View)

### Unit 01 — Executive Complexity X-Ray

| Commercial Attribute | Value |
|---|---|
| Public Name | Executive Complexity X-Ray |
| Duration | ~14 days (calendar vs. working days confirmed in SOW) |
| Fixed Fee | **USD 28,500** |
| Payment Milestones | 40% kickoff / 40% intermediate / 20% final |
| Intermediate Trigger | Delivery of Evidence & Friction Register + CEMSTWO Structural Snapshot (draft) |
| Final Trigger | Executive Decision Briefing delivered + correction pass completed |
| Scope Caps | 10 interviews, 2 walkthroughs, 20 artifacts, 1 value stream, 1 CEMSTWO snapshot |
| Client Inputs | Sponsor, stakeholder list, artifact access, interview scheduling, baseline measures (if available) |

### Unit 02 — Forward Deployed Simplification

| Commercial Attribute | Value |
|---|---|
| Public Name | Forward Deployed Simplification |
| Duration | 8 weeks |
| Fixed Fee | **USD 79,000** |
| Payment Milestones | 30% kickoff / 40% intermediate / 30% final |
| Intermediate Trigger | Future-State Workflow Architecture + Human–AI Responsibility Model approved |
| Final Trigger | Evaluation & Quality Report + Implementation Roadmap delivered + acceptance |
| Scope Caps | 1 value stream, 2 workflows, 1 pilot, 2 integrations, 1 evaluation + 1 remediation cycle |
| Client Inputs | Process owner, SMEs, test data, authorized environments, baseline measures, security/architecture approvals |
| Prerequisites | Current Unit 01 diagnosis or accepted equivalent (readiness review) |

### Unit 03 — Enterprise Systems Governance & Autonomy

| Commercial Attribute | Value |
|---|---|
| Public Name | Enterprise Systems Governance & Autonomy |
| Duration | 12 weeks |
| Fixed Fee | **USD 120,000** |
| Payment Milestones | 30% kickoff / 40% intermediate / 30% final |
| Intermediate Trigger | Governance Model + Operational Health Scorecard (draft) approved |
| Final Trigger | Autonomy Assessment + Capability Transfer Pack delivered + acceptance |
| Scope Caps | 2 value streams, 3 processes, 1 governance model, 1 pilot consolidation, 2 extensions eval, 3 transfer sessions |
| Client Inputs | Governance sponsors, process owners, operating measures, pilot evidence |
| Prerequisites | Completed Unit 02 or equivalent implemented process with owners, evidence, measures |

---

## 3. Payment Milestone Details

### Unit 01 — USD 28,500

| Milestone | % | Amount | Trigger | Invoice Timing |
|---|---:|---:|---|---|
| Kickoff | 40% | USD 11,400 | SOW signed, G1 Scope Lock passed | Upon SOW execution |
| Intermediate | 40% | USD 11,400 | Evidence & Friction Register + CEMSTWO Snapshot (draft) delivered | Upon G3 Evidence/Design Review pass |
| Final | 20% | USD 5,700 | Executive Decision Briefing delivered, correction pass completed, G4/G5 passed | Upon G5 Handoff and Closure |

### Unit 02 — USD 79,000

| Milestone | % | Amount | Trigger | Invoice Timing |
|---|---:|---:|---|---|
| Kickoff | 30% | USD 23,700 | SOW signed, G1 Scope Lock passed, G2 Mobilization Ready | Upon SOW execution |
| Intermediate | 40% | USD 31,600 | Future-State Workflow Architecture + Human–AI Model approved by process owner | Upon G3 Evidence/Design Review pass |
| Final | 30% | USD 23,700 | Evaluation Report + Roadmap delivered, acceptance criteria met, G4/G5 passed | Upon G5 Handoff and Closure |

### Unit 03 — USD 120,000

| Milestone | % | Amount | Trigger | Invoice Timing |
|---|---:|---:|---|---|
| Kickoff | 30% | USD 36,000 | SOW signed, G1 Scope Lock passed, G2 Mobilization Ready | Upon SOW execution |
| Intermediate | 40% | USD 48,000 | Governance Model + Operational Health Scorecard (draft) approved | Upon G3 Evidence/Design Review pass |
| Final | 30% | USD 36,000 | Autonomy Assessment + Capability Transfer Pack delivered, acceptance, G4/G5 passed | Upon G5 Handoff and Closure |

> **Payment terms:** Net 30 days from invoice (or per signed MSA). Late payment → pause clause (Section 7).

---

## 4. SOW Structure (Required Sections)

Every Statement of Work must contain:

1. **Parties and References** — Legal entities, MSA reference, SOW number, date.
2. **Unit and Scope** — Unit number (01/02/03), value stream, organizational boundary, caps (interviews, walkthroughs, artifacts, workflows, pilot, integrations).
3. **Deliverables** — List with minimum content per `delivery-units.md`, format, language, delivery method.
4. **Acceptance Criteria** — Explicit, measurable, tied to deliverables; correction pass allowance (1 consolidated pass included).
5. **Schedule and Milestones** — Calendar dates for G0–G5, milestone payment triggers, delivery dates.
6. **Fees and Payment** — Fixed fee, milestone amounts, payment terms, currency, tax treatment.
7. **Client Responsibilities** — Sponsor, process owner, SME availability, artifact access, environment access, security/privacy/architecture approvals, baseline measures, decision-making authority.
8. **TaaS Responsibilities** — Team composition, methodology, quality gates, confidentiality, IP ownership (deliverables to client, method/tools retained by TaaS).
9. **Assumptions** — Explicit list; if invalidated, may trigger change request or pause.
10. **Exclusions** — Per `delivery-units.md` plus any project-specific.
11. **Change Control** — Process per Section 6.
12. **Pause/Restart** — Conditions, max pause duration, restart process, fee impact.
13. **Travel and On-Site** — Locations, days, reimbursable categories, pre-approval requirement, travel time treatment.
14. **Confidentiality and Data** — Handling of client data, interview recordings, artifacts, retention, destruction/return.
15. **Termination** — For cause, for convenience, effect on fees, deliverables, data.
16. **Governing Law and Dispute Resolution** — Per MSA.

---

## 5. Assumptions (Standard — Per Unit)

### Unit 01 Assumptions
- Single priority value stream identified and accessible.
- Executive sponsor available for framing (2h) and alignment (2× 90 min).
- Up to 10 stakeholders available for interviews within engagement window.
- Up to 2 walkthroughs schedulable within engagement window.
- Client provides up to 20 relevant artifacts within 5 business days of request.
- No formal quantitative survey required.
- No IT system integration or deep technical access required.
- Engagement conducted in Spanish/English as agreed; deliverables in agreed language(s).

### Unit 02 Assumptions
- Unit 01 diagnosis (or equivalent) is current (< 6 months) and covers the target value stream.
- Process owner and SMEs available for design workshops (approx. 8–12 hours total).
- Test data and pilot environment accessible and representative.
- Baseline measures exist or can be established within first 2 weeks.
- Client IT/security/architecture review completed within 5 business days of submission.
- Maximum 2 existing integrations; documentation and access available.
- Pilot user group identified and available for evaluation cycle.
- No production deployment, hardening, or compliance certification in scope.

### Unit 03 Assumptions
- Unit 02 pilot (or equivalent) completed with evaluation evidence and baseline comparison.
- Governance sponsors named for the scoped domain.
- Process owners available for governance design workshops.
- Operational measures defined and data accessible for scorecard.
- Capability transfer sessions schedulable within engagement window.
- No enterprise-wide rollout, legal certification, or external audit in scope.

---

## 6. Change Control

### When a Change Request Is Required

A change request is required when **any** of the following occurs:

- Client adds a value stream, business domain, or process beyond contracted boundary.
- Interview, walkthrough, artifact, or stakeholder caps are exceeded.
- A second pilot or additional integrations are requested.
- Intervention requires custom software development, new platform infrastructure, migrations, or production hardening not in SOW.
- Access or data limitations require materially different research method or additional effort beyond agreed assumptions.
- Client changes acceptance criteria after scope lock (G1).
- New jurisdictions, sites, or in-person activities add unplanned mobilization.
- Client requests deliverable format, language, or detail level beyond SOW specification.

### Change Request Content (Mandatory)

Every change request must state:

1. **Requested change** — Specific description.
2. **Business reason** — Why the change is needed.
3. **Impact on deliverables** — What changes, what stays.
4. **Price** — Fixed fee for the change (or "no charge" with justification).
5. **Duration** — Additional calendar time required.
6. **Client dependencies** — What client must provide/decide.
7. **Risks** — Delivery, quality, acceptance risks.
8. **Approval** — Signatures: TaaS Delivery Lead + Client Sponsor.

### Process

1. Change request raised by either party.
2. TaaS assesses impact (2 business days standard).
3. Change request presented with all mandatory fields.
4. Client sponsor approves/rejects in writing.
5. **No work begins** until change accepted in writing.
6. Approved change → SOW amendment or new SOW; schedule and milestones updated.

---

## 7. Pause and Restart Conditions

### Pause Triggers
- Client fails to provide agreed inputs (access, stakeholders, artifacts, decisions) for > 10 business days.
- Client requests pause for internal reasons (reorg, budget hold, strategy change).
- Force majeure (per MSA).
- Safety/security incident requiring work stoppage.

### Pause Rules
- **Max pause duration:** 30 calendar days (configurable in SOW).
- **During pause:** TaaS team may be reallocated; restart not guaranteed on original timeline.
- **Fee impact:** 
  - Kickoff milestone earned and non-refundable.
  - Intermediate milestone: prorated to work completed if pause > 15 days.
  - No additional fees for pause ≤ 15 days if TaaS capacity held.
  - If TaaS capacity released and re-mobilized: re-mobilization fee (10% of remaining fee, min USD 2,500).

### Restart
- Client provides written restart notice with confirmed inputs/dates.
- TaaS confirms capacity and revised timeline within 5 business days.
- G2 (Mobilization Readiness) re-validated before work resumes.

---

## 8. Travel and On-Site Rules

### Standard Engagement (Colombia — Principal Cities)
- **Price:** Same fixed fee.
- **Interviews:** On-site where included and scheduled.
- **Walkthroughs:** On-site or hybrid as scoped.
- **Planning:** Minimum 7 calendar days for on-site mobilization.
- **Travel/lodging/local transport:** Separately budgeted and pre-approved by client.
- **No automatic discount** for on-site.

### International / Remote Delivery
- **Price:** Same fixed fee (no remote discount).
- **Interviews:** Remote (video conference).
- **Walkthroughs:** Remote / digital evidence (screen-share, recorded sessions).
- **Planning:** Standard remote mobilization.
- **Travel:** Not applicable unless separately agreed (separate budget, pre-approval).

### Travel Time Treatment
- Travel time that **blocks meaningful delivery capacity** must be budgeted transparently (as DAA or separate line) rather than silently absorbed.
- If on-site days exceed SOW plan: change request required.

---

## 9. Geographic Pricing Summary

| Delivery Condition | Colombia (Principal Cities) | Other International |
|---|---|---|
| Standard engagement price | Same fixed fee | Same fixed fee |
| Interviews | On-site | Remote |
| Walkthroughs | On-site / hybrid | Remote / digital |
| Planning | Min 7 days mobilization | Standard remote |
| Travel/lodging/transport | Separate budget, pre-approved | N/A unless agreed |
| Price discount | No automatic discount | No remote discount |

---

## 10. IP and Deliverable Ownership

- **Client owns:** All deliverables produced under SOW (reports, maps, playbooks, architectures, pilots, configurations).
- **TaaS retains:** Methodologies, frameworks (CEMSTWO, ISQDM, 5C, MTI), tools, templates, internal work products, pre-existing IP.
- **License:** Client receives perpetual, non-exclusive, worldwide license to use TaaS methodologies **only as embedded in deliverables** for internal business purposes. No right to sublicense, commercialize, or use TaaS methods independently.
- **Confidentiality:** Mutual per MSA. Client data never used for other clients or public materials without explicit written consent.

---

## 11. Public Template Derivatives (Sanitized)

| Public Template | Source Sections | Sanitization Rules |
|---|---|---|
| `proposal-template.md` | Sections 2, 3, 4, 5, 8, 10 | Placeholders for client-specifics; no internal costs, asset names, hourly rates, margins |
| `statement-of-work-template.md` | Sections 4, 5, 6, 7, 8, 9, 10, 11 | Contract-ready structure; blank fields; no internal pricing formulas, partner terms |
| `change-request-template.md` | Section 6 | Client-facing form; blank fields; no internal contribution targets |

> **Rule:** Public templates contain **blank fields or synthetic examples only**. No internal cost build-up, role compensation, partner commercial terms, private negotiation limits.

---

## 12. Approval Checklist (Per SOW)

Before SOW signature (G1 Scope Lock), verify:

- [ ] Unit, scope, caps, deliverables, exclusions match `delivery-units.md`.
- [ ] Fee and milestones match approved prices.
- [ ] Payment terms approved by Finance/Legal.
- [ ] Client responsibilities explicit and agreed.
- [ ] Assumptions listed and acknowledged.
- [ ] Change control process acknowledged.
- [ ] Pause/restart terms agreed.
- [ ] Travel/on-site plan and budget agreed (if applicable).
- [ ] Confidentiality and data handling agreed.
- [ ] Termination terms per MSA.
- [ ] G0 Commercial Fit and G1 Scope Lock gates passed.

---

## 13. Traceability

- **Specification source:** TAS-BIZ-DELIVERY-001 Sections 5.2, 5.4, 5.5
- **Internal dependents:** `delivery-units.md`, `delivery-cost-model.md`, `delivery-governance.md`, `fieldwork-and-evidence-protocol.md`
- **Public derivatives:** `docs/commercial/proposal-template.md`, `docs/commercial/statement-of-work-template.md`, `docs/commercial/change-request-template.md`