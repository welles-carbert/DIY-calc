// Shared math + wiring for the yard material calculators (mulch, gravel, topsoil).
// Rules: RULES-yard.md in the repo root. All math runs in feet / cubic feet.
(function (root) {
  var FT_PER_M = 3.28084, CM_PER_IN = 2.54, CUFT_PER_M3 = 35.3147;

  function pos(v) { v = parseFloat(v); return isFinite(v) && v > 0 ? v : 0; }
  function ceilSafe(x) { return Math.ceil(x - 1e-9); }

  // Pure function. opts: {shape, len, wid, diam, area, depth, metric, extraPct, bagFt3, tonsPerYd}
  function yardCalc(o) {
    var lenToFt = o.metric ? FT_PER_M : 1;
    var areaFt2 = 0;
    if (o.shape === 'circle') {
      var r = pos(o.diam) * lenToFt / 2;
      areaFt2 = Math.PI * r * r;
    } else if (o.shape === 'area') {
      areaFt2 = pos(o.area) * lenToFt * lenToFt;
    } else {
      areaFt2 = pos(o.len) * lenToFt * pos(o.wid) * lenToFt;
    }
    var depthIn = o.metric ? pos(o.depth) / CM_PER_IN : pos(o.depth);
    var ft3 = areaFt2 * depthIn / 12 * (1 + pos(o.extraPct) / 100);
    var bag = pos(o.bagFt3);
    var yd3 = ft3 / 27;
    return {
      areaFt2: areaFt2,
      depthIn: depthIn,
      ft3: ft3,
      yd3: yd3,
      m3: ft3 / CUFT_PER_M3,
      bags: bag > 0 ? ceilSafe(ft3 / bag) : 0,
      bagsPerYard: bag > 0 ? 27 / bag : 0,
      tons: o.tonsPerYd ? yd3 * pos(o.tonsPerYd) : 0,
      ok: ft3 > 0
    };
  }

  root.yardCalc = yardCalc;
  if (typeof module !== 'undefined') module.exports = { yardCalc: yardCalc };
  if (typeof document === 'undefined') return;

  // ---- Page wiring ----
  var metric = false;
  function $(id) { return document.getElementById(id); }
  function val(id) { var el = $(id); return el ? el.value : 0; }
  function fmt(n, d) { return n.toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d }); }

  function update() {
    var cfg = document.body.dataset;
    var shape = val('y-shape');
    $('row-rect').style.display = shape === 'rect' ? 'grid' : 'none';
    $('row-circle').style.display = shape === 'circle' ? 'grid' : 'none';
    $('row-area').style.display = shape === 'area' ? 'grid' : 'none';
    var r = yardCalc({
      shape: shape, len: val('y-len'), wid: val('y-wid'), diam: val('y-diam'), area: val('y-area'),
      depth: val('y-depth'), metric: metric, extraPct: val('y-extra'), bagFt3: val('y-bag'),
      tonsPerYd: $('y-density') ? val('y-density') : 0
    });
    var bagWord = cfg.bagWord || 'bags';
    if (!r.ok) {
      $('y-out-main').textContent = 'Enter your measurements';
      $('y-out-sub').textContent = '';
      $('y-out-bags').textContent = '';
    } else {
      var cover = metric ? fmt(r.areaFt2 / (FT_PER_M * FT_PER_M), 1) + ' m²' : fmt(r.areaFt2, 0) + ' sq ft';
      var tons = r.tons ? ' · about ' + fmt(r.tons, 2) + ' US tons' : '';
      if (metric) {
        $('y-out-main').textContent = fmt(r.m3, 2) + ' m³';
        $('y-out-sub').textContent = fmt(r.yd3, 2) + ' cubic yards · ' + fmt(r.ft3, 1) + ' ft³ · covers ' + cover + tons;
      } else {
        $('y-out-main').textContent = fmt(r.yd3, 2) + ' cubic yards';
        $('y-out-sub').textContent = fmt(r.ft3, 1) + ' ft³ · ' + fmt(r.m3, 2) + ' m³ · covers ' + cover + tons;
      }
      $('y-out-bags').textContent = r.bags > 0
        ? 'Or ' + r.bags + ' ' + (r.bags === 1 ? 'bag' : bagWord) + ' of ' + val('y-bag') + ' ft³ (' + (r.bagsPerYard % 1 ? fmt(r.bagsPerYard, 1) : fmt(r.bagsPerYard, 0)) + ' bags make one cubic yard).'
        : 'Enter a bag size to see a bag count.';
    }
    var warn = $('y-warn');
    if (warn && cfg.depthWarn === 'mulch') {
      warn.textContent = r.depthIn > 4.001
        ? 'Deeper than 4 inches can starve roots of oxygen. Penn State Extension recommends 2 to 4 inches, kept off tree trunks.'
        : (r.depthIn > 0 && r.depthIn < 1.999
          ? 'Under 2 inches is the range for fine or double-shredded mulch. Chunkier mulch usually goes 2 to 4 inches deep.'
          : '');
    }
  }

  function setUnit(u) {
    var toM = u === 'metric';
    if (toM === metric) return;
    ['y-len', 'y-wid', 'y-diam'].forEach(function (id) { var v = pos(val(id)); $(id).value = +(toM ? v / FT_PER_M : v * FT_PER_M).toFixed(2); });
    var a = pos(val('y-area')); $('y-area').value = +(toM ? a / (FT_PER_M * FT_PER_M) : a * FT_PER_M * FT_PER_M).toFixed(1);
    var d = pos(val('y-depth')); $('y-depth').value = +(toM ? d * CM_PER_IN : d / CM_PER_IN).toFixed(1);
    metric = toM;
    $('btn-imp').className = toM ? '' : 'active';
    $('btn-met').className = toM ? 'active' : '';
    document.querySelectorAll('.u-len').forEach(function (el) { el.textContent = toM ? 'm' : 'ft'; });
    document.querySelectorAll('.u-area').forEach(function (el) { el.textContent = toM ? 'm²' : 'sq ft'; });
    document.querySelectorAll('.u-sm').forEach(function (el) { el.textContent = toM ? 'cm' : 'inches'; });
    update();
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('.calc-grid input, .calc-grid select').forEach(function (el) {
      el.addEventListener('input', update); el.addEventListener('change', update);
    });
    $('btn-imp').addEventListener('click', function () { setUnit('imperial'); });
    $('btn-met').addEventListener('click', function () { setUnit('metric'); });
    update();
  });
})(this);
