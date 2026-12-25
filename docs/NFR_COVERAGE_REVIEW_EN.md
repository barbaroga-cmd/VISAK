# VIŠAK — Non-Functional Requirements Coverage Review

**Version:** 0.1  
**Date:** 2026-12-25  
**Status:** Working coverage and quality review; recommendations for NFR refinement, not implementation approval.

## 1. Purpose and scope

This review checks whether candidate non-functional requirements NFR-001–NFR-024 adequately support:
- functional requirements FR-001–FR-038;
- user scenarios S01–S06;
- capability areas F01–F16;
- boundaries and control gates in the regulatory and safety framework.

The review considers thematic coverage, traceability, dependencies, risks, testability, and material gaps. It is not a legal review, security audit, field validation, technical architecture, or implementation approval.

## 2. Executive conclusion

**Conclusion:** NFR 0.1 covers the main quality domains and does not require major new requirement categories. However, several important operational controls are not explicit enough or are not sufficiently connected to the functional requirements.

The main areas for refinement are:
1. data protection and privacy when pooling quantities across businesses;
2. more complete records of decisions, approvals, handovers, and significant events;
3. handling of security incidents and suspected data compromise;
4. integrity during imports, retries, partial transfers, and connection interruptions;
5. coverage of attachments, history, and tenant isolation in backups and recovery;
6. security of AI processing when using external sources and business data;
7. mobile behaviour under weak connectivity and interruptions;
8. clearer interaction between retention, deletion, backups, and exports;
9. stronger traceability from NFRs to all relevant FRs and scenarios;
10. more concrete verification plans without prematurely setting numeric targets.

Recommendation: prepare NFR version 0.2 while preserving existing IDs NFR-001–NFR-024. Add new IDs only if a genuinely new obligation cannot be expressed clearly and testably within an existing requirement.

## 3. Functional-requirement coverage

Labels:
- **Good:** a relevant NFR exists and the relationship is sufficiently clear.
- **Partial:** the topic exists, but criteria or traceability are insufficient.
- **Weak/not explicit:** the functional requirement depends on a control that is not clearly stated.

| Functional requirements | Coverage | Relevant NFRs | Finding |
|---|---|---|---|
| FR-001–FR-002 — business profile, sites, roles and access | Good / partial | NFR-001–003, 013–015, 020 | More explicit linkage is needed between permissions, sites, and external participants. |
| FR-003–FR-007 — records, provenance, units, evidence and history | Good / partial | NFR-006, 008–010, 016, 024 | Scope of attachments, evidence records, and recovery needs clarification; event audit should be expanded. |
| FR-008–FR-009 — catalogue, composition and batch traceability | Good | NFR-009, 016–018, 023 | Preserve versions of data/rules used in previous decisions. |
| FR-010–FR-012 — safety/regulatory checks and sources | Good | NFR-017, 018, 023 | Explicit controls are needed for source reliability and external-content security. |
| FR-013–FR-016 — analysis, prevention and option research | Good | NFR-012, 016–019, 022 | AI and calculations are covered; safe behaviour with partial data needs testing. |
| FR-017–FR-020 — partners, comparison, recommendations and decisions | Good / partial | NFR-006, 016–018, 023 | Approval history and partner-status changes need clearer coverage; sharing controls must be tested. |
| FR-021–FR-024 — tasks, handover, outcomes and reports | Good / partial | NFR-006, 009–012, 016, 024 | Duplicate/retried actions, partial handovers, and evidence of completion need explicit controls. |
| FR-025–FR-027 — knowledge base, confidentiality and imports | Partial | NFR-001–010, 019–024 | Strengthen isolation in search/AI context, import security, and handling of duplicates/incomplete transfers. |
| FR-028–FR-029 — unsold products, dough remnants | Good | NFR-009, 016–018, 023 | Critical controls exist; scenario tests must verify unknown states and data provenance. |
| FR-030 — perishable pastry semi-finished products | Good | NFR-016–018, 023 | Time-temperature records, procedures, and approvals require focused tests. |
| FR-031 — packaging and materials | Good / partial | NFR-016–018, 020, 023 | Verify expiry of partner acceptance conditions and permits, and re-verification. |
| FR-032 — energy and water | Good | NFR-009, 012, 016–018 | Comparison and calculation reliability are covered; tests must verify input comparability. |
| FR-033–FR-034 — equipment, failures and maintenance | Good | NFR-009, 012, 016–019 | Technical diagnosis and qualified-person approval must remain distinct from AI assessment. |
| FR-035 — pooling compatible quantities | Partial | NFR-001, 003, 007, 017, 020, 024 | Explicit privacy, data-minimisation, and revocation criteria for aggregation are missing. |
| FR-036 — economic comparison of equipment interventions | Good | NFR-016–018, 022 | Test provenance of quotations, ranges, assumptions, and separation of estimates from facts. |
| FR-037–FR-038 — re-verification and regulatory-rule versions | Good / partial | NFR-017, 018, 021, 023 | Define behaviour when a check is overdue, a source is unavailable, or a change has not yet received expert interpretation. |

### General traceability finding

The NFR document contains FR references, but these are not yet a complete coverage matrix. Some NFRs list only part of the FR scope even though their rules apply more broadly. Version 0.2 should:
- expand links where a real dependency exists;
- avoid automatically linking every FR to every NFR;
- identify critical dependencies and control gates;
- preserve the distinction between functional behaviour and the quality/constraints governing that behaviour.

## 4. Coverage of scenarios S01–S06

| Scenario | NFR coverage | Additional verification needed |
|---|---|---|
| S01 — unsold bread and bakery products | Good | Protection of sales data, quantity reliability, food status, handover and outcome evidence. |
| S02 — dough remnants and non-conforming products | Good | Batch integrity, provenance, unknown conditions, and access to procedures. |
| S03 — creams, fillings and semi-finished products | Good, high risk | Time-temperature records, change history, unknown states, procedure version, and human approval. |
| S04 — packaging and other materials | Good / partial | Partner permits and conditions, data sharing, quantity pooling, re-verification, and handover evidence. |
| S05 — energy and water | Good | Accuracy of units, periods, baseline, normalisation, and financial calculations. |
| S06 — equipment failures and downtime | Good | Integrity of failure history, quotation provenance, expert review, access control, and record recovery. |

All scenarios have relevant NFR controls. However, concrete test cases are still needed to verify the complete flow from data entry through decision and execution to outcome evidence.

## 5. Findings and recommended refinements

### NFR-C01 — Privacy when pooling quantities across businesses
**Related:** FR-026, FR-035; NFR-001, 003, 007, 020, 024.  
**Finding:** Data isolation is defined, but the requirements do not clearly prevent disclosure of commercially sensitive information through aggregate quantities, patterns, locations, or small participant groups.  
**Recommendation:** Explicitly require data minimisation, separate approval by each participant, limits on visibility of individual contributions, revocation of sharing, and protection against inference about another business from aggregate views. Aggregation must not automatically imply public or mutual disclosure.

### NFR-C02 — Complete records of significant events and decisions
**Related:** FR-006, FR-007, FR-017, FR-020–FR-023, FR-026, FR-037–FR-038; NFR-006, 009, 021.  
**Finding:** NFR-006 lists security events but does not clearly cover business-significant decisions, approvals, rejections, revocations, partner-status changes, handovers, rejected quantities, and outcome confirmations.  
**Recommendation:** Clarify which event categories require a protected or controlled history, including actor, time, affected record, change, and associated evidence/reason. Avoid storing unnecessary confidential content in logs.

### NFR-C03 — Security incidents and data compromise
**Related:** FR-002, FR-026–FR-027; NFR-001–008, 021, 023.  
**Finding:** Authentication, authorisation, logs, and privacy are covered, but detection, containment, investigation, and documentation of a security incident or suspected unauthorised disclosure are not explicit.  
**Recommendation:** Add to an existing security or operational requirement a documented process for reporting, assessment, containment, investigation, recovery, and escalation, including assessment of notification duties under applicable law. Timelines and responsibilities require legal and operational review.

### NFR-C04 — Import integrity and retried actions
**Related:** FR-003–FR-007, FR-022–FR-023, FR-027, FR-035, FR-037; NFR-009, 011, 020, 021.  
**Finding:** NFR-009 and NFR-020 cover consistency and partial transfers, but do not clearly protect against duplicate records caused by resubmission, connection loss, or retries.  
**Recommendation:** Require transaction-status visibility, duplicate prevention, safe retry behaviour, identification of partial imports/handovers, and reconciliation of source and received states. This is especially important for mobile use and integrations.

### NFR-C05 — Backups, attachments, and isolated recovery
**Related:** FR-003–FR-009, FR-022–FR-027, FR-030, FR-038; NFR-001, 008–011, 024.  
**Finding:** NFR-010 requires backups and recovery testing but does not explicitly include documents, photos, evidence, history, rule versions, and related metadata. It does not explain how recovery for one business preserves the isolation of others.  
**Recommendation:** Define the scope of all data categories and attachments, relationship-integrity checks, backup access controls, recovery tests, and tenant isolation during restoration. The relationship between deletion and backup expiry must align with retention policy.

### NFR-C06 — Security of AI processing and external sources
**Related:** FR-004, FR-006, FR-012–FR-019, FR-025–FR-027, FR-035, FR-038; NFR-001, 004–007, 017–020, 022–023.  
**Finding:** NFR-017 covers factual reliability well, but not the security of the AI process itself. External content may be inaccurate or malicious; one business's data must not enter another's context; model output must not independently modify records or execute actions.  
**Recommendation:** Explicitly require treating external content as untrusted input, isolating context by business, limiting AI-component access, validating outputs before writes or execution, recording sources and model versions where relevant, and safe behaviour when an AI service is unavailable. Do not bind the requirement to a specific provider.

### NFR-C07 — Mobile operation under weak connectivity and interruption
**Related:** FR-001–FR-007, FR-017–FR-024, FR-027, FR-037; NFR-009, 011–014, 020–021.  
**Finding:** NFR-013 requires phone usability and NFR-012 mentions weak connections. The behaviour when connectivity is lost during entry, saving, attaching evidence, or confirming a handover is not sufficiently clear.  
**Recommendation:** Require clear distinction between saved, unsynchronised, failed, and unknown states; prevent false confirmation; preserve entered content where feasible; support safe retries without duplication; and tell the user what must be retried or checked. This does not automatically require offline mode.

### NFR-C08 — Retention, deletion, backups, and export
**Related:** FR-006–FR-007, FR-023–FR-027, FR-038; NFR-007–010, 024.  
**Finding:** Privacy, retention, backups, and export are addressed separately, but their shared lifecycle is insufficiently defined.  
**Recommendation:** Elaborate rules for active records, archived data, attachments, logs, exports, and backups; define how deletion requests are recorded, what must be retained for legal reasons, and when data expire from backups. Do not promise immediate complete deletion where legal or technical constraints apply.

### NFR-C09 — Practical accessibility and error prevention
**Related:** FR-001–FR-027, especially FR-003, FR-006, FR-010, FR-020–FR-023, FR-030; NFR-013–015.  
**Finding:** Accessibility criteria are general. They do not sufficiently test entry under real working conditions, readability of risk statuses, error recovery, or understanding of warnings.  
**Recommendation:** Add checks for key tasks on narrow screens, clear distinctions between warnings and approvals, prevention of accidental approval, understandable error messages, and later evaluation with users of different digital experience. Do not select a final standard or device list yet.

### NFR-C10 — Traceability of versions, sources, and decisions
**Related:** FR-004, FR-006–FR-007, FR-012, FR-017–FR-020, FR-025, FR-037–FR-038; NFR-006, 016–018, 023–024.  
**Finding:** Individual requirements cover history and versioning, but it is not always clear whether a past recommendation can be reconstructed from the data, sources, rules, and analysis version used at the time.  
**Recommendation:** Define the minimum record needed to reconstruct a significant decision: input data and provenance, relevant evidence, rule/source versions, check results, calculation or AI-analysis version where applicable, human approval, and subsequent changes. Retention must remain limited to a justified scope.

### NFR-C11 — Measurability and acceptance evidence
**Related:** all FRs and NFRs; all S01–S06.  
**Finding:** NFR criteria are generally understandable, but some use broad terms such as “appropriate,” “periodically,” “fast enough,” and “when required” without a defined verification method.  
**Recommendation:** For each NFR, define the evidence type: test, configuration review, demonstration, interruption simulation, log review, or documented procedure. Keep numeric targets for performance, availability, RPO/RTO, and cost open until workload, risk, and resources are known.

## 6. Dependencies and potential overlaps

No direct duplicate among NFR-001–NFR-024 requires removal. Related requirements have distinct purposes:
- NFR-001 and NFR-003: business-level data isolation is not the same as permissions within one business.
- NFR-006 and NFR-021: security/business history is not the same as operational system monitoring.
- NFR-009 and NFR-020: data integrity is not the same as integration control.
- NFR-010 and NFR-008: backups must not bypass retention and deletion rules.
- NFR-016, NFR-017, and NFR-018: calculation reliability, AI reliability, and safe unknown-state handling are related but not interchangeable.
- NFR-013 and NFR-014: mobile usability and accessibility are separate controls.

Retain the existing 24 IDs and refine their text and acceptance criteria rather than expanding the list without a clear need.

## 7. Regulatory and safety framework

At the conceptual level, functional control gates FR-010–FR-012, FR-017–FR-020, FR-026, FR-030, and FR-037–FR-038 align well with NFR-017, NFR-018, and NFR-023.

However:
- legal permissibility and food safety must remain separate from technical availability of a feature;
- AI analysis must not be presented as legal, veterinary, technological, or HACCP approval;
- an invalid, unverified, or unavailable source must not be treated as confirmation;
- the regulatory register must preserve the historical version used in a previous decision;
- data and access incidents require a documented procedure;
- specific legal retention, deletion, and notification obligations require current professional review.

This review does not certify the legal correctness of the regulatory framework. A separate current expert review is required before operational use.

## 8. Priorities for NFR version 0.2

Recommended refinement order (not an MVP priority):
1. NFR-001/003/007/020 — isolation and privacy, including FR-035.
2. NFR-006/009/021 — significant-event history, integrity, and incidents.
3. NFR-009/010/011/020 — import integrity, retries, backups, and recovery.
4. NFR-017/018/023 — AI-process, source, and control-gate security.
5. NFR-008/010/024 — lifecycle of retention, deletion, backups, and export.
6. NFR-012/013/014 — mobile operation, weak connectivity, accessibility, and error prevention.
7. All NFRs — clearer evidence types and verification methods.

## 9. Decisions that remain open

This review does not determine:
- technology, architecture, database, or hosting;
- offline mode or mandatory background synchronisation;
- AI provider, model, or processing location;
- specific cryptographic mechanisms or certifications;
- numeric availability, performance, RPO/RTO targets;
- retention/deletion periods without legal and business review;
- user count, workload, or budget;
- MVP or implementation sequence.

## 10. Completion criteria

The coverage review is documentarily complete when:
- all 38 FRs have a clear NFR link or a reason why no such link is needed;
- all six scenarios have their critical NFR controls identified;
- findings include recommendations and links to existing NFR IDs;
- duplicates and dependencies have been considered;
- open numeric and technology decisions have not been invented;
- Serbian and English versions are substantively aligned.

**Note:** This is a documentary review of candidate requirements. It does not prove that the system is secure, compliant, technically feasible, or validated in real bakeries.


## 11. Outcome of the NFR refinement

Findings NFR-C01–NFR-C11 have been incorporated into NFR specification version 0.2 in Serbian and English. Existing IDs NFR-001–NFR-024 were preserved. Acceptance criteria were expanded for aggregation privacy, business-event history, incident response, duplicate and interrupted actions, attachment recovery with business isolation, AI context and output security, mobile use under weak connectivity, accessibility, decision reconstruction, and data lifecycle controls.

A section defining verification-evidence types and a minimum set of critical tests was added. This completes the documentary treatment of the findings, but does not constitute executed testing, legal review, security audit, or field validation.

Updated specification: docs/NON_FUNCTIONAL_REQUIREMENTS_EN.md — version 0.2.
