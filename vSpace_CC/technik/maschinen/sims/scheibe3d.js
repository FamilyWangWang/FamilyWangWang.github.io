/* Bicycle disc brake – lesson TM-C11, built on mathe/idee/sims/kit3d.js (ES module).
   model: brake lever 5 : 1, pistons 0.8 cm² and 4 cm², two pads, friction 0.4, pads grip 10 mm inside the edge of the disc, wheel radius 350 mm.
   air bubble V at 1 bar: the lever piston has 0.8 cm³ of stroke, the pads need 0.3 cm³; the rest compresses the bubble at constant temperature (hand force 40 N).
   heat: 80 kg, one disc of 150 g steel (0.5 kJ per kg and K), no cooling during the stop.
   keys teil 'kraft' (d 140 | 160 | 180 | 200 mm, F 20 … 80 N) | 'luft' (b 0 | 2 | 4 | 6 tenths of a cm³) | 'warm' (v 18 | 36 | 54 | 72 km/h)
   seen 'd:<d>:<F>' · 'b:<b>' · 'v:<v>'. Registers window.Sims.scheibe3d(init). */
import { T, L3, V, COL, THREE, fill, nz, makeSim } from '../../../mathe/idee/sims/kit3d.js';
import { gruppe, hinein } from '../../shared/teile.js';
const w = x => s => s.teil === x, klotz = F => F * 25, reib = F => 0.8 * klotz(F), strasse = (d, F) => reib(F) * (d / 2 - 10) / 350;
/** lever way at the grip in mm (at most 50) and force of one pad in N, for 40 N at the lever */
const luft = b => { const B = b / 10, p = 25, weg = 0.3 + B * (1 - 1 / (1 + p)); if (weg <= 0.8) return { weg: weg / 0.8 * 50, N: 1000, hart: true }; const pa = B / (B - 0.5); return { weg: 50, N: (pa - 1) * 10 * 4, hart: false }; };
const joule = v => 40 * (v / 3.6) ** 2, kelvin = v => joule(v) / 75, V0 = [18, 36, 54, 72];
const modell = {
  cam: [V(0.55, 1.1, 3.15), V(0, 0.83, 0)], schem: s => ({ kraft: L3('Von der Hand bis zur Straße', '从手到路面', 'From the hand to the road'), luft: L3('Hebelweg und Kraft am Belag', '手柄行程与刹车片的力', 'Lever travel and pad force'), warm: L3('Erwärmung der Scheibe', '刹车盘升温', 'Warming of the disc') })[s.teil], init: { teil: 'kraft', d: 160, F: 40, b: 0, v: 36 },
  ctl: {
    d: { t: 'seg', label: L3('Durchmesser der Scheibe', '刹车盘直径', 'Diameter of the disc'), opts: [140, 160, 180, 200].map(x => [x, x + ' mm']), vis: w('kraft') }, F: { t: 'sl', min: 20, max: 80, step: 10, fmt: v => nz(v) + ' N', label: L3('Kraft am Bremshebel', '捏刹车的力', 'Force at the brake lever'), vis: w('kraft') },
    b: { t: 'seg', label: L3('Luftblase in der Leitung', '油管里的气泡', 'Air bubble in the hose'), opts: [0, 2, 4, 6].map(x => [x, L3(`${nz(x / 10, 1)} cm³`.replace('.', ','), `${x / 10} cm³`, `${x / 10} cm³`)]), vis: w('luft') },
    v: { t: 'seg', label: L3('Vollbremsung aus', '急刹前的速度', 'Emergency stop from'), opts: V0.map(x => [x, x + ' km/h']), vis: w('warm') }
  },
  see: s => (s.hide ? [] : [s.teil === 'kraft' ? `d:${s.d}:${s.F}` : s.teil === 'luft' ? 'b:' + s.b : 'v:' + s.v]),
  ro(s) {
    if (s.teil === 'kraft') return fill(L3('Belag je {n} N, Reibung {r} N, an der Straße {f} N.', '每片 {n} N，摩擦力 {r} N，路面处 {f} N。', 'Each pad {n} N, friction {r} N, at the road {f} N.'), { n: nz(klotz(s.F)), r: nz(reib(s.F)), f: nz(strasse(s.d, s.F), 0) });
    if (s.teil === 'luft') { const l = luft(s.b); return fill(l.hart ? L3('Hebelweg {w} mm, jeder Belag drückt mit {n} N.', '手柄行程 {w} mm，每片压力 {n} N。', 'Lever travel {w} mm, each pad presses with {n} N.') : L3('Der Hebel liegt am Lenker an! Jeder Belag drückt nur mit {n} N.', '手柄碰到了车把！每片压力只有 {n} N。', 'The lever touches the handlebar! Each pad presses with only {n} N.'), { w: nz(l.weg, 0), n: nz(l.N, 0) }); }
    return fill(L3('{e} kJ werden zu Wärme: Die Scheibe wird {t} °C heißer.', '{e} kJ 变成热：刹车盘升温 {t} °C。', '{e} kJ become heat: the disc gets {t} °C hotter.'), { e: nz(joule(s.v) / 1000, 1), t: nz(kelvin(s.v), 0) });
  },
  draw(s, g) {
    if (s.teil === 'kraft') { const R = [[L3('Hand', '手', 'Hand'), s.F], [L3('Kolben am Hebel', '手柄处活塞', 'Piston at the lever'), s.F * 5], [L3('jeder Belag', '每个刹车片', 'each pad'), klotz(s.F)], [L3('Reibung an der Scheibe', '盘上的摩擦力', 'Friction on the disc'), reib(s.F)], [L3('Bremskraft an der Straße', '路面制动力', 'Braking force at the road'), strasse(s.d, s.F)]]; R.forEach(([t, v], i) => { const y = 14 + i * 33, x0 = 150, q = i === 4 && s.hide; g.tx(x0 - 6, y + 14, T(t), 10, 'end', 'var(--text)', 600); if (q) { g.tx(x0 + 14, y + 18, '?', 22, 'middle', COL.red, 700); return; } const L = v / 2000 * 130; g.rect(x0, y, Math.max(L, 1.5), 20, 'fill:' + (i === 4 ? COL.red : COL.blue)); g.tx(x0 + L + 5, y + 14, nz(v, 0) + ' N', 10, 'start', 'var(--text)', 700); }); return; }
    if (s.teil === 'luft') { const l = luft(s.b); [[L3('Hebelweg', '手柄行程', 'Lever travel'), l.weg, 50, ' mm', COL.gold], [L3('Kraft am Belag', '刹车片的力', 'Force at the pad'), l.N, 1000, ' N', COL.blue]].forEach(([t, v, m, u, c], i) => { const y = 42 + i * 64; g.tx(40, y - 8, T(t), 11, 'start', 'var(--text)', 700); g.rect(40, y, 200, 24, 'fill:none;stroke:var(--line)'); if (s.hide) { g.tx(140, y + 20, '?', 22, 'middle', COL.red, 700); return; } g.rect(40, y, 200 * v / m, 24, 'fill:' + c); g.tx(248, y + 17, nz(v, 0) + u, 12, 'start', 'var(--text)', 700); }); g.tx(240, 34, T(L3('Lenker', '车把', 'handlebar')), 10, 'end'); return; }
    g.line(40, 146, 324, 146, 'stroke:var(--text);stroke-width:1.2'); V0.forEach((v, i) => { const x = 52 + i * 70, da = v === s.v, h = kelvin(v) * 0.55; g.tx(x + 22, 160, v + ' km/h', 10, 'middle', 'var(--text)', da ? 700 : 500); if (da && s.hide) { g.tx(x + 22, 110, '?', 24, 'middle', COL.red, 700); return; } if (!da && !s.seen.includes('v:' + v) && !(s.hide && v === 36)) return; g.rect(x, 146 - h, 44, h, `fill:${da ? COL.red : COL.grey};opacity:${da ? 1 : 0.5}`); g.tx(x + 22, 140 - h, '+' + nz(kelvin(v), 0) + ' °C', 11, 'middle', 'var(--text)', 700); });
  },
  build(s, k) {
    k.box(2.6, 0.04, 1.2, 0x8f8a80, 0, 0, 0);
    if (s.teil === 'luft') {
      const l = luft(s.b), hid = s.hide, weg = hid ? 0 : l.weg, oil = k.mat(0xd9a33c, { transparent: true, opacity: 0.75 }), G = gruppe(k, -0.62, 1.22, 0); k.rod(V(-1.15, 1.02, 0), V(-0.3, 1.02, 0), 0.05, 0x24282c); hinein(G, k.rod(V(0, 0, 0), V(-0.55, 0.03, 0), 0.025, 0xc0c8ce)); G.rotation.z = weg / 50 * 0.27; k.ball(0.04, 0x6d757d, -0.62, 1.22, 0);
      const M = k.cyl(0.085, 0.42, k.glass(0xcfe4ee, 0.3), -0.27, 1.22, 0); M.rotation.z = Math.PI / 2; const px = -0.46 + weg / 50 * 0.26; k.rod(V(-0.6, 1.22, 0), V(px, 1.22, 0), 0.018, 0x6d757d); k.rod(V(px, 1.22, 0), V(px + 0.04, 1.22, 0), 0.08, 0x6d757d); k.rod(V(px + 0.04, 1.22, 0), V(-0.07, 1.22, 0), 0.075, oil);
      const sch = [V(-0.06, 1.22, 0), V(0.15, 1.2, 0), V(0.35, 1.02, 0), V(0.42, 0.8, 0), V(0.42, 0.62, 0)]; k.tube(sch, 0.035, oil); if (s.b) { const f = hid ? 1 : l.hart ? 1 / 26 : 0.5 / 3, r = 0.075 * Math.cbrt(s.b * f) + 0.012; k.ball(r, 0xffffff, 0.2, 1.17, 0.03); k.label(V(0.3, 1.3, 0), T(L3('Luft', '空气', 'air'))); }
      k.box(0.62, 0.3, 0.3, k.glass(0xcfe4ee, 0.25), 0.42, 0.5, 0); const q = hid ? 0 : 0.03; [-1, 1].forEach(v => { k.rod(V(0.42 + v * 0.3, 0.5, 0), V(0.42 + v * (0.15 - q), 0.5, 0), 0.11, oil); k.rod(V(0.42 + v * (0.15 - q), 0.5, 0), V(0.42 + v * (0.09 - q), 0.5, 0), 0.11, 0x6d757d); k.box(0.045, 0.24, 0.24, 0x8b4a2f, 0.42 + v * (0.065 - q), 0.5, 0); }); k.box(0.03, 0.62, 0.5, 0xc0c8ce, 0.42, 0.33, 0); k.label(V(0.9, 0.5, 0), hid ? '?' : nz(l.N, 0) + ' N'); k.label(V(-1.1, 1.3, 0), hid ? '?' : nz(l.weg, 0) + ' mm'); return null;
    }
    const y = 0.76, G = gruppe(k, 0, y, 0), d = (s.teil === 'kraft' ? s.d : 180) * 0.0026, torus = (r, t, m) => k.add(new THREE.TorusGeometry(r, t, 12, 70), m, 0, 0, 0); hinein(G, torus(0.7, 0.035, 0x24282c), torus(0.65, 0.016, 0xc3cad0)); for (let i = 0; i < 16; i++) { const a = i * Math.PI / 8; hinein(G, k.rod(V(0, 0, -0.03), V(0.64 * Math.cos(a), 0.64 * Math.sin(a), 0), 0.003, 0xc3cad0)); }
    const sh = new THREE.Shape(); sh.absarc(0, 0, d, 0, 2 * Math.PI, false); const h = new THREE.Path(); h.absarc(0, 0, d * 0.72, 0, 2 * Math.PI, true); sh.holes.push(h); for (let i = 0; i < 24; i++) { const a = i * Math.PI / 12, q = new THREE.Path(); q.absarc(d * 0.87 * Math.cos(a), d * 0.87 * Math.sin(a), d * 0.035, 0, 2 * Math.PI, true); sh.holes.push(q); }
    const t = s.teil === 'warm' && !s.hide ? Math.min(1, kelvin(s.v) / 213) : 0, farb = new THREE.Color(0xc3cad0).lerp(new THREE.Color(0xe2502a), t); hinein(G, k.add(new THREE.ExtrudeGeometry(sh, { depth: 0.012, bevelEnabled: false, curveSegments: 60 }), new THREE.MeshStandardMaterial({ color: farb, roughness: 0.35, metalness: 0.3, emissive: 0xc03010, emissiveIntensity: 0.5 * t }), 0, 0, 0.07)); for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; hinein(G, k.rod(V(0, 0, 0.076), V(d * 0.74 * Math.cos(a), d * 0.74 * Math.sin(a), 0.076), 0.01, 0x6d757d)); } const n = k.cyl(0.05, 0.2, 0x3f464d, 0, 0, 0); n.rotation.x = Math.PI / 2; G.add(n);
    const e = (d / 0.0026 / 2 - 10) * 0.0052, c = 0.707; k.box(0.14, 0.12, 0.13, 0x2b3a4a, -e * c - 0.02, y + e * c + 0.02, 0.08); k.rod(V(-e * c, y + e * c + 0.05, 0.09), V(-0.5, 1.5, 0.12), 0.012, 0x24282c); k.label(V(-e * c - 0.12, y + e * c + 0.12, 0.1), s.teil === 'warm' ? (s.hide ? '?' : '+' + nz(kelvin(s.v), 0) + ' °C') : nz(reib(s.F)) + ' N');
    if (s.teil === 'kraft') { if (!s.hide) { k.arrow(V(-0.1, 0.05, 0.12), V(-0.1 - strasse(s.d, s.F) * 0.0016, 0.05, 0.12), 0.014, 0xc44832); } k.label(V(-0.45, 0.16, 0.12), s.hide ? '?' : nz(strasse(s.d, s.F), 0) + ' N'); } return { G, t: 0 };
  },
  frame(s, dt, r) { if (s.teil === 'luft') return; r.t += Math.min(dt, 0.1); const T0 = 3, u = r.t % (T0 + 0.8), q = Math.min(u, T0) / T0; r.G.rotation.z = -5 * (q - q * q / 2); }
};
window.Sims = window.Sims || {};
window.Sims.scheibe3d = makeSim({ modell });
