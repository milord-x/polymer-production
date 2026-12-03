const topics = [
  ["hdpe","#127866"], ["viscose","#186e86"], ["nylon","#67528a"], ["capron","#354c99"],
  ["ethanol","#9a5e16"], ["methanol","#16796e"], ["acetic","#a34635"]
];
const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
}[ch]));
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const deck = document.querySelector("#deck");
const arrowSize = 14;
const states = [{route:-1, step:-1},{route:-3, step:-1}];
for(const [route,[id]] of topics.entries()){
  states.push({route,step:-1});
  diagrams[id].stages.forEach((_,step)=>states.push({route,step}));
}

states.push({route:-2, step:-1});

function svgDefs(id) {
  const arrows = ["main","feed","return","out"].map(kind=>`
    <marker id="${id}-${kind}" class="arrow-${kind}" viewBox="0 0 10 10" refX="10" refY="5" markerUnits="userSpaceOnUse" markerWidth="${arrowSize}" markerHeight="${arrowSize}" orient="auto-start-reverse">
      <path d="M0 0l10 5-10 5z"/>
    </marker>`).join("");
  return `<defs>
    <linearGradient id="${id}-steel"><stop stop-color="#e1e9ec"/><stop offset=".26" stop-color="#fbfcfd"/><stop offset=".65" stop-color="#dee8eb"/><stop offset="1" stop-color="#b5c6cb"/></linearGradient>
    <linearGradient id="${id}-metal" x2="0" y2="1"><stop stop-color="#e8eff0"/><stop offset="1" stop-color="#bbcdd0"/></linearGradient>
    ${arrows}
  </defs>`;
}

function textSvg(value,x,y,align="middle",className="unit-name") {
  const lines = String(value||"").split(/\n|\\n/);
  if(!value) return "";
  return `<text class="${className}" text-anchor="${align}" x="${x}" y="${y}">${lines.map((line,i)=>`<tspan x="${x}" dy="${i?19:0}">${esc(line)}</tspan>`).join("")}</text>`;
}

function unitView(unit) {
  const {x,y,w,h,stage,kind,label,art} = unit;
  const body = art || machineArt[kind]?.();
  const labelX = unit.labelX ?? x+w/2;
  const labelY = unit.labelY ?? y+h+16;
  return `<g class="unit-group" data-stage="${stage}" data-also="${unit.also?.join(",")||""}">
    <g class="unit-art" transform="translate(${x} ${y}) scale(${w/100} ${h/100})">${body||""}</g>
    ${textSvg(label,labelX,labelY,unit.labelAlign)}
  </g>`;
}

function svgChart(id, diagram, fullScreen = true) {
  const [w,h] = diagram.view;
  const pipes = diagram.pipes.map(({d,kind,stage})=>`
    <g class="pipe-group pipe-${kind}" data-stage="${stage}">
      <path class="pipe-clear" d="${d}" pathLength="1"/>
      <path class="pipe-wall" d="${d}" pathLength="1"/>
      <path class="pipe-flow" d="${d}" pathLength="1"/>
      <path class="pipe-tip" d="${d}" marker-end="url(#${id}-${kind})"/>
    </g>`).join("");
  const labels = diagram.labels?.map(({x,y,text,align,stage})=>`
    <g ${stage===undefined?"":`data-stage="${stage}"`}>${textSvg(text,x,y,align||"middle","pipe-label")}</g>`
  ).join("") || "";
  return `<svg class="process-scheme"${fullScreen ? ' id="scheme"' : ""} viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(diagram.label)} сызбасы" style="--steel:url(#${id}-steel);--metal:url(#${id}-metal)">
    ${svgDefs(id)}<g class="pipework">${pipes}</g><g class="junctions"></g>
    <g class="apparatus">${diagram.units.map(unitView).join("")}</g>
    <g class="labels">${labels}</g>
  </svg>`;
}

let current = -1, activeRoute = -4, chart = null;
let view = [0,0,1400,690], cameraFrame = 0;
const ns = "http://www.w3.org/2000/svg";

function preparePipes(svg, diagram) {
  const pipes = [...svg.querySelectorAll(".pipe-group")].map(group=>{
    const path = group.querySelector(".pipe-wall");
    const length = path.getTotalLength();
    const seconds = Math.min(7,1.7+length/170);
    group.style.setProperty("--flow-duration", `${seconds}s`);
    return { group, path, length };
  });

  // A branch joins at an endpoint. Lines that only cross retain their white clearance.
  const drawn = new Set();
  const junctions = svg.querySelector(".junctions");
  for(const [index,{group,path,length}] of pipes.entries()){
    group.style.setProperty("--flow-delay", `${index%6*.14}s`);
    for(const point of [path.getPointAtLength(0),path.getPointAtLength(length)]){
      const key=`${Math.round(point.x)},${Math.round(point.y)}`;
      if(drawn.has(key) || diagram.units.some(({x,y,w,h})=>point.x>=x-1&&point.x<=x+w+1&&point.y>=y-1&&point.y<=y+h+1)) continue;
      const joins = pipes.some((other,j)=>j!==index && other.path.isPointInStroke(point));
      if(!joins) continue;
      drawn.add(key);
      const dot = document.createElementNS(ns,"circle");
      dot.setAttribute("class","pipe-junction");
      dot.setAttribute("data-stage",group.dataset.stage);
      dot.setAttribute("fill",getComputedStyle(group).getPropertyValue("--pipe"));
      dot.setAttribute("cx",point.x);
      dot.setAttribute("cy",point.y);
      dot.setAttribute("r","3.2");
      junctions.append(dot);
    }
  }

  // Keep each marker at the connection point and end its visible shaft halfway inside it.
  for(const {group,length} of pipes){
    group.style.setProperty("--shaft-length", Math.max(0, 1 - arrowSize / (2 * length)));
  }
}

function setView(target, instant=false) {
  cancelAnimationFrame(cameraFrame);
  if(!chart) return;
  const from = view;
  const start = performance.now();
  const duration = instant || reduced.matches ? 0 : 610;
  function draw(now){
    const t = duration ? Math.min(1,(now-start)/duration) : 1;
    const progress = t*t*(3-2*t);
    view=from.map((v,i)=>v+(target[i]-v)*progress);
    chart.setAttribute("viewBox",view.join(" "));
    if(t<1) cameraFrame=requestAnimationFrame(draw);
  }
  draw(start);
}

function frameView(diagram, step) {
  const [w,h]=diagram.view;
  if(step<0) return [0,0,w,h];
  const [x,y,bw,bh]=diagram.stages[step].focus;
  // Leave enough surrounding apparatus visible to identify what precedes and follows this operation.
  const cw=Math.min(w,Math.max(bw+90,w*.40));
  const ch=Math.min(h,Math.max(bh+82,h*.53));
  return [Math.max(0,Math.min(w-cw,x+bw/2-cw/2)),Math.max(0,Math.min(h-ch,y+bh/2-ch/2)),cw,ch];
}

function coverView() {
  return `<section class="cover" aria-labelledby="cover-title">
    <header class="cover-institution">
      <p>Қазақстан Республикасы Ғылым және жоғары білім министрлігі</p>
      <img src="${emblem}" alt="" width="94" height="108">
      <p>Әл-Фараби атындағы Қазақ ұлттық университеті</p>
      <p class="cover-faculty">Биология және биотехнология факультеті<br>Биотехнология кафедрасы</p>
    </header>
    <div class="cover-content">
      <h1 id="cover-title">Химиялық өндіріс</h1>
      <p class="cover-description">Шикізаттан дайын өнімге дейінгі технологиялық желілер</p>
      <div class="cover-signatures">
        <div class="cover-authors">
          <p>Орындағандар</p>
          <ul>
            <li>Абдунасирхожаева Ұлжан</li>
            <li>Базарбай Спандияр</li>
            <li>Марат Али</li>
            <li>Ерғали Жанерке</li>
            <li>Әбдіғаппар Қарақат</li>
            <li>Әбдіқұл Арслан</li>
            <li>Жұмабек Ралан</li>
          </ul>
        </div>
        <p class="cover-teacher"><span>Тексерген</span><strong>Оразбекова Р. С.</strong></p>
      </div>
    </div>
    <p class="cover-place">Алматы, 2026</p>
  </section>`;
}

function galleryView() {
  const cards = topics.map(([id,color]) => {
    const diagram = diagrams[id];
    return `<figure class="gallery-card" style="--accent:${color}">
      <div class="gallery-diagram">${svgChart(`gallery-${id}`,diagram,false)}</div>
      <figcaption>${esc(diagram.label)}</figcaption>
    </figure>`;
  });
  return `<section class="scheme-gallery" aria-label="Жеті өндірістің толық сызбасы">${cards.join("")}</section>`;
}

function literatureView() {
  return `<section class="route literature" aria-labelledby="literature-title">
    <header class="route-header"><div>
      <h1 id="literature-title">Пайдаланылған әдебиеттер</h1>
    </div></header>
    <ol class="literature-list">
      <li><div><h2>Жалпы химиялық технология</h2><p>Ж. Қ. Қайырбеков, Е. А. Әубәкіров, Ж. К. Мылтықбаева.</p><p>Алматы, «Қазақ университеті», 2009. 244 б.</p></div></li>
      <li><div><h2>Полимерлердің химиясы мен физикасы</h2><p>Р. А. Әбдіқалықова, Р. Қ. Рахметуллаева, П. И. Үркімбаева.</p><p>Алматы, «Қазақ университеті», 2015. 254 б.</p></div></li>
      <li><div><h2>Органикалық химияның негізгі теориялары мен тапсырмалары</h2><p>Б. М. Құдайбергенова, Ш. Н. Жумагалиева.</p><p>Алматы, «Қазақ университеті», 2019. 255 б.</p></div></li>
    </ol>
  </section>`;
}

function routeView(route) {
  const [id,color]=topics[route];
  const diagram=diagrams[id];
  return `<section class="route" style="--accent:${color}">
    <header class="route-header">
      <div>
      <h1>${esc(diagram.label)}</h1><p class="route-subtitle">${esc(diagram.subtitle||"Технологиялық өндіріс желісі")}</p></div>
      ${diagram.formula?`<p class="formula">${esc(diagram.formula)}</p>`:""}
    </header>
    <div class="workspace">
      <div class="chart-frame">
        <div class="chart-body">${svgChart(id,diagram)}</div>
        <div class="chart-legend" aria-hidden="true">
          <span><i class="legend-main"></i>Негізгі ағын</span>
          <span><i class="legend-feed"></i>Шикізат және реагенттер</span>
          ${diagram.pipes.some(p=>p.kind==="return")?`<span><i class="legend-return"></i>Қайтарма ағын</span>`:""}
          ${diagram.pipes.some(p=>p.kind==="out")?`<span><i class="legend-out"></i>Бөлінетін ағын</span>`:""}
        </div>
      </div>
      <aside class="stage-info" aria-live="polite"></aside>
    </div>
  </section>`;
}

function selectStep(diagram, step, instant) {
  const route = deck.querySelector(".route");
  route.classList.toggle("is-step",step>=0);
  route.querySelector(".stage-info").innerHTML = step < 0
    ? `<h2 class="stage-heading">Өндіріс кезеңдері</h2><ol class="stage-list">${diagram.stages.map(s=>`<li>${esc(s.name)}</li>`).join("")}</ol>`
    : `<p class="step-tally">${step+1} / ${diagram.stages.length} кезең</p>
       <h2>${esc(diagram.stages[step].name)}</h2><p class="step-copy">${esc(diagram.stages[step].text)}</p>
       ${diagram.stages[step].param?`<p class="step-param">${esc(diagram.stages[step].param)}</p>`:""}`;
  chart.querySelectorAll("[data-stage]").forEach(element=>{
    const match = Number(element.dataset.stage)===step || (element.dataset.also||"").split(",").includes(String(step));
    element.classList.toggle("quiet",step>=0&&!match);
    element.classList.toggle("stage-live",step<0||match);
  });
  setView(frameView(diagram,step),instant);
}

function show(index) {
  const next = Math.max(0,Math.min(states.length-1,index));
  if(next===current) return;
  current=next;
  const {route,step}=states[current];
  const newRoute=route!==activeRoute;
  if(newRoute){
    cancelAnimationFrame(cameraFrame);
    activeRoute=route;
    if(route===-1) deck.innerHTML=coverView();
    else if(route===-3) deck.innerHTML=galleryView();
    else if(route===-2) deck.innerHTML=literatureView();
    else deck.innerHTML=routeView(route);
    chart=deck.querySelector("#scheme");
    if(chart){
      const diagram=diagrams[topics[route][0]];
      const [w,h]=diagram.view;
      view=[0,0,w,h];
      preparePipes(chart,diagram);
    } else if(route===-3){
      deck.querySelectorAll(".process-scheme").forEach((svg,index)=>preparePipes(svg,diagrams[topics[index][0]]));
    }
  }
  if(route>=0) selectStep(diagrams[topics[route][0]],step,newRoute);
  deck.scrollTop=0;
  history.replaceState(null,"",`#${current+1}`);
  if(route>=0) document.title=diagrams[topics[route][0]].label;
  else if(route===-2) document.title="Пайдаланылған әдебиеттер";
  else if(route===-3) document.title="Жеті өндірістің толық сызбасы";
  else document.title="Химиялық өндіріс";
}

function fit(){
  const {clientWidth:width,clientHeight:height}=document.documentElement;
  const portrait=width<700 && width<height;
  deck.classList.toggle("portrait",portrait);
  const scale=Math.min(width/1600,height/900);
  deck.style.setProperty("--scale",scale);
}
let typed="", typedTime=0;
document.addEventListener("keydown",event=>{
  if(event.altKey||event.ctrlKey||event.metaKey) return;
  const key=event.key;
  if(["ArrowRight","ArrowDown","PageDown"," "].includes(key)){event.preventDefault();typed="";show(current+1);}
  else if(["ArrowLeft","ArrowUp","PageUp"].includes(key)){event.preventDefault();typed="";show(current-1);}
  else if(key==="Home"){event.preventDefault();show(0);}
  else if(key==="End"){event.preventDefault();show(states.length-1);}
  else if(key.toLowerCase()==="f"){
    if(document.fullscreenElement) document.exitFullscreen?.();
    else document.documentElement.requestFullscreen?.().catch(()=>{});
  } else if(/^\d$/.test(key)){
    if(performance.now()-typedTime>3500) typed="";
    typed+=key;typedTime=performance.now();
  } else if(key==="Enter"){
    event.preventDefault();
    show(typed?Number(typed)-1:current+1);typed="";
  }
});
deck.addEventListener("click",event=>{
  const bound=deck.getBoundingClientRect();
  show(current+(event.clientX-bound.left<bound.width*.20?-1:1));
});
let touchX=null;
deck.addEventListener("touchstart",event=>{touchX=event.changedTouches[0].clientX;},{passive:true});
deck.addEventListener("touchend",event=>{
  if(touchX===null) return;
  const delta=event.changedTouches[0].clientX-touchX;
  if(Math.abs(delta)>55){event.preventDefault();show(current+(delta>0?-1:1));}
  touchX=null;
},{passive:false});
function requested(){
  const n=Number(location.hash.slice(1));
  return Number.isSafeInteger(n)&&n>0?n-1:0;
}
addEventListener("hashchange",()=>show(requested()));
addEventListener("resize",fit);
fit();
show(requested());
