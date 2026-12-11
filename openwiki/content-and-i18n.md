---
type: content
title: Content Architecture & Bilingual Engine (SSOT)
description: Single Source of Truth in src/content/site.ts, bilingual hook useI18n, layer schemas, and dead legacy files notice. Internal-to-public publishing boundary.
tags: [content, i18n, site-ts, ssot, typescript, localization]
---

# Content Architecture & Bilingual Engine (SSOT)

> **Single Source of Truth (Runtime):** `src/content/site.ts`  
> **Consuming Hook:** `src/hooks/useI18n.ts`  
> **Internal Business Source of Truth:** `openwiki/business-model-and-offer.md`, `openwiki/delivery-units.md`  
> **Parent Hub:** [OpenWiki Master Hub](index.md)  
> **Updated:** Per TAS-BIZ-DELIVERY-001 Section 6 — Internal/public documentation boundary declared.

---

## 1. Two Documentation Planes

### Internal Plane — OpenWiki and Private Project Workspaces

**[INTERNAL]** The following live in local, untracked OpenWiki or access-controlled private workspace:

- Business logic, operating model, detailed delivery governance.
- Full diagnostic protocol, scoring logic, methodological choices, internal rubrics.
- Iterations, drafts, rejected approaches, pricing experiments, decision history.
- Asset names, monthly costs, utilization assumptions, hourly rates, role allocation, capacity plans, contribution calculations.
- Partner rates, license costs, supplier terms, subcontracting arrangements.
- Interview notes, raw transcripts, personal data, client records, evidence extracts, non-public maps.
- Project-specific scopes, risk registers, acceptance records, client-specific deliverables.
- Internal postmortems, delivery observations, lessons not approved for public distribution.

> **OpenWiki is the canonical knowledge base for creating and evolving internal business documentation.** It is not a substitute for secure project storage: client-confidential evidence and personal data must remain in appropriate restricted client workspace. OpenWiki may index or reference those records, but must not replicate sensitive content into unrestricted general knowledge area.

### Public Plane — GitHub Repository and Website

**[PUBLIC]** Publish only approved and sanitized materials:

- Public service catalogue and approved prices (if pricing intended to be public).
- Public proposal and statement-of-work templates with placeholders.
- Blank client-facing templates for charters, evidence summaries, executive readouts, pilot evaluations, governance handoff.
- Public methodology descriptions explaining approach without exposing internal costing, private client information, or unapproved proprietary scoring.
- Public examples only when using synthetic or explicitly authorized data.

> **Do not publish:** Internal cost rates, asset names, partner prices, capacity allocations, private research notes, client evidence, raw transcripts, internal scoring experiments, unapproved methodology iterations.

---

## 2. Source-of-Truth Hierarchy

| Information Type | Canonical Source | Not the Source of Truth |
|---|---|---|
| Internal business model and delivery logic | Approved OpenWiki business documents | Website copy, sales decks, old drafts |
| Internal pricing economics and cost model | OpenWiki cost model / restricted financial workbook | `src/content/site.ts`, public templates |
| **Public service names, descriptions, prices, bilingual marketing copy** | `src/content/site.ts` for runtime website content, **derived from approved OpenWiki service catalogue** | Old legacy content files or unapproved sales drafts |
| Public commercial template wording | Approved public templates in the repository | Local working versions not marked approved |
| Project-specific contract and scope | Signed client SOW / change orders | Generic service catalogue |
| Client evidence and confidential findings | Restricted project workspace | Public repository and general OpenWiki |
| Runtime implementation facts | Source code and tests (per `AGENTS.md`) | Business specification |

> **Clarification:** `src/content/site.ts` is the **runtime single source of truth for the website's visible copy and pricing display**. It is **not** the canonical source for internal delivery scope, cost calculations, role allocation, or project acceptance rules.

---

## 3. Document Publication Lifecycle

All new or changed documentation must follow this lifecycle:

1. **Register** — Create document record in OpenWiki documentation register with ID, title, purpose, owner, status, source, sensitivity.
2. **Draft locally** — Write and iterate in OpenWiki or restricted local workspace. Preserve working decisions and rationale.
3. **Review** — Obtain methodological, delivery, financial, or commercial review as applicable.
4. **Approve canonical internal version** — Mark OpenWiki document approved; record approval date and decision owner.
5. **Prepare public derivative** — Copy only sections required for public use case; replace private names and internal costs; remove client data and internal annotations.
6. **Public review** — Verify claims, scope, pricing, bilingual consistency, IP/confidentiality boundaries.
7. **Publish** — Merge approved public template or update website.
8. **Reconcile** — Record public path/version and ensure it matches approved internal business logic.
9. **Retire** — Mark superseded documents and point to replacement; do not silently leave conflicting versions active.

> **Public derivative must link back to its internal source document ID in the private OpenWiki register** (not necessarily through a publicly visible link).

---

## 4. OpenWiki Document Metadata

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

> **Do not use `public-candidate` as permission to publish.** Publication requires explicit approval and sanitization.

---

## 5. The Active Content Store: `src/content/site.ts`

All user-facing copy, section metadata, pricing tiers, and interactive element labels belong **exclusively** in:

```
src/content/site.ts
```

### Bilingual Structure

Contains `siteContent.es` (Spanish, default) and `siteContent.en` (English).

### Consuming Hooks

Subscribed to by `src/hooks/useI18n.ts`, which injects localized content throughout the React component tree.

### Type Definitions

Exports canonical interfaces: `Locale`, `IcebergLayerId`, `IcebergLayer`, `CemstwoNode`, `SimplicityArchetype`, `PlaybookItem`.

### UI Copy

Includes floating CTA text (`siteContent.es.ui.floatingCta`), hero headlines, video duration metadata (`07:36`), and pricing options.

---

## 6. STRICT PROHIBITION: Dead Legacy Content Files

The codebase contains two legacy files with **zero incoming imports** in the build tree:

- ❌ `src/content/complexity.ts` (168 lines, 0 active imports) — **DO NOT MODIFY**.
- ❌ `src/content/playbook.ts` (109 lines, 0 active imports) — **DO NOT MODIFY**.

> **CRITICAL WARNING FOR AGENTS:** Any edits to `complexity.ts` or `playbook.ts` produce **zero changes** in the running application and in `dist/`. All content changes must target `src/content/site.ts`.

---

## 7. Ancillary Content Files

- `src/content/iceberg.ts`: Referenced only by `useIcebergDepth.ts` for structural layer ID arrays and depth index calculations. User-facing labels must remain in sync with `site.ts`.

---

## 8. Public Template Derivatives (Per TAS-BIZ-DELIVERY-001)

| Public Template | Source Internal Doc | Sanitization |
|---|---|---|
| `docs/commercial/service-catalogue.md` | `delivery-units.md` | Approved prices, scope, deliverables; no internal costs |
| `docs/commercial/proposal-template.md` | `commercial-contracting.md` | Placeholders; no internal cost build-up |
| `docs/commercial/statement-of-work-template.md` | `commercial-contracting.md` | Contract-ready; no partner commercial terms |
| `docs/commercial/discovery-charter-template.md` | `fieldwork-and-evidence-protocol.md` | Blank fields; synthetic examples only |
| `docs/commercial/executive-diagnostic-template.md` | `fieldwork-and-evidence-protocol.md` | Report structure only; no real findings |
| `docs/commercial/proof-of-value-template.md` | `commercial-contracting.md` | Placeholders; no internal QA/partner rates |
| `docs/commercial/governance-handoff-template.md` | `commercial-contracting.md` | Structure only; no staff cost data |
| `docs/commercial/change-request-template.md` | `commercial-contracting.md` | Client-facing form; no contribution targets |

> **Rule:** Public templates contain **blank fields or synthetic examples only**.

---

## 9. Cross-References

- System architecture and hook tree: [System Architecture](architecture.md)
- Product horizon and pricing refactor: [Execution Horizon](execution-horizon-aligned.md)
- Design tokens and typography: [Frontend Design System](frontend-design-system.md)
- Documentation register: [Documentation Register](documentation-register.md)
- Business model and offer: [Business Model and Offer](business-model-and-offer.md)
- Delivery units: [Delivery Units Specification](delivery-units.md)
- Commercial contracting: [Commercial Contracting](commercial-contracting.md)
- Fieldwork and evidence protocol: [Fieldwork and Evidence Protocol](fieldwork-and-evidence-protocol.md)