/* Canal lock – lesson GM-B03, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'fahrt' (work the lock with buttons) | 'wasser' (water for one lift, with 0–3 saving basins)
   fahrt:  pegel 0 low | 1 high; tu, to = lower / upper gate open; schiff 0 below | 1 in the chamber | 2 above; msg = last message
           a gate opens only if the water is level on both sides, water changes only with both gates shut      seen 'x:0', 'x:1', 'x:2' (ship), 'v:tor' (tried a blocked gate)
   wasser: hub 5…25 m step 5, becken 0…3; chamber 200 m × 12 m = 2400 m²; V = 2400 · hub · 2/(becken + 2)      seen 'w:<hub>:<becken>'
   Registers window.Sims.schleuse3d(init). */
import { THREE, T, L3, V, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { haus, baum } from '../../shared/orte.js';
const { I18N } = window.CC, w = x => s => s.teil === x, zahl = v => I18N.num(v, 0);
export const volumen = (h, n) => Math.round(2400 * h * 2 / (n + 2));
const MS = { start: L3('Das Schiff wartet unten.', '船在下游等候。', 'The ship is waiting below.'), druck: L3('Das Tor geht nicht auf: Das Wasser steht auf beiden Seiten verschieden hoch.', '闸门打不开：两边水位不一样高。', 'The gate will not open: the water levels on the two sides differ.'), tore: L3('Erst beide Tore schließen, sonst läuft das Wasser weg.', '先关上两道闸门，否则水会流走。', 'Close both gates first, or the water will run away.'), zu: L3('Das Tor vor dem Schiff ist zu.', '船前面的闸门关着。', 'The gate in front of the ship is closed.'), da: L3('Geschafft! Das Schiff ist oben, 10 m höher.', '成功了！船到了上游，高了 10 m。', 'Done! The ship is at the top, 10 m higher.'), voll: L3('Die Kammer ist voll, das Schiff schwimmt mit nach oben.', '闸室满了，船跟着浮上来。', 'The chamber is full, the ship floats up with it.'), voll0: L3('Die Kammer ist voll.', '闸室满了。', 'The chamber is full.'), leer: L3('Die Kammer ist auf den unteren Wasserstand geleert.', '闸室的水已放到下游水位。', 'The chamber is emptied to the lower level.'), auf: L3('Das Tor ist offen.', '闸门打开了。', 'The gate is open.'), ges: L3('Das Tor ist zu.', '闸门关上了。', 'The gate is closed.'), rein: L3('Das Schiff liegt in der Kammer.', '船进了闸室。', 'The ship is in the chamber.') };
const YU = 0.26, YO = 0.5, XT = 0.27; let an = null;
const sehen = (s, x) => { if (!s.seen.includes(x)) s.seen.push(x); };
const tor = (s, k, gut) => { if (s[k]) { s[k] = false; s.msg = 'ges'; } else if (!gut) { s.msg = 'druck'; sehen(s, 'v:tor'); } else { s[k] = true; s.msg = 'auf'; } };
const modell = {
  cam: [V(0.22, 0.95, 1.8), V(0, 0.33, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'fahrt', pegel: 0, tu: false, to: false, schiff: 0, msg: 'start', hub: 10, becken: 0 },
  ready: () => { an = null; },
  act: {
    bu: s => tor(s, 'tu', s.pegel === 0), bo: s => tor(s, 'to', s.pegel === 1),
    fu: s => { if (s.tu || s.to) s.msg = 'tore'; else { s.pegel = 1; s.msg = s.schiff === 1 ? 'voll' : 'voll0'; } },
    le: s => { if (s.tu || s.to) s.msg = 'tore'; else { s.pegel = 0; s.msg = 'leer'; } },
    fa: s => { if (s.schiff === 0) { if (s.tu) { s.schiff = 1; s.msg = 'rein'; } else s.msg = 'zu'; } else if (s.schiff === 1) { if (s.to) { s.schiff = 2; s.msg = 'da'; } else s.msg = 'zu'; } }
  },
  ctl: {
    bu: { t: 'btn', label: L3('Unteres Tor auf/zu', '下闸门 开/关', 'Lower gate open/shut'), vis: w('fahrt') }, bo: { t: 'btn', label: L3('Oberes Tor auf/zu', '上闸门 开/关', 'Upper gate open/shut'), vis: w('fahrt') },
    fu: { t: 'btn', label: L3('Kammer füllen', '闸室注水', 'Fill the chamber'), vis: w('fahrt') }, le: { t: 'btn', label: L3('Kammer leeren', '闸室放水', 'Empty the chamber'), vis: w('fahrt') }, fa: { t: 'btn', label: L3('Schiff fährt vor', '船向前开', 'Ship moves on'), vis: w('fahrt') },
    hub: { t: 'sl', min: 5, max: 25, step: 5, fmt: v => v + ' m', label: L3('Hubhöhe', '提升高度', 'Lift'), vis: w('wasser') },
    becken: { t: 'seg', label: L3('Sparbecken', '省水池', 'Saving basins'), opts: [0, 1, 2, 3].map(n => [n, L3('' + n, '' + n, '' + n)]), vis: w('wasser') }
  },
  see: s => (s.hide ? [] : s.teil === 'fahrt' ? ['x:' + s.schiff] : [`w:${s.hub}:${s.becken}`]),
  ro: s => (s.teil === 'fahrt' ? T(MS[s.msg]) : fill(L3('Eine Schleusung verbraucht {v} m³ Wasser.', '过闸一次用水 {v} m³。', 'One lift uses {v} m³ of water.'), { v: zahl(volumen(s.hub, s.becken)) })),
  draw(s, g) {
    if (s.teil === 'fahrt') { g.tx(170, 16, T(L3('Schnitt durch die Schleuse', '船闸剖面', 'Section through the lock')), 9.5, 'middle', 'var(--text)', 700); const yu = 118, yo = 62, yk = s.pegel ? yo : yu; g.rect(16, yu, 94, 30, `fill:${COL.blue};opacity:.55`); g.rect(114, yk, 112, 148 - yk, `fill:${COL.blue};opacity:.55`); g.rect(230, yo, 94, 30, `fill:${COL.blue};opacity:.55`); g.rect(230, 92, 94, 56, 'fill:#a08a68'); g.rect(110, s.tu ? 40 : 56, 4, s.tu ? 12 : 92, 'fill:' + (s.tu ? COL.green : COL.red)); g.rect(226, s.to ? 40 : 56, 4, s.to ? 12 : 36, 'fill:' + (s.to ? COL.green : COL.red)); const x = [36, 144, 250][s.schiff], y = [yu, yk, yo][s.schiff]; g.poly([[x, y - 8], [x + 52, y - 8], [x + 46, y + 7], [x + 6, y + 7]], 'fill:#8d3b2a'); g.tx(63, 164, T(L3('unten', '下游', 'below')), 9); g.tx(170, 164, T(L3('Kammer', '闸室', 'chamber')), 9); g.tx(277, 164, T(L3('oben', '上游', 'above')), 9); return; }
    g.tx(170, 16, T(L3('Wasser für eine Schleusung in m³', '过闸一次的用水量（m³）', 'Water for one lift in m³')), 9.5, 'middle', 'var(--text)', 700); [0, 1, 2, 3].forEach(n => { const v = volumen(s.hub, n), y = 34 + n * 32, an2 = !s.hide && s.seen.includes(`w:${s.hub}:${n}`); g.tx(16, y + 13, fill(L3('{n} Becken', '{n} 个水池', '{n} basins'), { n }), 9, 'start', 'var(--text)', 600); if (an2) { g.rect(82, y, v / 60000 * 186, 18, `fill:${n === s.becken ? COL.blue : COL.grey}`); g.tx(88 + v / 60000 * 186, y + 13, zahl(v), 9.5, 'start', 'var(--text)', 700); } else g.tx(88, y + 13, '?', 10, 'start', COL.red, 700); });
  },
  build(s, k) {
    const be = k.mat(0xb9b4a8, { roughness: 0.9 }), gr = k.mat(0x8fb564, { roughness: 0.95 }), wa = () => k.glass(0x2f78bd, 0.6), Z = 0.17, ZB = -0.46;
    if (s.teil === 'fahrt') {
      k.box(1.7, 0.1, 2 * Z + 0.02, be, 0, 0.05, 0); k.box(0.85 - XT, YO - 0.18, 2 * Z, be, (0.85 + XT) / 2, 0.1 + (YO - 0.18) / 2, 0);
      k.box(0.85 - XT, 0.22, -Z - ZB, gr, -(0.85 + XT) / 2, 0.21, (ZB - Z) / 2); k.box(1.7 - (0.85 - XT), 0.46, -Z - ZB, gr, XT / 2 + 0.155 + 0.135 - 0.135 - 0.02 + 0.02, 0.33 - 0.02 + 0.02, (ZB - Z) / 2); k.box(1.7, 0.1, -Z - ZB, be, 0, 0.05, (ZB - Z) / 2);
      haus(k, 0.05, 0.56, -0.32, 1.5, 0xe8d9bc, 0x54687a); baum(k, 0.4, 0.56, -0.36, 1.4); baum(k, 0.6, 0.56, -0.28, 1.4); baum(k, -0.6, 0.32, -0.34, 1.4); haus(k, -0.45, 0.32, -0.3, 1.2);
      const u = k.box(0.85 - XT, YU - 0.1, 2 * Z, wa(), -(0.85 + XT) / 2, (YU + 0.1) / 2, 0), o = k.box(0.85 - XT, 0.1, 2 * Z, wa(), (0.85 + XT) / 2, YO - 0.05, 0); u.castShadow = o.castShadow = false;
      const c = k.box(2 * XT - 0.03, 1, 2 * Z, wa(), 0, 0.3, 0); c.castShadow = false;
      const tm = k.mat(0x3b5a4a, { metalness: 0.4, roughness: 0.5 }), T1 = k.box(0.024, 0.48, 2 * Z, tm, -XT, 0.34, 0), T2 = k.box(0.024, 0.2, 2 * Z, tm, XT, 0.48, 0);
      const S = new THREE.Group(), add = (geo, m, x, y, z) => { const q = new THREE.Mesh(geo, m); q.position.set(x, y, z); q.castShadow = q.receiveShadow = true; S.add(q); }; add(new THREE.BoxGeometry(0.34, 0.06, 0.15), k.mat(0x8d3b2a), 0, 0.005, 0); add(new THREE.BoxGeometry(0.06, 0.05, 0.11), k.mat(0xf2ede2), -0.12, 0.06, 0); [0, 1, 2].forEach(i => add(new THREE.BoxGeometry(0.06, 0.035, 0.12), k.mat([0xd9a441, 0x3f86c4, 0x5b9a6a][i]), -0.03 + i * 0.07, 0.05, 0)); k.dyn.add(S);
      k.label(V(-0.62, YU + 0.02, Z + 0.02), T(L3('Unterwasser', '下游水面', 'lower water'))); k.label(V(0.66, YO + 0.02, Z + 0.02), T(L3('Oberwasser', '上游水面', 'upper water'))); k.label(V(0, 0.13, Z + 0.02), T(L3('Schleusenkammer', '闸室', 'lock chamber')));
      const ziel = { p: s.pegel ? YO : YU, x: [-0.6, 0, 0.6][s.schiff], a: s.tu ? 1 : 0, b: s.to ? 1 : 0 }; if (!an) an = { ...ziel }; const setz = () => { c.scale.y = an.p - 0.1; c.position.y = (an.p + 0.1) / 2; T1.position.y = 0.34 + an.a * 0.36; T2.position.y = 0.48 + an.b * 0.24; const y = an.x < -XT ? YU : an.x > XT ? YO : an.p; S.position.set(an.x, y + 0.005, 0); }; setz(); return { ziel, setz };
    }
    const M = 0.021, H = s.hub * M, n = s.hide ? 0 : s.becken, y0 = 0.1; k.box(1.5, 0.08, 0.9, gr, 0, 0.04, 0); k.box(0.5, 0.02, 0.36, be, -0.35, 0.09, 0.05);
    [-0.13].forEach(z => k.box(0.5, H + 0.06, 0.02, be, -0.35, y0 + (H + 0.06) / 2, z - 0.01)); [-0.6, -0.1].forEach(x => k.box(0.02, H + 0.06, 0.36, be, x, y0 + (H + 0.06) / 2, 0.05)); const q = k.box(0.48, H, 0.34, wa(), -0.35, y0 + H / 2, 0.05); q.castShadow = false;
    const S = k.box(0.3, 0.035, 0.12, 0x8d3b2a, -0.35, y0 + H + 0.01, 0.05); k.box(0.05, 0.035, 0.09, 0xf2ede2, -0.46, y0 + H + 0.045, 0.05); k.label(V(-0.35, y0 + H + 0.06, 0.05), fill(L3('{h} m Hub', '提升 {h} m', '{h} m lift'), { h: s.hub }));
    for (let i = 0; i < n; i++) { const f = 1 / (n + 2), yb = y0 + H * f * (n - i), x = 0.08 + i * 0.24; k.box(0.22, Math.max(0.01, yb - 0.08), 0.34, be, x + 0.02, 0.08 + (yb - 0.08) / 2, 0.05); const b = k.box(0.2, H * f, 0.32, wa(), x + 0.02, yb + H * f / 2, 0.05); b.castShadow = false; k.box(0.22, H * f + 0.02, 0.012, be, x + 0.02, yb + H * f / 2 + 0.01, -0.115); k.rod(V(-0.1, yb + H * f / 2, 0.2), V(x - 0.08, yb + H * f / 2, 0.2), 0.009, 0x5a6b78); if (i === n - 1) k.label(V(x + 0.02, yb + H * f + 0.02, 0.1), T(L3('Sparbecken', '省水池', 'saving basin'))); }
    return null;
  },
  frame(s, dt, o) { if (!o.ziel || !an) return; const d = Math.min(dt, 0.1), geh = (k, v) => { const r = o.ziel[k] - an[k], m = v * d; an[k] += Math.abs(r) <= m ? r : Math.sign(r) * m; }; geh('a', 1.6); geh('b', 1.6); geh('p', 0.14); if (Math.abs(an.a - o.ziel.a) < 0.3 && Math.abs(an.b - o.ziel.b) < 0.3) geh('x', 0.4); o.setz(); }
};
window.Sims = window.Sims || {};
window.Sims.schleuse3d = makeSim({ modell });
