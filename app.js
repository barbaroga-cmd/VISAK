import {categories,knowledge} from "./data.js";
const $=id=>document.getElementById(id);
const STORE="visak-ledger-v3";
const catalog={
 otpad:{title:"Materijali iz proizvodnje",sub:"Ambalaža i drugi neprehrambeni materijali koji ostaju nakon procesa.",reasons:["Oštećeno","Neupotrebljivo","Kontaminirano","Višak materijala","Drugo"],groups:[{name:"Ambalaža",items:[["📦","Karton","kg"],["♻️","Plastična ambalaža","kg"],["📄","Papir","kg"]]},{name:"Ostali materijali",items:[["🧵","Folija","kg"],["🪵","Drveni materijal","kg"]]}]},
 spec:{title:"Specifični ostaci proizvodnje",sub:"Posebni tokovi koji zahtevaju zasebno evidentiranje i tretman.",reasons:["Redovna zamena","Dostigao limit upotrebe","Kontaminirano","Drugo"],groups:[{name:"Posebni ostaci",items:[["🛢️","Iskorišćeno ulje","l"],["☕","Talog kafe","kg"]]}]}
};
const segments={otpis:{title:"Gotovi prehrambeni proizvodi izdvojeni iz prodaje",reasons:["Neprodat","Oštećen","Kvalitet","Istekao rok","Povraćaj","Drugo"]},...catalog};
let segment="otpis",reason="Neprodat",counts={},itemReasons={},records=[],activeCategory=null,selectedProduct=null,detailTab="options",view="home",photoName="";
try{const raw=localStorage.getItem(STORE);if(raw){const s=JSON.parse(raw);counts=s.counts||{};records=s.records||[]}else{const legacy=JSON.parse(localStorage.getItem("visak-ledger-v2")||"[]");if(Array.isArray(legacy)){records=legacy.map(r=>({...r,items:(r.items||[]).map(x=>({...x,qty:Number(x.qty??x.quantity??0)}))}));if(records.length)persist()}}}catch{}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function persist(){localStorage.setItem(STORE,JSON.stringify({counts,records}))}
function toast(s){$("toast").textContent=s;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2200)}
function key(id){return segment+"::"+id}
function allProducts(){return categories.flatMap(c=>c.products.map(p=>({...p,category:c})))}
function renderReasons(){const rs=segments[segment].reasons;$("reasons").innerHTML=rs.map(x=>'<button class="reason '+(reason===x?'active':'')+'" data-reason="'+esc(x)+'">'+esc(x)+'</button>').join("");document.querySelectorAll("[data-reason]").forEach(b=>b.onclick=()=>{reason=b.dataset.reason;renderReasons()})}
function renderCategories(){$("categories").innerHTML=categories.map(c=>'<button class="category" data-cat="'+c.id+'"><span class="art">'+c.icon+'</span><span class="copy"><b>'+esc(c.name)+'</b><small>'+esc(c.desc)+'</small></span><span class="arrow">›</span></button>').join("");document.querySelectorAll("[data-cat]").forEach(b=>b.onclick=()=>openCategory(b.dataset.cat))}
function render(){document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.segment===segment));$("categoryArea").classList.toggle("hidden",segment!=="otpis");$("groups").classList.toggle("hidden",segment==="otpis");renderReasons();if(segment!=="otpis")renderSegmentGroups()}
function renderSegmentGroups(){const c=catalog[segment];$("groups").innerHTML='<div class="segmentintro"><b>'+esc(c.title)+'</b><p>'+esc(c.sub)+'</p></div>'+c.groups.map(g=>'<section class="group"><div class="grouphead"><h2>'+esc(g.name)+'</h2><span class="pill">'+g.items.length+' stavki</span></div><div class="cards">'+g.items.map(it=>segmentCard(it)).join("")+'</div></section>').join("");document.querySelectorAll("[data-step]").forEach(b=>b.onclick=()=>{const k=b.dataset.key;counts[k]=Math.max(0,(counts[k]||0)+Number(b.dataset.step));persist();renderSegmentGroups()});document.querySelectorAll("[data-itemreason]").forEach(s=>s.onchange=()=>{itemReasons[s.dataset.itemreason]=s.value;persist()})}
function segmentCard(it){const [emoji,name,unit]=it,k=key(name),q=counts[k]||0;return '<article class="card"><div class="cardtop"><div class="thumb">'+emoji+'</div><div><div class="name">'+esc(name)+'</div><div class="meta">Jedinica: '+unit+'</div></div></div><div class="cardbottom"><select class="reasonselect" data-itemreason="'+esc(k)+'">'+catalog[segment].reasons.map(x=>'<option '+(x===(itemReasons[k]||reason)?'selected':'')+'>'+esc(x)+'</option>').join("")+'</select><div class="stepper"><button data-step="-1" data-key="'+esc(k)+'">−</button><span class="count">'+q+'</span><span class="unit">'+unit+'</span><button class="plus" data-step="1" data-key="'+esc(k)+'">+</button></div></div></article>'}
function openCategory(id){activeCategory=categories.find(c=>c.id===id);$("catIcon").textContent=activeCategory.icon;$("catTitle").textContent=activeCategory.name;$("catDesc").textContent=activeCategory.desc;renderProducts();$("overlay").hidden=false;document.body.style.overflow="hidden"}
function closeCategory(){$("overlay").hidden=true;document.body.style.overflow=""}
function renderProducts(){const groups={};activeCategory.products.forEach(p=>{(groups[p.group]??=[]).push(p)});$("products").innerHTML=Object.entries(groups).map(([g,ps])=>'<div class="product-group"><div class="grouphead"><h2>'+esc(g)+'</h2><span class="pill">'+ps.length+' vrste</span></div>'+ps.map(p=>productRow(p)).join("")+'</div>').join("");document.querySelectorAll("[data-count]").forEach(b=>b.onclick=()=>{const id=b.dataset.count;counts["otpis::"+id]=Math.max(0,(counts["otpis::"+id]||0)+Number(b.dataset.delta));persist();renderProducts();});document.querySelectorAll("[data-detail]").forEach(b=>b.onclick=()=>openDetail(b.dataset.detail));document.querySelectorAll("[data-product-reason]").forEach(s=>s.onchange=()=>{itemReasons["otpis::"+s.dataset.productReason]=s.value;persist()});updateTotal()}
function productRow(p){const n=counts["otpis::"+p.id]||0;return '<div class="product"><button class="popen" data-detail="'+p.id+'" aria-label="Detalji '+esc(p.name)+'">'+p.icon+'</button><div class="ptext"><b>'+esc(p.name)+'</b><small>'+esc(p.tags.join(" · "))+'</small><select class="productreason" data-product-reason="'+p.id+'">'+segments.otpis.reasons.map(x=>'<option '+(x===(itemReasons["otpis::"+p.id]||reason)?'selected':'')+'>'+esc(x)+'</option>').join("")+'</select></div><div class="step"><button data-count="'+p.id+'" data-delta="-1">−</button><output>'+n+'</output><small>'+p.unit+'</small><button data-count="'+p.id+'" data-delta="1">+</button></div></div>'}
function updateTotal(){const n=activeCategory.products.reduce((s,p)=>s+(counts["otpis::"+p.id]||0),0);$("total").textContent=activeCategory.products.filter(p=>(counts["otpis::"+p.id]||0)>0).length+" stavki · "+n+" ukupno"}
function openDetail(id){selectedProduct=allProducts().find(p=>p.id===id);detailTab="options";$("detailName").textContent=selectedProduct.name;$("crumb").textContent="OTPIS / "+selectedProduct.category.name.toUpperCase();renderDetail();$("detail").hidden=false}
function renderDetail(){const p=selectedProduct,k=knowledge[p.id]||knowledge.default;$("detailContent").innerHTML='<section class="hero"><div class="emoji">'+p.icon+'</div><h1>'+esc(p.name)+'</h1><p>'+esc(p.summary)+'</p><div class="tags">'+p.tags.map(t=>'<span class="tag">'+esc(t)+'</span>').join("")+'</div></section><nav class="detailtabs"><button data-tab="options" class="'+(detailTab==="options"?"active":"")+'">Mogućnosti</button><button data-tab="profile" class="'+(detailTab==="profile"?"active":"")+'">Karakteristike</button><button data-tab="safety" class="'+(detailTab==="safety"?"active":"")+'">Tretman i bezbednost</button></nav><div id="tabBody">'+tabContent(p,k)+'</div>';document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{detailTab=b.dataset.tab;renderDetail()})}
function tabContent(p,k){if(detailTab==="profile")return '<section class="card"><h3>Profil proizvoda</h3><p><b>Kategorija:</b> '+esc(p.category.name)+'<br><b>Grupa:</b> '+esc(p.group)+'<br><b>Karakteristike:</b> '+esc(p.tags.join(", "))+'<br><b>Jedinica:</b> '+p.unit+'</p></section><section class="card"><h3>Podaci za dopunu</h3><p>Tačna receptura, sastav, alergeni, dodaci i punjenja, postupak proizvodnje, vreme od proizvodnje i uslovi čuvanja.</p></section>';if(detailTab==="safety")return '<section class="card"><h3>Bezbednost i rukovanje</h3><p>Proveriti sledljivost, vreme i temperaturu čuvanja, mikrobiološki i fizički status, alergene, kontaminaciju i važeće propise.</p></section><div class="warning">Ovaj prikaz je informativan. Nije potvrda bezbednosti hrane niti dozvole za konkretnu upotrebu.</div>';return '<section class="card"><h3>Mogućnosti reciklaže, upcyclinga i druge primene</h3>'+k.map(x=>'<div class="option"><div class="optionhead"><b>'+esc(x.name)+'</b><span>'+esc(x.status)+'</span></div><p>'+esc(x.desc)+'</p><small>'+esc(x.type||"Procena")+' · '+esc(x.note||"Potrebna dodatna provera.")+'</small></div>').join("")+'</section><div class="warning">Mogućnosti su istraživačke i uslovne. Konačna odluka zahteva proveru sastava, stanja, bezbednosti, propisa i konkretnih uslova.</div>'}
function saveAll(){let rows=[];if(segment==="otpis"){rows=categories.flatMap(c=>c.products.filter(p=>(counts["otpis::"+p.id]||0)>0).map(p=>({id:p.id,name:p.name,qty:counts["otpis::"+p.id],unit:p.unit,reason:itemReasons["otpis::"+p.id]||reason,category:c.name})));}else{for(const g of catalog[segment].groups)for(const [emoji,name,unit] of g.items){const k=segment+"::"+name;if((counts[k]||0)>0)rows.push({name,qty:counts[k],unit,reason:itemReasons[k]||reason,category:g.name})}}
if(!rows.length){toast("Nema unetih količina.");return}records.push({date:new Date().toISOString(),segment,items:rows,photo:photoName||null});rows.forEach(x=>{if(x.id)counts["otpis::"+x.id]=0;else counts[segment+"::"+x.name]=0});photoName="";persist();toast("Unos je sačuvan.");if(segment==="otpis"&&activeCategory){renderProducts()}else renderSegmentGroups();$("photoStatus").textContent="";closeCategory()}
function addCustom(){const n=$("customName").value.trim();if(!n){toast("Unesi naziv stavke.");return}if(segment==="otpis"){const other=categories.find(c=>c.id==="other");const id="custom-"+Date.now();other.products.push({id,name:n,icon:"＋",unit:"kom",group:"Ručno dodate stavke",tags:["Potrebna klasifikacija"],summary:"Ručno dodata stavka. Pre preporuke dopuniti sastav, dodatke, postupak i stanje."});counts["otpis::"+id]=1;persist();$("customName").value="";renderCategories();openCategory("other");return}const g=catalog[segment].groups[0];const unit=segment==="spec"&&/ulje/i.test(n)?"l":"kg";g.items.push(["＋",n,unit]);counts[segment+"::"+n]=1;persist();$("customName").value="";renderSegmentGroups();toast("Stavka je dodata u unos.")}
function saveHistory(){
 const old=records.slice().reverse();
 $("historyList").innerHTML=old.length?old.map(r=>{
  const title=segments[r.segment]?.title||String(r.segment).toUpperCase();
  const date=new Date(r.date).toLocaleString("sr-RS");
  const items=r.items.map(x=>'<p>'+esc((x.category?x.category+" · ":"")+x.name)+' — <b>'+Number(x.qty||0)+" "+esc(x.unit||"")+'</b> · '+esc(x.reason||"")+'</p>').join("");
  return '<section class="card"><h3>'+esc(title)+'</h3><p>'+date+'</p>'+items+'</section>';
 }).join(""):'<div class="empty">Još nema sačuvanih unosa.</div>';
}
function showPage(title,html){$("pageTitle").textContent=title;$("pageContent").innerHTML=html;$("page").hidden=false}
function showSummary(){const totals={otpis:0,otpad:0,spec:0};records.forEach(r=>{totals[r.segment]=(totals[r.segment]||0)+r.items.reduce((s,x)=>s+Number(x.qty||0),0)});showPage("Pregled",'<section class="card"><h3>Sačuvani unosi</h3><p>Otpis: <b>'+totals.otpis+'</b> · Otpad: <b>'+totals.otpad+'</b> · Specifični ostaci: <b>'+totals.spec+'</b></p><p>Ukupno zapisa: '+records.length+'</p></section>')}
function switchView(v){view=v;$("homeView").classList.toggle("hidden",v!=="home");$("entryView").classList.toggle("hidden",v!=="entry");$("historyView").classList.toggle("hidden",v!=="history");$("mainTabs").classList.toggle("hidden",v!=="entry");document.querySelectorAll("[data-view]").forEach(b=>b.classList.toggle("active",b.dataset.view===v));if(v==="history")saveHistory();window.scrollTo(0,0)}
document.querySelectorAll("[data-segment]").forEach(b=>b.onclick=()=>{segment=b.dataset.segment;reason=segments[segment].reasons[0];render()});
$("close").onclick=closeCategory;$("overlay").onclick=e=>{if(e.target===$("overlay"))closeCategory()};$("save").onclick=saveAll;$("back").onclick=()=>{$("detail").hidden=true};$("home").onclick=()=>{$("page").hidden=true};$("addCustom").onclick=addCustom;$("customName").addEventListener("keydown",e=>{if(e.key==="Enter")addCustom()});document.querySelectorAll("[data-view]").forEach(b=>b.onclick=()=>switchView(b.dataset.view));document.querySelectorAll("[data-home-segment]").forEach(b=>b.onclick=()=>{segment=b.dataset.homeSegment;reason=segments[segment].reasons[0];render();switchView("entry")});document.querySelectorAll("[data-learn-toggle]").forEach(b=>b.onclick=()=>{const panel=$(b.dataset.learnToggle);const open=panel.hidden;panel.hidden=!open;b.setAttribute("aria-expanded",String(open));b.classList.toggle("expanded",open)});$("homeView").querySelector("[data-home-start]").onclick=()=>{const panel=$("learn-otpis"),trigger=$("homeView").querySelector('[data-learn-toggle="learn-otpis"]');if(panel.hidden){panel.hidden=false;trigger.setAttribute("aria-expanded","true");trigger.classList.add("expanded")}panel.scrollIntoView({behavior:"smooth",block:"center"})};$("summaryBtn").onclick=showSummary;$("help").onclick=()=>showPage("O VIŠKU",'<section class="card"><h3>Radni prototip</h3><p>VIŠAK pomaže da se evidentiraju tokovi otpisa, otpada i specifičnih ostataka i istraže mogućnosti sprečavanja i iskorišćavanja.</p><p>Podaci se čuvaju lokalno na ovom uređaju. Preporuke za prehrambene proizvode su uslovne i zahtevaju proveru bezbednosti, sledljivosti i propisa.</p></section>');
$("captureBtn").onclick=()=>$("camera").click();$("camera").onchange=e=>{const f=e.target.files?.[0];if(f){photoName=f.name;$("photoStatus").textContent="Izabrana fotografija: "+f.name+". U ovoj verziji fotografija nije poslata na server niti je AI analizira."}};
$("scanBtn").onclick=async()=>{if("BarcodeDetector"in window){try{const d=new BarcodeDetector({formats:["ean_13","ean_8","upc_a","upc_e","qr_code","code_128"]});const input=document.createElement("input");input.type="file";input.accept="image/*";input.capture="environment";input.onchange=async()=>{if(!input.files?.[0])return;const bmp=await createImageBitmap(input.files[0]);const found=await d.detect(bmp);toast(found.length?"Očitano: "+found[0].rawValue:"Kod nije prepoznat. Unesi stavku ručno.")};input.click()}catch{toast("Skeniranje nije podržano. Unesi stavku ručno.")}}else{const code=prompt("Unesi barkod broj:");if(code)toast("Očitani kod: "+code+" · Povezivanje sa katalogom nije aktivno.")}};
renderCategories();render();switchView("home");
if("serviceWorker"in navigator){
 let hadController=!!navigator.serviceWorker.controller;
 let refreshing=false;
 let registration=null;
 let lastUpdateCheck=0;
 navigator.serviceWorker.addEventListener("controllerchange",()=>{
  if(!navigator.serviceWorker.controller)return;
  if(!hadController){
   hadController=true;
   return;
  }
  if(refreshing)return;
  refreshing=true;
  window.location.reload();
 });
 const checkForUpdate=()=>{
  if(!registration||document.visibilityState!=="visible")return;
  const now=Date.now();
  if(now-lastUpdateCheck<30000)return;
  lastUpdateCheck=now;
  registration.update().catch(()=>{});
 };
 document.addEventListener("visibilitychange",()=>{
  if(document.visibilityState==="visible")checkForUpdate();
 });
 window.addEventListener("load",async()=>{
  try{
   registration=await navigator.serviceWorker.register("./sw.js",{updateViaCache:"none"});
   checkForUpdate();
  }catch{}
 });
}
