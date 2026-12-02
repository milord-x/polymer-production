const deck = document.getElementById("deck");
const slides = [];
const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
function words(text, max) {
  const lines = [];
  for (const word of String(text).split(/\s+/)) {
    if (lines.length && (lines.at(-1).length + word.length + 1) <= max) lines[lines.length - 1] += " " + word;
    else lines.push(word);
  }
  return lines;
}
function svgText(text, x, y, max = 24, cls = "", line = 24) {
  return `<text x="${x}" y="${y}" class="${cls}" text-anchor="middle">${words(text,max).map((s,i)=>`<tspan x="${x}" dy="${i?line:0}">${esc(s)}</tspan>`).join("")}</text>`;
}
function machine(kind) {
  const tank = '<rect class="body" x="73" y="31" width="94" height="107" rx="23"/><path class="steel" d="M73 54h94M73 113h94"/><path class="pipe" d="M35 79h38m94 0h38"/>';
  const shaft = '<path class="steel" d="M120 18v91M96 109h48M106 92l28 18"/><rect class="motor" x="102" y="8" width="36" height="25" rx="4"/>';
  const liquid = '<path class="fluid" d="M80 84q20 -9 40 0t40 0v28q0 19-20 19h-40q-20 0-20-19z"/>';
  const bubbles = '<g class="bubbles"><circle cx="102" cy="101" r="4"/><circle cx="130" cy="110" r="4"/><circle cx="144" cy="94" r="3"/><circle cx="114" cy="122" r="3"/></g>';
  const wheels = '<g class="rotor"><circle class="steel" cx="64" cy="76" r="24"/><path class="steel" d="M64 56v40M44 76h40"/></g><g class="rotor reverse"><circle class="steel" cx="117" cy="76" r="24"/><path class="steel" d="M117 56v40M97 76h40"/></g><g class="rotor"><circle class="steel" cx="172" cy="76" r="24"/><path class="steel" d="M172 56v40M152 76h40"/></g>';
  const pellets = Array.from({length:12},(_,i)=>`<circle class="particle" cx="${87 + (i%4)*21}" cy="${87 + Math.floor(i/4)*15}" r="5"/>`).join("");
  const patterns = {
    filter: '<path class="pipe" d="M20 80h35m130 0h35"/><rect class="body" x="55" y="35" width="130" height="90" rx="14"/><g class="steel">' + Array.from({length:9},(_,i)=>`<path d="M${70+i*12} 44v72"/>`).join("")+'</g><g class="particle"><circle cx="35" cy="65" r="4"/><circle cx="46" cy="92" r="5"/><circle cx="205" cy="80" r="3"/></g>',
    compressor: '<path class="pipe" d="M16 80h35m138 0h34"/><rect class="body" x="51" y="40" width="138" height="80" rx="13"/><path class="steel" d="M100 40V120M140 40v80"/><g class="piston"><rect class="motor" x="103" y="53" width="30" height="54" rx="4"/><path class="steel" d="M118 80h51"/></g><path class="accent-stroke" d="M25 73h24m-24 14h24m144-7h23"/>',
    tube: '<rect class="body" x="17" y="25" width="206" height="110" rx="15"/><path class="steel" d="M10 45h181q14 0 14 13t-14 13H48q-14 0-14 13t14 13h143q14 0 14 13t-14 13H10"/><path class="flow-inside" d="M10 45h181q14 0 14 13t-14 13H48q-14 0-14 13t14 13h143q14 0 14 13t-14 13H10"/><g class="heat"><path d="M54 151l8-12 8 12M112 151l8-12 8 12M170 151l8-12 8 12"/></g>',
    separator: '<path class="pipe" d="M20 68h48m52-38V10m0 133v12h82"/><path class="body" d="M68 41q0-22 52-22t52 22v65l-52 38-52-38z"/><path class="fluid" d="M76 91q22-6 44 0t44 0v12l-44 33-44-33z"/><g class="bubbles"><circle cx="94" cy="65" r="5"/><circle cx="121" cy="51" r="5"/><circle cx="146" cy="73" r="4"/></g><path class="steel dashed" d="M80 84h80"/>',
    extruder: '<path class="body" d="M63 17h64l-14 34H77z"/><path class="pipe" d="M95 51v14m100 28h29"/><rect class="body" x="27" y="65" width="168" height="57" rx="9"/><path class="steel" d="M35 93h152"/><g class="screw">' + Array.from({length:8},(_,i)=>`<path class="accent-stroke" d="M${38+i*19} 75l15 36"/>`).join("")+'</g><path class="steel" d="M197 74l22 10v18l-22 11"/>',
    pellet: '<path class="pipe" d="M18 47h105"/><rect class="body" x="30" y="50" width="106" height="61" rx="6"/><path class="water" d="M36 72h94v32H36z"/><path class="accent-stroke" d="M18 63h134M18 75h134M18 87h134"/><circle class="body" cx="155" cy="75" r="26"/><g class="rotor"><path class="accent-stroke" d="M155 51v48m-24-24h48"/></g><g class="particle">'+Array.from({length:8},(_,i)=>`<circle cx="${182+i%3*13}" cy="${105+Math.floor(i/3)*13}" r="4"/>`).join("")+'</g>',
    mixer: tank+liquid+shaft+bubbles,
    reactor: tank+liquid+shaft+bubbles+'<path class="water" d="M63 49h8v64h-8zm106 0h8v64h-8z"/><path class="pipe" d="M192 42h-19m-105 76H47"/>',
    cascade: '<path class="pipe" d="M6 77h22m58 0h20m58 0h20m48 0h7"/>'+Array.from({length:3},(_,i)=>`<g transform="translate(${i*77},0)"><rect class="body" x="22" y="29" width="56" height="107" rx="16"/><path class="fluid" d="M28 85q12-7 22 0t22 0v29q0 15-15 15H43q-15 0-15-15z"/><path class="steel" d="M50 19v93m-15 0h30"/><rect class="motor" x="40" y="10" width="20" height="20" rx="3"/><circle class="particle" cx="37" cy="104" r="4"/><circle class="particle" cx="62" cy="97" r="4"/></g>`).join("")+'<path class="accent-stroke" d="M10 149h220M50 149v-13m77 13v-13m77 13v-13"/>',
    dryer: '<path class="pipe" d="M20 35h55m90 104h55"/><path class="body" d="M75 20h90v110l-24 21h-42l-24-21z"/>'+pellets+'<g class="heat"><path d="M93 81V38l-7 9m34 30V34l-7 9m34 38V38l-7 9"/></g><path class="steel dashed" d="M80 79h80"/>',
    press: '<path class="body" d="M20 55h90v78H20z"/><path class="water" d="M26 87h78v40H26z"/><path class="accent-stroke" d="M35 40v60h80q25 0 25-30t25-30h62"/><circle class="body" cx="145" cy="69" r="20"/><circle class="body" cx="188" cy="69" r="20"/><path class="steel" d="M145 49v40m-20-20h40m23-20v40m-20-20h40"/>',
    drum: '<rect class="body" x="33" y="49" width="174" height="72" rx="35"/><g class="rotor"><circle class="steel" cx="207" cy="85" r="31"/><path class="steel" d="M207 58v54m-27-27h54"/></g><path class="steel dashed" d="M78 54v62m60-62v62"/><path class="pipe" d="M17 85h16m44 39v21m80-21v21"/>',
    wetspin: '<rect class="body" x="37" y="54" width="166" height="82" rx="8"/><path class="water" d="M43 82h154v48H43z"/><path class="body" d="M60 24h70v38H60z"/><path class="pipe" d="M95 6v18"/><g class="fiber">'+Array.from({length:5},(_,i)=>`<path d="M${67+i*12} 63v47q0 10 12 10h${60-i*12}l43-72"/>`).join("")+'</g><circle class="body" cx="191" cy="47" r="19"/><path class="accent-stroke" d="M191 28v38m-19-19h38"/>',
    rollers: wheels+'<g class="fiber">'+Array.from({length:4},(_,i)=>`<path d="M11 ${45+i*6}H64q15 0 20 31t33 28q16 0 26-28t29-25H229"/>`).join("")+'</g>',
    bale: '<path class="body" d="M46 42h148v96H46z"/><path class="steel" d="M46 70h148M65 42v96M175 42v96"/><rect class="fluid" x="77" y="80" width="86" height="46" rx="3"/><g class="piston"><path class="body" d="M75 18h90v16H75z"/><path class="steel" d="M120 34v42"/><rect class="motor" x="82" y="65" width="76" height="14" rx="3"/></g><path class="pipe" d="M15 113h31m148 0h31"/>',
    evaporator: tank+liquid+'<path class="heat" d="M97 100q-10-10 0-20t0-20m23 40q-10-10 0-20t0-20m23 40q-10-10 0-20t0-20"/><path class="pipe" d="M120 31V7h81"/>'+bubbles,
    meltspin: '<path class="pipe" d="M120 4v30"/><rect class="body" x="66" y="34" width="108" height="35" rx="5"/><path class="steel" d="M70 60h100"/><g class="fiber">'+Array.from({length:7},(_,i)=>`<path d="M${79+i*13} 69L${96+i*8} 129l${(3-i)*3} 19"/>`).join("")+'</g><g class="water"><path d="M12 82h33l-9-8m9 8-9 8M12 104h33l-9-8m9 8-9 8"/></g><rect class="body" x="91" y="141" width="58" height="12" rx="5"/>',
    column: '<path class="pipe" d="M14 21h106v12m0 112v10h96"/><path class="body" d="M78 32h84v103l-24 14h-36l-24-14z"/><path class="fluid" d="M84 77h72v55l-20 11h-32l-20-11z"/><path class="steel dashed" d="M82 61h76m-76 27h76m-76 26h76"/><path class="heat" d="M177 119V43m-8 9 8-9 8 9"/>'+bubbles,
    extractor: '<path class="body" d="M75 23h90v113l-25 15h-40l-25-15z"/><path class="water" d="M81 39h78v92l-21 13h-36l-21-13z"/>'+pellets+'<path class="flow-inside" d="M94 43v81m49 0V44"/><path class="pipe" d="M28 119h47m90-82h47"/><path class="steel" d="M94 105l-6-9m6 9 6-9m43-37-6 9m6-9 6 9"/>'
  };
  if (!patterns[kind]) throw new Error("Unknown equipment: " + kind);
  return patterns[kind];
}
function definitions(id) {
  return `<defs><marker id="${id}-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker><marker id="${id}-aux" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#aa6b28"/></marker></defs>`;
}
function arrow(d, id, auxiliary=false) {
  const marker=id+(auxiliary?"-aux":"-arrow");
  return `<path class="connection ${auxiliary?"auxiliary":""}" d="${d}" marker-end="url(#${marker})"/><path class="travel ${auxiliary?"auxiliary":""}" d="${d}"/>`;
}
function wrapSlide(kicker, title, content, color="#1d639d", source="") {
  return `<section class="slide" style="--accent:${color}" aria-hidden="true"><header><img src="${emblem}" alt="ҚазҰУ"><div><p class="section-name">${esc(kicker)}</p><h2>${esc(title)}</h2></div></header><div class="content">${content}</div><footer><span>Әл-Фараби атындағы Қазақ ұлттық университеті</span>${source? `<span class="source">${esc(source)}</span>`:""}</footer></section>`;
}
function routeDiagram(p) {
  const n=p.steps.length, top=Math.ceil(n/2), w=1400, cols=top, gap= (w-290)/(cols-1);
  const points=p.steps.map((s,i)=>({x:145+(i<top?i:(top-1-(i-top)))*gap,y:i<top?123:385,s,i}));
  const id="route-"+p.id;
  let lines="";
  for(let i=1;i<n;i++){
    const a=points[i-1],b=points[i];
    const d=a.y===b.y?`M${a.x+(b.x>a.x?107:-107)} ${a.y} H${b.x+(b.x>a.x?-107:107)}`:`M${a.x+104} ${a.y} H${w-15} V${b.y} H${b.x+104}`;
    lines+=arrow(d,id);
  }
  return `<svg class="route-svg" viewBox="0 0 ${w} 560" role="img" aria-label="${esc(p.title)} технологиялық сұлбасы">${definitions(id)}
  ${lines}${points.map(({x,y,s,i})=>`<g class="route-node" style="--delay:${i*.14}s" transform="translate(${x},${y})"><rect class="stage-back" x="-105" y="-76" width="210" height="150" rx="18"/><g transform="translate(-78,-58) scale(.65)">${machine(s.kind)}</g><circle class="step-index" cx="-93" cy="-63" r="17"/><text class="step-number" x="-93" y="-57" text-anchor="middle">${i+1}</text>${svgText(s.name,0,99,24,"route-label",23)}${svgText(s.medium,0,147,34,"route-medium",19)}</g>`).join("")}
  </svg>`;
}
function overview(p) {
 const loops=p.recycles.map(([from,to,label])=>`<div class="return"><span>${esc(from)}</span><svg viewBox="0 0 115 28" aria-hidden="true"><path d="M4 14H105" class="loop-track"/><path d="m96 7 9 7-9 7" class="loop-head"/></svg><span>${esc(to)}</span><small>${esc(label)}</small></div>`).join("");
 return wrapSlide(p.group,p.title,`<div class="overview-top"><span class="input-output"><b>Шикізат</b> ${esc(p.raw)}</span><span class="formula">${esc(p.formula)}</span><span class="input-output"><b>Өнім</b> ${esc(p.product)}</span></div><div class="overview-diagram">${routeDiagram(p)}</div><div class="overview-foot"><div class="return-group">${loops}</div><p>${esc(p.takeaway)}</p></div>`,p.color,p.source);
}
function detailDiagram(step, id) {
 const arrowIn=arrow("M68 230 H279",id), arrowOut=arrow("M601 230 H817",id);
 const sideIn=step.sideIn?arrow("M440 68V136",id,true):"";
 const sideOut=step.sideOut?arrow("M440 324V392",id,true):"";
 return `<svg class="detail-svg" viewBox="0 0 885 475" role="img" aria-label="${esc(step.name)}">${definitions(id)}
  <rect x="276" y="130" width="326" height="200" rx="24" class="equipment-back"/>
  ${arrowIn}${arrowOut}${sideIn}${sideOut}
  ${svgText(step.in,160,168,19,"io-label",25)}
  ${svgText(step.out,716,168,19,"io-label",25)}
  ${step.sideIn?svgText(step.sideIn,440,27,42,"branch-label",21):""}
  ${step.sideOut?svgText(step.sideOut,440,421,40,"branch-label",21):""}
  <g class="equipment" transform="translate(280,124) scale(1.35)">${machine(step.kind)}</g>
  <text class="equipment-caption" x="440" y="354" text-anchor="middle">${step.sideOut?"":esc(step.medium)}</text>
 </svg>`;
}
function stagePath(p,index) {
 return `<div class="stage-path" aria-label="Өндіріс кезеңдері">${p.steps.map((s,i)=>`<div class="path-item ${i===index?"current":i<index?"complete":""}"><span class="path-dot">${i+1}</span><span>${esc(s.name)}</span></div>`).join("")}</div>`;
}
function detail(p, step, i) {
 return wrapSlide(p.group,`${i+1}. ${step.name}`,`<div class="detail-layout"><div class="visual-panel"><div class="visual-title"><b>${esc(step.medium)}</b><span>${esc(p.type)}</span></div>${detailDiagram(step,p.id+"-"+i)}${step.formula?`<div class="reaction">${esc(step.formula)}</div>`:""}</div><div class="explain"><div class="explanation-block"><h3>Не жүреді?</h3><p>${esc(step.desc)}</p></div><div class="parameter"><span>${esc(step.paramLabel||"Бақыланатын параметр")}</span><strong>${esc(step.param)}</strong></div><div class="explanation-block"><h3>Бұл не үшін қажет?</h3><p>${esc(step.why)}</p></div></div></div>${stagePath(p,i)}`,p.color,p.source);
}
function cover() {
 return `<section class="slide cover"><div class="cover-brand"><img src="${emblem}" alt="ҚазҰУ"><div>Әл-Фараби атындағы Қазақ ұлттық университеті<br><span>Биология және биотехнология факультеті · Биотехнология кафедрасы</span></div></div><div class="cover-content"><div><p class="cover-eyebrow">СӨЖ · Химиялық технология</p><h1>Пластикалық массалар<br>және химиялық<br>талшықтар өндірісі</h1><p class="cover-subtitle">Полиэтилен · Вискоза · Нейлон · Капрон</p><div class="cover-rule"></div><p class="cover-teacher">Тексерген: Оразбекова Р. С.</p></div><svg class="cover-art" viewBox="0 0 480 510" aria-hidden="true"><g fill="none" stroke="#749eb8" stroke-width="4"><path d="M35 125l105 65 100-65 105 65 100-65M35 260l105 65 100-65 105 65 100-65M35 395l105 65 100-65 105 65 100-65"/><path class="cover-link" d="M140 190V325M345 190V325M240 260V395M35 125V260"/></g><g fill="#d9ab63">${[125,260,395].map((y,i)=>[35,240,445].map(x=>`<circle cx="${x}" cy="${y}" r="16"/>`).join("")).join("")}</g><g fill="#d6e6f2">${[190,325,460].map(y=>[140,345].map(x=>`<circle cx="${x}" cy="${y}" r="13"/>`).join("")).join("")}</g></svg></div><div class="cover-bottom"><span>Алматы · 2026</span><span>Полимер химиясы және технологиясы</span></div></section>`;
}
function intro() {
 return wrapSlide("Кіріспе","Шикізаттан дайын бұйымға дейін",`<div class="intro-grid">${[
 ["Полиэтилен","Этилен","[–CH₂–CH₂–]ₙ","Пластик · термопласт","tube","#1d639d"],
 ["Вискоза","Ағаш целлюлозасы","(C₆H₁₀O₅)ₙ","Жасанды целлюлоза талшығы","wetspin","#8b641f"],
 ["Нейлон-6,6","Диамин + адипин қышқылы","PA66","Синтетикалық полиамид","reactor","#78518e"],
 ["Капрон","ε-капролактам","PA6","Синтетикалық полиамид","meltspin","#b05245"]
 ].map(([name,raw,f,product,kind,color])=>`<article class="intro-card" style="--accent:${color}"><div class="intro-symbol"><svg viewBox="0 0 240 160">${machine(kind)}</svg></div><h3>${name}</h3><p class="intro-raw">${raw}</p><span class="intro-formula">${f}</span><div class="product">${product}</div></article>`).join("")}</div><div class="intro-statement">Өндірістің үш негізгі бөлігі: <b>шикізатты дайындау</b> → <b>химиялық түрлену</b> → <b>өнімді бөлу және қалыптау</b>.</div>`,"#1d639d","Әбдіқалықова және т.б., 2015 · Жалпы химиялық технология, 2009");
}
function comparison(){
 return wrapSlide("Қорытынды","Өндіріс әдістерін салыстыру",`<div class="comparison"><table><thead><tr><th>Материал</th><th>Химиялық түрлену</th><th>Режим үлгісі</th><th>Реагент / катализатор</th></tr></thead><tbody>
<tr><th>LDPE</th><td>Радикалдық полимерлену</td><td>140–340 °C<br>200–350 МПа</td><td>Пероксид немесе O₂ — инициатор</td></tr>
<tr><th>HDPE</th><td>Координациялық полимерлену</td><td>70–90 °C<br>0,5–1 МПа (CSTR)</td><td>Циглер–Натта, Филлипс, металлоцен</td></tr>
<tr><th>Вискоза</th><td>Ксантогенат және регенерация</td><td>45–55 °C (ванна)</td><td>NaOH, CS₂, H₂SO₄; кейде CoCl₂</td></tr>
<tr><th>PA66</th><td>Поликонденсация</td><td>212–250 °C, ≈1,8 МПа<br>соңында ≈285 °C</td><td>Су бөлінеді; қышқыл — тізбек реттегіші</td></tr>
<tr><th>PA6</th><td>Лактам сақинасын ашу</td><td>&lt;300 °C<br>15–20 сағ (колонна)</td><td>Су — сақина ашылуына қатысады</td></tr>
</tbody></table></div><p class="summary-text">Көрсетілген режимдер нақты өндірістік нұсқаларға қатысты. Қондырғы мен өнім маркасына қарай параметрлер өзгереді.</p>`,"#234b66","BREF 3, 9, 11-тараулар · JP3404636B2");
}
function closing(){
 return wrapSlide("Қорытынды","Сапа мен ресурстарды бақылау",`<div class="quality-grid"><article><div class="quality-icon" style="--accent:#1d639d"><svg viewBox="0 0 240 160">${machine("separator")}</svg></div><h3>Полиэтилен</h3><p>Газды сепараторда бөліп, этиленді қайта айналымға жіберу. Тығыздық пен балқыманың ағуын бақылау.</p></article><article><div class="quality-icon" style="--accent:#8b641f"><svg viewBox="0 0 240 160">${machine("wetspin")}</svg></div><h3>Вискоза</h3><p>CS₂ мен H₂S бөлінділерін жабық жүйеде өңдеу. Ванна құрамын және талшық беріктігін бақылау.</p></article><article><div class="quality-icon" style="--accent:#78518e"><svg viewBox="0 0 240 160">${machine("reactor")}</svg></div><h3>PA66</h3><p>Суды әкету және мономерлердің тең мөлшерін ұстау. Тұтқырлықты бақылау.</p></article><article><div class="quality-icon" style="--accent:#b05245"><svg viewBox="0 0 240 160">${machine("extractor")}</svg></div><h3>PA6</h3><p>Қалдық мономерді экстракциялау, капролактамды қайтару және түйіршікті кептіру.</p></article></div><div class="intro-statement">Полимердің қасиеті реактордағы режимге де, кейінгі тазарту мен қалыптау сатыларына да тәуелді.</div>`,"#234b66","European Commission, Production of Polymers");
}
function bibliography(){
 return wrapSlide("Әдебиеттер","Пайдаланылған әдебиеттер мен дереккөздер",`<div class="references">${references.map((ref,i)=>`<article><span>${String(i+1).padStart(2,"0")}</span><div><h3>${esc(ref.name)}</h3><p>${esc(ref.title)} ${ref.url?`<a href="${esc(ref.url)}" target="_blank" rel="noopener noreferrer">Дереккөз ↗</a>`:""}</p></div></article>`).join("")}</div><p class="reference-note">Сұлбалар дереккөздер негізінде түсіндіруге бейімделіп, анимациялық оқу сұлбалары ретінде салынды.</p>`,"#234b66");
}
slides.push(cover(), intro());
for(const p of processes) {
 slides.push(overview(p));
 p.steps.forEach((step,i)=>slides.push(detail(p,step,i)));
}
slides.push(comparison(),closing(),bibliography());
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
