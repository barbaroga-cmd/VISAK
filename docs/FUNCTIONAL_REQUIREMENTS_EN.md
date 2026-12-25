# VIŠAK — Functional Requirements Specification

**Version:** 0.1  
**Date:** 2026-12-25  
**Status:** Working candidate functional requirements; not finally approved, prioritised, or assigned to an MVP.

## 1. Purpose and basis

This document translates functional areas F01–F16 and end-to-end scenarios S01–S06 into requirements describing expected system behaviour and verifiable acceptance criteria.

Source documents:
- docs/FUNCTIONAL_MAP_EN.md
- docs/USER_SCENARIOS_EN.md
- docs/REGULATORY_AND_SAFETY_FRAMEWORK_EN.md

This specification is subordinate to the Project Charter and Decision Log. All requirements have the status **proposed — for elaboration and validation**. Priorities, MVP inclusion, and implementation approval have not been decided.

Acceptance criteria define what must be verifiable without prescribing a technical solution.

## 2. Shared functional requirements

### FR-001 — Business and site profile
**Requirement:** The system shall support recording a business profile, one or more sites, product types, processes, and relevant operating conditions.  
**Acceptance:** users can create/edit a business and sites; events can be linked to a site; business-level and site-level data are distinguishable; unknown data are not presented as confirmed.  
**Traceability:** F01; S01–S06.

### FR-002 — User roles and access
**Requirement:** The system shall support user roles and access rights according to responsibilities.  
**Acceptance:** restricted actions are unavailable to unauthorised roles; significant changes identify the user; access can be limited by role.  
**Traceability:** F01, F15; S01–S06.

### FR-003 — Stream and event records
**Requirement:** The system shall support recording generation, consumption, loss, surplus, scrap, handover, and other relevant events.  
**Acceptance:** records support stream type, quantity, unit, time, site, and process; causes can be known, unknown, or assumed; records can link to product, batch, shift, or equipment where relevant; inapplicable fields are not required.  
**Traceability:** F02; S01–S06.

### FR-004 — Data provenance and reliability
**Requirement:** The system shall distinguish measurements, documented data, user statements, estimates, and assumptions.  
**Acceptance:** key values can retain their source and acquisition method; estimates are labelled; missing data can remain unknown; reports preserve provenance labels.  
**Traceability:** F02, F04, F06; S01–S06.

### FR-005 — Units and periods
**Requirement:** The system shall support quantities in appropriate units and comparisons across time periods.  
**Acceptance:** every quantity has a unit; conversion occurs only under a valid rule; incompatible units or periods trigger a warning; reports show unit and period.  
**Traceability:** F02, F04; S01–S06.

### FR-006 — Documents and evidence
**Requirement:** Records shall be linkable to photographs, bills, measurements, declarations, quotations, and confirmations.  
**Acceptance:** evidence is linked to a record/case; date and context are retained; missing evidence is not represented as present; users can identify conclusions relying on evidence.  
**Traceability:** F02, F07–F09, F12; S01–S06.

### FR-007 — Change history
**Requirement:** The system shall preserve the history of significant data and decision changes.  
**Acceptance:** previous and new values are available; user and time are recorded; corrections do not erase prior state; authorised users can access history.  
**Traceability:** F02, F15; S01–S06.

### FR-008 — Product and material catalogue
**Requirement:** The system shall support consistent descriptions of products, raw materials, semi-finished products, packaging, and other materials.  
**Acceptance:** an item has a name, category, composition/material, and relevant properties; allergens, animal-origin ingredients, and contamination can be recorded where relevant; classification can be provisional or confirmed; missing important data are visible.  
**Traceability:** F03; S01–S04.

### FR-009 — Batches and traceability
**Requirement:** The system shall link relevant products and materials to batches, generation time, handling, and destination.  
**Acceptance:** batches link to inputs and resulting products/remnants where data exist; status changes and handovers are recorded; unknown traceability links are shown as gaps; batch history can be reviewed.  
**Traceability:** F02, F03, F07, F11; S01–S03.

### FR-010 — Safety and quality control gates
**Requirement:** Before recommending action for food, semi-finished products, or materials with safety restrictions, the system shall check data sufficiency and relevant control points.  
**Acceptance:** relevant checks for composition, allergens, time, temperature, storage, and traceability are displayed; missing critical data prevent an option from being presented as confirmed/approved; the system does not certify food safety or replace HACCP responsibility; responsible-person approval can be recorded.  
**Traceability:** F07; S01–S03.

### FR-011 — Regulatory status and permissibility
**Requirement:** The system shall distinguish product, food, potential by-product, waste, and unknown status and identify required legal checks.  
**Acceptance:** status can be unknown, provisional, or confirmed through the appropriate process; AI assessment is not final legal classification; obligations, permits, and open checks are displayed for a proposed route; operator checks include source and date.  
**Traceability:** F07, F09; S01–S04.

### FR-012 — Knowledge sources and currency
**Requirement:** Important technical, market, and regulatory claims shall be linked to a source, verification date, and reliability status.  
**Acceptance:** sources can be opened; verification date/currency is displayed when known; outdated or unverified data are labelled; missing sources are not concealed by confident claims.  
**Traceability:** F07–F09, F14; S01–S06.

### FR-013 — Cause and deviation analysis
**Requirement:** The system shall analyse available data to identify patterns and possible causes of losses or excessive consumption.  
**Acceptance:** data can be linked by product, process, site, shift, time, and equipment; unconfirmed causes are labelled hypotheses; supporting and contradicting evidence is shown; correlation is not presented as causation.  
**Traceability:** F05, F06; S01–S06.

### FR-014 — Prevention proposals
**Requirement:** The system shall propose measures to prevent or reduce losses before focusing on handling waste already generated.  
**Acceptance:** proposals link to an identified problem/pattern; rationale, expected effect, effort/cost, and risk are shown where known; expected and achieved outcomes are separate; the system does not automatically change production, recipes, or equipment.  
**Traceability:** F05; S01–S06.

### FR-015 — Measure tracking
**Requirement:** The system shall track approved preventive and corrective measures and their effects.  
**Acceptance:** a measure has description, owner, date, and status; baseline and follow-up values can be recorded; comparisons account for period and production volume where possible; unverified measures are not marked successful.  
**Traceability:** F05, F12; S01–S06.

### FR-016 — Research into handling routes
**Requirement:** The system shall investigate prevention, reuse, donation, sale, recycling, processing, or other routes appropriate to the material.  
**Acceptance:** options match known composition, quantity, condition, and status; unverified options are labelled; technical feasibility is not presented as legal permission; reasons for rejecting an option can be recorded.  
**Traceability:** F08; S01–S04.

### FR-017 — Partner discovery and verification
**Requirement:** The system shall support finding potential recipients, buyers, collectors, operators, and professional service providers.  
**Acceptance:** partner profiles can include accepted materials, location, quantity conditions, contact, and source; regulated permits are shown as verified only with evidence; unverified partners are not marked approved; latest verification date is visible.  
**Traceability:** F09, F14; S01, S04.

### FR-018 — Option comparison
**Requirement:** The system shall compare feasible options using relevant criteria.  
**Acceptance:** comparison covers applicable safety, legality, cost, revenue/savings, logistics, timing, capacity, and impact; assumptions and unknowns are shown; ranking is explained; an option that fails a mandatory gate cannot be presented as approved/recommended.  
**Traceability:** F10; S01–S06.

### FR-019 — Explained recommendation
**Requirement:** The system shall present recommendations with evidence, assumptions, limitations, confidence, and next steps.  
**Acceptance:** rationale and alternatives are shown; facts are separated from estimates; missing checks are listed; the system can conclude that there is insufficient information to recommend.  
**Traceability:** F06, F10; S01–S06.

### FR-020 — Decision approval
**Requirement:** Business decisions shall remain under the control of an authorised user.  
**Acceptance:** users can accept, reject, or defer recommendations; decision, user, time, and rationale can be recorded; rejection does not erase analysis; the system does not execute consequential actions merely because it proposed them.  
**Traceability:** F10, F11, F15; S01–S06.

### FR-021 — Tasks and checklists
**Requirement:** Approved measures shall be convertible into tasks with an owner, due date, and status.  
**Acceptance:** tasks link to a case/measure/decision; statuses distinguish planned, in progress, completed, and blocked; blockers and reasons can be recorded; task completion does not automatically mean the expected outcome occurred.  
**Traceability:** F11; S01–S06.

### FR-022 — Handover and execution
**Requirement:** The system shall record execution of an approved route and actual material handover to an external participant.  
**Acceptance:** records include date, quantity, unit, recipient/operator, and evidence where available; rejected quantities are separate; handover is not complete without confirmation/evidence; VIŠAK does not physically collect, transport, or process materials.  
**Traceability:** F11, F12; S01, S04.

### FR-023 — Actual outcomes and finances
**Requirement:** The system shall record actual quantities, costs, revenue, and estimated benefits separately.  
**Acceptance:** actual costs/revenue can have supporting evidence; estimated savings remain labelled estimates; planned and actual outcomes can be compared; unknown financial results are not treated as zero.  
**Traceability:** F04, F12; S01–S06.

### FR-024 — Reports and indicators
**Requirement:** The system shall provide views of losses, resources, measures, and outcomes by time and organisational dimensions.  
**Acceptance:** reports show quantities, costs, causes, and statuses; each indicator has a basis/formula, unit, and period; incomplete or incomparable data trigger warnings; filtering by site, category, and period is possible.  
**Traceability:** F13; S01–S06.

### FR-025 — Knowledge base and solution catalogue
**Requirement:** The system shall maintain structured knowledge about materials, technologies, procedures, restrictions, and partners.  
**Acceptance:** records have category, description, source, and verification date where available; technical conditions link to materials/routes; unverified information is separated; updates do not alter evidence used in past decisions.  
**Traceability:** F14; S01–S06.

### FR-026 — Confidentiality and data access
**Requirement:** The system shall manage access to business and personal data by role and approved purpose.  
**Acceptance:** users access only authorised data; partner contacts are not automatically public; export/sharing is restricted; users can see basic information about what is shared and with whom.  
**Traceability:** F15; S01–S06.

### FR-027 — External data import and connections
**Requirement:** The system shall accept external data when an integration is available and authorised.  
**Acceptance:** imported data retain source and import time; failed/partial imports are visible; basic unit and required-field consistency is checked; manual and imported data can be distinguished.  
**Traceability:** F16; S01, S05, S06.

## 3. Scenario-specific requirements

### FR-028 — Unsold product analysis
**Requirement:** The system shall connect production, sales, and remaining quantities to identify surplus patterns.  
**Acceptance:** produced, sold, and remaining quantities can be reviewed for the same product/period; recurring surplus is identified by day, shift, product, or site when data exist; production proposals show stockout risk; plans are not changed automatically.  
**Traceability:** S01; F05, F06.

### FR-029 — Dough remnants and non-conforming products
**Requirement:** The system shall record dough remnants and non-conforming products by composition, process stage, time, and reason.  
**Acceptance:** different streams are recorded separately; internal rework is shown only with an approved relevant procedure; unknown conditions trigger a warning/professional review; causes can be analysed across batches and shifts.  
**Traceability:** S02; F02, F03, F07.

### FR-030 — Pastry semi-finished products
**Requirement:** The system shall maintain separate records for creams, fillings, and other perishable semi-finished products, including composition, allergens, time, and storage conditions.  
**Acceptance:** different recipes/batches are not automatically combined; reuse is not proposed without relevant data and an approved procedure; missing critical data prevent presentation as safe/approved; surplus frequency and cost can be analysed.  
**Traceability:** S03; F02, F03, F07.

### FR-031 — Packaging and material separation
**Requirement:** The system shall support material separation by type, cleanliness, contamination, and acceptance conditions.  
**Acceptance:** main streams are recorded separately; contamination and mixing can be recorded; operator conditions link to the stream; known mismatches with acceptance conditions trigger a warning.  
**Traceability:** S04; F03, F07, F09.

### FR-032 — Energy and water analysis
**Requirement:** The system shall analyse energy and water use in relation to time, production volume, and production mix.  
**Acceptance:** consumption can be entered from bills or readings; indicators show basis and period; observed deviations are distinguished from confirmed causes; proposed measures show assumptions, possible costs, and need for professional review.  
**Traceability:** S05; F04, F06, F12.

### FR-033 — Equipment and breakdown register
**Requirement:** The system shall record equipment, breakdowns, maintenance, downtime, and related losses.  
**Acceptance:** failures link to equipment and downtime period; affected products/batches and scrap are recorded; confirmed costs are separate from estimated lost sales; history shows recurrence.  
**Traceability:** S06; F02, F04, F06.

### FR-034 — Maintenance tracking
**Requirement:** The system shall support preventive-maintenance planning and recurring-failure analysis.  
**Acceptance:** plans, owners, service providers, and outcomes are recorded; delayed/missed maintenance can be flagged; recurrence after intervention can be identified; the system does not diagnose technical faults or approve unsafe repairs.  
**Traceability:** S06; F05, F06, F11.

## 4. Dependencies and control gates

- FR-010 and FR-011 are prerequisites for relevant recommendations in S01–S04.
- FR-004 and FR-005 underpin reliable calculations and reports.
- FR-013 and FR-014 connect records with prevention.
- FR-017 and FR-018 depend on current, verifiable partner and acceptance-condition data.
- FR-020 preserves the boundary between system recommendation and business decision.
- FR-022 and FR-023 distinguish planned execution from actual outcomes.

## 5. Open questions and boundaries

This version does not define:
- priorities or MVP;
- exact mandatory fields for each record type;
- detailed classification rules for all materials;
- specific data sources and integrations;
- algorithms, formulas, and thresholds;
- legal status and availability of each handling route;
- partner-verification model and frequency;
- final role matrix;
- non-functional requirements, architecture, technology, or interface;
- business model.

## 6. Requirements change rules

- Every requirement has a unique ID.
- Existing IDs must not silently change meaning; significant changes are documented.
- Every new requirement must trace to a functional area, scenario, regulatory obligation, or validated need.
- Duplicates are consolidated while preserving traceability.
- A requirement without verifiable acceptance criteria is not ready for approval.
- Priorities are assigned only after value, risk, dependencies, and feasibility are assessed.

## 7. Proposed next step

Perform a coverage review: verify that every scenario step maps to a requirement, all functional areas F01–F16 have justified coverage, and no duplicates or gaps remain. Then elaborate non-functional requirements and only afterwards begin prioritisation.
