/* Gothic vault, wall and flying buttress – lesson HA-B07, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'bogen' (form 'flach' | 'rund' | 'spitz') | 'wand' (d wall thickness 1…3 m, fen 'nein' | 'ja') | 'strebe' (form 'rund' | 'spitz', g pinnacle 0…40 t)
   seen 'b:<form>' · 'w:<fen>:<d>' · 's:<form>:<g>'
   numbers from geschichte/shared/zahlen.js. Registers window.Sims.strebe3d(init). */
import { T, L3, V, THREE, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import * as Z from '../../shared/zahlen.js';
import { mensch, gruppe } from '../../shared/figuren.js';
const w = x => s => s.teil === x, M = 0.036, STEIN = 0xcfc3a6, DUNKEL = 0xb3a68a;
const FORM = { flach: L3('flach', '扁平', 'flat'), rund: L3('halbrund', '半圆', 'half-round'), spitz: L3('spitz', '尖', 'pointed') };
/** height of the lower edge of the arch above the springing, x and result in metres */
const hoch = (form, x) => (form === 'flach' ? 3 * (1 - (x / 6) ** 2) : form === 'rund' ? Math.sqrt(Math.max(0, 36 - x * x)) : Math.sqrt(Math.max(0, 9.75 ** 2 - (Math.abs(x) + 3.75) ** 2)));
function gewoelbe(k, form, y0, z0, z1) { const sh = new THREE.Shape(), n = 40, P = i => -6 + 12 * i / n; for (let i = 0; i <= n; i++) sh[i ? 'lineTo' : 'moveTo'](P(i) * M, hoch(form, P(i)) * M); for (let i = n; i >= 0; i--) sh.lineTo(P(i) * 1.12 * M, (hoch(form, P(i)) * 1.06 + 0.7) * M); sh.closePath(); return k.add(new THREE.ExtrudeGeometry(sh, { depth: z1 - z0, bevelEnabled: false }), STEIN, 0, y0, z0); }
/** one bay of wall, inner face at x = 0, outwards to +x */
function wand(k, d, h, fen, L) { const o = []; if (!fen) o.push(k.box(d, h, L, STEIN, d / 2, h / 2, 0)); else { o.push(k.box(d, h * 0.2, L, STEIN, d / 2, h * 0.1, 0), k.box(d, h * 0.12, L, STEIN, d / 2, h * 0.94, 0)); [-1, 1].forEach(q => o.push(k.box(d, h * 0.68, L * 0.25, STEIN, d / 2, h * 0.54, q * L * 0.375))); const gl = k.box(d * 0.12, h * 0.68, L * 0.5, 0x6f8fd0, d / 2, h * 0.54, 0); o.push(gl); } return o; }
const S = s => (s.teil === 'bogen' ? Z.schub(s.form) : 0);
const modell = {
  cam: [V(0.55, 1.0, 2.35), V(0.1, 0.5, 0)], schem: s => (s.teil === 'bogen' ? L3('Seitlicher Schub', '侧向推力', 'Sideways push') : L3('Wo trifft die Kraftlinie den Boden?', '力线落在地面的哪里？', 'Where does the line of force meet the ground?')),
  init: { teil: 'bogen', form: 'flach', d: 1, fen: 'nein', g: 0 },
  ctl: { form: { t: 'seg', label: L3('Form des Gewölbes', '拱顶的形状', 'Shape of the vault'), opts: ['flach', 'rund', 'spitz'].map(v => [v, FORM[v]]), vis: w('bogen') }, d: { t: 'sl', min: 1, max: 3, step: 0.5, fmt: v => nz(v, 1) + ' m', label: L3('Dicke der Wand', '墙的厚度', 'Thickness of the wall'), vis: w('wand') }, fen: { t: 'seg', label: L3('Große Fenster', '大窗户', 'Large windows'), opts: [['nein', L3('nein', '没有', 'no')], ['ja', L3('ja', '有', 'yes')]], vis: w('wand') }, g: { t: 'sl', min: 0, max: 40, step: 10, fmt: v => nz(v) + ' t', label: L3('Steintürmchen auf dem Pfeiler', '扶壁墩上的小尖塔', 'Stone pinnacle on the pier'), vis: w('strebe') } },
  see: s => (s.hide ? [] : s.teil === 'bogen' ? ['b:' + s.form] : s.teil === 'wand' ? [`w:${s.fen}:${s.d}`] : [`s:${s.form}:${s.g}`]),
  ro(s) {
    if (s.teil === 'bogen') return fill(L3('Das Gewölbe wiegt 100 t und drückt auf jeder Seite mit {h} t nach außen.', '拱顶重 100 t，向每一侧外推的力相当于 {h} t。', 'The vault weighs 100 t and pushes outwards with {h} t on each side.'), { h: nz(S(s), 1) });
    const x = s.teil === 'wand' ? Z.linieWand(s.d, s.fen === 'ja') : Z.linieStrebe(s.form, s.g), r = s.teil === 'wand' ? s.d / 2 : 1.5, ok = x < r;
    return fill(ok ? L3('Die Kraftlinie liegt am Boden {x} m neben der Mitte. Der Rand ist {r} m entfernt: Es hält.', '力线在地面处偏离中心 {x} m，边缘距中心 {r} m：站得住。', 'At the ground the line of force lies {x} m from the middle. The edge is {r} m away: it stands.') : L3('Die Kraftlinie liegt am Boden {x} m neben der Mitte. Der Rand ist nur {r} m entfernt: Es kippt.', '力线在地面处偏离中心 {x} m，边缘距中心只有 {r} m：会倒。', 'At the ground the line of force lies {x} m from the middle. The edge is only {r} m away: it tips over.'), { x: nz(x, 2), r: nz(r, 2) });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'bogen') { ['flach', 'rund', 'spitz'].forEach((f, i) => { const y = 34 + i * 48, an = f === s.form; g.tx(20, y, T(FORM[f]), 11, 'start', an ? 'var(--text)' : 'var(--muted)', 700); if (an || s.seen.includes('b:' + f)) { g.rect(20, y + 7, Z.schub(f) * 4.6, 15, 'fill:' + (an ? COL.red : COL.grey)); g.tx(26 + Z.schub(f) * 4.6, y + 19, nz(Z.schub(f), 1) + ' t', 11, 'start', 'var(--text)', 700); } }); return; }
    const d = s.teil === 'wand' ? s.d : 3, x = s.teil === 'wand' ? Z.linieWand(s.d, s.fen === 'ja') : Z.linieStrebe(s.form, s.g), m = 52, ok = x < d / 2; g.rect(150 - d / 2 * m, 78, d * m, 44, 'fill:#b9ae94'); g.line(150, 66, 150, 134, 'stroke:var(--text);stroke-width:1;stroke-dasharray:3 3'); g.tx(150, 58, T(L3('Mitte', '中心', 'middle')), 9, 'middle'); g.dot(150 + x * m, 100, ok ? COL.green : COL.red, 6); g.tx(150 - d / 2 * m, 140, T(L3('innen', '内侧', 'inside')), 9, 'start'); g.tx(320, 140, T(L3('außen →', '外侧 →', 'outside →')), 9, 'end'); g.tx(170, 166, ok ? T(L3('Kraftlinie im Stein', '力线在石头内', 'line of force inside the stone')) : T(L3('Kraftlinie außerhalb', '力线在石头外', 'line of force outside')), 11, 'middle', ok ? COL.green : COL.red, 700);
  },
  build(s, k) {
    const L = 0.36, form = s.teil === 'wand' ? 'spitz' : s.form, h = Z.DOM.h * M, H = Z.schub(form), d = s.teil === 'wand' ? s.d : 1, dm = d * M, fen = s.teil === 'strebe' || (s.teil === 'wand' && s.fen === 'ja');
    k.box(2.6, 0.02, 1.2, 0xb7ab8a, 0, -0.01, 0); mensch(k, -0.07, 0, 0.1, 0.065); mensch(k, 0.03, 0, 0.14, 0.065, 0x8a4a3a); k.box(12 * M, 0.006, L, 0xd9cfb4, 0, 0.003, 0); gewoelbe(k, form, h, -L / 2, L / 2);
    const ok = s.hide || (s.teil === 'bogen' ? true : s.teil === 'wand' ? Z.wandHaelt(d, fen) : Z.strebeHaelt(form, s.g));
    [-1, 1].forEach(q => {
      if (s.teil === 'bogen') { [-1, 1].forEach(z => k.cyl(0.03, h, STEIN, q * (6 * M + 0.02), h / 2, z * L * 0.4, 16)); k.box(0.07, 0.025, L + 0.04, DUNKEL, q * (6 * M + 0.02), h - 0.01, 0); }
      else { const G = gruppe(k, wand(k, dm, h, fen, L)); G.position.x = q * 6 * M; if (q < 0) G.rotation.y = Math.PI; if (!ok && s.teil === 'wand') { G.rotation.z = q < 0 ? 0.13 : -0.13; } }
      if (s.teil === 'strebe') {
        const px = q * (6 + 1 + 5 + 1.5) * M, G = gruppe(k, k.box(3 * M, h * 1.02, 0.09, DUNKEL, 0, h * 0.51, 0), s.g ? k.box(2 * M, s.g * 0.0035, 0.075, STEIN, 0, h * 1.02 + s.g * 0.00175, 0) : null, s.g ? Object.assign(k.add(new THREE.ConeGeometry(0.05, 0.05 + s.g * 0.003, 4), STEIN, 0, h * 1.02 + s.g * 0.0035 + (0.05 + s.g * 0.003) / 2, 0)) : null); G.position.x = px; if (!ok) G.rotation.z = -q * 0.1;
        const a = V(q * 7 * M, h * 1.0, 0), e = V(q * 12 * M, h * 0.86, 0), pts = [0, 0.25, 0.5, 0.75, 1].map(t => V(a.x + (e.x - a.x) * t, a.y + (e.y - a.y) * (t * t), 0)); k.tube(pts, 0.021, DUNKEL);
      }
      if (s.hide) return;
      if (s.teil === 'bogen') { const a = V(q * (6 * M + 0.06), h + 0.02, 0.2), b = a.clone().add(V(q * H * 0.0085, 0, 0)); k.arrow(a, b, 0.01, 0xc44832); }
    });
    if (s.hide) return;
    if (s.teil === 'bogen') { k.label(V(6 * M + 0.12 + H * 0.0085, h + 0.06, 0.2), nz(H, 1) + ' t'); return; }
    const pts = [], z = s.teil === 'wand' ? L / 2 + 0.012 : 0.06, x0 = (s.teil === 'wand' ? 6 + d / 2 : 13.5) * M; for (let i = 0; i <= 20; i++) { const t = i / 20, y = Z.DOM.h * t, x = s.teil === 'wand' ? H * y / (Z.wandGewicht(d, fen) * t + 50) : H * y / (Z.DOM.pfeiler * t + s.g || 1); pts.push(V(x0 + x * M, h - y * M + 0.004, z)); } k.tube(pts, 0.007, ok ? 0x2e8a6e : 0xc44832);
    k.label(V(x0 + 0.12, 0.14, z), T(L3('Kraftlinie', '力线', 'line of force')));
  }
};
window.Sims = window.Sims || {};
window.Sims.strebe3d = makeSim({ modell });
