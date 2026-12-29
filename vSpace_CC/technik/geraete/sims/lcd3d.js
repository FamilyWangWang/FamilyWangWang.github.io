/* LCD – lesson TG-C01, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'pixel' (kristall crystals between the filters; U 0…5 V) | 'brille' (w 0…90° angle of polarising sunglasses in front of the display) | 'strom' (art 'lcd' | 'oled', bild 'schwarz' | 'weiss')
   seen 'p:<0|1>:<U>' · 'w:<w>' · 's:<art>:<bild>'      numbers from technik/shared/geraete.js
   Registers window.Sims.lcd3d(init). */
import { T, L3, V, COL, fill, nz, makeSim, THREE } from '../../../mathe/idee/sims/kit3d.js';
import { gruppe, hinein, pfeil } from '../../shared/teile.js';
import * as G from '../../shared/geraete.js';
const w = x => s => s.teil === x, pr = x => `${nz(Math.round(x * 100), 0)} %`, licht = s => (s.teil === 'pixel' ? G.lcd(s.U, s.kristall) : G.brille(s.w)), PI = Math.PI;
const modell = {
  cam: [V(1.35, 0.75, 1.55), V(0, 0.42, 0)], schem: s => (s.teil === 'pixel' ? L3('Helligkeit des Bildpunkts', '像素的亮度', 'Brightness of the pixel') : s.teil === 'brille' ? L3('Licht hinter der Brille', '透过眼镜的光', 'Light behind the glasses') : L3('Leistung des Bildschirms', '屏幕的功率', 'Power of the display')),
  init: { teil: 'pixel', kristall: true, U: 0, w: 0, art: 'lcd', bild: 'weiss' },
  ctl: { kristall: { t: 'tog', label: L3('Flüssigkristalle zwischen den Filtern', '滤光片之间有液晶', 'Liquid crystals between the filters'), vis: w('pixel') }, U: { t: 'sl', min: 0, max: 5, step: 0.5, fmt: v => `${nz(v, 1)} V`, label: L3('Spannung', '电压', 'Voltage'), vis: s => s.teil === 'pixel' && s.kristall }, w: { t: 'sl', min: 0, max: 90, step: 15, fmt: v => `${v}°`, label: L3('Brille gedreht um', '眼镜转过', 'Glasses turned by'), vis: w('brille') }, art: { t: 'seg', label: L3('Bildschirm', '屏幕', 'Display'), opts: [['lcd', 'LCD'], ['oled', 'OLED']], vis: w('strom') }, bild: { t: 'seg', label: L3('Bild', '画面', 'Picture'), opts: [['weiss', L3('ganz weiß', '全白', 'all white')], ['schwarz', L3('ganz schwarz', '全黑', 'all black')]], vis: w('strom') } },
  see: s => (s.hide ? [] : [s.teil === 'pixel' ? `p:${s.kristall ? 1 : 0}:${s.U}` : s.teil === 'brille' ? 'w:' + s.w : `s:${s.art}:${s.bild}`]),
  ro: s => (s.teil === 'strom' ? fill(L3('Leistung: {p} W', '功率：{p} W', 'Power: {p} W'), { p: nz(G.BILD[s.art][s.bild], 1) }) : fill(L3('Durchgelassenes Licht: {p}', '透过的光：{p}', 'Light let through: {p}'), { p: pr(licht(s)) })),
  draw(s, g) {
    if (s.teil === 'strom') { [['lcd', 'weiss'], ['lcd', 'schwarz'], ['oled', 'weiss'], ['oled', 'schwarz']].forEach(([a, b], i) => { const y = 16 + i * 38, an = s.art === a && s.bild === b; g.tx(112, y + 14, `${a.toUpperCase()}, ${T(b === 'weiss' ? L3('weiß', '白', 'white') : L3('schwarz', '黑', 'black'))}`, 10, 'end', 'var(--text)', an ? 700 : 500); if (an && s.hide) { g.tx(130, y + 15, '?', 13, 'start', COL.red, 700); return; } if (!an && !s.seen.includes(`s:${a}:${b}`)) return; const P = G.BILD[a][b]; g.rect(120, y, P * 62, 18, `fill:${a === 'lcd' ? COL.blue : COL.violet};fill-opacity:${an ? 1 : 0.5}`); g.tx(126 + P * 62, y + 14, `${nz(P, 1)} W`, 10, 'start', 'var(--text)', 700); }); return; }
    if (s.hide) { g.tx(170, 100, '?', 30, 'middle', COL.red, 700); return; } const L = licht(s), c = Math.round(18 + 237 * L);
    if (s.teil === 'pixel' && s.kristall) { const a = g.axes({ x0: 0, x1: 5, y0: 0, y1: 100, xs: [0, 1, 2, 3, 4, 5], ys: [0, 50, 100], xl: 'V', yl: '%', r: 236 }); a.fn(u => 100 * G.lcd(u), COL.blue, 2.4); a.dot(s.U, 100 * L, COL.red, 4); g.rect(258, 50, 62, 62, `fill:rgb(${c},${c},${c});stroke:var(--text);stroke-width:1.5`); return; }
    if (s.teil === 'brille') { const a = g.axes({ x0: 0, x1: 90, y0: 0, y1: 100, xs: [0, 30, 60, 90], ys: [0, 50, 100], xl: '°', yl: '%', r: 236 }); s.seen.filter(x => x[0] === 'w').forEach(x => { const q = +x.slice(2); a.dot(q, 100 * G.brille(q), COL.blue, 3); }); a.dot(s.w, 100 * L, COL.red, 4); g.rect(258, 50, 62, 62, `fill:rgb(${c},${c},${c});stroke:var(--text);stroke-width:1.5`); return; }
    g.rect(130, 40, 80, 80, `fill:rgb(${c},${c},${c});stroke:var(--text);stroke-width:1.5`);
  },
  build(s, k) {
    k.box(1.7, 0.02, 0.8, 0x8b9198, 0, 0.01, 0);
    if (s.teil === 'strom') { const S = s.bild === 'weiss' ? 1 : 0, sch = (z, c, e, op = 1) => k.box(0.42, 0.74, 0.016, k.mat(c, { emissive: c, emissiveIntensity: e, transparent: op < 1, opacity: op }), 0, 0.42, z), g = gruppe(k, 0, 0, 0); g.rotation.y = 0.35; const L = s.art === 'lcd' ? [sch(-0.22, 0xfff6dc, 0.9), sch(-0.06, 0x39444d, 0, 0.75), sch(0.06, 0x6f9bb0, 0, 0.5), sch(0.18, S && !s.hide ? 0xf6f8fa : 0x0c0e10, S ? 0.6 : 0)] : [sch(0.0, S && !s.hide ? 0xf6f8fa : 0x0c0e10, S ? 0.8 : 0)]; hinein(g, L); if (s.art === 'lcd') k.label(V(-0.42, 0.84, -0.12), T(L3('Rücklicht', '背光', 'backlight'))); k.label(V(0.4, 0.84, 0.1), s.hide ? '?' : `${nz(G.BILD[s.art][s.bild], 1)} W`); return null; }
    const gitter = (x, dreh, c, lab) => { const g = gruppe(k, x, 0.42, 0); hinein(g, k.box(0.012, 0.56, 0.56, k.glass(c, 0.28), 0, 0, 0), [...Array(9)].map((_, i) => k.box(0.014, 0.56, 0.008, 0x2b3238, 0, 0, -0.24 + i * 0.06))); g.rotation.x = dreh; if (lab) k.label(V(x, 0.8, 0), T(lab)); return g; }, welle = (x0, x1, wa, we, st, c = 0xf2b21c) => { const n = Math.max(2, Math.round((x1 - x0) / 0.055)); for (let i = 0; i <= n; i++) { const u = i / n, a = wa + (we - wa) * u, L = 0.13 * st; if (L < 0.012) continue; const d = V(0, Math.cos(a) * L, Math.sin(a) * L), p = V(x0 + (x1 - x0) * u, 0.42, 0); k.rod(p.clone().sub(d), p.clone().add(d), 0.006, k.mat(c, { emissive: c, emissiveIntensity: 0.45 })); } };
    if (s.teil === 'pixel') {
      const L = licht(s), tw = s.kristall ? Math.max(0, Math.min(1, L)) : 0; k.box(0.05, 0.6, 0.6, k.mat(0xfff3cf, { emissive: 0xfff3cf, emissiveIntensity: 0.8 }), -0.78, 0.42, 0); gitter(-0.5, 0, 0x9fb6c4, L3('Filter 1', '滤光片 1', 'filter 1')); gitter(0.42, PI / 2, 0x9fb6c4, L3('Filter 2', '滤光片 2', 'filter 2')); if (!s.hide) { welle(-0.42, 0.34, 0, tw * PI / 2, 1); welle(0.5, 0.68, PI / 2, PI / 2, Math.sqrt(L)); }
      if (s.kristall) for (let i = 0; i < 7; i++) for (let j = -1; j <= 1; j += 2) { const u = i / 6, a = u * PI / 2, st = s.hide ? 0 : 1 - tw, o = k.add(new THREE.CapsuleGeometry(0.014, 0.085, 6, 10), 0x3f9f8f, -0.36 + i * 0.106, 0.42 + 0.19 * j, 0.0), d = V(st, (1 - st) * Math.cos(a), (1 - st) * Math.sin(a)).normalize(); o.quaternion.setFromUnitVectors(V(0, 1, 0), d); }
      const c = s.hide ? 0x777777 : new THREE.Color().setScalar(0.03 + 0.97 * L); k.box(0.02, 0.5, 0.5, k.mat(c, { emissive: c, emissiveIntensity: 0.7 }), 0.76, 0.42, 0); if (s.hide) k.label(V(0.76, 0.8, 0), '?'); return null;
    }
    k.box(0.05, 0.5, 0.74, k.mat(0xf4f6f8, { emissive: 0xe8eef4, emissiveIntensity: 0.75 }), -0.6, 0.42, 0); k.box(0.045, 0.56, 0.8, 0x23292f, -0.63, 0.42, 0); const L = licht(s); if (!s.hide) { welle(-0.5, 0.08, 0, 0, 1); welle(0.26, 0.66, s.w * PI / 180, s.w * PI / 180, Math.sqrt(L)); }
    gitter(0.17, s.w * PI / 180, 0x8fa07a, L3('Sonnenbrille', '太阳镜', 'sunglasses')); const c = s.hide ? 0x777777 : new THREE.Color().setScalar(0.03 + 0.97 * L); k.box(0.02, 0.4, 0.4, k.mat(c, { emissive: c, emissiveIntensity: 0.7 }), 0.76, 0.42, 0); if (s.hide) k.label(V(0.76, 0.8, 0), '?'); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.lcd3d = makeSim({ modell });
