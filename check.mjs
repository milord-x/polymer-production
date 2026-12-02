import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
const handlers = {}, elements = [];
const listeners = {};
const deck = {
 style: {},
 set innerHTML(value) {
   this.html = value;
   for (const section of value.matchAll(/<section class="slide[^"]*"[^>]*>([\s\S]*?)<\/section>/g)) {
     const classes = new Set();
     elements.push({
       html:section[1],
       classList:{add:v=>classes.add(v),remove:v=>classes.delete(v),contains:v=>classes.has(v)},
       setAttribute(){}, querySelector:()=>({textContent:"Slide"})
     });
   }
 },
 querySelectorAll:()=>elements,
 addEventListener:(key,cb)=>listeners[key]=cb,
 getBoundingClientRect:()=>({left:0,width:1600})
};
const context = vm.createContext({
  console, deckTest:deck, innerWidth:1600,innerHeight:900,
  document:{getElementById:()=>deck,addEventListener:(key,cb)=>handlers[key]=cb},
  location:{hash:"#1"},
  history:{replaceState(_a,_b,hash){context.location.hash=hash}},
  addEventListener:(key,cb)=>handlers[key]=cb
});
for(const file of ["brand.js","processes.js","app.js"]) vm.runInContext(readFileSync(file,"utf8"),context,{filename:file});
const info=vm.runInContext("processes.map(p=>({id:p.id,stages:p.steps.length}))",context);
assert.equal(info.length,5);
assert.equal(elements.length,2+info.reduce((sum,p)=>sum+1+p.stages,0)+3);
assert.equal(elements.length,43);
assert.equal((deck.html.match(/class="route-svg"/g)||[]).length,5);
assert.equal((deck.html.match(/class="detail-svg"/g)||[]).length,33);
const ids=[...deck.html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
assert.equal(new Set(ids).size,ids.length);
for(const [,marker] of deck.html.matchAll(/url\(#([^\)]+)\)/g)) assert.ok(ids.includes(marker));
const activeIndex=()=>elements.findIndex(e=>e.classList.contains("active"));
function key(key){handlers.keydown({key,target:{closest:()=>null},preventDefault(){}})}
assert.equal(activeIndex(),0);
for(let i=1;i<elements.length;i++){key("ArrowRight");assert.equal(activeIndex(),i);}
key("ArrowRight");assert.equal(activeIndex(),elements.length-1);
for(let i=elements.length-2;i>=0;i--){key("ArrowLeft");assert.equal(activeIndex(),i);}
key("ArrowLeft");assert.equal(activeIndex(),0);
key("3");key("Enter");assert.equal(activeIndex(),2);
listeners.click({target:{closest:()=>null},clientX:1500});assert.equal(activeIndex(),3);
listeners.click({target:{closest:()=>null},clientX:40});assert.equal(activeIndex(),2);
key("End");assert.equal(activeIndex(),42);
key("Home");assert.equal(activeIndex(),0);
assert.ok(!/<button\b/.test(deck.html));
assert.equal((deck.html.match(/class="reference-note"/g)||[]).length,1);
console.log("PASS: 43 slides, five complete diagrams, 33 individual stages, unique SVG markers, keyboard/click navigation and boundaries.");
if(process.argv[2]==="--html") process.stdout.write(deck.html);
