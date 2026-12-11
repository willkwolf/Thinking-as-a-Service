---
doc_id: TAS-BIZ-EVD-001
title: Fieldwork and Evidence Protocol
status: approved
owner: Method Lead / Research Operations
reviewers: [Principal Advisor, Delivery Lead, Quality Owner, Legal/Compliance]
classification: internal
version: 1.0.0
created: 2026-12-10
updated: 2026-12-10
source_of_truth: openwiki
public_derivative: docs/commercial/discovery-charter-template.md, docs/commercial/executive-diagnostic-template.md
related_docs: [TAS-BIZ-UNIT-001, TAS-BIZ-GOV-001, TAS-BIZ-ISQ-001, TAS-BIZ-COM-001]
---

# Fieldwork and Evidence Protocol — Thinking as a Service

> **Canonical internal source for interview, observation, artifact tracing, triangulation, confidence levels, source provenance, evidence ledger, privacy, and validation protocol.** Public derivatives: sanitized blank templates only (discovery charter, diagnostic report structure).

---

## 1. Rapid Organizational Fieldwork — Definition

**[PROPOSED]** Term for the short, structured research component in Unit 01.

**Not a full organizational ethnography.** Do not market 14-day engagement as ethnography unless actual immersion, sample, access, and duration support that claim.

**Components:**

1. **Semi-structured interviews** — Sponsors, functional owners, process owners, operators, relevant stakeholders.
2. **Contextual walkthroughs / observation** — Selected work, decision events, exceptions, handoffs.
3. **Process and artifact tracing** — Documents, work samples, records, systems, operational measures.
4. **Reconstruction** — Declared vs. observed decision and dependency networks.
5. **Validation sessions** — Distinguish supported findings from interpretation and unresolved hypotheses.

---

## 2. Evidence Source Classes

| Source Class | What It Can Support | Limitation |
|---|---|---|
| **Documentary Evidence** | Policies, process definitions, agreements, architecture, plans, budgets, decisions | Often shows intended design rather than actual behavior |
| **Digital / Telemetry Evidence** | Workflow records, systems activity, repositories, operational logs, incidents, metrics | Depends on access, data quality, coverage |
| **Work Samples** | Actual cases, transactions, approvals, handoffs, exceptions, deliverables, postmortems | Samples may not represent all teams or periods |
| **Interviews** | Context, explanations, informal practices, perceptions, tacit knowledge | A statement is not proof by itself; requires triangulation |

> **Rule:** Every material finding must capture all metadata fields in Section 3.

---

## 3. Finding Metadata (Mandatory per Finding)

| Field | Description |
|---|---|
| **Finding ID** | Unique identifier (e.g., F-001, F-002) |
| **CEMSTWO Dimension** | C, E, M, S, T, W, O (and ISQDM lever if applicable) |
| **Bounded Testable Claim** | Specific, falsifiable statement about organizational reality |
| **Scope and Time Window** | Organizational boundary, period covered |
| **Source Reference** | Document ID, interview ID, system query, observation session |
| **Evidence Type** | Documentary / Digital / Work Sample / Interview |
| **Source Owner** | Role/person who provided or owns the source |
| **Observation/Retrieval Date** | When evidence was collected |
| **Sample/Coverage Info** | Number of interviews, artifacts reviewed, data points, representativeness |
| **Supporting Evidence** | Additional sources that corroborate |
| **Counterevidence** | Sources that contradict or limit the claim |
| **Confidence Level** | High / Medium / Low / ND (see Section 4) |
| **Confidence Rationale** | Why this level assigned |
| **Limitation** | Access gaps, stale data, single-source, etc. |
| **Unresolved Question** | What remains unknown |
| **Recommended Decision** | Stop / Preserve / Simplify / Redesign / Augment / Automate / Investigate |

---

## 4. Evidence Confidence Levels

**Distinct from any maturity score.**

| Level | Criteria |
|---|---|
| **High** | Two or more independent, current sources are consistent and support the claim. |
| **Medium** | One strong source or partial triangulation supports the claim, but coverage is limited. |
| **Low** | Unsupported statement, stale source, contradictory reports, or incomplete access. |
| **ND (Not Diagnosed)** | Insufficient evidence to form a claim. **Not a maturity score of 1.** |

> **Contradictions:** Record instead of silently resolving. Note in Counterevidence field.

---

## 5. Evidence Ledger

**Living document** maintained during fieldwork. One row per finding.

| Finding ID | Dimension | Claim | Evidence Type | Source Ref | Owner | Date | Confidence | Counterevidence | Status |
|---|---|---|---|---|---|---|---|---|---|
| F-001 | S | Silo between Ops and Finance delays approvals >4 weeks | Interview + Digital | INT-03, SYS-07 | Process Owner | 2026-12-05 | High | None | Validated |
| F-002 | W | Leadership believes "more process = more control" | Interview | INT-01 | Sponsor | 2026-12-04 | Medium | INT-05 (CTO disagrees) | Hypothesis |

**Status values:** `Draft` → `Validated` → `Accepted` / `Rejected` / `Deferred`

---

## 6. Interview Protocol

### Preparation
- Interview guide tailored to role (sponsor, functional owner, process owner, operator).
- Consent form (recording, attribution, confidentiality) signed before interview.
- Pre-read: relevant documents, prior interview summaries.

### Conduct
- Semi-structured: core questions + follow-up probes.
- Duration: 45–60 minutes typical.
- Recording: with consent; stored in restricted project workspace.
- Notes: structured template (finding ID, verbatim quotes, interviewer observations).

### Post-Interview
- Summary written within 24 hours.
- Potential findings extracted and entered in Evidence Ledger.
- Recording transcribed (if consented) or detailed notes filed.
- Attribution rules: `Attributed` (name/role) vs. `Anonymized` (role only) vs. `Aggregated` (theme only).

---

## 7. Observation / Walkthrough Protocol

### Preparation
- Identify target process, decision event, handoff, exception.
- Obtain access and consent from process owner and participants.
- Define observation focus: what to watch, what to record.

### Conduct
- Observer present (in-person or remote screen-share).
- Duration: 30–90 minutes per session.
- Notes: timestamped, structured (activity, actor, decision, artifact, exception, wait time).
- Photos/screenshots: only with consent; no PII.

### Post-Observation
- Field notes structured within 4 hours.
- Work samples collected (with consent): forms, screens, outputs, emails (redacted).
- Findings entered in Evidence Ledger with `Observation` evidence type.

---

## 8. Artifact Tracing Protocol

### Document Request
- Structured request list sent at G1 (Scope Lock) or G2 (Mobilization).
- Categories: policies, process maps, org charts, agreements, plans, budgets, architecture, metrics, postmortems.
- Client provides access (shared drive, links, exports) or copies.

### Review
- Analyst reviews for: stated vs. actual practice, version currency, approval signatures, gaps.
- Cross-reference with interview claims and observation notes.
- Extract relevant excerpts with source reference (doc ID, section, page, version date).

### Digital/Telemetry Access
- Define queries: workflow timestamps, approval chains, incident volumes, cycle times, repo activity.
- Client runs queries or grants read access; TaaS does not write to client systems.
- Data export: aggregated, anonymized where possible; raw data retained only for engagement duration.

---

## 9. Triangulation Protocol

### Process
1. **Cluster** findings by CEMSTWO dimension and organizational boundary.
2. **Compare** sources within each cluster: documentary vs. interview vs. observation vs. digital.
3. **Assign confidence** per Section 4 criteria.
4. **Surface contradictions** explicitly in Evidence Ledger.
5. **Synthesize** into Structural Snapshot and Decision Matrix.

### Output
- **Validated findings** (High/Medium confidence) → deliverables.
- **Hypotheses** (Low confidence) → flagged in deliverables with recommended validation.
- **ND areas** → noted as "Not Diagnosed" with recommended next steps.

---

## 10. Privacy, Confidentiality, and Data Retention

### Client Data
- All interview recordings, transcripts, notes, artifacts, extracts → **restricted project workspace**.
- OpenWiki may **index or reference** these records but **must not replicate sensitive content** into unrestricted areas.
- Personal data (names, emails, roles) handled per signed confidentiality agreement and applicable law.

### Consent
- Written consent for recording, attribution, data processing obtained before fieldwork.
- Participant may withdraw consent; data deleted per withdrawal procedure.

### Retention
- Project-specific confidential materials: retained per SOW/agreement (typically 12–24 months post-engagement).
- Sanitized delivery lessons (no client identifiers, no confidential findings): may enter OpenWiki after review.
- Raw evidence: destroyed or returned per client instruction at G5 (Handoff and Closure).

---

## 11. Validation Sessions

### Purpose
Distinguish supported findings from interpretation and unresolved hypotheses.

### Format
- 60–90 minute session with sponsor and key stakeholders.
- Present: Evidence Ledger summary, Structural Snapshot, Decision Matrix.
- Discuss: contradictions, confidence levels, recommended decisions.
- Capture: stakeholder agreement/disagreement, additional context, new evidence pointers.

### Output
- Updated Evidence Ledger with validation status.
- Signed-off Decision Matrix (or documented dissent).
- Action items for any supplemental evidence gathering.

---

## 12. ISQDM Evidence Integration (When Applicable)

When Unit 01/02 scope includes software delivery domain:

- Apply ISQDM five diagnostic moves: Understand → Diagnose → Evidence → Prioritize → Activate.
- Score SQM and SDM separately; do not average to hide asymmetry.
- Use 11 levers (3 clusters) as evidence collection framework.
- Distinguish maturity (1–5) from evidence confidence (High/Medium/Low/ND).
- Preserve ISQDM outputs: value stream map, scorecard, evidence ledger, gap/risk register, 30–60–90 roadmap, managerial handoff.

> **Reference:** `isqdm-diagnostic-module.md` for full ISQDM protocol.

---

## 13. Public Template Derivatives (Sanitized)

| Public Template | Derived From | Sanitization Rules |
|---|---|---|
| `discovery-charter-template.md` | Section 6–8 (interview, observation, artifact protocols) | Blank fields; synthetic examples only; no client data |
| `executive-diagnostic-template.md` | Section 3 (finding metadata), Section 5 (evidence ledger structure) | Report structure only; placeholder sections; no real findings |

> **Rule:** Public templates contain **blank fields or synthetic examples only**. No client evidence, real names, private case data.

---

## 14. Traceability

- **Specification source:** TAS-BIZ-DELIVERY-001 Sections 2.2–2.4, 3.2
- **Internal dependents:** `delivery-units.md`, `delivery-governance.md`, `isqdm-diagnostic-module.md`, `commercial-contracting.md`
- **Public derivatives:** `docs/commercial/discovery-charter-template.md`, `docs/commercial/executive-diagnostic-template.md`