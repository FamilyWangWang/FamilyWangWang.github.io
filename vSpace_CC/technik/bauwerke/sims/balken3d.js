/* Beam – lesson TB-B02, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'brett' (board 18 × 3 cm: lage 'flach' | 'hoch'; laenge 1…4 m; last 0…80 kg) | 'profil' (steel, 4 m, 1000 kg, same amount of steel: form 'voll' | 'rohr' | 'I' | 'H')
   seen 'b:<lage>:<laenge>' from 60 kg · 'p:<form>'      numbers from technik/shared/mechanik.js; the bending is drawn 5 times too large, the section 2 times
   Registers window.Sims.balken3d(init). */
import { T, L3, V, COL, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { durchbiegung, brett, PROFIL, HOLZ, STAHL } from '../../shared/mechanik.js';
import { balken } from '../../shared/teile.js';
const M = 0.4, UE = 5, w0 = s => (s.teil === 'brett' ? durchbiegung(s.last * 10, s.laenge, HOLZ, brett(s.lage).I) : durchbiegung(10000, 4, STAHL, PROFIL[s.form]));
const biege = (x, L) => { const u = Math.min(1, Math.max(0, 0.5 - Math.abs(x) / L)); return 3 * u - 4 * u ** 3; };   // 0 at the supports, 1 in the middle
const FORM = { voll: L3('Vierkantstab', '实心方钢', 'solid square bar'), rohr: L3('Rohr', '圆管', 'tube'), I: L3('Doppel-T-Träger', '工字钢', 'I-beam'), H: L3('Doppel-T, liegend', '工字钢横放', 'I-beam on its side') };
const I0 = [[-5, -10], [5, -10], [5, -9.1], [0.33, -9.1], [0.33, 9.1], [5, 9.1], [5, 10], [-5, 10], [-5, 9.1], [-0.33, 9.1], [-0.33, -9.1], [-5, -9.1]], kreis = r => [...Array(40)].map((_, i) => [r * Math.cos(i * Math.PI / 20), r * Math.sin(i * Math.PI / 20)]);
const QS = { voll: { ring: [[-2.74, -2.74], [2.74, -2.74], [2.74, 2.74], [-2.74, 2.74]], h: 2.74 }, rohr: { ring: kreis(6), loch: kreis(5.14).reverse(), h: 6 }, I: { ring: I0, h: 10 }, H: { ring: I0.map(([u, v]) => [-v, u]), h: 5 } };   // cm
const quer = s => { if (s.teil === 'profil') return QS[s.form]; const b = brett(s.lage), u = b.b * 50, v = b.h * 50; return { ring: [[-u, -v], [u, -v], [u, v], [-u, v]], h: v }; };
const staerke = s => { const q = quer(s), Mo = s.teil === 'brett' ? s.last * 10 * s.laenge / 4 : 10000, I = s.teil === 'brett' ? brett(s.lage).I : PROFIL[s.form]; return Math.min(1, Math.sqrt(Mo * q.h / 100 / I / (s.teil === 'brett' ? 25e6 : 370e6))); };
const modell = {
  cam: [V(0.75, 0.82, 1.95), V(0, 0.32, 0)], schem: L3('Querschnitt (blau: gedrückt, rot: gezogen) · Durchbiegung 5-fach übertrieben gezeichnet', '横截面（蓝：受压，红：受拉）· 弯曲画大了 5 倍', 'Cross-section (blue: pushed, red: pulled) · bending drawn 5 times too large'),
  init: { teil: 'brett', lage: 'flach', laenge: 2, last: 0, form: 'voll' },
  ctl: {
    lage: { t: 'seg', label: L3('Das Brett liegt', '木板', 'The board lies'), opts: [['flach', L3('flach', '平放', 'flat')], ['hoch', L3('hochkant', '立放', 'on edge')]], vis: s => s.teil === 'brett' },
    laenge: { t: 'sl', min: 1, max: 4, step: 1, fmt: v => `${v} m`, label: L3('Abstand der Ufer', '两岸距离', 'Distance between the banks'), vis: s => s.teil === 'brett' },
    last: { t: 'sl', min: 0, max: 80, step: 10, fmt: v => `${v} kg`, label: L3('Last in der Mitte', '中间的重物', 'Load in the middle'), vis: s => s.teil === 'brett' },
    form: { t: 'seg', many: true, label: L3('Form', '形状', 'Shape'), opts: Object.entries(FORM), vis: s => s.teil === 'profil' }
  },
  see: s => (s.hide ? [] : s.teil === 'profil' ? ['p:' + s.form] : s.last >= 60 ? [`b:${s.lage}:${s.laenge}`] : []),
  ro: s => fill(L3('Durchbiegung in der Mitte: {w} mm', '中间下弯：{w} mm', 'Bending in the middle: {w} mm'), { w: nz(w0(s) * 1000, 1) }),
  draw(s, g) {
    const q = quer(s), m = s.teil === 'brett' ? 5.2 : 6, cx = 92, cy = 92, t = s.hide ? 0 : staerke(s), n = 16;
    for (let i = 0; i < n; i++) { const a = -q.h + 2 * q.h * i / n, b = a + 2 * q.h / n, mi = (a + b) / 2, f = Math.abs(mi) / q.h * t, c = `color-mix(in srgb, ${mi > 0 ? '#2f6fbe' : '#d2452f'} ${Math.round(f * 100)}%, #a9a79c)`;
      const br = v => (s.teil === 'brett' || s.form === 'voll' ? [[-q.ring[1][0], q.ring[1][0]]] : s.form === 'I' ? (Math.abs(v) > 9.1 ? [[-5, 5]] : [[-0.6, 0.6]]) : s.form === 'H' ? (Math.abs(v) < 0.5 ? [[-10, 10]] : [[-10, -9.1], [9.1, 10]]) : (() => { const A = Math.sqrt(Math.max(0, 36 - v * v)), B = Math.sqrt(Math.max(0, 5.14 ** 2 - v * v)); return B ? [[-A, -B], [B, A]] : [[-A, A]]; })());
      br(mi).forEach(([l, r]) => g.rect(cx + l * m, cy - b * m, (r - l) * m, (b - a) * m + 0.6, `fill:${c}`)); }
    if (s.hide) { g.tx(250, 98, '?', 28, 'middle', COL.red, 700); return; }
    g.tx(190, 60, T(L3('Durchbiegung', '下弯', 'bending')), 10, 'start', 'var(--muted)', 700); g.tx(190, 86, `${nz(w0(s) * 1000, 1)} mm`, 19, 'start', 'var(--text)', 700);
    if (s.teil === 'profil') { g.tx(190, 112, T(FORM[s.form]), 10, 'start', 'var(--text)', 700); g.tx(190, 128, T(L3('immer 30 cm² Stahl', '钢的截面积都是 30 cm²', 'always 30 cm² of steel')), 9, 'start', 'var(--muted)'); }
  },
  build(s, k) {
    const Lm = s.teil === 'brett' ? s.laenge : 4, L = Lm * M, y = 0.46, q = quer(s), sc = 0.01 * M * 2, h = q.h * sc, W = s.hide ? 0 : w0(s) * M * UE, t = s.hide ? 0 : staerke(s), O = 0.06, y0 = y + h;
    k.box(2.4, 0.02, 0.8, s.teil === 'brett' ? 0x4f93b8 : 0x5b6670, 0, 0.01, 0); [-1, 1].forEach(i => { const b = 1.2 - L / 2 + 0.03; if (s.teil === 'brett') { k.box(b, y - 0.02, 0.8, 0x8d9a6a, i * (L / 2 - 0.03 + b / 2), (y - 0.02) / 2, 0); } else k.box(0.12, y - 0.02, 0.5, 0xa8a196, i * L / 2, (y - 0.02) / 2, 0); k.rod(V(i * L / 2, y - 0.01, -0.14), V(i * L / 2, y - 0.01, 0.14), 0.01, 0x444444); });
    const z = P => P && P.map(([u, v]) => [u * sc, v * sc]), kant = x => (Math.abs(x) > L / 2 ? -(Math.abs(x) - L / 2) * 3 / L * W * 1 : biege(x, L) * W);
    balken(k, { ring: z(q.ring), loch: z(q.loch), L: L + 2 * O, y0, w: kant, spann: (x, v) => -v / h * t * Math.max(0, 1 - 2 * Math.abs(x) / L), farbe: s.teil === 'brett' ? 0xd2a868 : 0x9ba4ad });
    const oben = y0 + h - W, kg = s.teil === 'brett' ? s.last : 1000; if (kg) { const r = s.teil === 'brett' ? 0.035 + kg * 0.0006 : 0.11, H = s.teil === 'brett' ? 0.05 + kg * 0.0012 : 0.2; k.cyl(r, H, 0x2b2f33, 0, oben + H / 2, 0); k.label(V(0, oben + H + 0.03, 0), `${kg} kg`); }
    if (s.hide) k.label(V(0.35, 0.85, 0), '?'); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.balken3d = makeSim({ modell });
