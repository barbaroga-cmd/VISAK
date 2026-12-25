# VIŠAK — Non-Functional Requirements Specification

**Version:** 0.1  
**Date:** 2026-12-25  
**Status:** Working specification of candidate non-functional requirements; not finally approved, prioritised, or tied to a selected technology or MVP.

## 1. Purpose and relationship to functional requirements

This document defines the quality and operational properties VIŠAK must provide, independently of any specific platform, architecture, or technical solution.

Source documents:
- `FUNCTIONAL_REQUIREMENTS_EN.md` — functional requirements FR-001–FR-038;
- `FUNCTIONAL_MAP_EN.md` — functional areas F01–F16;
- `USER_SCENARIOS_EN.md` — scenarios S01–S06;
- `REGULATORY_AND_SAFETY_FRAMEWORK_EN.md`;
- `PROJECT_CHARTER_EN.md` and `GOVERNANCE_EN.md`.

Functional requirements describe what the system does. Non-functional requirements describe the quality, security, reliability, and operational behaviour it must maintain while doing it.

These are candidate requirements for further elaboration and validation. They do not select a technology, architecture, hosting provider, certification standard, budget, MVP, or implementation approval.

## 2. Interpretation and priority rules

- The safety of people, food, and data, and legal permissibility take precedence over speed, convenience, or automation.
- Critical missing data, failed checks, or unknown states must not be concealed or represented as confirmation.
- The system should be practical for everyday bakery and pastry-business operations, including phone use.
- Requirements must be verifiable through testing, inspection, demonstration, or a documented procedure.
- Numeric targets that depend on workload, cost, risk, or selected infrastructure are not invented at this stage. They must be established before solution selection and testing.
- If a requirement does not apply to a particular context, the reason and decision must be documented.

## 3. Non-functional requirements

### NFR-001 — Business data isolation
**Requirement:** Data belonging to different bakeries, pastry businesses, and other business entities shall be isolated so that one user cannot access another entity's data without explicit authorisation.
**Acceptance:** access tests confirm that a user cannot read, modify, search, export, or infer another business's data through the user interface, API, search, reports, or other available paths; unauthorised attempts are denied and logged; exceptions for approved collaboration are limited to the exact approved scope.
**Traceability:** FR-002, FR-026; F01, F15.

### NFR-002 — Authentication and session management
**Requirement:** A user's identity shall be verified before access to protected data and functions.
**Acceptance:** documented rules exist for sign-in, sign-out, session expiry, and revocation; abandoned or revoked sessions cannot continue to access the system; sensitive actions require appropriate re-authentication when risk assessment warrants it; authentication credentials are not exposed to other users.
**Traceability:** FR-002, FR-026; F15.

### NFR-003 — Authorisation and least privilege
**Requirement:** Access to data and actions shall be limited to the minimum scope required by the assigned role, site, and responsibility.
**Acceptance:** a role-and-permission matrix is documented; every protected resource checks authorisation on the system side, not only through interface visibility; role and access changes are recorded; tests confirm that actions outside assigned permissions are denied.
**Traceability:** FR-002, FR-026; F01, F15.

### NFR-004 — Data encryption in transit and at rest
**Requirement:** Sensitive data shall be protected in transit and at rest using appropriate current safeguards.
**Acceptance:** communications use an appropriate encrypted connection; access to stored data is restricted; cryptographic choices and configuration are documented; passwords and secrets are not stored in readable form; exceptions and limitations are recorded and justified.
**Traceability:** FR-026, FR-027; F15, F16.

### NFR-005 — Secrets and configuration management
**Requirement:** Passwords, API keys, tokens, access credentials, and other secrets shall be protected against unauthorised access and accidental disclosure.
**Acceptance:** secrets are not embedded in public code, repositories, or user interfaces; access is restricted; a procedure exists to rotate/revoke a compromised secret; development, test, and production configurations are separated.
**Traceability:** FR-026, FR-027; F15, F16.

### NFR-006 — Security-relevant event logging
**Requirement:** The system shall record events needed to investigate misuse, errors, or unauthorised access.
**Acceptance:** relevant sign-ins, failed attempts, permission changes, sharing, exports, and administrative changes are logged; records include time, event type, and relevant actor where known; logs do not expose unnecessary passwords, tokens, or confidential content; access to logs and their retention are controlled.
**Traceability:** FR-007, FR-026; F15.

### NFR-007 — Privacy, transparency, and sharing control
**Requirement:** Processing of personal and commercially confidential data shall be limited to clearly defined purposes, with transparency and user control.
**Acceptance:** users can access understandable information about data categories, purposes, and sharing; only data needed for defined functions are collected; sharing requires appropriate authorisation; procedures for access, correction, export, deletion, or restriction of processing are elaborated according to applicable law; data from different businesses are not used to reveal each other's commercial information.
**Traceability:** FR-026; F15.

### NFR-008 — Retention, deletion, and data minimisation
**Requirement:** Data shall be retained only for as long as justified by purpose, business need, or legal obligation.
**Acceptance:** data categories have defined retention periods or criteria; controlled deletion or anonymisation procedures exist; legally required records and evidence are not deleted contrary to an obligation; deletion and exceptions are recorded; retention periods are established after legal and business review.
**Traceability:** FR-007, FR-026; F15.

### NFR-009 — Data integrity and consistency
**Requirement:** The system shall prevent unnoticed corruption, loss, or inconsistent modification of key data.
**Acceptance:** validations prevent invalid values and prohibited combinations; related records remain consistent; a failed update does not leave partial state without warning and a recovery procedure; significant changes have history; reports do not present incomplete calculations as complete.
**Traceability:** FR-003–FR-007, FR-023–FR-025; F02, F04, F12, F13.

### NFR-010 — Backups and recovery
**Requirement:** The system shall have a documented and verifiable data backup and recovery procedure.
**Acceptance:** backup scope, frequency, protection, and retention are defined; data restoration is periodically tested; test results and failures are recorded; acceptable data-loss (RPO) and recovery-time (RTO) objectives are set according to business risk before production operation.
**Traceability:** FR-003–FR-007, FR-026; F02, F15.

### NFR-011 — Availability and continuity
**Requirement:** The system shall provide availability appropriate to business use and clear behaviour during interruptions.
**Acceptance:** availability targets and permitted maintenance windows are defined before production; users receive understandable information when a function is unavailable; an interruption must not cause a false confirmation that a record, handover, or task has completed successfully; a continuity and recovery plan is documented.
**Traceability:** FR-003, FR-021, FR-022, FR-027; F02, F11, F16.

### NFR-012 — Performance and responsiveness
**Requirement:** Common actions shall respond quickly enough for practical everyday use, including on mobile devices and weaker network connections.
**Acceptance:** representative scenarios and target thresholds are defined for loading, search, saving, and reporting; performance is measured at an agreed user count and data volume; long-running actions show their status and do not unnecessarily block the whole system; target values are established before production solution selection.
**Traceability:** FR-003, FR-017–FR-024, FR-027; F02, F09–F13, F16.

### NFR-013 — Mobile usability and responsive behaviour
**Requirement:** Core functions shall be usable on modern phones without requiring a computer.
**Acceptance:** key workflows can be completed on a phone; text, controls, tables, and forms adapt to narrow screens; entering quantities, taking/attaching evidence photos, and reviewing statuses do not require actions impractical on a touch screen; testing includes real mobile devices and narrow viewport widths.
**Traceability:** FR-001–FR-027; F01–F16.

### NFR-014 — Accessibility and understandability
**Requirement:** The interface and information shall be understandable to users with different levels of digital experience and accessibility needs.
**Acceptance:** navigation and controls have clear labels; colour is not the only way to communicate status; text has readable contrast and size; forms explain errors and required fields; core workflows can be used with a keyboard and assistive technologies to the extent appropriate to the selected platform; relevant accessibility guidance is reviewed before production.
**Traceability:** FR-001–FR-027; F01–F16.

### NFR-015 — Language, localisation, and regional formats
**Requirement:** The system shall support the Serbian business context and clear presentation of local data.
**Acceptance:** user-facing content is available in Serbian; Latin and Cyrillic scripts are supported where applicable; dates, decimal separators, units, and monetary amounts are displayed consistently; RSD is the default currency for domestic business; imported foreign formats do not change data meaning; English can be added without changing record meaning.
**Traceability:** FR-001, FR-005, FR-023–FR-024, FR-027; F01, F04, F13, F16.

### NFR-016 — Calculation and presentation reliability
**Requirement:** Calculations, conversions, indicators, and comparisons shall be reproducible, explainable, and based on clearly identified inputs.
**Acceptance:** formulas and rules have a version and description; units, periods, and input assumptions are displayed; rounding does not materially alter the result; missing or incomparable data trigger a warning; the same inputs and same rule version produce the same result.
**Traceability:** FR-004, FR-005, FR-018, FR-023–FR-024, FR-032, FR-036; F04, F10, F12, F13.

### NFR-017 — Reliability of AI analysis and recommendations
**Requirement:** AI-generated conclusions and recommendations shall be constrained by the quality of available data, sources, and system control rules.
**Acceptance:** facts, estimates, hypotheses, and unknowns are clearly separated; important claims have a source or are labelled unverified; the model must not invent permits, prices, capacities, composition, temperatures, or rules; missing critical data trigger abstention or human review; outputs that fail a safety or regulatory gate are not presented as approved; users can understand the basis and limitations of a recommendation.
**Traceability:** FR-004, FR-010–FR-019, FR-025, FR-030, FR-038; F06–F10, F14.

### NFR-018 — Safe failure and unknown-state handling
**Requirement:** When the system cannot confirm data, status, a permit, a safety condition, or successful execution, it shall clearly communicate uncertainty and avoid risky assumptions.
**Acceptance:** unknown is not treated as safe, permitted, zero, or completed; a failed check does not pass a control gate; users are shown what is missing and the next safe step; critical actions require appropriate approval.
**Traceability:** FR-004, FR-010–FR-012, FR-018–FR-022, FR-030, FR-038; F07, F10, F11.

### NFR-019 — Maintainability and changeability
**Requirement:** The system shall be maintainable, correctable, and improvable without unnecessary risk to data and existing functions.
**Acceptance:** changes are documented; separate environments or controlled procedures exist to verify changes before production; critical functions have tests; a failed change can be rolled back or safely corrected; dependencies and known limitations are recorded.
**Traceability:** all FR; F01–F16.

### NFR-020 — Extensibility and integrations
**Requirement:** The system should support future addition of functions, sites, users, and external integrations without compromising data integrity or isolation.
**Acceptance:** data-exchange boundaries and contracts are documented; an integration receives no more access than it needs; errors and partial transfers are detectable; format changes can be handled in a controlled manner; specific scaling and integration scope is defined according to validated needs.
**Traceability:** FR-001, FR-026–FR-027; F01, F15, F16.

### NFR-021 — Monitoring and operational diagnostics
**Requirement:** Authorised administrators shall be able to detect errors, interruptions, and degraded operation without unnecessary exposure of business data.
**Acceptance:** controlled operational metrics, error records, and alerts exist; issue severity is classified; administrative views do not expose more confidential data than necessary; incidents and their resolution are documented.
**Traceability:** FR-007, FR-026–FR-027; F15, F16.

### NFR-022 — System operating-cost control
**Requirement:** Operating costs for the platform, storage, data transfer, and AI services shall be measurable and controlled.
**Acceptance:** costs can be monitored by relevant category and period; alerts or spending limits exist for unexpected usage where supported by the platform; expensive AI operations are used only where they provide justified value; exceeding a limit must not silently cause data loss or corruption.
**Traceability:** FR-013–FR-019, FR-025, FR-027; F06, F08–F10, F14, F16.

### NFR-023 — Documented compliance and change management
**Requirement:** Relevant security, privacy, regulatory, and operational obligations shall be identified, documented, and rechecked when they change.
**Acceptance:** a record of applicable obligations, sources, responsibilities, and review dates is maintained; changes in regulation or business process trigger an impact assessment; compliance claims are not made without appropriate evidence; open issues and exceptions are visible.
**Traceability:** FR-010–FR-012, FR-026, FR-037–FR-038; F07, F14, F15.

### NFR-024 — Data portability and export
**Requirement:** A business user shall be able to obtain its data in an understandable and usable form, subject to permissions and legal restrictions.
**Acceptance:** supported export formats and data scope are documented; exports preserve units, periods, provenance, and relationships where possible; export is limited to the authorised business and user; the process does not disclose other businesses' data; exported data are checked for readability and interpretability.
**Traceability:** FR-004–FR-007, FR-023–FR-026; F02, F04, F12, F13, F15.

## 4. Dependencies and control gates

- NFR-001–NFR-008 establish the foundation for business and personal data protection and complement FR-002 and FR-026.
- NFR-009–NFR-011 protect data integrity, continuity, and recoverability.
- NFR-012–NFR-015 define practical usability, particularly on phones and in the Serbian business context.
- NFR-016–NFR-018 protect calculation reliability, AI recommendations, and safe handling of unknown states.
- NFR-019–NFR-024 cover maintainability, integrations, operational control, cost, and portability.
- Safety and regulatory control conditions take precedence over automation or performance optimisation.

## 5. Open decisions that must not be assumed

This version does not define:
- technology platform, programming languages, framework, or hosting;
- architecture, database, or technical isolation model;
- a specific certification standard or formal compliance level;
- user count, data volume, performance and availability targets;
- RPO, RTO, retention periods, or backup schedule;
- exact accessibility targets and supported device/browser list;
- AI providers, processing locations, or data-transfer rules;
- budget, pricing model, or acceptable operating cost;
- MVP scope and implementation sequence.

These decisions shall be made only after risk assessment, needs validation, legal review, and comparison of feasible options.

## 6. Proposed next steps

1. Check coverage of functional requirements FR-001–FR-038 by the non-functional requirements.
2. Elaborate test scenarios for the most critical requirements: data isolation, access, backups and recovery, safe unknown-state handling, mobile usability, and AI recommendation reliability.
3. Establish measurable performance, availability, recovery, and cost targets only after expected workload and realistic resources are known.
4. Conduct a joint review of functional and non-functional requirements, dependencies, and acceptance criteria.
5. Only then consider priorities, a potential MVP, and technology.

## 7. Readiness criteria for the next phase

The NFR specification can move to a more formal review when:
- each requirement has a clear meaning, acceptance criterion, and traceability;
- security and privacy risks have an owner and verification plan;
- open numeric targets are identified rather than invented;
- requirements do not impose unapproved technology or architecture;
- the Serbian and English versions are substantively aligned.

**Note:** This is a working specification. It is not legal advice, security certification, confirmation of technical feasibility, or approval for production implementation.
