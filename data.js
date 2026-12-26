export const categories=[
{id:"bread",name:"Hleb",icon:"🍞",desc:"Beli, polubeli, integralni, ražani i specijalni hlebovi",products:[
{id:"white-loaf",name:"Beli hleb",icon:"🍞",unit:"kom",group:"Beli hlebovi",tags:["Pšenično brašno","Bez dodataka"],summary:"Osnovni pšenični hleb. Pogodnost daljeg iskorišćavanja zavisi od recepture, vlažnosti i stanja."},
{id:"semiwhite",name:"Polubeli hleb",icon:"🍞",unit:"kom",group:"Polubeli hlebovi",tags:["Mešano brašno"],summary:"Mešavina brašna; ne izjednačavati automatski sa belim hlebom."},
{id:"wholegrain",name:"Integralni hleb",icon:"🌾",unit:"kom",group:"Integralni i crni hlebovi",tags:["Integralno brašno","Vlakna"],summary:"Udeo celog zrna menja ukus, teksturu i moguće primene."},
{id:"rye",name:"Ražani hleb",icon:"🍞",unit:"kom",group:"Ražani hlebovi",tags:["Ražano brašno"],summary:"Posebna receptura i struktura zahtevaju zasebnu procenu."},
{id:"seeded",name:"Hleb sa semenkama",icon:"🌻",unit:"kom",group:"Hlebovi sa dodacima",tags:["Semenke","Alergeni za proveru"],summary:"Vrsta i količina semenki utiču na deklarisanje i dalju primenu."},
{id:"special",name:"Specijalni hleb",icon:"✨",unit:"kom",group:"Specijalni hlebovi",tags:["Posebna receptura"],summary:"Sastav i dodaci moraju biti poznati pre preporuke."}]},
{id:"white-pastry",name:"Bela peciva",icon:"🥨",desc:"Peciva sa premazima, posipima i dodacima",products:[
{id:"plain-roll",name:"Obična bela kifla",icon:"🥐",unit:"kom",group:"Bez dodataka",tags:["Pšenično testo"],summary:"Neutralniji sastav, uz proveru stanja i recepture."},
{id:"pretzel",name:"Pereca sa slanim prelivom",icon:"🥨",unit:"kom",group:"Slani preliv",tags:["Slani preliv","Površinska obrada"],summary:"Slani preliv utiče na ukus i tehnološku pogodnost."},
{id:"sesame-roll",name:"Kifla sa susamom",icon:"🌱",unit:"kom",group:"Posip i semenke",tags:["Susam","Alergen"],summary:"Susam mora biti uzet u obzir pri proceni alergena."},
{id:"seed-roll",name:"Pecivo sa semenkama",icon:"🌻",unit:"kom",group:"Posip i semenke",tags:["Semenke","Dodaci"],summary:"Vrsta semenki menja karakteristike proizvoda."}]},
{id:"laminated",name:"Laminirana peciva",icon:"🥐",desc:"Lisnata testa, masnoće i punjenja",products:[
{id:"croissant",name:"Kroasan sa margarinom",icon:"🥐",unit:"kom",group:"Bez punjenja",tags:["Laminirano testo","Margarin"],summary:"Masnoća i slojevita struktura utiču na dalju preradu."},
{id:"butter-croissant",name:"Kroasan sa puterom",icon:"🥐",unit:"kom",group:"Bez punjenja",tags:["Laminirano testo","Puter"],summary:"Puter predstavlja drugačiji sastav od margarina."},
{id:"filled-pastry",name:"Lisnato pecivo sa punjenjem",icon:"🥟",unit:"kom",group:"Punjena peciva",tags:["Laminirano testo","Punjenje"],summary:"Punjenje može bitno ograničiti mogućnosti."}]},
{id:"fried",name:"Pržena peciva",icon:"🍩",desc:"Proizvodi pripremljeni prženjem u ulju",products:[
{id:"donut",name:"Krofna",icon:"🍩",unit:"kom",group:"Bez punjenja",tags:["Prženo","Testo"],summary:"Apsorbovana masnoća i preliv utiču na izbor primene."},
{id:"filled-donut",name:"Punjena krofna",icon:"🍩",unit:"kom",group:"Punjena peciva",tags:["Prženo","Punjenje"],summary:"Punjenje i uslovi čuvanja zahtevaju zasebnu proveru."},
{id:"fritter",name:"Uštipak",icon:"🟠",unit:"kom",group:"Ostala pržena testa",tags:["Prženo testo"],summary:"Sastav i apsorbovano ulje utiču na ekonomsku opravdanost."}]},
{id:"cakes",name:"Kolači i slatki program",icon:"🍰",desc:"Kolači, biskviti, kreme, filovi i dekoracije",products:[
{id:"muffin",name:"Mafin",icon:"🧁",unit:"kom",group:"Suvi kolači",tags:["Pečeno testo"],summary:"Mogućnosti zavise od recepture, punjenja i preliva."},
{id:"sponge",name:"Biskvit",icon:"🍰",unit:"kom",group:"Biskviti i kore",tags:["Biskvitno testo"],summary:"Dalja primena zavisi od sastava i dokumentovane bezbednosti."},
{id:"creamcake",name:"Kolač sa kremom",icon:"🍮",unit:"kom",group:"Kremasti proizvodi",tags:["Krema","Osetljiv proizvod"],summary:"Zahteva strogu procenu vremena, temperature i bezbednosti."}]}];
export const knowledge={
"white-loaf":[{name:"Prezle",status:"Uslovno pogodno",type:"Prerada",desc:"Sušenje i mlevenje mogu biti razmatrani za odgovarajući proizvod.",note:"Proveriti recepturu, čistoću, vlagu, mikrobiološku ispravnost, opremu i ekonomiku."},{name:"Krutoni",status:"Za proveru",type:"Prenamena",desc:"Moguća tehnološka primena u drugim prehrambenim proizvodima.",note:"Potrebni su test kvaliteta, rok trajanja i provera bezbednosti."}],
"plain-roll":[{name:"Sušenje i usitnjavanje",status:"Za proveru",type:"Prenamena",desc:"Moguća je procena upotrebe u novoj recepturi.",note:"Sastav, stanje i propisi moraju biti provereni."}],
"muffin":[{name:"Prenamena u desertnoj recepturi",status:"Uslovno",type:"Prenamena",desc:"Razmatrati samo ako su sastav, alergeni i bezbednost poznati.",note:"Ne koristiti proizvod sa nepoznatim vremenom ili uslovima čuvanja."}],
default:[{name:"Potrebna dodatna klasifikacija",status:"Nema potvrđene preporuke",type:"Procena",desc:"Za ovaj proizvod još nije definisana dovoljno pouzdana mogućnost iskorišćavanja.",note:"Dopuniti sastav, dodatke, proces, stanje i uslove čuvanja."}]};