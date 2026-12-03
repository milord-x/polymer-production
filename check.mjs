import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

const entry = readFileSync("index.html", "utf8");
const scripts = [...entry.matchAll(/<script src="\.\/([^"?]+)(?:\?[^"]*)?"><\/script>/g)].map((m) => m[1]);
assert.equal(scripts.pop(), "app.js");
const context = vm.createContext({});
for (const script of scripts) {
  vm.runInContext(readFileSync(script, "utf8"), context, { filename: script });
}
const diagrams = vm.runInContext("diagrams", context);
const kinds = vm.runInContext("machineArt", context);
const subjects = ["hdpe", "viscose", "nylon", "capron", "ethanol", "methanol", "acetic"];
assert.equal(Object.keys(diagrams).length, subjects.length);
for (const id of subjects) {
  const diagram = diagrams[id];
  assert.ok(diagram?.label && diagram.subtitle && diagram.formula, id);
  const [width, height] = diagram.view;
  assert.ok(width > 0 && height > 0, id);
  assert.equal(diagram.stages.length, 5, id);
  for (const [index, stage] of diagram.stages.entries()) {
    const [x,y,w,h] = stage.focus;
    assert.ok(stage.name && stage.text && w > 0 && h > 0, `${id} ${index}`);
    assert.ok(x >= 0 && y >= 0 && x+w <= width && y+h <= height, `${id} ${index}: camera bounds`);
    assert.ok(diagram.units.some(unit => unit.stage === index || unit.also?.includes(index)), `${id} ${index}: apparatus`);
    assert.ok(diagram.pipes.some(pipe => pipe.stage === index), `${id} ${index}: flow`);
  }
  for (const unit of diagram.units) {
    assert.ok(unit.x >= 0 && unit.y >= 0 && unit.w > 0 && unit.h > 0, id);
    assert.ok(unit.x+unit.w <= width && unit.y+unit.h <= height, id);
    assert.ok(unit.art || kinds[unit.kind], `${id}: ${unit.kind}`);
    assert.ok(unit.stage >= 0 && unit.stage < diagram.stages.length, id);
  }
  for (const pipe of diagram.pipes) {
    assert.match(pipe.d, /^M[\d .,-]+[A-Z]/i, id);
    assert.ok(["feed","main","return","out"].includes(pipe.kind), id);
    assert.ok(pipe.stage >= 0 && pipe.stage < diagram.stages.length, id);
  }
}
console.log("PASS: seven diagrams, 35 operations, connected animation data, and in-bounds camera targets.");
