# VIŠAK — Functional Requirements Coverage Review

**Version:** 0.2  
**Date:** 2026-12-25  
**Status:** Initial review and follow-up assessment of functional requirements v0.2; documentary review, not implementation approval.

## 1. Purpose and scope

This review checked consistency across:
- `FUNCTIONAL_MAP_EN.md` — functional areas F01–F16;
- `USER_SCENARIOS_EN.md` — scenarios S01–S06;
- `FUNCTIONAL_REQUIREMENTS_EN.md` — requirements FR-001–FR-034.

The `REGULATORY_AND_SAFETY_FRAMEWORK_EN.md` was also reviewed to check whether key safety and regulatory boundaries are reflected in the requirements.

This is an internal documentation review. It is not field validation, legal advice, technical testing, or proof of market demand.

## 2. Summary of findings

- All 16 functional areas F01–F16 have at least one explicitly linked functional requirement.
- All six scenarios S01–S06 have explicitly linked requirements.
- A coherent foundation exists for records, data provenance, classification, analysis, prevention, safety/regulatory checks, option comparison, approval, and outcome tracking.
- No entire functional area was found to have zero requirement coverage.
- Gaps remain in the detailed coverage of some scenario steps, and some acceptance criteria are too broad to be directly testable.
- The most important refinements concern: pooling quantities across sites/businesses; comparing equipment interventions; reminders and re-verification dates for partners/regulations; stronger separation of business data; and more precise measurement of energy and water savings.

**Conclusion:** The documentation has good initial coverage, but the specification should not be baselined or implemented without targeted refinement and a formal review of acceptance criteria.

## 3. Coverage of functional areas F01–F16

| Area | Linked requirements | Assessment |
|---|---|---|
| F01 Business profile and context | FR-001, FR-002 | Covered |
| F02 Stream and event records | FR-003–FR-007, FR-009 | Covered |
| F03 Material catalogue and classification | FR-008, FR-009 | Covered |
| F04 Measurement, calculations, and economics | FR-004, FR-005, FR-023, FR-032, FR-033 | Covered; domain-specific refinement needed |
| F05 Loss prevention and reduction | FR-013–FR-015, FR-028, FR-034 | Covered |
| F06 Cause and deviation diagnostics | FR-004, FR-013, FR-019, FR-028, FR-032–FR-034 | Covered |
| F07 Regulatory, safety, and quality checks | FR-006, FR-009–FR-012 | Covered; control-gate application needs precision |
| F08 Research into routes and uses | FR-016 | Covered |
| F09 Partner discovery and assessment | FR-011, FR-012, FR-017 | Covered; operational follow-up is incomplete |
| F10 Option comparison and selection | FR-018–FR-020 | Covered |
| F11 Planning and execution | FR-009, FR-020–FR-022, FR-034 | Covered |
| F12 Outcome and impact tracking | FR-006, FR-015, FR-022, FR-023, FR-032 | Covered; outcome normalisation needs refinement |
| F13 Reporting and management review | FR-024 | Covered at a general level |
| F14 Knowledge base and research | FR-012, FR-017, FR-025 | Covered |
| F15 Users, data, and confidentiality | FR-002, FR-007, FR-020, FR-026 | Partially detailed; further elaboration needed |
| F16 External system connections | FR-027 | Covered at a general level |

“Covered” means at least one requirement is linked to the area; it does not mean every sub-capability in the functional map is fully specified.

## 4. Coverage of scenarios S01–S06

| Scenario | Main linked requirements | Assessment |
|---|---|---|
| S01 Unsold bread and bakery products | FR-001–FR-027, FR-028 | Good coverage of the core flow; refine sales/operational data and control deadlines |
| S02 Dough remnants and non-conforming products | FR-001–FR-026, FR-029 | Good classification, safety, and cause-analysis coverage; external routes/partners are not mapped explicitly enough |
| S03 Creams, fillings, and pastry semi-finished products | FR-001–FR-026, FR-030 | Good coverage; perishable-batch rules and storage conditions need more detailed criteria |
| S04 Packaging and other materials | FR-001–FR-027, FR-031 | Good coverage; pooling quantities across sites/businesses and logistics coordination are not explicit requirements |
| S05 Energy and water | FR-001–FR-027, FR-032 | Basic analysis is covered; measure comparison, normalisation, and savings verification need refinement |
| S06 Equipment failures and downtime | FR-001–FR-027, FR-033, FR-034 | Records and maintenance are covered; repair/replacement/backup-capacity selection is not sufficiently explicit |

Note: broad FR-001–FR-027 references in this table indicate shared requirements relevant to most scenarios, not that every one is mandatory in every individual case.

## 5. Gaps and recommended refinements

### G-01 — Pooling quantities and coordinating multiple sites
**Related:** S04, F09–F11, FR-017, FR-018, FR-021, FR-022.  
**Finding:** S04 proposes exploring pooled quantities from multiple sites, but there is no clear requirement for grouping compatible quantities, checking shared acceptance conditions, and coordinating timing/responsibilities.  
**Recommendation:** add a requirement for digitally grouping/matching quantities and offers across sites or independent users, while explicitly keeping VIŠAK outside physical collection, transport, and licensed-operator roles.  
**Status:** genuine gap in explicit specification.

### G-02 — Economic comparison of equipment interventions
**Related:** S06, F04–F06, F10–F12, FR-018, FR-023, FR-033, FR-034.  
**Finding:** the scenario calls for comparing repair, replacement, and backup capacity based on quotations, useful life, downtime cost, and risk. Existing requirements cover breakdown records and maintenance, but do not sufficiently define this decision.  
**Recommendation:** add or extend a requirement for comparing intervention options, including one-off and recurring costs, expected remaining life, repeat-failure risk, downtime cost, and explicit assumptions. The system must not diagnose faults or approve repairs.  
**Status:** genuine gap in explicit specification.

### G-03 — Reminders, deadlines, and re-verification
**Related:** F09, F11, F14, FR-012, FR-017, FR-021, FR-025.  
**Finding:** requirements retain verification dates and task due dates, but do not define reminders for expiry or repeat verification of permits, partners, acceptance conditions, quotations, or regulations.  
**Recommendation:** consider a requirement for validity periods, next-review dates, notifications, and “review due/outdated” status. A partner must not be assumed to remain verified merely because it was checked once.  
**Status:** operational usability and currency-control gap.

### G-04 — Separation of business data and sharing controls
**Related:** F15, FR-002, FR-026.  
**Finding:** FR-026 generally addresses access and sharing but does not explicitly require isolation of data between separate businesses/legal entities or define authorised partner sharing in sufficient detail.  
**Recommendation:** explicitly define data boundaries per business/account, site-level access, approval for sharing specific data, access revocation, and sharing history. Retention, deletion, backups, and incident handling also require non-functional/security elaboration.  
**Status:** functional-security gap; NFR elaboration is also required.

### G-05 — Measuring and verifying energy and water savings
**Related:** S05, F04, F06, F12, FR-023, FR-032.  
**Finding:** FR-032 covers consumption records and deviation analysis, but its criteria do not clearly require before/after comparison, normalisation for production volume and mix, tariffs and seasonal conditions, or separation of measured savings from projections.  
**Recommendation:** extend FR-032 and FR-023 with baseline, measurement period, normalisation factors, energy/water price, actual measure cost, measured change, and confidence level.  
**Status:** existing requirements are present but insufficiently precise.

### G-06 — Partners in scenarios S02/S03/S05/S06
**Related:** F09, FR-017; scenarios S02, S03, S05, S06.  
**Finding:** FR-017 is explicitly linked only to S01 and S04, although S02/S03 may need an external processor or specialist, and S05/S06 may need a service provider or qualified professional.  
**Recommendation:** extend FR-017 traceability to all scenarios where external participants are relevant; distinguish waste operators, material recipients, laboratories, consultants, and service providers. Not every scenario necessarily requires a partner.  
**Status:** primarily a traceability gap, with a possible need to broaden partner profiles.

### G-07 — Regulatory rules and versioning
**Related:** F07, F14, FR-011, FR-012, FR-025.  
**Finding:** sources and verification dates are covered, but it is not sufficiently defined how the version of a rule applicable at the time of a recommendation is retained, or how regulatory changes affect earlier active recommendations.  
**Recommendation:** require versioning of sources/rules, effective and expiry dates where known, change history, and identification of active recommendations that need re-checking. This must not be presented as automatic legal interpretation.  
**Status:** important regulatory reliability and auditability gap.

### G-08 — Precise criteria for perishable semi-finished products
**Related:** S03, F02, F03, F07, FR-009, FR-010, FR-030.  
**Finding:** FR-030 recognises composition, allergens, time, and storage conditions, but does not explicitly require critical time-temperature events, refrigeration interruptions, responsible-person approval, and the version of the approved procedure.  
**Recommendation:** elaborate material/process-specific mandatory fields and criteria. Do not introduce universal shelf-life or temperature thresholds without valid professional/regulatory sources.  
**Status:** acceptance-criteria refinement, not necessarily a new capability.

## 6. Overlaps and requirement grouping

No direct duplicate requiring immediate removal was identified. Some requirements are related but serve different purposes:
- FR-013 cause analysis and FR-019 explained recommendation — diagnosis and decision explanation are distinct.
- FR-014 prevention proposals and FR-015 measure tracking — proposing and measuring an intervention are separate stages.
- FR-021 tasks and FR-022 handover/execution — organising work is not the same as evidence of actual handover.
- FR-023 financial outcomes and FR-024 reports — recording outcomes differs from management presentation.

FR-006, FR-012, and FR-025 could later share a common evidence/knowledge model, but should not currently be merged: case attachments, claim sources, and structured knowledge-base records have different lifecycles.

## 7. Acceptance-criteria quality review

The criteria are generally useful as an initial description, but some use broad phrases such as “where relevant,” “basic consistency,” “appropriate check,” and “sufficient data.” These are acceptable in version 0.1 but must become explicit rules before testing.

For each such item, later define:
- the condition that triggers the check;
- mandatory data;
- expected system response;
- outcome when data are missing or conflicting;
- who can confirm the result;
- what is recorded in history.

Do not impose one universal set of fields for all materials. Mandatory fields must depend on material type, risk, and intended route.

## 8. Regulatory and safety review

Key boundaries from the regulatory framework are reflected in FR-010, FR-011, FR-012, FR-017, and FR-020:
- the system does not certify food safety;
- an AI assessment is not a final legal classification;
- operator permits and status must be verified with evidence;
- missing critical data must prevent an option from being presented as approved;
- business decisions and physical execution remain with responsible persons/external entities.

Regulatory rule versioning and stale-verification tracking should be strengthened (G-03 and G-07). This review does not verify the legal accuracy of the regulatory framework itself; a separate current professional review is required.

## 9. Recommended change package for version 0.2

1. Add a requirement for pooling/matching quantities and offers across multiple sites (G-01).
2. Add a requirement for economic comparison of equipment interventions (G-02).
3. Extend FR-017 to relevant external specialists and partners in S02/S03/S05/S06 (G-06).
4. Extend FR-032 and FR-023 for baselines, normalisation, and verification of actual savings (G-05).
5. Extend FR-026 for business-data isolation and controlled sharing (G-04).
6. Add deadlines and re-verification for partners, sources, and regulations (G-03/G-07).
7. Refine criteria for perishable semi-finished products (G-08).
8. Conduct a second testability review across all 34 requirements.

## 10. Decisions remaining open

This review does not decide:
- MVP or priorities;
- whether pooled quantities will be included in the first release;
- whether VIŠAK will mediate communications or only provide information;
- exact depth of energy and technical analysis;
- specific integrations;
- technology, architecture, or interface;
- business model and pricing.

## 11. Proposed next step

Apply justified changes to the functional requirements specification as version 0.2, retain stable IDs for existing requirements, add new IDs only for genuinely new capabilities, and repeat traceability and acceptance-criteria checks. Then proceed to a separate non-functional requirements specification.


## 10. Follow-up assessment after functional requirements v0.2

The refinement of `FUNCTIONAL_REQUIREMENTS_EN.md` version 0.2 addresses all eight findings G-01–G-08 from this review. Existing IDs FR-001–FR-034 were preserved; FR-035–FR-038 were added.

| Finding | Version 0.2 treatment | Documentary coverage status |
|---|---|---|
| G-01 Pooling quantities | New FR-035 | Addressed; pooling requires compatibility and separate participant approval |
| G-02 Equipment intervention economics | New FR-036 | Addressed; comparison does not replace professional diagnosis |
| G-03 Reminders and re-verification | New FR-037 | Addressed; exact reminder timing/mechanism remains for later elaboration |
| G-04 Data isolation and sharing | FR-026 expanded | Addressed at functional-requirement level; technical and organisational controls require NFR elaboration |
| G-05 Energy/water savings verification | FR-023 and FR-032 expanded | Addressed; validity depends on quality and comparability of actual data |
| G-06 Partners across scenarios | FR-017 expanded to S01–S06 | Addressed; partner roles are more explicitly differentiated |
| G-07 Regulatory rule versions | New FR-038 | Addressed; this is not automated legal interpretation |
| G-08 Perishable semi-finished products | FR-030 expanded | Addressed; no universal shelf-life/temperature values, with responsible-person approval and versioned procedure |

### Structure and traceability checks

- The specification contains 38 candidate requirements: FR-001–FR-038.
- Existing IDs FR-001–FR-034 have not been changed.
- New requirements trace to relevant functional areas and scenarios.
- FR-017 now explicitly covers partner roles in scenarios S01–S06.
- FR-035 requires compatibility checks and approval from every participant; it does not transfer physical logistics to VIŠAK.
- FR-036 keeps technical diagnosis and repair approval with qualified personnel.
- FR-026 establishes the functional boundary for business-data isolation and controlled sharing; concrete mechanisms, retention, deletion, backups, and incident handling belong in subsequent NFR elaboration.
- FR-023 and FR-032 distinguish estimated, projected, and measured benefits and require a basis for before/after comparison.
- FR-030 requires relevant time-temperature events, interruption records, a responsible person, and a procedure version; specific thresholds must come from valid professional/process sources.

### Remaining limitations

This review confirms that the identified gaps have been addressed in the requirement text. It does not confirm that the requirements have been validated in real bakeries, are implementable in a selected architecture, or are legally sufficient. The NFR specification must separately elaborate security, privacy, data isolation, availability, performance, reliability, backups, recovery, accessibility, maintainability, and interoperability.

**Conclusion:** Version 0.2 provides more complete documentary coverage of findings G-01–G-08 and is a stronger basis for elaborating non-functional requirements. It is not implementation approval or evidence of market/field validation.


## 12. Integrated review of functional and non-functional requirements

**Scope:** FR-001–FR-038, NFR-001–NFR-024, capability areas F01–F16, scenarios S01–S06, and the regulatory/safety framework. This is a documentary review, not software testing, legal assessment, security audit, or field validation.

### 12.1. Coverage result

- All 16 capability areas and all six scenarios have explicit links to functional requirements.
- Core functions have corresponding non-functional support: isolation and access (FR-002/026 ↔ NFR-001–008); integrity and history (FR-003–007/023–025 ↔ NFR-006/009–010/016); continuity and mobile use (FR-003/021/022/027 ↔ NFR-011–014); analytical reliability and controlled decisions (FR-010–020/030/038 ↔ NFR-016–018/023); integrations, maintenance, and export (FR-026–027 ↔ NFR-019–024).
- No major capability area without requirements was identified, and no new general NFR category is currently justified.
- The existing specifications are sufficient as a working basis for the next elaboration stage, but are not ready to be formally frozen or implemented.

### 12.2. Corrections made in this review

1. **FR-035 — privacy in pooled quantities:** aligned with FR-026 and NFR-001/NFR-007. Individual participant data are not visible to others by default; each participant approves the specific sharing scope; other participants receive only the minimum information needed for the shared purpose. VIŠAK does not assume ownership, contractual responsibility, or the physical/legal role of an operator.
2. **FR-037 — re-verification:** clarified that an external-source change can trigger an event only if the system actually receives or reliably registers it. Continuous monitoring of all laws, partners, or quotations is not promised.
3. **FR-022 — handover evidence:** reported/unverified status is separated from confirmed handover. An actual event can therefore be recorded before evidence is received without being falsely shown as confirmed.
4. **NFR-020 — integrations:** duplicate/retry rules already covered by NFR-009 and NFR-011 were removed. NFR-020 now focuses on access boundaries and data exchange.

### 12.3. Dependencies and control boundaries

- **Safety and legality are gates, not compensable scoring factors:** a favourable price or logistics cannot compensate for a failed mandatory safety or legal check.
- **AI analyses and proposes; an authorised person approves consequential actions.** An AI output, external document, or discovered partner is not by itself evidence, permission, or approval.
- **Data isolation also applies to search, reports, attachments, exports, AI context, and pooled quantities.** Aggregation must not indirectly reveal an individual business or its commercial patterns.
- **Data, evidence, and rules must remain reconstructible to the extent needed for a significant decision**, subject to minimisation, retention, and access controls.
- **An interruption or unknown outcome is not success.** A record may be reported/unverified/pending; a confirmed outcome requires appropriate evidence.
- **Mobile use is a basic usability condition**, but a mandatory offline mode has not been defined.

### 12.4. Remaining questions — without expanding the documentation set

These are not reasons to add new general requirements now; they should be resolved when concrete workflows and tests are prepared:

- define scenario-specific critical evidence and who may confirm it;
- define roles authorised to approve sharing, food/safety checks, and business decisions;
- determine how indirect disclosure risk is assessed for small aggregates;
- set measurable performance, availability, recovery, and cost targets only after workload and realistic resources are known;
- identify applicable evidence, professional checks, and current legal conditions for each material and handling route.

**Conclusion:** no new specification or general requirements are needed. Continue with the existing documents, elaborate concrete critical test scenarios, and only then assess priorities, feasibility, and the scope of the first implementation.