/* DNA – lesson L-C02, built on mathe/idee/sims/kit3d.js (ES module).
   keys: teil 'bau'|'helix' · tw twist in % (100 = 36° per pair, right-handed) · n number of partner bases already placed (bau)
         · wahl last base tried · auf opened pairs 0…10 (helix) · neu new partner strands on the opened part; hide
   Buttons a t g c (bau) try the next base. seen: 'fehler', 'fertig', 'tw:0', 'tw:100', 'kopie' (all opened with new strands).
   Registers window.Sims.dna3d(init). */
import { THREE, T, L3, V, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
export const FOLGE = 'ATGCCGTAAC', PAAR = { A: 'T', T: 'A', G: 'C', C: 'G' };
const FARBE = { A: 0x2e8a6e, T: 0xc44832, G: 0xb8862b, C: 0x2f6fae }, GROSS = 'AG', HB = { A: 2, T: 2, G: 3, C: 3 };
const css = b => '#' + FARBE[b].toString(16).padStart(6, '0');
const N = FOLGE.length, DY = 0.082, R = 0.2, Y0 = 0.1;
const passt = (s, b) => PAAR[FOLGE[s.n]] === b;
function setze(b) { return (s, up) => { if (s.n >= N) return; s.wahl = b; if (passt(s, b)) { s.n++; s.ok = true; } else s.ok = false; }; }
function meldung(s) {
  if (!s.wahl) return T(L3('Wähle die Base für den leeren Platz', '为空位选择碱基', 'Choose the base for the empty place'));
  if (s.ok) return s.n >= N ? T(L3('Alle 10 Paare fertig', '10 对全部完成', 'All 10 pairs complete')) : fill(L3('{b} passt · weiter mit Platz {n}', '{b} 合适 · 继续第 {n} 位', '{b} fits · go on with place {n}'), { b: s.wahl, n: s.n + 1 });
  const x = FOLGE[s.n], g = [x, s.wahl].filter(b => GROSS.includes(b)).length;
  return fill(L3('{b} passt nicht zu {x}: ', '{b} 与 {x} 不配：', '{b} does not fit {x}: '), { b: s.wahl, x }) + T(g === 2 ? L3('zwei große Basen, zu breit', '两个都是大碱基，太宽', 'two large bases, too wide') : g === 0 ? L3('zwei kleine Basen, die Lücke bleibt zu groß', '两个都是小碱基，空隙太大', 'two small bases, the gap stays too large') : L3('die Haftstellen passen nicht zusammen', '连接位置对不上', 'the binding sites do not match'));
}
function draw(s, g) {
  const dx = 30, x0 = 30, let_ = (x, y, b, neu) => { g.rect(x - 10, y - 10, 20, 20, `fill:${css(b)};opacity:${neu ? 0.8 : 1}`); g.tx(x, y + 4.5, b, 12, 'middle', '#fff', 700); };
  const bond = (x, y1, y2, b) => { for (let i = 0; i < HB[b]; i++) { const u = x + (i - (HB[b] - 1) / 2) * 5; g.line(u, y1, u, y2, 'stroke:var(--text);stroke-width:1.2;stroke-dasharray:2 2'); } };
  const row = (y, c, a = 0, e = N) => g.line(x0 - 14 + a * dx, y, x0 - 16 + e * dx, y, `stroke:${c};stroke-width:4`);
  const ALT = '#7d8288', NEU = COL.violet;
  if (s.teil === 'bau') {
    row(48, ALT); g.tx(16, 38, T(L3('Vorlage', '模板', 'template')), 8.5, 'start', 'var(--muted)'); if (s.n && !s.hide) row(127, NEU, 0, s.n);
    for (let i = 0; i < N; i++) { const x = x0 + i * dx, b = FOLGE[i]; let_(x, 62, b); if (s.hide) continue; if (i < s.n) { bond(x, 73, 102, b); let_(x, 113, PAAR[b], true); } else g.rect(x - 10, 103, 20, 20, `fill:none;stroke:${i === s.n ? COL.red : 'var(--line)'};stroke-width:${i === s.n ? 2 : 1};stroke-dasharray:3 2`); }
    if (!s.hide) g.tx(170, 158, T(L3('gestrichelt: Wasserstoffbrücken (2 oder 3)', '虚线：氢键（2 或 3 个）', 'dashed: hydrogen bonds (2 or 3)')), 8.5, 'middle', 'var(--muted)'); return;
  }
  for (let i = 0; i < N; i++) {
    const x = x0 + i * dx, b = FOLGE[i], o = i < s.auf;
    if (!o) { let_(x, 72, b); let_(x, 108, PAAR[b]); bond(x, 83, 97, b); g.line(x - 15, 59, x + 15, 59, `stroke:${ALT};stroke-width:4`); g.line(x - 15, 121, x + 15, 121, `stroke:${ALT};stroke-width:4`); }
    else { let_(x, 32, b); let_(x, 148, PAAR[b]); g.line(x - 15, 19, x + 15, 19, `stroke:${ALT};stroke-width:4`); g.line(x - 15, 161, x + 15, 161, `stroke:${ALT};stroke-width:4`);
      if (s.neu && !s.hide) { let_(x, 62, PAAR[b], true); let_(x, 118, b, true); bond(x, 43, 51, b); bond(x, 129, 137, b); g.line(x - 15, 75, x + 15, 75, `stroke:${NEU};stroke-width:4`); g.line(x - 15, 105, x + 15, 105, `stroke:${NEU};stroke-width:4`); } }
  }
}
function build(s, k) {
  const bau = s.teil === 'bau', tw = bau ? 0 : s.tw / 100, ALT = 0x9aa0a6, NEU = 0x8a5cb8, S = [[], [], [], []];
  k.cyl(0.55, 0.03, 0xd9d3c3, 0, 0.015, 0, 56);
  const yOf = i => Y0 + (N - 1 - i) * DY, dir = i => { const a = (N - 1 - i) * 0.6283 * tw + (bau ? 1.571 : 1.571); return V(Math.sin(a), 0, Math.cos(a)); }; // right-handed: x = sin, z = cos, y up
  const half = (C, d, b, side, neu, dim) => { // half rung from the backbone towards the middle
    const len = (GROSS.includes(b) ? 1.16 : 0.8) * R, p = C.clone().addScaledVector(d, side * R), q = C.clone().addScaledVector(d, side * (R - len + 0.008));
    k.rod(p, q, 0.021, k.mat(FARBE[b], { roughness: 0.45, transparent: !!dim, opacity: dim ? 0.55 : 1 })); k.ball(0.03, k.mat(neu ? NEU : ALT), p.x, p.y, p.z); return p; };
  for (let i = 0; i < N; i++) {
    const b = FOLGE[i], d = dir(i), y = yOf(i), o = !bau && i < s.auf, sep = o ? Math.min(1, (s.auf - i) / 3) * 0.3 : 0, C1 = V(sep, y, 0), C2 = V(-sep, y, 0);
    S[0].push(half(C1, d, b, 1)); if (bau) { if (i < s.n && !s.hide) S[1].push(half(C2, d, PAAR[b], -1, true)); else if (i === s.n && !s.hide) { const e = V(-R, y, 0); if (s.wahl && !s.ok) half(C2, V(1.35, 0, 0), s.wahl, -1, true, true); else k.ball(0.022, k.mat(COL.red), e.x, e.y, e.z); } }
    else { S[1].push(half(C2, d, PAAR[b], -1)); if (o && s.neu && !s.hide) { S[2].push(half(C1, d, PAAR[b], -1, true)); S[3].push(half(C2, d, b, 1, true)); } }
  }
  S.forEach((p, j) => { if (p.length > 1) k.tube(p, 0.014, k.mat(j > 1 || (bau && j === 1) ? NEU : ALT)); });
  if (s.hide) return;
  if (bau) { k.label(V(R, yOf(0) + 0.02, 0), T(L3('Vorlage', '模板', 'template'))); if (s.n) k.label(V(-R, yOf(0) + 0.02, 0), T(L3('Partnerstrang', '互补链', 'partner strand'))); }
  else if (s.auf && s.neu) k.label(V(0.3, yOf(0) + 0.06, 0), T(L3('violett: neuer Strang', '紫色：新链', 'violet: new strand')));
}
const btn = b => ({ t: 'btn', label: L3(b, b, b), vis: s => s.teil === 'bau' });
const modell = {
  cam: [V(0.35, 0.72, 1.75), V(0, 0.48, 0)], schem: L3('Die Reihenfolge der Basen', '碱基的顺序', 'The order of the bases'),
  init: { teil: 'helix', tw: 100, n: 0, wahl: '', ok: true, auf: 0, neu: false },
  ctl: {
    ba: btn('A'), bt: btn('T'), bg: btn('G'), bc: btn('C'),
    tw: { t: 'sl', min: 0, max: 100, step: 10, fmt: v => v + ' %', label: L3('Verdrehung', '扭转', 'Twist'), vis: s => s.teil === 'helix' },
    auf: { t: 'sl', min: 0, max: 10, step: 1, label: L3('Geöffnete Paare', '打开的碱基对', 'Opened pairs'), vis: s => s.teil === 'helix' },
    neu: { t: 'tog', label: L3('Neue Partnerbasen anlagern', '接上新的配对碱基', 'Add new partner bases'), vis: s => s.teil === 'helix' }
  },
  act: { ba: setze('A'), bt: setze('T'), bg: setze('G'), bc: setze('C') },
  see: s => (s.hide ? [] : s.teil === 'bau' ? [...(s.wahl && !s.ok ? ['fehler'] : []), ...(s.n >= N ? ['fertig'] : [])] : ['tw:' + s.tw, ...(s.auf === N && s.neu ? ['kopie'] : [])]),
  ro: s => (s.teil === 'bau' ? meldung(s) : s.auf === 0 ? T(s.tw === 0 ? L3('Unverdreht sieht die DNA aus wie eine Leiter', '不扭转时，DNA 像一把梯子', 'Without the twist DNA looks like a ladder') : L3('10 Basenpaare · zwei Stränge, umeinander gewunden', '10 个碱基对 · 两条链互相缠绕', '10 base pairs · two strands wound around each other'))
    : fill(s.neu ? L3('{n} von 10 Paaren geöffnet und zweimal ergänzt', '10 对中打开了 {n} 对，并各自补成两份', '{n} of 10 pairs opened and completed twice') : L3('{n} von 10 Paaren geöffnet', '10 对中打开了 {n} 对', '{n} of 10 pairs opened'), { n: s.auf })),
  draw, build
};
window.Sims = window.Sims || {};
window.Sims.dna3d = makeSim({ modell });
