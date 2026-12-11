---
doc_id: TAS-BIZ-DOC-001
title: Documentation Register
status: approved
owner: Documentation Steward
reviewers: [Principal Advisor, Delivery Lead, Business Owner]
classification: internal
version: 1.0.0
created: 2026-12-10
updated: 2026-12-10
source_of_truth: openwiki
public_derivative: none
related_docs: []
---

# Documentation Register — Thinking as a Service

This register indexes all internal OpenWiki documents, their public derivatives, owners, status, decisions, and change history. It is the single source of truth for documentation governance.

## Internal OpenWiki Documents

| Doc ID | Canonical Path | Status | Owner Role | Public Derivative | Last Approved |
|---|---|---|---|---|---|
| TAS-BIZ-OFFER-001 | `openwiki/business-model-and-offer.md` | approved | Principal Advisor + Business Architecture | Service catalogue (public) | 2026-12-10 |
| TAS-BIZ-GOV-001 | `openwiki/delivery-governance.md` | approved | Delivery Lead | None | 2026-12-10 |
| TAS-BIZ-UNIT-001 | `openwiki/delivery-units.md` | approved | Delivery Lead + Business Architecture | Service catalogue, proposal, SOW | 2026-12-10 |
| TAS-BIZ-COST-001 | `openwiki/delivery-cost-model.md` | approved | Finance / Business Owner | None | 2026-12-10 |
| TAS-BIZ-CAP-001 | `openwiki/capacity-allocation.md` | approved | Delivery Operations | None | 2026-12-10 |
| TAS-BIZ-EVD-001 | `openwiki/fieldwork-and-evidence-protocol.md` | approved | Method Lead / Research Operations | Discovery charter, diagnostic template | 2026-12-10 |
| TAS-BIZ-COM-001 | `openwiki/commercial-contracting.md` | approved | Commercial Owner | Proposal, SOW, change request | 2026-12-10 |
| TAS-BIZ-ISQ-001 | `openwiki/isqdm-diagnostic-module.md` | approved | Quality/Delivery Method Owner | Optional sanitized diagnostic template | 2026-12-10 |
| TAS-BIZ-HZN-001 | `openwiki/execution-horizon-aligned.md` | updated | Productization Owner | None | 2026-12-10 |
| TAS-BIZ-CEM-001 | `openwiki/methodology-cemstwo.md` | updated | Method Owner | Public methodology summary | 2026-12-10 |
| TAS-BIZ-CONTENT-001 | `openwiki/content-and-i18n.md` | updated | Content Owner | None | 2026-12-10 |
| TAS-BIZ-AUDIT-001 | `openwiki/strategic-audit.md` | reviewed | Strategy Owner | None | 2026-12-10 |

## Public Repository Documents

| Doc ID | Public Path | Status | Source Internal Doc | Last Synced |
|---|---|---|---|---|
| TAS-PUB-SITE-001 | `src/content/site.ts` | approved | TAS-BIZ-OFFER-001, TAS-BIZ-UNIT-001 | 2026-12-10 |
| TAS-PUB-CATALOGUE-001 | `docs/commercial/service-catalogue.md` | approved | TAS-BIZ-UNIT-001 | 2026-12-10 |
| TAS-PUB-PROPOSAL-001 | `docs/commercial/proposal-template.md` | approved | TAS-BIZ-COM-001 | 2026-12-10 |
| TAS-PUB-SOW-001 | `docs/commercial/statement-of-work-template.md` | approved | TAS-BIZ-COM-001 | 2026-12-10 |
| TAS-PUB-DISCOVERY-001 | `docs/commercial/discovery-charter-template.md` | approved | TAS-BIZ-EVD-001 | 2026-12-10 |
| TAS-PUB-DIAGNOSTIC-001 | `docs/commercial/executive-diagnostic-template.md` | approved | TAS-BIZ-EVD-001 | 2026-12-10 |
| TAS-PUB-POV-001 | `docs/commercial/proof-of-value-template.md` | approved | TAS-BIZ-COM-001 | 2026-12-10 |
| TAS-PUB-GOV-001 | `docs/commercial/governance-handoff-template.md` | approved | TAS-BIZ-COM-001 | 2026-12-10 |
| TAS-PUB-CHANGE-001 | `docs/commercial/change-request-template.md` | approved | TAS-BIZ-COM-001 | 2026-12-10 |
| TAS-PUB-README-001 | `README.md` | approved | TAS-BIZ-OFFER-001 | 2026-12-10 |
| TAS-PUB-ARCH-001 | `ARCHITECTURE.md` (business sections) | approved | TAS-BIZ-OFFER-001, TAS-BIZ-UNIT-001 | 2026-12-10 |
| TAS-PUB-AGENTS-001 | `AGENTS.md` (OpenWiki index) | approved | TAS-BIZ-DOC-001 | 2026-12-10 |

## Change History

| Date | Doc ID | Change Summary | Approved By |
|---|---|---|---|
| 2026-12-10 | TAS-BIZ-DOC-001 | Initial register creation per TAS-BIZ-DELIVERY-001 spec | Documentation Steward |
| 2026-12-10 | TAS-BIZ-OFFER-001 | Created from spec Sections 1-2 | Principal Advisor |
| 2026-12-10 | TAS-BIZ-GOV-001 | Created from spec Sections 4, 9, 10, 12 | Delivery Lead |
| 2026-12-10 | TAS-BIZ-UNIT-001 | Created from spec Section 3 | Delivery Lead + Business Architecture |
| 2026-12-10 | TAS-BIZ-COST-001 | Created from spec Section 5.3 | Finance / Business Owner |
| 2026-12-10 | TAS-BIZ-CAP-001 | Created from spec Section 5.3 | Delivery Operations |
| 2026-12-10 | TAS-BIZ-EVD-001 | Created from spec Sections 2.2-2.4 | Method Lead |
| 2026-12-10 | TAS-BIZ-COM-001 | Created from spec Sections 5.2, 5.4, 5.5 | Commercial Owner |
| 2026-12-10 | TAS-BIZ-ISQ-001 | Created from ISQDM Playbook | Quality/Delivery Method Owner |
| 2026-12-10 | TAS-BIZ-HZN-001 | Updated to point to new portfolio docs | Productization Owner |
| 2026-12-10 | TAS-BIZ-CEM-001 | Updated CEMSTWO role clarification | Method Owner |
| 2026-12-10 | TAS-BIZ-CONTENT-001 | Updated internal/public publishing boundary | Content Owner |
| 2026-12-10 | TAS-BIZ-AUDIT-001 | Reviewed for defensible claims | Strategy Owner |

## Governance Rules

1. **No document is marked `approved` without explicit reviewer sign-off recorded in this register.**
2. **Public derivatives must reference their internal source Doc ID.**
3. **Superseded versions must be marked `superseded` with a pointer to the replacement.**
4. **The Documentation Steward owns register integrity; all creators must update it on every change.**
5. **Internal documents classified `restricted` must not have public derivatives.**
6. **Review cadence: quarterly for business docs, per-release for public templates.**