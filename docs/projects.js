// Shared math + wiring for the square footage, sod, paver, deck and retaining wall pages.
// Rules and worked examples: RULES-projects.md in the repo root. All math runs in feet and inches.
(function (root) {
  var FT_PER_M = 3.28084, CM_PER_IN = 2.54, SQFT_PER_M2 = 10.7639, CUFT_PER_M3 = 35.3147;

  function pos(v) { v = parseFloat(v); return isFinite(v) && v > 0 ? v : 0; }
  function ceilSafe(x) { return Math.ceil(x - 1e-9); }
  function floorSafe(x) { return Math.floor(x + 1e-9); }
  function plus(pct) { return 1 + pos(pct) / 100; }

  function shapeArea(shape, a, b) {
    a = pos(a); b = pos(b);
    if (shape === 'circle') return Math.PI * a * a / 4;
    if (shape === 'tri') return a * b / 2;
    return a * b;
  }

  // o.shapes: [{shape, a, b, sub}] with sides in feet
  function sqft(o) {
    var add = 0, sub = 0;
    o.shapes.forEach(function (s) {
      var n = shapeArea(s.shape, s.a, s.b);
      if (s.sub) sub += n; else add += n;
    });
    var ft2 = Math.max(0, add - sub);
    return { ft2: ft2, yd2: ft2 / 9, m2: ft2 / SQFT_PER_M2, acres: ft2 / 43560, over: sub > add, ok: add > 0 };
  }

  function sod(o) {
    var lawn = Math.max(0, pos(o.area) - pos(o.skip));
    var order = lawn * plus(o.extra), roll = pos(o.roll), pallet = pos(o.pallet);
    var ok = lawn > 0 && roll > 0 && pallet > 0;
    var full = ok ? floorSafe(order / pallet) : 0;
    return {
      lawn: lawn, order: order, ok: ok,
      rolls: ok ? ceilSafe(order / roll) : 0,
      pallets: ok ? ceilSafe(order / pallet) : 0,
      fullPallets: full,
      looseRolls: ok ? Math.max(0, ceilSafe((order - full * pallet) / roll)) : 0
    };
  }

  // shape: rect (a, b), circle (a = diameter), area (a = sq ft). Edge, depths and paver sizes in inches.
  function paver(o) {
    var a = pos(o.a), b = pos(o.b), e = 2 * pos(o.edge) / 12, area, baseArea;
    if (o.shape === 'circle') { area = shapeArea('circle', a); baseArea = shapeArea('circle', a + e); }
    else if (o.shape === 'area') { area = a; baseArea = Math.pow(Math.sqrt(a) + e, 2); }
    else { area = a * b; baseArea = (a + e) * (b + e); }
    var pl = pos(o.pl), pw = pos(o.pw), j = pos(o.joint), ok = area > 0 && pl > 0 && pw > 0;
    if (!ok) baseArea = 0;
    var dig = pos(o.base) + pos(o.sand) + pos(o.thick);
    return {
      area: area, ok: ok, dig: dig,
      pavers: ok ? ceilSafe(area * 144 / ((pl + j) * (pw + j)) * plus(o.extra)) : 0,
      baseFt3: baseArea * pos(o.base) / 12 * plus(o.compact),
      sandFt3: ok ? area * pos(o.sand) / 12 : 0,
      digFt3: baseArea * dig / 12
    };
  }

  // len runs along the boards, wid across them (feet). Board width, gap and joist spacing in inches.
  function deck(o) {
    var len = pos(o.len), wid = pos(o.wid), bw = pos(o.board), gap = pos(o.gap), stock = pos(o.stock), sp = pos(o.spacing);
    var ok = len > 0 && wid > 0 && bw > 0 && stock > 0 && sp > 0;
    if (!ok) return { ok: false, rows: 0, boards: 0, joists: 0, screws: 0, area: 0, linear: 0, wide: false };
    var rows = ceilSafe((wid * 12 + gap) / (bw + gap));
    var perBoard = floorSafe(stock / len);
    var raw = perBoard >= 1 ? ceilSafe(rows / perBoard) : rows * len / stock;
    var joints = perBoard >= 1 ? 0 : ceilSafe(len / stock) - 1;
    var joists = ceilSafe(len * 12 / sp) + 1;
    return {
      ok: true, rows: rows, boards: ceilSafe(raw * plus(o.extra)), joists: joists,
      screws: 2 * rows * joists + 2 * rows * joints, area: len * wid, linear: rows * len, wide: sp > 16.001
    };
  }

  // len and height in feet; block, cap, trench, base and drainage sizes in inches.
  function wall(o) {
    var len = pos(o.len), h = pos(o.height), bh = pos(o.bh), bw = pos(o.bw), cap = pos(o.cap), den = pos(o.density);
    var ok = len > 0 && h > 0 && bh > 0 && bw > 0;
    if (!ok) return { ok: false, courses: 0, perCourse: 0, blocks: 0, caps: 0, fullFt: 0, baseFt3: 0, drainFt3: 0, baseTons: 0, drainTons: 0, tall: false };
    var courses = ceilSafe(h * 12 / bh) + Math.round(pos(o.buried)), per = ceilSafe(len * 12 / bw);
    var full = courses * bh / 12;
    var base = len * pos(o.trench) / 12 * pos(o.base) / 12, drain = len * pos(o.drain) / 12 * full;
    return {
      ok: true, courses: courses, perCourse: per, blocks: ceilSafe(courses * per * plus(o.extra)),
      caps: cap > 0 ? ceilSafe(len * 12 / cap * plus(o.extra)) : 0,
      fullFt: full, baseFt3: base, drainFt3: drain,
      baseTons: base / 27 * den, drainTons: drain / 27 * den, tall: full > 4.001
    };
  }

  // Metric input to the feet, square feet or inches the math uses.
  function toImperial(v, unit) {
    v = pos(v);
    return unit === 'len' ? v * FT_PER_M : unit === 'area' ? v * SQFT_PER_M2 : unit === 'sm' ? v / CM_PER_IN : v;
  }

  var api = { sqft: sqft, sod: sod, paver: paver, deck: deck, wall: wall, toImperial: toImperial };
  root.projectCalc = api;
  if (typeof module !== 'undefined') module.exports = api;
  if (typeof document === 'undefined') return;

  // ---- Page wiring ----
  var metric = false;
  function $(id) { return document.getElementById(id); }
  function all(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function fmt(n, d) { return n.toLocaleString('en-US', { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 }); }
  function count(n, one, many) { return fmt(n) + ' ' + (n === 1 ? one : many); }
  function vol(ft3) { return metric ? fmt(ft3 / CUFT_PER_M3, 2) + ' m³' : fmt(ft3 / 27, 2) + ' cubic yards'; }
  function areaText(ft2) { return metric ? fmt(ft2 / SQFT_PER_M2, 1) + ' m²' : fmt(ft2) + ' sq ft'; }
  function small(inches) { return metric ? fmt(inches * CM_PER_IN, 1) + ' cm' : +inches.toFixed(2) + ' in'; }
  function tons(yd) { return yd ? ' (about ' + fmt(yd, 1) + ' US tons)' : ''; }

  // Switching units rounds what is shown, so keep the exact imperial value until the visitor edits the box.
  // Without this, a 4 ft wall shown as 1.22 m would come back slightly taller and gain a course.
  function imperial(el, unit) {
    if (!metric) return pos(el.value);
    return el.value === el.shownMetric ? el.exact : toImperial(el.value, unit);
  }
  function showMetric(el, value, factor, digits) {
    el.exact = value;
    el.value = value ? String(+(value * factor).toFixed(digits)) : '';
    el.shownMetric = el.value;
  }

  // Reads every input as {name: value}, already in feet and inches.
  function read() {
    var o = {};
    all('.calc-grid [data-k]', function (el) {
      o[el.dataset.k] = el.tagName === 'SELECT' ? el.value : imperial(el, el.dataset.u);
    });
    return o;
  }

  // Area for pages that let you pick a shape. "area" mode takes the area directly.
  function pickArea(o) { return o.shape === 'area' ? o.known : shapeArea(o.shape, o.shape === 'circle' ? o.diam : o.len, o.wid); }

  var views = {
    sqft: function () {
      var shapes = [];
      all('.shape-row', function (row) {
        function side(k) {
          var big = imperial(row.querySelector('.' + k + '-ft'), 'len');
          return metric ? big : big + pos(row.querySelector('.' + k + '-in').value) / 12;
        }
        shapes.push({ shape: row.querySelector('.s-shape').value, sub: row.querySelector('.s-op').value === 'sub', a: side('a'), b: side('b') });
      });
      var r = sqft({ shapes: shapes }), ex = read().extra;
      if (!r.ok) return null;
      var lines = [metric ? fmt(r.ft2, 1) + ' sq ft' : fmt(r.m2, 2) + ' m²', fmt(r.yd2, 2) + ' square yards'];
      if (r.acres >= 0.01) lines.push(fmt(r.acres, 3) + ' acres');
      if (ex) lines.push('With ' + ex + '% extra: ' + (metric ? fmt(r.m2 * plus(ex), 2) + ' m²' : fmt(r.ft2 * plus(ex), 1) + ' sq ft'));
      return { main: metric ? fmt(r.m2, 2) + ' m²' : fmt(r.ft2, 1) + ' sq ft', lines: lines, warn: r.over ? 'You are subtracting more than you added. Check the add and subtract settings.' : '' };
    },
    sod: function () {
      var o = read(); o.area = pickArea(o);
      var r = sod(o);
      if (!r.ok) return null;
      var lines = [count(r.rolls, 'roll or slab', 'rolls or slabs') + ' if you buy by the piece'];
      if (r.fullPallets && r.looseRolls) lines.push('Or ' + count(r.fullPallets, 'full pallet', 'full pallets') + ' plus ' + count(r.looseRolls, 'loose roll', 'loose rolls') + ', if your farm sells both');
      lines.push('Lawn area ' + areaText(r.lawn) + ', order ' + areaText(r.order) + ' with extra');
      return { main: count(r.pallets, 'pallet', 'pallets'), lines: lines };
    },
    paver: function () {
      var o = read();
      o.a = o.shape === 'area' ? o.known : o.shape === 'circle' ? o.diam : o.len; o.b = o.wid;
      var r = paver(o);
      if (!r.ok) return null;
      return { main: count(r.pavers, 'paver', 'pavers'), lines: [
        'Gravel base: ' + vol(r.baseFt3), 'Bedding sand: ' + vol(r.sandFt3),
        'Dig down ' + small(r.dig) + ', about ' + vol(r.digFt3) + ' of soil', 'Paved area ' + areaText(r.area)] };
    },
    deck: function () {
      var r = deck(read());
      if (!r.ok) return null;
      return { main: count(r.boards, 'deck board', 'deck boards'), lines: [
        count(r.rows, 'row', 'rows') + ' of boards across the deck', count(r.screws, 'deck screw', 'deck screws') + ', two per board at each joist',
        count(r.joists, 'joist', 'joists') + ' at your spacing, including both ends', 'Deck area ' + areaText(r.area)],
        warn: r.wide ? 'Joists wider apart than ' + (metric ? '40 cm (16 inches)' : '16 inches') + ' are too far for most deck boards. Check the board maker\'s limit.' : '' };
    },
    wall: function () {
      var r = wall(read());
      if (!r.ok) return null;
      var lines = [count(r.courses, 'course', 'courses') + ' of ' + count(r.perCourse, 'block', 'blocks') + ', buried part included'];
      if (r.caps) lines.push(count(r.caps, 'cap block', 'cap blocks'));
      lines.push('Base gravel: ' + vol(r.baseFt3) + tons(r.baseTons), 'Drainage stone: ' + vol(r.drainFt3) + tons(r.drainTons));
      return { main: count(r.blocks, 'wall block', 'wall blocks'), lines: lines,
        warn: r.tall ? 'This wall is over ' + (metric ? '1.2 m (4 feet)' : '4 feet') + ' counting the buried part. Walls this tall usually need an engineered design, a permit and reinforcement. Call your building department before you buy.' : '' };
    }
  };

  function update() {
    var shape = $('p-shape');
    if (shape) all('[data-shape]', function (el) { el.style.display = el.dataset.shape === shape.value ? '' : 'none'; });
    all('.shape-row', function (row) {
      var s = row.querySelector('.s-shape').value;
      row.querySelector('.a-label').textContent = s === 'circle' ? 'Diameter' : s === 'tri' ? 'Base' : 'Length';
      row.querySelector('.b-label').textContent = s === 'tri' ? 'Height' : 'Width';
      row.querySelector('.b-side').style.display = s === 'circle' ? 'none' : '';
    });
    var v = views[document.body.dataset.calc]();
    $('p-main').textContent = v ? v.main : 'Enter your measurements';
    $('p-lines').textContent = '';
    (v ? v.lines : []).forEach(function (t) { var li = document.createElement('li'); li.textContent = t; $('p-lines').appendChild(li); });
    $('p-warn').textContent = v && v.warn || '';
  }

  function setUnit(toM) {
    if (toM === metric) return;
    all('.calc-grid [data-u]', function (el) {
      var u = el.dataset.u, v = imperial(el, u);
      if (toM) showMetric(el, v, { len: 1 / FT_PER_M, area: 1 / SQFT_PER_M2, sm: CM_PER_IN }[u], 2);
      else el.value = v ? String(+v.toFixed(u === 'sm' ? 3 : 2)) : '';
    });
    all('.shape-row', function (row) {
      ['a', 'b'].forEach(function (k) {
        var ft = row.querySelector('.' + k + '-ft'), inch = row.querySelector('.' + k + '-in');
        var total = imperial(ft, 'len') + (toM ? pos(inch.value) / 12 : 0);
        if (toM) { showMetric(ft, total, 1 / FT_PER_M, 2); inch.value = ''; }
        else {
          var tenths = Math.round(total * 120), whole = Math.floor(tenths / 120);
          ft.value = total ? whole : ''; inch.value = tenths % 120 ? (tenths % 120) / 10 : '';
        }
      });
    });
    metric = toM;
    document.body.classList.toggle('is-metric', toM);
    $('btn-imp').className = toM ? '' : 'active';
    $('btn-met').className = toM ? 'active' : '';
    all('.u-len', function (el) { el.textContent = toM ? 'm' : 'ft'; });
    all('.u-area', function (el) { el.textContent = toM ? 'm²' : 'sq ft'; });
    all('.u-sm', function (el) { el.textContent = toM ? 'cm' : 'in'; });
    update();
  }

  document.addEventListener('DOMContentLoaded', function () {
    var grid = document.querySelector('.calc-grid'), addBtn = $('add-shape');
    grid.addEventListener('input', update);
    grid.addEventListener('change', update);
    $('btn-imp').addEventListener('click', function () { setUnit(false); });
    $('btn-met').addEventListener('click', function () { setUnit(true); });
    if (addBtn) {
      addBtn.addEventListener('click', function () {
        var rows = document.querySelectorAll('.shape-row'), row = rows[rows.length - 1].cloneNode(true);
        Array.prototype.forEach.call(row.querySelectorAll('input'), function (i) { i.value = ''; });
        row.querySelector('.s-shape').value = 'rect'; row.querySelector('.s-op').value = 'add';
        $('shapes').appendChild(row);
        update();
        row.querySelector('.a-ft').focus();
      });
      grid.addEventListener('click', function (e) {
        if (!e.target.classList.contains('remove-shape') || document.querySelectorAll('.shape-row').length < 2) return;
        e.target.closest('.shape-row').remove();
        update();
      });
    }
    update();
  });
})(this);
