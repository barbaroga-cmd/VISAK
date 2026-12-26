# VIŠAK — Osnova nove implementacije

**Status:** radna osnova za novi prototip  
**Repozitorijum:** `barbaroga-cmd/VISAK`  
**Grana:** `rebuild/clean-prototype`

## 1. Svrha

VIŠAK treba da bude praktičan digitalni alat za pekare i poslastičarnice koji pomaže da prepoznaju, spreče, evidentiraju i što bolje iskoriste gubitke, otpisane proizvode, otpad i posebne proizvodne ostatke. Nije samo knjiga otpisa niti platforma za prodaju ili preuzimanje otpada.

Sistem treba da poveže:
- operativnu evidenciju i obračun;
- klasifikaciju prema stvarnim karakteristikama proizvoda ili materijala;
- istraženu bazu mogućih načina sprečavanja nastanka i iskorišćavanja;
- proveru bezbednosti, propisa, izvodljivosti i ekonomskog smisla;
- praćenje ishoda i naučenih lekcija.

## 2. Granice proizvoda

- Početni korisnik je jedna pekara ili poslastičarnica koja samostalno koristi sistem za svoje poslovanje.
- Podaci različitih nezavisnih firmi ostaju odvojeni. Mreža, tržište, udruživanje količina i koordinacija između firmi nisu deo proizvoda.
- VIŠAK je digitalno rešenje; ne obavlja fizičko sakupljanje, transport ili preradu.
- Bezbednost hrane, sledljivost i pravna usklađenost su obavezni uslovi, a ne naknadni dodaci.
- Primeri i predlozi ne smeju biti predstavljeni kao potvrđene mogućnosti bez odgovarajućih dokaza i provera.

## 3. Početna organizacija evidencije

Početni ekran evidencije mora jasno razdvojiti tri toka:

1. **Otpis** — prehrambeni proizvodi: neprodati, oštećeni, isteklog roka, neusaglašenog kvaliteta ili na drugi način izdvojeni iz redovne prodaje.
2. **Otpad** — neprehrambeni materijali i ostaci iz proizvodnih procesa.
3. **Specifični ostaci** — posebni tokovi koji zahtevaju sopstvenu klasifikaciju i pravila, na primer korišćeno ulje od prženja.

Ove tokove ne treba svoditi na jednu generičku listu. Svaki ima sopstvenu klasifikaciju, podatke, rizike i bazu mogućnosti.

## 4. Početne kategorije u okviru „Otpisa“

Kategorije se prikazuju odvojeno, kao samostalne ulazne tačke:

- **Hleb**
- **Bela peciva**
- **Laminirana peciva**
- **Pržena peciva**
- **Kolači i slatki program**

Svaka kategorija ima sopstvene podkategorije i atribute. Klasifikacija mora uzeti u obzir sastav, dodatke, punjenja/premaze, površinsku obradu, način pripreme, stanje proizvoda i druge osobine koje menjaju bezbednost ili mogućnost iskorišćavanja.

Primer: hleb sa semenkama ili tamni hleb ne smeju automatski naslediti preporuku za prezle koja može važiti za odgovarajući beli hleb. Sličnost naziva proizvoda nije dovoljna za preporuku.

## 5. Princip rada sa proizvodima i evidencijama

- Katalog opisuje proizvod i njegove stabilne karakteristike jednom.
- Dnevna evidencija bira već definisan proizvod i beleži količinu, jedinicu, vreme/datum, razlog otpisa i stanje.
- Korisnik može dodati proizvod koji nije u katalogu, uz odgovarajuće podatke.
- Sistem ne sme da traži da se iste karakteristike unose iznova pri svakom evidentiranju.
- Obračuni moraju jasno prikazati korišćene količine, jedinice i jedinične troškove; nepoznate vrednosti ne smeju se izmišljati.

## 6. Baza mogućnosti i preporuke

Za svaku kombinaciju relevantnih karakteristika istraživati odvojeno:
- ponovnu upotrebu;
- prenamenu / upcycling;
- reciklažu;
- druge dozvoljene načine iskorišćavanja;
- sprečavanje nastanka ili smanjenje gubitka.

Svaka mogućnost mora, gde je primenljivo, sadržati:
- za koje tačno karakteristike i stanje važi;
- potrebne uslove, tretman i opremu;
- bezbednosne i regulatorne provere;
- ograničenja i razloge za odbacivanje;
- potrebne troškove, moguću vrednost i ekonomsku procenu;
- nivo pouzdanosti i izvore.

Preporuke moraju biti uslovne i objašnjive. Ako nema dovoljno podataka ili bezbednosnih dokaza, sistem treba da traži dopunu ili da ne preporuči postupak.

## 7. Cilj nove tehničke osnove

- Napraviti novi, čist kod prototipa umesto daljeg krpljenja postojećih monolitnih prototipova.
- Ciljati mobilno upotrebljivu, instalabilnu PWA formu.
- U prvoj radnoj fazi koristiti lokalno čuvanje podataka na uređaju, uz jasno upozorenje da to nije bezbedna višekorisnička produkciona baza niti sinhronizacija između uređaja.
- Sačuvati jednostavan, razumljiv tok rada na telefonu.
- Arhitekturu držati dovoljno modularnom da se kategorije, pravila i baze znanja mogu proširivati bez prepisivanja cele aplikacije.
- Ne uvoditi backend, integracije, naloge ili komercijalni model dok ne postoji opravdana odluka i realna mogućnost njihove provere.

## 8. Šta ova osnova ne odobrava

Ovaj dokument ne potvrđuje tržišnu potražnju, spremnost na plaćanje, zakonsku podobnost pojedinačnog postupka, konačan MVP niti produkcionu spremnost. Konkretne preporuke za iskorišćavanje zahtevaju istraživanje i proveru izvora, uslova i propisa.
