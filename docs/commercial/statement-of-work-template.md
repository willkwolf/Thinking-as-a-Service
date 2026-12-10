---
doc_id: TAS-PUB-SOW-001
title: Statement of Work Template
status: approved
source_internal_doc: TAS-BIZ-COM-001
classification: public
version: 1.0.0
created: 2026-12-10
updated: 2026-12-10
---

# Statement of Work (SOW)

**SOW Reference:** {{SOW_REF}}  
**Master Services Agreement (MSA) Reference:** {{MSA_REF}}  
**Date:** {{SOW_DATE}}  
**Parties:** Thinking as a Service ("TaaS") and {{CLIENT_LEGAL_NAME}} ("Client")

---

## 1. Unit and Scope

### 1.1 Unit
**Unit {{UNIT_NUMBER}}: {{UNIT_PUBLIC_NAME}}**

### 1.2 Scope Boundary
- **Value Stream(s):** {{VALUE_STREAM_DESCRIPTION}}
- **Organizational Boundary:** {{ORG_BOUNDARY}}
- **Geographic Scope:** {{GEOGRAPHIC_SCOPE}}

### 1.3 Scope Caps (Hard Limits)
| Cap | Limit | Unit Applicability |
|---|---|---|
| Semi-structured Interviews | {{INTERVIEW_CAP}} | Unit 01 |
| Contextual Walkthroughs / Observation | {{WALKTHROUGH_CAP}} | Unit 01 |
| Operating Artifacts / Work Samples Reviewed | {{ARTIFACT_CAP}} | Unit 01 |
| Executive Alignment Sessions | {{ALIGNMENT_SESSIONS_CAP}} | Unit 01 |
| Connected Workflows | {{WORKFLOW_CAP}} | Unit 02, 03 |
| Working Pilots | {{PILOT_CAP}} | Unit 02, 03 |
| Existing Integrations | {{INTEGRATION_CAP}} | Unit 02, 03 |
| Pilot User Groups | {{PILOT_GROUP_CAP}} | Unit 02 |
| Evaluation + Remediation Cycles | {{EVAL_CYCLE_CAP}} | Unit 02 |
| Value Streams (Governance) | {{GOV_VALUE_STREAM_CAP}} | Unit 03 |
| Priority Processes | {{GOV_PROCESS_CAP}} | Unit 03 |
| Capability Transfer Sessions | {{TRANSFER_SESSION_CAP}} | Unit 03 |

> **Exceeding any cap requires a Change Request (Section 11).**

---

## 2. Deliverables

### 2.1 Deliverable List
| # | Deliverable | Minimum Content | Format | Language | Acceptance Criteria Reference |
|---|---|---|---|---|---|
| 1 | {{DELIVERABLE_1_NAME}} | {{DELIVERABLE_1_CONTENT}} | {{DELIVERABLE_1_FORMAT}} | {{LANGUAGE}} | Section 3.1 |
| 2 | {{DELIVERABLE_2_NAME}} | {{DELIVERABLE_2_CONTENT}} | {{DELIVERABLE_2_FORMAT}} | {{LANGUAGE}} | Section 3.2 |
| 3 | {{DELIVERABLE_3_NAME}} | {{DELIVERABLE_3_CONTENT}} | {{DELIVERABLE_3_FORMAT}} | {{LANGUAGE}} | Section 3.3 |
| ... | ... | ... | ... | ... | ... |

### 2.2 Delivery Method
- Electronic delivery via secure link ({{DELIVERY_PLATFORM}})
- Executive briefing via {{BRIEFING_METHOD}} (video conference / on-site)
- All deliverables provided in {{LANGUAGE}} unless otherwise agreed

---

## 3. Acceptance Criteria

### 3.1 Unit 01 — Executive Complexity X-Ray
The Unit 01 deliverables are accepted when:
- [ ] Contracted value stream and stakeholders within agreed boundary
- [ ] Material findings link to recoverable evidence or explicitly marked as hypotheses/low confidence
- [ ] Contradictions and access limitations recorded
- [ ] Client can distinguish observed facts, reported views, consultant interpretations
- [ ] Each priority identifies: decision required, likely owner, dependency, expected outcome
- [ ] Executive Decision Briefing delivered and one consolidated correction pass completed

### 3.2 Unit 02 — Forward Deployed Simplification
The Unit 02 deliverables are accepted when:
- [ ] Future-state workflow and Human–AI responsibilities reviewed by process owner
- [ ] Bounded pilot demonstrated against agreed scenarios
- [ ] Evaluation evidence and known limitations documented
- [ ] Baseline-to-pilot comparison delivered where data available; otherwise absence of valid baseline explicit
- [ ] Security, privacy, operational, production risks requiring client action listed with owners
- [ ] Sponsor receives recommendation to scale, revise, or stop intervention

### 3.3 Unit 03 — Enterprise Systems Governance & Autonomy
The Unit 03 deliverables are accepted when:
- [ ] Governance roles, decision rights, review cadence documented and acknowledged by client sponsor
- [ ] Scorecard has measures, definitions, owners, periods, baselines where available
- [ ] Knowledge/operating maps have documented update owners and rules
- [ ] Capability-transfer sessions delivered and attendance/outputs recorded
- [ ] Autonomy assessment identifies what client can own and what remains unsupported
- [ ] Open risks and unresolved decisions have owners and next actions

### 3.4 Correction Pass
**One consolidated correction pass** is included in the fixed fee per unit. Additional corrections beyond scope require Change Request.

### 3.5 Acceptance Process
1. TaaS delivers final deliverables per schedule.
2. Client reviews within {{REVIEW_WINDOW_DAYS}} business days (default: 10).
3. Client provides written acceptance or consolidated correction list.
4. TaaS addresses corrections within {{CORRECTION_WINDOW_DAYS}} business days (default: 5).
5. Acceptance deemed granted if no written response within review window.

---

## 4. Schedule and Milestones

### 4.1 Stage Gates
| Gate | Name | Target Date | Criteria | Decision Owner |
|---|---|---|---|---|
| G0 | Commercial Fit | {{G0_DATE}} | Proposal accepted, budget confirmed | TaaS Commercial + Client Sponsor |
| G1 | Scope Lock | {{G1_DATE}} | SOW signed, this document executed | TaaS Delivery + Client Sponsor |
| G2 | Mobilization Ready | {{G2_DATE}} | Team formed, kickoff held, calendar confirmed, access granted | TaaS Delivery |
| G3 | Evidence/Design Review | {{G3_DATE}} | Preliminary findings (U01) / Future-state design (U02/U03) | Method/Arch Lead; Client validates context |
| G4 | Quality/Acceptance Ready | {{G4_DATE}} | Deliverables reviewed, corrections planned | TaaS Quality; Client Sponsor accepts |
| G5 | Handoff & Closure | {{G5_DATE}} | Final deliverables, acceptance, lessons learned | TaaS Delivery + Client Sponsor |

### 4.2 Key Dates (Calendar)
| Event | Date |
|---|---|
| SOW Execution | {{SOW_EXECUTION_DATE}} |
| Kickoff Meeting | {{KICKOFF_DATE}} |
| Fieldwork/Design Start | {{FIELDWORK_START_DATE}} |
| Intermediate Deliverable Due | {{INTERMEDIATE_DELIVERABLE_DATE}} |
| Final Deliverable Due | {{FINAL_DELIVERABLE_DATE}} |
| Executive Briefing | {{BRIEFING_DATE}} |
| Closure | {{CLOSURE_DATE}} |

---

## 5. Fees and Payment

### 5.1 Fixed Fee
**Total Fixed Fee: USD {{TOTAL_FEE}}**

### 5.2 Payment Milestones
| Milestone | % | Amount (USD) | Invoice Trigger | Due |
|---|---:|---:|---|---|
| Kickoff | {{KICKOFF_PCT}}% | {{KICKOFF_AMT}} | SOW signed, G1 passed | Net 30 |
| Intermediate | {{INTERMEDIATE_PCT}}% | {{INTERMEDIATE_AMT}} | {{INTERMEDIATE_TRIGGER}} | Net 30 |
| Final | {{FINAL_PCT}}% | {{FINAL_AMT}} | {{FINAL_TRIGGER}} | Net 30 |

### 5.3 Payment Terms
- **Currency:** USD
- **Terms:** Net 30 days from invoice date
- **Taxes:** Client responsible for applicable taxes/withholdings per jurisdiction
- **Late Payment:** 1.5% per month (or max allowed by law) after 30 days overdue; TaaS may pause work after 15 days written notice

### 5.4 Procurement Reference (*)
* Benchmark para Comités de Compras y Procurement: Facturación 100% de alcance cerrado basada en artefactos de conocimiento entregables (ISO 30401). La estimación en horas se provee exclusivamente como referencia métrica para procesos de homologación de proveedores.
- Unit 01: ~126 hrs planned (includes 12% DAA reserve)
- Unit 02: ~341 hrs planned (includes 12% DAA reserve)
- Unit 03: ~517 hrs planned (includes 12% DAA reserve)

---

## 6. Client Responsibilities

The Client shall provide the following (confirmed at G1):

| Responsibility | Detail | Deadline |
|---|---|---|
| **Executive Sponsor** | {{SPONSOR_NAME}}, {{SPONSOR_TITLE}} — mandate, priority, escalation, final acceptance | G1 |
| **Process Owner(s)** | {{PROCESS_OWNERS}} — operational context, evidence, participation, pilot use, ownership | G1 |
| **Stakeholder Availability** | {{STAKEHOLDER_COUNT}} stakeholders for interviews/observation | Per schedule |
| **Artifact Access** | Up to {{ARTIFACT_CAP}} relevant artifacts | Within 5 business days of request |
| **Environment Access** | {{ENVIRONMENT_ACCESS}} (test data, pilot env, authorized systems) | G2 |
| **Security/Architecture Review** | Review TaaS access requests | Within 5 business days |
| **Baseline Measures** | {{BASELINE_STATUS}} | G2 (Unit 02/03) |
| **Decision Authority** | Retains all business/process ownership and production authorization | Ongoing |

---

## 7. TaaS Responsibilities

| Responsibility | Detail |
|---|---|
| **Team Composition** | {{TEAM_COMPOSITION_SUMMARY}} (roles per delivery-governance.md) |
| **Methodology** | Rapid Organizational Fieldwork + CEMSTWO; specialist modules where justified |
| **Quality Gates** | G3 Evidence/Design Review, G4 Quality/Acceptance Review per delivery-governance.md |
| **Confidentiality** | Per MSA; client data restricted to engagement team |
| **IP Ownership** | Deliverables → Client upon acceptance; Methodology/Frameworks/Tools → TaaS retained |
| **License Grant** | Perpetual, non-exclusive, worldwide license to use TaaS methodologies **only as embedded in deliverables** for internal business purposes |

---

## 8. Assumptions

{{ASSUMPTIONS_LIST}}

**Standard Assumptions** (per `commercial-contracting.md` Section 5) apply. If any assumption is invalidated, TaaS will notify Client and may initiate Change Request or Pause (Section 12).

---

## 9. Exclusions

The following are **explicitly excluded** from this SOW:

{{EXCLUSIONS_LIST}}

**Standard Exclusions** (per `delivery-units.md` and `commercial-contracting.md` Section 8) apply.

---

## 10. Travel and On-Site (If Applicable)

| Item | Detail |
|---|---|
| **Location(s)** | {{ONSITE_LOCATIONS}} |
| **Planned On-Site Days** | {{ONSITE_DAYS}} |
| **Travel/Lodging/Local Transport** | Separately budgeted: USD {{TRAVEL_BUDGET}}; pre-approval required per trip |
| **Mobilization Lead Time** | Minimum 7 calendar days |
| **Travel Time** | Absorbed in DAA reserve; not separately billed unless exceeding plan (then Change Request) |
| **Remote Delivery** | No price reduction; same fixed fee applies |

---

## 11. Change Control

### 11.1 Change Request Required When:
- Client adds value stream, domain, or process beyond contracted boundary
- Any scope cap (Section 1.3) is exceeded
- Second pilot or additional integrations requested
- Custom software development, new platform, migrations, production hardening needed
- Access/data limitations require materially different research method
- Client changes acceptance criteria after G1
- New jurisdictions, sites, or in-person activities add unplanned mobilization

### 11.2 Change Request Content (Mandatory)
1. Requested change (specific description)
2. Business reason
3. Impact on deliverables
4. Price (fixed fee for change, or "no charge" with justification)
5. Duration (additional calendar time)
6. Client dependencies
7. Risks
8. Approval signatures: TaaS Delivery Lead + Client Sponsor

### 11.3 Process
1. Change Request raised by either party
2. TaaS assesses impact (2 business days standard)
3. Change Request presented with all mandatory fields
4. Client Sponsor approves/rejects in writing
5. **No work begins until written acceptance**
6. Approved change → SOW amendment or new SOW; schedule/milestones updated

---

## 12. Pause and Restart

### 12.1 Pause Triggers
- Client fails to provide agreed inputs (access, stakeholders, artifacts, decisions) > 10 business days
- Client requests pause for internal reasons (reorg, budget hold, strategy change)
- Force majeure (per MSA)
- Safety/security incident requiring work stoppage

### 12.2 Pause Rules
- **Max pause duration:** {{MAX_PAUSE_DAYS}} calendar days (default: 30)
- During pause: TaaS team may be reallocated; restart not guaranteed on original timeline
- **Fee impact:**
  - Kickoff milestone earned and non-refundable
  - Intermediate milestone: prorated to work completed if pause > 15 days
  - No additional fees for pause ≤ 15 days if TaaS capacity held
  - Re-mobilization fee if capacity released: 10% of remaining fee (min USD 2,500)

### 12.3 Restart
- Client provides written restart notice with confirmed inputs/dates
- TaaS confirms capacity and revised timeline within 5 business days
- G2 (Mobilization Readiness) re-validated before work resumes

---

## 13. Confidentiality and Data Handling

- **Mutual confidentiality** per MSA.
- **Client data** (interviews, artifacts, system access): used solely for this engagement.
- **Recordings/transcripts:** restricted project workspace; destroyed/returned per SOW at G5.
- **Deliverables:** Client-owned upon acceptance; TaaS retains methodology/framework IP.
- **No client data** used for other clients or public materials without explicit written consent.
- **Data retention:** Per MSA (typically 12–24 months post-engagement).

---

## 14. Termination

Per MSA. Additionally:
- **For cause:** Material breach uncured after 15 days written notice.
- **For convenience:** Either party with 30 days written notice.
- **Effect on fees:** Milestones earned to termination date payable; future milestones not due.
- **Effect on deliverables:** Work-in-progress delivered as-is; Client may use for internal purposes.
- **Data return/destruction:** Per MSA and Section 13.

---

## 15. Governing Law and Dispute Resolution

Per MSA ({{GOVERNING_LAW_JURISDICTION}}).

---

## 16. Signatures

**Thinking as a Service**  
By: ___________________________  
Name: {{TAAS_AUTHORIZED_SIGNATORY}}  
Title: {{TAAS_TITLE}}  
Date: ___________________________

**{{CLIENT_LEGAL_NAME}}**  
By: ___________________________  
Name: {{CLIENT_AUTHORIZED_SIGNATORY}}  
Title: {{CLIENT_TITLE}}  
Date: ___________________________

---

## Appendix A: Service Catalogue Reference

See `service-catalogue.md` for full public unit specifications.

## Appendix B: Procurement Note (*)

See Section 5.4 above.

---

*This template derives from internal specification TAS-BIZ-COM-001. All client-specific content must be reviewed for accuracy, completeness, and legal compliance before execution.*