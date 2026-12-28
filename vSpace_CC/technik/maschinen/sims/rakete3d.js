/* Rocket stages – lesson TM-C07, built on mathe/idee/sims/kit3d.js (ES module).
   keys n 1…3 stages; m 0…6 t payload; button start → flug
   seen 'n:<n>:<m>' after the start      numbers from technik/shared/mechanik.js (100 t at launch in every case)
   Registers window.Sims.rakete3d(init). */
import { T, L3, V, COL, fill, nz, makeSim, THREE } from '../../../mathe/idee/sims/kit3d.js';
import { RAKETE, rakete } from '../../shared/mechanik.js';
import { gruppe, hinein } from '../../shared/teile.js';
const uhr = { t: 0 }, BAU = [[[0.8, 0.085]], [[0.6, 0.085], [0.27, 0.058]], [[0.48, 0.085], [0.25, 0.062], [0.15, 0.044]]], FARBE = [0xe4e6e8, 0xcfd6dc, 0xe4e6e8], TS = 2.2;
const modell = {
  cam: [V(0.7, 0.85, 2.4), V(0, 0.66, 0)], schem: L3('Geschwindigkeit bei leeren Tanks', '燃料烧完时的速度', 'Speed when the tanks are empty'),
  init: { n: 1, m: 4, flug: false },
  ctl: {
    n: { t: 'seg', label: L3('Stufen', '级数', 'Stages'), opts: [[1, '1'], [2, '2'], [3, '3']], on: s => { s.flug = false; if (s.n > 1 && s.m < 1) s.m = 1; } },
    m: { t: 'sl', min: 0, max: 6, step: 1, fmt: v => `${v} t`, label: L3('Nutzlast', '有效载荷', 'Payload'), on: s => { s.flug = false; if (s.n > 1 && s.m < 1) s.m = 1; } },
    flug: { t: 'btn', label: L3('Start', '发射', 'Launch') }
  },
  act: { flug(s) { s.flug = true; uhr.t = 0; } },
  see: s => (s.hide || !s.flug ? [] : [`n:${s.n}:${s.m}`]),
  ro(s) { if (!s.flug) return fill(L3('Startbereit: immer 100 t, davon {m} t Nutzlast', '准备发射：总是 100 t，其中有效载荷 {m} t', 'Ready for launch: always 100 t, of which {m} t of payload'), { m: s.m }); const v = rakete(s.n, s.m).v; return fill(v >= RAKETE.orbit ? L3('{v} km/s: Die Nutzlast erreicht eine Umlaufbahn!', '{v} km/s：有效载荷进入轨道！', '{v} km/s: the payload reaches an orbit!') : L3('{v} km/s: zu langsam, die Nutzlast fällt zurück', '{v} km/s：太慢，有效载荷掉回来', '{v} km/s: too slow, the payload falls back'), { v: nz(v, 1) }); },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    const X = v => 20 + v / 12 * 300, r = rakete(s.n, s.m); g.line(X(9.4), 30, X(9.4), 104, `stroke:${COL.green};stroke-width:2;stroke-dasharray:5 3`); g.tx(X(9.4), 22, T(L3('nötig: 9,4 km/s', '需要：9.4 km/s', 'needed: 9.4 km/s')), 10, 'middle', COL.green, 700); g.line(20, 76, 320, 76, 'stroke:var(--line)');
    if (s.flug) { for (let i = 0; i < s.n; i++) { g.rect(X(r.dv * i) + (i ? 1.5 : 0), 48, X(r.dv) - 20 - (i ? 1.5 : 0), 28, `fill:${[COL.gold, COL.blue, COL.violet][i]}`); g.tx((X(r.dv * i) + X(r.dv * (i + 1))) / 2, 66, `+${nz(r.dv, 1)}`, 10, 'middle', '#ffffff', 700); } g.tx(20, 98, `${nz(r.v, 1)} km/s`, 14, 'start', 'var(--text)', 700); }
    g.tx(20, 126, T(L3('Leere Stufen wiegen:', '空的各级重：', 'Empty stages weigh:')), 10, 'start', 'var(--muted)', 700); r.st.forEach((q, i) => { g.dot(25 + i * 92, 140, [COL.gold, COL.blue, COL.violet][i], 5); g.tx(35 + i * 92, 144, `${nz(q.leer, 1)} t`, 11, 'start', 'var(--text)', 700); }); g.tx(20, 164, fill(L3('Treibstoff zusammen: {t} t', '燃料总共：{t} t', 'Fuel in total: {t} t'), { t: nz(r.st.reduce((a, q) => a + q.treib, 0), 0) }), 10, 'start', 'var(--muted)', 700);
  },
  build(s, k) {
    if (!s.flug) uhr.t = 0; k.box(1.5, 0.02, 0.7, 0x9aa0a4, 0, 0.01, 0); k.box(0.3, 0.05, 0.3, 0x6d757d, 0, 0.045, 0); k.box(0.05, 1.05, 0.05, 0xb0533a, -0.24, 0.54, -0.05); [0.3, 0.6, 0.9].forEach(y => k.box(0.1, 0.012, 0.02, 0xb0533a, -0.17, y, -0.05));
    const B = BAU[s.n - 1], G = gruppe(k, 0, 0.13, 0), S = []; let y = 0; B.forEach(([h, r], i) => { const q = gruppe(k, 0, y, 0), d = k.add(new THREE.CylinderGeometry(r * 0.42, r * 0.8, 0.05, 24), 0x4a525a, 0, -0.01, 0); hinein(q, k.cyl(r, h - 0.03, FARBE[i], 0, h / 2 + 0.015, 0, 36), k.cyl(r * 1.01, 0.02, [0xb8862b, 0x2f6fae, 0x7a4fa3][i], 0, h - 0.02, 0, 36), k.cyl(r * 1.01, 0.02, [0xb8862b, 0x2f6fae, 0x7a4fa3][i], 0, 0.05, 0, 36), d); if (!i) hinein(q, [0, 1, 2, 3].map(j => { const f = k.box(0.07, 0.1, 0.008, 0x6d757d, (r + 0.03) * Math.cos(j * Math.PI / 2 + 0.6), 0.06, (r + 0.03) * Math.sin(j * Math.PI / 2 + 0.6)); f.rotation.y = -(j * Math.PI / 2 + 0.6); return f; })); const fl = k.add(new THREE.ConeGeometry(r * 0.62, 0.26, 20), new THREE.MeshStandardMaterial({ color: 0xffa11e, emissive: 0xff6a00, emissiveIntensity: 1, transparent: true, opacity: 0.85 }), 0, -0.16, 0, false); fl.rotation.x = Math.PI; fl.visible = false; hinein(q, fl); hinein(G, q); S.push({ q, y, h, fl }); y += h; });
    const rn = B[B.length - 1][1], sp = gruppe(k, 0, y, 0), hh = 0.07 + s.m * 0.012; hinein(sp, k.cyl(rn, hh * 0.5, 0xc44832, 0, hh * 0.25, 0, 30), (() => { const c = k.add(new THREE.ConeGeometry(rn, hh, 30), 0xc44832, 0, hh, 0); return c; })()); hinein(G, sp); if (!s.flug) k.label(V(0, 0.13 + y + hh * 1.5 + 0.01, 0), s.hide ? '?' : `${s.m} t`); return { G, S, sp };
  },
  frame(s, dt, r) {
    if (!s.flug || s.hide) { return; } uhr.t += Math.min(dt, 0.05); const t = uhr.t, n = s.n, Tg = TS * n, ok = rakete(s.n, s.m).v >= RAKETE.orbit; r.G.position.y = 0.13 + 0.16 * Math.min(1, t / 1.6) ** 2;
    r.S.forEach((o, i) => { const an = t >= i * TS && t < (i + 1) * TS; o.fl.visible = an; if (an) o.fl.scale.y = 0.9 + 0.2 * Math.sin(t * 40); const d = t - (i + 1) * TS; if (d > 0) { o.q.position.set(0.16 * d * (i % 2 ? -1 : 1), o.y - 0.12 * d - 0.45 * d * d, 0.1 * d); o.q.rotation.z = -0.5 * d * (i % 2 ? -1 : 1); o.q.visible = o.q.position.y > -0.9 - o.y; } });
    const e = t - Tg; if (e > 0) { const u = Math.min(1, e / 2); r.sp.position.x = ok ? 0.35 * u : 0.12 * u; r.sp.position.y = r.S[n - 1].y + r.S[n - 1].h + (ok ? 0.05 * u : 0.05 * u - 0.55 * u * u); r.sp.rotation.z = ok ? -1.2 * u : -2.6 * u; }
  }
};
window.Sims = window.Sims || {};
window.Sims.rakete3d = makeSim({ modell });
