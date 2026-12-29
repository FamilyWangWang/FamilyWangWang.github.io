/* Titrating fruit juice with a standardised solution – lesson H-C06, built on mathe/idee/sims/kit3d.js (ES module).
   keys probe 'oxal' (10.0 mL oxalic acid 0.050 mol/L) | 'zitrone' (10.0 mL lemon juice diluted 1 : 10) | 'orange' (10.0 mL orange juice)
   v titrant used in mL (buttons ml, trop, neu). seen 'genau:<probe>' when the end point was hit within 0.2 mL. True titrant 0.0955 mol/L (first pink at 10.5 mL → 0.095) (label: 0.1). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { tisch, kolben, buerette, misch } from '../../../shared/labor3.js';
const C = 0.0955, N = { oxal: 1.0, zitrone: 0.75, orange: 1.5 }, ve = p => N[p] / C, GRUND = { oxal: 0xeef4f6, zitrone: 0xf4f0cf, orange: 0xf2c36b };
const NAME = { oxal: L3('Oxalsäure', '草酸', 'Oxalic acid'), zitrone: L3('Zitronensaft 1 : 10', '柠檬汁 1 : 10', 'Lemon juice 1 : 10'), orange: L3('Orangensaft', '橙汁', 'Orange juice') };
const lage = s => { const d = s.v - ve(s.probe); return d < -0.0001 ? 0 : d <= 0.2 ? 1 : 2; };
const farbe = s => { const q = lage(s), g = GRUND[s.probe]; return q === 0 ? g : misch(g, 0xe0268c, q === 1 ? 0.32 : 0.8); };
const dazu = x => s => { s.v = Math.min(25, Math.round((s.v + x) * 10) / 10); }, btn = (de, zh, en) => ({ t: 'btn', label: L3(de, zh, en) });
const modell = {
  cam: [V(0.35, 0.95, 2.3), V(0, 0.53, 0)], schem: L3('Verbrauchte Natronlauge in mL', '消耗的氢氧化钠溶液（mL）', 'Sodium hydroxide solution used in mL'),
  init: { probe: 'oxal', v: 0 },
  ctl: { probe: { t: 'seg', label: L3('Im Kolben', '锥形瓶中', 'In the flask'), opts: Object.keys(NAME).map(p => [p, NAME[p]]), many: true, on: s => { s.v = 0; } }, ml: btn('+ 1 mL', '+ 1 mL', '+ 1 mL'), trop: btn('+ 2 Tropfen (0,1 mL)', '+ 2 滴（0.1 mL）', '+ 2 drops (0.1 mL)'), neu: btn('Neue Probe', '重新取样', 'New sample') },
  act: { ml: dazu(1), trop: dazu(0.1), neu: s => { s.v = 0; } },
  see: s => (!s.hide && lage(s) === 1 ? ['genau:' + s.probe] : []),
  ro: s => fill(L3('Verbrauch: {v} mL · {q}', '消耗：{v} mL · {q}', 'Used: {v} mL · {q}'), { v: nz(s.v, 1), q: T([L3('noch farblos', '还没有变粉', 'no pink yet'), L3('zartrosa: Endpunkt!', '淡粉色：终点！', 'pale pink: end point!'), L3('kräftig pink: zu viel!', '深粉色：过量了！', 'deep pink: too much!')][lage(s)]) }),
  draw(s, g) {
    const X = v => 24 + v * 11.6; g.line(X(0), 120, X(25), 120, 'stroke:var(--text);stroke-width:1.2'); for (let i = 0; i <= 25; i++) { g.line(X(i), 120, X(i), i % 5 ? 116 : 111, 'stroke:var(--text);stroke-width:1'); if (i % 5 === 0) g.tx(X(i), 136, String(i), 10, 'middle', 'var(--text)', 600); }
    if (s.hide) return; const q = lage(s); g.rect(X(0), 66, X(s.v) - X(0), 34, 'fill:' + ['#9fb6bf', '#eba2c8', '#d8287f'][q]); g.tx(Math.min(X(s.v) + 6, 270), 88, nz(s.v, 1) + ' mL', 13, 'start', 'var(--text)', 700); g.tx(24, 44, T(NAME[s.probe]), 12, 'start', 'var(--text)', 700);
  },
  build(s, k) {
    tisch(k, 1.7, 0.9); buerette(k, 0, 0.5, 0, 1 - (s.hide ? 0 : s.v) / 30); kolben(k, 0, 0.02, 0, 0.17, 0.34, 0.4 + s.v * 0.006, s.hide ? GRUND[s.probe] : farbe(s)); k.box(0.42, 0.02, 0.42, 0xf7f7f4, 0, 0.004, 0);
    k.label(V(-0.25, 0.85, 0), T(L3('Natronlauge', '氢氧化钠溶液', 'sodium hydroxide'))); k.label(V(-0.3, 0.2, 0), T(NAME[s.probe]));
    const frucht = s.probe === 'zitrone' ? 0xf0d83a : s.probe === 'orange' ? 0xec8a1e : 0; if (frucht) { const b = k.ball(0.09, frucht, -0.58, 0.09, 0.1); if (s.probe === 'zitrone') b.scale.set(1.3, 0.95, 0.95); const h = k.cyl(0.085, 0.05, frucht, -0.42, 0.03, 0.25, 32); const f = k.cyl(0.076, 0.052, misch(frucht, 0xffffff, 0.45), -0.42, 0.031, 0.25, 32); h.castShadow = f.castShadow = true; } else { k.cyl(0.07, 0.2, 0xf4f1e8, -0.5, 0.1, 0.05, 32); k.cyl(0.045, 0.05, 0x33414a, -0.5, 0.225, 0.05, 24); }
    const t = k.ball(0.011, k.glass(0xd9eef5, 0.9), 0, 0.4, 0); return { t, y: 0.4 };
  },
  frame(s, dt, f) { if (s.hide || s.v <= 0) { f.t.visible = false; return; } f.y -= dt * 0.35; if (f.y < 0.2) f.y = 0.4; f.t.position.y = f.y; }
};
window.Sims = window.Sims || {};
window.Sims.saft3d = makeSim({ modell });
