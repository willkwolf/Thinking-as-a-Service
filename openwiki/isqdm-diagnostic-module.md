---
doc_id: TAS-BIZ-ISQ-001
title: ISQDM Diagnostic Module
status: approved
owner: Quality/Delivery Method Owner
reviewers: [Principal Advisor, Method Lead, Delivery Lead]
classification: internal
version: 1.0.0
created: 2026-12-10
updated: 2026-12-10
source_of_truth: openwiki
public_derivative: Optional sanitized diagnostic template (if approved)
related_docs: [TAS-BIZ-UNIT-001, TAS-BIZ-EVD-001, TAS-BIZ-GOV-001, TAS-BIZ-CEM-001]
---

# ISQDM Diagnostic Module — Thinking as a Service

> **Canonical internal source for how the ISQDM Playbook is used as a software-delivery diagnostic module.** Preserves SQM/SDM distinction, five diagnostic moves, 11 levers, evidence logic, applicability limits. **Not the entire TaaS methodology.**

---

## 1. Purpose and Positioning

**[CURRENT]** The attached *Integrated Software Quality & Delivery Management Playbook (ISQDM)* adapts the integration of Quality Management and Supply Chain Management to software delivery.

### ISQDM Distinction

| Domain | Scope |
|---|---|
| **Software Quality Management (SQM)** | Whether the product/service meets functional, non-functional, and operational quality needs. |
| **Software Delivery Management (SDM)** | Whether demand, planning, people, dependencies, suppliers, construction, release, and operations are coordinated to deliver value predictably and sustainably. |

> **Project Management is a practice within SDM; SDM is not reducible to schedules, budgets, or Agile ceremonies.**

### When to Invoke ISQDM

Invoke **only** when the contracted value stream concerns:
- Software products
- Software services
- IT delivery
- Technology-enabled delivery chain where SQM and SDM are relevant

**ISQDM complements CEMSTWO; it does not replace CEMSTWO.**

---

## 2. ISQDM Diagnostic Sequence (Five Operating Moves)

Preserve the playbook's five moves exactly:

| Move | Purpose | Key Activities |
|---|---|---|
| **1. Understand** | Frame the product/service, boundary, period, objective, owners | Stakeholder mapping, value stream boundary, objective setting, owner assignment |
| **2. Diagnose** | Request and inspect evidence from leaders, teams, repositories, tools | Evidence request list, repository access, tool data extraction, leader/team sessions |
| **3. Evidence** | Triangulate documents, operational data, work samples, interviews | Evidence ledger, confidence assessment, contradiction recording |
| **4. Prioritize** | Assess SQM and SDM separately, then assess integration | SQM scorecard, SDM scorecard, integration assessment, gap/risk register |
| **5. Activate** | Agree decisions, owners, measures, actionable roadmap | 30–60–90 roadmap, managerial handoff, decision log |

---

## 3. ISQDM Eleven Levers (Three Clusters)

### Cluster A — Direction & Governance

| Lever | Diagnostic Focus |
|---|---|
| **Leadership Approach** | How leaders define, communicate, and reinforce quality and delivery expectations. |
| **Executive Integration** | Degree to which quality and delivery are integrated into executive decision-making. |
| **Business Philosophy on Quality & Value** | Organizational beliefs about quality, value, and their relationship to delivery. |
| **Governance & Process Formalization** | Extent and effectiveness of formal governance structures and process definitions. |

### Cluster B — Operating Model & Capability

| Lever | Diagnostic Focus |
|---|---|
| **Scope of Quality & Delivery** | Breadth and clarity of what falls under quality and delivery management. |
| **Tools & Digital Infrastructure** | Adequacy and integration of tooling for quality and delivery visibility/control. |
| **Cross-functional Teamwork** | Effectiveness of cross-functional collaboration in quality and delivery. |
| **People Capability & Development** | Skills, development, and capacity for quality and delivery practices. |

### Cluster C — Culture, Ecosystem & Assurance

| Lever | Diagnostic Focus |
|---|---|
| **Quality & Delivery Culture** | Shared norms, behaviors, and attitudes toward quality and delivery. |
| **Stakeholder & Supplier Integration** | Management of external dependencies, suppliers, and stakeholder expectations. |
| **Standards & Engineering Practices** | Adoption and effectiveness of relevant standards and engineering practices. |

---

## 4. Scoring Rules

### SQM and SDM Scored Separately

- **Do not average** the profiles in a way that hides asymmetry.
- A high SQM / low SDM profile (or vice versa) is a critical diagnostic signal.
- Report both scores and the integration assessment distinctly.

### Maturity Levels (1–5)

| Level | Descriptor |
|---|---|
| 1 | Initial / Ad hoc |
| 2 | Managed / Repeatable |
| 3 | Defined / Standardized |
| 4 | Quantitatively Managed |
| 5 | Optimizing / Continuously Improving |

### Evidence Confidence (Distinct from Maturity)

| Level | Criteria |
|---|---|
| **High** | Two+ independent, current sources consistent. |
| **Medium** | One strong source or partial triangulation; limited coverage. |
| **Low** | Unsupported, stale, contradictory, incomplete access. |
| **ND** | Not Diagnosed — insufficient evidence. **Not a maturity score of 1.** |

> **Rule:** Record contradictions instead of silently resolving them.

---

## 5. ISQDM Evidence Protocol (Adapted from General Protocol)

### Evidence Source Classes (Software Delivery Context)

| Source Class | Software Delivery Examples |
|---|---|
| Documentary | Architecture decisions, DoD, release policies, supplier agreements, sprint plans |
| Digital/Telemetry | CI/CD pipeline metrics, deployment frequency, lead time, MTTR, defect escape rate, test coverage, repo activity |
| Work Samples | Recent releases, incident postmortems, change requests, PR reviews, test reports |
| Interviews | Tech leads, architects, release managers, product owners, platform engineers, support |

### Confidence Assessment

Apply general protocol (Section 4 of `fieldwork-and-evidence-protocol.md`) with software-specific source classes.

---

## 6. ISQDM Diagnostic Outputs

For a software-delivery engagement, use these outputs as relevant:

| Output | Description |
|---|---|
| **Value Stream and Actor Map** | Software delivery value stream, actors, handoffs, decision points. |
| **SQM / SDM / Integration Scorecard** | Separate scores per lever, cluster totals, integration assessment. |
| **Evidence Ledger** | Findings with source, confidence, counterevidence (per general protocol). |
| **Gap and Risk Register** | Prioritized gaps, risks, impact, likelihood, owner. |
| **Prioritized 30–60–90-Day Roadmap** | Actions, owners, measures, dependencies, review points. |
| **Managerial Handoff** | Owners, measures, decisions, evidence of closure. |

> **Do not force all 11 levers into a non-software engagement.** Select diagnostic module based on contracted domain.

---

## 7. ISQDM Agent/Human Review and Data Contract (from Playbook Slides 14–16)

### Review Layers

1. **Agent-first evidence collection** — Automated extraction from repositories, tools, systems.
2. **Human expert review** — Method lead / architecture lead validates findings, assigns confidence.
3. **Stakeholder validation** — Client tech leads / product owners confirm/reject preliminary findings.
4. **Consolidated evidence ledger** — Single source of truth for diagnostic outputs.

### Data Contract

- Define: data sources, access method, query parameters, refresh cadence, retention.
- Client grants read access; TaaS does not write to client systems.
- Data exported: aggregated/anonymized where possible.
- Raw data retained only for engagement duration.

---

## 8. Applicability Limits

| Limit | Rule |
|---|---|
| **Not a universal TaaS framework** | ISQDM is a specialist module for software delivery domains only. |
| **Not a certification** | Playbook describes adaptations; not a certifiable standard or literal thesis reproduction. |
| **Not a replacement for CEMSTWO** | CEMSTWO is the general organizational lens; ISQDM complements it. |
| **Not all 11 levers mandatory** | Select levers relevant to contracted scope; document why others excluded. |
| **Maturity ≠ Confidence** | Keep maturity (1–5) and evidence confidence (High/Medium/Low/ND) separate. |

---

## 9. Integration with TaaS Delivery Units

| Unit | ISQDM Role |
|---|---|
| **Unit 01** | Optional specialist scorecard if value stream is software delivery. Adds SQM/SDM lens to CEMSTWO snapshot. |
| **Unit 02** | Future-state workflow architecture includes SQM/SDM target state. Pilot evaluation uses ISQDM measures. |
| **Unit 03** | Governance framework includes SQM/SDM monitoring. Autonomy assessment covers ISQDM capabilities. |

---

## 10. Source Playbook Reference

**Attached source:** `ISQDM_Playbook_Gerencial_Diagnostico_Software(1).pptx` (23 slides)

### Relevant Slide Mapping

| Playbook Section | Slides | This Document Section |
|---|---|---|
| Diagnostic Entry & Outputs | 2–3 | Sections 2, 6 |
| SQM/SDM Distinction | 3–7 | Section 1 |
| 11 Diagnostic Levers | 8–11 | Section 3 |
| Evidence & Confidence | 12–13 | Sections 4, 5 |
| Agent/Human Review & Data Contract | 14–16 | Section 7 |
| Scorecard & Prioritization | 17–18 | Sections 3, 4, 6 |
| Measures | 19 | Section 6 |
| Manager Activation & Handoff | 21–23 | Sections 2, 6 |

> **Rule:** Create this internal markdown companion; **do not silently overwrite or generalize the source playbook.** The PPTX remains the canonical playbook artifact.

---

## 11. Public Template Derivative (If Approved)

| Public Template | Sanitization Rules |
|---|---|
| Optional sanitized diagnostic template | Blank scorecard structure; lever definitions only; no client data, no proprietary scoring logic, no internal rubrics. Requires explicit approval before publication. |

---

## 12. Traceability

- **Specification source:** TAS-BIZ-DELIVERY-001 Sections 2.4, 3.2, 3.3
- **Source artifact:** `ISQDM_Playbook_Gerencial_Diagnostico_Software(1).pptx`
- **Internal dependents:** `delivery-units.md`, `fieldwork-and-evidence-protocol.md`, `delivery-governance.md`
- **Public derivatives:** Optional (requires approval)