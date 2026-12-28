// Tests from RULES-yard.md worked examples. Run: node tools/test-yard.js
var y = require('../docs/yard.js').yardCalc, fails = 0;
function near(a, b, tol) { return Math.abs(a - b) <= (tol || 0.01); }
function t(name, got, want) { var ok = true; for (var k in want) if (!(typeof want[k] === 'number' ? near(got[k], want[k]) : got[k] === want[k])) ok = false;
  console.log((ok ? 'PASS ' : 'FAIL ') + name + (ok ? '' : ' got ' + JSON.stringify(got))); if (!ok) fails++; }
t('E1 mulch', y({shape:'rect',len:10,wid:12,depth:3,bagFt3:2}), {ft3:30, yd3:1.111, bags:15});
t('E2 gravel', y({shape:'rect',len:20,wid:3,depth:3,bagFt3:0.5,tonsPerYd:1.4}), {ft3:15, yd3:0.556, bags:30, tons:0.778});
t('E3 topsoil', y({shape:'rect',len:10,wid:20,depth:2,bagFt3:0.75}), {ft3:33.333, yd3:1.235, bags:45});
t('E4 circle', y({shape:'circle',diam:6,depth:3,bagFt3:2}), {areaFt2:28.274, ft3:7.069, bags:4});
t('E5 extra', y({shape:'rect',len:10,wid:12,depth:3,bagFt3:2,extraPct:10}), {ft3:33, bags:17});
t('E6 metric', y({shape:'rect',len:3,wid:4,depth:7.5,metric:true,bagFt3:2}), {m3:0.9, ft3:31.78, bags:16});
t('E7 exact fit', y({shape:'area',area:16,depth:3,bagFt3:2}), {ft3:4, bags:2});
var b = y({shape:'rect',len:'',wid:'abc',depth:-3,bagFt3:2});
t('E8 blank', b, {ok:false, bags:0, ft3:0});
console.log(fails ? fails + ' failed' : 'all passed'); process.exit(fails ? 1 : 0);
