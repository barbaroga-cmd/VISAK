# Functional Map of the VIŠAK System

**Version:** 0.1 | **Date:** 25 December 2026  
**Status:** Working functional specification for elaboration and validation — not a final requirements baseline, MVP specification or implementation approval.

## 1. Purpose and document authority

This document describes what VIŠAK should enable, for whom, using which information and through which functional capabilities. It establishes a shared understanding of the product and is intended to prevent divergent interpretations.

It is subordinate to the Project Charter and Decision Log; it does not replace them. Functional requirements here are proposals for elaboration, not automatically accepted decisions.

### Status labels
- **Confirmed boundary:** defined in the Project Charter or Decision Log.
- **Working functional requirement:** proposed capability requiring elaboration and validation.
- **Open question:** not sufficiently researched or agreed.
- **Out of scope:** VIŠAK does not perform it itself or it is not currently part of the product.

No function here is thereby approved for the first release or implementation.

## 2. Product definition

VIŠAK is an intelligent digital system for identifying, preventing, managing and responsibly maximising the value of waste, by-products and underutilised resources in bakeries and pastry businesses.

It helps a business to:
1. understand where, when, how much and why losses occur;
2. prevent or reduce losses before they happen;
3. record and classify streams that nevertheless arise;
4. identify safe, lawful and practical options for further use;
5. compare options and select an appropriate one;
6. organise next steps under user decision and control;
7. measure actual business, social and environmental results.

VIŠAK is not merely a waste register, classified-ad marketplace, donation platform, recycler directory, bakery software or generic AI adviser. Its distinctive value is connecting prevention, understanding, decision-making, implementation and outcome measurement.

## 3. Users and participants

### 3.1. Primary users
- bakery/pastry business owner or director;
- production manager;
- technologist or person responsible for quality and food safety;
- procurement, inventory or warehouse employee;
- employee recording production, rejects or write-offs;
- person responsible for maintenance, energy or technical resources;
- accounting/administrative staff, where granted appropriate access.

One person may perform multiple roles, especially in a small business.

### 3.2. External participants
- authorised waste collectors and operators;
- processors and secondary-material buyers;
- food donation recipients;
- potential buyers or users of materials;
- technology and laboratory specialists;
- consultants and competent authorities;
- suppliers and supply-chain partners.

An external participant is not automatically a system user. Their access, profile, verification and data exchange remain open questions.

## 4. Responsibility boundaries

### 4.1. VIŠAK should
- collect and organise data entered by users or lawfully connected from other sources;
- assist classification and identify missing information;
- analyse patterns and possible causes;
- research options and information sources;
- check conditions and restrictions using available, current information;
- compare options and explain recommendations;
- provide operational support and records;
- track implementation and results;
- preserve data provenance, sources, verification time and confidence level.

### 4.2. The user or responsible expert decides on
- accuracy of entered data;
- confirmation of classification where expert assessment is required;
- acceptance or rejection of recommendations;
- food safety within the food-business operator's responsibility;
- legal status of material and required procedures;
- selection and contracting of an external partner;
- physical preparation, storage, handover or other handling.

### 4.3. External entities perform
- physical collection, transport, storage and treatment of waste within their permits;
- laboratory testing and expert assessments;
- receipt, processing, donation or use of material;
- other regulated or specialised activities for which they are responsible.

**Confirmed boundary:** VIŠAK itself does not physically collect, transport or process materials and does not assume the legal responsibilities of food, waste or other business operators.

## 5. Functional architecture — three connected layers

### A. Intelligence
The system's central capability. It connects data, context, knowledge and analysis to help users understand a problem and select the best realistic option.

Includes:
- stream identification and classification;
- quantity, cost and trend analysis;
- detection of deviations and possible causes;
- assessment of potential and constraints;
- research into technologies, markets, partners and regulations;
- scenario generation and comparison;
- recommendation ranking;
- explanation of conclusions, evidence, uncertainty and required checks.

Intelligence must not present assumptions as facts or recommend an option that has not passed safety and regulatory conditions.

### B. Operational Tools
Functions through which users enter data, carry out decisions and monitor daily work:
- records of production, surplus, losses and other resources;
- classification, segregation and storage;
- calculations of quantities, costs, savings and potential revenue;
- planning, tasks, reminders and checklists;
- management of options, contacts and implementation steps;
- handover, collection and outcome records;
- reports and indicators.

### C. Knowledge and Research
A structured and verifiable foundation supporting analysis and recommendations:
- catalogue of materials and typical streams;
- prevention methods and permitted uses;
- technologies and applications;
- regulatory requirements and sources;
- directory of operators, processors and other partners;
- technical specifications, acceptance conditions and restrictions;
- verification date, source and reliability status for important information.

These are not three separate applications. They are functional areas that exchange data and jointly support the user process.

## 6. Functional areas and requirements

Requirement IDs are identifiers for further elaboration. They do not indicate priority or confirm inclusion in an MVP.

### F01 — Business Profile and Context
**Purpose:** understand the type, scale and operating model of each business.

Capabilities:
- record business type, locations and organisational structure;
- describe product groups and processes;
- record working hours, shifts and seasonal changes where relevant;
- define user roles and access rights;
- configure units, currencies, categories and periods;
- record source and reliability of baseline data.

**Output:** business context that prevents generic recommendations.  
**Open:** required profile depth and information that can be imported from existing systems.

### F02 — Stream and Event Recording
**Purpose:** establish what arises, where, when, how much and in what condition.

Capabilities:
- record finished products, semi-finished products, ingredients, packaging and other materials;
- record rejects, surplus, write-offs, breakdowns, consumption and other losses;
- enter quantity, unit, time, location, process and category;
- enter cause when known, with an explicit unknown option;
- link records to product, batch, shift or event where available;
- attach photos, documents, invoices, measurements or comments;
- clearly distinguish estimated from measured quantities;
- correct records while preserving change history.

**Output:** structured history of resources and losses.  
**Rule:** do not demand detailed data entry without practical value; determine minimum mandatory fields for each stream.

### F03 — Material Catalogue and Classification
**Purpose:** describe materials consistently and accurately enough for further analysis.

Capabilities:
- standardised categories and subcategories;
- composition, origin, condition, quality and contamination;
- allergens and animal-origin ingredients where relevant;
- packaging, mixtures or foreign-material status;
- provisional or confirmed classification;
- identification of missing information;
- links to regulatory and technical rules.

**Output:** identifiable material profile.  
**Boundary:** AI classification is a proposal, not legal or safety confirmation.

### F04 — Measurement, Calculations and Economic Records
**Purpose:** translate quantities and losses into useful business indicators.

Capabilities:
- unit conversion;
- daily, weekly, monthly and annual views;
- valuation of consumed raw materials and products;
- estimation of reject, write-off, disposal and downtime costs;
- calculation of handling, transport, storage and preparation costs;
- estimation of potential savings or revenue;
- distinction between actual financial results and estimates;
- display of assumptions and formulas.

**Output:** visible quantitative and financial significance of losses.  
**Boundary:** an estimated market price is not a confirmed buyer offer.

### F05 — Loss Prevention and Reduction
**Purpose:** prevent losses before seeking a way to handle waste that has already arisen.

Capabilities:
- analyse relationships among production, sales, inventory and write-offs;
- detect recurring surplus and deviations;
- analyse planned versus actual raw-material consumption;
- support FEFO/FIFO principles where applicable;
- identify patterns by product, day, shift, season or location;
- suggest changes to quantities, schedules or processes;
- track the effect of preventive measures.

**Output:** proposals that reduce the occurrence of losses.  
**Boundary:** the system does not automatically change production plans or recipes without user approval and an appropriate integration.

### F06 — Cause and Deviation Diagnostics
**Purpose:** distinguish symptoms from possible causes.

Capabilities:
- compare expected and actual values;
- connect events from production, sales, inventory, equipment and consumption;
- identify possible causes and alternative explanations;
- show data supporting or challenging each hypothesis;
- suggest additional measurement or questions;
- indicate confidence level.

**Output:** diagnostic finding with evidence, hypotheses and open questions.  
**Rule:** correlation or timing alone does not prove causation.

### F07 — Regulatory, Safety and Quality Check
**Purpose:** identify restrictions and required checks before a recommendation.

Capabilities:
- distinguish product, food, by-product, waste and unknown status;
- check conditions for human consumption, donation and internal reuse;
- check restrictions for animal feed and animal by-products;
- identify required permits and participant qualifications;
- check storage, temperature, shelf-life, hygiene and traceability;
- link to current regulations, sources and verification dates;
- block or condition recommendations when information is insufficient.

**Output:** clear verification status and list of conditions.  
**Boundary:** VIŠAK is not a competent authority or substitute for expert assessment; an algorithm alone cannot determine final legal status.

### F08 — Research into Possible Routes and Uses
**Purpose:** find realistic options for each stream, from prevention to final disposal.

Route categories:
1. prevention;
2. quantity reduction;
3. internal reuse, if safe and lawful;
4. sale or donation of food that is safe and permitted;
5. food upcycling;
6. other material or industrial use;
7. recycling;
8. composting or anaerobic digestion;
9. compliant disposal where other options are unavailable.

Capabilities:
- search the knowledge base and external sources;
- find technologies, processes, potential users and operators;
- check acceptance conditions, quantity, composition and preparation;
- identify missing information and unverified claims;
- record sources, dates and geographic coverage.

**Output:** possible routes with conditions and restrictions.

### F09 — Partner Discovery and Assessment
**Purpose:** identify real participants who can lawfully and practically accept or process a specific material.

Capabilities:
- directory of operators, processors, buyers, donors and other partners;
- profile of location, activity and contact;
- accepted materials, specifications and minimum quantities;
- permits and verification status where relevant;
- territory, logistics conditions and availability;
- date of last information confirmation;
- source reliability and collaboration history where available.

**Output:** relevant partner list with transparent verification status.  
**Boundary:** directory listing does not mean a partner is approved, available or willing to accept material.

### F10 — Comparison and Selection of Best Options
**Purpose:** compare possibilities using consistent criteria.

Mandatory criteria:
- safety and legality as pass/fail conditions;
- quality and composition acceptance;
- quantity and continuity;
- distance and logistics;
- preparation, storage, transport and processing costs;
- revenue or savings;
- time and labour required;
- recipient/operator reliability;
- social and environmental effects;
- data quality and freshness.

Capabilities:
- compare multiple scenarios;
- show reasons for ranking;
- show trade-offs and risks;
- sensitivity analysis for quantity, price and distance;
- flag options that fail regulatory or safety conditions;
- recommend “do not proceed until information is obtained” where responsible.

**Output:** reasoned recommendation, not merely a ranked list.

### F11 — Planning and Implementation
**Purpose:** turn a recommendation into a concrete, controlled process.

Capabilities:
- create action plans;
- assign responsible people and deadlines;
- provide preparation and handover checklists;
- record communication and offers;
- record required documentation;
- confirm acceptance or rejection of an offer;
- record quantity actually handed over and received;
- track task status and reminders;
- record reasons for failed implementation.

**Output:** implementation history and actual outcome.  
**Boundary:** the user approves and initiates business actions. VIŠAK does not independently enter contracts or order physical services.

### F12 — Results and Impact Tracking
**Purpose:** establish what was actually achieved.

Capabilities:
- compare baseline and post-action conditions;
- quantity of waste prevented;
- quantity reused, sold, donated, recycled or handed over;
- realised savings and revenue;
- implementation costs;
- changes in energy and water consumption;
- labour time and operational effort;
- estimate social and environmental impact with methodology and limitations shown;
- distinguish verified results from estimated effects.

**Output:** verifiable account of the value created by an action.

### F13 — Reporting and Management Review
**Purpose:** let owners and responsible employees see status and priorities.

Capabilities:
- view losses by category, product, process, location and period;
- view costs and changes;
- list major problems and opportunities;
- track recommendations and actions;
- review results of completed measures;
- receive alerts about missing data or worsening indicators;
- export data and reports in practical formats.

**Output:** decision-support overview, not just visual statistics.

### F14 — Knowledge and Research Base
**Purpose:** organise information required for decisions so that it is verifiable and maintained.

Capabilities:
- catalogue of materials, processes and technologies;
- database of methods and application examples;
- regulations and official sources;
- market participant database;
- technical specifications and acceptance conditions;
- preserve sources, dates, geographic coverage and verification status;
- warn when information is outdated or unconfirmed.

**Output:** reliable foundation for intelligence and operational recommendations.

### F15 — User, Data and Confidentiality Management
**Purpose:** ensure data is accessible only to authorised people and records remain trustworthy.

Capabilities:
- user accounts and roles;
- access rights by function and location;
- separation of different businesses' data;
- access and change logs;
- backups and recovery;
- export and deletion in accordance with rules and obligations;
- data-retention policy;
- protection of confidential business and personal data.

**Output:** controlled and trustworthy working environment.

### F16 — External System Connections
**Purpose:** reduce duplicate entry and use existing business data.

Possible sources:
- POS and fiscal systems;
- bakery business software;
- inventory, procurement and accounting;
- production and warehouse systems;
- scales, energy and water meters;
- documents, spreadsheets and manual imports.

**Status:** open. Which integrations exist, are available, what they cost and which provide the greatest value have not been decided. Do not assume technical or contractual feasibility until verified.

## 7. Standard system workflow

This is a logical workflow, not necessarily a linear screen or the only interaction method.

1. **Context:** the system understands the business, locations, products and processes.
2. **Detection:** the user or a connected source records an event, loss or opportunity.
3. **Enrichment:** the system identifies missing data and requests only what matters for the next decision.
4. **Classification:** the material and event receive a provisional category and confidence level.
5. **Diagnosis:** the system analyses quantities, patterns and possible causes.
6. **Prevention:** it first checks whether the loss can be avoided or reduced.
7. **Verification:** it assesses legal, safety and quality conditions.
8. **Research:** it finds possible uses, technologies and partners.
9. **Comparison:** it assesses realistic benefit, cost, risk and feasibility.
10. **Decision:** the user accepts, modifies or rejects the proposal.
11. **Implementation:** the user and relevant external participants carry out the agreed steps.
12. **Outcome:** the system records what actually happened.
13. **Learning from results:** verified outcomes improve future assessments and business patterns; the system does not automatically change its model or rules without a controlled process.

The workflow may stop or return to an earlier step if new information appears, status changes or a risk is identified.

## 8. Shared data model — minimum concept

Functions must use consistent concepts. Core conceptual objects:

- **Business:** organisation and its locations.
- **User and role:** person and permissions.
- **Product/product group:** what is produced or sold.
- **Process:** business step or activity.
- **Material:** raw material, ingredient, semi-finished product, finished product, packaging or other resource.
- **Stream:** material generated, consumed, lost, stored or handed over.
- **Event:** specific production, write-off, breakdown, measurement, handover or change.
- **Measurement:** quantity, unit, time, method and source.
- **Cause/hypothesis:** explanation with evidence and confidence.
- **Legal/safety assessment:** status, conditions, source and responsible person.
- **Option/route:** possible procedure or use.
- **Partner:** recipient, operator, processor or other participant.
- **Recommendation:** ranked and reasoned option.
- **Action:** task, deadline, responsible person and status.
- **Handover/implementation:** actual completed transaction or procedure.
- **Outcome:** quantitative, financial and other effect.
- **Evidence/source:** document, photo, measurement, offer or reference.
- **Rule/regulation:** source, version, validity and affected functions.

This is conceptual vocabulary, not a final database or technical schema.

## 9. Data quality and reasoning rules

Each important data point should, where applicable, include:
- value and unit;
- time period;
- location/process;
- source;
- collection method;
- status: measured, documented, user-confirmed, estimated or unverified;
- entry/update date;
- person or system that entered it.

Each important conclusion must distinguish:
- fact;
- user statement;
- measurement or documented evidence;
- conclusion derived from data;
- hypothesis;
- unknown.

An AI proposal does not become a verified fact merely because the system generated it. User confirmation also does not turn an expert or legal assessment into an official confirmation where another entity is competent.

## 10. Recommendation ranking principles

1. Safety and legality are mandatory conditions, not points that can be offset by financial benefit.
2. Prevention and loss reduction are considered before handling waste already generated.
3. An option must be practically available for the specific location, quantity, quality and timing.
4. Financial assessment must include relevant costs, not only potential revenue.
5. Uncertainty and evidence quality must be visible.
6. If no option is sufficiently verified, the system must say so and propose the next check.
7. The highest nominal price or environmental benefit does not automatically make an option best for a particular user.

## 11. What is not defined and must not be assumed

- final MVP and implementation sequence;
- technology, architecture, hosting and mobile/web platform;
- pricing and business model;
- mandatory or available integrations;
- automatic reading of scales, sensors or production systems;
- automatic ordering, contracting or service scheduling;
- open marketplace/classifieds or public partner profiles;
- VIŠAK's legal role as an intermediary;
- exact algorithms, models and automation level;
- methodology for calculating environmental impacts;
- final categories and taxonomy of all materials;
- scope of support for industries outside the initial market.

## 12. Functional requirement acceptance criteria

Before implementation, each requirement must have:
1. unique ID and name;
2. user and problem it solves;
3. clearly defined trigger or usage situation;
4. required input data and its origin;
5. description of system behaviour;
6. expected output;
7. rules, constraints and exceptions;
8. roles and required approvals;
9. dependencies on other functions or external sources;
10. test and acceptance criteria;
11. evidence status and open questions;
12. priority, assigned only after validation.

An unclear requirement must not be implemented based on an assumption. It must first be clarified and documented.

## 13. Proposed next steps

1. Review the map and remove ambiguity, overlap and omissions.
2. Confirm product boundaries and participant roles.
3. Elaborate the most important end-to-end user scenarios.
4. Derive detailed functional and non-functional requirements from those scenarios.
5. Check them against research findings when available.
6. Only then determine priorities, MVP, architecture and technology.

**Final principle:** VIŠAK should help prevent losses, use resources better and implement decisions responsibly. Every function must contribute to that goal or be clearly justified as necessary supporting capability.
