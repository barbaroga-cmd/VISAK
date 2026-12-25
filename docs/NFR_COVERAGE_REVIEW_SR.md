# VIŠAK — Analiza pokrivenosti nefunkcionalnih zahteva

**Verzija:** 0.1  
**Datum:** 25.12.2026.  
**Status:** Radna analiza pokrivenosti i kvaliteta; preporuke za doradu NFR specifikacije, bez odobrenja implementacije.

## 1. Svrha i obuhvat

Ova analiza proverava da li kandidatski nefunkcionalni zahtevi NFR-001–NFR-024 dovoljno podržavaju:
- funkcionalne zahteve FR-001–FR-038;
- korisničke scenarije S01–S06;
- funkcionalne oblasti F01–F16;
- granice i kontrolne tačke iz regulatornog i bezbednosnog okvira.

Provera obuhvata tematsku pokrivenost, sledljivost, međuzavisnosti, rizike, proverljivost kriterijuma i važne praznine. Ne predstavlja pravnu proveru, bezbednosni audit, terensku validaciju, tehničku arhitekturu niti odobrenje za implementaciju.

## 2. Sažeti zaključak

**Zaključak:** NFR 0.1 pokriva glavne kategorije kvaliteta sistema i nema potrebe za novim velikim grupama zahteva. Ipak, pojedine važne operativne kontrole nisu dovoljno eksplicitne ili nisu dovoljno povezane sa funkcionalnim zahtevima.

Najvažnije oblasti za doradu:
1. zaštita podataka i privatnosti pri udruživanju količina više poslovnih subjekata;
2. potpunija evidencija odluka, odobrenja, predaja i drugih značajnih događaja;
3. postupanje sa bezbednosnim incidentima i sumnjom na kompromitovanje podataka;
4. integritet pri uvozu, ponovljenim pokušajima, delimičnim prenosima i prekidima veze;
5. obuhvat priloga, istorije i izolacije poslovnih podataka u rezervnim kopijama i oporavku;
6. bezbednost AI procesa pri radu sa spoljnim izvorima i podacima različitih firmi;
7. ponašanje mobilnog sistema pri slaboj vezi i prekidu rada;
8. precizniji odnos između čuvanja, brisanja, rezervnih kopija i izvoza;
9. bolja sledljivost NFR zahteva ka svim relevantnim FR zahtevima i scenarijima;
10. konkretniji planovi provere, bez preuranjenog određivanja brojčanih ciljeva.

Preporuka je da se nakon ove analize izradi NFR verzija 0.2, uz očuvanje postojećih ID-jeva NFR-001–NFR-024. Nove ID-jeve dodavati samo ako se pokaže da se nova obaveza ne može jasno i proverljivo uključiti u postojeći zahtev.

## 3. Pregled pokrivenosti funkcionalnih zahteva

Oznake:
- **Dobra:** postoji odgovarajući NFR i dovoljno jasna veza.
- **Delimična:** tema postoji, ali kriterijumi ili sledljivost nisu dovoljni.
- **Slaba/neeksplicitna:** zahtev zavisi od NFR kontrole koja nije jasno navedena.

| Funkcionalni zahtevi | Pokrivenost | Relevantni NFR | Nalaz |
|---|---|---|---|
| FR-001–FR-002 — profil, lokacije, uloge i pristup | Dobra / delimična | NFR-001–003, 013–015, 020 | Potrebno eksplicitnije povezati prava sa lokacijama i spoljnim učesnicima. |
| FR-003–FR-007 — evidencija, poreklo, jedinice, dokazi i istorija | Dobra / delimična | NFR-006, 008–010, 016, 024 | Nedovoljno precизирани обухват прилога, доказних записа и опоравка; audit događaja treba proširiti. |
| FR-008–FR-009 — katalog, sastav i sledljivost serija | Dobra | NFR-009, 016–018, 023 | Potrebno očuvati verzije podataka/pravila korišćenih u ranijim odlukama. |
| FR-010–FR-012 — bezbednosne i regulatorne provere, izvori | Dobra | NFR-017, 018, 023 | Potrebna eksplicitnija kontrola pouzdanosti izvora i bezbednosti sadržaja preuzetog spolja. |
| FR-013–FR-016 — analiza, prevencija i istraživanje opcija | Dobra | NFR-012, 016–019, 022 | AI i proračuni su pokriveni; treba obuhvatiti i bezbedno ponašanje pri delimičnim podacima. |
| FR-017–FR-020 — partneri, poređenje, preporuke i odluke | Dobra / delimična | NFR-006, 016–018, 023 | Nedovoljno eksplicitna istorija odobrenja i promena statusa partnera; potrebna zaštita pri deljenju. |
| FR-021–FR-024 — zadaci, predaja, ishodi i izveštaji | Dobra / delimična | NFR-006, 009–012, 016, 024 | Potrebna kontrola duplih/ponovljenih radnji, delimičnih predaja i dokaza o realizaciji. |
| FR-025–FR-027 — baza znanja, poverljivost i uvoz | Delimična | NFR-001–010, 019–024 | Potrebno ojačati izolaciju u pretrazi/AI kontekstu, bezbednost uvoza i obradu duplikata/nepotpunih prenosa. |
| FR-028–FR-029 — neprodati proizvodi, ostaci testa | Dobra | NFR-009, 016–018, 023 | Kritične kontrole su prisutne; scenarijski testovi moraju proveriti nepoznato stanje i poreklo podataka. |
| FR-030 — kvarljivi poslastičarski poluproizvodi | Dobra | NFR-016–018, 023 | Posebno kritična provera vremensko-temperaturnih zapisa, procedura i odobrenja. |
| FR-031 — ambalaža i materijali | Dobra / delimična | NFR-016–018, 020, 023 | Treba proveriti zastarelost uslova prihvata i dozvola partnera, као и поновну проверу. |
| FR-032 — energija i voda | Dobra | NFR-009, 012, 016–018 | Pouzdanost poređenja i proračuna je pokrivena; testovi moraju proveriti uporedivost ulaza. |
| FR-033–FR-034 — oprema, kvarovi i održavanje | Dobra | NFR-009, 012, 016–019 | Tehnička dijagnoza i odobravanje stručnog lica moraju ostati jasno odvojeni od AI procene. |
| FR-035 — grupisanje kompatibilnih količina | Delimična | NFR-001, 003, 007, 017, 020, 024 | Nedostaju eksplicitni kriterijumi privatnosti, minimalnog otkrivanja i opoziva deljenja u agregiranju. |
| FR-036 — ekonomika intervencija na opremi | Dobra | NFR-016–018, 022 | Potrebno testirati poreklo ponuda, raspona, pretpostavki i razdvajanje procene od činjenice. |
| FR-037–FR-038 — ponovna provera i verzije propisa | Dobra / delimična | NFR-017, 018, 021, 023 | Treba definisati ponašanje kada je provera propuštena, izvor nedostupan ili promena još nije stručno protumačena. |

### Opšti nalaz o sledljivosti

NFR dokument ima veze sa funkcionalnim zahtevima, ali te veze nisu potpuna matrica pokrivenosti. Neki NFR zahtevi navode samo deo FR opsega iako se njihova pravila primenjuju šire. U verziji 0.2 treba:
- proširiti veze gde je stvarna zavisnost jasna;
- izbeći automatsko navođenje svih FR uz svaki NFR;
- označiti kritične zavisnosti i kontrolne tačke;
- sačuvati razliku između funkcionalnog ponašanja i kvaliteta/ograničenja tog ponašanja.

## 4. Provera scenarija S01–S06

| Scenario | NFR pokrivenost | Potrebna dodatna provera |
|---|---|---|
| S01 — neprodati hleb i pekarski proizvodi | Dobra | Zaštita podataka o prodaji, pouzdanost količina, status hrane, predaja i dokaz ishoda. |
| S02 — ostaci testa i neuspeli proizvodi | Dobra | Integritet serija, poreklo podataka, nepoznati uslovi i kontrola pristupa procedurama. |
| S03 — kremovi, filovi i poluproizvodi | Dobra, visok rizik | Vremensko-temperaturni zapisi, istorija izmena, nepoznato stanje, verzija procedure i ljudsko odobrenje. |
| S04 — ambalaža i drugi materijali | Dobra / delimična | Dozvole i uslovi partnera, deljenje podataka, grupisanje količina, ponovna provera i dokaz predaje. |
| S05 — energija i voda | Dobra | Tačnost jedinica, perioda, osnovne linije, normalizacije i finansijskog obračuna. |
| S06 — oprema, kvarovi i zastoji | Dobra | Integritet istorije kvarova, poreklo ponuda, stručna provera, kontrola pristupa i oporavak zapisa. |

Svi scenariji imaju relevantne NFR kontrole. Nedostaju, međutim, konkretni testni slučajevi koji proveravaju ceo tok od unosa do odluke, realizacije i dokaza o ishodu.

## 5. Nalazi i preporučene dorade

### NFR-C01 — Privatnost pri udruživanju količina više firmi
**Povezano:** FR-026, FR-035; NFR-001, 003, 007, 020, 024.  
**Nalaz:** izolacija podataka je definisana, ali nije dovoljno jasno kako se sprečava otkrivanje poslovno osetljivih podataka kroz zbirne količine, obrasce, lokacije ili male grupe učesnika.  
**Preporuka:** eksplicitno zahtevati minimalno otkrivanje podataka, odvojeno odobrenje svakog učesnika, ograničenje vidljivosti pojedinačnih doprinosa, opoziv deljenja i zabranu zaključivanja o tuđem poslovanju iz zbirnih prikaza. Agregiranje ne sme automatski značiti javno ili međusobno otkrivanje podataka.

### NFR-C02 — Potpunost evidencije značajnih događaja i odluka
**Povezano:** FR-006, FR-007, FR-017, FR-020–FR-023, FR-026, FR-037–FR-038; NFR-006, 009, 021.  
**Nalaz:** NFR-006 navodi bezbednosne događaje, ali ne obuhvata dovoljno jasno poslovno značajne odluke, odobrenja, odbijanja, opozive, promene statusa partnera, predaje, odbijene količine i potvrde ishoda.  
**Preporuka:** precizirati koje kategorije događaja moraju imati neizmenjivu ili kontrolisanu istoriju, ko ih je izvršio, kada, nad kojim zapisom, šta se promenilo i koji dokaz/razlog je priložen. Ne treba čuvati nepotrebne poverljive sadržaje u logovima.

### NFR-C03 — Bezbednosni incidenti i kompromitovanje podataka
**Povezano:** FR-002, FR-026–FR-027; NFR-001–008, 021, 023.  
**Nalaz:** postoje autentifikacija, ovlašćenja, logovi i privatnost, ali nije eksplicitno definisano otkrivanje, ograničavanje, istraga i dokumentovanje bezbednosnog incidenta ili sumnje na neovlašćeno otkrivanje.  
**Preporuka:** dodati u postojeći bezbednosni zahtev ili povezani operativni zahtev obavezu dokumentovanog postupka za prijavu, procenu, ograničavanje, istragu, oporavak i eskalaciju incidenta, uključujući procenu obaveza obaveštavanja prema važećim propisima. Rokovi i odgovornosti utvrđuju se pravnom i operativnom proverom.

### NFR-C04 — Integritet uvoza i ponovljenih radnji
**Povezano:** FR-003–FR-007, FR-022–FR-023, FR-027, FR-035, FR-037; NFR-009, 011, 020, 021.  
**Nalaz:** NFR-009 i NFR-020 pokrivaju doslednost i delimične prenose, ali ne određuju dovoljno jasno zaštitu od duplih zapisa pri ponovljenom slanju, prekidu veze ili ponovnom pokušaju.  
**Preporuka:** zahtevati prepoznatljivost statusa transakcije, kontrolu dupliranja, bezbedno ponavljanje radnje, označavanje delimičnog uvoza/predaje i mogućnost usaglašavanja izvornog i primljenog stanja. Ovo je posebno važno za mobilni rad i integracije.

### NFR-C05 — Rezervne kopije, prilozi i izolovan oporavak
**Povezano:** FR-003–FR-009, FR-022–FR-027, FR-030, FR-038; NFR-001, 008–011, 024.  
**Nalaz:** NFR-010 traži rezervne kopije i test oporavka, ali ne navodi eksplicitno dokumente, fotografije, dokaze, istoriju, verzije pravila i povezane metapodatke. Nije razrađeno kako oporavak jednog poslovnog subjekta utiče na izolaciju drugih.  
**Preporuka:** definisati obuhvat svih kategorija podataka i priloga, proveru integriteta veza, kontrolu pristupa rezervnim kopijama, testove oporavka i zaštitu izolacije pri oporavku. Odnos brisanja i isteka rezervnih kopija mora biti usklađen sa politikom čuvanja.

### NFR-C06 — Bezbednost AI obrade i spoljnih izvora
**Povezano:** FR-004, FR-006, FR-012–FR-019, FR-025–FR-027, FR-035, FR-038; NFR-001, 004–007, 017–020, 022–023.  
**Nalaz:** NFR-017 dobro pokriva činjeničnu pouzdanost, ali nedovoljno jasno pokriva bezbednost samog AI procesa: sadržaj iz spoljnog izvora može biti netačan ili zlonameran; podaci jedne firme ne smeju dospeti u kontekst druge; izlaz modela ne sme samostalno menjati podatke ili izvršavati radnje.  
**Preporuka:** eksplicitno zahtevati tretiranje spoljnog sadržaja kao nepoverljivog ulaza, izolaciju konteksta po poslovnom subjektu, ograničavanje pristupa AI komponenti, kontrolu izlaza pre upisa ili izvršenja, евиденцију коришћених извора и модела када је релевантно, као и безбедно понашање при недоступности AI услуге. Не везивати захтев за одређеног провајдера.

### NFR-C07 — Mobilni rad pri slaboj vezi i prekidu
**Povezano:** FR-001–FR-007, FR-017–FR-024, FR-027, FR-037; NFR-009, 011–014, 020–021.  
**Nalaz:** NFR-013 propisuje upotrebljivost na telefonu, a NFR-012 rad pri slabijoj vezi. Nije dovoljno jasno šta se događa kada se veza prekine tokom unosa, čuvanja, prilaganja dokaza ili potvrde predaje.  
**Preporuka:** zahtevati jasno razlikovanje sačuvanog, nesinhronizovanog, neuspešnog i nepoznatog statusa; sprečiti lažnu potvrdu; očuvati uneti sadržaj gde je moguće; bezbedno ponavljanje bez dupliranja; jasno obavestiti korisnika šta treba ponoviti ili proveriti. Offline režim nije ovim automatski zahtevан.

### NFR-C08 — Čuvanje, brisanje, rezervne kopije i izvoz
**Povezano:** FR-006–FR-007, FR-023–FR-027, FR-038; NFR-007–010, 024.  
**Nalaz:** postoje odvojeni zahtevi za privatnost, čuvanje, rezervne kopije i izvoz, ali njihov zajednički životni ciklus nije dovoljno precizan.  
**Preporuka:** razraditi pravila za aktivne zapise, arhivirane podatke, priloge, logove, izvoze i rezervne kopije; utvrditi kako se evidentira zahtev za brisanje, šta se mora zadržati zbog zakonske obaveze i kada podaci ističu iz rezervnih kopija. Ne obećavati trenutno potpuno brisanje ako postoje zakonska ili tehnička ograničenja.

### NFR-C09 — Praktična pristupačnost i sprečavanje grešaka
**Povezano:** FR-001–FR-027, naročito FR-003, FR-006, FR-010, FR-020–FR-023, FR-030; NFR-013–015.  
**Nalaz:** kriterijumi pristupačnosti su opšti. Ne proveravaju dovoljno unos u realnim uslovima rada, čitljivost statusa rizika, oporavak od greške i razumevanje upozorenja.  
**Preporuka:** dodati proveru ključnih zadataka na uskom ekranu, jasne razlike između upozorenja i potvrde, sprečavanje slučajnog odobrenja, razumljive poruke o greškama i proveru sa korisnicima različitog digitalnog iskustva kada to bude moguće. Ne određivati sada konačan standard ili listu uređaja.

### NFR-C10 — Sledljivost verzija, izvora i odluka
**Povezano:** FR-004, FR-006–FR-007, FR-012, FR-017–FR-020, FR-025, FR-037–FR-038; NFR-006, 016–018, 023–024.  
**Nalaz:** pojedinačni zahtevi obuhvataju istoriju i verzije, ali nije uvek jasno da li se može rekonstruisati na osnovu kojih podataka, izvora, pravila i verzije analize je doneta ranija preporuka.  
**Preporuka:** definisati minimalni skup podataka za rekonstrukciju značajne odluke: ulazni podaci i njihovo poreklo, relevantni dokazi, verzije pravila/izvora, rezultat provera, verzija obračuna ili AI analize kada je primenljivo, ljudsko odobrenje i kasnije izmene. Ograničiti čuvanje na opravdani obim.

### NFR-C11 — Merljivost i dokazivanje prihvatanja
**Povezano:** svi FR i NFR; svi S01–S06.  
**Nalaz:** NFR kriterijumi su uglavnom razumljivi, ali neki koriste široke izraze („odgovarajuće”, „periodično”, „dovoljno brzo”, „primereno”, „kada je potrebno”) bez definisanog načina provere.  
**Preporuka:** u narednoj verziji za svaki NFR odrediti vrstu dokaza: test, pregled konfiguracije, demonstracija, simulacija prekida, pregled evidencije ili dokumentovana procedura. Brojčane ciljeve performansi, dostupnosti, RPO/RTO i troškova i dalje ostaviti otvorenim док не буду познати обим, ризик и ресурси.

## 6. Преглед међузависности и могућих преклапања

Није утврђен директан дупликат међу NFR-001–NFR-024 који захтева уклањање. Постоје сродни захтеви са различитим улогама:
- NFR-001 и NFR-003: изолација пословних субјеката није исто што и права приступа унутар једног субјекта.
- NFR-006 и NFR-021: безбедносна/пословна историја није исто што и оперативно праћење система.
- NFR-009 и NFR-020: интегритет података није исто што и контрола интеграција.
- NFR-010 и NFR-008: резервне копије не смеју заобићи правила чувања и брисања.
- NFR-016, NFR-017 и NFR-018: поузданост прорачуна, AI анализа и безбедно поступање при непознатом стању су повезани, али нису заменљиви.
- NFR-013 и NFR-014: мобилна употребљивост и приступачност су различите контроле.

Препоручује се задржавање постојећих 24 ID-а и прецизирање текста/критеријума, уместо ширења листе без јасне потребе.

## 7. Регулаторни и безбедносни оквир

На нивоу концепта постоји добра веза између функционалних контролних тачака FR-010–FR-012, FR-017–FR-020, FR-026, FR-030, FR-037–FR-038 и NFR-017, NFR-018, NFR-023.

Ипак:
- правна дозвољеност и безбедност хране морају остати одвојене од техничке доступности функције;
- AI анализа не сме бити представљена као правна, ветеринарска, технолошка или HACCP потврда;
- неважећи, непроверен или недоступан извор не сме се третирати као потврда;
- евиденција прописа мора чувати историјску верзију коришћену у ранијој одлуци;
- инциденти са подацима и приступом морају имати документован поступак;
- конкретне законске рокове, обавезе пријављивања, чувања и брисања треба проверити са важећим прописима и стручним лицем.

Ова анализа не потврђује правну исправност регулаторног оквира. Потребна је засебна актуелна стручна провера пре примене.

## 8. Приоритети за NFR верзију 0.2

Препоручени редослед разраде (не представља MVP приоритет):
1. NFR-001/003/007/020 — изолација и приватност, укључујући FR-035.
2. NFR-006/009/021 — историја значајних догађаја, интегритет и инциденти.
3. NFR-009/010/011/020 — интегритет увоза, понављање радњи, резервне копије и опоравак.
4. NFR-017/018/023 — безбедност AI процеса, извора и контролних пролаза.
5. NFR-008/010/024 — животни циклус чувања, брисања, резервних копија и извоза.
6. NFR-012/013/014 — мобилни рад, слаб интернет, приступачност и спречавање грешака.
7. Сви NFR — прецизнији типови доказа и методе провере.

## 9. Отворене одлуке које остају отворене

Ова анализа не одређује:
- технологију, архитектуру, базу података или hosting;
- offline режим или обавезну синхронизацију у позадини;
- AI провајдера, модел или локацију обраде;
- конкретне криптографске механизме или сертификате;
- бројчане циљеве доступности, перформанси, RPO/RTO;
- рокове чувања и брисања без правне/пословне провере;
- број корисника, оптерећење или буџет;
- MVP и редослед имплементације.

## 10. Критеријуми завршетка анализе

Анализа покривености може се сматрати завршеном на документарном нивоу када:
- свих 38 FR имају јасну NFR везу или образложење зашто таква веза није потребна;
- свих шест сценарија имају препознате критичне NFR контроле;
- налази имају препоруку и везу са постојећим NFR ID-јевима;
- дупликати и међузависности су размотрени;
- отворене бројчане и технолошке одлуке нису измишљене;
- српска и енглеска верзија су садржински усклађене.

**Напомена:** Ово је документарна анализа кандидatskih захтева. Она не доказује да је систем безбедан, усклађен, технички изводљив или валидиран у стварним пекарама.
