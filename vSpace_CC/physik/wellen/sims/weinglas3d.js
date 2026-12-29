/* Singing wine glass and blown bottle – lesson S-B05, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'glas' (rub the rim) | 'flasche' (blow across the mouth), f filling in % 0…80, ton (sound on), ziel target pitch in Hz (0 = none)
   seen '<teil>:<f>'. Glass: f = 880 / √(1 + 1.21 (h/H)^4 …) fitted; bottle as a Helmholtz resonator: 180 Hz / √(1 − filling). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { tisch, GLAS } from '../../../shared/labor3.js';
export const frequenz = (teil, f) => (teil === 'glas' ? 880 / Math.sqrt(1 + 1.21 * (f / 100) ** 4) : 180 / Math.sqrt(1 - f / 100));
const F = (s, f = s.f) => Math.round(frequenz(s.teil, f)); let audio = null;
const klang = s => { const an = s.ton && !s.hide; if (!an) { if (audio) audio.g.gain.setTargetAtTime(0, audio.ctx.currentTime, 0.05); return; } if (!audio) { const ctx = new (window.AudioContext || window.webkitAudioContext)(), osc = ctx.createOscillator(), g = ctx.createGain(); g.gain.value = 0; osc.connect(g).connect(ctx.destination); osc.start(); audio = { ctx, osc, g }; } audio.ctx.resume(); audio.osc.frequency.setTargetAtTime(F(s), audio.ctx.currentTime, 0.03); audio.g.gain.setTargetAtTime(0.09, audio.ctx.currentTime, 0.05); };
const HK = 0.42, YK = 0.36, prof = q => 0.05 + 0.13 * Math.sin(Math.min(1, q * 1.25) * Math.PI / 2) - 0.03 * Math.max(0, q - 0.6) / 0.4;
const lathe = (k, m, q1, seg = 48) => { const p = [new THREE.Vector2(1e-4, 0)]; for (let i = 0; i <= 24; i++) { const q = i / 24 * q1; p.push(new THREE.Vector2(prof(q) * (i ? 1 : 0.7), q * HK)); } return k.add(new THREE.LatheGeometry(p, seg), m, 0, YK, 0); };
const modell = {
  cam: [V(0.45, 0.95, 2.0), V(0, 0.5, 0)], schem: s => (s.teil === 'glas' ? L3('Tonhöhe des Glases', '玻璃杯的音高', 'Pitch of the glass') : L3('Tonhöhe der Flasche', '瓶子的音高', 'Pitch of the bottle')),
  init: { teil: 'glas', f: 0, ton: false, ziel: 0 },
  ctl: { teil: { t: 'seg', label: L3('Instrument', '乐器', 'Instrument'), opts: [['glas', L3('Weinglas reiben', '摩擦酒杯', 'rub the wine glass')], ['flasche', L3('Flasche anblasen', '吹瓶口', 'blow the bottle')]] }, f: { t: 'sl', min: 0, max: 80, step: 5, fmt: v => nz(v) + ' %', label: L3('Mit Wasser gefüllt', '装水', 'Filled with water') }, ton: { t: 'tog', label: L3('Ton anhören', '听声音', 'Listen'), vis: s => !s.hide } },
  see: s => { klang(s); return s.hide ? [] : [s.teil + ':' + s.f]; },
  reset: s => { s.ton = false; },
  ro: s => fill(L3('Frequenz: {f} Hz', '频率：{f} Hz', 'Frequency: {f} Hz'), { f: nz(F(s)) }),
  draw(s, g) {
    const gl = s.teil === 'glas', a = g.axes({ x0: 0, x1: 88, y0: gl ? 600 : 100, y1: gl ? 960 : 440, xs: [0, 20, 40, 60, 80], ys: gl ? [600, 700, 800, 900] : [100, 200, 300, 400], xl: T(L3('Füllung in %', '装水 %', 'filling in %')), yl: 'Hz' }); if (s.ziel) { a.seg(0, s.ziel, 88, s.ziel, 'stroke:' + COL.gold + ';stroke-width:1.6;stroke-dasharray:5 3'); a.txt(88, s.ziel, s.ziel + ' Hz', COL.gold, 10, 'end', -2, -5); } if (s.hide) return; const q = s.seen.filter(x => x.startsWith(s.teil + ':')).map(x => Number(x.split(':')[1])); q.forEach(f => a.dot(f, F(s, f), COL.blue, 3)); a.dot(s.f, F(s), COL.red, 4.5);
  },
  build(s, k) {
    tisch(k, 1.5, 0.9); const wasser = () => { const m = k.glass(0x6fb0d2, 0.7); m.side = THREE.FrontSide; return m; };
    if (s.teil === 'glas') { k.cyl(0.17, 0.012, k.glass(GLAS, 0.55), 0, 0.01, 0, 48); k.cyl(0.014, 0.34, k.glass(GLAS, 0.65), 0, 0.185, 0, 16); const q = s.f / 100; if (q) { lathe(k, wasser(), q).renderOrder = 1; k.cyl(prof(q) - 0.002, 0.004, k.glass(0x8fc6e2, 0.8), 0, YK + q * HK, 0, 48).renderOrder = 1; } const gl = lathe(k, k.glass(GLAS, 0.32), 1, 64); gl.renderOrder = 3; const R = prof(1), rand = k.add(new THREE.TorusGeometry(R, 0.004, 8, 64), k.glass(0xffffff, 0.8), 0, YK + HK, 0); rand.rotation.x = Math.PI / 2; const fi = new THREE.Group(); k.dyn.add(fi); const a = k.rod(V(0, 0.012, 0), V(0.09, 0.14, 0.03), 0.021, 0xe3b08c), b = k.ball(0.022, 0xe3b08c, 0, 0.014, 0), c = k.rod(V(0.09, 0.14, 0.03), V(0.24, 0.22, 0.08), 0.026, 0xe3b08c); fi.add(a, b, c); return { gl, rand, fi, R, t: 0 }; }
    const R = 0.12, Hb = 0.42, q = s.f / 100; if (q) k.cyl(R - 0.008, Hb * q, wasser(), 0, 0.015 + Hb * q / 2, 0, 40).renderOrder = 1; const g = k.glass(0x9cc9a4, 0.35), p = [[0, 0], [R, 0], [R, Hb], [0.035, Hb + 0.13], [0.032, Hb + 0.27]].map(([x, y]) => new THREE.Vector2(Math.max(1e-4, x), y)); const fl = k.add(new THREE.LatheGeometry(p, 48), g, 0, 0.01, 0); fl.renderOrder = 3; for (let i = -1; i <= 1; i++) k.arrow(V(-0.42, Hb + 0.31 + i * 0.022, i * 0.02), V(-0.06, Hb + 0.295 + i * 0.012, i * 0.012), 0.005, 0x4a90b8); k.label(V(-0.45, Hb + 0.33, 0), T(L3('Luftstrom', '气流', 'air stream'))); const wl = []; for (let i = 0; i < 7; i++) { const y = 0.02 + Hb * q + (Hb * (1 - q)) * (i + 0.5) / 7, r = k.add(new THREE.TorusGeometry(R * 0.72, 0.004, 6, 40), 0xd98a00, 0, y, 0, false); r.rotation.x = Math.PI / 2; wl.push([r, y, i]); } return { wl, t: 0, sp: Hb * (1 - q) / 7 };
  },
  frame(s, dt, f) { f.t += Math.min(dt, 0.05); if (f.fi) { const a = f.t * 1.6; f.fi.position.set(Math.cos(a) * f.R, YK + HK, Math.sin(a) * f.R); f.fi.rotation.y = -a; if (!s.hide) { const q = 1 + 0.018 * Math.sin(f.t * 26); f.gl.scale.set(q, 1, 2 - q); f.rand.scale.set(q, 2 - q, 1); f.gl.rotation.y = f.rand.rotation.z = 0; } } else if (f.wl) f.wl.forEach(([r, y, i]) => { r.position.y = y + (s.hide ? 0 : f.sp * 0.28 * Math.sin(f.t * 14) * (i + 1) / 7); }); }
};
window.Sims = window.Sims || {};
window.Sims.weinglas3d = makeSim({ modell });
