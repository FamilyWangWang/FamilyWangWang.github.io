/* Why the digit sum decides – lesson MK-B11, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'neun' (three-digit number h z e as plates, rods and cubes; 100 = 99 + 1, 10 = 9 + 1: the single ones are red, gezeigt = split shown)
        | 'mischen' (digits 7 4 2 in another order m, difference to 742) | 'elf' (100 = 99 + 1, 10 = 11 − 1: alternating sum)
   seen 'z:<number>' · 'n:<number>' (divisible by 9, number > 0) · 'm:<number>' · 'e:<number>' (divisible by 11, h and z > 0). Registers window.Sims.quersumme3d(init). */
import { T, L3, V, COL, THREE, fill, sg, nz, makeSim } from '../../idee/sims/kit3d.js';
const w = x => s => s.teil === x, zahl = s => s.h * 100 + s.z * 10 + s.e, hze = s => s.teil !== 'mischen', MI = [472, 427, 247, 274, 724], zi = (l1, l2, l3) => ({ t: 'sl', min: 0, max: 9, step: 1, label: L3(l1, l2, l3), vis: hze });
const modell = {
  cam: [V(0.1, 1.5, 2.0), V(0, 0.1, 0.05)], schem: s => ({ neun: L3('Neunerpakete und einzelne Einer', '九个一包与零散的一', 'Packets of nine and single ones'), mischen: L3('Der Unterschied beim Umstellen', '调换数字后的差', 'The difference after rearranging'), elf: L3('Elferpakete, plus und minus', '十一个一包，有加有减', 'Packets of eleven, plus and minus') }[s.teil]), init: { teil: 'neun', h: 2, z: 3, e: 4, m: 472 },
  ctl: { h: zi('Hunderter', '百位', 'Hundreds'), z: zi('Zehner', '十位', 'Tens'), e: zi('Einer', '个位', 'Ones'), m: { t: 'seg', label: L3('Neue Reihenfolge', '新的顺序', 'New order'), opts: MI.map(x => [x, String(x)]), vis: w('mischen') } },
  see(s) { if (s.hide) return []; if (s.teil === 'mischen') return ['m:' + s.m]; const n = zahl(s); return s.teil === 'neun' ? ['z:' + n, n && n % 9 === 0 && 'n:' + n].filter(Boolean) : n % 11 === 0 && s.h && s.z ? ['e:' + n] : []; },
  ro(s) {
    if (s.teil === 'mischen') { const d = 742 - s.m; return fill(L3('742 − {m} = {d} = 9 · {q}', '742 − {m} = {d} = 9 × {q}', '742 − {m} = {d} = 9 · {q}'), { m: s.m, d, q: d / 9 }); } const n = zahl(s), q = s.h + s.z + s.e, a = s.h - s.z + s.e;
    if (s.teil === 'neun') return fill(L3('{n}: Einzelne rote Einer: {h} + {z} + {e} = {q}. Rest beim Teilen durch 9: {r}.', '{n}：零散的红色个数：{h} + {z} + {e} = {q}。除以 9 的余数：{r}。', '{n}: single red ones: {h} + {z} + {e} = {q}. Remainder on division by 9: {r}.'), { n, h: s.h, z: s.z, e: s.e, q, r: n % 9 });
    return fill(n % 11 ? L3('{n}: {h} − {z} + {e} = {a}. Nicht durch 11 teilbar.', '{n}：{h} − {z} + {e} = {a}。不能被 11 整除。', '{n}: {h} − {z} + {e} = {a}. Not divisible by 11.') : L3('{n}: {h} − {z} + {e} = {a}. Durch 11 teilbar!', '{n}：{h} − {z} + {e} = {a}。能被 11 整除！', '{n}: {h} − {z} + {e} = {a}. Divisible by 11!'), { n, h: s.h, z: s.z, e: s.e, a: sg(a) });
  },
  draw(s, g) {
    if (s.teil === 'mischen') { g.tx(60, 60, '742', 26, 'middle', COL.blue, 700); g.tx(110, 60, '−', 24); g.tx(160, 60, s.m, 26, 'middle', COL.gold, 700); g.tx(212, 60, '=', 24); g.tx(270, 60, s.hide ? '?' : sg(742 - s.m), 26, 'middle', COL.red, 700); if (!s.hide) g.tx(170, 122, fill(L3('= 9 · {q}', '= 9 × {q}', '= 9 · {q}'), { q: (742 - s.m) / 9 }), 22, 'middle', 'var(--text)', 700); return; }
    const E = s.teil === 'elf', R = [[s.h, E ? L3('99 + 1', '99 + 1', '99 + 1') : L3('99 + 1', '99 + 1', '99 + 1'), 99, 1], [s.z, E ? L3('11 − 1', '11 − 1', '11 − 1') : L3('9 + 1', '9 + 1', '9 + 1'), E ? 11 : 9, E ? -1 : 1], [s.e, L3('1', '1', '1'), 0, 1]], N = [L3('Hunderter', '百', 'hundreds'), L3('Zehner', '十', 'tens'), L3('Einer', '个', 'ones')];
    g.tx(212, 16, T(E ? L3('Elferpakete', '11 的倍数', 'elevens') : L3('Neunerpakete', '9 的倍数', 'nines')), 11, 'middle', COL.blue, 700); g.tx(294, 16, T(L3('übrig', '余下', 'left over')), 11, 'middle', COL.red, 700);
    R.forEach(([d, t, p, r], i) => { const y = 44 + i * 32; g.tx(12, y, `${d} ${T(N[i])}`, 12, 'start', 'var(--text)', 700); g.tx(128, y, T(t), 11, 'middle', 'var(--muted)', 600); g.tx(212, y, p ? `${d} · ${p}` : '–', 13, 'middle', COL.blue, 700); g.tx(294, y, s.hide ? '?' : (r < 0 ? '−' : '+') + d, 15, 'middle', COL.red, 700); }); g.line(246, 118, 326, 118, 'stroke:var(--text);stroke-width:1.2'); g.tx(294, 142, s.hide ? '?' : sg(E ? s.h - s.z + s.e : s.h + s.z + s.e), 19, 'middle', COL.red, 700); g.tx(12, 142, zahl(s), 19, 'start', 'var(--text)', 700);
  },
  build(s, k) {
    k.box(2.6, 0.05, 1.7, 0xd9cfbd, 0, 0, 0);
    if (s.teil === 'mischen') { const Z = (n, z, c) => [...String(n)].forEach((d, i) => { const h = (+d) * 0.06, x = -0.5 + i * 0.5; k.box(0.22, h, 0.22, c, x, 0.03 + h / 2, z); k.label(V(x, 0.05 + h, z), d); k.label(V(x, 0.03, z + 0.2), ['100', '10', '1'][i]); }); Z(742, -0.35, 0x2f6fae); Z(s.m, 0.35, 0xe0a030); return null; }
    const d = 0.04, E = s.teil === 'elf', n = s.h * 100 + s.z * 10 + s.e, P = [], R = [], M = []; for (let i = 0; i < s.h; i++) for (let a = 0; a < 10; a++) for (let b = 0; b < 10; b++) ((a === 9 && b === 9) ? R : P).push([-1.05 + (i % 3) * 0.45 + a * d, 0.045 + Math.floor(i / 3) * 0.075, -0.6 + b * d]); 
    for (let i = 0; i < s.z; i++) { for (let a = 0; a < 10; a++) (a === 9 && !E ? R : P).push([0.36 + i * 0.075, 0.045, -0.6 + a * d]); if (E) M.push([0.36 + i * 0.075, 0.045, -0.6 + 10 * d]); } for (let i = 0; i < s.e; i++) R.push([0.36 + i * 0.075, 0.045, 0.1]);
    const G = new THREE.BoxGeometry(d * 0.88, d * 0.88, d * 0.88), Mx = new THREE.Matrix4(), I = (L, m) => { if (!L.length) return; const im = new THREE.InstancedMesh(G, m, L.length); L.forEach((p, i) => { Mx.setPosition(...p); im.setMatrixAt(i, Mx); }); im.castShadow = !m.transparent; k.dyn.add(im); }; I(P, k.mat(0x2f6fae)); I(s.hide ? [] : R, k.mat(0xd6402c)); if (s.hide) I(R, k.mat(0x2f6fae)); I(M, k.glass(0xd6402c, 0.35));
    if (s.hide) { k.label(V(0, 0.1, 0.5), '?'); return null; } const q = s.h + s.z + s.e; if (!E) { for (let i = 0; i < q; i++) { const g = Math.floor(i / 9); k.box(0.065, 0.065, 0.065, i < q - q % 9 ? 0xe0a030 : 0xd6402c, -0.95 + (i % 9) * 0.085 + g * 0.83, 0.065, 0.5); } k.label(V(-0.6, 0.12, 0.62), fill(L3('{q} einzelne', '{q} 个零散的', '{q} single ones'), { q })); } else { for (let i = 0; i < s.h + s.e; i++) k.box(0.065, 0.065, 0.065, 0xd6402c, -0.95 + i * 0.085, 0.065, 0.45); for (let i = 0; i < s.z; i++) k.box(0.065, 0.065, 0.065, 0x3b4046, -0.95 + i * 0.085, 0.065, 0.62); k.label(V(0.75, 0.1, 0.45), '+ ' + (s.h + s.e)); k.label(V(0.75, 0.1, 0.64), '− ' + s.z); } return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.quersumme3d = makeSim({ modell });
