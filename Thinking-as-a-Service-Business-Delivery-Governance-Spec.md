# Thinking as a Service — Business Delivery & Documentation Governance Specification

| Field | Value |
|---|---|
| **Specification ID** | TAS-BIZ-DELIVERY-001 |
| **Version** | 0.9 |
| **Status** | Proposed — requires business-owner approval before publication |
| **Date** | 2026-12-10 |
| **Scope** | Business logic, service portfolio, delivery governance, pricing logic, evidence model, and documentation lifecycle |
| **Primary language** | Spanish for internal governance; English/Spanish for approved public commercial templates |
| **Repository** | `willkwolf/Thinking-as-a-Service` |
| **Internal knowledge system** | Local, untracked `openwiki/` workspace |
| **Public source for website copy** | `src/content/site.ts` |

> **Purpose of this specification**
>
> Establish one coherent business operating model from governance through delivery to public commercial presentation. It defines what Thinking as a Service sells, how each unit is delivered and accepted, how delivery capacity and cost are planned, which evidence governs decisions, and how internal documentation is converted into approved public templates.
>
> This is a business-logic specification. It does not prescribe software architecture, code changes, CI/CD implementation, visual design, or automation tooling.

---

# 0. How to read this specification

This document is the master specification for the business operating model. It does not replace the individual documents listed in Section 13. Each document listed there has a distinct purpose, owner, source of truth, and publication boundary.

The following labels distinguish the status of statements:

- **[CURRENT]** — directly supported by repository documentation, the attached ISQDM playbook, or user-confirmed operating information.
- **[PROPOSED]** — recommended business logic requiring approval before it becomes canonical.
- **[OPEN]** — a decision or fact that must be resolved before a claim, price, scope, or service commitment is treated as final.
- **[PUBLIC]** — content eligible for publication after approval and sanitization.
- **[INTERNAL]** — private operating information. It must not appear in the public repository or public templates.

The master rule is:

**Internal business logic is documented and maintained in OpenWiki. Public repository templates are controlled, sanitized derivatives of approved internal documents. The website displays approved public commercial content; it does not define the full internal delivery method or cost model.**

---

# 1. Executive business model

## 1.1 Core offer

**[CURRENT / APPROVED POSITIONING]**

> You're not paying us to understand what your organization does. You're paying us to understand why it operates the way it does, where that structure destroys value, and what should change before you invest in further complexity.

The commercial problem is not simply that companies lack AI tools. It is that organizations may automate workflows before validating whether those workflows are well-designed, necessary, economically useful, or sufficiently understood.

The Kyndryl example supplied for the commercial narrative illustrates this failure mode: automation was applied to a process that had not been adequately validated, and the intervention increased complexity instead of resolving the underlying problem.

Thinking as a Service addresses the organizational layer between business intent and technology execution:

1. Investigate how work, knowledge, decisions, authority, and dependencies actually operate.
2. Distinguish value-creating complexity from avoidable or value-destructive complexity.
3. Identify what should be preserved, removed, simplified, redesigned, augmented, or automated.
4. Participate in redesigning priority workflows and configuring bounded solutions where the business case supports it.
5. Establish governance and internal capability so that improvements do not decay or recreate the same complexity.

## 1.2 The service is not

Thinking as a Service is not positioned as:

- A generic AI training or prompt-engineering service.
- A software development agency selling open-ended engineering hours.
- An organizational climate survey or culture-only assessment.
- A technology audit detached from business operations.
- A promise to automate every process or deploy agents in every department.
- A certification body or an ISO certification/audit service.

## 1.3 What the client buys

The client buys a bounded decision and intervention process, not a number of meetings or a pool of labor hours.

| Client need | Service response | Commercial outcome |
|---|---|---|
| We do not know how work actually happens. | Organizational fieldwork and evidence triangulation. | A defensible picture of the operating reality. |
| We know there is friction but not why it persists. | CEMSTWO-based structural diagnosis and, where relevant, ISQDM. | Rooted findings, dependencies, and priorities. |
| We are considering AI or automation investments. | Pre-investment decision matrix and workflow redesign. | A decision about what to stop, preserve, redesign, augment, or automate. |
| We need to change a priority workflow. | Hybrid redesign, configuration, and validation. | A bounded working pilot and evidence of operational performance. |
| We need the change to persist. | Governance, monitoring, and capability transfer. | Internal ownership and a repeatable control model. |

## 1.4 Value proposition hierarchy

1. **Primary value:** reduce the risk of investing in technology on top of poorly understood or poorly designed work.
2. **Secondary value:** make operational friction, dependencies, decision latency, and knowledge concentration visible.
3. **Intervention value:** simplify selected workflows and validate a fit-for-purpose solution with the client team.
4. **Durability value:** establish governance, ownership, and monitoring to prevent complexity from accumulating again.

Do not claim a guaranteed EBITDA recovery, percentage saving, or automation ROI without a client-specific baseline, explicit measurement period, and defensible attribution method.

---

# 2. Methodological architecture

## 2.1 CEMSTWO is the general organizational lens

**[CURRENT]** The public methodology identifies CEMSTWO as a seven-dimensional systemic lens:

| Dimension | Diagnostic concern |
|---|---|
| **C — Composition** | Actors, teams, capabilities, roles, and systems that make up the organization. |
| **E — Environment** | Markets, customers, competitors, regulation, and other external conditions. |
| **M — Mechanism** | Actual workflows, decisions, interactions, and operating mechanisms. |
| **S — Structure** | Dependencies, silos, interfaces, hierarchy, informal relationships, and constraints. |
| **T — Transformation** | How the organization converts inputs, capabilities, and knowledge into outcomes and value. |
| **W — Weltanschauung** | Assumptions, beliefs, interpretations, and executive narratives that sustain current practices. |
| **O — Ownership** | Authority, accountability, decision rights, veto power, and responsibility for outcomes. |

CEMSTWO is the organizing lens for the general Thinking as a Service diagnosis. It should not be reduced to a visual graph alone. Each dimension must be supported by evidence, bounded to the contracted scope, and connected to implications for action.

## 2.2 Organizational fieldwork supplies the evidence

**[PROPOSED]** Use the term **Rapid Organizational Fieldwork** for the short, structured research component included in the first delivery unit.

It combines:

1. Semi-structured interviews with sponsors, functional owners, process owners, operators, and relevant stakeholders.
2. Contextual walkthroughs or observation of selected work, decision events, exceptions, and handoffs.
3. Process and artifact tracing through documents, work samples, records, systems, and operational measures.
4. Reconstruction of declared versus observed decision and dependency networks.
5. Validation sessions to distinguish supported findings from interpretation and unresolved hypotheses.

Do not market a 14-day engagement as a full organizational ethnography unless the actual immersion, sample, access, and duration support that claim. For the standard short engagement, use **rapid organizational fieldwork**, **ethnographically informed inquiry**, or **evidence-led organizational diagnosis**.

## 2.3 Evidence protocol

The attached *Integrated Software Quality & Delivery Management Playbook (ISQDM)* provides a useful evidence discipline that can be generalized carefully without turning its software-specific model into the universal TaaS framework.

The evidence protocol should combine four source classes:

| Source class | What it can support | Limitation |
|---|---|---|
| Documentary evidence | Policies, process definitions, agreements, architecture, plans, budgets, decisions. | Often shows intended design rather than actual behavior. |
| Digital / telemetry evidence | Workflow records, systems activity, repositories, operational logs, incidents, metrics. | Depends on access, data quality, and coverage. |
| Work samples | Actual cases, transactions, approvals, handoffs, exceptions, deliverables, and postmortems. | Samples may not represent all teams or periods. |
| Interviews | Context, explanations, informal practices, perceptions, and tacit knowledge. | A statement is not proof by itself; it requires triangulation. |

Every material finding should capture:

- Finding ID and relevant CEMSTWO dimension (and ISQDM lever, if applicable).
- A bounded, testable claim.
- Scope and time window.
- Source reference and evidence type.
- Source owner and observation/retrieval date.
- Sample or coverage information.
- Supporting evidence and counterevidence.
- Confidence level and rationale.
- Limitation, unresolved question, and recommended decision.

### Evidence confidence

Use three levels, distinct from any maturity score:

- **High:** two or more independent, current sources are consistent and support the claim.
- **Medium:** one strong source or partial triangulation supports the claim, but coverage is limited.
- **Low:** unsupported statement, stale source, contradictory reports, or incomplete access.

**No evidence is not a maturity score of 1.** Use `ND` (not diagnosed) where evidence is insufficient. Record contradictions instead of silently resolving them.

## 2.4 ISQDM is a specialist diagnostic module, not the general TaaS model

**[CURRENT]** The attached ISQDM Playbook adapts the integration of Quality Management and Supply Chain Management to software delivery. It distinguishes:

- **Software Quality Management (SQM):** whether the product/service meets functional, non-functional, and operational quality needs.
- **Software Delivery Management (SDM):** whether demand, planning, people, dependencies, suppliers, construction, release, and operations are coordinated to deliver value predictably and sustainably.

Project Management is a practice within SDM; SDM is not reducible to schedules, budgets, or Agile ceremonies.

ISQDM should be invoked when the contracted value stream concerns software products, software services, IT delivery, or a technology-enabled delivery chain where SQM and SDM are relevant. It complements CEMSTWO; it does not replace CEMSTWO.

### ISQDM diagnostic sequence

Preserve the playbook's five operating moves:

1. **Understand** — frame the product/service, boundary, period, objective, and owners.
2. **Diagnose** — request and inspect evidence from leaders, teams, repositories, and tools.
3. **Evidence** — triangulate documents, operational data, work samples, and interviews.
4. **Prioritize** — assess SQM and SDM separately, then assess integration.
5. **Activate** — agree decisions, owners, measures, and an actionable roadmap.

### ISQDM eleven levers

| Cluster | Levers |
|---|---|
| **A — Direction & Governance** | Leadership Approach; Executive Integration; Business Philosophy on Quality & Value; Governance & Process Formalization. |
| **B — Operating Model & Capability** | Scope of Quality & Delivery; Tools & Digital Infrastructure; Cross-functional Teamwork; People Capability & Development. |
| **C — Culture, Ecosystem & Assurance** | Quality & Delivery Culture; Stakeholder & Supplier Integration; Standards & Engineering Practices. |

When used, score SQM and SDM separately. Do not average the profiles in a way that hides asymmetry. Distinguish maturity (levels 1–5) from evidence confidence (high/medium/low). The attached playbook explicitly describes its levers, scale, templates, and agent flow as adaptations; it is not a certifiable standard or a literal reproduction of a thesis.

### ISQDM diagnostic outputs

For a software-delivery engagement, use the playbook's outputs as relevant:

- Value stream and actor map.
- SQM / SDM / integration scorecard.
- Evidence ledger.
- Gap and risk register.
- Prioritized 30–60–90-day roadmap.
- Managerial handoff with owners, measures, decisions, and evidence of closure.

Do not force all 11 levers into a non-software engagement. Select the diagnostic module based on the contracted domain.

## 2.5 The 5C framework remains a distinct diagnostic instrument

**[CURRENT]** `Framework-Maduracion-5C-IT-Estrategia.md` is a hybrid human/agent diagnostic and roadmap framework based on Communication, Trust, Cooperation, Collaboration, and Complementarity. Its documented scope is Research and Diagnosis; execution is explicitly outside that document. It is not a certification or auditable standard.

Use 5C only where its constructs answer a relevant diagnostic question. Do not relabel it as the TaaS delivery lifecycle, merge its five vectors with the 11 ISQDM levers, or imply that it covers implementation and governance by itself.

## 2.6 MTI-V4 is not a default delivery requirement

**[CURRENT]** `MTI-V4.md` describes a separate multi-level epistemic audit and orchestration methodology. It should remain a specialist internal method unless a project explicitly requires that type of epistemic classification. It is not a mandatory step in every client engagement and is not part of the standard public service promise.

---

# 3. Service portfolio and delivery units

## 3.1 Portfolio logic

**[PROPOSED]** The portfolio is a three-unit Land & Expand model:

1. **Diagnose:** Executive Complexity X-Ray.
2. **Redesign and validate:** Forward Deployed Simplification.
3. **Institutionalize:** Enterprise Systems Governance & Autonomy.

Each unit has a fixed scope, fixed fee, duration, capacity plan, deliverables, acceptance criteria, and exclusions. The client may contract a unit independently where prerequisites are met. The preferred route is sequential, but there is no automatic obligation to buy the next phase.

## 3.2 Unit 01 — Executive Complexity X-Ray

| Attribute | Specification |
|---|---|
| **Purpose** | Establish an evidence-led view of how a selected part of the organization actually operates and where complexity destroys or constrains value. |
| **Buyer decision** | What should be fixed, preserved, redesigned, or investigated further before additional technology investment? |
| **Duration** | Approximately 14 days. The meaning of days (calendar vs. working days) must be confirmed in the SOW. |
| **Recommended fixed fee** | **USD 28,500** |
| **Reference effort** | 115 baseline delivery hours + 12% alignment/assurance reserve = approximately **126 planned team hours**. |
| **Scope boundary** | One priority value stream or operating domain. |
| **Method** | Rapid Organizational Fieldwork + CEMSTWO; ISQDM or 5C only where relevant. |

### Proposed standard scope caps

These caps are proposed commercial controls and must be approved before publication:

- Up to 10 semi-structured interviews.
- Up to 2 contextual walkthrough / observation sessions.
- Review of up to 20 relevant operating artifacts or work samples.
- One executive sponsor and up to two executive alignment sessions.
- One bounded value stream / operating domain.
- One CEMSTWO structural snapshot; specialist scorecards only where the domain justifies them.

### Delivery activities

1. **Executive framing:** define the business question, value stream, decision to be enabled, period, stakeholders, constraints, and success criteria.
2. **Fieldwork:** interview selected stakeholders and observe/walk through the work and handoffs.
3. **Evidence collection:** inspect relevant documents, work samples, system records, and available metrics.
4. **Triangulation:** compare stated practice with observed practice and available operating evidence.
5. **System mapping:** reconstruct the relevant CEMSTWO relationships, decisions, ownership, dependencies, and interfaces.
6. **Diagnosis:** classify supported friction, structural exposure, knowledge dependencies, and opportunities.
7. **Executive alignment:** validate material findings and prioritize decisions with the sponsor.

### Client-facing deliverables

| Deliverable | Minimum content |
|---|---|
| **Organizational Reality Map** | Bounded view of actors, work, decision routes, dependencies, and material interfaces. |
| **CEMSTWO Structural Snapshot** | Seven dimensions, key findings, source references, and limitations. |
| **Evidence & Friction Register** | Findings with evidence type, source, period, confidence, and counterevidence. |
| **Pre-AI Investment Decision Matrix** | What to stop, preserve, simplify, redesign, augment, automate, or investigate. |
| **Operational Simplification Playbook** | Prioritized interventions, reasons, dependencies, owners to confirm, and expected outcomes. |
| **Executive Decision Briefing** | Decision-oriented readout for the sponsor and relevant leadership. |
| **30–60–90-day action outline** | Initial actions, owners to assign, outcome measures, and review points. |

### Acceptance criteria

Unit 01 is accepted when:

- The contracted value stream and stakeholders are within the agreed boundary.
- Material findings link to recoverable evidence or are explicitly marked as hypotheses / low confidence.
- Contradictions and access limitations are recorded.
- The client can distinguish observed facts, reported views, and consultant interpretations.
- Each priority identifies the decision required, likely owner, dependency, and expected outcome.
- The executive readout has been delivered and one consolidated correction pass has been completed.

### Exclusions

- Full enterprise-wide organizational census or mapping of every department.
- Unlimited interviews or observation.
- Formal employee climate survey or representative quantitative survey.
- Financial audit, legal opinion, cybersecurity certification, or ISO certification.
- Software development, production deployment, or open-ended implementation.
- Guaranteed savings, EBITDA recovery, or an investment outcome.

## 3.3 Unit 02 — Forward Deployed Simplification

| Attribute | Specification |
|---|---|
| **Purpose** | Redesign a diagnosed workflow and configure/validate a bounded working solution with the client's operational team. |
| **Buyer decision** | Can the redesigned way of working produce a better operational result, and is it safe and useful to scale? |
| **Duration** | 8 weeks. |
| **Recommended fixed fee** | **USD 79,000** |
| **Reference effort** | 310 baseline delivery hours + 12% alignment/assurance reserve = approximately **341 planned team hours**. |
| **Scope boundary** | One priority value stream with up to two connected workflows. |
| **Execution model** | Hybrid: TaaS leads diagnosis-to-redesign logic, solution configuration, and validation; client retains business/process ownership and production authorization; external partners execute separately scoped specialist work when needed. |

### Entry prerequisites

- A current Unit 01 diagnosis, or an equivalent client-provided diagnosis accepted after a bounded readiness review.
- Named executive sponsor and process owner.
- Access to relevant subject-matter experts, process evidence, test data, and authorized environments.
- Agreed baseline measures or an explicit decision that baseline data is unavailable and must be collected.
- Agreed security, privacy, architecture, and production approval responsibilities.

### Proposed standard scope caps

- One priority value stream.
- Up to two connected workflows within that value stream.
- One future-state workflow architecture.
- One working pilot configured using available client infrastructure and approved tools.
- Up to two existing, bounded integrations where access and documentation are available.
- One pilot user/team group.
- One structured evaluation cycle plus one remediation/retest cycle within the contracted scope.
- One consolidated implementation and scale recommendation.

The limits above are proposed commercial assumptions. Complex custom integrations, net-new platforms, data migration, and production-grade application development require separate fixed-scope work orders.

### Delivery activities

1. **Design the future state:** define the target workflow, roles, decision rights, exception paths, handoffs, and outcome measures.
2. **Define the Human–AI operating model:** specify which work remains human-led, which is AI-assisted, and which bounded actions may be automated; define approval, escalation, and override points.
3. **Architect the intervention:** identify workflow components, knowledge requirements, integrations, constraints, risks, and acceptance scenarios.
4. **Configure the pilot:** participate directly in configuring the bounded solution using available client systems and approved tools.
5. **Evaluate:** test the end-to-end process, not only the isolated model or agent response.
6. **Compare:** review pilot results against the agreed baseline or reference period.
7. **Transfer:** document the operating procedure, ownership, limitations, and next decision.

### Client-facing deliverables

| Deliverable | Minimum content |
|---|---|
| **Future-State Workflow Architecture** | Workflow, handoffs, roles, decision rights, exceptions, dependencies, and control points. |
| **Human–AI Responsibility Model** | Human decisions, AI support, authorized actions, approval gates, escalation, and accountability. |
| **Configured Working Pilot** | A bounded, demonstrable pilot in an agreed test/pilot environment. |
| **Evaluation & Quality Report** | Test scenarios, expected outcomes, actual results, failure modes, exceptions, and limitations. |
| **Operational Performance Comparison** | Baseline and pilot measures, measurement window, observed change, and attribution caveats. |
| **Implementation & Scaling Roadmap** | Required decisions, dependencies, production prerequisites, ownership, and scale/stop criteria. |

### Acceptance criteria

Unit 02 is accepted when:

- The future-state workflow and Human–AI responsibilities have been reviewed by the process owner.
- The bounded pilot can be demonstrated against the agreed scenarios.
- Evaluation evidence and known limitations are documented.
- Baseline-to-pilot comparison is delivered where data is available; otherwise the absence of a valid baseline is explicit.
- Security, privacy, operational, and production risks requiring client action are listed with owners.
- The sponsor receives a recommendation to scale, revise, or stop the intervention.

A working pilot is not automatically a production release. Production deployment requires client authorization and any separately scoped hardening, security, compliance, and operational readiness work.

### Exclusions

- Full enterprise platform or product development from scratch.
- Unlimited integrations or custom API development.
- Data migration or enterprise-wide system replacement.
- Production operations, 24/7 support, incident response, or service-level guarantees.
- Third-party licenses, cloud consumption, and external vendor fees unless explicitly itemized.
- Unbounded partner development or subcontracting.
- Guaranteed financial return or a predetermined improvement percentage.

## 3.4 Unit 03 — Enterprise Systems Governance & Autonomy

| Attribute | Specification |
|---|---|
| **Purpose** | Institutionalize governance, knowledge ownership, performance monitoring, and internal capability for the redesigned operating model. |
| **Buyer decision** | Can the organization maintain, govern, and improve the redesigned workflows without rebuilding external dependency? |
| **Duration** | 12 weeks. |
| **Recommended fixed fee** | **USD 120,000** |
| **Reference effort** | 470 baseline delivery hours + 12% alignment/assurance reserve = approximately **517 planned team hours**. |
| **Scope boundary** | Up to two connected value streams and up to three priority processes. |
| **Entry prerequisites** | A completed Unit 02 or equivalent implemented process with agreed owners, usable evidence, and baseline/operating measures. |

### Proposed standard scope caps

- Up to two connected value streams.
- Up to three priority processes.
- One governance model for the scoped operating domain.
- Consolidation and governance of one previously validated pilot.
- Evaluation of up to two bounded extensions; implementation of extensions must be explicitly included in the SOW or separately priced.
- Up to three capability-transfer sessions.
- One autonomy and capability assessment.
- One executive governance and performance review cadence for the 12-week engagement.

### Delivery activities

1. **Institutionalize ownership:** assign business, process, data/knowledge, technology, and risk ownership.
2. **Establish governance:** define decision rights, approval thresholds, exceptions, escalation, change control, and review cadence.
3. **Monitor operational health:** track selected workflow outcomes, quality, exceptions, dependencies, and complexity drift.
4. **Govern AI/automation changes:** assess proposals to add, modify, scale, or retire workflow automations and agents.
5. **Maintain organizational knowledge:** update the scoped operating maps and decision/knowledge records.
6. **Transfer capability:** coach and equip client owners to run the governance routines.
7. **Assess autonomy:** verify that the client can maintain the agreed controls and identify future intervention needs.

### Client-facing deliverables

| Deliverable | Minimum content |
|---|---|
| **Living Operating / Knowledge Map** | Scoped actors, process ownership, decision routes, knowledge dependencies, and update rules. |
| **AI & Automation Governance Framework** | Intake, assessment, approval, risk acceptance, monitoring, change, and retirement rules. |
| **Operational Health Scorecard** | Agreed measures, baseline, owner, reporting frequency, thresholds, and interpretation. |
| **Complexity Drift Register** | New or recurring friction, added interfaces, unmanaged dependencies, and corrective decisions. |
| **Knowledge & Decision Ownership Matrix** | Named accountable roles and escalation routes. |
| **Capability Transfer Pack** | Playbooks, operating routines, training materials, and handover records. |
| **Autonomy & Governance Assessment** | Evidence of client ability to maintain the operating model and unresolved dependencies. |

### Acceptance criteria

Unit 03 is accepted when:

- Governance roles, decision rights, and review cadence are documented and acknowledged by the client sponsor.
- The scorecard has measures, definitions, owners, periods, and baselines where available.
- Knowledge/operating maps have documented update owners and rules.
- Capability-transfer sessions have been delivered and attendance/outputs recorded.
- The autonomy assessment identifies what the client can own and what remains unsupported.
- Open risks and unresolved decisions have owners and next actions.

### Exclusions

- Permanent transformation office or open-ended management retainer.
- Unlimited operation, maintenance, monitoring, or support of AI agents.
- Unbounded technical development or continuous feature delivery.
- Enterprise-wide governance beyond the contracted value streams.
- Legal certification, formal ISO certification, or external audit opinion.

---

# 4. Cross-unit delivery governance

## 4.1 Delivery lifecycle

Use one lifecycle across all units, with different levels of depth and output:

1. **Qualify** — confirm buyer, business problem, sponsor, urgency, fit, and decision context.
2. **Frame** — define unit, scope, value stream, assumptions, boundaries, stakeholders, and acceptance criteria.
3. **Mobilize** — form the delivery team, align roles, plan interviews/meetings, confirm access, and prepare evidence requests.
4. **Investigate / Design / Execute** — perform the activities specific to the contracted unit.
5. **Assure** — conduct evidence review, architecture/quality checkpoints, peer review, and sponsor alignment.
6. **Accept** — present deliverables, collect one consolidated review, resolve in-scope corrections, and obtain acceptance.
7. **Handoff / Learn** — transfer artifacts and ownership, record lessons, update internal method, and decide whether the next unit is justified.

The workflow is iterative within each stage. Evidence that invalidates an assumption may return the team to framing or design; a failed validation may return a pilot to configuration. Rework caused by TaaS failing its agreed acceptance criteria is handled within the contracted correction cycle. Scope expansion is handled through a change request.

## 4.2 Stage gates

| Gate | Required evidence | Decision owner |
|---|---|---|
| **G0 — Commercial fit** | Business problem, sponsor, fit, domain, timing, buyer decision, and budget path. | TaaS commercial lead and buyer sponsor. |
| **G1 — Scope lock** | Signed SOW, boundaries, inputs, assumptions, client responsibilities, acceptance criteria, payment milestones. | TaaS delivery lead and client sponsor. |
| **G2 — Mobilization readiness** | Team formed, kickoff held, stakeholder schedule, access, evidence request, risk log. | TaaS delivery lead. |
| **G3 — Evidence/design review** | Evidence ledger and preliminary findings (Unit 01), or future-state design (Unit 02), or governance design (Unit 03). | Method lead / architecture lead; client validates business context. |
| **G4 — Quality/acceptance readiness** | Deliverable review, evidence traceability, open issues, limitations, and acceptance checklist. | TaaS quality owner; client sponsor accepts business deliverables. |
| **G5 — Handoff and closure** | Final pack, owners, open risks, lessons, access/retention disposition, and next-step decision. | TaaS delivery lead and client sponsor. |

## 4.3 Team-building, lobby, and preplanning

**[CURRENT USER REQUIREMENT]** Delivery must reserve explicit time for team building and points of encounter, stakeholder engagement/lobby, preplanning, and quality alignment. This time must not be treated as invisible volunteer effort or left to happen only if the schedule permits.

Use the internal label **Delivery Assurance & Alignment (DAA)**. DAA includes:

- Team formation and role alignment.
- Internal kick-off and recurring coordination points.
- Stakeholder engagement and executive alignment.
- Interview and fieldwork planning.
- Preplanning and dependency resolution.
- Cross-review of artifacts and decisions.
- Quality gates and delivery readiness.
- Handoff preparation.

**[PROPOSED]** Begin with a 12% reserve on the direct specialist labor allocation (Astudillo, Artunduaga, Architecture, FDE, and DevOps). This is an initial planning factor, not a validated productivity constant. Recalibrate it from actual time records after the first three engagements or three months of delivery, whichever comes first.

Do not hide DAA inside an arbitrary admin category. Record it as a distinct internal activity code and allocate it to each fixed-scope unit. The client is buying a fixed result; the DAA allowance is part of the internal capacity and cost model, not a separate hourly charge.

## 4.4 Delivery quality rules

- Each material finding must have an evidence reference or be explicitly labelled as hypothesis.
- Each score must state its rubric, evidence confidence, period, and scope.
- Each recommendation must connect to a finding, decision, owner to confirm, dependency, and expected outcome.
- Each technical pilot must be evaluated end-to-end against agreed scenarios, not merely demonstrate a single model/agent response.
- Human approval is required for business risk acceptance, production release, and material changes to decision authority.
- No team member or agent may present an unverified benefit as realized financial value.
- A client-facing pack must distinguish observed facts, stakeholder reports, inferences, and recommendations.

## 4.5 Responsibilities

| Role / asset | Primary business responsibility | Commercial treatment |
|---|---|---|
| **Andrés López Astudillo** | Principal direction, executive consulting, methodological leadership, selected interviews, and architecture-level judgment. | Fixed monthly asset cost: USD 8,000. |
| **Artunduaga** | Business/system analysis, research operations, artifact creation, delivery integration, and support to methodology-to-operation translation. | Fixed monthly asset cost: USD 6,000. |
| **Architecture specialists** | Workflow/system architecture and design review across the relevant delivery stages. | Architecture pool: USD 6,000 per month. Allocate by actual planned/recorded hours using the approved capacity convention. |
| **FDE specialist** | Configure and validate bounded solutions in the client's operating context. | Pivot asset: USD 9,000 monthly reference cost; allocate only hours actually used; no minimum monthly dedication. |
| **Architecture Solutions / DevOps specialist** | Technical architecture, configuration, integration, and DevOps-related work within the agreed pilot. | Pivot asset: USD 9,000 monthly reference cost; allocate only hours actually used; no minimum monthly dedication. |
| **QA / evaluation / application / partners / licenses pool** | Quality evaluation, application support, external partner effort, and licenses as specified in the project budget. | USD 6,000 per active project-month as the current planning assumption; confirm itemization and partial-month rule. |
| **Client executive sponsor** | Business mandate, priority, access, decisions, escalation, and final business acceptance. | Client responsibility; not a TaaS cost asset. |
| **Client process owner / operators** | Operational context, evidence, participation, pilot use, and ownership of the process. | Client responsibility; participation is a prerequisite. |
| **Client IT/security/data owners** | Access, security, data classification, architecture approval, production decision, and technical constraints. | Client responsibility unless separately contracted. |

Names and individual compensation/cost data are internal. Public templates should use role names, not internal asset names or monthly costs.

---

# 5. Commercial and pricing logic

## 5.1 Recommended fixed-scope portfolio

| Unit | Public service name | Duration | Recommended fixed fee | Baseline hours | Planning reserve | Planned capacity |
|---|---|---:|---:|---:|---:|---:|
| 01 | Executive Complexity X-Ray | ~14 days | **USD 28,500** | 115 h | ~11 h | **~126 h** |
| 02 | Forward Deployed Simplification | 8 weeks | **USD 79,000** | 310 h | ~31 h | **~341 h** |
| 03 | Enterprise Systems Governance & Autonomy | 12 weeks | **USD 120,000** | 470 h | ~47 h | **~517 h** |
| **Full sequence** | Three independently contracted units | Sequential | **USD 227,500** | 895 h | ~89 h | **~984 h** |

All prices are recommendations from the current internal cost model and require final business-owner approval before changing the public website. They are not yet represented as published/approved prices in the current repository.

The full-sequence value is the sum of the three unit prices. Do not publish an automatic bundle discount until utilization, acquisition costs, delivery capacity, and actual margins have been measured.

## 5.2 Fixed-scope contract model

The primary commercial model MUST be:

- **Fixed scope:** defined service boundary, caps, deliverables, assumptions, exclusions, and responsibilities.
- **Fixed fee:** one total price agreed before the work begins.
- **Milestone-based payments:** payment events linked to the start, approved intermediate deliverable, and final acceptance.
- **Change control:** scope additions require a separate fixed-fee change request or a new SOW.

Do not sell open-ended hourly consumption or a monthly FDE retainer as the default Unit 02 model. FDE and DevOps are internal capacity assets that are scheduled and costed by hours actually used; this does not change the client's fixed fee.

### Proposed payment milestones

| Unit | Kickoff | Intermediate milestone | Final delivery |
|---|---:|---:|---:|
| Unit 01 — USD 28,500 | 40% = USD 11,400 | 40% = USD 11,400 | 20% = USD 5,700 |
| Unit 02 — USD 79,000 | 30% = USD 23,700 | 40% = USD 31,600 | 30% = USD 23,700 |
| Unit 03 — USD 120,000 | 30% = USD 36,000 | 40% = USD 48,000 | 30% = USD 36,000 |

The contract must define the deliverable that triggers each intermediate milestone. Payment milestones are not a time-and-materials schedule.

## 5.3 Proposed cost model

### Monthly cost inputs

| Asset / pool | Monthly reference cost | Planning hourly rate | Cost behavior |
|---|---:|---:|---|
| Astudillo | USD 8,000 | USD 66.67 | Fixed monthly asset. |
| Artunduaga | USD 6,000 | USD 50.00 | Fixed monthly asset. |
| Architecture specialists | USD 6,000 | USD 50.00 | Monthly architecture pool. |
| FDE | USD 9,000 | USD 75.00 | Pivot resource; actual hours only, no monthly minimum. |
| Architecture Solutions / DevOps | USD 9,000 | USD 75.00 | Pivot resource; actual hours only, no monthly minimum. |
| QA / evaluation / application / partners / licenses | USD 6,000 per project-month | Not treated as an individual labor rate | Project cost bundle; itemization and partial-month treatment need confirmation. |

**Hourly rates use 120 productive hours per month as a planning assumption.** This is not yet a validated utilization metric. Fixed monthly assets continue to incur cost whether or not their full theoretical capacity is allocated to a project. Unallocated fixed capacity must be visible as idle-capacity/overhead cost; it must not disappear from the firm-level P&L.

### Role-hour allocation proposed for cost planning

The following is the provisional base delivery allocation. It excludes the DAA reserve, which is then added as a 12% reserve on direct specialist labor hours/costs. QA remains in the project-month pool.

| Asset | Unit 01 | Unit 02 | Unit 03 |
|---|---:|---:|---:|
| Astudillo | 35 h | 30 h | 35 h |
| Artunduaga | 20 h | 20 h | 30 h |
| Architecture specialists | 35 h | 60 h | 90 h |
| QA / evaluation / application pool | 25 h reference | 50 h reference | 75 h reference |
| FDE | 0 h | 75 h | 120 h |
| Architecture Solutions / DevOps | 0 h | 75 h | 120 h |
| **Baseline reference hours** | **115 h** | **310 h** | **470 h** |

The QA hours are indicative effort references only; the current financial model prices the QA/application/partner/license bundle by project-month, not by multiplying those hours by a separate hourly rate.

### DAA reserve and cost calculation

DAA is provisionally calculated at 12% of the direct specialist labor cost (Astudillo, Artunduaga, Architecture, FDE, DevOps). It is additional planned capacity, not a billable line item to the client.

| Cost component | Unit 01 | Unit 02 | Unit 03 |
|---|---:|---:|---:|
| Astudillo | $2,333 | $2,000 | $2,333 |
| Artunduaga | $1,000 | $1,000 | $1,500 |
| Architecture specialists | $1,750 | $3,000 | $4,500 |
| FDE | $0 | $5,625 | $9,000 |
| Architecture Solutions / DevOps | $0 | $5,625 | $9,000 |
| QA / evaluation / application / partners / licenses | $3,000 | $12,000 | $18,000 |
| DAA reserve (12% of direct specialist labor cost) | $610 | $2,070 | $3,160 |
| **Estimated direct delivery cost** | **$8,693** | **$31,320** | **$47,493** |

The project-month allocation assumes 0.5 project-month for Unit 01, two months for Unit 02, and three months for Unit 03. This is a provisional proration assumption, not a confirmed minimum charge rule.

### Contribution estimate at the 120-hour assumption

| Unit | Fixed fee | Estimated direct cost | Estimated contribution | Estimated contribution % |
|---|---:|---:|---:|---:|
| Unit 01 | $28,500 | $8,693 | $19,807 | 69.5% |
| Unit 02 | $79,000 | $31,320 | $47,680 | 60.4% |
| Unit 03 | $120,000 | $47,493 | $72,507 | 60.4% |

Contribution is price less the modeled direct delivery cost. It is not net profit or operating margin. It excludes sales/marketing, administration, tax, travel, insurance, payment fees, unallocated fixed capacity, and other corporate overhead.

### Sensitivity and unresolved cost rules

At 100 productive hours per month rather than 120, the indicative direct costs rise to approximately USD 9,832 / USD 35,184 / USD 53,392. At the recommended prices, indicative contribution falls to approximately 65.5% / 55.5% / 55.5%.

If the QA/application/partner/license pool charges a full USD 6,000 even for Unit 01 rather than a half-month proration, Unit 01 direct cost rises by approximately USD 3,000 and contribution falls to approximately 59.0%.

Before financial approval, resolve:

1. Whether the USD 6,000 QA/application/partner/license pool is prorated for partial project-months or has a full-month minimum.
2. Whether the architecture pool's USD 6,000 is a fixed monthly cost or a cost incurred only when that pool is engaged.
3. Whether 120 productive hours/month is achievable for each fixed and pivot resource in the actual operating model.
4. Whether the 12% DAA reserve is sufficient after actual delivery data is collected.
5. Whether any additional internal role, account management, partner management, or rework costs are missing.
6. Whether on-site mobilization time is absorbed by DAA or separately quoted.

Do not claim that the contribution table proves profitability until these conditions are resolved and idle fixed capacity is included in the monthly management view.

## 5.4 Geographic delivery rules

| Delivery condition | Colombia — principal cities | Other international locations |
|---|---|---|
| Standard engagement price | Same fixed fee. | Same fixed fee. |
| Interviews | On-site where included and scheduled. | Remote. |
| Contextual walkthroughs | On-site or hybrid as scoped. | Remote / digital evidence. |
| Planning | Minimum 7 calendar days for on-site mobilization. | Standard remote mobilization. |
| Travel / lodging / local transport | Separately budgeted and pre-approved. | Not applicable unless separately agreed. |
| Price discount | No automatic discount. | No remote discount. |

Remote delivery does not automatically reduce the fee: research, analysis, synthesis, architecture, coordination, and quality assurance remain. The SOW must state the agreed interview/observation mode and the exact on-site agenda. Travel and lodging costs are reimbursable only after client approval. Any travel time that blocks meaningful delivery capacity must be budgeted transparently rather than silently absorbed.

## 5.5 Change control rules

A change request is required when any of the following occurs:

- The client adds a value stream, business domain, or process beyond the contracted boundary.
- Interview, walkthrough, artifact, or stakeholder caps are exceeded.
- A second pilot or additional integrations are requested.
- The intervention requires custom software development, new platform infrastructure, migrations, or production hardening not included in the SOW.
- Access or data limitations require a materially different research method or additional effort beyond the agreed assumptions.
- The client changes acceptance criteria after the scope is locked.
- New jurisdictions, sites, or in-person activities add unplanned mobilization.

Every change request must state: requested change, business reason, impact on deliverables, price, duration, client dependencies, risks, and approval. Do not begin extra work until the change is accepted in writing.

---

# 6. Public versus internal documentation boundary

## 6.1 Two documentation planes

### Internal plane — OpenWiki and private project workspaces

**[INTERNAL]** Keep the following in local, untracked OpenWiki or another access-controlled private workspace:

- Business logic, operating model, and detailed delivery governance.
- Full diagnostic protocol, scoring logic, methodological choices, and internal rubrics.
- Iterations, drafts, rejected approaches, pricing experiments, and decision history.
- Asset names, monthly costs, utilization assumptions, hourly rates, role allocation, capacity plans, and contribution calculations.
- Partner rates, license costs, supplier terms, and subcontracting arrangements.
- Interview notes, raw transcripts, personal data, client records, evidence extracts, and non-public maps.
- Project-specific scopes, risk registers, acceptance records, and client-specific deliverables.
- Internal postmortems, delivery observations, and lessons that have not been approved for public distribution.

OpenWiki is the canonical knowledge base for creating and evolving internal business documentation. It is not a substitute for secure project storage: client-confidential evidence and personal data must remain in the appropriate restricted client workspace. OpenWiki may index or reference those records, but must not replicate sensitive content into an unrestricted general knowledge area.

### Public plane — GitHub repository and website

**[PUBLIC]** Publish only approved and sanitized materials:

- Public service catalogue and approved prices, if pricing is intended to be public.
- Public proposal and statement-of-work templates with placeholders.
- Blank client-facing templates for charters, evidence summaries, executive readouts, pilot evaluations, and governance handoff.
- Public methodology descriptions that explain the approach without exposing internal costing, private client information, or unapproved proprietary scoring.
- Public examples only when they use synthetic or explicitly authorized data.

Do not publish internal cost rates, asset names, partner prices, capacity allocations, private research notes, client evidence, raw transcripts, internal scoring experiments, or unapproved methodology iterations.

## 6.2 Source-of-truth hierarchy

| Information type | Canonical source | Not the source of truth |
|---|---|---|
| Internal business model and delivery logic | Approved OpenWiki business documents | Website copy, sales decks, old drafts. |
| Internal pricing economics and cost model | OpenWiki cost model / restricted financial workbook | `src/content/site.ts`, public templates. |
| Public service names, descriptions, prices, and bilingual marketing copy | `src/content/site.ts` for runtime website content, derived from approved OpenWiki service catalogue | Old legacy content files or unapproved sales drafts. |
| Public commercial template wording | Approved public templates in the repository | Local working versions not marked approved. |
| Project-specific contract and scope | Signed client SOW / change orders | Generic service catalogue. |
| Client evidence and confidential findings | Restricted project workspace | Public repository and general OpenWiki. |
| Runtime implementation facts | Source code and tests, as existing `AGENTS.md` states | Business specification. |

Clarification: `src/content/site.ts` is the runtime single source of truth for the website's visible copy and pricing display. It is not the canonical source for internal delivery scope, cost calculations, role allocation, or project acceptance rules.

## 6.3 Document publication lifecycle

All new or changed documentation must follow this lifecycle:

1. **Register:** create a document record in the OpenWiki documentation register with ID, title, purpose, owner, status, source, and sensitivity.
2. **Draft locally:** write and iterate in OpenWiki or the restricted local workspace. Preserve working decisions and rationale.
3. **Review:** obtain methodological, delivery, financial, or commercial review as applicable.
4. **Approve canonical internal version:** mark the OpenWiki document approved and record the approval date and decision owner.
5. **Prepare public derivative:** copy only the sections required for the public use case; replace private names and internal costs; remove client data and internal annotations.
6. **Public review:** verify claims, scope, pricing, bilingual consistency, and IP/confidentiality boundaries.
7. **Publish:** merge the approved public template or update the website.
8. **Reconcile:** record the public path/version and ensure it matches the approved internal business logic.
9. **Retire:** mark superseded documents and point to their replacement; do not silently leave conflicting versions active.

The public derivative must link back to its internal source document ID in the private OpenWiki register, not necessarily through a publicly visible link.

## 6.4 OpenWiki document metadata

Each internal document should carry this minimum header:

```yaml
---
doc_id: TAS-BIZ-<DOMAIN>-<NNN>
title: <Document title>
status: draft | in-review | approved | superseded
owner: <role>
reviewers: [<role>, <role>]
classification: internal | restricted | public-candidate
version: 0.1.0
created: YYYY-MM-DD
updated: YYYY-MM-DD
source_of_truth: openwiki
public_derivative: <repo path or none>
related_docs: []
---
```

Do not use `public-candidate` as permission to publish. Publication requires explicit approval and sanitization.

---

# 7. Documentation inventory and update specification

The repository currently documents an OpenWiki index in `AGENTS.md`. The following local paths are named there: `openwiki/architecture.md`, `openwiki/frontend-design-system.md`, `openwiki/content-and-i18n.md`, `openwiki/methodology-cemstwo.md`, `openwiki/strategic-audit.md`, `openwiki/market-evidence-2026.md`, `openwiki/execution-horizon-aligned.md`, and `openwiki/testing-and-qa.md`. Their full local contents were not available for this review; update them only after reading the actual local files and checking for overlap.

The public repository documents confirmed in the current repository view include `AGENTS.md`, `ARCHITECTURE.md`, `README.md`, `src/content/site.ts`, `Framework-Maduracion-5C-IT-Estrategia.md`, `MTI-V4.md`, and the `docs/` area. `ARCHITECTURE.md` references `docs/skills-taxonomy.md` and `docs/adr/001-tech-stack-decision.md`. The full `docs/` directory inventory must be checked before creating new paths; do not assume that a proposed path is currently empty or absent.

## 7.1 Internal OpenWiki documents — create or update

| Document | Action | Purpose and required sections | Publication |
|---|---|---|---|
| `openwiki/business-model-and-offer.md` | **Create** | Core offer, buyer problem, value proposition, boundaries, ideal client conditions, competitive differentiation, and what TaaS does/does not sell. | Internal only. |
| `openwiki/delivery-governance.md` | **Create** | Lifecycle, stage gates, DAA reserve, roles, responsibilities, evidence rules, acceptance, handoff, escalation, and lessons learned. | Internal only. |
| `openwiki/delivery-units.md` | **Create** | Canonical specification for Units 01–03: purpose, buyer decision, duration, scope caps, activities, deliverables, acceptance, prerequisites, exclusions. | Internal source; public derivatives allowed. |
| `openwiki/delivery-cost-model.md` | **Create** | Cost pools, monthly cost assumptions, hourly conversion, 120-hour assumption, utilization, reserve, QA project-month rule, scenario analysis, contribution calculations, and revision history. | Restricted internal. |
| `openwiki/capacity-allocation.md` | **Create** | Planned and actual hours by asset/role, project allocations, pivot resource usage, DAA activity codes, availability, capacity utilization, and idle fixed capacity. | Restricted internal. |
| `openwiki/fieldwork-and-evidence-protocol.md` | **Create** | Interview, observation, artifact tracing, triangulation, confidence levels, source provenance, evidence ledger, privacy, and validation protocol. | Internal; publish sanitized blank tools only. |
| `openwiki/commercial-contracting.md` | **Create** | Fixed-scope/fixed-fee rules, milestone payments, SOW structure, assumptions, client inputs, acceptance, change control, travel, pause/restart conditions, and exclusions. | Internal source; sanitized templates public. |
| `openwiki/isqdm-diagnostic-module.md` | **Create** | How the attached ISQDM playbook is used as a software-delivery diagnostic module; preserve SQM/SDM distinction, five diagnostic moves, 11 levers, evidence logic, and applicability limits. | Internal source; approved blank template may be public. |
| `openwiki/execution-horizon-aligned.md` | **Update** | Replace or reconcile the previous productization horizon with the approved three-unit portfolio, 14-day / 8-week / 12-week sequence, and fixed-scope logic. | Internal only. |
| `openwiki/methodology-cemstwo.md` | **Update** | Clarify CEMSTWO as the general organizational lens; add fieldwork/evidence linkage and its relation to optional ISQDM/5C modules. | Internal source; public methodology summary may be derived. |
| `openwiki/content-and-i18n.md` | **Update** | Declare the internal-to-public publishing boundary and `src/content/site.ts` runtime content rule. | Internal only. |
| `openwiki/strategic-audit.md` | **Review / update if needed** | Reconcile market evidence and defensibility claims with the new positioning; remove unsupported claims or mark for verification. | Internal only. |
| `openwiki/documentation-register.md` | **Create** | Index all internal documents, public derivatives, owners, status, decisions, and change history. | Internal only. |

### Internal document separation rules

- `business-model-and-offer.md` explains **why and to whom** the service exists.
- `delivery-governance.md` explains **how the firm governs delivery** across projects.
- `delivery-units.md` defines **what each client buys**.
- `delivery-cost-model.md` defines **what each unit costs and how price viability is evaluated**.
- `capacity-allocation.md` defines **who is allocated, for how long, and how actual use is recorded**.
- `fieldwork-and-evidence-protocol.md` defines **how claims and findings are established**.
- `commercial-contracting.md` defines **how scope, price, milestones, acceptance, and changes are contracted**.
- `isqdm-diagnostic-module.md` defines **the software quality/delivery diagnostic option**, not the entire TaaS methodology.

Do not merge these into one large `execution-horizon` document. Keep the documents independently maintainable and link them from the OpenWiki index.

## 7.2 Public repository documents — update or create

| Public location | Action | Required business content | Sensitive content prohibited |
|---|---|---|---|
| `src/content/site.ts` | **Update** | Approved bilingual service names, purpose, duration, public price, buyer, scope summary, deliverables, fixed-fee language, and CTA. | Cost rates, asset names, capacity plan, internal margins, partner costs. |
| `README.md` | **Update** | Correct project/service description, canonical offer narrative, methodology overview, and link to public commercial templates. | Internal governance and private economics. |
| `ARCHITECTURE.md` | **Update business sections only** | Reconcile mission, service portfolio summary, unit names, and current public price range; state that website content is in `site.ts` and operational logic is in private OpenWiki. | Detailed internal cost model and capacity allocation. |
| `AGENTS.md` | **Update OpenWiki index and business-doc guardrails** | Add new OpenWiki business documents; make internal/public boundaries and source-of-truth hierarchy explicit. Preserve existing code governance and testing rules. | Internal OpenWiki contents, sensitive rates, project/customer data. |
| `docs/commercial/README.md` | **Create after checking `docs/`** | Explain public template pack, intended audience, reuse rules, version, and relationship to service catalogue. | Internal authoring notes and private document links. |
| `docs/commercial/service-catalogue.md` | **Create** | Public summary of three units, scope, durations, prices, outcomes, and prerequisites. | Internal cost/hour or contribution details. |
| `docs/commercial/proposal-template.md` | **Create** | Client-ready proposal skeleton with business context, selected unit, value, scope, deliverables, milestones, price, assumptions, exclusions. | Internal cost build-up and role compensation. |
| `docs/commercial/statement-of-work-template.md` | **Create** | Contract-ready scope, boundaries, deliverable acceptance, responsibilities, schedule, fees, payment milestones, change control, confidentiality. | Internal delivery allocation and partner commercial terms. |
| `docs/commercial/discovery-charter-template.md` | **Create** | Client-facing charter for Unit 01: objectives, value stream, scope, interview groups, data requests, schedule, sponsor, and access requirements. | Internal interview tactics and private scoring deliberations. |
| `docs/commercial/executive-diagnostic-template.md` | **Create** | Sanitized report structure: scope, methodology, findings, evidence confidence, risks, decisions, roadmap. | Client evidence, real names, private case data. |
| `docs/commercial/proof-of-value-template.md` | **Create** | Baseline, hypothesis, pilot boundary, scenarios, test results, operational metrics, limitations, scale/stop decision. | Internal QA rates, partner rates, credentials, real client data. |
| `docs/commercial/governance-handoff-template.md` | **Create** | Publicly reusable handoff structure for owners, cadence, scorecard, escalation, knowledge updates, autonomy. | Internal governance deliberations and staff cost data. |
| `docs/commercial/change-request-template.md` | **Create** | Client-facing scope-change request with rationale, impact, revised fee, duration, assumptions, approvals. | Internal pricing formulas and contribution targets. |

Only create a public file after the equivalent internal content has been approved and sanitized. Public templates should contain blank fields or synthetic examples only.

## 7.3 Existing methodology documents — preserve boundaries

| Existing document | Treatment |
|---|---|
| `Framework-Maduracion-5C-IT-Estrategia.md` | Keep its documented purpose and limitation: diagnostic and roadmap instrument; not certification; execution is outside its scope. Reference it as an optional diagnostic lens only. |
| `MTI-V4.md` | Keep as a separate specialist epistemic method. Do not make it a mandatory step in all units. |
| Attached `ISQDM_Playbook_Gerencial_Diagnostico_Software(1).pptx` | Use as the source for the software quality/delivery diagnostic module. Create an internal markdown companion in OpenWiki; do not silently overwrite or generalize the source playbook. |
| `docs/skills-taxonomy.md` | No business-logic change required unless its agent/role taxonomy conflicts with the new internal delivery roles. |
| `docs/adr/001-tech-stack-decision.md` | No change required for this business specification. Technical architecture decisions remain separate. |

---

# 8. Public commercial template rules

## 8.1 Public template pack content

Public commercial templates should expose the buying experience, not the internal operating machinery.

A public client should be able to understand:

- The business problem each unit addresses.
- What is included and what is excluded.
- Which client inputs and access are required.
- What deliverables will be supplied.
- How acceptance is determined.
- How fees and payment milestones work.
- How changes and additional work are handled.

A public client should not receive:

- Internal labor rates, monthly asset costs, role-level hour allocations, reserve calculations, utilization assumptions, or contribution margins.
- Internal partner rates, license procurement strategy, subcontractor identities, or supplier terms.
- Draft hypotheses, rejected pricing tests, or private negotiation limits.
- Raw diagnostic scoring notes or proprietary internal deliberations not approved for release.

## 8.2 Public service catalogue fields

Every public service listing must have the same fields in Spanish and English:

1. Service name and phase number.
2. Buyer problem and decision enabled.
3. Duration and fixed fee.
4. Scope boundary and standard inclusions.
5. Deliverables.
6. Prerequisites / client participation.
7. Exclusions and out-of-scope triggers.
8. Payment milestones or a link to the proposal terms.
9. CTA to request a scoped proposal.

A public page may show reference effort only if its definition is clear. If reference effort is shown, it should include DAA/team alignment and other planned delivery effort. The current public values of ~115 / ~310 / ~470 hours are baseline estimates and do not include the proposed 12% reserve as previously modeled. The public display must either be updated to approximately **126 / 341 / 517 planned team hours** or omit the hour benchmark until the internal convention is approved. Never display the old hours as total effort while internally budgeting an additional reserve.

## 8.3 Public claims and standards

- Do not describe TaaS deliverables as “ISO 30401 certified” or as formal ISO audits.
- Do not suggest an ISO standard endorses the proprietary CEMSTWO method.
- If ISO 30401 is referenced, explain only the relevant knowledge-management alignment and obtain review of the exact claim.
- Do not promise to “protect EBITDA,” “recover margin,” or “guarantee returns” as a guaranteed result. Prefer “identify margin exposure,” “surface operational value leakage,” or “support better investment decisions,” unless a client-specific measurement supports stronger language.
- Every external statistic must have a source, date, population, and claim wording recorded in the internal market-evidence file before being used publicly.

---

# 9. Operating controls and performance measures

## 9.1 Internal delivery metrics

Track by project and unit:

- Planned versus actual hours by role/asset.
- DAA hours planned versus used.
- FDE and DevOps hours actually used; no minimum monthly dedication.
- Fixed-asset utilization and unallocated capacity.
- Rework hours and cause.
- Milestone timeliness and acceptance cycle.
- Change requests and scope leakage.
- Actual direct cost versus estimate.
- Contribution before corporate overhead.
- Client availability delays and blocked days.

These metrics are internal and must not appear in public commercial templates.

## 9.2 Client outcome measures

Measures must be chosen per value stream and may include:

- Cycle time / decision latency.
- Handoff count and waiting time.
- Rework or exception rate.
- Cost per transaction / service event where data is reliable.
- Quality, accuracy, or defect escape rate.
- Service reliability, availability, or recovery time where relevant.
- Adoption and completion of the redesigned workflow.
- Human intervention, escalation, and override rates in AI-enabled workflows.
- Business outcome agreed with the client sponsor.

Baseline, measurement period, segment, data owner, and calculation must be documented before comparison. Do not use activity volume, number of agents, prompt volume, or test pass rate as a proxy for business value.

## 9.3 Review rhythm

- Internal delivery alignment: at kickoff and at agreed weekly cadence; additional points are included in DAA.
- Sponsor alignment: at agreed milestones and whenever a material risk or decision block emerges.
- Quality/architecture review: before any client-facing major output and before pilot acceptance.
- Project financial review: at kickoff, midpoint, and close.
- Method retrospective: after each unit; update OpenWiki only after conclusions are reviewed.

---

# 10. Business risks and safeguards

| Risk | Consequence | Safeguard |
|---|---|---|
| Scope too broad for the hours and duration. | Shallow fieldwork, weak evidence, missed delivery dates. | Bound the value stream and caps before contract signature. |
| Interviews dominate evidence. | Diagnostic reproduces stakeholder narratives rather than operating reality. | Triangulate interviews with work samples, artifacts, and telemetry. |
| CEMSTWO/ISQDM/5C/MTI are merged indiscriminately. | Methodological confusion and false precision. | Define each as a separate lens/module with applicability rules. |
| Fixed assets underutilized. | Actual contribution lower than project-level model. | Track utilization and idle capacity monthly. |
| 12% DAA reserve is too low or too high. | Quality failure or unnecessary cost. | Track DAA as a separate activity code and recalibrate after initial projects. |
| QA pool is charged as a full month when model assumes proration. | Direct cost understated. | Confirm partial-month billing rule with the QA/partner pool. |
| FDE/DevOps capacity is shared but not reserved. | Schedule conflict and delivery delay. | Capacity allocation and resource confirmation at G2. |
| Client delays access or decisions. | Schedule drift under fixed fee. | Define client dependencies, pause rules, and schedule relief in SOW. |
| Pilot is mistaken for production readiness. | Operational, security, or compliance exposure. | Separate pilot acceptance from production authorization. |
| Claims overstate financial outcome or standards alignment. | Reputational and contractual risk. | Evidence review and public-claim approval. |
| Internal cost/method data leaks to public repository. | Commercial or confidentiality exposure. | OpenWiki-first, public sanitization, classification, and reviewer approval. |

---

# 11. Gaps to close before the offer is treated as final

## 11.1 Commercial decisions

| Gap | Current state | Required decision |
|---|---|---|
| Unit 01 duration basis | ~14 days; basis not explicit. | Confirm calendar days or working days and define start/stop conditions. |
| Public prices | Current repository displays $28,500 / $68,000 / $98,000. | Approve $28,500 / $79,000 / $120,000 before publishing. |
| Unit names and phase labels | Current Phase 2 / Phase 2 inconsistency. | Approve Unit 01 / Unit 02 / Unit 03 names and Phase 1 / 2 / 3 sequence. |
| Scope caps | Proposed in this specification. | Validate against actual team capacity and market buyer expectations. |
| Unit independence | Land & Expand is described publicly. | Define readiness rules for buyers entering at Unit 02 or Unit 03. |
| Payment terms | Proposed milestone splits. | Approve legal/finance terms and invoice triggers. |
| Travel charging | On-site in main Colombian cities; remote elsewhere; 7-day planning. | Approve reimbursable categories and treatment of travel time. |

## 11.2 Cost and capacity decisions

| Gap | Current model | Required validation |
|---|---|---|
| Fixed monthly assets | Astudillo $8K; Artunduaga $6K. | Confirm monthly cost basis and actual productive capacity. |
| Architecture pool | $6K/month. | Confirm whether fixed pool cost or only activated cost. |
| Pivot assets | FDE $9K/month; Architecture Solutions/DevOps $9K/month. | Confirm hourly cost conversion and that no minimum is charged to projects. |
| Productive hours | 120 hours/month assumed. | Replace with actual capacity by asset and role. |
| QA/application pool | $6K per project-month assumed. | Confirm exact coverage, vendor costs, license treatment, and partial-month proration. |
| DAA reserve | 12% provisional. | Measure actual team-building, lobby, preplanning, and assurance hours. |
| Contribution margin | Project-level estimate excludes company overhead. | Add idle capacity, sales/admin, travel, taxes, payment, and other costs to firm-level profitability model. |
| Public reference effort | Existing 115/310/470 hours do not include added reserve in current model. | Display total planned effort (~126/341/517) or remove hours from public copy. |

## 11.3 Method and evidence decisions

- Confirm which domains use CEMSTWO alone and when ISQDM, 5C, or MTI are appropriate.
- Approve interview and observation protocol, consent, privacy, data retention, and client confidentiality requirements.
- Define whether the two walkthroughs, ten interviews, and twenty-artifact cap are commercially adequate.
- Define a standardized finding taxonomy: reported, observed, corroborated, inferred, and unresolved.
- Confirm whether an independent quality reviewer is assigned to all units or only the second and third units.
- Define minimum evidence required to call a pilot a Proof of Value rather than a technical demonstration.

## 11.4 Documentation decisions

- Inspect the actual local OpenWiki files before merging updates; only the OpenWiki index is visible in the public `AGENTS.md`.
- Inventory current `docs/` before adding `docs/commercial/` to avoid duplicate or conflicting templates.
- Determine which ISQDM artifacts are proprietary internal methods and which blank templates may be public.
- Approve an owner and reviewer for each internal and public document.
- Establish the documentation register and review cadence.

---

# 12. Definition of Ready and Definition of Done

## 12.1 Unit-level Definition of Ready

A unit may start only when:

- The SOW is signed and fee/milestones are agreed.
- Scope, caps, deliverables, exclusions, and acceptance criteria are explicit.
- Sponsor and client process owner are named.
- Required stakeholders and availability are confirmed.
- Data/evidence access and security constraints are understood.
- TaaS assets and pivot capacity are scheduled.
- DAA activities and quality checkpoints are planned.
- Travel and on-site mobilization, if any, are approved.
- Baseline and outcome measures are defined or explicitly marked unavailable.

## 12.2 Unit-level Definition of Done

A unit is complete only when:

- All contracted deliverables are delivered in the agreed format.
- Evidence, assumptions, limitations, and unresolved findings are documented.
- Acceptance criteria are checked and client review has been completed.
- In-scope corrections have been resolved.
- Handoff and ownership are explicit.
- Actual hours, resource usage, cost, DAA, changes, and rework are recorded internally.
- Client-confidential materials are stored and retained according to the agreed rules.
- OpenWiki is updated with sanitized delivery lessons, not raw client-confidential data.
- The next-unit recommendation is presented without presuming purchase.

---

# 13. Documentation creation and update plan

This is the required order for closing the documentation gaps. It is deliberately ordered from business logic to public templates.

## Workstream A — Establish internal business source of truth

1. Create `openwiki/documentation-register.md`.
2. Create `openwiki/business-model-and-offer.md` from Sections 1 and 2.
3. Create `openwiki/delivery-governance.md` from Sections 4, 9, 10, and 12.
4. Create `openwiki/delivery-units.md` from Section 3.
5. Create `openwiki/fieldwork-and-evidence-protocol.md` from Sections 2.2–2.4 and relevant ISQDM evidence rules.
6. Create `openwiki/isqdm-diagnostic-module.md` based on the attached ISQDM Playbook, preserving its software-specific scope.
7. Create `openwiki/commercial-contracting.md` from Sections 5.2, 5.4, and 5.5.

## Workstream B — Validate delivery economics and capacity

8. Create `openwiki/delivery-cost-model.md` from Section 5.3 and add sensitivity calculations.
9. Create `openwiki/capacity-allocation.md` to record planned/actual hours by asset and DAA activity.
10. Validate the QA project-month rule, productive capacity, reserve, and fixed-asset utilization.
11. Approve final prices only after the cost and capacity assumptions have been confirmed.

## Workstream C — Reconcile existing internal methodology

12. Update `openwiki/execution-horizon-aligned.md` to point to the new portfolio and unit documents instead of duplicating all delivery details.
13. Update `openwiki/methodology-cemstwo.md` to clarify its role and relationship to fieldwork and specialist modules.
14. Review `openwiki/strategic-audit.md` for defensible market claims and positioning.
15. Update `AGENTS.md`'s OpenWiki index to list the new canonical business documents.

## Workstream D — Publish sanitized commercial templates

16. Inventory existing `docs/` content.
17. Create or update `docs/commercial/README.md`.
18. Create `service-catalogue.md`, `proposal-template.md`, and `statement-of-work-template.md`.
19. Create the public discovery, diagnostic, proof-of-value, governance-handoff, and change-request templates.
20. Ensure all public templates use placeholders or synthetic examples only.

## Workstream E — Align the public website

21. Update `src/content/site.ts` in both Spanish and English from the approved service catalogue.
22. Replace the current Unit 02 monthly FDE retainer language with the hybrid fixed-scope Workflow Redesign / Proof of Value logic.
23. Rename the current Unit 03 package as Phase 3 / Enterprise Systems Governance & Autonomy.
24. Update prices only after financial approval: $28,500 / $79,000 / $120,000.
25. Align durations, scope, buyer, deliverables, assumptions, geography, and exclusions across both locales.
26. Remove or qualify ISO/EBITDA/guarantee claims that exceed the evidence or certification scope.
27. Update `README.md` and the business overview in `ARCHITECTURE.md` so they do not contradict the service catalogue.
28. Preserve technical governance and testing sections of `AGENTS.md` and `ARCHITECTURE.md`; this specification does not authorize unrelated frontend or infrastructure changes.

---

# 14. Required OpenWiki documentation register (initial entries)

| Doc ID | Canonical path | Status | Owner role | Public derivative |
|---|---|---|---|---|
| TAS-BIZ-OFFER-001 | `openwiki/business-model-and-offer.md` | To create | Principal advisor + business architecture | Service catalogue |
| TAS-BIZ-GOV-001 | `openwiki/delivery-governance.md` | To create | Delivery lead | None |
| TAS-BIZ-UNIT-001 | `openwiki/delivery-units.md` | To create | Delivery lead + business architecture | Service catalogue, proposal, SOW |
| TAS-BIZ-COST-001 | `openwiki/delivery-cost-model.md` | To create | Finance / business owner | None |
| TAS-BIZ-CAP-001 | `openwiki/capacity-allocation.md` | To create | Delivery operations | None |
| TAS-BIZ-EVD-001 | `openwiki/fieldwork-and-evidence-protocol.md` | To create | Method lead / research operations | Discovery charter, diagnostic template |
| TAS-BIZ-COM-001 | `openwiki/commercial-contracting.md` | To create | Commercial owner | Proposal, SOW, change request |
| TAS-BIZ-ISQ-001 | `openwiki/isqdm-diagnostic-module.md` | To create | Quality/delivery method owner | Optional sanitized diagnostic template |
| TAS-BIZ-DOC-001 | `openwiki/documentation-register.md` | To create | Documentation steward | None |
| TAS-BIZ-HZN-001 | `openwiki/execution-horizon-aligned.md` | Update | Productization owner | None |
| TAS-BIZ-CEM-001 | `openwiki/methodology-cemstwo.md` | Update | Method owner | Public methodology summary |

The documentation steward must record actual file creation, reviews, approvals, public derivatives, and superseded versions. Do not mark an item complete merely because its name appears in this register.

---

# 15. Approval checklist

Before this specification becomes `approved`, obtain explicit decisions on the following:

- [ ] Approve the three service names, phase sequence, and core positioning.
- [ ] Approve the recommended prices: USD 28,500 / USD 79,000 / USD 120,000.
- [ ] Confirm Unit 01's 14-day basis (calendar or working days).
- [ ] Approve scope caps for interviews, walkthroughs, artifacts, workflows, pilot, integrations, and governance domains.
- [ ] Confirm the 120 productive-hours/month assumption or replace it with measured capacity.
- [ ] Confirm how the USD 6,000 QA/application/partner/license project-month is prorated.
- [ ] Confirm whether the USD 6,000 architecture pool is fixed or activation-based.
- [ ] Approve the 12% DAA reserve as an initial planning factor and its measurement method.
- [ ] Confirm the actual payment, acceptance, pause, and change-control terms with legal/finance.
- [ ] Approve on-site travel reimbursement and blocked-capacity rules.
- [ ] Approve which methodology instruments and blank templates may be published.
- [ ] Approve the public claims and standards language in both locales.
- [ ] Approve the internal/public documentation boundary and OpenWiki document owners.

**Until these items are approved, this specification remains `proposed`; the prices and scope caps must not be represented as an already-approved contractual commitment.**

---

# 16. Source basis and traceability

## Repository sources inspected

- [`AGENTS.md`](https://github.com/willkwolf/Thinking-as-a-Service/blob/main/AGENTS.md) — OpenWiki index, repository governance, source-of-truth rules, and current public-content controls.
- [`ARCHITECTURE.md`](https://github.com/willkwolf/Thinking-as-a-Service/blob/main/ARCHITECTURE.md) — current business mission, public pricing narrative, and technical/business documentation boundaries.
- [`src/content/site.ts`](https://github.com/willkwolf/Thinking-as-a-Service/blob/main/src/content/site.ts) — active bilingual website content and current public packages.
- [`README.md`](https://github.com/willkwolf/Thinking-as-a-Service/blob/main/README.md) — current short public description.
- [`Framework-Maduracion-5C-IT-Estrategia.md`](https://github.com/willkwolf/Thinking-as-a-Service/blob/main/Framework-Maduracion-5C-IT-Estrategia.md) — 5C diagnostic scope and limitations.
- [`MTI-V4.md`](https://github.com/willkwolf/Thinking-as-a-Service/blob/main/MTI-V4.md) — separate epistemic audit methodology.

## Attached source

- `ISQDM_Playbook_Gerencial_Diagnostico_Software(1).pptx`, *Integrated Software Quality & Delivery Management Playbook*, 23 slides. Relevant sections: diagnostic entry and outputs (slides 2–3); SQM/SDM distinction (slides 3–7); 11 diagnostic levers (slides 8–11); evidence and confidence (slides 12–13); agent/human review and data contract (slides 14–16); scorecard and prioritization (slides 17–18); measures (slide 19); manager activation and handoff (slides 21–23).

## Inspection limitations

- The public `AGENTS.md` lists local OpenWiki files and states that `openwiki/` is untracked. Their full local contents were not available for this inspection. Read the actual local versions before updating or replacing them.
- The public `docs/` directory could not be fully enumerated in the available repository view. Inspect its current contents before creating `docs/commercial/` or duplicate documents.
- Cost rates and delivery allocations in this specification are based on the operating figures supplied in the conversation, not on public repository data.
- The service caps, 12% reserve, payment splits, and recommended prices are proposed business rules. They require the approvals listed in Section 15.

---

# 17. Governing principle

**One business logic, two publication planes, one traceable delivery chain.**

OpenWiki governs the internal method, economics, operating rules, decisions, and document history. The public repository contains only approved commercial templates and website copy. Every client engagement follows the same governed sequence: qualify, frame, mobilize, investigate/design/execute, assure, accept, and hand off. Each fixed-scope unit is independently priced and accepted, while internal capacity, team-building, and quality assurance are planned and measured so that the promise made by sales is deliverable by the operating team.
