import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const C = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("the standard potentials on the sheet", () => {
  close(C.electrode('Zn').e0, -0.76, 1e-12, "zinc");
  close(C.electrode('Cu').e0, 0.34, 1e-12, "copper");
  close(C.electrode('H').e0, 0, 1e-12, "the hydrogen reference");
  assert.equal(C.electrode('cu').id, 'Cu', "case does not matter");
  assert.throws(() => C.electrode('Xx'), /مش في جدول الجهود/);
});

test("the more negative electrode is the anode", () => {
  assert.equal(C.anodeOf('Zn', 'Cu').id, 'Zn');
  assert.equal(C.cathodeOf('Zn', 'Cu').id, 'Cu');
  assert.equal(C.anodeOf('Cu', 'Ag').id, 'Cu', "order of the arguments does not matter");
  assert.throws(() => C.anodeOf('Cu', 'Cu'), /قطبين مختلفين/);
});

test("the cell emf is the cathode potential minus the anode potential", () => {
  const daniel = C.cellEmf('Zn', 'Cu');
  close(daniel.emf, 0.34 - (-0.76), 1e-12, "the Daniell cell");
  assert.equal(daniel.anode, 'Zn');
  assert.equal(daniel.cathode, 'Cu');
  assert.equal(daniel.spontaneous, true);
  const reversed = C.cellEmf('Ag', 'Zn');
  close(reversed.emf, 0.8 - (-0.76), 1e-12, "silver with zinc");
});

test("the shorthand notation puts the anode on the left", () => {
  assert.equal(C.notation('Zn', 'Cu'), 'Zn | Zn2+ || Cu2+ | Cu');
  assert.equal(C.notation('Cu', 'Zn'), 'Zn | Zn2+ || Cu2+ | Cu', "written the same either way round");
});

test("which metal corrodes when the two touch", () => {
  const r = C.corrosion('Fe', 'Cu');
  assert.equal(r.corrodes, 'Fe', "iron corrodes, not copper");
  assert.match(r.why, /جهد/);
});

test("the list is complete and cannot be changed from outside", () => {
  const all = C.list();
  assert.ok(all.length >= 10);
  assert.ok(all.every(e => typeof e.half === 'string' && typeof e.e0 === 'number'));
  all[0].e0 = 99;
  assert.notEqual(C.electrode('Mg').e0, 99);
});