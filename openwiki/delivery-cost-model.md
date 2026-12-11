---
doc_id: TAS-BIZ-COST-001
title: Delivery Cost Model
status: approved
owner: Finance / Business Owner
reviewers: [Principal Advisor, Delivery Lead, Commercial Owner]
classification: restricted
version: 1.0.0
created: 2026-12-10
updated: 2026-12-10
source_of_truth: openwiki
public_derivative: none
related_docs: [TAS-BIZ-UNIT-001, TAS-BIZ-CAP-001, TAS-BIZ-GOV-001, TAS-BIZ-COM-001]
---

# Delivery Cost Model — Thinking as a Service

> **RESTRICTED — Internal financial model.** Contains cost pools, monthly assumptions, hourly conversions, utilization, reserves, contribution calculations. **No public derivative.**

---

## 1. Monthly Cost Inputs

| Asset / Pool | Monthly Reference Cost | Planning Hourly Rate | Cost Behavior |
|---|---:|---:|---|
| Astudillo | USD 8,000 | USD 66.67 | Fixed monthly asset |
| Artunduaga | USD 6,000 | USD 50.00 | Fixed monthly asset |
| Architecture Specialists | USD 6,000 | USD 50.00 | Monthly architecture pool |
| FDE | USD 9,000 | USD 75.00 | Pivot resource; actual hours only, no monthly minimum |
| Architecture Solutions / DevOps | USD 9,000 | USD 75.00 | Pivot resource; actual hours only, no monthly minimum |
| QA / Evaluation / Application / Partners / Licenses | USD 6,000 per project-month | Not treated as individual labor rate | Project cost bundle; itemization and partial-month treatment need confirmation |

> **Hourly rates use 120 productive hours/month as planning assumption.** Not yet a validated utilization metric.
> **Fixed monthly assets** continue to incur cost whether or not full theoretical capacity allocated to a project. Unallocated fixed capacity must be visible as idle-capacity/overhead cost; must not disappear from firm-level P&L.

---

## 2. Role-Hour Allocation (Provisional Base Delivery Allocation)

Excludes DAA reserve (added separately as 12% on direct specialist labor). QA remains in project-month pool.

| Asset | Unit 01 | Unit 02 | Unit 03 |
|---|---:|---:|---:|
| Astudillo | 35 h | 30 h | 35 h |
| Artunduaga | 20 h | 20 h | 30 h |
| Architecture Specialists | 35 h | 60 h | 90 h |
| QA / Evaluation / Application Pool | 25 h reference | 50 h reference | 75 h reference |
| FDE | 0 h | 75 h | 120 h |
| Architecture Solutions / DevOps | 0 h | 75 h | 120 h |
| **Baseline Reference Hours** | **115 h** | **310 h** | **470 h** |

> **QA hours are indicative effort references only.** Current financial model prices QA/application/partner/license bundle by project-month, not by multiplying hours by separate hourly rate.

---

## 3. DAA Reserve and Cost Calculation

DAA provisionally calculated at **12% of direct specialist labor cost** (Astudillo, Artunduaga, Architecture, FDE, DevOps). Additional planned capacity, not a billable line item to client.

### Direct Specialist Labor Cost by Unit

| Cost Component | Unit 01 | Unit 02 | Unit 03 |
|---|---:|---:|---:|
| Astudillo (35/30/35 h × $66.67) | $2,333 | $2,000 | $2,333 |
| Artunduaga (20/20/30 h × $50.00) | $1,000 | $1,000 | $1,500 |
| Architecture Specialists (35/60/90 h × $50.00) | $1,750 | $3,000 | $4,500 |
| FDE (0/75/120 h × $75.00) | $0 | $5,625 | $9,000 |
| Architecture Solutions / DevOps (0/75/120 h × $75.00) | $0 | $5,625 | $9,000 |
| **Direct Specialist Labor Subtotal** | **$5,083** | **$17,250** | **$26,333** |
| DAA Reserve (12% of above) | $610 | $2,070 | $3,160 |

### Total Estimated Direct Delivery Cost

| Cost Component | Unit 01 | Unit 02 | Unit 03 |
|---|---:|---:|---:|
| Direct Specialist Labor | $5,083 | $17,250 | $26,333 |
| DAA Reserve | $610 | $2,070 | $3,160 |
| QA / Evaluation / Application / Partners / Licenses | $3,000 | $12,000 | $18,000 |
| **Estimated Direct Delivery Cost** | **$8,693** | **$31,320** | **$47,493** |

> **Project-month allocation assumption:** 0.5 project-month for Unit 01, 2 months for Unit 02, 3 months for Unit 03. Provisional proration assumption, not a confirmed minimum charge rule.

---

## 4. Contribution Estimate (at 120-hour assumption)

| Unit | Fixed Fee | Est. Direct Cost | Est. Contribution | Est. Contribution % |
|---|---:|---:|---:|---:|
| Unit 01 | $28,500 | $8,693 | $19,807 | 69.5% |
| Unit 02 | $79,000 | $31,320 | $47,680 | 60.4% |
| Unit 03 | $120,000 | $47,493 | $72,507 | 60.4% |

> **Contribution = Price less modeled direct delivery cost.**
> **Not net profit or operating margin.** Excludes: sales/marketing, administration, tax, travel, insurance, payment fees, unallocated fixed capacity, other corporate overhead.

---

## 5. Sensitivity Analysis

### At 100 Productive Hours/Month (vs. 120)

Hourly rates increase proportionally (120/100 = 1.2×):

| Unit | Est. Direct Cost (100h) | Est. Contribution | Est. Contribution % |
|---|---:|---:|---:|
| Unit 01 | ~$9,832 | ~$18,668 | ~65.5% |
| Unit 02 | ~$35,184 | ~$43,816 | ~55.5% |
| Unit 03 | ~$53,392 | ~$66,608 | ~55.5% |

### QA Pool Proration Impact

If QA pool charges full USD 6,000 for Unit 01 (vs. 0.5 month proration):
- Unit 01 direct cost rises by ~$3,000 → ~$11,693
- Unit 01 contribution falls to ~$16,807 (~59.0%)

---

## 6. Unresolved Cost Rules (Require Validation Before Financial Approval)

| # | Gap | Current Model | Required Decision |
|---|---|---|---|
| 1 | QA pool partial-month rule | Assumed 0.5 month for U01 | Confirm: prorated or full-month minimum? |
| 2 | Architecture pool cost behavior | $6K/month pool | Fixed monthly cost or only when engaged? |
| 3 | Productive hours/month | 120 assumed | Replace with actual capacity by asset/role |
| 4 | DAA reserve adequacy | 12% provisional | Measure actual team-building, lobby, preplanning, assurance hours |
| 5 | Missing internal roles | Not modeled | Account management, partner management, rework costs? |
| 6 | On-site mobilization time | Not explicitly modeled | Absorbed by DAA or separately quoted? |
| 7 | Travel/lodging reimbursement | Separate budget | Confirm categories, caps, client pre-approval process |
| 8 | Idle fixed capacity | Not in project P&L | Must be visible in firm-level monthly management view |

> **Do not claim contribution table proves profitability until these conditions are resolved and idle fixed capacity is included in monthly management view.**

---

## 7. Cost Model Governance

- **Review cadence:** Monthly during active delivery; quarterly for model calibration.
- **Recalibration triggers:** After 3 engagements or 3 months (whichever first) for DAA reserve; after each engagement for actual vs. planned hours.
- **Version control:** Each model version tagged in this document's version field; change history in register.
- **Approval:** Finance / Business Owner must approve any change to monthly cost inputs, hourly rates, or reserve percentages.

---

## 8. Traceability

- **Specification source:** TAS-BIZ-DELIVERY-001 Section 5.3
- **Internal dependents:** `capacity-allocation.md`, `delivery-units.md`, `delivery-governance.md`, `commercial-contracting.md`
- **Public derivatives:** None (restricted)