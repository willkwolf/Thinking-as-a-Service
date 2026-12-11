---
type: assessment
title: 14-Day Viability Assessment & Delivery Architecture
description: Objective comparative evaluation of the 14-day diagnostic sprint across three operational scenarios, establishing the Zero-IT protocol, Marcha Blanca baseline, and contractual Clock-Stop policy.
tags: [viability, 14-days, sprint, scenarios, clock-stop, zero-it, delivery-architecture, marcha-blanca]
---

# 14-Day Viability Assessment & Delivery Architecture

> **Document ID:** `KB-DELIV-VIAB-001`  
> **Source Documents:** `Hipotesis.md`, `openwiki/strategic-hypotheses.md`, `AGENTS.md` v2.0.0  
> **Target Audience:** Principal Consultants, Forward Deployed Engineers (FDEs) & Account Executives  
> **Parent Hub:** [OpenWiki Master Hub](index.md)

---

## 1. Executive Summary & Problem Formulation

A central proposition of the `Thinking-as-a-Service` commercial strategy is the **Executive Complexity X-Ray in 14 Days** at a fixed price. This rapid timeline is our primary weapon to dislodge slow-moving incumbents (Big 4, McKinsey, Accenture), whose standard diagnostic engagements span 8 to 16 weeks and cost upwards of $150,000 USD in open-ended billable hours.

However, committing to deliver a comprehensive organizational network diagnostic and a mathematically prioritized simplification playbook in **14 calendar days (10 business days)** introduces severe execution risk if client operational realities are ignored. 

This assessment evaluates the objective feasibility of the 14-day timeline across **three operational scenarios**, diagnoses the structural causes of project failure, and codifies the **canonical hybrid strategy** backed by the contractual **Clock-Stop Policy**.

---

## 2. Comparative Matrix: The Three Operational Scenarios

```
┌──────────────────────────────────────────────────────────────────────────────────────────────────┐
│                            COMPARATIVE 14-DAY FEASIBILITY MATRIX                                 │
├──────────────────────────────────┬──────────────────────────────────┬────────────────────────────┤
│ ESCENARIO 1: VIABLE 14 DÍAS      │ ESCENARIO 2: ALCANCE REDUCIDO    │ ESCENARIO 3: NO VIABLE     │
│ (Entrada Directa / Mid-Market)   │ (Marcha Blanca / Piloto Foco)    │ (Dependencias Corporativas)│
├──────────────────────────────────┼──────────────────────────────────┼────────────────────────────┤
│ • Patrocinio directo C-Level.    │ • Perímetro: 1 interfaz crítica  │ • Dependencia de permisos  │
│ • Protocolo Zero-IT (ONA + CSV). │   (ej. IA / Producto-Ventas).    │   TI o InfoSec (SOC2/APIs).│
│ • Muestra: 15–25 encuestados.    │ • Muestra: 10–15 actores clave.  │ • Comités compras lentos.  │
│ • 3–5 entrevistas agendadas.     │ • 3 entrevistas ejecutivas.      │ • Agendas C-Suite >3 sem.  │
│ • Viabilidad estimada: 85%.      │ • Viabilidad estimada: 100%.     │ • Plazo real: 21–28 días.  │
└──────────────────────────────────┴──────────────────────────────────┴────────────────────────────┘
```

---

## 3. Granular Analysis by Scenario

### 3.1 Escenario 1: Viable en 14 Días (Entrada Directa & Estandarizada)

#### Context & Enterprise Profile
- **Company Scale:** Mid-Market enterprises ($10M–$100M USD annual turnover).
- **Economic Buyer:** CEO, COO, or VP of Operations possessing direct discretionary spending authority below corporate board/RFP thresholds ($18,500 – $28,500 USD).
- **Core Motivation:** Acute pain from failed AI initiatives, explosive decision latency, or paralyzing functional silos.

#### The Innegotiable Zero-IT Prerequisite
The 14-day commitment is **only technically possible if IT department dependencies are zero**. Requesting API keys, Jira/Slack dump logs, or database read-replicas instantly converts the project into Escenario 3. In Escenario 1, data ingestion relies 100% on active, friction-free instruments:
1. **Org Chart & Initiative Roster:** Furnished by the Client SPOC on Day 1 in spreadsheet format.
2. **Micro-Survey ONA (Organizational Network Analysis):** A digital, 5-question active survey requiring <8 minutes per respondent, deployed to 15–25 key stakeholders.
3. **Executive Diagnostic Interviews:** 3 to 5 semi-structured sessions (45–60 min each) with C-Level stakeholders, scheduled concurrently during Week 1.

#### Day-by-Day Canonical Execution Protocol

```
SEMANA 1: CAPTURA ACTIVA & ALINEACIÓN
┌───────────┬────────────────────────────────────────────────────────────────────────┐
│ Día 1     │ Kickoff Plenary (45 min) con Sponsor y SPOC. Recepción de organigrama   │
│           │ preliminar y lista de iniciativas tecnológicas vigentes.               │
├───────────┼────────────────────────────────────────────────────────────────────────┤
│ Día 2     │ Despliegue de la micro-encuesta ONA digital activa a 15–25 actores.    │
│           │ Bloqueo y confirmación final de las 3–5 entrevistas ejecutivas.        │
├───────────┼────────────────────────────────────────────────────────────────────────┤
│ Días 3–5  │ Realización de entrevistas ejecutivas C-Level (45–60 min c/u).         │
│           │ Monitoreo activo de la encuesta ONA (umbral de cierre: >80% respuesta).│
├───────────┼────────────────────────────────────────────────────────────────────────┤
│ Días 6–7  │ Fin de Semana (Procesamiento Interno): Ingesta de adyacencias, cálculo │
│           │ de Betweenness, Degree y Modularidad. Generación de topología preliminar│
└───────────┴────────────────────────────────────────────────────────────────────────┘

SEMANA 2: SÍNTESIS, MODELADO & ENTREGA EJECUTIVA
┌───────────┬────────────────────────────────────────────────────────────────────────┐
│ Días 8–10 │ Análisis Sistémico Cruzado: Cruce de cuellos de botella con costos de  │
│           │ nómina e iniciativas zombis. Redacción del Playbook de Poda.           │
├───────────┼────────────────────────────────────────────────────────────────────────┤
│ Días 11–12│ Configuración de vistas interactivas en Kumu / D3. Control de calidad  │
│           │ y validación de anonimización de roles. Ensayo de lectura ejecutiva.   │
├───────────┼────────────────────────────────────────────────────────────────────────┤
│ Día 13    │ Envío previo de síntesis ejecutiva (Executive Briefing) al Sponsor.    │
├───────────┼────────────────────────────────────────────────────────────────────────┤
│ Día 14    │ SESIÓN DE LECTURA EJECUTIVA (90 min) ante Junta / C-Suite.             │
│           │ Entrega formal del Grafo Privado y Playbook. Pase a Puerta Fase 2.     │
└───────────┴────────────────────────────────────────────────────────────────────────┘
```

#### Feasibility Assessment
- **Success Probability:** **85%**.
- **Critical Failure Mode:** Delayed response to the ONA survey or last-minute cancellation of executive interviews. Mitigated contractually via the Clock-Stop clause.

---

### 3.2 Escenario 2: Viable con Alcance Reducido / Marcha Blanca (Piloto Focalizado)

#### Context & Strategic Role
Escenario 2 represents a deliberate, conscious narrowing of the organizational boundary to **guarantee 100% on-time delivery** during initial client validation engagements ("Marcha Blanca") or when evaluating high-friction cross-functional units.

#### Scope Perimeter Definition
Instead of assessing the entire enterprise or a large division, the diagnostic is bounded to a **single high-friction operational interface**:
- *Example A:* The approval and deployment pipeline for Enterprise AI & Data Initiatives.
- *Example B:* The handoff interface between Product Management and Sales Engineering.
- *Example C:* The capital allocation friction between Corporate Finance and Operations.

#### Operational Metrics
- **Participant Pool:** 10 to 15 key actors strictly mapped.
- **Interviews:** Exactly 3 executive interviews (Sponsor, Domain Lead, Key Operator).
- **Synthesis:** 1 clear operational network, isolating 1 to 2 single points of failure (SPOFs) and a ranked list of 3 actionable pruning recommendations.

#### Strategic Recommendation
> **MANDATE FOR EARLY ENGAGEMENTS:** The first 3 to 5 client engagements of `Thinking-as-a-Service` must execute under Escenario 2. This shields the consulting team from unmodeled operational shocks, ensures flawless visual craftsmanship in Kumu, and delivers referenceable client testimonials with zero delivery failure.

---

### 3.3 Escenario 3: No Viable en 14 Días si Existen Dependencias Corporativas Pesadas

#### Context & Enterprise Profile
- **Company Scale:** Large Enterprises and Multinational Conglomerates (> $100M USD).
- **Governance Environment:** Multi-layered procurement departments, external legal review, strict InfoSec compliance committees (SOC2 Type II, ISO 27001), corporate matrix reporting.

#### The Three Infeasibility Bottlenecks in Large Corporates

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                 THE 3 CORPORATE INFEASIBILITY BOTTLENECKS                   │
├─────────────────────────────────────────────────────────────────────────────┤
│ 1. InfoSec & Legal Audit (15–30 Days Pre-Kickoff)                           │
│    External legal teams redlining NDAs; third-party vendor risk assessments │
│    for cloud visualizers (Kumu, Typeform, AWS). Cannot start Day 1 on time. │
├─────────────────────────────────────────────────────────────────────────────┤
│ 2. Passive IT Data Extraction (14–21 Days Lead Time)                        │
│    Requests to extract Jira logs, Slack metadata, or ERP logs require IT    │
│    architecture review, security clearance, and custom database queries.   │
├─────────────────────────────────────────────────────────────────────────────┤
│ 3. Executive Agenda Congestion (2–3 Weeks Lead Time)                        │
│    Enterprise VPs and SVPs have calendars locked 3 to 4 weeks in advance.   │
│    Coordinating 5 interviews within a 48-hour window is mathematically      │
│    impossible without a month of pre-scheduling.                            │
└─────────────────────────────────────────────────────────────────────────────┘
```

#### Reality Adjustment
Attempting to force a strict 14-day completion date under Escenario 3 produces **guaranteed breach of contract and reputational damage**. In this corporate tier, the realistic timeframe is **21 to 28 calendar days (3 to 4 weeks)**.

---

## 4. The Recommended Canonical Strategy: The 3-Tier Hybrid Model

To capture maximum commercial upside while maintaining 100% operational resilience, `Thinking-as-a-Service` adopts a **3-tier hybrid delivery strategy**:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                 THE CANONICAL 3-TIER HYBRID STRATEGY                        │
├─────────────────────────────────────────────────────────────────────────────┤
│ 1. COMMERCIAL PROMISE (Front-End)                                           │
│    "Sprint de Radiografía de Complejidad en 14 Días"                        │
│    • Positions the firm as fast, decisive, and anti-bureaucratic.           │
│    • High contrast vs Big 4 three-month proposals.                          │
├─────────────────────────────────────────────────────────────────────────────┤
│ 2. CONTRACTUAL SAFEGUARD (Legal SOW)                                        │
│    "Política de Reloj Congelado" (Clock-Stop Policy)                        │
│    • Day 1 clock triggers ONLY upon receipt of baseline inputs.             │
│    • Any client delay >24h freezes the delivery clock automatically.        │
├─────────────────────────────────────────────────────────────────────────────┤
│ 3. OPERATIONAL EXECUTION (Field Delivery)                                   │
│    "Protocolo de Marcha Blanca"                                             │
│    • First 3–5 clients delivered under Escenario 2 (acotado).               │
│    • Scaling to Escenario 1 only after benchmark automation is verified.    │
└─────────────────────────────────────────────────────────────────────────────┘
```

---

## 5. Specification of the Contractual Clock-Stop Policy

The **Clock-Stop Policy** is the legal mechanism that neutralizes client delay while preserving the 14-day commercial positioning. It is codified into `docs/poc-kit/02_sow_modular.md` and `docs/poc-kit/03_timeline_14days.md`.

### Verbatim Contractual Clause (SOW & Service Agreement)

> **CLÁUSULA DE CÓMPUTO TEMPORAL Y RELOJ CONGELADO (CLOCK-STOP POLICY):**  
> *"El compromiso de entrega del diagnóstico en catorce (14) días calendario se basa en una metodología de respuesta ágil y colaboración continua. El cómputo del plazo de 14 días iniciará formalmente el primer día hábil siguiente a aquel en que el Cliente haga entrega efectiva de la totalidad de los Insumos Base (organigrama y directorio de contactos clave).  
> Asimismo, el cómputo de los 14 días quedará automáticamente suspendido ('Reloj Congelado'), sin penalidad ni responsabilidad alguna para el Consultor, ante la ocurrencia de cualquiera de los siguientes eventos imputables al Cliente:  
> a) Demora superior a veinticuatro (24) horas hábiles en la confirmación o facilitación de las agendas para las entrevistas ejecutivas;  
> b) Tasa de respuesta en la micro-encuesta ONA inferior al 80% transcurridos tres (3) días hábiles desde su despliegue;  
> c) Solicitud de cambio de interlocutor, reprogramación unilateral de sesiones o inclusión de actores adicionales fuera del perímetro acordado.  
> La suspensión cesará y el cómputo se reanudará en el punto exacto en que fue congelado tan pronto como la condición de bloqueo sea subsanada formalmente por el Patrocinador o SPOC del Cliente."*

### Suspension Triggers & Operational Response Matrix

| Evento Disparador | Límite de Tolerancia | Acción Operativa Inmediata | Efecto en Cronograma |
|---|---|---|---|
| Retraso en entrega de organigrama / contactos | 24 horas post-Kickoff | Notificación formal a SPOC vía email y WhatsApp | El Día 1 se desplaza; el reloj no arranca. |
| Reprogramación de entrevista ejecutiva C-Level | 24 horas antes de cita | Reubicación en ventana de respaldo (Día 5) | Si excede Día 5, el reloj se congela hasta ejecución. |
| Baja participación en micro-encuesta ONA (<80%) | 72 horas de encuesta | Envío de recordatorio directo firmado por Sponsor | Reloj se congela al Día 5 hasta alcanzar umbral. |
| Solicitud de revisión InfoSec sobrevenida | Inmediata | Presentación de protocolo Zero-IT y anonimización | Suspensión total del sprint hasta resolución de comité. |

---

## 6. Zero-IT Technical Specification & Tooling Architecture

To maintain the Escenario 1 commitment, the technical delivery stack is strictly decoupled from client internal infrastructure:

```
┌─────────────────────────────────────────────────────────────────────────────┐
│                    ZERO-IT DELIVERY INFRASTRUCTURE                          │
├──────────────────────────┬──────────────────────────────────────────────────┤
│ Survey Intake Engine     │ Self-hosted Typeform / Tally form. Zero SSO      │
│                          │ integration required; accessible via public web. │
├──────────────────────────┼──────────────────────────────────────────────────┤
│ Graph Modeling Engine    │ Python scripts for adjacency matrix processing;  │
│                          │ NetworkX for centrality and modularity metrics.  │
├──────────────────────────┼──────────────────────────────────────────────────┤
│ Visualization Layer      │ Kumu.io private enterprise workspace (SSL,       │
│                          │ encrypted at rest) + standalone D3 SVG viewer.   │
├──────────────────────────┼──────────────────────────────────────────────────┤
│ Anonymization Layer      │ Deterministic hashing algorithm replacing real   │
│                          │ employee names with functional tokens ([DIR-01]).│
└──────────────────────────┴──────────────────────────────────────────────────┘
```

---

## 7. Cross-References

- **Clasificación de Hipótesis y Modelo Land & Expand:** [Hipótesis Estratégicas](strategic-hypotheses.md)
- **Gobernanza y Jerarquía Canónica:** [Gobernanza & Agentes](governance-and-agents.md)
- **Matriz de Trazabilidad H0–H6:** [Matriz de Trazabilidad](traceability-matrix.md)
- **Kit Operativo PoC:** `docs/poc-kit/`
