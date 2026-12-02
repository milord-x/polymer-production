const deck = document.getElementById("deck");
const slides = [];
const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
const pic = (name, description, cls="") => `<img class="${cls}" src="./assets/photos/${name}.webp" alt="${esc(description)}" decoding="async">`;
function wrapSlide(kicker, title, content, color="#1d639d") {
  return `<section class="slide" style="--accent:${color}" aria-hidden="true"><header><div><p class="section-name">${esc(kicker)}</p><h2>${esc(title)}</h2></div></header><div class="content">${content}</div></section>`;
}
function scheme(name, title) {
 const {size:[w,h],paths,returns=[]}=schemes[name];
 return `<figure class="scheme-panel" aria-label="${esc(title)}">${title?`<figcaption>${esc(title)}</figcaption>`:""}<svg class="route-svg" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title||"Өндірістің технологиялық сұлбасы")}"><image href="./assets/schemes/${name}.webp" width="${w}" height="${h}"/><g class="flow-overlay">${[...paths.map(d=>[d,""]),...returns.map(d=>[d,"return-flow"])].map(([d,cls])=>`<path class="flow-track ${cls}" d="${d}"/><path class="flow-pulse ${cls}" d="${d}"/>`).join("")}</g></svg></figure>`;
}
function overview(p) {
 let figures=scheme(p.id,"");
 let cls="single";
 if(p.id==="capron"){
  figures=scheme("capron","Полимерлену, экстракция және кептіру")+scheme("spin","Балқымадан талшық иіру");cls="paired";
 } else if(p.id==="nylon"){
  figures=scheme("salt","Тұз ерітіндісін қоюландыру")+scheme("nylon","Үздіксіз поликонденсация")+scheme("spin","Балқымадан талшық иіру");cls="triple";
 }
 return wrapSlide(p.group,p.title,`<div class="overview-top"><span class="input-output"><b>Шикізат</b>${esc(p.raw)}</span><span class="formula">${esc(p.formula)}</span><span class="input-output"><b>Өнім</b>${esc(p.product)}</span></div><div class="overview-diagram ${cls}">${figures}</div>`,p.color);
}
function detail(p, step, i) {
 const [name, caption]=stepPhotos[p.id][i];
 return wrapSlide(`${p.group}  ·  ${i+1} / ${p.steps.length} кезең`,`${i+1}. ${step.name}`,`<div class="detail-layout"><figure class="photo-panel">${pic(name,caption,"detail-photo")}<figcaption>${esc(caption)}</figcaption></figure><div class="explain"><div class="material-flow"><div><b>Кіріс</b><span>${esc(step.in)}</span></div><span class="flow-arrow" aria-hidden="true">→</span><div><b>Шығыс</b><span>${esc(step.out)}</span></div>${step.sideIn||step.sideOut?`<div class="side-flow">${step.sideIn?`<span><b>Қосылады:</b> ${esc(step.sideIn)}</span>`:""}${step.sideOut?`<span><b>Бөлінеді:</b> ${esc(step.sideOut)}</span>`:""}</div>`:""}</div><div class="explanation-block"><h3>Не жүреді?</h3><p>${esc(step.desc)}</p></div><div class="parameter"><span>${esc(step.paramLabel||"Бақыланатын параметр")}</span><strong>${esc(step.param)}</strong></div>${step.formula?`<div class="reaction">${esc(step.formula)}</div>`:""}<div class="explanation-block"><h3>Бұл не үшін қажет?</h3><p>${esc(step.why)}</p></div></div></div>`,p.color);
}
function cover() {
 return `<section class="slide cover"><div class="cover-brand"><img src="${emblem}" alt="ҚазҰУ"><div>Әл-Фараби атындағы Қазақ ұлттық университеті<br><span>Биология және биотехнология факультеті · Биотехнология кафедрасы</span></div></div><div class="cover-content"><div><p class="cover-eyebrow">СӨЖ · Химиялық технология</p><h1>Пластикалық массалар<br>және химиялық<br>талшықтар өндірісі</h1><p class="cover-subtitle">Полиэтилен · Вискоза · Нейлон · Капрон</p><div class="cover-rule"></div><p class="cover-teacher">Тексерген: Оразбекова Р. С.</p></div>${pic("hdpe-plant","Полиэтилен өндірісі","cover-art")}</div><p class="cover-date">Алматы · 2026</p></section>`;
}
function intro() {
 return wrapSlide("Кіріспе","Шикізаттан дайын бұйымға дейін",`<div class="intro-grid">${[
 ["Полиэтилен","Этилен","[–CH₂–CH₂–]ₙ","Пластик · термопласт","ldpe-pellets","#1d639d"],
 ["Вискоза","Ағаш целлюлозасы","(C₆H₁₀O₅)ₙ","Жасанды целлюлоза талшығы","viscose-fiber","#8b641f"],
 ["Нейлон-6,6","Диамин + адипин қышқылы","PA66","Синтетикалық полиамид","windup","#78518e"],
 ["Капрон","ε-капролактам","PA6","Синтетикалық полиамид","caprolactam-flakes","#b05245"]
 ].map(([name,raw,f,product,photo,color])=>`<article class="intro-card" style="--accent:${color}">${pic(photo,name,"intro-symbol")}<h3>${name}</h3><p class="intro-raw">${raw}</p><span class="intro-formula">${f}</span><div class="product">${product}</div></article>`).join("")}</div><div class="intro-statement">Шикізатты дайындау → <b>химиялық түрлену</b> → өнімді бөлу және қалыптау.</div>`);
}
function comparison(){
 return wrapSlide("Қорытынды","Өндіріс әдістерін салыстыру",`<div class="comparison"><table><thead><tr><th>Материал</th><th>Химиялық түрлену</th><th>Режим үлгісі</th><th>Реагент / катализатор</th></tr></thead><tbody>
<tr><th>LDPE</th><td>Радикалдық полимерлену</td><td>140–340 °C<br>200–350 МПа</td><td>Пероксид немесе O₂ — инициатор</td></tr>
<tr><th>HDPE</th><td>Координациялық полимерлену</td><td>70–90 °C<br>0,5–1 МПа (CSTR)</td><td>Циглер–Натта, Филлипс, металлоцен</td></tr>
<tr><th>Вискоза</th><td>Ксантогенат және регенерация</td><td>45–55 °C (ванна)</td><td>NaOH, CS₂, H₂SO₄; кейде CoCl₂</td></tr>
<tr><th>PA66</th><td>Поликонденсация</td><td>212–250 °C, ≈1,8 МПа<br>соңында ≈285 °C</td><td>Су бөлінеді; қышқыл — тізбек реттегіші</td></tr>
<tr><th>PA6</th><td>Лактам сақинасын ашу</td><td>&lt;300 °C<br>15–20 сағ (колонна)</td><td>Су — сақина ашылуына қатысады</td></tr>
</tbody></table></div><p class="summary-text">Көрсетілген режимдер нақты өндірістік нұсқаларға қатысты. Қондырғы мен өнім маркасына қарай параметрлер өзгереді.</p>`,"#234b66");
}
function closing(){
 return wrapSlide("Қорытынды","Сапа мен ресурстарды бақылау",`<div class="quality-grid">${[
 ["Полиэтилен","separator","Газды сепараторда бөліп, этиленді қайта айналымға жіберу. Тығыздық пен балқыманың ағуын бақылау."],
 ["Вискоза","filter-press","CS₂ мен H₂S бөлінділерін жабық жүйеде өңдеу. Ванна құрамын және талшық беріктігін бақылау."],
 ["PA66","polymer-reactor","Суды әкету және мономерлердің тең мөлшерін ұстау. Тұтқырлықты бақылау."],
 ["PA6","pa-pellets","Қалдық мономерді экстракциялау, капролактамды қайтару және түйіршікті кептіру."]
 ].map(([n,photo,desc])=>`<article>${pic(photo,n,"quality-icon")}<div><h3>${n}</h3><p>${desc}</p></div></article>`).join("")}</div><div class="intro-statement">Полимердің қасиеті реактордағы режимге де, кейінгі тазарту мен қалыптау сатыларына да тәуелді.</div>`,"#234b66");
}
slides.push(cover(),intro());
for(const p of processes){
 slides.push(overview(p));
 p.steps.forEach((step,i)=>slides.push(detail(p,step,i)));
}
slides.push(comparison(),closing());
deck.innerHTML=slides.join("");
const sections=[...deck.querySelectorAll(".slide")];
let current=-1, typed="";
function fit(){
 const ww=innerWidth, wh=innerHeight;
 const scale=Math.min(ww/1600, wh/900);
 deck.style.transform=`translate(-50%,-50%) scale(${scale})`;
}
function show(i){
 const next=Math.max(0, Math.min(sections.length-1, i));
 if(next===current) return;
 if(current>=0) {
   sections[current].classList.remove("active");
   sections[current].setAttribute("aria-hidden","true");
 }
 current=next;
 sections[current].classList.add("active");
 sections[current].setAttribute("aria-hidden","false");
 history.replaceState(null,"","#"+(current+1));
 document.title=(sections[current].querySelector("h1,h2")?.textContent||"Полимерлер өндірісі")+" · СӨЖ";
}
document.addEventListener("keydown",e=>{
 if (e.target.closest?.("a")) return;
 if(e.altKey||e.ctrlKey||e.metaKey) return;
 if(["ArrowRight","ArrowDown","PageDown"," "].includes(e.key)){e.preventDefault();typed="";show(current+1);}
 else if(["ArrowLeft","ArrowUp","PageUp"].includes(e.key)){e.preventDefault();typed="";show(current-1);}
 else if(e.key==="Home"){e.preventDefault();show(0);}
 else if(e.key==="End"){e.preventDefault();show(sections.length-1);}
 else if(e.key.toLowerCase()==="f"){ if(document.fullscreenElement) document.exitFullscreen?.(); else document.documentElement.requestFullscreen?.().catch(()=>{}); }
 else if(/^\d$/.test(e.key)) typed+=e.key;
 else if(e.key==="Enter"){e.preventDefault();show(typed?Number(typed)-1:current+1);typed="";}
});
deck.addEventListener("click",e=>{
 if(e.target.closest("a")) return;
 const box=deck.getBoundingClientRect();
 show(current+(e.clientX-box.left<box.width*.23?-1:1));
});
let startX=null;
deck.addEventListener("touchstart",e=>{startX=e.changedTouches[0].clientX;},{passive:true});
deck.addEventListener("touchend",e=>{
 if(startX===null)return;
 const dx=e.changedTouches[0].clientX-startX;
 if(Math.abs(dx)>55){ e.preventDefault();show(current+(dx>0?-1:1)); }
 startX=null;
},{passive:false});
addEventListener("resize",fit);
addEventListener("hashchange",()=>{const n=Number(location.hash.slice(1));if(Number.isInteger(n)&&n>=1)show(n-1);});
fit();
const requested=Number(location.hash.slice(1));
show(Number.isInteger(requested)&&requested>0?requested-1:0);
