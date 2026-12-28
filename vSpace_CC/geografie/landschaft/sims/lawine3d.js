/* Avalanche – lesson D-B12, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'decke' (snow cover with or without a weak layer) | 'schutz' (what protects the village?)
   decke:  winkel 20…50 step 5, schwach; result 'h' holds | 'l' slab avalanche (weak layer and 30…45°) | 'k' small slides all the time (50°)
           seen 'd:<winkel>:<0|1>'
   schutz: mittel 'n' nothing | 'wo' forest at the top | 'wu' forest at the bottom | 'z' snow fences | 'd' deflecting dam; hit by n and wu   seen 's:<mittel>'
   Registers window.Sims.lawine3d(init). */
import { THREE, T, L3, V, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { relief, block, wuerfel as W } from '../../shared/relief.js';
import { haus } from '../../shared/orte.js';
const rad = a => a * Math.PI / 180, w = x => s => s.teil === x;
export const folge = (a, sch) => (a >= 50 ? 'k' : sch && a >= 30 ? 'l' : 'h'), trifft = m => m === 'n' || m === 'wu', startet = m => m !== 'wo' && m !== 'z';
const FO = { h: L3('Der Schnee bleibt liegen.', '雪留在原地。', 'The snow stays put.'), l: L3('Ein ganzes Schneebrett bricht ab!', '一整块雪板断裂滑下！', 'A whole slab of snow breaks off!'), k: L3('So steil rutscht der Schnee ständig in kleinen Portionen ab.', '坡这么陡，雪不断一小股一小股地滑下。', 'On such a steep slope the snow keeps sliding off in small portions.') };
const MI = { n: L3('Nichts', '没有措施', 'Nothing'), wo: L3('Wald oben', '上方的森林', 'Forest at the top'), wu: L3('Wald unten', '下方的森林', 'Forest at the bottom'), z: L3('Schneezäune', '防雪栅栏', 'Snow fences'), d: L3('Damm', '导流堤', 'Dam') };
const RS = { n: L3('Die Lawine trifft das Dorf.', '雪崩击中村庄。', 'The avalanche hits the village.'), wo: L3('Zwischen den Bäumen bricht kein Schneebrett los.', '在树木之间，雪板不会断裂。', 'Between the trees no slab breaks loose.'), wu: L3('Die schnelle Lawine knickt die Bäume um und trifft das Dorf.', '高速的雪崩折断树木，击中村庄。', 'The fast avalanche snaps the trees and hits the village.'), z: L3('Die Zäune halten den Schnee oben fest.', '栅栏把雪固定在上方。', 'The fences hold the snow at the top.'), d: L3('Die Lawine kommt, wird aber am Dorf vorbeigelenkt.', '雪崩来了，但被引导绕过村庄。', 'The avalanche comes but is steered past the village.') };
let alt = 0;
const tanne = (k, x, y, z, s = 1, kipp = 0) => { const c = k.add(new THREE.ConeGeometry(0.026 * s, 0.09 * s, 9), k.mat(0x2f6844, { roughness: 0.9 }), x, y + 0.05 * s, z); if (kipp) { c.rotation.z = -kipp; c.position.y = y + 0.02; } return c; };
const berg = (x, z) => { const u = Math.max(0, Math.min(1, (0.3 - x) / 1.1)); return 0.1 + 0.72 * u ** 1.35 - 0.05 * Math.exp(-((z / 0.13) ** 2)) * Math.min(1, u * 5) + 0.012 * Math.sin(x * 9 + z * 14) * u; };
const modell = {
  cam: [V(0.75, 1.0, 1.95), V(0, 0.32, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'decke', winkel: 25, schwach: false, mittel: 'n' },
  ctl: {
    winkel: { t: 'sl', min: 20, max: 50, step: 5, fmt: v => v + '°', label: L3('Hangneigung', '坡度', 'Slope angle'), vis: w('decke') },
    schwach: { t: 'tog', label: L3('schwache Schicht im Schnee', '雪里有脆弱层', 'weak layer in the snow'), vis: w('decke') },
    mittel: { t: 'seg', many: true, label: L3('Schutz', '防护', 'Protection'), opts: ['n', 'wo', 'wu', 'z', 'd'].map(m => [m, MI[m]]), vis: w('schutz') }
  },
  see: s => (s.hide ? [] : s.teil === 'decke' ? [`d:${s.winkel}:${s.schwach ? 1 : 0}`] : ['s:' + s.mittel]),
  ro: s => T(s.teil === 'decke' ? FO[folge(s.winkel, s.schwach)] : RS[s.mittel]),
  draw(s, g) {
    if (s.teil === 'decke') {
      g.tx(170, 16, T(L3('Hangneigung und Lawinengefahr', '坡度与雪崩危险', 'Slope angle and avalanche danger')), 9.5, 'middle', 'var(--text)', 700); const X = 60, Y = 156, R = 128;
      if (!s.hide) g.poly([[X, Y], ...Array.from({ length: 13 }, (_, i) => { const a = rad(30 + i * 1.25); return [X + R * Math.cos(a), Y - R * Math.sin(a)]; })], `fill:${COL.red};opacity:.35`);
      g.line(X, Y, X + 150, Y, 'stroke:var(--text)'); [20, 30, 40, 50].forEach(a => g.tx(X + (R + 14) * Math.cos(rad(a)), Y + 3 - (R + 14) * Math.sin(rad(a)), a + '°', 9, 'middle')); const a = rad(s.winkel); g.line(X, Y, X + R * Math.cos(a), Y - R * Math.sin(a), `stroke:${COL.blue};stroke-width:3`);
      if (!s.hide) { g.tx(214, 60, T(L3('gefährlichste', '最危险的', 'most dangerous')), 9.5, 'start', COL.red, 700); g.tx(214, 74, T(L3('Neigungen', '坡度', 'angles')), 9.5, 'start', COL.red, 700); } return;
    }
    const m = s.mittel; g.tx(170, 16, T(L3('Von oben gesehen', '从上往下看', 'Seen from above')), 9.5, 'middle', 'var(--text)', 700); g.rect(16, 26, 308, 128, 'fill:#e6edf3;stroke:var(--line)'); g.rect(258, 74, 44, 32, 'fill:#c9785a'); g.tx(280, 118, T(L3('Dorf', '村庄', 'village')), 9, 'middle', '#33404a', 700);
    const Zg = (x0, f) => { for (let i = 0; i < 12; i++) f(x0 + (i % 4) * 12, 66 + Math.floor(i / 4) * 22); }; if (m === 'wo') Zg(36, (x, y) => g.dot(x, y, '#2f6844', 5)); if (m === 'wu') Zg(186, (x, y) => g.dot(x, y, '#2f6844', 5)); if (m === 'z') [40, 56, 72].forEach(x => g.line(x, 60, x, 120, 'stroke:#6b4a2c;stroke-width:3')); if (m === 'd') g.line(196, 112, 262, 58, 'stroke:#7a6a4a;stroke-width:6');
    if (s.hide) return; if (startet(m)) g.path(m === 'd' ? [[40, 90], [190, 90], [250, 42], [312, 38]] : [[40, 90], [300, 90]], `stroke:${COL.blue};stroke-width:9;opacity:.6`); g.tx(170, 172, T(RS[m]), 9, 'middle', trifft(m) ? COL.red : COL.green, 700);
  },
  build(s, k) {
    alt = 0; const Z = 0.46, weiss = 0xf3f7fb;
    if (s.teil === 'decke') {
      const a = rad(s.winkel), c = Math.cos(a), XL = -0.43 * c - 0.05, XR = 0.43 * c - 0.05, tn = Math.tan(a), f = s.hide ? 'h' : folge(s.winkel, s.schwach), roh = x => 0.1 + (x > XR ? 0 : x < XL ? (XR - XL) * tn : (XR - x) * tn), d1 = 0.05 / c, dw = 0.016 / c, d2 = 0.075 / c, xa = XL + 0.12, xe = XR - 0.06;
      const alt1 = x => roh(x) + d1, sw = x => alt1(x) + dw, weg = x => f === 'l' && x > xa && x < xe, top = x => (weg(x) ? sw(x) : sw(x) + d2);
      const H = (x, z) => { let y = top(x); if (f === 'l') { const v = (x - XR - 0.05) / 0.2; if (Math.abs(v) < 1) y += 0.09 * (1 - v * v) * (1 + 0.25 * Math.sin(x * 60 + z * 40)); } return y; };
      relief(k, { x0: -0.85, x1: 0.85, z0: -Z, z1: Z, nx: 260, nz: 30, H, y0: 0.02, side: weiss, color: (x, z) => (weg(x) ? 0xd5e2ee : weiss) });
      block(k, roh, () => 0.021, -0.85, 0.85, Z, Z + 0.004, k.mat(0x84725a, { roughness: 0.95 }), 160); block(k, alt1, roh, -0.85, 0.85, Z, Z + 0.004, k.mat(0xa9c0d6), 160); block(k, sw, alt1, -0.85, 0.85, Z, Z + 0.005, k.mat(s.schwach ? 0xd86a4a : 0x9db8d0), 160);
      k.label(V(XL + 0.06, sw(XL + 0.06) + 0.03, Z + 0.03), T(L3('neuer Schnee', '新雪', 'new snow'))); k.label(V(XR + 0.16, 0.12, Z + 0.03), T(L3('alter Schnee', '旧雪', 'old snow'))); if (s.schwach) k.label(V((XL + XR) / 2, alt1((XL + XR) / 2) - 0.02, Z + 0.03), T(L3('schwache Schicht', '脆弱层', 'weak layer')));
      const kl = []; if (f !== 'h') for (let i = 0; i < (f === 'l' ? 46 : 14); i++) { const z = (W(i + 9) - 0.5) * 0.86, x0 = xa + (xe - xa) * W(i + 77) * 0.7, x1 = XR + 0.03 + 0.24 * (W(i + 31) - 0.35), q = f === 'l' ? 0.016 + 0.024 * W(i + 5) : 0.012; const b = f === 'l' ? k.box(q * 2.2, q, q * 1.8, weiss, x0, H(x0, z), z) : k.ball(q, weiss, x0, H(x0, z), z); kl.push([b, x0, x1, z, 0.7 + 0.8 * W(i + 3), W(i) * 6]); }
      return { kl, H, loop: f === 'k' };
    }
    const m = s.mittel, los = !s.hide && startet(m), hit = los && trifft(m), H = (x, z) => { let y = berg(x, z); if (m === 'd') { const zx = 0.16 - (x - 0.08) / 0.34 * 0.36, q = Math.abs(z - zx); if (x > 0.08 && x < 0.42) y = Math.max(y, 0.1 + 0.11 - q * 1.6); } return y; };
    relief(k, { x0: -0.85, x1: 0.85, z0: -Z, z1: Z, nx: 170, nz: 90, H, y0: 0.02, side: 0x84725a, color: (x, z, y) => (m === 'd' && x > 0.06 && x < 0.44 && y > berg(x, z) + 0.01 ? 0x9a8a66 : y > 0.5 ? weiss : 0xe4ecf2) });
    [[0.52, -0.1], [0.62, 0.06], [0.54, 0.16], [0.72, -0.06], [0.74, 0.18]].forEach(([x, z], i) => { const d = haus(k, x, H(x, z), z, 1.35); if (hit && i < 3) d.rotation.z = 0.35; });
    if (m === 'wo') for (let i = 0; i < 60; i++) { const x = -0.8 + 0.42 * W(i), z = (W(i + 90) - 0.5) * 0.72; tanne(k, x, H(x, z), z, 1.15); }
    if (m === 'wu') for (let i = 0; i < 56; i++) { const x = 0.06 + 0.28 * W(i), z = (W(i + 90) - 0.5) * 0.72; tanne(k, x, H(x, z), z, 1.15, hit && Math.abs(z) < 0.17 ? 1.35 : 0); }
    if (m === 'z') [-0.76, -0.66, -0.56, -0.46].forEach(x => { for (let i = 0; i < 12; i++) { const z = -0.3 + i * 0.055; k.rod(V(x, H(x, z) - 0.01, z), V(x + 0.02, H(x, z) + 0.06, z), 0.004, 0x6b4a2c); } [0.02, 0.045].forEach(h => k.rod(V(x + h / 3, H(x, 0.28) + h, -0.3), V(x + h / 3, H(x, 0.28) + h, 0.305), 0.004, 0x6b4a2c)); });
    k.label(V(0.68, 0.24, 0.05), T(L3('Dorf', '村庄', 'village'))); k.label(V(-0.72, H(-0.72, 0) + 0.1, 0), T(L3('Anrissgebiet', '雪崩起始区', 'starting zone')));
    const kl = []; if (los) for (let i = 0; i < 90; i++) { const z = (W(i + 9) - 0.5) * 0.26, x0 = -0.78 + 0.3 * W(i + 77), x1 = m === 'd' ? 0.4 + 0.4 * W(i + 31) : 0.44 + 0.26 * W(i + 31), z1 = m === 'd' ? -0.3 - 0.13 * W(i + 13) : z * 1.3; kl.push([k.ball(0.014 + 0.018 * W(i + 5), weiss, x0, H(x0, z), z), x0, x1, z, 0.8 + 0.5 * W(i + 3), 0, z1]); }
    return { kl, H };
  },
  frame(s, dt, o) { alt += Math.min(dt, 0.1); o.kl.forEach(([b, x0, x1, z, d, r, z1]) => { let u = alt / (1.7 * d); u = o.loop ? (u * 0.6 + r) % 1 : Math.min(1, u); const x = x0 + (x1 - x0) * u * u, t = Math.max(0, Math.min(1, (x - 0.02) / 0.32)), zz = z1 === undefined ? z : z + (z1 - z) * t; b.position.set(x, o.H(x, zz) + 0.012, zz); if (r && !o.loop) b.rotation.set(r * u, r, r * u * 0.7); }); }
};
window.Sims = window.Sims || {};
window.Sims.lawine3d = makeSim({ modell });
