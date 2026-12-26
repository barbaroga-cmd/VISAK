# VIŠAK — New Implementation Foundation

**Status:** working foundation for the new prototype  
**Repository:** `barbaroga-cmd/VISAK`  
**Branch:** `rebuild/clean-prototype`

## 1. Purpose

VIŠAK is intended to be a practical digital tool for bakeries and pastry businesses to identify, prevent, record, and make better use of losses, written-off products, waste, and specific production residues. It is not merely a write-off ledger or a marketplace for selling or collecting waste.

The system should connect:
- operational recording and cost calculation;
- classification based on the actual characteristics of a product or material;
- a researched knowledge base of prevention and utilisation options;
- safety, regulatory, feasibility, and economic checks;
- outcome tracking and lessons learned.

## 2. Product boundaries

- The initial user is one bakery or pastry business using the system independently for its own operations.
- Data belonging to separate independent businesses must remain separate. A network, marketplace, pooled quantities, and coordination between businesses are outside the product scope.
- VIŠAK is digital; it does not physically collect, transport, or process materials.
- Food safety, traceability, and legal compliance are mandatory constraints, not later add-ons.
- Examples and suggestions must not be presented as verified options without appropriate evidence and checks.

## 3. Initial recording structure

The initial recording screen must clearly separate three streams:

1. **Write-off (Otpis)** — food products removed from regular sale, including unsold, damaged, expired, quality-rejected, or otherwise withdrawn products.
2. **Waste (Otpad)** — non-food materials and residues from production processes.
3. **Specific residues (Specifični ostaci)** — special streams requiring their own classification and rules, such as used frying oil.

These streams must not be collapsed into one generic list. Each requires its own classification, data, risks, and utilisation knowledge base.

## 4. Initial categories within “Otpis”

Show these as distinct entry points:

- **Bread (Hleb)**
- **White pastries (Bela peciva)**
- **Laminated pastries (Laminirana peciva)**
- **Fried pastries (Pržena peciva)**
- **Cakes and sweet products (Kolači i slatki program)**

Each category needs its own subcategories and attributes. Classification must account for composition, additions, fillings/toppings, surface treatment, preparation process, product condition, and any other properties that change safety or utilisation suitability.

Example: seeded or dark bread must not automatically inherit a breadcrumb recommendation that may apply to a suitable white bread. Similar product names are not sufficient grounds for a recommendation.

## 5. Product catalogue and recording principles

- The catalogue describes a product and its stable characteristics once.
- A daily record selects an existing product and captures quantity, unit, date/time, write-off reason, and condition.
- Users can add a product that is not yet in the catalogue, with the required attributes.
- The system must not require stable product characteristics to be re-entered for every record.
- Calculations must show the quantities, units, and unit costs used; unknown values must never be invented.

## 6. Utilisation knowledge base and recommendations

For each relevant combination of characteristics, research separately:
- reuse;
- repurposing / upcycling;
- recycling;
- other permitted utilisation routes;
- prevention or reduction of the loss.

Where applicable, each option must include:
- the exact characteristics and condition for which it applies;
- required conditions, treatment, and equipment;
- safety and regulatory checks;
- limitations and rejection criteria;
- required costs, potential value, and economic assessment;
- confidence level and sources.

Recommendations must be conditional and explainable. If information or safety evidence is insufficient, the system must request missing details or withhold the recommendation.

## 7. Target for the new technical foundation

- Create clean new prototype code rather than continuing to patch the existing monolithic prototypes.
- Target a mobile-friendly, installable PWA.
- In the first working phase, use on-device local storage, with a clear warning that this is not a secure multi-user production database or cross-device synchronisation.
- Keep the phone workflow simple and understandable.
- Keep the architecture modular enough to extend categories, rules, and knowledge bases without rewriting the whole application.
- Do not introduce a backend, integrations, accounts, or a commercial model until justified by a decision and a realistic verification path.

## 8. What this foundation does not approve

This document does not validate market demand, willingness to pay, the legal suitability of any specific process, a final MVP, or production readiness. Specific utilisation recommendations require research and verification of sources, operating conditions, and regulations.
