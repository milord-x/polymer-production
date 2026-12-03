const topics = [
  ["hdpe","#127866"], ["viscose","#186e86"], ["nylon","#67528a"], ["capron","#354c99"],
  ["ethanol","#9a5e16"], ["methanol","#16796e"], ["acetic","#a34635"]
];
const esc = value => String(value ?? "").replace(/[&<>"']/g, ch => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
}[ch]));
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const deck = document.querySelector("#deck");
const states = [{route:-1, step:-1}];
for(const [route,[id]] of topics.entries()){
  states.push({route,step:-1});
  diagrams[id].stages.forEach((_,step)=>states.push({route,step}));
}

function svgDefs(id) {
  const arrows = ["main","feed","return","out"].map(kind=>`
    <marker id="${id}-${kind}" class="arrow-${kind}" viewBox="0 0 10 10" refX="9" refY="5" markerUnits="userSpaceOnUse" markerWidth="14" markerHeight="14" orient="auto-start-reverse">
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

function svgChart(id, diagram) {
  const [w,h] = diagram.view;
  const pipes = diagram.pipes.map(({d,kind,stage})=>`
    <g class="pipe-group pipe-${kind}" data-stage="${stage}">
      <path class="pipe-clear" d="${d}"/>
      <path class="pipe-wall" d="${d}" marker-end="url(#${id}-${kind})"/>
      <path class="pipe-bore" d="${d}"/>
      <g class="pipe-motion"></g>
    </g>`).join("");
  const labels = diagram.labels?.map(({x,y,text,align,stage})=>`
    <g ${stage===undefined?"":`data-stage="${stage}"`}>${textSvg(text,x,y,align||"middle","pipe-label")}</g>`
  ).join("") || "";
  return `<svg id="scheme" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(diagram.label)} сызбасы" style="--steel:url(#${id}-steel);--metal:url(#${id}-metal)">
    ${svgDefs(id)}<g class="pipework">${pipes}</g>
    <g class="apparatus">${diagram.units.map(unitView).join("")}</g>
    <g class="labels">${labels}</g>
  </svg>`;
}

let current = -1, activeRoute = -2, chart = null, motion = [], camera = null;
let view = [0,0,1400,690], cameraFrame = 0, animationFrame = 0;
const ns = "http://www.w3.org/2000/svg";

function closePorts(diagram) {
  const ends = [...chart.querySelectorAll(".pipe-wall")].flatMap(path=>[
    path.getPointAtLength(0),path.getPointAtLength(path.getTotalLength())
  ]);
  chart.querySelectorAll(".unit-group").forEach((group,index)=>{
    const {x,y,w,h}=diagram.units[index];
    const seen=new Set();
    for(const point of ends){
      const dx=point.x-x,dy=point.y-y;
      let innerX=point.x, innerY=point.y;
      if(dy>2&&dy<h-2&&Math.abs(dx)<1) innerX+=w*.27;
      else if(dy>2&&dy<h-2&&Math.abs(dx-w)<1) innerX-=w*.27;
      else if(dx>2&&dx<w-2&&Math.abs(dy)<1) innerY+=h*.34;
      else if(dx>2&&dx<w-2&&Math.abs(dy-h)<1) innerY-=h*.34;
      else continue;
      const route=`M${point.x} ${point.y}L${innerX} ${innerY}`;
      if(seen.has(route)) continue;
      seen.add(route);
      const port=document.createElementNS(ns,"path");
      port.setAttribute("d",route);
      port.setAttribute("class","pipe-port");
      group.prepend(port);
    }
  });
}

function prepareMotion() {
  motion = [...chart.querySelectorAll(".pipe-group")].map((group,index)=>{
    const path = group.querySelector(".pipe-wall");
    const length = path.getTotalLength();
    const count = Math.max(2,Math.ceil(length/3));
    const points = Array.from({length:count+1},(_,i)=>path.getPointAtLength(length*i/count));
    const pulses = Array.from({length:Math.min(5,Math.max(1,Math.floor(length/125)))},()=>{
      const pulse = document.createElementNS(ns,"rect");
      pulse.setAttribute("x","-6");
      pulse.setAttribute("y","-1.8");
      pulse.setAttribute("width","12");
      pulse.setAttribute("height","3.6");
      pulse.setAttribute("rx","1.8");
      group.querySelector(".pipe-motion").append(pulse);
      return pulse;
    });
    return {group,length,count,points,pulses,index};
  });
}

function animateFlow(time) {
  animationFrame = 0;
  if(!chart || reduced.matches || document.hidden) return;
  for(const {group,length,count,points,pulses,index} of motion){
    if(group.classList.contains("quiet")) continue;
    const velocity = group.classList.contains("pipe-return") ? 56 : 75;
    const distance = time/1000 * velocity + index*19;
    pulses.forEach((pulse,i)=>{
      const f = ((distance/Math.max(length,1)) + i/pulses.length) % 1;
      const at = f*count, n = Math.min(count-1,Math.floor(at)), mix = at-n;
      const a=points[n], b=points[n+1];
      const x=a.x+(b.x-a.x)*mix, y=a.y+(b.y-a.y)*mix;
      const angle=Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
      const opacity = Math.min(1,f*9,(1-f)*9);
      pulse.setAttribute("transform",`translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${angle.toFixed(1)})`);
      pulse.setAttribute("opacity",opacity.toFixed(2));
    });
  }
  animationFrame=requestAnimationFrame(animateFlow);
}

function updateMotion() {
  cancelAnimationFrame(animationFrame);
  animationFrame=0;
  if(chart && !reduced.matches && !document.hidden) animationFrame=requestAnimationFrame(animateFlow);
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

function coverView(){
  const list = topics.map(([id,color],index)=>`
    <li style="--item:${color}"><span>${String(index+1).padStart(2,"0")}</span><strong>${esc(diagrams[id].label)}</strong></li>`
  ).join("");
  return `<section class="cover" aria-labelledby="cover-title">
    <div><p class="eyebrow">СОӨЖ 6 / СӨЖ 3</p>
    <h1 id="cover-title">Химиялық<br>өндіріс</h1>
    <p class="cover-description">Шикізаттан дайын өнімге дейінгі технологиялық желілер</p></div>
    <ol class="cover-list">${list}</ol>
  </section>`;
}

function routeView(route) {
  const [id,color]=topics[route];
  const diagram=diagrams[id];
  return `<section class="route" style="--accent:${color}">
    <header class="route-header">
      <div><p class="eyebrow">СОӨЖ 6 <span class="eyebrow-divider"></span> ${route+1}-қатысушы</p>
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
    deck.innerHTML=route<0?coverView():routeView(route);
    chart=deck.querySelector("#scheme");
    if(chart){
      const diagram=diagrams[topics[route][0]];
      const [w,h]=diagram.view;
      view=[0,0,w,h];
      if(diagram.fillPorts) closePorts(diagram);
      prepareMotion();
    }
    updateMotion();
  }
  if(route>=0) selectStep(diagrams[topics[route][0]],step,newRoute);
  deck.scrollTop=0;
  history.replaceState(null,"",`#${current+1}`);
  document.title=route<0?"Химиялық өндіріс":`${diagrams[topics[route][0]].label} · СОӨЖ 6`;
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
document.addEventListener("visibilitychange",updateMotion);
reduced.addEventListener("change",updateMotion);
fit();
show(requested());
