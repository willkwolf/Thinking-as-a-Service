---
doc_id: TAS-PUB-DISCOVERY-001
title: Discovery Charter Template (Unit 01)
status: approved
source_internal_doc: TAS-BIZ-EVD-001
classification: public
version: 1.0.0
created: 2026-12-10
updated: 2026-12-10
---

# Discovery Charter — Executive Complexity X-Ray (Unit 01)

> **Client-facing charter for Unit 01 engagement.**  
> **Purpose:** Align objectives, scope, stakeholder groups, data requests, schedule, and access requirements before fieldwork begins.  
> **Source:** Derived from `fieldwork-and-evidence-protocol.md` (sanitized).  
> **Classification:** Public template — contains placeholders and synthetic examples only.

---

## 1. Engagement Overview

| Field | Detail |
|---|---|
| **Client** | {{CLIENT_ORGANIZATION_NAME}} |
| **Engagement** | Unit 01: Executive Complexity X-Ray |
| **SOW Reference** | {{SOW_REF}} |
| **Charter Date** | {{CHARTER_DATE}} |
| **Engagement Period** | {{START_DATE}} to {{END_DATE}} (~14 days) |
| **TaaS Delivery Lead** | {{TAAS_DELIVERY_LEAD}} |
| **Client Executive Sponsor** | {{SPONSOR_NAME}}, {{SPONSOR_TITLE}} |
| **Client Process Owner** | {{PROCESS_OWNER_NAME}}, {{PROCESS_OWNER_TITLE}} |

---

## 2. Objectives

1. **Map the real decision network** within the scoped value stream — actors, handoffs, dependencies, informal power.
2. **Diagnose structural complexity** destroying or constraining value (silos, latency, knowledge concentration, zombie initiatives).
3. **Produce evidence-led findings** with source references, confidence levels, and explicit limitations.
4. **Deliver a Pre-AI Investment Decision Matrix** — what to stop, preserve, simplify, redesign, augment, automate, investigate.
5. **Enable executive decision-making** via Executive Decision Briefing and Operational Simplification Playbook.

---

## 3. Scope

### 3.1 Value Stream / Operating Domain
**Primary Value Stream:** {{VALUE_STREAM_DESCRIPTION}}  
**Organizational Boundary:** {{ORG_BOUNDARY_DESCRIPTION}}  
**Geographic Scope:** {{GEOGRAPHIC_SCOPE}}

### 3.2 Scope Caps (Hard Limits)
| Activity | Cap | Notes |
|---|---:|---|
| Semi-structured Interviews | 10 | Sponsor, functional owners, process owners, operators |
| Contextual Walkthroughs / Observation | 2 | Work, decisions, exceptions, handoffs |
| Operating Artifacts / Work Samples Reviewed | 20 | Documents, records, system outputs, metrics |
| Executive Alignment Sessions | 2 | Framing + readout (90 min each) |
| CEMSTWO Structural Snapshots | 1 | Seven dimensions; specialist scorecards only if domain justifies |

> **Out of Scope:** Enterprise-wide census, unlimited interviews, formal surveys, financial/legal/cybersecurity/ISO audit, software development, production deployment, guaranteed outcomes.

---

## 4. Methodology

### 4.1 Rapid Organizational Fieldwork
Structured, short-duration research (not a full ethnography) combining:

1. **Semi-structured Interviews** — Tailored guides per role; 45–60 min; consent for recording/attribution.
2. **Contextual Walkthroughs / Observation** — Targeted work/decision events; timestamped notes; consent for screen-share/photos.
3. **Process & Artifact Tracing** — Documents, work samples, system records, operational metrics.
4. **Reconstruction** — Declared vs. observed decision and dependency networks.
5. **Validation Sessions** — Distinguish supported findings from interpretation/hypotheses.

### 4.2 Analytical Lens: CEMSTWO
Seven-dimensional systemic lens applied to findings:

| Dimension | Focus |
|---|---|
| **C — Composition** | Actors, teams, capabilities, roles, systems |
| **E — Environment** | Markets, customers, competitors, regulation |
| **M — Mechanism** | Actual workflows, decisions, interactions, mechanisms |
| **S — Structure** | Dependencies, silos, interfaces, hierarchy, informal relationships |
| **T — Transformation** | How inputs/capabilities/knowledge convert to outcomes/value |
| **W — Weltanschauung** | Assumptions, beliefs, narratives sustaining current practices |
| **O — Ownership** | Authority, accountability, decision rights, veto power |

### 4.3 Evidence Protocol
- **Triangulation:** Minimum two independent sources for High confidence findings.
- **Confidence Levels:** High / Medium / Low / ND (Not Diagnosed — not a maturity score).
- **Contradictions:** Recorded explicitly, not silently resolved.
- **Evidence Ledger:** Living document tracking Finding ID, Dimension, Claim, Sources, Confidence, Counterevidence.

---

## 5. Stakeholder Groups & Interview Plan

### 5.1 Target Interview Groups (Max 10 Interviews)

| Group | Role Examples | Planned Count | Focus |
|---|---|---|---|
| **Executive Sponsor** | CEO, COO, CFO, VP Ops | 1–2 | Business mandate, success criteria, strategic context |
| **Functional Owners** | Department heads, directors | 2–3 | Cross-functional dependencies, resource allocation, priorities |
| **Process Owners** | Process leads, supervisors | 2–3 | Actual workflow, exceptions, handoffs, pain points |
| **Operators / Front-line** | Analysts, specialists, coordinators | 2–3 | Day-to-day execution, workarounds, tacit knowledge |
| **IT / Digital / AI Leads** | CTO, Architecture, AI/Automation leads | 1–2 | Technology landscape, pilots, data access, constraints |

### 5.2 Interview Logistics
- **Duration:** 45–60 minutes each
- **Format:** {{INTERVIEW_FORMAT: Video conference / On-site / Hybrid}}
- **Language:** {{LANGUAGE}}
- **Recording:** With consent; stored in restricted workspace; destroyed per SOW
- **Scheduling:** Client coordinates availability; TaaS provides interview guides 48h in advance

---

## 6. Data & Artifact Requests

### 6.1 Document Request List (Max 20 Artifacts)
| # | Artifact Category | Specific Items Requested | Priority |
|---|---|---|---|
| 1 | Organizational Structure | Org charts (formal & informal), role descriptions, reporting lines | High |
| 2 | Process Documentation | Process maps, SOPs, RACI matrices, workflow diagrams | High |
| 3 | Decision Records | Committee charters, meeting minutes, approval logs, escalation paths | High |
| 4 | Performance Data | KPI dashboards, cycle times, defect rates, incident logs, latency metrics | High |
| 5 | Strategy & Planning | Strategic plans, OKRs, transformation roadmaps, AI/automation initiatives | Medium |
| 6 | Governance & Compliance | Policies, standards, audit findings, risk registers, supplier agreements | Medium |
| 7 | Work Samples | Recent cases, transactions, approvals, handoffs, exceptions, postmortems | High |
| 8 | People & Capability | Skills matrices, training plans, org health surveys, retention data | Medium |

> **Client provides access or copies within 5 business days of request.** TaaS does not write to client systems.

### 6.2 Digital / Telemetry Access (If Available)
| System | Query / Data Requested | Access Method |
|---|---|---|
| {{SYSTEM_1}} | {{QUERY_1}} | {{ACCESS_METHOD_1}} |
| {{SYSTEM_2}} | {{QUERY_2}} | {{ACCESS_METHOD_2}} |

> **Data export:** Aggregated/anonymized where possible. Raw data retained only for engagement duration.

---

## 7. Schedule (Indicative — ~14 Days)

| Day | Activity | Owner |
|---|---|---|
| **Day 1** | G1 Scope Lock / SOW signed; Kickoff meeting; Interview scheduling begins | TaaS + Client |
| **Day 2–3** | Executive framing interviews; Document request issued; Access provisioning | TaaS + Client |
| **Day 4–8** | Fieldwork: Interviews (8–10), Walkthroughs (1–2), Artifact review | TaaS |
| **Day 9–10** | Evidence triangulation; CEMSTWO mapping; Preliminary findings synthesis | TaaS |
| **Day 11** | G3 Evidence Review: Preliminary findings + Structural Snapshot (draft) to Sponsor | TaaS → Client |
| **Day 12** | Validation session with Sponsor + key stakeholders; Counterevidence capture | TaaS + Client |
| **Day 13** | Final deliverable preparation; Executive Decision Briefing slides | TaaS |
| **Day 14** | G4/G5: Executive Decision Briefing (90 min); Deliverable handover; Closure | TaaS + Client |

> **Buffer:** 2 business days built into schedule for coordination delays.

---

## 8. Access Requirements

| Requirement | Detail | Status |
|---|---|---|
| **Stakeholder Calendar Access** | Ability to schedule 10 interviews + 2 walkthroughs within Days 4–8 | {{STATUS}} |
| **Document Repository Access** | Read access to {{REPOSITORY}} for up to 20 artifacts | {{STATUS}} |
| **System/Telemetry Access** | {{SYSTEM_ACCESS_DETAILS}} | {{STATUS}} |
| **Physical/On-Site Access** (if applicable) | {{ONSITE_ACCESS_DETAILS}} | {{STATUS}} |
| **Security/Privacy Clearance** | TaaS team clearance for {{CLEARANCE_LEVEL}} | {{STATUS}} |
| **NDA/Confidentiality** | Signed per MSA/SOW | {{STATUS}} |

---

## 9. Success Criteria (Aligned to Acceptance)

- [ ] Contracted value stream and stakeholders within agreed boundary
- [ ] Material findings linked to recoverable evidence or explicitly marked as hypotheses
- [ ] Contradictions and access limitations recorded
- [ ] Client distinguishes observed facts, reported views, consultant interpretations
- [ ] Each priority identifies: decision, likely owner, dependency, expected outcome
- [ ] Executive Decision Briefing delivered and one correction pass completed

---

## 10. Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Stakeholder availability delays | Medium | High | Sponsor mandate; calendar blocking at G1; 2-day buffer |
| Artifact access delays | Medium | Medium | Prioritized request list; 5-day SLA; escalation to Sponsor |
| System access denied | Low | High | Pre-qualified at G0; fallback to interview/artifact-only |
| Contradictory stakeholder narratives | High | Medium | Triangulation protocol; explicit contradiction recording |
| Scope creep requests | Medium | Medium | Hard caps in charter; Change Request process enforced |

---

## 11. Signatures

**Thinking as a Service**  
By: ___________________________  
Name: {{TAAS_DELIVERY_LEAD}}  
Title: Delivery Lead  
Date: ___________________________

**{{CLIENT_ORGANIZATION_NAME}}**  
By: ___________________________  
Name: {{SPONSOR_NAME}}  
Title: {{SPONSOR_TITLE}}  
Date: ___________________________

---

## Appendix A: Interview Guide Summary (Synthetic Example)

> **Note:** Actual interview guides are internal working documents. This summary shows structure only.

**Executive Sponsor Guide:**
1. Business mandate and urgency for this engagement
2. Definition of the priority value stream and its boundaries
3. Known pain points: latency, silos, failed initiatives, margin pressure
4. Success criteria for this X-Ray
5. Decision(s) this engagement must enable

**Process Owner Guide:**
1. Walk me through the end-to-end process for [key workflow]
2. Where do handoffs occur? Who decides? What triggers escalation?
3. What workarounds or informal paths exist?
4. What metrics do you track? What's the current performance?
5. What would you change if you had authority?

**Operator Guide:**
1. Describe a typical day executing [key activity]
2. What tools/systems do you use? What's missing?
3. Where do you wait for decisions, approvals, information?
4. What knowledge is only in your head (not documented)?
4. What "zombie" processes or meetings should be killed?

---

## Appendix B: Evidence Ledger Template (Structure Only)

| Finding ID | Dimension | Claim | Evidence Type | Source Ref | Date | Confidence | Counterevidence | Status |
|---|---|---|---|---|---|---|---|---|
| F-001 | S | Silo between X and Y delays approvals | Interview + Digital | INT-03, SYS-07 | 2026-12-05 | High | None | Validated |
| F-002 | W | Leadership believes "more process = control" | Interview | INT-01 | 2026-12-04 | Medium | INT-05 (CTO disagrees) | Hypothesis |

---

*This template derives from internal specification TAS-BIZ-EVD-001. All client-specific content must be reviewed before issuance. No internal interview tactics, private scoring deliberations, or confidential methodology details included.*