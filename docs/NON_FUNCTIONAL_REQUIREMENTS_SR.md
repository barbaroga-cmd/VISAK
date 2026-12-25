# VIŠAK — Specifikacija nefunkcionalnih zahteva

**Verzija:** 0.1  
**Datum:** 25.12.2026.  
**Status:** Radna specifikacija kandidatskih nefunkcionalnih zahteva; nije konačno odobrena, prioritizovana niti vezana za izabranu tehnologiju ili MVP.

## 1. Svrha i odnos prema funkcionalnim zahtevima

Ovaj dokument definiše kvalitativna i operativna svojstva koja VIŠAK mora da obezbedi, nezavisno od konkretne platforme, arhitekture ili tehnološkog rešenja.

Polazna dokumentacija:
- `FUNCTIONAL_REQUIREMENTS_SR.md` — funkcionalni zahtevi FR-001–FR-038;
- `FUNCTIONAL_MAP_SR.md` — funkcionalne oblasti F01–F16;
- `USER_SCENARIOS_SR.md` — scenariji S01–S06;
- `REGULATORY_AND_SAFETY_FRAMEWORK_SR.md`;
- `PROJECT_CHARTER_SR.md` i `GOVERNANCE_SR.md`.

Funkcionalni zahtevi opisuju šta sistem radi. Nefunkcionalni zahtevi opisuju kakav kvalitet, bezbednost, pouzdanost i operativno ponašanje mora da ima dok to radi.

Ovi zahtevi su kandidati za dalju razradu i validaciju. Ne predstavljaju izbor tehnologije, arhitekture, hosting provajdera, standarda sertifikacije, budžeta, MVP-a ili implementaciono odobrenje.

## 2. Pravila tumačenja i prioriteta

- Bezbednost ljudi, hrane, podataka i zakonitost imaju prednost nad brzinom, praktičnošću ili automatizacijom.
- Kritičan nedostatak podataka, neuspešna provera ili nepoznato stanje ne smeju biti prikriveni niti predstavljeni kao potvrda.
- Sistem treba da bude praktičan za svakodnevni rad u pekari i poslastičarnici, uključujući korišćenje telefona.
- Zahtevi moraju biti proverljivi testom, pregledom, demonstracijom ili dokumentovanim postupkom.
- Ciljne brojčane vrednosti koje zavise od opterećenja, troškova, rizika ili izabrane infrastrukture ne izmišljaju se u ovoj fazi. Moraju biti određene pre izbora rešenja i testiranja.
- Ako zahtev nije primenljiv na određeni kontekst, razlog i odluka o neprimenljivosti moraju biti dokumentovani.

## 3. Nefunkcionalni zahtevi

### NFR-001 — Zaštita podataka po poslovnom subjektu
**Zahtev:** Podaci različitih pekara, poslastičarnica i drugih poslovnih subjekata moraju biti izolovani tako da jedan korisnik ne može pristupiti podacima drugog bez izričitog ovlašćenja.
**Prihvatanje:** testovi pristupa potvrđuju da korisnik ne može čitati, menjati, pretraživati, izvoziti ili zaključivati podatke drugog poslovanja kroz korisnički interfejs, API, pretragu, izveštaje ili druge dostupne putanje; pokušaji neovlašćenog pristupa se odbijaju i beleže; izuzeci za odobreno zajedničko korišćenje ograničeni su na tačno odobreni obim.
**Veza:** FR-002, FR-026; F01, F15.

### NFR-002 — Autentifikacija i upravljanje sesijama
**Zahtev:** Identitet korisnika mora biti proveren pre pristupa zaštićenim podacima i funkcijama.
**Prihvatanje:** postoje dokumentovana pravila prijave, odjave, isteka i opoziva sesije; napuštene ili opozvane sesije ne omogućavaju dalji pristup; osetljive radnje zahtevaju odgovarajuću ponovnu proveru identiteta kada procena rizika to nalaže; autentifikacioni podaci nisu dostupni drugim korisnicima.
**Veza:** FR-002, FR-026; F15.

### NFR-003 — Ovlašćenja i najmanji potreban pristup
**Zahtev:** Pristup podacima i radnjama mora biti ograničen na najmanji obim potreban za dodeljenu ulogu, lokaciju i odgovornost.
**Prihvatanje:** matrica uloga i prava je dokumentovana; svaki zaštićeni resurs proverava ovlašćenje na strani sistema, a ne samo kroz prikaz interfejsa; promene uloga i pristupa evidentiraju se; testovi potvrđuju zabranu radnji van dodeljenih prava.
**Veza:** FR-002, FR-026; F01, F15.

### NFR-004 — Bezbednost prenosa i čuvanja podataka
**Zahtev:** Osetljivi podaci moraju biti zaštićeni tokom prenosa i skladištenja odgovarajućim savremenim merama.
**Prihvatanje:** komunikacija koristi odgovarajuću šifrovanu vezu; pristup skladištenim podacima ograničen je; izbor i konfiguracija kriptografskih mehanizama dokumentovani su; ne čuvaju se lozinke ili tajne u čitljivom obliku; izuzeci i ograničenja su evidentirani i obrazloženi.
**Veza:** FR-026, FR-027; F15, F16.

### NFR-005 — Bezbedno upravljanje tajnama i konfiguracijom
**Zahtev:** Lozinke, API ključevi, tokeni, pristupni podaci i druge tajne moraju biti zaštićeni od neovlašćenog pristupa i slučajnog objavljivanja.
**Prihvatanje:** tajne nisu upisane u javni kod, repozitorijum ili korisnički interfejs; pristup je ograničen; postoji postupak zamene/opoziva kompromitovane tajne; konfiguracija razvojne, testne i produkcione sredine je razdvojena.
**Veza:** FR-026, FR-027; F15, F16.

### NFR-006 — Evidencija bezbednosno značajnih događaja
**Zahtev:** Sistem mora evidentirati događaje potrebne za istragu zloupotrebe, greške ili neovlašćenog pristupa.
**Prihvatanje:** beleže se relevantne prijave, neuspešni pokušaji, promene prava, deljenja, izvozi i administrativne izmene; zapis sadrži vreme, vrstu događaja i relevantnog aktera kada je poznat; logovi ne izlažu nepotrebne lozinke, tokene ili sadržaj poverljivih podataka; pristup i rok čuvanja logova su kontrolisani.
**Veza:** FR-007, FR-026; F15.

### NFR-007 — Privatnost, transparentnost i kontrola deljenja
**Zahtev:** Obrada ličnih i poslovno poverljivih podataka mora biti ograničena na jasno određene svrhe, uz transparentnost i kontrolu korisnika.
**Prihvatanje:** korisniku su dostupne razumljive informacije o kategorijama podataka, svrsi i deljenju; prikupljaju se samo podaci potrebni za definisane funkcije; deljenje zahteva odgovarajuće ovlašćenje; postupci za pristup, ispravku, izvoz, brisanje ili ograničenje obrade razrađeni su prema primenljivim propisima; podaci različitih firmi ne koriste se za međusobno otkrivanje poslovnih informacija.
**Veza:** FR-026; F15.

### NFR-008 — Rokovi čuvanja, brisanje i minimizacija podataka
**Zahtev:** Podaci se čuvaju samo onoliko dugo koliko je opravdano svrhom, poslovnom potrebom ili zakonskom obavezom.
**Prihvatanje:** kategorije podataka imaju definisane rokove ili kriterijume čuvanja; postoje kontrolisani postupci za brisanje ili anonimizaciju; zakonski obavezni zapisi i dokazi ne brišu se suprotno obavezi; brisanje i izuzeci su evidentirani; rokovi se utvrđuju nakon pravne i poslovne provere.
**Veza:** FR-007, FR-026; F15.

### NFR-009 — Integritet i doslednost podataka
**Zahtev:** Sistem mora sprečiti neprimetno oštećenje, gubitak ili nedoslednu izmenu ključnih podataka.
**Prihvatanje:** validacije sprečavaju neispravne vrednosti i nedozvoljene kombinacije; povezani zapisi ostaju dosledni; neuspešna izmena ne ostavlja delimično stanje bez upozorenja i postupka oporavka; značajne izmene imaju istoriju; izveštaji ne prikazuju nepotpune proračune kao potpune.
**Veza:** FR-003–FR-007, FR-023–FR-025; F02, F04, F12, F13.

### NFR-010 — Rezervne kopije i oporavak
**Zahtev:** Sistem mora imati dokumentovan i proverljiv postupak rezervnog kopiranja i oporavka podataka.
**Prihvatanje:** obuhvat, učestalost, zaštita i rok čuvanja rezervnih kopija su definisani; povraćaj podataka se periodično testira; rezultati testova i neuspehi se evidentiraju; ciljevi prihvatljivog gubitka podataka (RPO) i vremena oporavka (RTO) određuju se prema poslovnom riziku pre produkcionog rada.
**Veza:** FR-003–FR-007, FR-026; F02, F15.

### NFR-011 — Dostupnost i kontinuitet rada
**Zahtev:** Sistem mora obezbediti nivo dostupnosti primeren poslovnoj upotrebi i jasno postupanje tokom prekida.
**Prihvatanje:** definišu se ciljevi dostupnosti i dozvoljeni periodi održavanja pre produkcionog rada; korisnik dobija razumljivu informaciju kada funkcija nije dostupna; prekid ne sme dovesti do lažne potvrde da je zapis, predaja ili zadatak uspešno završen; plan kontinuiteta i oporavka je dokumentovan.
**Veza:** FR-003, FR-021, FR-022, FR-027; F02, F11, F16.

### NFR-012 — Performanse i odziv
**Zahtev:** Uobičajene radnje moraju imati dovoljno brz odziv za praktičan svakodnevni rad, uključujući mobilne uređaje i slabiju mrežnu vezu.
**Prihvatanje:** definišu se reprezentativni scenariji i ciljni pragovi za učitavanje, pretragu, čuvanje i izveštavanje; performanse se mere pri dogovorenom broju korisnika i obimu podataka; dugotrajne radnje prikazuju status i ne blokiraju nepotrebno ceo sistem; ciljne vrednosti se utvrđuju pre izbora produkcionog rešenja.
**Veza:** FR-003, FR-017–FR-024, FR-027; F02, F09–F13, F16.

### NFR-013 — Mobilna upotrebljivost i prilagodljivost
**Zahtev:** Osnovne funkcije moraju biti upotrebljive na savremenim telefonima, bez obavezne upotrebe računara.
**Prihvatanje:** ključni tokovi mogu se završiti na telefonu; tekst, kontrole, tabele i obrasci prilagođavaju se uskom ekranu; unos količina, fotografisanje/prilaganje dokaza i pregled statusa ne zahtevaju precizne radnje koje su nepraktične na dodirnom ekranu; testiranje obuhvata stvarne mobilne uređaje i ograničenu širinu ekrana.
**Veza:** FR-001–FR-027; F01–F16.

### NFR-014 — Pristupačnost i razumljivost
**Zahtev:** Interfejs i informacije moraju biti razumljivi korisnicima sa različitim nivoima digitalnog iskustva i potrebama pristupačnosti.
**Prihvatanje:** navigacija i kontrole imaju jasne nazive; boja nije jedini način prenošenja statusa; tekst ima čitljiv kontrast i veličinu; obrasci objašnjavaju greške i obavezna polja; osnovni tokovi mogu se koristiti tastaturom i pomoćnim tehnologijama u meri primerenoj izabranoj platformi; proveravaju se relevantne smernice pristupačnosti pre produkcionog rada.
**Veza:** FR-001–FR-027; F01–F16.

### NFR-015 — Језик, локализација и регионални формати
**Zahtev:** Sistem mora podržati srpsko poslovno okruženje i jasno prikazivanje lokalnih podataka.
**Prihvatanje:** korisnički sadržaj dostupan je na srpskom jeziku; podržani su latinica i ćirilica tamo gde je primenljivo; datumi, decimalni separatori, jedinice i novčani iznosi prikazuju se dosledno; podrazumevana valuta za domaće poslovanje je RSD; uvezeni strani formati ne menjaju značenje podataka; engleski jezik može se dodati bez promene značenja zapisa.
**Veza:** FR-001, FR-005, FR-023–FR-024, FR-027; F01, F04, F13, F16.

### NFR-016 — Pouzdanost proračuna i prikaza
**Zahtev:** Proračuni, konverzije, pokazatelji i poređenja moraju biti ponovljivi, objašnjivi i zasnovani na jasno navedenim ulazima.
**Prihvatanje:** formule i pravila imaju verziju i opis; prikazuju se jedinice, periodi i ulazne pretpostavke; zaokruživanje ne menja suštinski rezultat; nedostajući ili neuporedivi podaci izazivaju upozorenje; isti ulazi i ista verzija pravila daju isti rezultat.
**Veza:** FR-004, FR-005, FR-018, FR-023–FR-024, FR-032, FR-036; F04, F10, F12, F13.

### NFR-017 — Pouzdanost AI analize i preporuka
**Zahtev:** AI-generisani zaključci i preporuke moraju biti ograničeni kvalitetom dostupnih podataka, izvorima i kontrolnim pravilima sistema.
**Prihvatanje:** činjenice, procene, hipoteze i nepoznanice jasno su razdvojene; važna tvrdnja ima izvor ili je označena kao nepotvrđena; model ne sme izmišljati dozvole, cene, kapacitete, sastav, temperaturu ili pravila; nedostatak kritičnih podataka aktivira uzdržavanje od preporuke ili ljudsku proveru; izlaz koji krši bezbednosni ili regulatorni kontrolni uslov ne prikazuje se kao odobren; korisnik može razumeti osnovu i ograničenja preporuke.
**Veza:** FR-004, FR-010–FR-019, FR-025, FR-030, FR-038; F06–F10, F14.

### NFR-018 — Bezbedno ponašanje pri grešci i nepoznatom stanju
**Zahtev:** Kada sistem ne može da potvrdi podatak, stanje, dozvolu, bezbednosni uslov ili uspeh radnje, mora jasno prikazati neizvesnost i izbeći rizičnu pretpostavku.
**Prihvatanje:** nepoznato se ne tretira kao bezbedno, dozvoljeno, nula ili završeno; neuspešna provera ne prolazi kontrolnu tačku; korisniku se prikazuje šta nedostaje i šta je sledeći bezbedan korak; kritične radnje zahtevaju odgovarajuće odobrenje.
**Veza:** FR-004, FR-010–FR-012, FR-018–FR-022, FR-030, FR-038; F07, F10, F11.

### NFR-019 — Održavanje i mogućnost izmene
**Zahtev:** Sistem mora biti moguće održavati, ispravljati i unapređivati bez nepotrebnog rizika za podatke i postojeće funkcije.
**Prihvatanje:** promene su dokumentovane; postoje odvojena okruženja ili kontrolisani postupci za proveru izmena pre produkcije; kritične funkcije imaju testove; neuspešna izmena može biti vraćena ili bezbedno popravljena; zavisnosti i poznata ograničenja su evidentirani.
**Veza:** svi FR; F01–F16.

### NFR-020 — Proširivost i integracije
**Zahtev:** Sistem treba da omogući buduće dodavanje funkcija, lokacija, korisnika i spoljnih integracija bez narušavanja integriteta i izolacije podataka.
**Prihvatanje:** granice i ugovori razmene podataka su dokumentovani; integracija ne dobija širi pristup nego što joj je potreban; greške i delimični prenosi su prepoznatljivi; promene formata mogu se kontrolisano obraditi; konkretni obim skaliranja i integracija definiše se prema potvrđenim potrebama.
**Veza:** FR-001, FR-026–FR-027; F01, F15, F16.

### NFR-021 — Praćenje rada i operativna dijagnostika
**Zahtev:** Ovlašćeni administratori moraju moći da otkriju greške, prekide i degradaciju rada bez nepotrebnog izlaganja poslovnih podataka.
**Prihvatanje:** postoje kontrolisani pokazatelji rada, evidencija grešaka i upozorenja; ozbiljnost problema je razvrstana; administrativni pregled ne prikazuje više poverljivih podataka nego što je potrebno; incidenti i rešavanje se dokumentuju.
**Veza:** FR-007, FR-026–FR-027; F15, F16.

### NFR-022 — Kontrola troškova rada sistema
**Zahtev:** Operativni troškovi platforme, skladištenja, prenosa podataka i AI usluga moraju biti merljivi i pod kontrolom.
**Prihvatanje:** troškovi se mogu pratiti po relevantnoj kategoriji i periodu; postoje upozorenja ili kontrolni limiti za neočekivanu potrošnju kada platforma to podržava; skupe AI operacije koriste se samo kada donose opravdanu vrednost; prekoračenje limita ne sme neprimetno izazvati gubitak ili korupciju podataka.
**Veza:** FR-013–FR-019, FR-025, FR-027; F06, F08–F10, F14, F16.

### NFR-023 — Dokumentovana usklađenost i upravljanje promenama
**Zahtev:** Relevantne bezbednosne, privatnosne, regulatorne i operativne obaveze moraju biti identifikovane, dokumentovane i ponovo proveravane kada se promene.
**Prihvatanje:** vodi se evidencija primenljivih obaveza, izvora, odgovornosti i datuma provere; promena propisa ili poslovnog procesa pokreće procenu uticaja; tvrdnja o usklađenosti ne iznosi se bez odgovarajućeg dokaza; otvorena pitanja i izuzeci su vidljivi.
**Veza:** FR-010–FR-012, FR-026, FR-037–FR-038; F07, F14, F15.

### NFR-024 — Prenosivost i izvoz podataka
**Zahtev:** Poslovni korisnik mora moći da dobije svoje podatke u razumljivom i upotrebljivom obliku, u skladu sa ovlašćenjima i zakonskim ograničenjima.
**Prihvatanje:** podržani formati izvoza i obuhvat podataka su dokumentovani; izvoz čuva jedinice, periode, poreklo i veze gde je moguće; izvoz je ograničen na ovlašćeni poslovni subjekt i korisnika; postupak ne otkriva podatke drugih firmi; proverava se da izvezeni podaci mogu biti otvoreni i protumačeni.
**Veza:** FR-004–FR-007, FR-023–FR-026; F02, F04, F12, F13, F15.

## 4. Međuzavisnosti i kontrolne tačke

- NFR-001–NFR-008 čine osnovu zaštite poslovnih i ličnih podataka i dopunjuju FR-002 i FR-026.
- NFR-009–NFR-011 štite integritet, kontinuitet i mogućnost oporavka podataka.
- NFR-012–NFR-015 određuju praktičnost korišćenja, naročito na telefonu i u srpskom poslovnom okruženju.
- NFR-016–NFR-018 štite pouzdanost proračuna, AI preporuka i ponašanja pri nepoznatom stanju.
- NFR-019–NFR-024 obuhvataju održavanje, integracije, operativnu kontrolu, troškove i prenosivost.
- Bezbednosni i regulatorni kontrolni uslovi imaju prednost nad automatizacijom ili optimizacijom performansi.

## 5. Otvorene odluke koje se ne smeju pretpostaviti

Ova verzija ne određuje:
- tehnološku platformu, programske jezike, framework ili hosting;
- arhitekturu, bazu podataka ili model izolacije na tehničkom nivou;
- konkretan standard sertifikacije ili formalni nivo usklađenosti;
- broj korisnika, količinu podataka, ciljne performanse i dostupnost;
- RPO, RTO, rokove čuvanja i raspored rezervnih kopija;
- tačne ciljeve pristupačnosti i listu podržanih uređaja/pregledača;
- pružaoce AI usluga, lokaciju obrade i pravila prenosa podataka;
- budžet, cenovni model ili dozvoljeni operativni trošak;
- MVP obim i redosled implementacije.

Ove odluke se donose tek nakon procene rizika, potvrde potreba, pravne provere i poređenja izvodljivih opcija.

## 6. Predlog daljeg postupka

1. Proveriti pokrivenost funkcionalnih zahteva FR-001–FR-038 nefunkcionalnim zahtevima.
2. Razraditi testabilne scenarije za najkritičnije zahteve: izolaciju podataka, pristup, rezervne kopije i oporavak, bezbedno ponašanje pri nepoznatom stanju, mobilnu upotrebljivost i pouzdanost AI preporuka.
3. Utvrditi merljive ciljeve performansi, dostupnosti, oporavka i troškova tek kada budu poznati očekivani obim i realni resursi.
4. Izraditi zajedničku proveru funkcionalnih i nefunkcionalnih zahteva, međuzavisnosti i kriterijuma prihvatanja.
5. Tek potom razmatrati prioritete, mogući MVP i tehnologiju.

## 7. Kriterijum spremnosti za narednu fazu

NFR specifikacija može preći u formalniju fazu pregleda kada:
- svaki zahtev ima jasno značenje, kriterijum prihvatanja i sledljivost;
- bezbednosni i privatnosni rizici imaju vlasnika i plan provere;
- otvorene brojčane ciljne vrednosti su identifikovane, a ne izmišljene;
- zahtevi ne nameću neodobrenu tehnologiju ili arhitekturu;
- srpska i engleska verzija su sadržajno usklađene.

**Napomena:** Ovaj dokument je radna specifikacija. Ne predstavlja pravno mišljenje, bezbednosnu sertifikaciju, potvrdu tehničke izvodljivosti niti odobrenje za produkcionu implementaciju.
