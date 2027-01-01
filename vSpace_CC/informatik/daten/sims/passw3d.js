/* Passwords – lesson IN-B09, built on mathe/idee/sims/kit3d.js (ES module).
   computed: number of possibilities = signs ^ length; attacker tries 1 000 000 000 per second (model value), time for trying ALL of them.
   keys teil 'schloss' (n 1 … 3 digits) | 'laenge' (a 10 | 26 | 62 | 95 signs, L 4 … 14) | 'woerter' (w 1 … 6 random words out of a list of 7776 = 6^5, five dice each)
   seen 'n:<n>' · 'z:<a>:<L>' · 'w:<w>'. Registers window.Sims.passw3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x, TEMPO = 1e9, J = 31557600, zahl = s => (s.teil === 'schloss' ? 10 ** s.n : s.teil === 'laenge' ? s.a ** s.L : 7776 ** s.w), zuf = (i, j) => { const x = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return x - Math.floor(x); };
const ZH = () => T(L3('0', '1', '0')) === '1', G = [[1e18, L3('Trillionen', '', 'quintillion')], [1e15, L3('Billiarden', '', 'quadrillion')], [1e12, L3('Billionen', '', 'trillion')], [1e9, L3('Milliarden', '', 'billion')], [1e6, L3('Millionen', '', 'million')]], GZ = [[1e16, '亿亿'], [1e12, '万亿'], [1e8, '亿'], [1e4, '万']];
const r2 = x => (x >= 100 ? Math.round(x) : x >= 10 ? Math.round(x * 10) / 10 : Math.round(x * 100) / 100), gross = x => { if (ZH()) { for (const [g, l] of GZ) if (x >= g) return nz(r2(x / g)) + ' ' + l; return nz(x); } if (x < 1e6) return nz(x); for (const [g, l] of G) if (x >= g) return nz(r2(x / g)) + ' ' + T(l); return nz(x); };
const ZE = [[J, L3('Jahre', '年', 'years')], [86400, L3('Tage', '天', 'days')], [3600, L3('Stunden', '小时', 'hours')], [60, L3('Minuten', '分钟', 'minutes')], [1, L3('Sekunden', '秒', 'seconds')]], dauer = t => { if (t < 1) return T(L3('unter 1 Sekunde', '不到 1 秒', 'under 1 second')); for (const [g, l] of ZE) if (t >= (g > 1 ? 2 * g : 1)) return gross(t / g < 1e6 ? r2(t / g) : t / g) + ' ' + T(l); return nz(r2(t)) + ' s'; };
const BSP = { 10: '4071935826', 26: 'kavoduwizemigu', 62: 'k7VoDu2Wi9ZeMg', 95: 'k7%Vo#Du!2Wi;Z' }, pw = s => (s.a === 10 ? (BSP[10] + '5193').slice(0, s.L) : BSP[s.a].slice(0, s.L));
const LISTE = [L3('Kamel', '骆驼', 'camel'), L3('Fenster', '窗户', 'window'), L3('Suppe', '汤', 'soup'), L3('Rakete', '火箭', 'rocket'), L3('Zwiebel', '洋葱', 'onion'), L3('Teppich', '地毯', 'carpet')];
const modell = {
  cam: [V(0.9, 1.4, 2.5), V(0, 0.55, 0)], schem: s => (s.teil === 'schloss' ? L3('Alle Möglichkeiten', '所有可能', 'All possibilities') : L3('Zeit, um alles durchzuprobieren', '全部试一遍所需的时间', 'Time to try everything')), init: { teil: 'schloss', n: 1, a: 26, L: 8, w: 1 },
  ctl: {
    n: { t: 'sl', min: 1, max: 3, step: 1, label: L3('Ziffern am Schloss', '锁上的数字位数', 'Digits on the lock'), vis: w('schloss') },
    a: { t: 'seg', label: L3('Erlaubte Zeichen', '允许的字符', 'Allowed signs'), opts: [[10, L3('10: Ziffern', '10：数字', '10: digits')], [26, L3('26: a bis z', '26：a 到 z', '26: a to z')], [62, L3('62: a–z, A–Z, 0–9', '62：a–z、A–Z、0–9', '62: a–z, A–Z, 0–9')], [95, L3('95: mit Sonderzeichen', '95：加特殊符号', '95: with symbols')]], many: true, vis: w('laenge') },
    L: { t: 'sl', min: 4, max: 14, step: 1, label: L3('Länge des Passworts', '密码长度', 'Length of the password'), vis: w('laenge') },
    w: { t: 'sl', min: 1, max: 6, step: 1, label: L3('Zufällige Wörter', '随机单词个数', 'Random words'), vis: w('woerter') }
  },
  see: s => (s.hide ? [] : [s.teil === 'schloss' ? 'n:' + s.n : s.teil === 'laenge' ? 'z:' + s.a + ':' + s.L : 'w:' + s.w]),
  ro(s) { const z = zahl(s); return s.teil === 'schloss' ? fill(L3('{n}-mal 10 Ziffern: {z} Möglichkeiten.', '{n} 位，每位 10 个数字：{z} 种可能。', '{n} times 10 digits: {z} possibilities.'), { n: s.n, z: nz(z) }) : fill(L3('{z} Möglichkeiten. Alles durchprobieren dauert {t}.', '{z} 种可能。全部试一遍需要{t}。', '{z} possibilities. Trying everything takes {t}.'), { z: gross(z), t: dauer(z / TEMPO) }); },
  draw(s, g) {
    if (s.teil === 'schloss') { for (let n = 1; n <= 3; n++) { const y = 20 + n * 36, da = n === s.n; g.tx(30, y + 4, '· 10 '.repeat(n).slice(2).trim(), 13, 'start', da ? 'var(--text)' : 'var(--muted)', da ? 700 : 500); g.tx(190, y + 4, '=', 13); g.tx(290, y + 4, da && s.hide ? '?' : da || s.seen.includes('n:' + n) ? nz(10 ** n) : '…', 15, 'end', da ? COL.red : 'var(--muted)', 700); } return; }
    const lg = Math.log10(zahl(s) / TEMPO), X = l => 40 + (Math.max(-4, Math.min(20, l)) + 4) * 11.4, M = [[0, L3('1 s', '1 秒', '1 s')], [Math.log10(86400), L3('1 Tag', '1 天', '1 day')], [Math.log10(J), L3('1 Jahr', '1 年', '1 year')], [Math.log10(J * 1000), L3('1000 Jahre', '1000 年', '1000 years')], [Math.log10(J * 1e10), L3('10 Mrd. Jahre', '100 亿年', '10 bn years')]];
    M.forEach(([l, t], i) => { g.line(X(l), 46, X(l), 112, 'stroke:var(--line);stroke-width:1'); g.tx(X(l), i % 2 ? 38 : 126, T(t), 9.5, 'middle', 'var(--muted)', 600); }); g.rect(40, 62, 274, 34, 'fill:none;stroke:var(--line);stroke-width:1.2'); if (s.hide) g.tx(177, 87, '?', 22, 'middle', COL.red, 700); else { g.rect(40, 62, X(lg) - 40, 34, `fill:${lg < Math.log10(86400) ? COL.red : lg < Math.log10(J * 100) ? COL.gold : COL.green}`); g.tx(177, 156, dauer(10 ** lg), 15, 'middle', 'var(--text)', 700); }
  },
  build(s, k) {
    k.box(2.3, 0.04, 1.5, 0xd9cfbd, 0, 0, 0);
    if (s.teil === 'schloss') {
      const d = 0.085, N = zahl(s), im = new THREE.InstancedMesh(new THREE.BoxGeometry(0.05, 0.05, 0.05), k.mat(0xffffff), N), M = new THREE.Matrix4(), C = new THREE.Color(), x0 = 0.35; for (let i = 0; i < N; i++) { const a = i % 10, b = Math.floor(i / 10) % 10, c = Math.floor(i / 100); M.setPosition(x0 + (a - 4.5) * d, 0.07 + b * d, 0.38 - c * d); im.setMatrixAt(i, M); C.setHSL(0.58 - 0.5 * b / 10, 0.55, 0.42 + 0.03 * (a % 4)); im.setColorAt(i, C); } im.castShadow = true; if (!(s.hide)) k.dyn.add(im); else k.label(V(x0, 0.5, 0), '?');
      k.box(0.5, 0.36, 0.16, 0xb8862b, -0.72, 0.2, 0.1); const t = new THREE.TorusGeometry(0.14, 0.03, 10, 24, Math.PI); k.add(t, 0x8a8f94, -0.72, 0.38, 0.1); const R = []; for (let i = 0; i < s.n; i++) { const o = k.cyl(0.07, 0.09, 0x2b3035, -0.72 + (i - (s.n - 1) / 2) * 0.13, 0.18, 0.17, 10); o.rotation.z = Math.PI / 2; R.push(o); k.label(V(-0.72 + (i - (s.n - 1) / 2) * 0.13, 0.17, 0.25), nz([4, 0, 7][i])); } return { R };
    }
    if (s.teil === 'laenge') {
      const P = pw(s), n = s.L, d = 0.155, c = { 10: 0x2f6fae, 26: 0x2e8a6e, 62: 0xb8862b, 95: 0x7a4fa3 }[s.a]; [...P].forEach((z, i) => { k.box(0.13, 0.13, 0.13, c, (i - (n - 1) / 2) * d, 0.09, 0.5); k.label(V((i - (n - 1) / 2) * d, 0.14, 0.58), z); });
      const lg = Math.log10(zahl(s)), h = lg * 0.042; if (s.hide) { k.label(V(0, 0.75, -0.2), '?'); return null; } for (let i = 0; i < n; i++) { const e = h / n; k.box(0.5 - i * 0.02, e * 0.92, 0.5 - i * 0.02, c, 0, 0.03 + e * (i + 0.5), -0.25); } k.label(V(0.45, 0.08 + h, -0.25), dauer(zahl(s) / TEMPO)); return null;
    }
    for (let i = 0; i < s.w; i++) { const x = (i - (s.w - 1) / 2) * 0.36; for (let j = 0; j < 5; j++) { const o = k.box(0.1, 0.1, 0.1, 0xfbfaf4, x + (j % 2 - 0.5) * 0.13, 0.075, 0.5 - Math.floor(j / 2) * 0.14); o.rotation.y = zuf(i, j) * 0.7; const z = 1 + Math.floor(zuf(i + 3, j + 5) * 6), M = [[0, 0], [1, 1], [-1, -1], [1, -1], [-1, 1], [1, 0], [-1, 0]], W = { 1: [0], 2: [1, 2], 3: [0, 1, 2], 4: [1, 2, 3, 4], 5: [0, 1, 2, 3, 4], 6: [1, 2, 3, 4, 5, 6] }[z]; W.forEach(q => { const p = new THREE.Mesh(new THREE.SphereGeometry(0.011, 8, 6), k.mat(0x1c1f22)); p.position.set(M[q][0] * 0.028, 0.05, M[q][1] * 0.028); o.add(p); }); } k.box(0.32, 0.16, 0.03, 0x2e8a6e, x, 0.32, -0.15); k.label(V(x, 0.3, -0.12), T(LISTE[i])); }
    k.label(V(0, 0.75, -0.2), s.hide ? '?' : dauer(zahl(s) / TEMPO)); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.passw3d = makeSim({ modell });
