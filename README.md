# VIŠAK

**VIŠAK** je radni naziv digitalnog sistema za prepoznavanje, sprečavanje, upravljanje i odgovorno iskorišćavanje gubitaka, otpada, nusproizvoda i nedovoljno iskorišćenih resursa u pekarama i poslastičarnicama.

> GitHub repository slug: VISAK. Naziv proizvoda u dokumentaciji: **VIŠAK**.

## Početni obuhvat
- Početno tržište: Srbija.
- Primarni korisnik: jedna pekara ili poslastičarnica koja samostalno koristi alat za svoje poslovanje.
- Svaki poslovni subjekt koristi svoje podatke nezavisno. Mreže, udruživanje količina i koordinacija između nezavisnih firmi nisu deo proizvoda.
- Spoljni operateri i pružaoci usluga mogu biti istraženi kao opcije za konkretnu pekaru, bez potrebe da budu korisnici VIŠAK-a.
- Fokus: sprečavanje gubitaka, identifikacija tokova, procena vrednosti, izbor najboljih opcija i praćenje rezultata.
- Sistem ne obavlja fizičko sakupljanje, transport ili preradu.

## Aplikacija — VIŠAK 2.0
- [Pokreni VIŠAK](index.html) — mobilno prilagođen radni prostor za evidenciju otpisa i otpada, katalog, osnovne uvide, izveštaje i upravljanje rezervnim kopijama.
- PWA osnova: `manifest.webmanifest`, `sw.js` i `icon.svg`.
- Podaci se čuvaju lokalno u pregledaču na uređaju. JSON rezervna kopija omogućava prenos i vraćanje zapisa; CSV služi za tabelarnu analizu.
- Aplikacija može da prikaže prethodne lokalne evidencije kroz migraciju iz ključeva `visak-ledger-v2` i `visak-radni-counts`. Originalni ključevi se ne brišu.
- Ovo je funkcionalna lokalna verzija za testiranje, ne cloud sinhronizacija, višekorisnički sistem ili potvrđena produkciona platforma.
- Stariji demonstracioni prototip ostaje sačuvan u `prototype/index.html`.

## Koncept proizvoda
1. **Inteligencija** — prepoznavanje, analiza, istraživanje i preporuka.
2. **Operativni alati** — evidencija, obračuni, planiranje, organizacija i praćenje.
3. **Znanje i istraživanje** — informacije o materijalima, tehnologijama, postupcima i propisima.

## Dokumentacija
- [Povelja projekta — SR](docs/PROJECT_CHARTER_SR.md) | [EN](docs/PROJECT_CHARTER_EN.md)
- [Istraživačka osnova — SR](docs/RESEARCH_BASELINE_SR.md) | [EN](docs/RESEARCH_BASELINE_EN.md)
- [Koncept proizvoda — SR](docs/PRODUCT_CONCEPT_SR.md) | [EN](docs/PRODUCT_CONCEPT_EN.md)
- [Upravljanje projektom — SR](docs/GOVERNANCE_SR.md) | [EN](docs/GOVERNANCE_EN.md)
- [Plan istraživanja — SR](docs/RESEARCH_PLAN_SR.md) | [EN](docs/RESEARCH_PLAN_EN.md)
- [Vodič za intervjue — SR](docs/INTERVIEW_GUIDE_SR.md) | [EN](docs/INTERVIEW_GUIDE_EN.md)
- [Obrazac pojedinačnog intervjua — SR](docs/INTERVIEW_RECORD_TEMPLATE_SR.md) | [EN](docs/INTERVIEW_RECORD_TEMPLATE_EN.md)
- [Registar истраживачких налаза — SR](docs/RESEARCH_FINDINGS_REGISTER_SR.md) | [EN](docs/RESEARCH_FINDINGS_REGISTER_EN.md)
- [Poziv potencijalnim učesnicima — SR](docs/OUTREACH_EMAIL_SR.md) | [EN](docs/OUTREACH_EMAIL_EN.md)
- [Upitnik putem e-pošte — SR](docs/EMAIL_QUESTIONNAIRE_SR.md) | [EN](docs/EMAIL_QUESTIONNAIRE_EN.md)
- [Operativni protokol istraživanja na daljinu — SR](docs/REMOTE_RESEARCH_PROTOCOL_SR.md) | [EN](docs/REMOTE_RESEARCH_PROTOCOL_EN.md)
- [Regulatorni i bezbednosni okvir — SR](docs/REGULATORY_AND_SAFETY_FRAMEWORK_SR.md) | [EN](docs/REGULATORY_AND_SAFETY_FRAMEWORK_EN.md)
- [Funkcionalna mapa — SR](docs/FUNCTIONAL_MAP_SR.md) | [EN](docs/FUNCTIONAL_MAP_EN.md)
- [Korisnički scenariji — SR](docs/USER_SCENARIOS_SR.md) | [EN](docs/USER_SCENARIOS_EN.md)
- [Specifikacija funkcionalnih zahteva — SR](docs/FUNCTIONAL_REQUIREMENTS_SR.md) | [EN](docs/FUNCTIONAL_REQUIREMENTS_EN.md)
- [Analiza pokrivenosti zahteva — SR](docs/REQUIREMENTS_COVERAGE_REVIEW_SR.md) | [EN](docs/REQUIREMENTS_COVERAGE_REVIEW_EN.md)
- [Specifikacija nefunkcionalnih zahteva — SR](docs/NON_FUNCTIONAL_REQUIREMENTS_SR.md) | [EN](docs/NON_FUNCTIONAL_REQUIREMENTS_EN.md)
- [Analiza pokrivenosti nefunkcionalnih zahteva — SR](docs/NFR_COVERAGE_REVIEW_SR.md) | [EN](docs/NFR_COVERAGE_REVIEW_EN.md)
- [Trenutno stanje](PROJECT_STATE.md)
- [Razvojni dnevnik](DEVELOPMENT_LOG.md)
- [Dnevnik odluka](DECISION_LOG.md)

## Status
Konceptualna i istraživačka osnova sada je praćena prvom funkcionalnom implementacijom VIŠAK 2.0. Pripremljeni su projektna osnova, istraživački materijali, regulatorni i bezbednosni okvir, funkcionalna mapa, početni skup korisničkih scenarija, specifikacija funkcionalnih zahteva verzije 0.2 sa 38 kandidatskih zahteva i naknadna provera pokrivenosti, kao i specifikacija nefunkcionalnih zahteva verzije 0.2 sa 24 kandidatska zahteva na srpskom i engleskom, unapređena nakon analize pokrivenosti, uz analizu njene pokrivenosti funkcionalnih zahteva, scenarija i regulatornih kontrola. Zahtevi nisu konačno odobreni niti prioritizovani. Intervjui nisu sprovedeni; tržišna potreba, spremnost na plaćanje i operativni uslovi nisu potvrđeni. Implementacija 2.0 je početna radna verzija; MVP, produkciona arhitektura, cloud sinhronizacija i tehnološke integracije nisu potvrđeni.

## Princip rada
Graditi praktično, dokazima potkrepljeno i postepeno. Razlikovati činjenice, zaključke, pretpostavke i nepoznanice. Bezbednost hrane, sledljivost i pravna usklađenost imaju prednost nad automatskim preporukama. Ne predstavljati procenjene mogućnosti kao potvrđene ishode.
