# VIŠAK — Analiza pokrivenosti funkcionalnih zahteva

**Verzija:** 0.2  
**Datum:** 25.12.2026.  
**Status:** Početna analiza i naknadna provera dorade funkcionalnih zahteva 0.2; dokumentarna provera, ne odobrenje implementacije.

## 1. Svrha i obuhvat

Proverena je usklađenost tri dokumenta:
- `FUNCTIONAL_MAP_SR.md` — funkcionalne oblasti F01–F16;
- `USER_SCENARIOS_SR.md` — scenariji S01–S06;
- `FUNCTIONAL_REQUIREMENTS_SR.md` — zahtevi FR-001–FR-034.

Dodatno je pregledan `REGULATORY_AND_SAFETY_FRAMEWORK_SR.md` radi provere da li su ključne bezbednosne i regulatorne granice prenete u zahteve.

Ovo je analiza unutrašnje doslednosti dokumentacije. Nije terenska validacija, pravno mišljenje, tehnički test niti potvrda tržišne potrebe.

## 2. Sažetak nalaza

- Svih 16 funkcionalnih oblasti F01–F16 ima najmanje jedan eksplicitno povezan funkcionalni zahtev.
- Svih šest scenarija S01–S06 ima eksplicitno povezane zahteve.
- Postoji koherentna osnova za evidenciju, poreklo podataka, klasifikaciju, analizu, prevenciju, bezbednosne/regulatorne provere, poređenje opcija, odobravanje i praćenje ishoda.
- Nije pronađena potpuna funkcionalna oblast bez ikakvog zahteva.
- Pronađene su praznine u detaljnoj pokrivenosti pojedinih koraka, kao i zahtevi čiji su kriterijumi preširoki da bi bili neposredno testabilni.
- Najvažnije dorade odnose se na: udruživanje količina više lokacija/poslovanja; procenu i poređenje intervencija na opremi; podsetnike i rokove provere partnera/propisa; detaljniju zaštitu podataka između različitih poslovanja; i preciznije merenje efekta mera za energiju i vodu.

**Zaključak:** dokumentacija ima dobru početnu pokrivenost, ali specifikacija nije spremna za zaključavanje ili implementaciju bez ciljane dorade i formalnog pregleda kriterijuma prihvatanja.

## 3. Pokrivenost funkcionalnih oblasti F01–F16

| Oblast | Povezani zahtevi | Ocena |
|---|---|---|
| F01 Profil poslovanja i kontekst | FR-001, FR-002 | Pokriveno |
| F02 Evidencija tokova i događaja | FR-003–FR-007, FR-009 | Pokriveno |
| F03 Katalog i klasifikacija materijala | FR-008, FR-009 | Pokriveno |
| F04 Merenje, obračuni i ekonomija | FR-004, FR-005, FR-023, FR-032, FR-033 | Pokriveno; potrebna preciziranja po domenu |
| F05 Prevencija i smanjenje gubitaka | FR-013–FR-015, FR-028, FR-034 | Pokriveno |
| F06 Dijagnostika uzroka i odstupanja | FR-004, FR-013, FR-019, FR-028, FR-032–FR-034 | Pokriveno |
| F07 Regulatorna, bezbednosna i kvalitativna provera | FR-006, FR-009–FR-012 | Pokriveno; zahtevati preciznu primenu kontrolnih prolaza |
| F08 Istraživanje mogućih puteva i namena | FR-016 | Pokriveno |
| F09 Pronalaženje i procena partnera | FR-011, FR-012, FR-017 | Pokriveno; nedostaje deo operativnog praćenja |
| F10 Poređenje i izbor opcija | FR-018–FR-020 | Pokriveno |
| F11 Planiranje i realizacija | FR-009, FR-020–FR-022, FR-034 | Pokriveno |
| F12 Praćenje rezultata i uticaja | FR-006, FR-015, FR-022, FR-023, FR-032 | Pokriveno; potrebna bolja normalizacija rezultata |
| F13 Izveštavanje i upravljački pregled | FR-024 | Pokriveno na opštem nivou |
| F14 Baza znanja i istraživanja | FR-012, FR-017, FR-025 | Pokriveno |
| F15 Korisnici, podaci i poverljivost | FR-002, FR-007, FR-020, FR-026 | Delimično detaljisano; potrebna razrada |
| F16 Povezivanje sa spoljnim sistemima | FR-027 | Pokriveno na opštem nivou |

„Pokriveno” znači da postoji zahtev povezan sa oblašću, ne da je svaki podzahtev iz funkcionalne mape dovoljno razrađen.

## 4. Pokrivenost scenarija S01–S06

| Scenario | Glavni povezani zahtevi | Ocena |
|---|---|---|
| S01 Nep prodati hleb i pekarski proizvodi | FR-001–FR-027, FR-028 | Dobra pokrivenost osnovnog toka; potrebna preciziranja oko prodajnih/operativnih podataka i kontrolnih rokova |
| S02 Ostaci testa i neuspeli proizvodi | FR-001–FR-026, FR-029 | Dobra pokrivenost klasifikacije, bezbednosti i analize uzroka; spoljne opcije i partneri nisu dovoljno eksplicitno mapirani |
| S03 Kremovi, filovi i poluproizvodi | FR-001–FR-026, FR-030 | Dobra pokrivenost; posebna pravila za kvarljive serije i uslovi čuvanja zahtevaju detaljnije kriterijume |
| S04 Ambalaža i drugi materijali | FR-001–FR-027, FR-031 | Dobra pokrivenost; udruživanje količina više lokacija/poslovanja i logistička koordinacija nisu eksplicitno zahtevani |
| S05 Energija i voda | FR-001–FR-027, FR-032 | Osnovna analiza pokrivena; poređenje mera, normalizacija i potvrda ušteda traže preciziranje |
| S06 Kvarovi opreme i zastoji | FR-001–FR-027, FR-033, FR-034 | Evidencija i održavanje pokriveni; izbor popravke/zamene/rezervnog kapaciteta nije dovoljno eksplicitno razrađen |

Napomena: široke veze FR-001–FR-027 u ovoj tabeli označavaju zajedničke zahteve koji su relevantni za većinu scenarija, a ne tvrdnju da je svaki od njih obavezan u svakom pojedinačnom slučaju.

## 5. Uočene praznine i preporučene dorade

### G-01 — Udruživanje količina i koordinacija više lokacija
**Povezano:** S04, F09–F11, FR-017, FR-018, FR-021, FR-022.  
**Nalaz:** S04 predviđa ispitivanje udruživanja količina više lokacija, ali nema jasnog zahteva za grupisanje kompatibilnih količina, proveru zajedničkih uslova prihvata i koordinaciju termina/odговорности.  
**Preporuka:** додати захтев за дигитално груписање/усклађивање понуда и количина више локација или независних корисника, уз јасну границу да VIŠAK не преузима физичко сакупљање, транспорт нити улогу лиценцираног оператера.  
**Статус:** стварна празнина у експлицитној спецификацији.

### G-02 — Економско поређење интервенција на опреми
**Повезано:** S06, F04–F06, F10–F12, FR-018, FR-023, FR-033, FR-034.  
**Налаз:** сценарио захтева поређење поправке, замене и резервног капацитета на основу понуда, века трајања, трошка застоја и ризика. Постојећи захтеви покривају евиденцију кварова и одржавање, али не дефинишу довољно јасно овај избор.  
**Препорука:** додати или проширити захтев за поређење опција интервенције, са једнократним и текућим трошковима, очекиваним преосталим веком, ризиком поновног квара, трошком застоја и експлицитним претпоставкама. Систем не поставља техничку дијагнозу и не одобрава поправку.  
**Статус:** стварна празнина у експлицитној спецификацији.

### G-03 — Подсетници, рокови и поновна провера
**Повезано:** F09, F11, F14, FR-012, FR-017, FR-021, FR-025.  
**Налаз:** захтеви чувају датум провере и рок задатка, али не дефинишу подсетнике за истек/понављање провере дозвола, партнера, услова прихвата, понуда или прописа.  
**Препорука:** размотрити захтев за рокове важења, датуме следеће провере, обавештења и статус „провера доспела/застарела”. Не сме се подразумевати да је партнер и даље проверен само зато што је једном био проверен.  
**Статус:** празнина за оперативну употребљивост и контролу актуелности.

### G-04 — Раздвајање података различитих фирми и контрола дељења
**Повезано:** F15, FR-002, FR-026.  
**Налаз:** FR-026 уопштено говори о приступу и дељењу, али не захтева изричито изолацију података различитих правних/пословних субјеката, нити прецизно дефинише овлашћено дељење са партнерима.  
**Препорука:** експлицитно дефинисати границу података по пословању/налогу, приступ по локацији, одобрење за дељење конкретних података, повлачење приступа и евиденцију дељења. Рокови чувања, брисање, резервне копије и инциденти треба да се разраде и у нефункционалним/безбедносним захтевима.  
**Статус:** функционално-безбедносна празнина; потребна и NFR разрада.

### G-05 — Мерење и потврда уштеда енергије и воде
**Повезано:** S05, F04, F06, F12, FR-023, FR-032.  
**Налаз:** FR-032 покрива унос потрошње и анализу одступања, али критеријуми не захтевају довољно јасно поређење пре/после, нормализацију по обиму и структури производње, тарифама и сезонским условима, нити раздвајање измерене уштеде од пројекције.  
**Препорука:** проширити критеријуме FR-032 и FR-023: основна линија, период мерења, фактори нормализације, цена енергента/воде, стварни трошак мере, измерена промена и степен поузданости.  
**Статус:** постојећи захтеви су присутни, али недовољно прецизни.

### G-06 — Партнери у сценаријима S02/S03/S05/S06
**Повезано:** F09, FR-017; сценарији S02, S03, S05, S06.  
**Налаз:** FR-017 има експлицитну везу само са S01 и S04, иако S02/S03 могу захтевати спољног прерађивача/стручњака, а S05/S06 сервис или квалификованог стручњака.  
**Препорука:** проширити траг порекла FR-017 на све сценарије у којима су спољни учесници релевантни; разликовати оператера отпада, примаоца материјала, лабораторију, консултанта и сервисера. Не мора сваки сценарио нужно имати партнера.  
**Статус:** пре свега празнина у следљивости захтева, уз могућу потребу за ширењем профила партнера.

### G-07 — Регулаторна правила и верзионисање
**Повезано:** F07, F14, FR-011, FR-012, FR-025.  
**Налаз:** постоје извори и датуми провере, али није довољно дефинисано како се чува верзија правила која је важила у тренутку препоруке и како промена прописа утиче на раније активне препоруке.  
**Препорука:** захтевати верзионисање извора/правила, датум важења и датум престанка важења када су познати, историју измена и могућност идентификације активних препорука које треба поново проверити. Ово не сме аутоматски да се представи као правно тумачење.  
**Статус:** важна празнина за регулаторну поузданост и ревизију.

### G-08 — Прецизни критеријуми за кварљиве полупроизводе
**Повезано:** S03, F02, F03, F07, FR-009, FR-010, FR-030.  
**Налаз:** захтев FR-030 препознаје састав, алергене, време и услове чувања, али не захтева експлицитно бележење критичних временско-температурних догађаја, прекида хлађења, одговорног одобрења и верзије одобрене процедуре.  
**Препорука:** разрадити материјално/процесно условљена обавезна поља и критеријуме. Не уносити универзалне рокове или температурне прагове без валидног стручног/регулаторног извора.  
**Статус:** потребно прецизирање критеријума, не нужно нова функција.

## 6. Преклапања и груписање захтева

Није утврђен директан дупликат који треба одмах уклонити. Постоје блиски, али различити захтеви:
- FR-013 анализа узрока и FR-019 образложена препорука — дијагностика и објашњење одлуке имају различите сврхе.
- FR-014 предлози превенције и FR-015 праћење мера — предлог и мерење резултата су различите фазе.
- FR-021 задаци и FR-022 предаја/реализација — организација рада није исто што и доказ стварне предаје.
- FR-023 финансијски исходи и FR-024 извештаји — евиденција резултата није исто што и управљачки приказ.

Могуће је касније груписати FR-006/FR-012/FR-025 у заједнички модел доказа и знања, али их сада не треба спајати: прилог уз конкретан случај, извор тврдње и структурисани запис базе знања имају различите животне циклусе.

## 7. Преглед квалитета критеријума прихватања

Критеријуми су углавном корисни као почетни опис, али неки користе широке формулације попут „када је релевантно”, „основна доследност”, „одговарајућа провера” и „довољно података”. Оне су прихватљиве у верзији 0.1, али пре тестирања треба да буду претворене у јасна правила.

За сваку такву ставку накнадно одредити:
- услов који покреће проверу;
- обавезне податке;
- очекивани системски одговор;
- исход ако податак недостаје или је у сукобу;
- ко има право да потврди резултат;
- шта се бележи у историји.

Не треба сада уносити један универзални сет поља за све материјале. Обавезна поља морају зависити од врсте материјала, ризика и намераваног пута.

## 8. Регулаторна и безбедносна провера

Кључне границе из регулаторног оквира пренете су у FR-010, FR-011, FR-012, FR-017 и FR-020:
- систем не сертификује безбедност хране;
- AI процена не представља коначну правну класификацију;
- дозволе и статус оператера морају бити проверени доказима;
- недостатак критичних података мора спречити приказ опције као одобрене;
- пословну одлуку и физичку реализацију контролише одговорно лице/спољни субјект.

Потребно је ојачати верзионисање прописа и праћење застарелих провера (G-03 и G-07). Ова анализа не потврђује правну тачност самог регулаторног документа; за то је потребна посебна актуелна стручна провера.

## 9. Препоручени пакет измена за верзију 0.2

1. Додати захтев за удруживање/усклађивање количина и понуда више локација (G-01).
2. Додати захтев за економско поређење интервенција на опреми (G-02).
3. Проширити FR-017 на релевантне спољне стручњаке и партнере у S02/S03/S05/S06 (G-06).
4. Проширити FR-032 и FR-023 за основну линију, нормализацију и потврду стварних уштеда (G-05).
5. Проширити FR-026 за изолацију пословних података и контролисано дељење (G-04).
6. Додати рокове и поновну проверу партнера, извора и прописа (G-03/G-07).
7. Прецизирати критеријуме за кварљиве полупроизводе (G-08).
8. Спровести други пролаз тестабилности критеријума за свих 34 захтева.

## 10. Одлуке које остају отворене

Ова анализа не одређује:
- MVP и приоритете;
- да ли ће удруживање количина бити функција прве верзије;
- да ли ће VIŠAK бити посредник у комуникацији или само пружати информације;
- тачну дубину енергетских и техничких анализа;
- конкретне интеграције;
- технологију, архитектуру или интерфејс;
- пословни модел и цене.

## 11. Предложени следећи корак

Унети оправдане измене у спецификацију функционалних захтева као верзију 0.2, задржати стабилне ID-еве постојећих захтева, додати нове ID-еве само за стварно нове способности и поново проверити траг порекла и критеријуме прихватања. Након тога прећи на засебну спецификацију нефункционалних захтева.


## 10. Naknadna provera nakon funkcionalnih zahteva 0.2

Doradom specifikacije `FUNCTIONAL_REQUIREMENTS_SR.md` verzije 0.2 obrađeno je svih osam nalaza G-01–G-08 iz ove analize. Postojeći ID-jevi FR-001–FR-034 su sačuvani; dodati su FR-035–FR-038.

| Nalaz | Obrada u verziji 0.2 | Status dokumentarne pokrivenosti |
|---|---|---|
| G-01 Udruživanje količina | Novi FR-035 | Obrađeno; grupisanje je uslovljeno kompatibilnošću i zasebnim odobrenjem učesnika |
| G-02 Ekonomika intervencija na opremi | Novi FR-036 | Obrađeno; poređenje ne zamenjuje stručnu dijagnozu |
| G-03 Podsetnici i ponovna provera | Novi FR-037 | Obrađeno; rokovi i mehanizam podsetnika ostaju predmet kasnije razrade |
| G-04 Izolacija podataka i deljenje | Proširen FR-026 | Obrađeno na nivou funkcionalnog zahteva; tehničke i organizacione kontrole zahtevaju NFR razradu |
| G-05 Potvrda ušteda energije i vode | Prošireni FR-023 i FR-032 | Obrađeno; validnost zavisi od kvaliteta i uporedivosti stvarnih podataka |
| G-06 Partneri u svim scenarijima | Proširen FR-017 na S01–S06 | Obrađeno; tipovi partnera su eksplicitnije razdvojeni |
| G-07 Verzije regulatornih pravila | Novi FR-038 | Obrađeno; nije automatsko pravno tumačenje |
| G-08 Kvarljivi poluproizvodi | Proširen FR-030 | Obrađeno; bez univerzalnih rokova/temperatura i uz odgovorno lice i verzionisanu proceduru |

### Provera strukture i sledljivosti

- Specifikacija sadrži 38 kandidatskih zahteva: FR-001–FR-038.
- Postojeći ID-jevi FR-001–FR-034 nisu promenjeni.
- Novi zahtevi imaju veze sa relevantnim funkcionalnim oblastima i scenarijima.
- FR-017 sada eksplicitno pokriva partnerske uloge u scenarijima S01–S06.
- FR-035 zahteva proveru kompatibilnosti i odobrenje svakog učesnika; ne prenosi fizičku logistiku na VIŠAK.
- FR-036 zadržava tehničku dijagnostiku i odobrenje popravke kod kvalifikovanih lica.
- FR-026 postavlja funkcionalnu granicu izolacije poslovnih podataka i kontrolisanog deljenja; konkretni mehanizmi, zadržavanje, brisanje, rezervne kopije i incidenti pripadaju daljoj NFR razradi.
- FR-023 i FR-032 razlikuju procenjene, projektovane i izmerene koristi i zahtevaju osnovu za poređenje pre/posle.
- FR-030 zahteva relevantne vremensko-temperaturne događaje, evidenciju prekida, odgovorno lice i verziju procedure; konkretni pragovi moraju poticati iz važećih stručnih/procesnih izvora.

### Preostala ograničenja

Ova provera potvrđuje da su identifikovane praznine adresirane u tekstu zahteva, ali ne potvrđuje da su zahtevi validirani u stvarnim pekarama, tehnički implementabilni u odabranoj arhitekturi ili pravno dovoljni. NFR specifikacija treba posebno da razradi bezbednost, privatnost, izolaciju podataka, dostupnost, performanse, pouzdanost, rezervne kopije, oporavak, pristupačnost, održavanje i interoperabilnost.

**Zaključak:** verzija 0.2 ima potpuniju dokumentarnu pokrivenost nalaza G-01–G-08 i predstavlja bolju osnovu za razradu nefunkcionalnih zahteva. Nije odobrenje za implementaciju niti potvrda tržišne ili terenske validnosti.


## 12. Интегрисана провера функционалних и не-функционалних захтева

**Обухват:** FR-001–FR-038, NFR-001–NFR-024, функционалне области F01–F16, сценарији S01–S06 и регулаторни/безбедносни оквир. Провера је документарна; није тестирање софтвера, правна оцена, безбедносни аудит нити теренска валидација.

### 12.1. Резултат покривености

- Свих 16 функционалних области и свих шест сценарија имају експлицитну везу са функционалним захтевима.
- Кључне функције имају одговарајућу нефункционалну подршку: изолација и приступ (FR-002/026 ↔ NFR-001–008); интегритет и историја (FR-003–007/023–025 ↔ NFR-006/009–010/016); континуитет и мобилни рад (FR-003/021/022/027 ↔ NFR-011–014); поузданост анализе и контролисано одлучивање (FR-010–020/030/038 ↔ NFR-016–018/023); интеграције, одржавање и извоз (FR-026–027 ↔ NFR-019–024).
- Нису утврђене велике функционалне области без захтева нити потреба за новим општим NFR категоријама.
- Постојеће спецификације су довољне као радна основа за следећу фазу разраде, али нису спремне за формално закључавање или имплементацију.

### 12.2. Корекције унете овом провером

1. **FR-035 — приватност удруживања количина:** усклађен је са FR-026 и NFR-001/NFR-007. Подаци о појединачном учеснику нису подразумевано видљиви осталима; сваки учесник одобрава конкретан обим дељења; остали добијају само минимум потребан за заједничку сврху. VIŠAK не преузима власништво, уговорну одговорност нити физичку/правну улогу оператера.
2. **FR-037 — поновна провера:** прецизирано је да се промена спољног извора може покренути као догађај само ако је систем стварно прими или поуздано региструје. Не обећава се непрекидно праћење свих прописа, партнера или понуда.
3. **FR-022 — доказ предаје:** раздвојено је пријављено/непотврђено стање од потврђене предаје. Тако се стварни догађај може евидентирати и пре пријема доказа, без лажног приказивања као потврђеног.
4. **NFR-020 — интеграције:** уклоњено је понављање правила о дуплирању и поновном слању која су већ обухваћена NFR-009 и NFR-011. NFR-020 сада остаје усмерен на границе приступа и размене података.

### 12.3. Међузависности и контролне границе

- **Безбедност и законитост су контролни услови, не бодови за компензацију:** добра цена или логистика не могу надокнадити неиспуњену обавезну безбедносну или правну проверу.
- **AI анализира и предлаже; овлашћено лице одобрава последичне радње.** AI излаз, спољни документ или пронађени партнер не представљају сами по себи доказ, дозволу или одобрење.
- **Изолација података важи и за претрагу, извештаје, прилоге, извоз, AI контекст и груписање количина.** Агрегирање не сме посредно открити појединачну фирму или њене пословне обрасце.
- **Подаци, докази и правила морају бити реконструисиви у мери потребној за значајну одлуку**, али у оквиру правила минимизације, чувања и приступа.
- **Прекид или непознат исход није успех.** Евиденција може имати статус непотврђено/на чекању; потврђени исход захтева одговарајући доказ.
- **Мобилни рад је основни услов употребљивости**, али обавезан offline режим није дефинисан.

### 12.4. Преостала питања — без ширења документације

Ово нису разлози за додавање нових општих захтева сада; треба их решавати приликом припреме тестова и конкретних процеса:

- дефинисати по сценарију шта се сматра критичним доказом и ко га може потврдити;
- утврдити конкретне улоге које могу одобрити дељење, храну/безбедносне провере и пословне одлуке;
- одредити како се процењује ризик посредног откривања података у малим агрегатима;
- одредити мерљиве циљеве перформанси, доступности, опоравка и трошкова тек када се утврде обим и реални ресурси;
- за сваки материјал и пут поступања утврдити применљиве доказе, стручне провере и важеће правне услове.

**Закључак:** није потребно правити нову спецификацију нити додавати опште захтеве. Довољно је наставити са постојећим документима, разрадити конкретне критичне тест-сценарије и тек затим проценити приоритете, изводљивост и обим прве реализације.