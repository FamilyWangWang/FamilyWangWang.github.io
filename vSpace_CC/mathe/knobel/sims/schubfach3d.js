/* Pigeonhole principle – lesson MK-B01, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'socken' (f 2 … 5 colours, n 0 … 11 socks drawn in the unluckiest order) | 'faecher' (4 boxes, b 0 … 13 balls, v gleich | bunt | alle = way of sharing out)
        | 'summe' (cards 1 … 8, c = string of the chosen ones, boxes = pairs with sum 9)
   seen 's:<f>:<n>' · 'b:<b>:<v>' · 'vier' (four cards, no two make 9) · 'fuenf' (five cards). Registers window.Sims.schubfach3d(init). */
import { T, L3, V, COL, fill, makeSim } from '../../idee/sims/kit3d.js';
const w = x => s => s.teil === x, FA = [0xc44832, 0x2f6fae, 0xe0a030, 0x2e8a6e, 0x7a4fa3], CS = ['#c44832', '#2f6fae', '#e0a030', '#2e8a6e', '#7a4fa3'], BUNT = [1, 3, 1, 0, 1, 2, 3, 1, 1, 0, 3, 1, 3];
const voll = s => { const c = [0, 0, 0, 0]; for (let i = 0; i < s.b; i++) c[s.v === 'gleich' ? i % 4 : s.v === 'alle' ? 1 : BUNT[i]]++; return c; };
const paar = z => Math.min(z, 9 - z) - 1, hat = (s, z) => s.c.includes(String(z)), treffer = s => [1, 2, 3, 4].filter(z => hat(s, z) && hat(s, 9 - z));
const nimm = z => s => { s.c = hat(s, z) ? s.c.replace(String(z), '') : [...s.c, String(z)].sort().join(''); };
const modell = {
  cam: [V(0.2, 1.35, 2.3), V(0, 0.25, 0)], schem: s => ({ socken: L3('Der ungünstigste Fall', '最倒霉的情况', 'The unluckiest case'), faecher: L3('Bälle in den Fächern', '各格子里的球', 'Balls in the boxes'), summe: L3('Karten antippen', '点选卡片', 'Tap the cards') }[s.teil]),
  hint: L3('Ziehen: drehen · Karten: antippen', '拖动：旋转 · 卡片：点选', 'Drag: rotate · cards: tap'), init: { teil: 'socken', f: 4, n: 0, b: 0, v: 'gleich', c: '' }, act: { leer: s => { s.c = ''; } },
  ctl: {
    f: { t: 'sl', min: 2, max: 5, step: 1, label: L3('Farben in der Schublade', '抽屉里的颜色数', 'Colours in the drawer'), vis: w('socken') }, n: { t: 'sl', min: 0, max: 11, step: 1, label: L3('Gezogene Socken', '摸出的袜子', 'Socks drawn'), vis: w('socken') },
    b: { t: 'sl', min: 0, max: 13, step: 1, label: L3('Bälle', '球', 'Balls'), vis: w('faecher') }, v: { t: 'seg', label: L3('Verteilung', '放法', 'Way of sharing'), opts: [['gleich', L3('gleichmäßig', '平均', 'evenly')], ['bunt', L3('durcheinander', '随意', 'mixed up')], ['alle', L3('alle in ein Fach', '全放一格', 'all in one box')]], vis: w('faecher') },
    leer: { t: 'btn', label: L3('alle zurücklegen', '全部放回', 'put all back'), vis: w('summe') }
  },
  see: s => (s.hide ? [] : s.teil === 'socken' ? [`s:${s.f}:${s.n}`] : s.teil === 'faecher' ? [`b:${s.b}:${s.v}`] : s.c.length >= 5 ? ['fuenf'] : s.c.length === 4 && !treffer(s).length ? ['vier'] : []),
  ro(s) {
    if (s.teil === 'socken') return fill(s.n > s.f ? L3('{n} Socken, aber nur {f} Farben: Ein Paar ist sicher.', '{n} 只袜子，只有 {f} 种颜色：必有一双同色。', '{n} socks but only {f} colours: a pair is certain.') : L3('{n} Socken, {f} Farben: Mit Pech ist noch kein Paar dabei.', '{n} 只袜子，{f} 种颜色：运气不好时还没有同色的。', '{n} socks, {f} colours: with bad luck there is no pair yet.'), s);
    if (s.teil === 'faecher') return fill(L3('Im vollsten Fach: {m}. Bei {b} Bällen und 4 Fächern sind es immer mindestens {c}.', '最满的格子里有 {m} 个。{b} 个球放 4 格，总有一格至少有 {c} 个。', 'In the fullest box: {m}. With {b} balls and 4 boxes it is always at least {c}.'), { m: Math.max(...voll(s)), b: s.b, c: Math.ceil(s.b / 4) });
    const t = treffer(s); return t.length ? fill(L3('{a} + {b} = 9: zwei Karten aus demselben Fach.', '{a} + {b} = 9：两张卡来自同一格。', '{a} + {b} = 9: two cards from the same box.'), { a: t[0], b: 9 - t[0] }) : fill(L3('{n} Karten gewählt, keine zwei ergeben 9.', '选了 {n} 张，没有两张之和为 9。', '{n} cards chosen, no two make 9.'), { n: s.c.length });
  },
  draw(s, g) {
    const F = (x, y, b, h, an) => g.s.el('path', { d: `M${x},${y}v${h}h${b}v${-h}`, style: `fill:none;stroke:${an ? COL.red : 'var(--text)'};stroke-width:${an ? 2.6 : 1.6}` });
    if (s.teil === 'socken') { const b = 54, x0 = 170 - s.f * 31; for (let i = 0; i < s.f; i++) { const x = x0 + i * 62 + 4, m = Math.floor(s.n / s.f) + (i < s.n % s.f ? 1 : 0); F(x, 40, b, 110, !s.hide && m > 1); g.rect(x + 2, 152, b - 4, 7, 'fill:' + CS[i]); if (!s.hide) for (let j = 0; j < m; j++) g.rect(x + 14, 132 - j * 19, 26, 14, `rx:4;fill:${CS[i]}`); } if (s.hide) g.tx(170, 100, '?', 34, 'middle', COL.red, 700); return; }
    if (s.teil === 'faecher') { const c = voll(s), m = Math.max(...c); c.forEach((z, i) => { const x = 28 + i * 74; F(x, 16, 58, 134, !s.hide && z === m && m > 0); if (!s.hide) { for (let j = 0; j < z; j++) g.dot(x + 11 + (j % 4) * 12, 142 - Math.floor(j / 4) * 13, CS[1], 5); g.tx(x + 29, 168, z, 13, 'middle', 'var(--text)', 700); } }); if (s.hide) g.tx(170, 90, '?', 34, 'middle', COL.red, 700); return; }
    for (let p = 0; p < 4; p++) { const x = 20 + p * 78, both = hat(s, p + 1) && hat(s, 8 - p); g.rect(x, 26, 66, 128, `rx:6;fill:none;stroke:${both ? COL.red : 'var(--line)'};stroke-width:${both ? 3 : 1.5};stroke-dasharray:${both ? '' : '5 4'}`); [p + 1, 8 - p].forEach((z, j) => { const e = g.s.el('g', {}), da = hat(s, z); const r = g.rect(x + 14, 36 + j * 56, 38, 50, `rx:5;fill:${da ? CS[p] : 'var(--bg)'};stroke:${CS[p]};stroke-width:2`), t = g.tx(x + 33, 68 + j * 56, z, 20, 'middle', da ? '#fff' : CS[p], 700); t.style.pointerEvents = 'none'; e.append(r, t); g.tap(e, nimm(z), String(z)); }); }
  },
  build(s, k) {
    k.box(2.3, 0.05, 1.5, 0xd9cfbd, 0, 0, 0);
    const kasten = (x, z, b, t, h, c) => { k.box(b, 0.02, t, c, x, 0.04, z); k.box(b, h, 0.02, c, x, 0.03 + h / 2, z - t / 2); k.box(0.02, h, t, c, x - b / 2, 0.03 + h / 2, z); k.box(0.02, h, t, c, x + b / 2, 0.03 + h / 2, z); k.box(b, h * 0.45, 0.02, c, x, 0.03 + h * 0.225, z + t / 2); };
    const socke = (c, x, y, z) => { k.box(0.1, 0.045, 0.2, c, x, y, z); k.box(0.17, 0.045, 0.085, c, x + 0.035, y, z + 0.1); k.box(0.102, 0.047, 0.035, 0xf4f1e6, x, y, z - 0.09); };
    if (s.teil === 'socken') { kasten(0, -0.45, 1.5, 0.42, 0.24, 0xb08a5a); for (let i = 0; i < 16; i++) socke(FA[i % s.f], -0.62 + (i % 8) * 0.17, 0.08 + Math.floor(i / 8) * 0.05, -0.47); if (s.hide) { k.label(V(0, 0.35, 0.35), '?'); return null; } for (let i = 0; i < s.n; i++) { const j = Math.floor(i / s.f); socke(FA[i % s.f], (i % s.f - (s.f - 1) / 2) * 0.34, 0.06 + j * 0.052, 0.3); } if (s.n > s.f) k.label(V(-(s.f - 1) * 0.17, 0.34, 0.3), T(L3('ein Paar!', '一双！', 'a pair!'))); return null; }
    if (s.teil === 'faecher') { const c = voll(s), m = Math.max(...c); c.forEach((z, i) => { const x = (i - 1.5) * 0.5; kasten(x, 0, 0.42, 0.42, 0.5, 0xb08a5a); if (s.hide) return; for (let j = 0; j < z; j++) k.ball(0.062, z === m ? 0xc44832 : 0x2f6fae, x + (j % 3 - 1) * 0.128, 0.11 + Math.floor(j / 9) * 0.12, -0.13 + (Math.floor(j / 3) % 3) * 0.128); k.label(V(x, 0.56, 0), String(z)); }); if (s.hide) k.label(V(0, 0.65, 0), '?'); return null; }
    for (let p = 0; p < 4; p++) { const x = (p - 1.5) * 0.5, both = hat(s, p + 1) && hat(s, 8 - p); k.box(0.44, 0.02, 0.8, both ? 0xe9a296 : 0xf1ead9, x, 0.035, 0.05); [p + 1, 8 - p].forEach((z, j) => { const da = hat(s, z), o = k.box(0.26, 0.03, 0.32, da ? FA[p] : 0xfbfaf4, x, da ? 0.2 : 0.06, -0.14 + j * 0.38); k.tap(o, nimm(z)); k.label(V(x, da ? 0.2 : 0.06, -0.14 + j * 0.38), String(z)); }); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.schubfach3d = makeSim({ modell });
