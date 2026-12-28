/* Landslide – lesson D-B11, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'hang' (slope angle, water, trees) | 'strasse' (road cut into the foot of a 20° slope in heavy rain; wall, drains)
   Safety number F = (tan 37° · (wet ? 0.5 : 1) + (trees ? 0.15 : 0)) / tan(angle); below 1 the slope slides
     limit: dry 37°, dry + trees 42°, wet 20.6°, wet + trees 27.8°
   hang:    winkel 10…40 step 5, wasser, wald      seen 'h:<winkel>:<t|n>:<0|1>'
   strasse: strasse, mauer, drain; F = 1.1 − 0.3 road + 0.3 wall + 0.4 drains      seen 'r:<strasse><mauer><drain>'
   Registers window.Sims.rutschung3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { relief, block, wuerfel as W } from '../../shared/relief.js';
import { haus, baum, regen } from '../../shared/orte.js';
const rad = a => a * Math.PI / 180, w = x => s => s.teil === x, b01 = x => (x ? 1 : 0);
export const sicher = (a, nass, wald) => (Math.tan(rad(37)) * (nass ? 0.5 : 1) + (wald ? 0.15 : 0)) / Math.tan(rad(a));
export const sicherS = (r, m, d) => (r ? 1.1 - 0.3 + (m ? 0.3 : 0) + (d ? 0.4 : 0) : 1.1);
const F = s => (s.teil === 'hang' ? sicher(s.winkel, s.wasser === 'n', s.wald) : sicherS(s.strasse, s.mauer, s.drain));
let uhr = 0, alt = 0;
const modell = {
  cam: [V(0.75, 1.0, 1.95), V(0, 0.3, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'hang', winkel: 15, wasser: 't', wald: false, strasse: false, mauer: false, drain: false },
  ctl: {
    winkel: { t: 'sl', min: 10, max: 40, step: 5, fmt: v => v + '°', label: L3('Hangneigung', '坡度', 'Slope angle'), vis: w('hang') },
    wasser: { t: 'seg', label: L3('Boden', '土壤', 'Soil'), opts: [['t', L3('trocken', '干', 'dry')], ['n', L3('voll Wasser', '吸饱了水', 'full of water')]], vis: w('hang') },
    wald: { t: 'tog', label: L3('Bäume', '树木', 'Trees'), vis: w('hang') },
    strasse: { t: 'tog', label: L3('Straße am Hangfuß graben', '在坡脚挖出公路', 'Dig a road at the foot'), vis: w('strasse') },
    mauer: { t: 'tog', label: L3('Stützmauer', '挡土墙', 'Retaining wall'), vis: s => s.teil === 'strasse' && s.strasse },
    drain: { t: 'tog', label: L3('Drainage: Rohre leiten Wasser ab', '排水管把水引走', 'Drains lead the water away'), vis: s => s.teil === 'strasse' && s.strasse }
  },
  see: s => (s.hide ? [] : s.teil === 'hang' ? [`h:${s.winkel}:${s.wasser}:${b01(s.wald)}`] : [`r:${b01(s.strasse)}${b01(s.strasse && s.mauer)}${b01(s.strasse && s.drain)}`]),
  ro: s => { const f = F(s); return fill(L3('Sicherheitszahl {f}: ', '安全系数 {f}：', 'Safety number {f}: '), { f: sg(f, 1 + b01(Math.abs(f - 1) < 0.06)) }) + T(f < 1 ? L3('Der Hang rutscht!', '山坡滑下来了！', 'The slope slides!') : L3('Der Hang hält.', '山坡稳住了。', 'The slope holds.')); },
  draw(s, g) {
    const f = F(s), h = s.hide; g.tx(170, 18, T(L3('Was hält, was zieht?', '什么拉住它，什么往下拽？', 'What holds, what pulls?')), 10, 'middle', 'var(--text)', 700);
    const z = [[L3('zieht hinab', '往下拽', 'pulls down'), 1, COL.red], [L3('hält fest', '拉住', 'holds'), h ? 0 : f, COL.green]];
    z.forEach(([n, v, c], i) => { const y = 44 + i * 40; g.tx(16, y + 14, T(n), 10, 'start', 'var(--text)', 600); g.rect(96, y, Math.min(4, v) * 54, 20, 'fill:' + c); if (v > 4) g.tx(318, y + 14, '…', 12, 'start', 'var(--text)', 700); });
    g.line(150, 34, 150, 114, 'stroke:var(--text);stroke-dasharray:4 3'); g.tx(170, 146, h ? '?' : T(f < 1 ? L3('Halten ist zu schwach: Rutschung', '拉力不够：滑坡', 'holding is too weak: landslide') : L3('Halten reicht aus', '拉力足够', 'holding is enough')), 11, 'middle', !h && f < 1 ? COL.red : COL.green, 700);
  },
  build(s, k) {
    const st = s.teil === 'strasse', a = rad(st ? 20 : s.winkel), nass = st || s.wasser === 'n', c = Math.cos(a), XL = -0.55 * c - 0.1, XR = 0.55 * c - 0.1, tn = Math.tan(a), ab = !s.hide && F(s) < 1, cut = st && s.strasse, xc = XR - 0.13, Z = 0.46, D = 0.11;
    const roh = x => (x > XR ? 0.12 : x < XL ? 0.12 + (XR - XL) * tn : 0.12 + (XR - x) * tn);
    const H = (x, z) => { let y = roh(x); if (cut && x > xc && x < XR + 0.12) y = 0.12; if (ab) { const u = (x - XL - 0.08) / (XR - XL - 0.18), q = Math.max(0, 1 - (z / 0.3) ** 4); if (u > 0 && u < 1) y -= Math.min(D * 0.85, u * 0.9, (1 - u) * 0.5) * q; const v = (x - XR - 0.04) / 0.2; if (Math.abs(v) < 1) y += 0.085 * (1 - v * v) * Math.max(0, 1 - (z / 0.34) ** 2) * (1 + 0.25 * Math.sin(x * 70 + z * 45)); } return y; };
    relief(k, { x0: -0.85, x1: 0.85, z0: -Z, z1: Z, nx: 220, nz: 60, H, y0: 0.02, side: nass ? 0x7d6143 : 0xb0915f, color: (x, z, y) => { const d = roh(x) - y; if (ab && (d > 0.02 || d < -0.012) && !(cut && x > xc && y < 0.125)) return 0x8a6a45; if (cut && x > xc && x < XR + 0.12) return 0x55585c; return x > XR + 0.05 ? 0x9cc063 : 0x7fae58; } });
    block(k, x => roh(x) - D, () => 0.025, -0.85, xc, Z, Z + 0.004, k.mat(0x8d9096, { roughness: 0.9 }), 80);
    const bo = L3('Lockerer Boden', '松散的土层', 'loose soil'); k.label(V(XL + 0.12, roh(XL + 0.12) - 0.06, Z + 0.02), T(bo)); k.label(V(XL + 0.1, 0.1, Z + 0.02), T(L3('Fels', '岩石', 'rock')));
    if (s.teil === 'hang' && s.wald) for (let i = 0; i < 26; i++) { const x = XL - 0.05 + (XR - XL) * W(i), z = (W(i + 50) - 0.5) * 0.84; if (ab && Math.abs(z) < 0.3 && x > XL + 0.06) continue; baum(k, x, H(x, z), z, 1.2); }
    if (!cut) { haus(k, XR + 0.16, H(XR + 0.16, -0.2), -0.2, 1.3); haus(k, XR + 0.24, H(XR + 0.24, 0.16), 0.16, 1.3); }
    else { for (let i = 0; i < 6; i++) if (!ab || Math.abs(-0.4 + i * 0.16) > 0.3) k.box(0.008, 0.002, 0.07, 0xffffff, (xc + XR + 0.12) / 2, 0.122, -0.4 + i * 0.16); const hw = roh(xc) - 0.12 + 0.02; if (s.mauer) k.box(0.035, hw, 2 * Z, k.mat(0xc9c6bd, { roughness: 0.9 }), xc + 0.012, 0.12 + hw / 2, 0); if (s.drain) for (let i = 0; i < 5; i++) { const z = -0.36 + i * 0.18, r = k.rod(V(xc - 0.1, 0.15 + 0.02, z), V(xc + 0.06, 0.145, z), 0.011, 0x2f78bd); if (r) r.castShadow = false; k.rod(V(xc + 0.06, 0.145, z), V(xc + 0.075, 0.122, z), 0.006, k.glass(0x4c9be0, 0.8)); } }
    let kl = null; if (ab) { kl = []; for (let i = 0; i < 34; i++) { const z = (W(i + 9) - 0.5) * 0.5, x0 = XL + 0.12 + 0.35 * (XR - XL) * W(i + 77), x1 = XR + 0.02 + 0.2 * (W(i + 31) - 0.3); kl.push([k.ball(0.012 + 0.014 * W(i + 5), 0x7a5c3a, x0, H(x0, z), z), x0, x1, z, 0.8 + 0.8 * W(i + 3)]); } }
    alt = 0; const r = nass ? regen(k, 150, -0.8, 0.8, 0.3, 1.05, Z - 0.03) : null; return { kl, H, r };
  },
  frame(s, dt, o) { uhr += Math.min(dt, 0.1); alt += Math.min(dt, 0.1); if (o.r) o.r.step(uhr); if (o.kl) o.kl.forEach(([b, x0, x1, z, d]) => { const u = Math.min(1, alt / (1.6 * d)), x = x0 + (x1 - x0) * u * u; b.position.set(x, o.H(x, z) + 0.008, z); }); }
};
window.Sims = window.Sims || {};
window.Sims.rutschung3d = makeSim({ modell });
