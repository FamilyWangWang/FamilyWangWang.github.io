/* Triangles with whole-number sides – lesson MK-B37, built on mathe/idee/sims/kit3d.js and geo3d.js (ES module).
   teil 'laengste': longest side c; field of all pairs a ≤ b ≤ c, green = triangle; the pair (a, b) is built on the right
   teil 'umfang': all triangles with the perimeter u side by side
   seen 'l:<c>' · 'g:<a>:<b>:<c>' (triangle possible) · 'u:<u>'. Registers window.Sims.ganzdreieck3d(init). */
import { T, L3, V, COL, fill, makeSim } from '../../idee/sims/kit3d.js';
import { brett, spitze } from './geo3d.js';
const L = s => s.teil === 'laengste', ok = (a, b, c) => a + b > c, zahl = c => { let n = 0; for (let b = 1; b <= c; b++) for (let a = 1; a <= b; a++) if (ok(a, b, c)) n++; return n; };
const liste = u => { const o = []; for (let c = 1; c < u; c++) for (let b = 1; b <= c; b++) { const a = u - b - c; if (a >= 1 && a <= b && ok(a, b, c)) o.push([a, b, c]); } return o; };
const ordnen = s => { s.b = Math.min(s.b, s.c); s.a = Math.min(s.a, s.b); };
const modell = {
  cam: [V(0, 1.85, 1.6), V(0, 0, 0)], init: { teil: 'laengste', a: 3, b: 4, c: 5, u: 12 }, schem: s => (L(s) ? L3('Alle Paare a ≤ b ≤ c: Grün ergibt ein Dreieck', '所有 a ≤ b ≤ c 的组合：绿色能成三角形', 'All pairs a ≤ b ≤ c: green gives a triangle') : L3('Wie viele Dreiecke gibt es zu jedem Umfang?', '每个周长各有几个三角形？', 'How many triangles are there for every perimeter?')),
  ctl: { c: { t: 'sl', min: 1, max: 9, step: 1, label: L3('längste Seite c', '最长边 c', 'longest side c'), vis: L, on: ordnen }, b: { t: 'sl', min: 1, max: 9, step: 1, label: L3('mittlere Seite b', '中间的边 b', 'middle side b'), vis: L, on: ordnen }, a: { t: 'sl', min: 1, max: 9, step: 1, label: L3('kürzeste Seite a', '最短边 a', 'shortest side a'), vis: L, on: ordnen }, u: { t: 'sl', min: 3, max: 18, step: 1, label: L3('Umfang', '周长', 'perimeter'), vis: s => !L(s) } },
  see(s) { if (s.hide) return []; return L(s) ? ['l:' + s.c, ok(s.a, s.b, s.c) && `g:${s.a}:${s.b}:${s.c}`].filter(Boolean) : ['u:' + s.u]; },
  ro(s) { if (L(s)) return fill(L3('{a} + {b} {z} {c}: {t}. Mit längster Seite {c} gibt es {n} Dreiecke.', '{a} + {b} {z} {c}：{t}。最长边为 {c} 的三角形有 {n} 个。', '{a} + {b} {z} {c}: {t}. With the longest side {c} there are {n} triangles.'), { a: s.a, b: s.b, c: s.c, z: s.a + s.b > s.c ? '>' : s.a + s.b === s.c ? '=' : '<', t: T(ok(s.a, s.b, s.c) ? L3('Dreieck', '能成三角形', 'triangle') : L3('kein Dreieck', '不能成三角形', 'no triangle')), n: zahl(s.c) }); const l = liste(s.u); return fill(L3('Umfang {u}: {n} Dreiecke: {l}', '周长 {u}：{n} 个三角形：{l}', 'Perimeter {u}: {n} triangles: {l}'), { u: s.u, n: l.length, l: l.map(x => x.join('-')).join(', ') || '–' }); },
  draw(s, g) {
    if (L(s)) { const q = 16, x0 = 98, y0 = 158; for (let b = 1; b <= s.c; b++) for (let a = 1; a <= b; a++) g.rect(x0 + (b - 1) * q, y0 - a * q, q - 2, q - 2, `fill:${s.hide ? 'var(--line)' : ok(a, b, s.c) ? COL.green : COL.red};fill-opacity:${ok(a, b, s.c) || s.hide ? 0.85 : 0.3}` + (a === s.a && b === s.b && !s.hide ? ';stroke:var(--text);stroke-width:2' : '')); g.tx(x0 + s.c * q / 2, 172, 'b →', 9); g.tx(x0 - 10, y0 - 8, 'a ↑', 9, 'end'); g.tx(290, 80, s.hide ? '?' : zahl(s.c), 26, 'middle', s.hide ? COL.red : COL.green, 700); return; }
    const d = 18; for (let u = 3; u <= 18; u++) { const n = liste(u).length, x = 26 + (u - 3) * d; if (!s.hide) { g.rect(x, 150 - n * 15, d - 4, n * 15, `fill:${u === s.u ? COL.gold : u % 2 ? COL.blue : COL.grey};fill-opacity:.85`); g.tx(x + d / 2 - 2, 146 - n * 15, n, 9, 'middle', 'var(--text)', 700); } g.tx(x + d / 2 - 2, 163, u, 9, 'middle', u === s.u ? 'var(--text)' : 'var(--muted)', u === s.u ? 700 : 500); } if (s.hide) g.tx(170, 90, '?', 28, 'middle', COL.red, 700); g.tx(320, 174, T(L3('Umfang', '周长', 'perimeter')), 8, 'end');
  },
  build(s, k) {
    if (L(s)) {
      k.box(2.5, 0.05, 1.5, 0xd9cfbd, 0, -0.025, 0); const q = 0.115, x0 = -0.95, z0 = 0.47;
      for (let b = 1; b <= s.c; b++) for (let a = 1; a <= b; a++) { const g = ok(a, b, s.c) && !s.hide, da = a === s.a && b === s.b && !s.hide, h = g ? 0.07 : 0.02, x = x0 + (b - 0.5) * q, z = z0 - (a - 0.5) * q; k.box(q - 0.015, h, q - 0.015, da ? (g ? 0xe0b040 : 0xc44832) : s.hide ? 0xb9ae98 : g ? 0x2e8a6e : 0xd8a79b, x, h / 2, z); }
      for (let b = 1; b <= s.c; b++) k.text(b, x0 + (b - 0.5) * q, 0.004, z0 + 0.07, 0.09, { color: '#444444' }); for (let a = 1; a <= s.c; a++) k.text(a, x0 - 0.07, 0.004, z0 - (a - 0.5) * q, 0.09, { color: '#444444' }); k.text('b', x0 + s.c * q + 0.07, 0.004, z0 + 0.07, 0.1, { color: '#2f6fae' }); k.text('a', x0 - 0.07, 0.004, z0 - s.c * q - 0.07, 0.1, { color: '#2e8a6e' });
      if (s.hide) { k.label(V(0.65, 0.15, 0), '?'); return null; }
      const B = brett(k, { q: 0.1, w: 0, x: 4.5 - 6.2, y: 2.2 }), m = (9 - s.c) / 2, A = [m, 0], E = [m + s.c, 0]; B.stab(A, E, 0x2f6fae, 0.018); let C1, C2; if (ok(s.a, s.b, s.c)) { const p = spitze(s.a, s.b, s.c); C1 = C2 = [m + p[0], p[1]]; B.platte([A, E, C1], 0xe0b040, 0.45); } else { const w = 0.16; C1 = [m + s.b * Math.cos(w), s.b * Math.sin(w)]; C2 = [m + s.c - s.a * Math.cos(w), s.a * Math.sin(w)]; }
      B.stab(A, C1, 0x2e8a6e, 0.018); B.stab(E, C2, 0xc44832, 0.018); [A, E].forEach(p => B.punkt(p)); B.name([m + s.c / 2, -0.9], s.c, 0.03); B.name([(A[0] + C1[0]) / 2 - 0.5, C1[1] / 2 + 0.3], s.b, 0.05); B.name([(E[0] + C2[0]) / 2 + 0.5, C2[1] / 2 + 0.3], s.a, 0.05); return null;
    }
    k.box(2.5, 0.05, 1.5, 0xd9cfbd, 0, -0.025, 0); if (s.hide) { k.label(V(0, 0.15, 0), '?'); return null; }
    const l = liste(s.u), n = l.length, sp = Math.min(4, Math.max(n, 1)), ze = Math.ceil(n / sp), w = 2.4 / sp, hh = 1.4 / ze, q = Math.min((w - 0.12) / (s.u / 2), (hh - 0.22) / (s.u / 2 * 0.87), 0.11), farb = [0x4f8fd0, 0xe0b040, 0x2e8a6e, 0xc4703a, 0x7a4fa3, 0x8a8f94, 0xc44832];
    if (!n) { k.label(V(0, 0.1, 0), '0'); return null; }
    l.forEach((d, i) => { const p = spitze(...d), cx = -1.2 + (i % sp + 0.5) * w, cz = -0.7 + (Math.floor(i / sp) + 0.5) * hh + hh * 0.22, B = brett(k, { q, w: 0, x: d[2] / 2 - cx / q, y: cz / q }); B.platte([[0, 0], [d[2], 0], p], farb[i % 7], 1, 0.004); k.text(d.join(' · '), cx, 0.006, cz + 0.065, Math.min(0.1, w * 0.16), { color: '#333333' }); }); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.ganzdreieck3d = makeSim({ modell });
