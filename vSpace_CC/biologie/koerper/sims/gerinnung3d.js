/* Blood clotting – lesson Y-C10, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'wunde' (cut-open vessel with a wound) | 'faktor' (factor VIII and clotting time)
   wunde:  zeit 0…4 = before, 5 s, 1 min, 8 min, 10 days; blut 'g' healthy | 'b' haemophilia (platelet plug yes, fibrin net no)      seen 'w:<zeit>:<g|b>'
   faktor: stufe 0…4 = 1, 5, 25, 50, 100 % factor VIII; time until the sample clots 90, 60, 40, 33, 30 s (rounded model values)      seen 'f:<stufe>'
   Registers window.Sims.gerinnung3d(init). */
import { THREE, T, L3, V, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x;
export const FA = [1, 5, 25, 50, 100], SEK = [90, 60, 40, 33, 30];
const ZT = [L3('vor dem Schnitt', '划伤之前', 'before the cut'), L3('nach 5 Sekunden', '5 秒后', 'after 5 seconds'), L3('nach 1 Minute', '1 分钟后', 'after 1 minute'), L3('nach 8 Minuten', '8 分钟后', 'after 8 minutes'), L3('nach 10 Tagen', '10 天后', 'after 10 days')];
const TX = { g: [L3('Das Blut fließt im Gefäß.', '血液在血管里流动。', 'Blood flows inside the vessel.'), L3('Blut läuft heraus. Das Gefäß zieht sich zusammen.', '血流出来，血管收缩。', 'Blood runs out. The vessel narrows.'), L3('Blutplättchen kleben das Loch zu.', '血小板粘住伤口。', 'Platelets plug the hole.'), L3('Fäden aus Fibrin halten den Pfropf fest.', '纤维蛋白丝把血栓固定住。', 'Threads of fibrin hold the plug in place.'), L3('Neue Zellen haben die Wunde geschlossen.', '新细胞已把伤口封好。', 'New cells have closed the wound.')] };
TX.b = [TX.g[0], TX.g[1], TX.g[2], L3('Kein Netz: Der Pfropf löst sich, es blutet wieder.', '没有纤维网：血小板塞松脱，又出血了。', 'No net: the plug comes loose, it bleeds again.'), L3('Ohne Behandlung reißt die Wunde immer wieder auf.', '不治疗的话，伤口会一再裂开。', 'Without treatment the wound keeps opening again.')]; let uhr = 0;
const modell = {
  cam: [V(0.35, 0.85, 1.95), V(0, 0.42, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'wunde', zeit: 0, blut: 'g', stufe: 4 },
  ctl: {
    zeit: { t: 'sl', min: 0, max: 4, step: 1, fmt: v => T(ZT[v]), label: L3('Zeit', '时间', 'Time'), vis: w('wunde') },
    blut: { t: 'seg', label: L3('Blut', '血液', 'Blood'), opts: [['g', L3('gesund', '健康', 'healthy')], ['b', L3('Bluterkrankheit', '血友病', 'haemophilia')]], vis: w('wunde') },
    stufe: { t: 'sl', min: 0, max: 4, step: 1, fmt: v => FA[v] + ' %', label: L3('Gerinnungsfaktor VIII', '第八凝血因子', 'Clotting factor VIII'), vis: w('faktor') }
  },
  see: s => (s.hide ? [] : s.teil === 'wunde' ? [`w:${s.zeit}:${s.blut}`] : ['f:' + s.stufe]),
  ro: s => (s.teil === 'wunde' ? T(TX[s.blut][s.zeit]) : fill(L3('Die Probe gerinnt nach etwa {t} Sekunden.', '血样约 {t} 秒后凝固。', 'The sample clots after about {t} seconds.'), { t: SEK[s.stufe] })),
  draw(s, g) {
    if (s.teil === 'faktor') { const A = g.axes({ x0: 0, x1: 100, y0: 0, y1: 100, xs: [25, 50, 75, 100], ys: [0, 25, 50, 75, 100], xl: '', l: 36, t: 28, b: 146 }); g.tx(180, 14, T(L3('Sekunden bis zum Gerinnen', '凝固所需的秒数', 'Seconds until clotting')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 172, T(L3('Faktor VIII in % des Normalwerts', '第八因子占正常值的 %', 'factor VIII in % of normal')), 9, 'end'); if (!s.hide) s.seen.filter(x => x[0] === 'f').forEach(x => A.dot(FA[+x.slice(2)], SEK[+x.slice(2)], COL.red, 4.5)); return; }
    g.tx(170, 16, T(L3('Die Schritte nacheinander', '一步接一步', 'The steps one after another')), 9.5, 'middle', 'var(--text)', 700); [L3('Gefäß wird eng', '血管收缩', 'vessel narrows'), L3('Plättchen verkleben', '血小板黏合', 'platelets stick'), L3('Fibrinnetz', '纤维蛋白网', 'fibrin net'), L3('neue Haut', '新皮肤', 'new skin')].forEach((n, i) => { const y = 34 + i * 34, da = !s.hide && s.zeit > i, no = da && s.blut === 'b' && i > 1; g.rect(70, y, 200, 24, `rx:5;fill:${s.hide && i > 0 ? 'none' : no ? COL.red : da ? COL.green : 'none'};stroke:var(--line)`); g.tx(170, y + 16, s.hide && i > 0 ? '?' : (no ? '✗ ' : da ? '✓ ' : '') + T(n), 10, 'middle', da ? '#fff' : 'var(--text)', 600); });
  },
  build(s, k) {
    if (s.teil === 'faktor') {
      const n = s.hide ? -1 : s.stufe, X = -0.62; k.box(0.34, 0.05, 0.3, 0x8a6a44, X, 0.025, 0); k.cyl(0.085, 0.56, k.glass(0xdfeef5, 0.35), X, 0.36, 0); k.cyl(0.075, 0.36, n < 0 ? 0x9c2f2a : 0xa8322c, X, 0.27, 0); k.label(V(X, 0.66, 0), n < 0 ? '?' : FA[n] + ' %');
      if (n >= 0) for (let i = 0; i < 5 + n * 5; i++) { const a = i * 2.4, b = a + 1.7; k.rod(V(X + 0.079 * Math.cos(a), 0.12 + (i * 7 % 23) / 23 * 0.3, 0.079 * Math.sin(a)), V(X + 0.079 * Math.cos(b), 0.12 + (i * 11 % 23) / 23 * 0.3, 0.079 * Math.sin(b)), 0.0035, 0xf3e3c0); }
      FA.forEach((f, i) => { const x = -0.18 + i * 0.22; k.box(0.17, 0.02, 0.22, 0x9aa7ae, x, 0.01, 0); k.label(V(x, -0.03, 0.17), f + ' %'); if (!s.hide && s.seen.concat('f:' + s.stufe).includes('f:' + i)) { const h = SEK[i] * 0.0075; k.box(0.12, h, 0.12, i === s.stufe ? 0xc44832 : 0xd9a79c, x, 0.02 + h / 2, 0); k.label(V(x, h + 0.03, 0), SEK[i] + ' s'); } }); return null;
    }
    const z = s.hide ? 1 : s.zeit, bl = s.blut === 'b', offen = z >= 1 && (z < 4 || bl), eng = z === 1 || z === 2 ? 0.84 : 1, R = 0.23 * eng, Y = 0.36, LX = 0.85, hb = 0.09;
    const wand = k.mat(0xc96a5c, { side: THREE.DoubleSide, roughness: 0.6 }), inn = k.mat(0xe9a79a, { side: THREE.DoubleSide, roughness: 0.6 }), rohr = (a, b, r, m, t0, tl) => { const o = k.add(new THREE.CylinderGeometry(r, r, b - a, 40, 1, true, t0, tl), m, (a + b) / 2, Y, 0); o.rotation.z = Math.PI / 2; return o; };
    // the front half is cut away; around the wound the top is missing as well
    const T0 = Math.PI / 2; [[R + 0.03, wand], [R, inn]].forEach(([r, m]) => { if (!offen) rohr(-LX, LX, r, m, T0, Math.PI); else { rohr(-LX, -hb, r, m, T0, Math.PI); rohr(hb, LX, r, m, T0, Math.PI); rohr(-hb, hb, r, m, T0, Math.PI); } });
    const haut = (a, b, c = 0xe9bf9c) => k.box(b - a, 0.09, 0.42, k.mat(c, { roughness: 0.85 }), (a + b) / 2, Y + 0.23 + 0.075, -0.2), gew = (a, b) => k.box(b - a, 0.03, 0.42, 0xeab3a4, (a + b) / 2, Y + 0.245, -0.2); if (offen) { haut(-LX, -hb); haut(hb, LX); gew(-LX, -hb); gew(hb, LX); } else { haut(-LX, LX); gew(-LX, LX); if (z === 4) k.box(0.2, 0.012, 0.42, 0xf3cdb4, 0, Y + 0.355, -0.2); }
    k.label(V(0.6, Y + 0.36, 0), T(L3('Haut', '皮肤', 'skin'))); k.label(V(-0.62, Y - R - 0.07, 0.05), T(L3('Blutgefäß', '血管', 'blood vessel')));
    const zellen = [], rot = k.mat(0xc0302a, { roughness: 0.5 }), gR = new THREE.TorusGeometry(0.026, 0.013, 10, 18); for (let i = 0; i < 34; i++) { const a = Math.PI * (0.5 + ((i * 17) % 34) / 33), r = R * 0.72 * Math.sqrt(((i * 11) % 34 + 1) / 34), o = k.add(gR.clone(), rot, 0, 0, 0); o.rotation.set(i, i * 1.3, 0); zellen.push([o, i / 34, Y + r * Math.sin(a), -Math.abs(r * Math.cos(a)) + 0.02]); }
    const top = Y + R, raus = [], blutet = z === 1 || (bl && z === 3) || (bl && z === 4) ? 1 : 0; if (blutet) for (let i = 0; i < 12; i++) { const o = k.add(gR.clone(), rot, 0, 0, 0); raus.push([o, i / 12, (i * 7 % 12) / 12 - 0.5]); } if (blutet) { const p = k.ball(0.13, k.glass(0xb0201c, 0.75), 0.03, Y + 0.355, -0.12); p.scale.set(1.5, 0.35, 1.3); }
    const pl = k.mat(0xf0d9a0, { roughness: 0.6 }), nP = z === 2 ? 46 : z === 3 ? (bl ? 14 : 46) : z === 4 && bl ? 10 : 10; for (let i = 0; i < nP; i++) { const im = z === 2 || z === 3 || (z === 4 && bl), a = i * 2.4, r = Math.sqrt((i + 0.5) / 46), o = im ? k.ball(0.019, pl, hb * 0.95 * r * Math.cos(a), top - 0.03 + ((i * 7) % 10) / 10 * 0.17, -0.09 + 0.1 * r * Math.sin(a)) : k.ball(0.014, pl, -0.7 + 0.15 * i, Y + 0.08 * Math.sin(i * 2), -0.02); o.scale.y = 0.6; }
    if (z === 2 || (z === 3 && !bl)) k.label(V(-0.05, Y + 0.42, 0), T(L3('Blutplättchen', '血小板', 'platelets')));
    if (z === 3 && !bl) { for (let i = 0; i < 30; i++) { const a = i * 2.1, b = a + 2.4 + (i % 3) * 0.3, q = 0.13; k.rod(V(q * Math.cos(a), top - 0.04 + (i * 5 % 13) / 13 * 0.2, 0.0 + 0.05 * Math.sin(a)), V(q * Math.cos(b), top - 0.04 + (i * 8 % 13) / 13 * 0.2, 0.03 + 0.05 * Math.sin(b)), 0.0045, 0xfdf6e3); } k.label(V(0.2, Y + 0.2, 0.05), T(L3('Fibrinfäden', '纤维蛋白丝', 'fibrin threads'))); }
    return { zellen, raus, top };
  },
  frame(s, dt, o) { uhr += Math.min(dt, 0.1); if (!o.zellen) return; o.zellen.forEach(([m, p, y, z]) => { m.position.set(-0.84 + 1.68 * ((p + uhr * 0.09) % 1), y, z); }); o.raus.forEach(([m, p, q]) => { const u = (p + uhr * 0.22) % 1; m.position.set(q * 0.12 + q * 0.3 * Math.max(0, u - 0.6), o.top - 0.1 + 0.28 * Math.min(1, u / 0.7) - 0.06 * Math.max(0, u - 0.7), -0.06 + 0.1 * u); }); }
};
window.Sims = window.Sims || {};
window.Sims.gerinnung3d = makeSim({ modell });
