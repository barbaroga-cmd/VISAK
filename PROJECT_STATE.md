# VIŠAK — Project State

**Last updated:** 2026-12-26  
**Project name:** VIŠAK  
**Repository:** barbaroga-cmd/VISAK  
**Phase:** VIŠAK 2.0 — first functional local application baseline

## Current position
- Bilingual project foundation and research preparation materials established.
- Initial scope: Serbian bakeries and pastry businesses.
- Product concept: Intelligence + Operational Tools + Knowledge & Research.
- Initial regulatory and safety framework created in Serbian and English.
- Functional map established with 16 capability areas (F01–F16).
- Six initial end-to-end user scenarios created in Serbian and English.
- Functional requirements specification refined to version 0.2 in Serbian and English, with 38 candidate requirements (FR-001–FR-038), acceptance criteria, and expanded traceability.
- Functional requirements coverage review updated to version 0.2 in Serbian and English; all eight findings G-01–G-08 have been addressed at the documentary requirement level.
- Non-functional requirements specification refined to v0.2 in Serbian and English, preserving 24 candidate requirements (NFR-001–NFR-024) and incorporating justified findings NFR-C01–NFR-C11.
- NFR coverage review v0.1 created in Serbian and English; 11 refinement findings (NFR-C01–NFR-C11) incorporated into NFR v0.2.
- Integrated FR/NFR review completed in the existing bilingual functional coverage review; targeted clarifications made to FR-022, FR-035, FR-037, and NFR-020. No new general requirement category was justified.

## Confirmed boundaries
- Digital system only; no physical collection, transport, or processing.
- Prevention and value recovery are both in scope.
- Safety, traceability, and legal compliance are mandatory constraints.
- Market demand and willingness to pay are not validated.
- No field interviews or pilot have been completed; scenarios are working models, not observed evidence.
- Candidate functional requirements are not approved implementation commitments.

## Core functional documentation
- Functional map: docs/FUNCTIONAL_MAP_SR.md and docs/FUNCTIONAL_MAP_EN.md.
- End-to-end user scenarios: docs/USER_SCENARIOS_SR.md and docs/USER_SCENARIOS_EN.md.
- Functional requirements: docs/FUNCTIONAL_REQUIREMENTS_SR.md and docs/FUNCTIONAL_REQUIREMENTS_EN.md.
- Requirements coverage review: docs/REQUIREMENTS_COVERAGE_REVIEW_SR.md and docs/REQUIREMENTS_COVERAGE_REVIEW_EN.md.
- Non-functional requirements: docs/NON_FUNCTIONAL_REQUIREMENTS_SR.md and docs/NON_FUNCTIONAL_REQUIREMENTS_EN.md.
- NFR coverage review: docs/NFR_COVERAGE_REVIEW_SR.md and docs/NFR_COVERAGE_REVIEW_EN.md.
- Regulatory and safety framework: docs/REGULATORY_AND_SAFETY_FRAMEWORK_SR.md and docs/REGULATORY_AND_SAFETY_FRAMEWORK_EN.md.

## Coverage review result
- All 16 functional areas F01–F16 have at least one linked requirement.
- All six scenarios S01–S06 have linked requirements.
- No direct duplicate requiring immediate removal was identified.
- Eight refinement areas were recorded: pooled quantities across sites; economic comparison of equipment interventions; reminders and re-verification; business-data isolation and sharing controls; energy/water savings measurement; partner traceability across scenarios; regulatory-rule versioning; and perishable semi-finished-product criteria.
- Coverage is documentary only; it does not establish field validity or legal compliance.
- Version 0.2 contains 38 candidate requirements. The eight refinement findings have been addressed in the requirement text; technical, field, and legal validation remain outstanding.

## Functional requirements status
- 38 candidate requirements identified: FR-001–FR-027 shared capabilities, FR-028–FR-034 scenario-specific capabilities, and FR-035–FR-038 additional cross-cutting capabilities.
- Each requirement includes a statement, acceptance criteria, and traceability to functional areas/scenarios.
- Dependencies and mandatory safety/regulatory gates are identified.
- No priority, MVP assignment, or implementation approval has been made.
- A further testability review is needed alongside the non-functional requirements and before any implementation approval.

## Non-functional requirements status
- 24 candidate requirements (NFR-001–NFR-024) refined to version 0.2 in Serbian and English.
- Existing requirement IDs were preserved; acceptance criteria were expanded for controlled cross-business aggregation, significant-event history, incident response, duplicate/retry handling, complete backup and isolated recovery, AI input/output safeguards, weak-connectivity states, accessibility/error prevention, decision reconstruction, and retention/export lifecycle.
- Coverage includes business-data isolation, authentication, authorisation, encryption, secrets, event logging, privacy, retention, integrity, backups/recovery, availability, performance, mobile usability, accessibility, localisation, calculation reliability, AI reliability, safe failure, maintainability, integrations, monitoring, cost control, compliance change management, and portability.
- Added verification-evidence methods (test, inspection, demonstration, simulation, record review, and procedure review) and minimum critical verification coverage.
- Numeric targets, technology, architecture, certification, hosting, and MVP remain undecided.
- This is a working specification, not a security certification or implementation approval.

## NFR coverage review result
- The 24 candidate NFRs cover the main quality domains; no major new NFR category is currently required.
- The review checked FR-001–FR-038, scenarios S01–S06, and the regulatory/safety framework.
- Eleven refinement findings NFR-C01–NFR-C11 were incorporated into NFR v0.2, covering cross-business aggregation privacy, significant-event history, security incidents, import/retry integrity, backup and recovery scope, AI-process security, mobile interruption handling, data lifecycle, practical accessibility, decision traceability, and verification evidence.
- No direct duplicate among NFR-001–NFR-024 requires immediate removal.
- The review is documentary and does not establish security, legal compliance, field validity, or technical feasibility.

## Next priorities
1. Define a limited set of critical test scenarios for data isolation and pooled quantities, safety/legal gates, evidence and decision traceability, recovery, interrupted mobile actions, and AI reliability.
2. Resolve only ambiguities that block those scenarios; do not add general requirements or documents without a demonstrated need.
3. After the critical scenarios are sufficiently clear, assess value, risk, dependencies, feasibility, and possible implementation priorities. MVP and technology remain undecided.

## Not yet approved
- MVP scope.
- Technology stack or PWA decision.
- Pricing and revenue model.
- Integrations.
- Production implementation.

## Evidence and status discipline
Research instruments, scenarios, requirements, and coverage review are preparatory artefacts. No participant responses, field validation, operational pilot, or market-demand proof have been collected. Scenario examples must not be presented as verified market facts. Legal and safety requirements require case-specific and current professional verification.


## Current product direction — accepted 2026-12-25
- The operating unit is one independent bakery/pastry business using VIŠAK for its own problems and data.
- Cross-business networks, pooled quantities, joint coordination, and exchange of business data are outside the product scope.
- External service providers may be researched as options for an individual business; they are not system participants or a prerequisite for usefulness.
- FR-035 now concerns analysis across locations belonging to the same business only.
- The first working prototype is `prototype/index.html`: a mobile-friendly loss ledger with local persistence, cost calculation, category breakdown, basic signals, and CSV export.
- Prototype data remain in the current browser/device. This is an experimental local prototype, not secure multi-user or production storage.
- Immediate development focus: test the first workflow, identify practical friction, and improve the tool based on actual use. Avoid creating further documents unless they directly enable implementation or verification.


## Implementation baseline — 2026-12-26

- User authorised autonomous creation of the complete VIŠAK application, including visual direction and functional choices.
- Root `index.html` now contains the VIŠAK 2.0 mobile-first workspace: dashboard, Otpis/Otpad entry, record history with search/filter/edit/delete, product/material catalogue, initial knowledge and safety guidance, derived signals, reports, CSV export, JSON backup and additive import.
- PWA shell added: `manifest.webmanifest`, `sw.js`, and `icon.svg`.
- Local data key: `visak-v2-ledger`. Migration reads legacy keys `visak-ledger-v2` and `visak-radni-counts`; legacy keys are not deleted.
- Import validates the backup shape, skips duplicate IDs, and never overwrites existing records.
- JavaScript syntax was checked after the first implementation. Browser/device workflow, offline behaviour, legacy migration against real user data, and deployment rendering still require practical verification.
- Current version is local-first and single-device. It does not provide cloud sync, accounts, multi-user access, remote backup, barcode-to-product matching, image attachment storage, AI classification, or legally validated recommendations.
- The former `prototype/index.html` remains preserved as a historical prototype.
- Next priority: verify the live Cloudflare Pages deployment on the user's Android phone; test record creation/edit/delete, JSON export/import, legacy migration and offline reload before adding advanced capabilities.
