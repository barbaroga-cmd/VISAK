# VIŠAK — End-to-End User Scenarios

**Version:** 0.1  
**Date:** 2026-12-25  
**Status:** Working scenarios for functional requirements analysis; not field-pilot validated and not an approved MVP.

## Purpose and interpretation

These scenarios translate the functional map into concrete workflows. They describe how a business user and VIŠAK may move from a signal about a loss or surplus to a decision, execution, and measured outcome.

Examples are illustrative and do not claim that every bakery experiences these cases. Quantities, thresholds, deadlines, prices, legal status, and partner availability must be established for each real case.

**Shared rules**
- VIŠAK collects only information relevant to the task and marks unknowns explicitly.
- It distinguishes measured data, records, user statements, estimates, and assumptions.
- It does not independently certify material as safe for food, animal feed, or another treatment.
- It does not assume that waste is automatically a by-product or that a proposed destination is lawful.
- It presents options with rationale, costs, benefits, risks, and confidence; the user approves business decisions.
- Physical handling, transport, processing, and professional checks remain with responsible users and authorised/qualified external parties.
- Actual outcomes are recorded and compared with the baseline; estimated benefits are never presented as realised benefits.

## Common workflow pattern

1. **Signal:** the user records an event or the system detects a deviation in available data.
2. **Context:** VIŠAK checks the site profile, process, material, timing, and previous cases.
3. **Data completion:** it asks only for missing information that could change the assessment or decision.
4. **Classification and gates:** it identifies what is known, uncertain, and subject to mandatory checks.
5. **Analysis:** it considers causes, prevention, and possible handling routes.
6. **Comparison:** it ranks feasible options by safety, compliance, economics, logistics, and impact.
7. **Decision:** the user approves, rejects, or requests further verification.
8. **Execution:** VIŠAK supports coordination and recordkeeping but does not perform physical operations.
9. **Outcome verification:** actual quantities, costs, revenue, deviations, and barriers are recorded.
10. **Learning:** findings improve future assessments for the site while preserving provenance and data quality.

---

## S01 — Unsold bread and bakery products

### Situation and trigger
A quantity of products remains at the end of a shift. The user wants to reduce future surplus and handle the existing surplus safely and responsibly.

### Information VIŠAK needs
- site, business day, shift, and point of sale;
- product type and produced/sold/unsold quantities;
- production and sales cut-off times and storage conditions;
- current handling practices and associated costs;
- available sales, order, return, and seasonality data.

### Workflow
1. The user records the surplus, or VIŠAK imports it from an available connected record.
2. The system checks quantities, units, and comparability and asks for the basis of missing figures.
3. It separates products that may still be suitable for human consumption from products for which this is unconfirmed or no longer possible. It does not make an independent food-safety decision.
4. For products potentially remaining in the food chain, it displays checks for use-by/safe-use period, labelling, allergens, traceability, temperature and storage, and donor/recipient responsibilities.
5. It investigates permitted and practical options: production adjustment for coming days, timely discounting, bundles, internal use only where safe and permitted, donation, or another verified channel.
6. For products not intended for human consumption, it separately investigates legally permitted routes and operators; it does not assume animal feed, composting, or biogas is automatically available.
7. It compares options by potential revenue/savings, labour, packaging and transport costs, minimum quantity, timing, risk, and evidence of outcome.
8. The user selects and approves the route. VIŠAK prepares records, tasks, and information for the recipient/operator.
9. After execution, actual sold/transferred/donated quantities, rejected quantities, costs, and any revenue are recorded.
10. The system analyses surplus patterns by product, day, shift, and site and suggests production-planning changes.

### Exceptions and risks
- Incomplete traceability or unknown storage conditions.
- Different shelf-life and safety profiles by product.
- Recipient capacity or storage/transport conditions are inadequate.
- No operator is available for small or irregular quantities.
- Reducing surplus must not create stockouts and lost sales.

### Success criteria
More complete records; less recurring surplus; a higher share of quantities safely and lawfully recovered; known actual cost/revenue; no unsupported safety or impact claims.

---

## S02 — Dough remnants and non-conforming products

### Situation and trigger
Dough remnants, batch deviations, or products that fail specification arise during preparation and baking.

### Information VIŠAK needs
Dough type and recipe, ingredients and allergens, process stage, time generated, quantity, temperature/conditions, reason for rejection, prior handling, and internal procedures.

### Workflow
1. An employee records the stream and reason: process remnant, recipe error, fermentation/production issue, equipment failure, damage, or appearance defect.
2. VIŠAK separates material by composition, process stage, time, and handling conditions.
3. It checks whether an approved internal rework procedure exists. It does not automatically recommend rework.
4. If no validated procedure exists or conditions are unknown, it flags the case for professional/safety assessment.
5. It analyses causes such as dosing, fermentation, temperature, timing, equipment, training, batch planning, or raw-material quality.
6. It evaluates preventive measures and their expected effect, cost, and risk.
7. For material that cannot return to food production, it investigates only external routes that have been legally and technically checked.
8. The user approves the corrective measure and handling route.
9. The system records actual quantity, destination, cost, and whether the cause was addressed.
10. Batch comparisons track scrap rates and recurrence of the same cause.

### Exceptions and risks
Contamination, unknown time/temperature, mixed recipes or allergens, dough incompatibility, process changes, and unauthorised return of material to production.

### Success criteria
Fewer recurring errors; clear traceability; only validated internal rework; lower scrap without compromising product quality or safety.

---

## S03 — Surplus creams, fillings, and pastry semi-finished products

### Situation and trigger
After production or a sales cycle, creams, fillings, sponges, layers, or other semi-finished products remain, with different compositions and remaining usable periods.

### Information VIŠAK needs
Recipe and ingredients, allergens, preparation date/time, heat treatment, storage conditions and temperature, equipment/product contact, batch, and internal use-by rules.

### Workflow
1. Each remainder is recorded separately or within a clearly defined batch; different compositions are not combined without assessment.
2. VIŠAK collects critical composition, time, and condition data.
3. If data are incomplete, it does not assume the semi-finished product is safe.
4. Reuse in another product is checked only against documented recipes, HACCP procedures, allergens, traceability, and approval by the responsible person.
5. Surplus causes are analysed: oversized batches, inaccurate sales forecasts, order changes, inconsistent dosing, or handling losses.
6. Preventive measures are explored: smaller batches, made-to-order production, better planning, and more accurate dosing.
7. For remnants not suitable for human consumption, separate verified handling routes are investigated; the system does not transfer assumptions from dry bread to perishable fillings.
8. The user/responsible qualified person approves the decision.
9. Quantity, decision, responsible person, reason, and outcome are recorded.
10. Analysis identifies which semi-finished products most often remain and their associated costs.

### Exceptions and risks
High microbiological risk from perishable ingredients; temperature deviations; incomplete time records; allergens; mixed batches; recipe-specific conditions.

### Success criteria
Complete identification and traceability; reduced surplus; no unvalidated reuse; fewer write-offs and clearer root causes.

---

## S04 — Packaging and other materials

### Situation and trigger
Cardboard, paper, film, plastic packaging, glass, metal, pallets, or other materials accumulate at the site.

### Information VIŠAK needs
Material/waste type and code if established, quantity, cleanliness/contamination, separation and storage method, available space, generation frequency, and existing contracts.

### Workflow
1. The user records the material, quantity, and point of generation.
2. VIŠAK helps separate streams and avoid mixing incompatible materials.
3. It checks whether material can be reused within the business before it is treated as waste.
4. For waste, classification and obligations are checked; the system does not assign a final code without sufficient data and appropriate confirmation.
5. It identifies potential collectors/operators and checks permits, territory, accepted streams, minimum quantities, preparation conditions, and costs.
6. Comparison includes sale value, collection cost, transport, storage, baler/equipment, and administrative obligations.
7. If an individual site's quantity is uneconomic, the system may investigate aggregation across sites without taking on the role of a physical collector.
8. The user selects the operator and approves the terms.
9. VIŠAK prepares a checklist and records; the authorised party performs collection.
10. Actual quantity, transfer documentation, cost or revenue, and deviations are recorded.

### Exceptions and risks
Food contamination, mixed materials, limited space, changing prices, invalid permits, or mismatch between waste code and operator authorisation.

### Success criteria
Better separation; less mixed waste; verified operator; lower total cost or recovered value; complete transfer records.

---

## S05 — Excessive energy and water consumption

### Situation and trigger
Energy or water consumption rises, costs deviate from normal levels, or consumption is high relative to production volume.

### Information VIŠAK needs
Meter readings and bills, period, production volume and mix, operating hours, equipment, tariffs, seasonal conditions, breakdowns, and process changes.

### Workflow
1. The user enters a bill/reading and basic production data.
2. VIŠAK checks period, units, completeness, and comparability.
3. It calculates indicators such as kWh/kg of product and litres of water/kg, comparing product categories and periods appropriately.
4. It identifies a deviation without treating it as proof of a fault or inefficiency.
5. It investigates possible causes: oven operation and preheating, idle running, insulation, doors/seals, refrigeration, compressors, leaks, cleaning, and shift organisation.
6. It proposes measures in sequence: inspection and maintenance, operational changes, equipment-level measurement, and only then investment options.
7. Technical work requires qualified-person and safety review; the system does not provide instructions for unauthorised work on electrical, gas, or pressure systems.
8. It estimates savings scenarios with explicit assumptions, investment, payback period, and uncertainty range.
9. The user approves measures; competent staff or service providers execute them.
10. After measurement, VIŠAK compares before/after consumption, adjusting for production volume and mix where possible.

### Exceptions and risks
Missing sub-metering, different tariffs, seasonal effects, product-mix changes, faulty meters, and incomparable periods.

### Success criteria
A confirmed deviation; a measure with a clear owner and cost; measured consumption change; no compromise to quality, hygiene, or safety.

---

## S06 — Equipment failures, downtime, and related losses

### Situation and trigger
A failure of an oven, mixer, refrigeration unit, or other equipment causes downtime, scrap, overtime, lost sales, or additional consumption.

### Information VIŠAK needs
Equipment and identifier, date/time, symptom, downtime duration, affected products/batches, scrap quantity, service cost, maintenance history, and failure frequency.

### Workflow
1. The user reports the failure and its consequences.
2. VIŠAK links the record to equipment, shift, production, and resulting losses.
3. It separates directly confirmed consequences from estimates (for example, lost sales).
4. It displays relevant breakdown and maintenance history.
5. It analyses possible patterns: frequency, recurring symptoms, maintenance timing, operating conditions, and production dependency.
6. It suggests organisational measures to reduce consequences and preventive-maintenance planning; technical diagnosis and repair remain with qualified service personnel.
7. Repair, replacement, or backup-capacity options are compared using quotations, expected service life, downtime cost, and risk—with assumptions stated explicitly.
8. The user approves the intervention and plan.
9. Actual cost, downtime, waste quantity, and return-to-service time are recorded.
10. The system tracks recurrence and whether the measure reduced losses.

### Exceptions and risks
Incomplete service records, incorrect diagnosis, safety-critical failures, data loss, and confusing estimated lost sales with actual financial loss.

### Success criteria
More complete equipment history; fewer unplanned stoppages; lower losses per failure; verified effectiveness of preventive measures.

---

## Capabilities shared across scenarios

Together, the scenarios require:
- a common profile of site, process, product, equipment, and partners;
- event and quantity records with units, timestamps, and data sources;
- a material catalogue and classification rules;
- batch and traceability support where relevant;
- regulatory and safety checkpoints;
- root-cause and prevention analysis;
- search and verification of external options;
- economic and impact comparison;
- decision approval and responsibility assignment;
- actual-outcome tracking and learning.

## Open questions for further analysis

1. Which data should be entered manually, and which could later be imported from existing systems?
2. Which scenarios are most frequent and valuable across different bakery business types?
3. Which checkpoints must always apply, and which depend on material/process?
4. Which external datasets and registers can reliably verify operators and regulatory requirements?
5. Which outcomes can be measured without complex integration?
6. Which capabilities are common to all scenarios and which require specialised handling?

## Boundaries and next step

These scenarios provide a basis for deriving functional requirements, data rules, control gates, and acceptance criteria. They do not define the user interface, technology stack, integrations, MVP, or business model. Before real-world use, the scenarios must be checked against actual business processes and professional/regulatory requirements.
