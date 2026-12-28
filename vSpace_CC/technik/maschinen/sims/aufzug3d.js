/* Lift – lesson TM-B06, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'gewicht' (gegen 'ohne' | 'mit' counterweight; n 0 | 5 | 10 persons; the cabin goes up) | 'fang' (schutz 'ohne' | 'mit' safety gear; button cuts all ropes → ab)
   seen 'm:<gegen>:<n>' · 'r:<schutz>' after the cut      numbers from technik/shared/mechanik.js
   Registers window.Sims.aufzug3d(init). */
import { T, L3, V, COL, fill, nz, makeSim, THREE } from '../../../mathe/idee/sims/kit3d.js';
import { AUFZUG, motorkraft, fall } from '../../shared/mechanik.js';
import { gruppe, hinein, pfeil } from '../../shared/teile.js';
const uhr = { t: 0 }, YT = 1.28, XK = -0.16, XG = 0.2, num = v => nz(v, 0);
const modell = {
  cam: [V(0.75, 0.85, 2.5), V(0, 0.66, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'gewicht', gegen: 'ohne', n: 0, schutz: 'ohne', ab: false },
  ctl: {
    gegen: { t: 'seg', label: L3('Gegengewicht', '对重', 'Counterweight'), opts: [['ohne', L3('ohne', '没有', 'without')], ['mit', L3('mit (1400 kg)', '有（1400 kg）', 'with (1400 kg)')]], vis: s => s.teil === 'gewicht' },
    n: { t: 'sl', min: 0, max: 10, step: 5, fmt: v => String(v), label: L3('Personen', '人数', 'Persons'), vis: s => s.teil === 'gewicht' },
    schutz: { t: 'seg', label: L3('Fangvorrichtung', '安全钳', 'Safety gear'), opts: [['ohne', L3('ausgebaut', '拆掉', 'removed')], ['mit', L3('eingebaut', '装上', 'fitted')]], vis: s => s.teil === 'fang', on: s => { s.ab = false; } },
    ab: { t: 'btn', label: L3('Alle Seile durchschneiden', '剪断所有钢缆', 'Cut all the ropes'), vis: s => s.teil === 'fang' }
  },
  act: { ab(s) { s.ab = true; uhr.t = 0; } },
  see: s => (s.hide ? [] : s.teil === 'gewicht' ? [`m:${s.gegen}:${s.n}`] : s.ab ? ['r:' + s.schutz] : []),
  ro(s) {
    if (s.teil === 'gewicht') { const f = motorkraft(s.n, s.gegen === 'mit'); return fill(f > 0 ? L3('Aufwärts: Der Motor zieht mit {f} N.', '上行：电机用 {f} N 的力拉。', 'Upwards: the motor pulls with {f} N.') : f < 0 ? L3('Aufwärts: Der Motor muss mit {f} N bremsen.', '上行：电机要用 {f} N 的力刹车。', 'Upwards: the motor has to brake with {f} N.') : L3('Beide Seiten sind gleich schwer: Der Motor überwindet nur Reibung.', '两边一样重：电机只需克服摩擦。', 'Both sides are equally heavy: the motor only overcomes friction.'), { f: num(Math.abs(f)) }); }
    if (!s.ab) return T(L3('Leere Testkabine, 20 m über dem Boden, fährt mit 1 m/s abwärts', '空的测试轿厢，离底 20 m，以 1 m/s 下行', 'Empty test cabin, 20 m above the ground, going down at 1 m/s'));
    const f = fall(s.schutz === 'mit'); return s.schutz === 'mit' ? fill(L3('Nach {a} cm steht die Kabine.', '下落 {a} cm 后轿厢停住。', 'After {a} cm the cabin stands still.'), { a: num(f.weg * 100) }) : fill(L3('Aufprall mit {v} km/h', '以 {v} km/h 撞击', 'Impact at {v} km/h'), { v: num(f.v * 3.6) });
  },
  draw(s, g) {
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; }
    if (s.teil === 'gewicht') {
      const a = AUFZUG.kabine, p = AUFZUG.person * s.n, G = s.gegen === 'mit' ? AUFZUG.gegen : 0, w = v => v / 1800 * 200, f = motorkraft(s.n, G > 0);
      g.tx(20, 26, T(L3('Kabine mit Personen', '轿厢和人', 'cabin with persons')), 10, 'start', 'var(--text)', 700); g.rect(20, 32, w(a), 18, 'fill:#8793a0'); g.rect(20 + w(a), 32, w(p), 18, `fill:${COL.gold}`); g.tx(28 + w(a + p), 45, `${num(a + p)} kg`, 10, 'start', 'var(--text)', 700);
      g.tx(20, 74, T(L3('Gegengewicht', '对重', 'counterweight')), 10, 'start', 'var(--text)', 700); if (G) g.rect(20, 80, w(G), 18, 'fill:#565e66'); g.tx(28 + w(G), 93, `${num(G)} kg`, 10, 'start', 'var(--text)', 700);
      g.tx(20, 122, T(L3('Kraft des Motors', '电机的力', 'force of the motor')), 10, 'start', 'var(--text)', 700); g.rect(20, 128, Math.abs(f) / 18000 * 200, 18, `fill:${f < 0 ? COL.green : COL.red}`); g.tx(28 + Math.abs(f) / 18000 * 200, 141, `${num(Math.abs(f))} N${f < 0 ? ' ' + T(L3('(bremst)', '（刹车）', '(brakes)')) : ''}`, 10, 'start', 'var(--text)', 700); return;
    }
    [['ohne', L3('ohne Fangvorrichtung', '没有安全钳', 'without safety gear')], ['mit', L3('mit Fangvorrichtung', '有安全钳', 'with safety gear')]].forEach(([q, n], i) => { const y = 36 + i * 62, f = fall(q === 'mit'); g.tx(20, y, T(n), 10, 'start', 'var(--text)', 700); if (!s.seen.includes('r:' + q)) return; g.rect(20, y + 8, Math.max(3, f.weg / 20 * 210), 18, `fill:${i ? COL.green : COL.red}`); g.tx(30 + Math.max(3, f.weg / 20 * 210), y + 21, i ? `${num(f.weg * 100)} cm` : '20 m', 11, 'start', 'var(--text)', 700); });
    g.tx(20, 158, T(L3('Balken: Weg bis zum Stillstand', '条形：停下之前的路程', 'bars: way until it stands still')), 9, 'start', 'var(--muted)');
  },
  build(s, k) {
    const fang = s.teil === 'fang', los = fang && s.ab && !s.hide, mitG = fang || s.gegen === 'mit', st = 0x7f8b97; if (!los) uhr.t = 0;
    k.box(1.1, 0.02, 0.6, 0x8b9198, 0, 0.01, 0); [-0.36, 0.04].forEach(x => k.box(0.02, 1.2, 0.03, st, x, 0.62, 0)); [[-0.42, -0.2], [0.42, -0.2], [-0.42, 0.2], [0.42, 0.2]].forEach(([x, z]) => k.box(0.025, 1.22, 0.025, 0x565e66, x, 0.62, z)); k.box(0.88, 0.03, 0.44, 0x6d757d, 0, 1.215, 0);
    const rad = gruppe(k, 0.02, YT + 0.07, 0), R = (XG - XK) / 2, sh = k.add(new THREE.TorusGeometry(R - 0.012, 0.014, 10, 48), 0x3f464d, 0, 0, 0); hinein(rad, sh, [0, 1, 2].map(i => { const b = k.box(2 * R - 0.03, 0.02, 0.02, 0x3f464d, 0, 0, 0); b.rotation.z = i * Math.PI / 3; return b; })); k.box(0.12, 0.14, 0.12, 0x2f6f8f, 0.02, YT + 0.05, -0.12);
    const kab = gruppe(k, XK, fang ? 0.95 : 0.35, 0), geg = gruppe(k, XG, fang ? 0.4 : 0.95, 0), bw = 0.34, bh = 0.34, bd = 0.3;
    hinein(kab, k.box(bw, 0.02, bd, st, 0, -bh / 2, 0), k.box(bw, 0.02, bd, st, 0, bh / 2, 0), [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([x, z]) => k.box(0.014, bh, 0.014, st, x * bw / 2.05, 0, z * bd / 2.1)), k.box(bw, bh, 0.006, k.glass(0x9fc6dd, 0.3), 0, 0, -bd / 2));
    if (!fang) for (let i = 0; i < s.n; i++) { const x = -0.12 + (i % 5) * 0.06, z = i < 5 ? 0.07 : -0.06, c = [0x3f78a8, 0xb8862b, 0x2e8a6e, 0x9a4a3a, 0x6a5a9a][(i * 3 + (i > 4 ? 1 : 0)) % 5]; hinein(kab, k.cyl(0.021, 0.15, c, x, -bh / 2 + 0.085, z), k.ball(0.022, 0xe2b990, x, -bh / 2 + 0.185, z)); }
    const sK = k.rod(V(XK, 0, 0), V(XK, 1, 0), 0.006, 0x222222), sG = mitG ? k.rod(V(XG, 0, 0), V(XG, 1, 0), 0.006, 0x222222) : null; if (mitG) hinein(geg, k.box(0.1, 0.3, 0.2, 0x4d555d, 0, 0, 0), [-0.09, -0.03, 0.03, 0.09].map(y => k.box(0.104, 0.004, 0.204, 0x2f353a, 0, y, 0)));
    const ke = fang && s.schutz === 'mit' ? [-1, 1].map(i => { const o = k.box(0.03, 0.07, 0.05, 0xd23b2a, i * (bw / 2 + (i < 0 ? 0.0 : 0.0)), -bh / 2 - 0.04, 0.0); hinein(kab, o); return o; }) : [];
    if (fang && s.schutz === 'mit') { k.rod(V(-0.4, 0.06, 0.12), V(-0.4, YT - 0.04, 0.12), 0.003, 0xd08a1a); const q = k.cyl(0.04, 0.02, 0xd08a1a, -0.4, YT, 0.12); q.rotation.x = Math.PI / 2; }
    if (!fang && !s.hide) { const f = motorkraft(s.n, mitG); if (f) hinein(kab, pfeil(k, V(-bw / 2 - 0.12, f > 0 ? -0.08 : 0.08, 0.1), V(-bw / 2 - 0.12, (f > 0 ? -0.08 : 0.08) + Math.sign(f) * (0.09 + Math.abs(f) / 18000 * 0.25), 0.1), 0.012, f > 0 ? 0xc93f2c : 0x2e8a6e)); k.label(V(0.02, YT + 0.27, 0), f ? `${num(Math.abs(f))} N` : '0 N'); }
    if (s.hide) k.label(V(0.02, YT + 0.27, 0), '?'); const setz = (y, yg) => { kab.position.y = y; geg.position.y = yg; const a = y + bh / 2, o = YT + 0.07; if (los) { sK.scale.y = 0.12; sK.position.y = o - 0.06; if (sG) { sG.scale.y = 0.12; sG.position.y = o - 0.06; } return; } sK.scale.y = o - a; sK.position.y = (o + a) / 2; if (sG) { sG.scale.y = o - yg - 0.15; sG.position.y = (o + yg + 0.15) / 2; } }; setz(kab.position.y, geg.position.y); return { rad, setz, ke, los, fang, R };
  },
  frame(s, dt, r) {
    uhr.t += Math.min(dt, 0.05); if (s.hide) return;
    if (!r.fang) { const u = Math.min(1, (uhr.t % 5.5) / 4.5), y = 0.3 + 0.62 * u; r.setz(y, 1.24 - y); r.rad.rotation.z = -y / r.R; return; }
    if (!r.los) return; const t = uhr.t, G = Math.max(0.17, 0.4 - 0.9 * t * t);
    if (s.schutz === 'mit') { const y = 0.95 - Math.min(0.035, 0.12 * t); r.setz(y, G); r.ke.forEach(o => { o.position.y = -0.21 + Math.min(0.05, t * 0.25); }); } else r.setz(Math.max(0.2, 0.95 - 0.9 * t * t), G);
  }
};
window.Sims = window.Sims || {};
window.Sims.aufzug3d = makeSim({ modell });
