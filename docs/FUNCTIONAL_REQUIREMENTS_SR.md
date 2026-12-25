# VIŠAK — Specifikacija funkcionalnih zahteva

**Verzija:** 0.2  
**Datum:** 25.12.2026.  
**Status:** Radna specifikacija funkcionalnih zahteva, verzija 0.2; kandidatski zahtevi za dalju validaciju, bez konačnog odobrenja, prioritizacije ili dodele MVP-u.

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
**Zahtev:** Sistem omogućava pronalaženje, kategorizaciju i proveru potencijalnih primalaca, kupaca, sakupljača, operatera, laboratorija, konsultanata, servisera i drugih stručnih pružalaca usluga.
**Prihvatanje:** profil partnera može sadržati tip uloge, prihvatljive materijale/usluge, lokaciju i teritoriju rada, količinske i kvalitativne uslove, kapacitet, kontakt, izvor i datum provere; regulisane dozvole prikazuju se kao proverene samo uz odgovarajući dokaz; neproveren ili zastareo podatak jasno je označen; datum sledeće provere može se odrediti; veza sa partnerom može se evidentirati u svakom relevantnom scenariju S01–S06; partner nije automatski odobren samo zato što je pronađen.
**Veza:** F09, F14; S01–S06.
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
**Prihvatanje:** запис садржи датум, количину, јединицу, примаоца/оператера и доказ када је доступан; одбијена количина се бележи одвојено; догађај предаје може бити евидентиран као пријављен/непотврђен, али се као потврђена предаја приказује тек када постоји одговарајућа потврда или доказ; статус и порекло потврде су видљиви; VIŠAK не обавља физичко сакупљање, транспорт или прераду.
**Veza:** F11, F12; S01, S04.

### FR-023 — Stvarni ishodi, finansije i potvrda koristi
**Zahtev:** Sistem odvojeno evidentira stvarne količine, troškove, prihode, ostvarene uštede i procenjene koristi, uz osnovu za njihovo izračunavanje.
**Prihvatanje:** stvarni trošak/prihod može imati račun, ponudu, očitavanje ili drugi dokaz; procenjena korist ostaje označena kao procena; planirano, procenjeno i ostvareno prikazuju se odvojeno; ušteda se potvrđuje samo na osnovu uporedivih podataka pre i posle mere, uz evidentiranu osnovnu liniju, period, obim i strukturu proizvodnje i relevantne tarife/uslove kada su dostupni; poznate promene obima, sezonalnosti ili drugih faktora navode se kao ograničenja; nepoznat finansijski rezultat nije nula.
**Veza:** F04, F12; S01–S06.
### FR-024 — Извештаји и показатељи
**Zahtev:** Систем обезбеђује преглед губитака, ресурса, мера и исхода по времену и организационим димензијама.  
**Prihvatanje:** извештај приказује количине, трошкове, узроке и статусе; сваки показатељ има основу/формулу, јединицу и период; упозорава се на непотпуне или неупоредиве податке; могуће је филтрирање по локацији, категорији и периоду.  
**Veza:** F13; S01–S06.

### FR-025 — База знања и каталог решења
**Zahtev:** Систем одржава структурисано знање о материјалима, технологијама, поступцима, ограничењима и партнерима.  
**Prihvatanje:** запис има категорију, опис, извор и датум провере када су доступни; технички услови се повезују са материјалима/поступцима; непроверене информације су одвојене; измена базе не мења доказе коришћене у ранијој одлуци.  
**Veza:** F14; S01–S06.

### FR-026 — Poverljivost, izolacija i kontrola deljenja podataka
**Zahtev:** Sistem izoluje podatke različitih poslovnih subjekata i upravlja pristupom poslovnim i ličnim podacima prema ulozi, lokaciji i odobrenoj svrsi.
**Prihvatanje:** korisnik jednog poslovnog subjekta ne može pristupiti podacima drugog bez izričitog ovlašćenja; pristup može biti ograničen na lokacije i odgovornosti; deljenje konkretnog skupa podataka zahteva evidentirano odobrenje ovlašćenog lica i navodi primaoca, obim, svrhu i vreme; korisnik može pregledati aktivna deljenja i istoriju; pristup/deljenje može biti opozvano, a opoziv se evidentira; izvoz i javno prikazivanje su ograničeni; partneri i drugi korisnici ne dobijaju pristup automatski.
**Veza:** F01, F15; S01–S06.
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

### FR-030 — Poslastičarski poluproizvodi
**Zahtev:** Sistem vodi odvojene evidencije kremova, filova i drugih kvarljivih poluproizvoda, uključujući sastav, alergene, seriju, vreme nastanka, vremensko-temperaturne događaje, uslove čuvanja i odredište.
**Prihvatanje:** različite recepture/serije se ne spajaju automatski; beleže se relevantna vremena i temperature nastanka, hlađenja, skladištenja, izlaganja, prenosa i ponovne upotrebe kada su primenljivi; prekid ili nepoznatost kontrolisanih uslova označava se kao kritična praznina; sistem ne izmišlja univerzalne rokove ili temperaturne pragove; ponovna upotreba se ne predlaže bez relevantnih podataka i važeće, verzionisane procedure; evidentira se odgovorno lice i njegovo odobrenje; nedostajući kritični podaci sprečavaju prikaz opcije kao bezbedne/odobrene; analiziraju se učestalost i trošak viška.
**Veza:** S03; F02, F03, F07, F11.
### FR-031 — Разврставање амбалаже и материјала
**Zahtev:** Систем подржава раздвајање материјала по врсти, чистоћи, контаминацији и условима прихватања.  
**Prihvatanje:** главни токови су различито евидентирани; контаминација и мешање могу се забележити; услови оператера повезани су са током; систем упозорава на познато неподударање са условима прихватања.  
**Veza:** S04; F03, F07, F09.

### FR-032 — Analiza energije i vode
**Zahtev:** Sistem analizira potrošnju energije i vode u odnosu na vreme, obim i strukturu proizvodnje i omogućava proveru efekta sprovedenih mera.
**Prihvatanje:** potrošnja se unosi iz računa ili očitavanja uz izvor, period i jedinicu; pre sprovođenja mere definiše se osnovna linija na osnovu raspoloživih uporedivih perioda; poređenje pre/posle prikazuje sirove vrednosti i normalizovane pokazatelje po obimu/strukturi proizvodnje kada je moguće; uzimaju se u obzir tarife, sezonalnost, radno vreme i poznate promene procesa; projektovana i izmerena ušteda prikazuju se odvojeno; neuporedivi ili nepotpuni podaci sprečavaju tvrdnju o potvrđenoj uštedi; predložene mere prikazuju pretpostavke, troškove i potrebu za stručnom proverom.
**Veza:** S05; F04, F06, F12.
### FR-033 — Регистар опреме и кварова
**Zahtev:** Систем евидентира опрему, кварове, одржавање, застоје и повезане губитке.  
**Prihvatanje:** квар је повезан са опремом и периодом застоја; бележе се погођени производи/серије и шкарт; потврђени трошкови су одвојени од процењене изгубљене продаје; историја приказује понављања.  
**Veza:** S06; F02, F04, F06.

### FR-034 — Праћење одржавања
**Zahtev:** Систем подржава планирање превентивног одржавања и анализу поновљених кварова.  
**Prihvatanje:** евидентирају се план, одговорно лице, сервис и исход; одложено/пропуштено одржавање може се означити; понављање квара после интервенције може се идентификовати; систем не поставља техничку дијагнозу нити одобрава небезбедну поправку.  
**Veza:** S06; F05, F06, F11.


### FR-035 — Grupisanje kompatibilnih količina
**Zahtev:** Sistem omogućava digitalno prepoznavanje i usaglašavanje kompatibilnih količina materijala iz više lokacija ili nezavisnih poslovnih subjekata radi provere zajedničkih uslova prihvata i potencijalno održivije realizacije.
**Prihvatanje:** grupisanje se predlaže samo kada su materijal, status, kvalitet, kontaminacija, količina, pakovanje i drugi relevantni uslovi kompatibilni; sistem proverava minimalne količine, teritoriju, rokove, kapacitet i uslove primaoca/operatera; svaki učesnik zasebno odobrava konkretan obim podataka koji se deli i svoje učešće; podaci o pojedinačnom poreklu i količini dostupni su samo učesniku na koga se odnose i drugim izričito ovlašćenim licima; ostali učesnici dobijaju samo podatke neophodne za dogovorenu svrhu, po mogućstvu u zbirnom obliku; definišu se količine, termini i odgovornosti samih učesnika; promena uslova pokreće novu proveru i, kada menja договорени обим, ново одобрење; VIŠAK не преузима физичко сакупљање, транспорт, складиштење, власништво над материјалом, уговорну одговорност учесника нити правну улогу оператера.
**Veza:** F09–F11, F15; S04, uz moguću primenu na druge materijalne tokove kada je opravdano.

### FR-036 — Ekonomsko poređenje intervencija na opremi
**Zahtev:** Sistem podržava upoređivanje opcija popravke, zamene i obezbeđivanja rezervnog kapaciteta za opremu, na osnovu dostupnih podataka i ponuda.
**Prihvatanje:** poređenje, kada su podaci dostupni, obuhvata jednokratne i tekuće troškove, ponude, procenjeni preostali vek, očekivano održavanje, istoriju i rizik ponovljenog kvara, trošak zastoja i posledične gubitke; pretpostavke, rasponi i nepoznanice su vidljivi; scenariji nisu predstavljeni kao tehnička dijagnoza ili garancija; preporuka zahteva proveru kvalifikovanog servisera i odobrenje odgovornog lica; stvarni trošak i ishod povezuju se sa FR-023.
**Veza:** F04–F06, F10–F12; S06.

### FR-037 — Podsetnici i ponovna provera
**Zahtev:** Sistem podržava podsetnike i zadatke za ponovnu proveru podataka, partnera, dozvola, ponuda, uslova prihvata, procedura i regulatornih izvora čija aktuelnost može da istekne ili se promeni.
**Prihvatanje:** zapis koji zahteva proveru može imati datum poslednje i sledeće provere, odgovorno lice i status; podsetnik se aktivira prema evidentiranom roku ili promeni koju je sistem stvarno primio ili pouzdano registrovao; ne podrazumeva se neprekidno praćenje svih spoljnih izvora niti automatsko otkrivanje svake promene; propuštena ili neuspešna provera prikazuje se kao otvorena; zastareo podatak ne prikazuje se kao aktuelno potvrđen; korisnik može odložiti ili zatvoriti zadatak uz beleženje razloga i dokaza; podsetnik sam po sebi ne potvrđuje važenje dozvole или правила.
**Veza:** F07, F09, F11, F14; S01–S06.

### FR-038 — Verzije regulatornih pravila i uticaj promena
**Zahtev:** Sistem čuva verzije regulatornih izvora i pravila korišćenih u klasifikaciji, proveri ili preporuci i identifikuje ranije aktivne slučajeve na koje nova ili izmenjena informacija može uticati.
**Prihvatanje:** zapis pravila sadrži izvor, relevantnu odredbu, datum objave/važenja i datum provere kada su poznati; ranija verzija korišćena u odluci ostaje sačuvana; promena izvora ne prepisuje istorijski osnov prethodne odluke; sistem može označiti povezane aktivne preporuke/slučajeve za ponovnu proveru uz obrazloženje i izvor; ne daje automatski konačno pravno tumačenje niti tvrdi da je promena primenljiva bez stručne provere.
**Veza:** F07, F14; S01–S06.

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
- детаљну политику чувања, брисања, резервних копија и реаговања на инциденте;
- конкретне рокове и механизам подсећања, који зависе од извора/врсте записа;
- нефункционалне захтеве, архитектуру, технологију и интерфејс;
- пословни модел.

## 6. Правила измене захтева

- Сваки захтев има јединствени ID.
- Значење постојећег ID-а не мења се неприметно; значајне измене се документују.
- Нови захтев мора имати извор у функционалној области, сценарију, регулаторној обавези или потврђеној потреби.
- Дупликати се спајају уз очување трагова порекла.
- Захтев без проверљивих критеријума није спреман за одобрење.
- Приоритети се додељују након анализе вредности, ризика, зависности и изводљивости.

## 7. Наредни корак

Интегрисана провера функционалних и не-функционалних захтева налази се у `REQUIREMENTS_COVERAGE_REVIEW_SR.md` и њеној енглеској верзији. Не понављати општу проверу нити додавати нове захтеве без конкретно утврђене празнине. Следећи рад усмерити на малу групу критичних тест-сценарија и само оне нејасноће које спречавају њихову израду.
