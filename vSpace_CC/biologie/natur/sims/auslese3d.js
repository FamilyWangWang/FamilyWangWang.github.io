/* Natural selection: peppered moths on bark – lesson J-C02, built on mathe/idee/sims/kit3d.js (ES module).
   keys rinde 'hell' | 'dunkel', vogel (toggle), gen (button: next generation, up to 12), neu (button)
   model: 5 % (dark bark) or 95 % (light bark) dark moths at the start; per generation a camouflaged moth survives with 0.6, a visible one with 0.3
   → odds of the camouflaged colour double each generation; without birds nothing changes. Offspring look like their parents, total stays 40.
   seen 'g:<rinde>:<vogel 1|0>' after 8 generations in a row under the same conditions
   Registers window.Sims.auslese3d(init). */
import { THREE, T, L3, V, COL, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
export const anteil = (rinde, vogel, n) => { const p0 = rinde === 'dunkel' ? 0.05 : 0.95; if (!vogel) return p0; const o = p0 / (1 - p0) * Math.pow(rinde === 'dunkel' ? 2 : 0.5, n); return o / (1 + o); };
const N = 40, zuf = i => { const x = Math.sin(i * 78.23 + 4.1) * 43758.5453; return x - Math.floor(x); }, ant = s => anteil(s.rinde, s.vogel, s.k);
function rinde(dunkel) { const c = document.createElement('canvas'); c.width = 512; c.height = 512; const x = c.getContext('2d'); x.fillStyle = dunkel ? '#3b352f' : '#b9b7a6'; x.fillRect(0, 0, 512, 512); for (let i = 0; i < 420; i++) { x.fillStyle = dunkel ? ['#2b2622', '#4a423a', '#332d28'][i % 3] : ['#d6d5c6', '#8f8d7e', '#a9ab92', '#c9cbb4'][i % 4]; x.beginPath(); x.ellipse(zuf(i) * 512, zuf(i + 500) * 512, 4 + 16 * zuf(i + 900), 8 + 42 * zuf(i + 1300), 0, 0, 7); x.fill(); } for (let i = 0; i < (dunkel ? 0 : 900); i++) { x.fillStyle = '#4b4a42'; x.fillRect(zuf(i + 2000) * 512, zuf(i + 3000) * 512, 3, 3); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 2); return t; }
function falter(dunkel) { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = dunkel ? '#26211d' : '#d9d8cb'; x.fillRect(0, 0, 128, 128); for (let i = 0; i < 130; i++) { x.fillStyle = dunkel ? '#38312b' : '#55534a'; x.fillRect(zuf(i + 11) * 128, zuf(i + 211) * 128, 4, 4); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; }
const fluegel = () => { const h = new THREE.Shape(); h.moveTo(0, 0.02); h.quadraticCurveTo(0.055, 0.045, 0.075, 0.012); h.quadraticCurveTo(0.07, -0.025, 0.04, -0.04); h.quadraticCurveTo(0.015, -0.045, 0, -0.02); h.quadraticCurveTo(-0.015, -0.045, -0.04, -0.04); h.quadraticCurveTo(-0.07, -0.025, -0.075, 0.012); h.quadraticCurveTo(-0.055, 0.045, 0, 0.02); const g = new THREE.ShapeGeometry(h, 10), u = g.attributes.uv, p = g.attributes.position; for (let i = 0; i < u.count; i++) u.setXY(i, (p.getX(i) + 0.08) / 0.16, (p.getY(i) + 0.05) / 0.1); return g; };
const modell = {
  cam: [V(0.3, 0.95, 2.45), V(0, 0.64, 0)], schem: L3('Anteil der dunklen Falter', '深色蛾的比例', 'Share of dark moths'),
  init: { rinde: 'dunkel', vogel: true, k: 0 },
  ctl: {
    rinde: { t: 'seg', label: L3('Baumrinde', '树皮', 'Tree bark'), opts: [['hell', L3('hell, mit Flechten', '浅色，有地衣', 'light, with lichens')], ['dunkel', L3('dunkel vom Ruß', '被煤烟熏黑', 'dark with soot')]], on: s => { s.k = 0; } },
    vogel: { t: 'tog', label: L3('Vögel jagen nach Sicht', '有鸟类凭视觉捕食', 'Birds hunt by sight'), on: s => { s.k = 0; } },
    gen: { t: 'btn', label: L3('Nächste Generation', '下一代', 'Next generation'), vis: s => s.k < 12 },
    neu: { t: 'btn', label: L3('Von vorn', '重新开始', 'Start again'), vis: s => s.k > 0 }
  },
  reset: s => { s.k = 0; }, act: { gen(s) { s.k = Math.min(12, s.k + 1); }, neu(s) { s.k = 0; } },
  see: s => (!s.hide && s.k >= 8 ? [`g:${s.rinde}:${+s.vogel}`] : []),
  ro: s => fill(L3('Generation {k}: {d} von 40 Faltern sind dunkel ({p} %)', '第 {k} 代：40 只蛾中有 {d} 只深色（{p} %）', 'generation {k}: {d} of 40 moths are dark ({p} %)'), { k: s.k, d: Math.round(ant(s) * N), p: sg(ant(s) * 100) }),
  draw(s, g) {
    const A = g.axes({ x0: 0, x1: 12, y0: 0, y1: 100, xs: [2, 4, 6, 8, 10, 12], ys: [0, 25, 50, 75, 100], xl: '', yl: '%', t: 16, b: 150 }); g.tx(326, 174, T(L3('Generation', '代', 'generation')), 9, 'end');
    if (s.hide) return; [['dunkel', true], ['hell', true], ['dunkel', false], ['hell', false]].forEach(([r, v]) => { const jetzt = r === s.rinde && v === s.vogel, b = jetzt ? s.k : s.seen.includes(`g:${r}:${+v}`) ? 8 : 0; for (let i = 0; i <= b; i++) { const x = A.X(i), y = A.Y(anteil(r, v, i) * 100); if (i) g.line(A.X(i - 1), A.Y(anteil(r, v, i - 1) * 100), x, y, `stroke:${jetzt ? COL.red : COL.grey};stroke-width:${jetzt ? 2 : 1.2}`); if (b || jetzt) g.dot(x, y, jetzt ? COL.red : COL.grey, jetzt ? 3.5 : 2); } });
  },
  build(s, k) {
    const tief = s.rinde === 'dunkel'; k.add(new THREE.CylinderGeometry(0.44, 0.5, 1.3, 64, 1, false), new THREE.MeshStandardMaterial({ map: rinde(tief), roughness: 0.95 }), 0, 0.65, 0); k.cyl(0.62, 0.03, 0x59636b, 0, 0.015, 0, 48);
    if (s.hide) return null;
    const d = Math.round(ant(s) * N), geo = fluegel(), md = new THREE.MeshStandardMaterial({ map: falter(true), side: THREE.DoubleSide, roughness: 0.9 }), mh = new THREE.MeshStandardMaterial({ map: falter(false), side: THREE.DoubleSide, roughness: 0.9 });
    /* 40 places on the front, dark ones first in a scattered order */
    const ord = Array.from({ length: N }, (_, i) => i).sort((a, b) => zuf(a + 31) - zuf(b + 31)), dk = new Set(ord.slice(0, d));
    for (let i = 0; i < N; i++) { const sp = i % 8, ze = Math.floor(i / 8), a = -1.12 + sp * 0.32 + (zuf(i + s.k * 40) - 0.5) * 0.17, y = 0.2 + ze * 0.235 + (zuf(i + 70 + s.k * 40) - 0.5) * 0.15, r = 0.5 - 0.06 * y / 1.3 + 0.008, o = new THREE.Mesh(geo, dk.has(i) ? md : mh); o.position.set(Math.sin(a) * r, y, Math.cos(a) * r); o.rotation.order = 'YXZ'; o.rotation.y = a; o.rotation.z = (zuf(i + 140 + s.k * 40) - 0.5) * 1.6; k.dyn.add(o); }
    return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.auslese3d = makeSim({ modell });
