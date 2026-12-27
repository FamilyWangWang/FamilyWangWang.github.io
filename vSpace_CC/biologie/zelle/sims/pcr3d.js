/* PCR – lesson L-D01, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'zyklus' | 'zahl'
   zyklus: buttons t95 t60 t72 set the temperature; ph 'doppel' → (95) 'einzel' → (60) 'primer' → (72) 'doppel' and z + 1 (up to 3 cycles, 8 double strands)
           seen 'z:<z>', 'f:72' (72 °C on single strands without primers: nothing happens)
   zahl:   n cycles 0…40; three tubes with 1, 100, 10 000 copies at the start, doubling per cycle, visible glow from 10^10 copies → cycles 34, 27, 20
           seen 'c:<copies>' when the tube glows, 'n:<n>'
   Registers window.Sims.pcr3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
export const START = [1, 100, 10000], ct = a => Math.ceil(Math.log2(1e10 / a)); const lg = (a, n) => Math.min(12, Math.log10(a) + n * Math.log10(2)), zy = s => s.teil === 'zyklus';
const INFO = {
  start: L3('Ein DNA-Stück liegt im Gefäß. Wähle eine Temperatur.', '管里有一段 DNA。请选择温度。', 'One piece of DNA is in the tube. Choose a temperature.'),
  auf: L3('Die beiden Stränge haben sich getrennt.', '两条链分开了。', 'The two strands have separated.'),
  an: L3('An jedem Einzelstrang sitzt ein Primer.', '每条单链上都结合了一段引物。', 'A primer sits on every single strand.'),
  neu: L3('Die Polymerase hat alle Stränge ergänzt. Es sind jetzt {n} Doppelstränge.', '聚合酶补齐了所有的链。现在有 {n} 个双链。', 'The polymerase has completed all strands. There are now {n} double strands.'),
  zu: L3('Nichts passiert: Die Stränge halten noch zusammen.', '没有变化：两条链还结合在一起。', 'Nothing happens: the strands still hold together.'),
  heiss: L3('Nichts passiert: Ohne Primer kann die Polymerase nicht anfangen.', '没有变化：没有引物，聚合酶无法开始。', 'Nothing happens: without primers the polymerase cannot start.'),
  ab: L3('Die Primer haben sich wieder gelöst.', '引物又脱落了。', 'The primers have come off again.'),
  wart: L3('Fast nichts passiert: Hier arbeitet die Polymerase nur sehr langsam.', '几乎没有变化：这个温度下聚合酶工作得很慢。', 'Almost nothing happens: here the polymerase works only very slowly.'),
  ende: L3('Nach 3 Zyklen ist im Modell Schluss: 8 Doppelstränge.', '模型到 3 个循环为止：8 个双链。', 'The model stops after 3 cycles: 8 double strands.')
};
const setz = t => s => { const p = s.ph; let i; if (p === 'doppel') { if (s.z >= 3) i = 'ende'; else if (t === 95) { s.ph = 'einzel'; i = 'auf'; } else i = 'zu'; } else if (p === 'einzel') { if (t === 60) { s.ph = 'primer'; i = 'an'; } else if (t === 72) { i = 'heiss'; if (!s.seen.includes('f:72')) s.seen.push('f:72'); } else i = 'auf'; } else if (t === 72) { s.ph = 'doppel'; s.z++; i = 'neu'; } else if (t === 95) { s.ph = 'einzel'; i = 'ab'; } else i = 'wart'; s.info = i; if (i !== 'ende') s.verl = [...s.verl, t].slice(-12); };
const btn = t => ({ t: 'btn', label: L3(t + ' °C', t + ' °C', t + ' °C'), vis: zy });
const modell = {
  cam: [V(0.3, 0.9, 2.1), V(0, 0.58, 0)], schem: L3('Verlauf', '过程', 'Course'),
  init: { teil: 'zyklus', ph: 'doppel', z: 0, info: 'start', verl: [], n: 0 }, reset: s => { s.ph = 'doppel'; s.z = 0; s.info = 'start'; s.verl = []; },
  ctl: { t95: btn(95), t60: btn(60), t72: btn(72), n: { t: 'sl', min: 0, max: 40, step: 1, label: L3('Anzahl der Zyklen', '循环次数', 'Number of cycles'), vis: s => !zy(s) } },
  act: { t95: setz(95), t60: setz(60), t72: setz(72) },
  see: s => (s.hide ? [] : zy(s) ? ['z:' + s.z] : ['n:' + s.n, ...START.filter(a => s.n >= ct(a)).map(a => 'c:' + a)]),
  ro: s => { if (zy(s)) return fill(INFO[s.info], { n: 2 ** s.z }); const l = START.filter(a => s.n >= ct(a)).length; return fill(L3('Nach {n} Zyklen leuchten {l} von 3 Gefäßen.', '{n} 个循环后，3 支管中有 {l} 支发光。', 'After {n} cycles {l} of 3 tubes glow.'), { n: s.n, l }); },
  draw(s, g) {
    if (zy(s)) { const Y = t => 150 - (t - 40) * 2; [[95, COL.red], [72, COL.green], [60, COL.blue]].forEach(([t, c]) => { g.line(44, Y(t), 326, Y(t), 'stroke:var(--line);stroke-width:1'); g.tx(38, Y(t) + 3, t + ' °C', 9, 'end', c, 700); }); g.tx(180, 14, T(L3('Temperaturen, die du gewählt hast', '你选过的温度', 'Temperatures you have chosen')), 9.5, 'middle', 'var(--text)', 700); const p = []; s.verl.forEach((t, i) => { p.push([48 + i * 23, Y(t)], [48 + (i + 0.85) * 23, Y(t)]); }); g.path(p, `stroke:${COL.gold};stroke-width:2.6`); g.tx(180, 168, fill(L3('Doppelstränge: {n}', '双链数目：{n}', 'double strands: {n}'), { n: 2 ** s.z }), 12, 'middle', 'var(--text)', 700); return; }
    const A = g.axes({ x0: 0, x1: 40, y0: 0, y1: 12, xs: [0, 5, 10, 15, 20, 25, 30, 35, 40], ys: [], xl: '', yl: '', t: 24, b: 152 }); [0, 2, 4, 6, 8, 10, 12].forEach(y => { g.line(34, A.Y(y), 326, A.Y(y), 'stroke:var(--line);stroke-width:.6'); g.tx(18, A.Y(y) + 3, '10', 8.5, 'middle'); g.tx(27, A.Y(y) - 1, String(y), 6.5, 'middle'); }); g.tx(180, 14, T(L3('Zahl der Kopien', '拷贝数', 'Number of copies')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 176, T(L3('Zyklen', '循环', 'cycles')), 9, 'end'); A.seg(0, 10, 40, 10, `stroke:${COL.green};stroke-width:1.4;stroke-dasharray:5 3`); g.tx(40, A.Y(10) - 4, T(L3('ab hier leuchtet es sichtbar', '从这里起能看到荧光', 'from here the glow is visible')), 8.5, 'start', COL.green, 700); if (s.hide) return; const e = Math.max(s.n, ...s.seen.filter(x => x[0] === 'n').map(x => +x.slice(2))); START.forEach((a, i) => { const c = [COL.blue, COL.violet, COL.red][i]; if (e) A.fn(n => lg(a, n), c, 2, 0, e); A.dot(s.n, lg(a, s.n), c, 4); });
  },
  build(s, k) {
    if (!zy(s)) { k.box(1.5, 0.06, 0.4, 0x59636b, 0, 0.03, 0); k.box(1.5, 0.05, 0.4, 0x6d7880, 0, 0.42, 0); [-0.7, 0.7].forEach(x => k.box(0.05, 0.4, 0.36, 0x59636b, x, 0.22, 0)); START.forEach((a, i) => { const x = (i - 1) * 0.44, N = s.hide ? 0 : Math.min(1e12, a * 2 ** s.n), q = N / (N + 3e9), on = !s.hide && s.n >= ct(a); const pr = r => [[0.0005, 0.12], [0.04 * r, 0.125], [0.062 * r, 0.16], [0.12 * r, 0.45], [0.12 * r, 0.6]].map(p => new THREE.Vector2(p[0], p[1])); const li = k.add(new THREE.LatheGeometry(pr(0.93).slice(0, 4).concat(new THREE.Vector2(0.0005, 0.45)), 40), k.mat(new THREE.Color(0xc9dbe0).lerp(new THREE.Color(0x2fd06a), q).getHex(), { emissive: 0x1fc45a, emissiveIntensity: on ? 0.75 : 0.0, roughness: 0.3 }), x, 0.09, 0); li.castShadow = false; const gl = k.add(new THREE.LatheGeometry(pr(1), 40), k.glass(0xe6eef0, 0.3), x, 0.09, 0, false); gl.renderOrder = 6; k.cyl(0.132, 0.045, k.glass(0xd4dee2, 0.6), x, 0.71, 0, 40); k.label(V(x, 0.78, 0), a === 1 ? T(L3('Start: 1 Kopie', '开始：1 个拷贝', 'start: 1 copy')) : fill(L3('Start: {a} Kopien', '开始：{a} 个拷贝', 'start: {a} copies'), { a: sg(a) })); }); return null; }
    const n = 2 ** s.z, letzt = s.verl.at(-1) || 20, F = letzt >= 95 ? 0xc44832 : letzt >= 72 ? 0x2e8a6e : letzt >= 60 ? 0x2f6fae : 0x8b969c; k.box(1.5, 0.07, 0.36, F, 0, 0.035, 0); k.label(V(0.62, 0.1, 0.18), letzt === 20 ? T(L3('Raumtemperatur', '室温', 'room temperature')) : letzt + ' °C');
    const sp = n > 2 ? 2 : 1, rows = n / sp, of = s.ph === 'doppel' ? 0.03 : 0.072, B = 14, dx = 0.044, BF = [0x2e8a6e, 0xc44832, 0xb8862b, 0x2f6fae], seq = [0, 2, 3, 1, 0, 3, 2, 1, 1, 0, 2, 3, 0, 1], alt = 0x6d747a, neu = 0x8a5cb8, pri = 0xe0862a;
    const str = (cx, y, up, c, a, e, part) => { k.rod(V(cx + (a - B / 2 + 0.1) * dx, y, 0), V(cx + (e - B / 2 + 0.9 - 1 + 1) * dx - dx * 0.1, y, 0), 0.0105, k.mat(c)); for (let i = a; i < e; i++) { const x = cx + (i - B / 2 + 0.5) * dx, b = part ? [1, 0, 3, 2][seq[i]] : seq[i]; k.rod(V(x, y, 0), V(x, y - up * 0.027, 0), 0.0085, k.mat(BF[b])); } };
    for (let j = 0; j < n; j++) { const cx = sp === 1 ? 0 : (j % 2 ? 0.37 : -0.37), r = Math.floor(j / sp), y = 0.56 + (r - (rows - 1) / 2) * -0.21; str(cx, y + of, 1, j === 0 ? alt : neu, 0, B, false); str(cx, y - of, -1, j === n - 1 ? alt : neu, 0, B, true); if (s.ph === 'primer') { str(cx, y + of - 0.057, -1, pri, B - 4, B, true); str(cx, y - of + 0.057, 1, pri, 0, 4, false); const m = k.glass(0x4fae7a, 0.5); [[cx + (B / 2 - 4.6) * dx, y + of - 0.028], [cx - (B / 2 - 4.6) * dx, y - of + 0.028]].forEach(p => { const o = k.add(new THREE.SphereGeometry(0.046, 22, 16), m, p[0], p[1], 0, false); o.renderOrder = 5; }); if (!j) k.label(V(cx + 0.24, y + of + 0.02, 0), T(L3('Primer mit Polymerase', '引物和聚合酶', 'primer with polymerase'))); } }
    if (s.ph === 'doppel' && s.z) k.label(V(0, 0.56 + (rows - 1) * 0.105 + 0.13, 0), T(L3('violett: neue Stränge', '紫色：新链', 'violet: new strands'))); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.pcr3d = makeSim({ modell });
