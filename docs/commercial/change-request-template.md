---
doc_id: TAS-PUB-CHANGE-001
title: Change Request Template
status: approved
source_internal_doc: TAS-BIZ-COM-001
classification: public
version: 1.0.0
created: 2026-12-10
updated: 2026-12-10
---

# Change Request — {{SOW_REF}}

> **Client-facing scope change request form.**  
> **Source:** Derived from `commercial-contracting.md` Section 6 (sanitized).  
> **Classification:** Public template — contains placeholders only.  
> **Note:** No internal pricing formulas, contribution targets, or partner commercial terms included.

---

## 1. Change Request Header

| Field | Detail |
|---|---|
| **Change Request ID** | {{CR_ID: e.g., CR-001}} |
| **SOW Reference** | {{SOW_REF}} |
| **Date Raised** | {{DATE_RAISED}} |
| **Raised By** | {{RAISED_BY_NAME}}, {{RAISED_BY_ROLE}}, {{RAISED_BY_ORG}} |
| **Priority** | {{PRIORITY: High / Medium / Low}} |
| **Status** | {{STATUS: Draft / Submitted / Under Review / Approved / Rejected / Implemented}} |

---

## 2. Requested Change

### 2.1 Description
{{CHANGE_DESCRIPTION: Specific, detailed description of the requested change.}}

### 2.2 Change Type
- [ ] **Scope Addition** — New value stream, domain, process, workflow, pilot, integration
- [ ] **Cap Increase** — Exceeding interview, walkthrough, artifact, stakeholder, or other caps
- [ ] **Deliverable Modification** — Format, language, detail level, additional deliverables
- [ ] **Method/Assumption Change** — Different research method, invalidated assumption, access limitation
- [ ] **Schedule Change** — Timeline extension, milestone shift, pause/restart
- [ ] **Other** — {{OTHER_CHANGE_TYPE}}

### 2.3 Affected Unit(s)
- [ ] Unit 01: Executive Complexity X-Ray
- [ ] Unit 02: Forward Deployed Simplification
- [ ] Unit 03: Enterprise Systems Governance & Autonomy

---

## 3. Business Reason

{{BUSINESS_REASON: Why this change is needed. Link to business objective, risk, opportunity, or external driver.}}

---

## 4. Impact Assessment

### 4.1 Impact on Deliverables
| Deliverable | Current State | Proposed State | Impact Level |
|---|---|---|---|
| {{DELIVERABLE_1}} | {{CURRENT_1}} | {{PROPOSED_1}} | {{IMPACT_1}} |
| {{DELIVERABLE_2}} | {{CURRENT_2}} | {{PROPOSED_2}} | {{IMPACT_2}} |

### 4.2 Impact on Scope Caps
| Cap | Current Limit | Proposed Limit | Justification |
|---|---:|---:|---|
| {{CAP_1}} | {{CURRENT_LIMIT_1}} | {{PROPOSED_LIMIT_1}} | {{JUST_1}} |

### 4.3 Impact on Schedule
| Milestone / Gate | Current Date | Proposed Date | Delay/Advancement |
|---|---|---|---|
| {{MILESTONE_1}} | {{CURRENT_DATE_1}} | {{PROPOSED_DATE_1}} | {{DELAY_1}} |

### 4.4 Impact on Quality / Risk
| Risk / Quality Factor | Current | Proposed | Mitigation |
|---|---|---|---|
| {{RISK_1}} | {{CURRENT_RISK_1}} | {{PROPOSED_RISK_1}} | {{MIT_1}} |

---

## 5. Commercial Impact

### 5.1 Price
- **Change Fee:** {{CHANGE_FEE: USD {{AMOUNT}} / "No charge" (with justification)}}
- **Payment Timing:** {{PAYMENT_TIMING: e.g., "50% on approval, 50% on delivery"}}

### 5.2 Fee Justification
{{FEE_JUSTIFICATION: Explanation of fee calculation or reason for no charge.}}

---

## 6. Client Dependencies

| Dependency | Description | Required By | Owner | Status |
|---|---|---|---|---|
| {{DEP_1}} | {{DESC_1}} | {{DATE_1}} | {{OWNER_1}} | {{STATUS_1}} |
| {{DEP_2}} | {{DESC_2}} | {{DATE_2}} | {{OWNER_2}} | {{STATUS_2}} |

---

## 7. Risks

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| {{RISK_1}} | {{LIKE_1}} | {{IMP_1}} | {{MIT_1}} |
| {{RISK_2}} | {{LIKE_2}} | {{IMP_2}} | {{MIT_2}} |

---

## 8. Approval

### 8.1 TaaS Assessment
**Assessed By:** {{TAAS_ASSESSOR_NAME}}, {{TAAS_ASSESSOR_ROLE}}  
**Assessment Date:** {{ASSESSMENT_DATE}}  
**Assessment Summary:** {{ASSESSMENT_SUMMARY}}  
**Recommendation:** {{TAAS_RECOMMENDATION: Approve / Reject / Conditional}}

### 8.2 Client Approval
**Approved By:** {{CLIENT_APPROVER_NAME}}, {{CLIENT_APPROVER_TITLE}}  
**Approval Date:** {{APPROVAL_DATE}}  
**Decision:** [ ] **Approved** — Proceed with implementation  
[ ] **Rejected** — No change; original scope stands  
[ ] **Conditional** — {{CONDITIONS}}

**Client Signature:** ___________________________  
**Date:** ___________________________

---

## 9. Implementation (Post-Approval)

### 9.1 Updated Schedule
| Milestone / Gate | New Date | Notes |
|---|---|---|
| {{MILESTONE_1}} | {{NEW_DATE_1}} | {{NOTES_1}} |

### 9.2 Updated Scope Caps
| Cap | New Limit |
|---|---:|
| {{CAP_1}} | {{NEW_LIMIT_1}} |

### 9.3 Updated Deliverables
| Deliverable | New Specification |
|---|---|
| {{DELIVERABLE_1}} | {{NEW_SPEC_1}} |

### 9.4 Implementation Owner
**TaaS Implementation Lead:** {{TAAS_IMPL_LEAD}}  
**Client Coordinator:** {{CLIENT_COORDINATOR}}

---

## 10. Closure

**Implemented Date:** {{IMPLEMENTED_DATE}}  
**Verified By:** {{VERIFIED_BY}}  
**Acceptance Confirmed:** [ ] Yes / [ ] No  
**Final Notes:** {{CLOSURE_NOTES}}

---

*This template derives from internal specification TAS-BIZ-COM-001. All content is client-facing. No internal pricing formulas, contribution targets, partner commercial terms, or private negotiation limits included.*