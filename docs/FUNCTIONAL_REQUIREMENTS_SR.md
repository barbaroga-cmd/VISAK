# VIŠAK — Specifikacija funkcionalnih zahteva

**Verzija:** 0.1  
**Datum:** 25.12.2026.  
**Status:** Radni kandidati za funkcionalne zahteve; nisu konačno odobreni, prioritizovani niti dodeljeni MVP-u.

## 1. Svrha i основа

Dokument prevodi funkcionalnu mapu F01–F16 i scenarije S01–S06 u zahteve koji opisuju očekivano ponašanje sistema i proverljive kriterijume prihvatanja.

Polazni dokumenti:
- docs/FUNCTIONAL_MAP_SR.md
- docs/USER_SCENARIOS_SR.md
- docs/REGULATORY_AND_SAFETY_FRAMEWORK_SR.md

Ova specifikacija je podređena Povelji projekta i Dnevniku odluka. Svi zahtevi imaju status **predloženo — za razradu i validaciju**. Prioriteti, MVP uključivanje i odobrenje za implementaciju nisu određeni.

Kriterijumi prihvatanja opisuju šta mora biti proverljivo, ali ne propisuju tehničko rešenje.

## 2. Zajednički funkcionalni zahtevi

### FR-001 — Profil poslovanja i lokacija
**Zahtev:** Sistem omogućava evidentiranje profila poslovanja, jedne ili više lokacija, tipova proizvoda, procesa i relevantnih radnih uslova.  
**Prihvatanje:** korisnik može kreirati/izmeniti profil i lokacije; događaji se povezuju sa lokacijom; poslovni i lokacijski podaci su razdvojivi; nepoznati podaci nisu predstavljeni kao potvrđeni.  
**Veza:** F01; S01–S06.

### FR-002 — Korisničke uloge i pristup
**Zahtev:** Sistem podržava različite korisničke uloge i prava pristupa prema odgovornostima.  
**Prihvatanje:** ograničene radnje nisu dostupne neovlašćenoj ulozi; značajne izmene imaju podatak o korisniku; pristup se može ograničiti po ulozi.  
**Veza:** F01, F15; S01–S06.

### FR-003 — Evidencija tokova i događaja
**Zahtev:** Sistem omogućava evidentiranje nastanka, potrošnje, gubitka, viška, škarta, predaje i drugih relevantnih događaja.  
**Prihvatanje:** zapis podržava vrstu toka, količinu, jedinicu, vreme, lokaciju i proces; uzrok može biti poznat, nepoznat ili pretpostavljen; zapis se povezuje sa proizvodom, serijom, smenom ili opremom kada je relevantno; ne traže se neprimenljiva polja.  
**Veza:** F02; S01–S06.

### FR-004 — Poreklo i pouzdanost podataka
**Zahtev:** Sistem razlikuje merenja, dokumentovane podatke, izjave korisnika, procene i pretpostavke.  
**Prihvatanje:** ključna vrednost može imati izvor i način dobijanja; procena je jasno označena; nedostajući podatak može ostati nepoznat; izveštaji zadržavaju oznaku porekla.  
**Veza:** F02, F04, F06; S01–S06.

### FR-005 — Merne jedinice i periodi
**Zahtev:** Sistem podržava količine u odgovarajućim jedinicama i poređenje kroz vremenske periode.  
**Prihvatanje:** svaka količina ima jedinicu; konverzija se radi samo uz validno pravilo; neuporedive jedinice ili periodi izazivaju upozorenje; izveštaj prikazuje jedinicu i period.  
**Veza:** F02, F04; S01–S06.

### FR-006 — Dokumenti i dokazi
**Zahtev:** Zapisi mogu biti povezani sa fotografijama, računima, merenjima, deklaracijama, ponudama i potvrdama.  
**Prihvatanje:** dokaz je vezan za konkretan zapis/slučaj; čuvaju se datum i kontekst; nedostajući dokaz nije prikazan kao postojeći; korisnik može videti koji zaključak se oslanja na dokaz.  
**Veza:** F02, F07–F09, F12; S01–S06.

### FR-007 — Istorija izmena
**Zahtev:** Sistem čuva istoriju značajnih izmena podataka i odluka.  
**Prihvatanje:** dostupne su prethodna i nova vrednost; beleže se korisnik i vreme; ispravka ne briše prethodno stanje; istorija je dostupna ovlašćenim korisnicima.  
**Veza:** F02, F15; S01–S06.

### FR-008 — Katalog proizvoda i materijala
**Zahtev:** Sistem omogućava dosledno opisivanje proizvoda, sirovina, poluproizvoda, ambalaže i drugih materijala.  
**Prihvatanje:** stavka ima naziv, kategoriju, sastav/materijal i relevantne osobine; alergeni, sastojci životinjskog porekla i kontaminacija beleže se kada su važni; klasifikacija može biti privremena ili potvrđena; nedostajući važni podaci su vidljivi.  
**Veza:** F03; S01–S04.

### FR-009 — Serije i sledljivost
**Zahtev:** Sistem omogućava povezivanje relevantnih proizvoda i materijala sa serijom, vremenom nastanka, rukovanjem i odredištem.  
**Prihvatanje:** serija se povezuje sa ulaznim sastojcima i izlaznim proizvodom/ostatkom kada podaci postoje; beleže se statusi i predaje; nepoznata karika je označena kao praznina; istorija serije može se pregledati.  
**Veza:** F02, F03, F07, F11; S01–S03.

### FR-010 — Bezbednosne i kvalitativne kontrolne tačke
**Zahtev:** Pre preporuke za hranu, poluproizvod ili materijal sa bezbednosnim ograničenjima sistem proverava dovoljnost podataka i relevantne kontrolne tačke.  
**Prihvatanje:** prikazuju se relevantne provere sastava, alergena, vremena, temperature, čuvanja i sledljivosti; nedostatak kritičnih podataka sprečava prikaz opcije kao potvrđene/odobrene; sistem ne potvrđuje samostalno bezbednost hrane i ne zamenjuje HACCP odgovornost; odobrenje odgovornog lica može se evidentirati.  
**Veza:** F07; S01–S03.

### FR-011 — Regulatorni status i dozvoljenost
**Zahtev:** Sistem razlikuje proizvod, hranu, potencijalni nusproizvod, otpad i nepoznat status i identifikuje potrebne pravne provere.  
**Prihvatanje:** status može biti nepoznat, privremen ili potvrđen odgovarajućim postupkom; AI procena nije konačna pravna klasifikacija; za predloženi put prikazuju se obaveze, dozvole i otvorene provere; provera operatera ima izvor i datum.  
**Veza:** F07, F09; S01–S04.

### FR-012 — Izvori znanja i aktuelnost
**Zahtev:** Važne tehničke, tržišne i regulatorne tvrdnje povezane su sa izvorom, datumom provere i pouzdanošću.  
**Prihvatanje:** izvor se može otvoriti; datum/status aktuelnosti prikazuje se kada je poznat; zastareo ili neproveren podatak je označen; nedostatak izvora nije prikriven sigurnom tvrdnjom.  
**Veza:** F07–F09, F14; S01–S06.

### FR-013 — Analiza uzroka i odstupanja
**Zahtev:** Sistem analizira dostupne podatke radi prepoznavanja obrazaca i mogućih uzroka gubitaka ili prekomerne potrošnje.  
**Prihvatanje:** podaci se mogu povezati po proizvodu, procesu, lokaciji, smeni, vremenu i opremi; nepotvrđeni uzroci su označeni kao hipoteze; prikazuju se podaci koji podržavaju ili osporavaju hipotezu; korelacija se ne predstavlja kao uzročnost.  
**Veza:** F05, F06; S01–S06.

### FR-014 — Predlozi za prevenciju
**Zahtev:** Sistem predlaže mere za sprečavanje ili smanjenje gubitaka pre razmatranja postupanja sa već nastalim otpadom.  
**Prihvatanje:** predlog je vezan za problem/obrazac; prikazuje obrazloženje, očekivani efekat, napor/trošak i rizik kada su poznati; očekivani i ostvareni rezultat su odvojeni; sistem ne menja automatski proizvodnju, recepture ili opremu.  
**Veza:** F05; S01–S06.

### FR-015 — Praćenje mera
**Zahtev:** Sistem prati odobrene preventivne i korektivne mere i njihovo dejstvo.  
**Prihvatanje:** mera ima opis, odgovorno lice, datum i status; beleže se početne i naknadne vrednosti; poređenje uzima u obzir period i obim proizvodnje gde je moguće; neproverena mera nije označena kao uspešna.  
**Veza:** F05, F12; S01–S06.

### FR-016 — Istraživanje puteva postupanja
**Zahtev:** Sistem istražuje opcije prevencije, ponovne upotrebe, doniranja, prodaje, reciklaže, prerade ili drugog postupanja primerenog materijalu.  
**Prihvatanje:** opcije odgovaraju poznatom sastavu, količini, stanju i statusu; neproverene opcije su označene; tehnička mogućnost nije predstavljena kao zakonska dozvoljenost; razlog odbacivanja opcije može se evidentirati.  
**Veza:** F08; S01–S04.

### FR-017 — Pronalaženje i provera partnera
**Zahtev:** Sistem omogućava pronalaženje potencijalnih primalaca, kupaca, sakupljača, operatera i stručnih pružalaca usluga.  
**Prihvatanje:** profil partnera može sadržati prihvatljive materijale, lokaciju, količinske uslove, kontakt i izvor; dozvole za regulisanu delatnost prikazuju se kao proverene samo uz dokaz; neproveren partner nije označen kao odobren; datum poslednje provere je vidljiv.  
**Veza:** F09, F14; S01, S04.

### FR-018 — Poređenje opcija
**Zahtev:** Sistem poredi izvodljive opcije prema relevantnim kriterijumima.  
**Prihvatanje:** poređenje obuhvata primenljive kriterijume bezbednosti, zakonitosti, troška, prihoda/uštede, logistike, vremena, kapaciteta i uticaja; prikazuju se pretpostavke i nepoznanice; obrazložen je redosled; opcija koja nije prošla obaveznu kontrolu ne može biti preporučena kao odobrena.  
**Veza:** F10; S01–S06.

### FR-019 — Obrazložena preporuka
**Zahtev:** Sistem prikazuje preporuku са доказима, претпоставкама, ограничењима, нивоом поузданости и следећим корацима.  
**Prihvatanje:** приказани су разлог и алтернативе; чињенице су раздвојене од процена; недостајуће провере су наведене; систем може закључити да нема довољно података за препоруку.  
**Veza:** F06, F10; S01–S06.

### FR-020 — Одобравање одлука
**Zahtev:** Пословне одлуке остају под контролом овлашћеног корисника.  
**Prihvatanje:** корисник може прихватити, одбити или одложити препоруку; бележе се одлука, корисник, време и образложење; одбијање не брише анализу; систем не извршава радњу са пословним, безбедносним или правним последицама само зато што ју је предложио.  
**Veza:** F10, F11, F15; S01–S06.

### FR-021 — Задаци и контролне листе
**Zahtev:** Одобрене мере могу се претворити у задатке са одговорним лицем, роком и статусом.  
**Prihvatanje:** задатак је повезан са случајем/мером/одлуком; статуси разликују планирано, у току, завршено и блокирано; бележе се блокада и разлог; завршетак задатка не значи аутоматски остварен резултат.  
**Veza:** F11; S01–S06.

### FR-022 — Предаја и реализација
**Zahtev:** Систем евидентира реализацију одобреног поступања и стварну предају материјала спољном учеснику.  
**Prihvatanje:** запис садржи датум, количину, јединицу, примаоца/оператера и доказ када је доступан; одбијена количина се бележи одвојено; предаја није завршена без потврде/доказа; VIŠAK не обавља физичко сакупљање, транспорт или прераду.  
**Veza:** F11, F12; S01, S04.

### FR-023 — Стварни исходи и финансије
**Zahtev:** Систем одвојено евидентира стварне количине, трошкове, приходе и процењене користи.  
**Prihvatanje:** стварни трошак/приход може имати доказ; процењена уштеда остаје означена као процена; планирани и стварни исход могу се упоредити; непознат финансијски резултат није нула.  
**Veza:** F04, F12; S01–S06.

### FR-024 — Извештаји и показатељи
**Zahtev:** Систем обезбеђује преглед губитака, ресурса, мера и исхода по времену и организационим димензијама.  
**Prihvatanje:** извештај приказује количине, трошкове, узроке и статусе; сваки показатељ има основу/формулу, јединицу и период; упозорава се на непотпуне или неупоредиве податке; могуће је филтрирање по локацији, категорији и периоду.  
**Veza:** F13; S01–S06.

### FR-025 — База знања и каталог решења
**Zahtev:** Систем одржава структурисано знање о материјалима, технологијама, поступцима, ограничењима и партнерима.  
**Prihvatanje:** запис има категорију, опис, извор и датум провере када су доступни; технички услови се повезују са материјалима/поступцима; непроверене информације су одвојене; измена базе не мења доказе коришћене у ранијој одлуци.  
**Veza:** F14; S01–S06.

### FR-026 — Поверљивост и контрола података
**Zahtev:** Систем управља приступом пословним и личним подацима према улози и одобреној сврси.  
**Prihvatanje:** корисник приступа само овлашћеним подацима; контакти партнера нису аутоматски јавни; извоз/дељење су ограничени; корисник може видети основне информације о томе шта се дели и са ким.  
**Veza:** F15; S01–S06.

### FR-027 — Увоз и повезивање спољних података
**Zahtev:** Систем прихвата податке из спољних извора када је интеграција доступна и одобрена.  
**Prihvatanje:** увезени подаци чувају извор и време увоза; неуспешан/делимичан увоз је видљив; проверава се основна доследност јединица и обавезних поља; ручни и увезени подаци могу се разликовати.  
**Veza:** F16; S01, S05, S06.

## 3. Захтеви специфични за сценарије

### FR-028 — Анализа непродатих производа
**Zahtev:** Систем повезује производњу, продају и преостале количине ради откривања образаца вишка.  
**Prihvatanje:** произведене, продате и преостале количине могу се прегледати за исти производ/период; понављање вишка се идентификује по дану, смени, производу или локацији када подаци постоје; предлог производње приказује ризик несташице; план се не мења аутоматски.  
**Veza:** S01; F05, F06.

### FR-029 — Остаци теста и неуспели производи
**Zahtev:** Систем евидентира остатке теста и неуспеле производе по саставу, фази процеса, времену и разлогу.  
**Prihvatanje:** различити токови се евидентирају одвојено; интерни rework се приказује само уз одобрену релевантну процедуру; непознати услови активирају упозорење/стручну проверу; узроци се анализирају по серијама и сменама.  
**Veza:** S02; F02, F03, F07.

### FR-030 — Посластичарски полупроизводи
**Zahtev:** Систем води одвојене евиденције кремова, филова и других кварљивих полупроизвода, укључујући састав, алергене, време и услове чувања.  
**Prihvatanje:** различите рецептуре/серије се не спајају аутоматски; поновна употреба се не предлаже без релевантних података и одобрене процедуре; недостајући критични подаци спречавају приказ као безбедно/одобрено; анализирају се учесталост и трошак вишка.  
**Veza:** S03; F02, F03, F07.

### FR-031 — Разврставање амбалаже и материјала
**Zahtev:** Систем подржава раздвајање материјала по врсти, чистоћи, контаминацији и условима прихватања.  
**Prihvatanje:** главни токови су различито евидентирани; контаминација и мешање могу се забележити; услови оператера повезани су са током; систем упозорава на познато неподударање са условима прихватања.  
**Veza:** S04; F03, F07, F09.

### FR-032 — Анализа енергије и воде
**Zahtev:** Систем анализира потрошњу енергије и воде у односу на време, обим и структуру производње.  
**Prihvatanje:** потрошња се уноси из рачуна или очитавања; показатељи приказују основу и период; уочено одступање је раздвојено од потврђеног узрока; мере приказују претпоставке, могуће трошкове и потребу за стручном провером.  
**Veza:** S05; F04, F06, F12.

### FR-033 — Регистар опреме и кварова
**Zahtev:** Систем евидентира опрему, кварове, одржавање, застоје и повезане губитке.  
**Prihvatanje:** квар је повезан са опремом и периодом застоја; бележе се погођени производи/серије и шкарт; потврђени трошкови су одвојени од процењене изгубљене продаје; историја приказује понављања.  
**Veza:** S06; F02, F04, F06.

### FR-034 — Праћење одржавања
**Zahtev:** Систем подржава планирање превентивног одржавања и анализу поновљених кварова.  
**Prihvatanje:** евидентирају се план, одговорно лице, сервис и исход; одложено/пропуштено одржавање може се означити; понављање квара после интервенције може се идентификовати; систем не поставља техничку дијагнозу нити одобрава небезбедну поправку.  
**Veza:** S06; F05, F06, F11.

## 4. Међузависности и контролне тачке

- FR-010 и FR-011 су предуслови за релевантне препоруке у S01–S04.
- FR-004 и FR-005 су основа поузданих прорачуна и извештаја.
- FR-013 и FR-014 повезују евиденцију са превенцијом.
- FR-017 и FR-018 зависе од актуелних и проверљивих података о партнерима и условима прихватања.
- FR-020 чува границу између препоруке система и пословне одлуке.
- FR-022 и FR-023 раздвајају планирану реализацију од стварног исхода.

## 5. Отворена питања и границе

Ова верзија не одређује:
- приоритете и MVP;
- тачна обавезна поља по врсти записа;
- детаљна правила класификације свих материјала;
- конкретне изворе и интеграције;
- алгоритме, формуле и прагове;
- правни статус и доступност сваког пута поступања;
- модел и учесталост провере партнера;
- коначну матрицу улога;
- нефункционалне захтеве, архитектуру, технологију и интерфејс;
- пословни модел.

## 6. Правила измене захтева

- Сваки захтев има јединствени ID.
- Значење постојећег ID-а не мења се неприметно; значајне измене се документују.
- Нови захтев мора имати извор у функционалној области, сценарију, регулаторној обавези или потврђеној потреби.
- Дупликати се спајају уз очување трагова порекла.
- Захтев без проверљивих критеријума није спреман за одобрење.
- Приоритети се додељују након анализе вредности, ризика, зависности и изводљивости.

## 7. Предложени наредни корак

Проверити покривеност: да ли сваки корак сценарија има одговарајући захтев, да ли су све функционалне области F01–F16 оправдано покривене и да ли постоје дупликати или празнине. Потом разрадити нефункционалне захтеве, па тек онда приступити приоритизацији.
