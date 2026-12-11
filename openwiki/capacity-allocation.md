---
doc_id: TAS-BIZ-CAP-001
title: Capacity Allocation
status: approved
owner: Delivery Operations
reviewers: [Delivery Lead, Principal Advisor, Finance]
classification: restricted
version: 1.0.0
created: 2026-12-10
updated: 2026-12-10
source_of_truth: openwiki
public_derivative: none
related_docs: [TAS-BIZ-COST-001, TAS-BIZ-UNIT-001, TAS-BIZ-GOV-001]
---

# Capacity Allocation — Thinking as a Service

> **RESTRICTED — Internal capacity planning and tracking.** Records planned/actual hours by asset/role, project allocations, pivot resource usage, DAA activity codes, availability, utilization, idle fixed capacity. **No public derivative.**

---

## 1. Asset Catalog and Monthly Capacity

| Asset / Role | Monthly Cost | Planning Hours | Capacity Type | Notes |
|---|---:|---:|---|---|
| Andrés López Astudillo | $8,000 | 120 h | Fixed monthly | Principal direction, executive consulting, methodology, architecture judgment |
| Artunduaga | $6,000 | 120 h | Fixed monthly | Business/system analysis, research ops, artifact creation, delivery integration |
| Architecture Specialists (pool) | $6,000 | 120 h (pool) | Fixed monthly pool | Workflow/system architecture, design review; allocate by actual planned hours |
| FDE Specialist | $9,000 | 120 h | Pivot (actual hours only) | Configure/validate bounded solutions; no monthly minimum |
| Architecture Solutions / DevOps | $9,000 | 120 h | Pivot (actual hours only) | Technical architecture, config, integration, DevOps; no monthly minimum |
| QA / Evaluation / App / Partners / Licenses | $6,000/pm | N/A (project-month) | Project cost bundle | Itemization and partial-month rule TBD |

> **120 productive hours/month** is a planning assumption, not validated utilization. Actual capacity per asset must be tracked and model recalibrated.

---

## 2. Planned Allocation by Unit (Baseline + DAA)

### Unit 01 — Executive Complexity X-Ray (~14 days / ~0.5 project-month)

| Asset | Baseline Hours | DAA Reserve (12%) | Total Planned Hours | Allocation % of Monthly Capacity |
|---|---:|---:|---:|---:|
| Astudillo | 35 | 4.2 | 39.2 | 32.7% |
| Artunduaga | 20 | 2.4 | 22.4 | 18.7% |
| Architecture Specialists | 35 | 4.2 | 39.2 | 32.7% |
| FDE | 0 | 0 | 0 | 0% |
| Architecture Solutions / DevOps | 0 | 0 | 0 | 0% |
| **Total Direct Specialist** | **90** | **10.8** | **100.8** | — |
| QA / Eval / App Pool | 25 (ref) | — | 25 (ref) | 0.5 project-month |

### Unit 02 — Forward Deployed Simplification (8 weeks / 2 project-months)

| Asset | Baseline Hours | DAA Reserve (12%) | Total Planned Hours | Allocation % of Monthly Capacity (per month) |
|---|---:|---:|---:|---:|
| Astudillo | 30 | 3.6 | 33.6 | 14.0% |
| Artunduaga | 20 | 2.4 | 22.4 | 9.3% |
| Architecture Specialists | 60 | 7.2 | 67.2 | 28.0% |
| FDE | 75 | 9.0 | 84.0 | 35.0% |
| Architecture Solutions / DevOps | 75 | 9.0 | 84.0 | 35.0% |
| **Total Direct Specialist** | **260** | **31.2** | **291.2** | — |
| QA / Eval / App Pool | 50 (ref) | — | 50 (ref) | 2 project-months |

### Unit 03 — Enterprise Systems Governance & Autonomy (12 weeks / 3 project-months)

| Asset | Baseline Hours | DAA Reserve (12%) | Total Planned Hours | Allocation % of Monthly Capacity (per month) |
|---|---:|---:|---:|---:|
| Astudillo | 35 | 4.2 | 39.2 | 10.9% |
| Artunduaga | 30 | 3.6 | 33.6 | 9.3% |
| Architecture Specialists | 90 | 10.8 | 100.8 | 28.0% |
| FDE | 120 | 14.4 | 134.4 | 37.3% |
| Architecture Solutions / DevOps | 120 | 14.4 | 134.4 | 37.3% |
| **Total Direct Specialist** | **395** | **47.4** | **442.4** | — |
| QA / Eval / App Pool | 75 (ref) | — | 75 (ref) | 3 project-months |

---

## 3. DAA Activity Codes

| Code | Activity | Description | Unit Applicability |
|---|---|---|---|
| DAA-01 | Team Formation | Role alignment, onboarding, initial coordination | All units |
| DAA-02 | Internal Kick-off | Project kick-off, recurring coordination points | All units |
| DAA-03 | Stakeholder Engagement | Executive alignment, sponsor management | All units |
| DAA-04 | Interview/Fieldwork Planning | Scheduling, logistics, preparation | U01, U02 |
| DAA-05 | Preplanning | Dependency resolution, resource coordination | All units |
| DAA-06 | Cross-Review | Artifact peer review, decision validation | All units |
| DAA-07 | Quality Gates | G3/G4 readiness, architecture review | All units |
| DAA-08 | Handoff Preparation | Documentation, ownership transfer, lessons capture | All units |
| DAA-09 | Travel/Mobilization | On-site planning, transit (if not separately quoted) | U01 (Colombia), U02/U03 (if on-site) |

> **Tracking:** DAA hours logged per activity code per project. Aggregate analyzed monthly for reserve recalibration.

---

## 4. Pivot Resource Management

### FDE Specialist
- **Capacity:** 120 h/month theoretical; allocated only when project needs it.
- **No monthly minimum:** Cost incurred only for hours actually used.
- **Scheduling:** Confirmed at G2 (Mobilization Readiness). Capacity reservation required for U02/U03.
- **Conflict resolution:** If multiple projects request FDE simultaneously, priority by G1 scope lock date.

### Architecture Solutions / DevOps
- **Capacity:** 120 h/month theoretical; allocated only when project needs it.
- **No monthly minimum:** Cost incurred only for hours actually used.
- **Scheduling:** Confirmed at G2. Required for U02 (pilot config) and U03 (governance tech).
- **Conflict resolution:** Same as FDE.

---

## 5. Fixed Asset Utilization Tracking

| Asset | Month | Planned Hours (All Projects) | Actual Hours | Utilization % | Idle Hours | Idle Cost |
|---|---|---:|---:|---:|---:|---:|
| Astudillo | 2026-12 | | | | | |
| Artunduaga | 2026-12 | | | | | |
| Architecture Pool | 2026-12 | | | | | |

> **Rule:** Unallocated fixed capacity must be visible as idle-capacity/overhead cost in firm-level P&L. Must not disappear from management view.

---

## 6. Actuals Tracking Template (Per Project)

| Project ID | Unit | Asset | Planned Hours | Actual Hours | Variance | Rework Hours | Rework Cause | DAA Hours Used |
|---|---|---|---:|---:|---:|---:|---|---:|
| | | | | | | | | |

> **Capture at:** G4 (Quality/Acceptance Readiness) and G5 (Handoff and Closure).
> **Feed into:** Monthly model recalibration, contribution analysis, capacity planning.

---

## 7. Capacity Utilization Metrics (Monthly Dashboard)

- **Fixed asset utilization %** (by asset, by month)
- **Pivot resource utilization %** (FDE, DevOps — hours used / hours available)
- **DAA reserve consumption %** (planned vs. actual)
- **Project-level direct cost vs. estimate**
- **Contribution before corporate overhead** (by project, by unit)
- **Idle fixed capacity cost** (by asset, by month)
- **Client-blocked days** (access delays, decision delays)
- **Change request count and scope leakage %**

---

## 8. Recalibration Protocol

| Trigger | Action | Owner |
|---|---|---|
| After 3 engagements or 3 months | Recalibrate DAA reserve % from actuals | Delivery Operations |
| After each engagement | Update actual vs. planned hours per asset | Delivery Lead |
| Monthly | Review fixed asset utilization and idle cost | Finance / Delivery Operations |
| Quarterly | Validate 120h/month assumption per asset | Finance / Business Owner |
| On QA pool rule change | Update project-month cost model | Finance |

---

## 9. Traceability

- **Specification source:** TAS-BIZ-DELIVERY-001 Sections 4.3, 5.3
- **Internal dependents:** `delivery-cost-model.md`, `delivery-units.md`, `delivery-governance.md`
- **Public derivatives:** None (restricted)