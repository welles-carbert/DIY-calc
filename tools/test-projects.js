// Tests from the RULES-projects.md worked examples. Run: node tools/test-projects.js
var c = require('../docs/projects.js'), fails = 0;
function t(name, got, want) {
  var ok = Object.keys(want).every(function (k) { return typeof want[k] === 'number' ? Math.abs(got[k] - want[k]) <= 0.01 : got[k] === want[k]; });
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : ' got ' + JSON.stringify(got)));
  if (!ok) fails++;
}
t('S1 L-shape', c.sqft({ shapes: [{ shape: 'rect', a: 12, b: 10 }, { shape: 'rect', a: 6, b: 4.5 }] }), { ft2: 147, yd2: 16.33 });
t('S2 triangle', c.sqft({ shapes: [{ shape: 'tri', a: 10, b: 8 }] }), { ft2: 40 });
t('S2 circle', c.sqft({ shapes: [{ shape: 'circle', a: 10 }] }), { ft2: 78.54 });
t('S3 subtract', c.sqft({ shapes: [{ shape: 'rect', a: 20, b: 15 }, { shape: 'rect', a: 5, b: 4, sub: true }] }), { ft2: 280, over: false });
t('S3 over-subtract', c.sqft({ shapes: [{ shape: 'rect', a: 2, b: 2 }, { shape: 'rect', a: 5, b: 4, sub: true }] }), { ft2: 0, over: true });
t('D1 sod', c.sod({ area: 2000, skip: 200, extra: 10, roll: 9, pallet: 450 }), { order: 1980, rolls: 220, pallets: 5, fullPallets: 4, looseRolls: 20 });
t('D2 exact fit', c.sod({ area: 900, extra: 0, roll: 9, pallet: 450 }), { pallets: 2, fullPallets: 2, looseRolls: 0 });
var patio = { shape: 'rect', a: 12, b: 10, pl: 8, pw: 4, joint: 0, extra: 5, edge: 8, base: 4, sand: 1, thick: 2.375, compact: 0 };
t('V1 pavers', c.paver(patio), { pavers: 567, baseFt3: 50.37, sandFt3: 10, dig: 7.375 });
t('V2 joint', c.paver(Object.assign({}, patio, { joint: 0.125 })), { pavers: 542 });
var d = { len: 16, wid: 12, board: 5.5, gap: 0.125, stock: 16, extra: 10, spacing: 16 };
t('K1 deck', c.deck(d), { rows: 26, boards: 29, joists: 13, screws: 676, wide: false });
t('K2 long deck', c.deck(Object.assign({}, d, { len: 20, stock: 12, extra: 0 })), { boards: 44, joists: 16, screws: 884 });
t('K3 short deck', c.deck(Object.assign({}, d, { len: 8, extra: 0 })), { boards: 13 });
t('K4 wide joists', c.deck(Object.assign({}, d, { spacing: 24 })), { wide: true });
var w = { len: 24, height: 3, bh: 6, bw: 16, cap: 16, buried: 1, extra: 10, trench: 24, base: 6, drain: 12, density: 1.4 };
t('W1 wall', c.wall(w), { courses: 7, perCourse: 18, blocks: 139, caps: 20, baseFt3: 24, drainFt3: 84, tall: false });
t('W2 tall wall', c.wall(Object.assign({}, w, { height: 4 })), { fullFt: 4.5, tall: true });
var blank = { shapes: [{ shape: 'rect', a: '', b: 'abc' }], area: '', a: -3, len: '', height: null };
['sqft', 'sod', 'paver', 'deck', 'wall'].forEach(function (k) {
  var r = c[k](blank), bad = Object.keys(r).some(function (p) { return typeof r[p] === 'number' && !isFinite(r[p]); });
  t('Z1 blank ' + k, { ok: r.ok, bad: bad }, { ok: false, bad: false });
});
t('M1 metric', { ft: c.toImperial(3, 'len'), ft2: c.toImperial(10, 'area'), inch: c.toImperial(10, 'sm') }, { ft: 9.843, ft2: 107.639, inch: 3.937 });
console.log(fails ? fails + ' failed' : 'all passed');
process.exit(fails ? 1 : 0);
