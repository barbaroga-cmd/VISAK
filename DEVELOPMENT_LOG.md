# VIŠAK — Development Log

## 2026-12-25 — Repository foundation
- Confirmed repository: barbaroga-cmd/VISAK.
- Confirmed GitHub app access with push permission.
- Confirmed repository slug uses ASCII VISAK; product/documentation name remains VIŠAK.
- Added initial bilingual project charter, research baseline, product concept, and governance documents.
- Added project state and development/decision logs.
- No MVP, technology stack, or production implementation approved.

## 2026-12-25 — Research preparation
- Added bilingual research plan, interview guide, individual interview record templates, and consolidated findings registers.
- The record template separates participant statements, direct observations, reviewed documents/data, researcher interpretations, and hypotheses.
- The findings register defines evidence-status labels, source traceability, segment comparison, qualitative prioritisation, and separate verification of operational/legal claims.
- No interviews have been conducted; these documents are research preparation, not research findings.

## 2026-12-25 — Remote research participation materials
- Added bilingual first-contact email templates and email questionnaire.
- Added bilingual remote research operations protocol.
- Defined response statuses, limited reminders, partial-response handling, respondent IDs, separation of contact details from research records, evidence classification, and quality limitations.
- No real-world pilot or fieldwork has been conducted.

## 2026-12-25 — Regulatory and safety framework
- Created bilingual initial regulatory and safety framework documents.
- Covered material status and by-product criteria, waste-management permits and roles, food safety/HACCP and traceability, animal-feed/veterinary constraints, packaging and special waste streams, resource-efficiency safety, personal/business data protection, recommendation checkpoints, and unresolved legal verification tasks.
- These documents are research baselines, not legal advice or final compliance sign-off.

## 2026-12-25 — Functional map
- Created Serbian and English functional map documents.
- Established product purpose and boundaries, separated VIŠAK responsibilities from user/expert and external-operator responsibilities, detailed the three product layers, defined 16 functional capability areas (F01–F16), a logical workflow, conceptual data entities, evidence discipline, recommendation gates, open decisions, and minimum acceptance criteria for future requirements.
- No MVP, technology stack, or implementation scope was approved.

## 2026-12-25 — End-to-end user scenarios
- Created docs/USER_SCENARIOS_SR.md and docs/USER_SCENARIOS_EN.md.
- Defined six initial scenarios: unsold bakery products; dough remnants and non-conforming products; pastry creams/fillings/semi-finished products; packaging and other materials; excessive energy/water consumption; equipment failures and downtime.
- Each scenario describes trigger/context, required information, workflow, safety/regulatory and responsibility boundaries, exceptions/risks, and success criteria.
- Added common cross-scenario capabilities and open questions.
- Scenarios are illustrative working models, not field-validated findings.

## 2026-12-25 — Functional requirements specification
- Created docs/FUNCTIONAL_REQUIREMENTS_SR.md and docs/FUNCTIONAL_REQUIREMENTS_EN.md.
- Defined 34 candidate functional requirements (FR-001–FR-034): 27 shared capabilities and 7 scenario-specific requirements.
- Added verifiable acceptance criteria and traceability to functional areas and user scenarios.
- Identified cross-requirement dependencies and safety/regulatory control gates.
- Explicitly left priorities, MVP, implementation, architecture, technology, and integrations undecided.
- Updated README and PROJECT_STATE.
- Requirements are a working baseline for coverage review, not approved implementation commitments.

## 2026-12-25 — Functional requirements coverage review
- Created docs/REQUIREMENTS_COVERAGE_REVIEW_SR.md and docs/REQUIREMENTS_COVERAGE_REVIEW_EN.md.
- Checked traceability across functional areas F01–F16, scenarios S01–S06, and requirements FR-001–FR-034.
- Confirmed every functional area and scenario has linked requirements; no direct duplicate requiring immediate removal was found.
- Recorded eight refinement areas: multi-site quantity pooling; equipment intervention economics; reminders/re-verification; business-data isolation/sharing; energy/water savings verification; partner traceability across scenarios; regulatory rule versioning; perishable semi-finished-product control criteria.
- Reviewed acceptance-criteria testability and regulatory/safety boundaries.
- Updated README and PROJECT_STATE.
- Review is documentary and does not validate market demand, field processes, or legal compliance.
- Functional requirements remain version 0.1; proposed refinements are not yet applied or approved.


## 2026-12-25 — Functional requirements refinement v0.2
- Refined the Serbian and English functional requirements specifications, preserving FR-001–FR-034 and adding FR-035–FR-038.
- Expanded partner discovery/verification traceability to scenarios S01–S06.
- Strengthened financial outcome and energy/water savings verification criteria.
- Strengthened business-data isolation and controlled sharing requirements.
- Added explicit perishable semi-finished-product time-temperature event, interruption, responsible-person, and versioned-procedure controls.
- Added requirements for compatible quantity pooling, economic comparison of equipment interventions, reminders/re-verification, and regulatory rule versioning/change impact.
- Updated the bilingual coverage review with a follow-up assessment of all eight findings G-01–G-08.
- Updated README and PROJECT_STATE.
- The 38 requirements remain candidates for validation; this work does not approve an MVP, technology, architecture, or implementation.
- Documentary coverage does not establish field validity, technical feasibility, or legal sufficiency.


## 2026-12-25 — Non-functional requirements specification v0.1
- Created docs/NON_FUNCTIONAL_REQUIREMENTS_SR.md and docs/NON_FUNCTIONAL_REQUIREMENTS_EN.md.
- Defined 24 candidate non-functional requirements (NFR-001–NFR-024), covering data isolation, authentication, authorisation, encryption, secrets, security logging, privacy, retention, data integrity, backups/recovery, availability, performance, mobile usability, accessibility, Serbian localisation, calculation reliability, AI reliability, safe failure, maintainability, extensibility/integrations, monitoring, operating-cost control, compliance change management, and data portability.
- Added traceability to functional requirements and capability areas, dependencies, open decisions, and readiness criteria.
- Numeric targets dependent on workload, risk, resources, or technology were deliberately left open rather than invented.
- No technology, architecture, hosting provider, certification, MVP, or production implementation was selected or approved.
- Updated README and PROJECT_STATE.
- The NFR specification remains a working candidate and requires coverage, testability, and joint functional/non-functional review.


## 2026-12-25 — Non-functional requirements coverage review
- Created docs/NFR_COVERAGE_REVIEW_SR.md and docs/NFR_COVERAGE_REVIEW_EN.md.
- Reviewed NFR-001–NFR-024 against FR-001–FR-038, scenarios S01–S06, capability areas F01–F16, and the regulatory/safety framework.
- Confirmed that the main non-functional quality domains are represented; no major new requirement category or direct duplicate is currently indicated.
- Recorded 11 refinement findings NFR-C01–NFR-C11 covering cross-business aggregation privacy, significant-event history, security incidents, import/retry integrity, backup and recovery scope, AI-process security, mobile interruption handling, data lifecycle, practical accessibility, decision traceability, and verification evidence.
- Recommended refining existing NFR IDs for version 0.2 rather than expanding the list without need.
- Updated README and PROJECT_STATE. The review remains documentary and does not establish legal compliance, security, field validity, or technical feasibility.


## 2026-12-25 — Non-functional requirements refinement v0.2
- Refined docs/NON_FUNCTIONAL_REQUIREMENTS_SR.md and docs/NON_FUNCTIONAL_REQUIREMENTS_EN.md, preserving all 24 existing requirement IDs (NFR-001–NFR-024).
- Incorporated the 11 coverage-review findings NFR-C01–NFR-C11 into the relevant acceptance criteria.
- Strengthened controls for cross-business aggregation privacy, business-event history, security-incident response, duplicate/retry integrity, backup scope and isolated recovery, AI input/context/output security, weak-connectivity and unknown action states, mobile error prevention, decision reconstruction, and retention/deletion/export lifecycle.
- Added verification-evidence methods and a minimum critical verification checklist; numeric thresholds and technology-dependent targets remain open.
- No technology, architecture, provider, MVP, or production implementation was selected or approved.
- Updated README and PROJECT_STATE; Serbian and English specifications are maintained as separate, aligned documents.


## 2026-12-25 — Integrated FR/NFR review

- Completed a joint documentary review of FR-001–FR-038 and NFR-001–NFR-024 against F01–F16, S01–S06, and the regulatory/safety framework.
- Confirmed traceability across all capability areas and scenarios; no additional general NFR category or broad requirement expansion was justified.
- Clarified FR-035 so pooled-quantity coordination does not expose participant-level business data by default and does not imply VIŠAK assumes ownership, contractual responsibility, or operator duties.
- Clarified FR-037 so re-verification reminders do not imply continuous monitoring or guaranteed detection of external changes.
- Clarified FR-022 to distinguish reported/unverified handovers from evidence-confirmed handovers.
- Removed duplicate retry/duplicate-control wording from NFR-020 and referenced NFR-009/NFR-011 as the controlling requirements.
- Added the integrated findings to the existing bilingual functional requirements coverage review; no new document series was created.
- Remaining work is limited to concrete critical test scenarios and resolution of ambiguities that block them. No technology, architecture, MVP, or implementation approval was made.
- Review remains documentary; it does not establish field validity, legal compliance, technical feasibility, or operational security.

## 2026-12-25 — Single-bakery direction and first working prototype

- Accepted the individual bakery/pastry business as the product's operating unit. Cross-business networks, pooled quantities, joint coordination, and exchange of business data are out of scope.
- Revised FR-035 in Serbian and English: it now covers optional analysis across locations belonging to the same business only.
- Revised NFR-001 in Serbian and English to remove cross-business collaboration assumptions and explicitly prohibit access to independent businesses' data.
- Added the first mobile-friendly working prototype at `prototype/index.html`.
- The prototype supports individual loss records, quantity and unit-cost calculation, category breakdown, simple evidence-based signals from entered records, local browser persistence, and CSV export.
- Prototype limitation: data are stored only in the current browser/device. This is not production-grade storage, secure multi-user access, backup, or cross-device synchronisation.
- Next work is hands-on testing and improvement of this concrete workflow, not expansion of documentation or cross-business capabilities.


## 2026-12-26 — VIŠAK 2.0 implementation baseline
- Replaced the root application entry point with a mobile-first local workspace for dashboard, Otpis/Otpad records, catalogue, initial knowledge guidance, derived insights, reports, CSV export and JSON backup/restore.
- Added PWA manifest, service worker and SVG app icon.
- Added a new local data key and a non-destructive migration path from the two known legacy localStorage keys.
- JSON import is additive and skips duplicate record IDs; existing records are not overwritten.
- Updated README and PROJECT_STATE to distinguish the implemented local baseline from capabilities that remain future work.
- Static syntax checks passed for the application JavaScript and service worker; the manifest passed JSON parsing.
- Real-device behaviour, Cloudflare deployment, offline lifecycle and migration with the user's existing local data remain to be verified.
