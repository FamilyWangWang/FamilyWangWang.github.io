/* Ball bearing – lesson TM-B03, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'ziehen' (crate of 100 kg: art 'gleiten' | 'rollen' | 'kugeln'; zug toggle) | 'rollen' (board on two round logs, weg 0…100 cm) | 'lager' (ball bearing; kaefig 'mit' | 'ohne')
   seen 'z:<art>' while pulling · 'w:<weg>' · 'k:<kaefig>'      numbers from technik/shared/mechanik.js
   Registers window.Sims.lager3d(init). */
import { T, L3, V, COL, fill, nz, makeSim, THREE } from '../../../mathe/idee/sims/kit3d.js';
import { ZIEHEN, kaefig } from '../../shared/mechanik.js';
import { gruppe, hinein, pfeil } from '../../shared/teile.js';
const AN = { gleiten: L3('direkt auf dem Boden', '直接放在地上', 'straight on the floor'), rollen: L3('auf Rundhölzern', '垫圆木', 'on round logs'), kugeln: L3('auf Rädern mit Kugellagern', '装带滚珠轴承的轮子', 'on wheels with ball bearings') };
const RI = 0.24, RO = 0.4, RB = 0.08, RM = 0.32, uhr = { t: 0 };
const ring = (k, a, b, m) => { const s = new THREE.Shape(); s.absarc(0, 0, b, 0, 2 * Math.PI, false); const p = new THREE.Path(); p.absarc(0, 0, a, 0, 2 * Math.PI, true); s.holes.push(p); const g = new THREE.ExtrudeGeometry(s, { depth: 0.13, bevelEnabled: false, curveSegments: 48 }); g.translate(0, 0, -0.065); return k.add(g, m, 0, 0, 0); };
const winkel = art => [...Array(8)].map((_, i) => (art === 'mit' ? i * Math.PI / 4 : 0.4 + i * 2 * Math.asin(RB / RM) * 1.005));
const modell = {
  cam: [V(0.45, 0.72, 1.95), V(0, 0.32, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'ziehen', art: 'gleiten', zug: false, weg: 0, kaefig: 'mit' },
  ctl: {
    art: { t: 'seg', many: true, label: L3('Die Kiste steht', '箱子', 'The crate stands'), opts: Object.entries(AN), vis: s => s.teil === 'ziehen', on: s => { s.zug = false; } },
    zug: { t: 'tog', label: L3('Ziehen', '拉', 'Pull'), vis: s => s.teil === 'ziehen' },
    weg: { t: 'sl', min: 0, max: 100, step: 5, fmt: v => `${v} cm`, label: L3('Brett verschieben', '推动木板', 'Move the board'), vis: s => s.teil === 'rollen' },
    kaefig: { t: 'seg', label: L3('Käfig', '保持架', 'Cage'), opts: [['mit', L3('mit', '有', 'with')], ['ohne', L3('ohne', '没有', 'without')]], vis: s => s.teil === 'lager' }
  },
  see: s => (s.hide ? [] : s.teil === 'ziehen' ? (s.zug ? ['z:' + s.art] : []) : s.teil === 'rollen' ? ['w:' + s.weg] : ['k:' + s.kaefig]),
  ro(s) {
    if (s.teil === 'ziehen') return s.zug ? fill(L3('Zum Ziehen nötig: {f} N', '拉动需要：{f} N', 'Needed for pulling: {f} N'), { f: ZIEHEN[s.art] }) : T(L3('Die Kiste wiegt 100 kg.', '箱子重 100 kg。', 'The crate weighs 100 kg.'));
    if (s.teil === 'rollen') return fill(L3('Brett: {a} cm · Rundhölzer: {b} cm', '木板：{a} cm · 圆木：{b} cm', 'Board: {a} cm · logs: {b} cm'), { a: s.weg, b: nz(s.weg / 2, 1) });
    return T(s.kaefig === 'mit' ? L3('Der Käfig hält die Kugeln auf Abstand.', '保持架让滚珠彼此隔开。', 'The cage keeps the balls apart.') : L3('Die Kugeln berühren sich und reiben aneinander.', '滚珠互相接触、互相摩擦。', 'The balls touch and rub against each other.'));
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'ziehen') { Object.keys(AN).forEach((a, i) => { const y = 28 + i * 46, an = (a === s.art && s.zug) || s.seen.includes('z:' + a), f = ZIEHEN[a]; g.tx(14, y, T(AN[a]), 10, 'start', 'var(--text)', 700); if (an) { g.rect(14, y + 7, Math.max(1.5, f / 400 * 250), 15, `fill:${[COL.red, COL.gold, COL.green][i]}`); g.tx(20 + f / 400 * 250, y + 19, `${f} N`, 10, 'start', 'var(--text)', 700); } }); return; }
    if (s.teil === 'rollen') { [[L3('Brett', '木板', 'board'), s.weg, COL.gold], [L3('Rundhölzer', '圆木', 'logs'), s.weg / 2, COL.blue]].forEach(([n, v, c], i) => { const y = 46 + i * 54; g.tx(14, y, T(n), 11, 'start', 'var(--text)', 700); g.rect(14, y + 8, Math.max(1, v / 100 * 250), 16, `fill:${c}`); g.tx(20 + v / 100 * 250, y + 21, `${nz(v, 1)} cm`, 10, 'start', 'var(--text)', 700); }); return; }
    const mit = s.kaefig === 'mit', d = mit ? 62 : 44, pf = (x, y, r, a, e, c) => { const P = [...Array(13)].map((_, i) => { const w = a + (e - a) * i / 12; return [x + r * Math.cos(w), y + r * Math.sin(w)]; }); g.path(P, `stroke:${c};stroke-width:2.2`); const [q, z] = [P[12], P[10]], l = Math.hypot(q[0] - z[0], q[1] - z[1]), u = [(q[0] - z[0]) / l, (q[1] - z[1]) / l]; g.poly([[q[0] + u[0] * 6, q[1] + u[1] * 6], [q[0] - u[1] * 4, q[1] + u[0] * 4], [q[0] + u[1] * 4, q[1] - u[0] * 4]], `fill:${c}`); };
    [-1, 1].forEach(i => { g.dot(170 + i * d, 92, '#9aa4ae', 43); pf(170 + i * d, 92, 28, i < 0 ? -1.1 : 2.0, i < 0 ? 1.1 : 4.3, i < 0 ? '#b3342a' : '#1f5fa8'); }); if (mit) g.rect(166, 46, 8, 92, 'fill:#b8862b');
    g.tx(170, 164, T(mit ? L3('Der Käfig hält Abstand.', '保持架隔开它们。', 'The cage keeps them apart.') : L3('Berührungsstelle: links nach unten, rechts nach oben', '接触处：左边向下，右边向上', 'point of contact: left goes down, right goes up')), 10, 'middle', mit ? 'var(--text)' : COL.red, 700);
  },
  build(s, k) {
    uhr.t = 0; const holz = 0xc99a5b;
    if (s.teil === 'lager') {
      const cy = 0.5; k.box(1.3, 0.03, 0.5, 0x5b6670, 0, 0.015, 0); k.box(0.3, 0.07, 0.2, 0x46505a, 0, 0.06, 0); const a = gruppe(k, 0, cy, 0), i = gruppe(k, 0, cy, 0), c = gruppe(k, 0, cy, 0); hinein(a, ring(k, RO, RO + 0.06, 0x7f8b97)); hinein(i, ring(k, 0.1, RI, 0x8f9ba7), k.box(0.03, 0.1, 0.134, 0xd23b2a, 0, 0.17, 0), k.rod(V(0, 0, -0.25), V(0, 0, 0.22), 0.098, 0x555d66));
      const K = s.hide ? [] : winkel(s.kaefig).map(w => { const q = gruppe(k, RM * Math.cos(w), RM * Math.sin(w), 0); hinein(q, k.ball(RB * 0.985, 0xd9dee3, 0, 0, 0), k.ball(0.016, 0x222222, RB * 0.55, 0, RB * 0.76)); hinein(c, q); return q; });
      if (s.kaefig === 'mit' && !s.hide) [-1, 1].forEach(z => { const t = k.add(new THREE.TorusGeometry(RM, 0.012, 8, 60), 0xb8862b, 0, 0, z * 0.05); hinein(c, t); for (let j = 0; j < 8; j++) { const w = (j + 0.5) * Math.PI / 4; if (z > 0) hinein(c, k.rod(V(RM * Math.cos(w), RM * Math.sin(w), -0.05), V(RM * Math.cos(w), RM * Math.sin(w), 0.05), 0.014, 0xb8862b)); } });
      if (s.hide) k.label(V(0, 1.08, 0), '?'); return { i, c, K };
    }
    k.box(2.1, 0.03, 0.6, 0x7d858c, 0, 0.015, 0); const y = 0.03;
    if (s.teil === 'rollen') {
      const r = 0.07, w = s.hide ? 0 : s.weg / 100 * 0.8, x0 = -0.75; [0.1, 0.55].forEach(d => { const g = gruppe(k, x0 + d + w / 2, y + r, 0); hinein(g, k.rod(V(0, 0, -0.2), V(0, 0, 0.2), r, 0xa8743a), k.box(0.012, r * 1.6, 0.004, 0xd23b2a, 0, 0, 0.203)); g.rotation.z = -(w / 2) / r; }); k.box(0.75, 0.04, 0.34, holz, x0 + 0.33 + w, y + 2 * r + 0.02, 0);
      [0, 0.2, 0.4, 0.6, 0.8].forEach((d, i) => { k.box(0.006, 0.004, 0.09, 0xffffff, x0 + 0.1 + d, y + 0.002, 0.25); if (i % 2 === 0) k.label(V(x0 + 0.1 + d, y - 0.02, 0.3), `${i * 25} cm`); }); k.box(0.012, 0.05, 0.02, 0xd23b2a, x0 + 0.1 + w, y + 2 * r + 0.02, 0.17); if (s.hide) k.label(V(0, 0.6, 0), '?'); return null;
    }
    const g = gruppe(k, -0.25, 0, 0), hoch = s.art === 'gleiten' ? 0 : 0.1; hinein(g, k.box(0.5, 0.34, 0.36, holz, 0, y + hoch + 0.17, 0), [-0.16, 0.16].map(x => k.box(0.04, 0.35, 0.37, 0x8a5a2c, x, y + hoch + 0.17, 0))); const ro = [];
    if (s.art === 'rollen') [-0.17, 0, 0.17].forEach(x => { const q = gruppe(k, -0.25 + x, y + 0.05, 0); hinein(q, k.rod(V(0, 0, -0.22), V(0, 0, 0.22), 0.05, 0xa8743a), k.box(0.01, 0.08, 0.004, 0xd23b2a, 0, 0, 0.222)); ro.push([q, x, 0.5]); });
    if (s.art === 'kugeln') [-0.17, 0.17].forEach(x => [-0.13, 0.13].forEach(z => { const q = gruppe(k, -0.25 + x, y + 0.05, z); hinein(q, k.rod(V(0, 0, -0.02), V(0, 0, 0.02), 0.051, 0x2b2b2b), k.box(0.01, 0.08, 0.046, 0xd0a03a, 0, 0, 0)); ro.push([q, x, 1]); }));
    if (s.zug) { const f = ZIEHEN[s.art]; hinein(g, k.rod(V(0.25, y + 0.2, 0), V(0.42, y + 0.2, 0), 0.006, 0x222222), pfeil(k, V(0.42, y + 0.2, 0), V(0.5 + f / 400 * 0.4, y + 0.2, 0), 0.012, 0xc93f2c)); k.label(V(0.35, y + 0.34, 0), `${f} N`); } else k.label(V(-0.25, y + hoch + 0.38, 0), '100 kg'); return { g, ro };
  },
  frame(s, dt, r) {
    if (s.hide) return; const d = Math.min(dt, 0.05); uhr.t += d;
    if (r.i) { const w = -1.5 * d, c = kaefig(w, RI, RO); r.i.rotation.z += w; r.c.rotation.z += c; r.K.forEach(q => { q.rotation.z += -c * RM / RB - c; }); return; }
    if (r.g && s.zug) { const x = Math.min(0.22, uhr.t * 0.12); r.g.position.x = -0.25 + x; r.ro.forEach(([q, o, f]) => { q.position.x = -0.25 + o + x * f; q.rotation.z = -x * f / 0.05; }); }
  }
};
window.Sims = window.Sims || {};
window.Sims.lager3d = makeSim({ modell });
