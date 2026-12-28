/* Mushrooms – lesson J-B10, built on mathe/idee/sims/kit3d.js (ES module).
   key teil: 'boden' (mycelium and fruiting bodies through the days, picking) | 'kiste' (what does the fungus need?) | 'partner' (tree and fungus exchange)
   boden: tag 0…14 days after rain, runde 0 | 1 (after picking); wuchs(tag) 0…1      seen 'b:<runde>:<tag>'
   kiste: futter 'stroh' | 'sand', nass, licht                                       seen 'k:<futter>:<nass 0|1>:<licht 0|1>'
   Registers window.Sims.pilz3d(init). */
import { THREE, T, L3, V, COL, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
const w = x => s => s.teil === x; let uhr = 0;
export const wuchs = t => (t < 3 ? 0 : t >= 7 ? 1 : [0.15, 0.3, 0.55, 0.8][t - 3]), waechst = s => s.futter === 'stroh' && s.nass;
const zf = (i, a) => { const q = Math.sin(i * 73.1 + a) * 9173.13; return q - Math.floor(q); };
/** mushroom of height h, growth g 0…1 (button → open cap), wilt 0…1 */
function pilz(k, x, y, z, h, g, welk = 0, dreh = 0) {
  if (g <= 0) return; const G = new THREE.Group(), H = h * (0.25 + 0.75 * g), auf = Math.max(0, (g - 0.4) / 0.6), R = h * (0.16 + 0.34 * auf), dick = h * (0.2 + 0.03 * auf) * (0.4 + 0.6 * Math.min(1, g * 1.6)), hut = new THREE.Color(0xf0e6d6).lerp(new THREE.Color(0x6a4e38), welk * 0.8), P = [], n = 16;
  for (let i = 0; i <= n; i++) { const a = i / n * Math.PI / 2; P.push(new THREE.Vector2(R * Math.sin(a), dick * Math.cos(a))); } const u = (1 - auf) * 0.75; for (let i = 1; i <= 8; i++) P.push(new THREE.Vector2(R * (1 - 0.8 * i / 8), -u * dick * Math.sin(Math.PI * i / 16)));
  const m = new THREE.Mesh(new THREE.LatheGeometry(P, 40), k.mat(hut, { side: THREE.DoubleSide, roughness: 0.75 })); m.position.y = H; m.castShadow = true; G.add(m);
  if (auf > 0.3) { const la = k.mat(new THREE.Color(0xc98f86).lerp(new THREE.Color(0x3a2a22), welk), { side: THREE.DoubleSide, roughness: 1 }); for (let i = 0; i < 36; i++) { const e = new THREE.Mesh(new THREE.BoxGeometry(R * 0.78, dick * 0.28, h * 0.006), la); const a = i / 36 * 2 * Math.PI; e.position.set(R * 0.56 * Math.cos(a), H - dick * 0.1, -R * 0.56 * Math.sin(a)); e.rotation.y = a; G.add(e); } }
  const st = new THREE.Mesh(new THREE.CylinderGeometry(h * 0.085, h * 0.11, H, 20), k.mat(hut, { roughness: 0.8 })); st.position.y = H / 2; st.castShadow = true; G.add(st); if (auf > 0.3) { const r = new THREE.Mesh(new THREE.TorusGeometry(h * 0.1, h * 0.022, 8, 24), k.mat(hut)); r.rotation.x = Math.PI / 2; r.position.y = H * 0.68; G.add(r); }
  G.position.set(x, y, z); G.rotation.set(welk * 0.35, dreh, welk * 0.2); k.dyn.add(G); return G;
}
/** white threads: branches from start points on the front face and inside the ground */
function geflecht(k, start, y1, y0, z, breit, dichte = 1, farbe = 0xf6f2e8) {
  const m = k.mat(farbe, { roughness: 0.9 }); let i = 0; const zweig = (p, a, l, r, t) => { if (t < 0 || l < 0.02) return; const pts = [p]; let q = p.clone(), b = a; for (let j = 0; j < 4; j++) { b += (zf(++i, 3) - 0.5) * 0.7; q = q.clone().add(V(Math.cos(b) * l / 4, Math.sin(b) * l / 4, 0)); q.y = Math.min(y1 - 0.004, Math.max(y0 + 0.01, q.y)); q.x = Math.max(-breit, Math.min(breit, q.x)); pts.push(q); } k.tube(pts, r, m); for (let j = 0; j < 2 + (zf(++i, 7) < 0.4 * dichte ? 1 : 0); j++) zweig(pts[2 + (j % 3)], b + (zf(++i, 5) - 0.5) * 2.4, l * 0.68, r * 0.75, t - 1); };
  start.forEach(x => [-2.4, -1.57, -0.75].forEach(a => zweig(V(x, y1 - 0.004, z), a, 0.17, 0.0042, 3)));
}
const ORT = [[-0.5, 0.17], [-0.24, 0.02], [0.06, 0.12], [0.34, -0.02], [0.56, 0.19]];
const modell = {
  cam: [V(0.0, 0.85, 1.95), V(0, 0.36, 0)], schem: L3('Übersicht', '概览', 'Overview'),
  init: { teil: 'boden', tag: 0, runde: 0, futter: 'sand', nass: false, licht: true },
  act: { pfl(s) { s.runde = 1; s.tag = 0; } },
  ctl: {
    tag: { t: 'sl', min: 0, max: 14, step: 1, label: L3('Tage', '天数', 'Days'), vis: w('boden') },
    pfl: { t: 'btn', label: L3('Alle Pilze pflücken', '把蘑菇全摘掉', 'Pick all the mushrooms'), vis: s => s.teil === 'boden' && s.runde === 0 && s.tag >= 7 },
    futter: { t: 'seg', label: L3('In der Kiste', '箱子里', 'In the box'), opts: [['sand', L3('Sand', '沙子', 'sand')], ['stroh', L3('verrottendes Stroh', '腐烂的稻草', 'rotting straw')]], vis: w('kiste') },
    nass: { t: 'tog', label: L3('feucht halten', '保持湿润', 'keep moist'), vis: w('kiste') }, licht: { t: 'tog', label: L3('Licht an', '开灯', 'light on'), vis: w('kiste') }
  },
  see: s => (s.hide ? [] : s.teil === 'boden' ? [`b:${s.runde}:${s.tag}`] : s.teil === 'kiste' ? [`k:${s.futter}:${+s.nass}:${+s.licht}`] : []),
  ro: s => { if (s.teil === 'boden') { const g = wuchs(s.tag); return fill(s.runde ? L3('{t} Tage nach dem Pflücken: ', '采摘后 {t} 天：', '{t} days after picking: ') : L3('{t} Tage nach dem Regen: ', '雨后 {t} 天：', '{t} days after the rain: '), { t: s.tag }) + T(g === 0 ? L3('oben ist nichts zu sehen.', '地面上什么也看不到。', 'nothing to be seen above.') : g < 1 ? L3('kleine Knöpfe schieben sich hoch.', '小蘑菇头正往上冒。', 'small buttons push up.') : s.tag < 11 ? L3('Die Hüte sind offen, Sporen fallen.', '菌盖张开了，孢子落下。', 'The caps are open, spores fall.') : L3('Die Hüte welken.', '菌盖枯萎了。', 'The caps wilt.')); }
    if (s.teil === 'kiste') return waechst(s) ? T(s.licht ? L3('Es wachsen Champignons.', '长出了蘑菇。', 'Mushrooms are growing.') : L3('Auch im Dunkeln wachsen Champignons.', '黑暗中也长出了蘑菇。', 'Mushrooms grow in the dark too.')) : T(s.futter === 'sand' ? L3('Nichts wächst: Es gibt nichts zu fressen.', '什么也不长：没有食物。', 'Nothing grows: there is nothing to eat.') : L3('Nichts wächst: Es ist zu trocken.', '什么也不长：太干了。', 'Nothing grows: it is too dry.'));
    return T(L3('Baum und Pilz tauschen: Zucker gegen Wasser und Mineralstoffe.', '树和真菌互换：糖换水和矿物质。', 'Tree and fungus trade: sugar for water and minerals.')); },
  draw(s, g) {
    if (s.teil === 'boden') { const X = t => 40 + t * 19.5, Y = v => 140 - v * 95; g.tx(40, 18, T(L3('Größe der Pilze über dem Boden', '地面上蘑菇的大小', 'size of the mushrooms above ground')), 9.5, 'start', 'var(--text)', 700); g.line(40, 140, 320, 140, 'stroke:var(--text);stroke-width:1'); for (let t = 0; t <= 14; t += 2) g.tx(X(t), 154, t, 8.5); g.tx(320, 169, T(s.runde ? L3('Tage nach dem Pflücken', '采摘后的天数', 'days after picking') : L3('Tage nach dem Regen', '雨后的天数', 'days after the rain')), 8.5, 'end'); if (s.hide) return g.tx(180, 95, '?', 26, 'middle', COL.red, 700); for (let t = 0; t <= 14; t++) if (s.seen.includes(`b:${s.runde}:${t}`) || t === s.tag) { const v = wuchs(t); g.rect(X(t) - 6, Y(v), 12, Math.max(1.5, 140 - Y(v)), `fill:${t === s.tag ? COL.gold : COL.grey};opacity:${t === s.tag ? 1 : 0.6}`); } return; }
    if (s.teil === 'kiste') { g.tx(170, 18, T(L3('Deine Versuche', '你的实验', 'Your experiments')), 10, 'middle', 'var(--text)', 700); if (s.hide) { [['A', L3('Sand · feucht · hell', '沙子 · 湿 · 亮', 'sand · moist · light')], ['B', L3('Stroh · feucht · dunkel', '稻草 · 湿 · 暗', 'straw · moist · dark')]].forEach(([n, l], i) => { g.rect(24 + i * 152, 42, 140, 92, 'fill:none;stroke:var(--line);stroke-width:1.5'); g.tx(94 + i * 152, 70, n, 18, 'middle', COL.gold, 700); g.tx(94 + i * 152, 92, T(l), 9.5, 'middle', 'var(--text)', 600); g.tx(94 + i * 152, 122, '?', 18, 'middle', COL.red, 700); }); return; } let i = 0; ['sand', 'stroh'].forEach(f => [0, 1].forEach(n => [0, 1].forEach(l => { const y = 34 + i * 18, da = s.seen.includes(`k:${f}:${n}:${l}`), an = s.futter === f && +s.nass === n && +s.licht === l, ok = f === 'stroh' && n; i++; g.tx(28, y + 4, [T(f === 'sand' ? L3('Sand', '沙子', 'sand') : L3('Stroh', '稻草', 'straw')), T(n ? L3('feucht', '湿', 'moist') : L3('trocken', '干', 'dry')), T(l ? L3('hell', '亮', 'light') : L3('dunkel', '暗', 'dark'))].join(' · '), 10, 'start', an ? COL.red : 'var(--text)', an ? 700 : 500); g.tx(300, y + 4, da ? T(ok ? L3('Pilze', '有蘑菇', 'mushrooms') : L3('nichts', '没有', 'nothing')) : '?', 10, 'end', da ? (ok ? COL.green : 'var(--muted)') : COL.red, 700); }))); return; }
    g.rect(24, 60, 92, 50, `fill:none;stroke:${COL.green};stroke-width:2`); g.tx(70, 90, T(L3('Baum', '树', 'tree')), 13, 'middle', COL.green, 700); g.rect(224, 60, 92, 50, `fill:none;stroke:${COL.gold};stroke-width:2`); g.tx(270, 90, T(L3('Pilz', '真菌', 'fungus')), 13, 'middle', COL.gold, 700); [[74, 1, L3('Zucker', '糖', 'sugar'), COL.green], [98, -1, L3('Wasser, Mineralstoffe', '水、矿物质', 'water, minerals'), COL.blue]].forEach(([y, q, l, c]) => { g.line(124, y, 216, y, `stroke:${c};stroke-width:3`); const x = q > 0 ? 216 : 124; g.poly([[x, y - 6], [x + q * 9, y], [x, y + 6]], 'fill:' + c); g.tx(170, q > 0 ? y - 8 : y + 17, T(l), 9.5, 'middle', c, 700); });
  },
  build(s, k) {
    const h = s.hide;
    if (s.teil === 'kiste') {
      const kiste = (x, f, n, l, da) => { const br = 0.62, y = 0.02, ho = k.mat(0xa9814f, { roughness: 1 }); k.box(br, 0.02, 0.5, ho, x, y, 0); [-1, 1].forEach(q => { k.box(br, 0.17, 0.02, ho, x, y + 0.08, q * 0.25); k.box(0.02, 0.17, 0.5, ho, x + q * br / 2, y + 0.08, 0); }); const c = f === 'sand' ? (n ? 0xbfa26a : 0xe0cd9c) : n ? 0x5a4022 : 0xb08a4a; k.box(br - 0.03, 0.14, 0.47, k.mat(c, { roughness: 1 }), x, y + 0.08, 0); for (let i = 0; i < (f === 'sand' ? 0 : 90); i++) { const a = zf(i, 1) * 6.28, p = V(x + (zf(i, 2) - 0.5) * (br - 0.14), y + 0.153, (zf(i, 3) - 0.5) * 0.36); k.rod(p, p.clone().add(V(0.05 * Math.cos(a), 0.012 * zf(i, 4), 0.05 * Math.sin(a))), 0.0028, n ? 0x8a6a34 : 0xd9b867); }
        if (da) { geflecht(k, [-0.15, 0.12].map(q => q), y + 0.17, y + 0.02, 0.263, br / 2 - 0.04); for (let i = 0; i < 9; i++) pilz(k, x + (i % 3 - 1) * 0.17 + 0.03 * (zf(i, 6) - 0.5), y + 0.15, (Math.floor(i / 3) - 1) * 0.14, 0.15 + 0.05 * zf(i, 7), 0.55 + 0.45 * zf(i, 9), 0, i); }
        k.rod(V(x, 0.72, -0.1), V(x, 0.85, -0.1), 0.004, 0x333a40); k.add(new THREE.ConeGeometry(0.09, 0.08, 28, 1, true), k.mat(0x3b4248, { side: THREE.DoubleSide }), x, 0.7, -0.1); k.ball(0.032, l ? new THREE.MeshBasicMaterial({ color: 0xffdd66 }) : 0x555b60, x, 0.67, -0.1); if (l) k.add(new THREE.ConeGeometry(0.28, 0.5, 32, 1, true), k.glass(0xffe58a, 0.2), x, 0.42, -0.1); };
      if (h) { kiste(-0.42, 'sand', true, true, false); kiste(0.42, 'stroh', true, false, false); k.label(V(-0.42, 0.24, 0.3), 'A ?'); k.label(V(0.42, 0.24, 0.3), 'B ?'); } else kiste(0, s.futter, s.nass, s.licht, waechst(s)); return null;
    }
    const B = 0.85, y1 = 0.34, Z = 0.3; k.box(2 * B, y1, 2 * Z, k.mat(0x5e4630, { roughness: 1 }), 0, y1 / 2, 0); k.box(2 * B, 0.014, 2 * Z, k.mat(0x7fa85c, { roughness: 1 }), 0, y1 + 0.007, 0);
    if (s.teil === 'partner') {
      k.cyl(0.045, 0.34, k.mat(0x8a6a48, { roughness: 1 }), -0.4, y1 + 0.17, 0); for (let i = 0; i < 16; i++) { const a = i * 2.4, r = 0.15 * Math.sqrt(zf(i, 1)); k.add(new THREE.IcosahedronGeometry(0.085, 1), 0x5e9a46, -0.4 + r * Math.cos(a), y1 + 0.36 + 0.14 * zf(i, 3), r * Math.sin(a)); }
      const wu = k.mat(0xa9814f, { roughness: 1 }), zf0 = Z + 0.002; [[-0.62, 0.2], [-0.5, 0.1], [-0.3, 0.08], [-0.12, 0.17]].forEach(([x, y]) => k.tube([V(-0.4, y1, zf0), V((x - 0.4) / 2 + (x + 0.4) * 0.1, (y1 + y) / 2, zf0), V(x, y, zf0)], 0.014, wu)); geflecht(k, [-0.05, 0.2, 0.45], y1, 0.02, Z + 0.004, 0.8); pilz(k, 0.3, y1, 0.05, 0.3, 1); pilz(k, 0.52, y1, -0.05, 0.22, 0.8, 0, 1); pilz(k, 0.1, y1, -0.1, 0.18, 0.6);
      k.arrow(V(-0.3, 0.24, Z + 0.05), V(0.2, 0.24, Z + 0.05), 0.012, COL.green); k.label(V(-0.05, 0.25, Z + 0.06), T(L3('Zucker', '糖', 'sugar'))); k.arrow(V(0.2, 0.09, Z + 0.05), V(-0.3, 0.09, Z + 0.05), 0.012, COL.blue); k.label(V(-0.05, 0.09, Z + 0.06), T(L3('Wasser, Mineralstoffe', '水、矿物质', 'water, minerals'))); return null;
    }
    geflecht(k, [-0.5, -0.24, 0.06, 0.34, 0.56], y1, 0.02, Z + 0.003, 0.82); k.label(V(0.0, 0.03, Z + 0.05), T(L3('Pilzgeflecht (Myzel)', '菌丝体', 'mycelium'))); if (h) return null;
    const g = wuchs(s.tag), wk = Math.max(0, (s.tag - 10) / 4); ORT.forEach(([x, z], i) => pilz(k, x, y1 + 0.01, z, 0.24 + 0.07 * zf(i, 4), g, wk, i)); const sp = []; if (s.tag >= 7 && s.tag <= 10) for (let i = 0; i < 70; i++) { const o = ORT[i % 5]; sp.push([k.ball(0.0045, 0x4a3426, 0, 0, 0), o[0] + (zf(i, 2) - 0.5) * 0.22, o[1] + (zf(i, 5) - 0.5) * 0.2, zf(i, 8)]); } return { sp, y1 };
  },
  frame(s, dt, o) { uhr += Math.min(dt, 0.1); (o.sp || []).forEach(e => { const t = (uhr * 0.12 + e[3]) % 1; e[0].position.set(e[1] + 0.22 * t, o.y1 + 0.24 * (1 - t) + 0.01, e[2]); }); }
};
window.Sims = window.Sims || {};
window.Sims.pilz3d = makeSim({ modell });
