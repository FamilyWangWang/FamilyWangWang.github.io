/* An epidemic among 400 people – lesson J-C03, built on mathe/idee/sims/kit3d.js (ES module).
   keys kont contacts 'normal' | 'halb', immun 0…80 % step 10 (immune before the start), tag 0…200 step 5
   Model (SIR, steps of 0.1 day): infectious for 7 days on average, R0 = 3 (halved contacts 1.5); 4 infected at the start
     dS = −(R0/7)·S·I/N, dI = (R0/7)·S·I/N − I/7
   seen 'e:<kont>:<immun>' at tag = 200
   Registers window.Sims.epidemie3d(init). */
import { THREE, T, L3, V, COL, nz, sg, fill, makeSim } from '../../../mathe/idee/sims/kit3d.js';
export const NP = 400, R0 = { normal: 3, halb: 1.5 }, cache = {};
export function lauf(s) { // lists per day: susceptible, ill, was infected in total
  const k = s.kont + s.immun; if (cache[k]) return cache[k]; const im = NP * s.immun / 100, b = R0[s.kont] / 7; let S = NP - im - 4, I = 4; const A = [[S, I, 4]]; for (let t = 1; t <= 200; t++) { for (let j = 0; j < 10; j++) { const n = b * S * I / NP * 0.1; S -= n; I += n - I / 7 * 0.1; } A.push([S, I, NP - im - S]); } return (cache[k] = A);
}
export const gipfel = s => Math.max(...lauf(s).map(x => x[1])), gesamt = s => lauf(s)[200][2];
/* fixed random order in which people get infected (0 = first): neighbours of the first four earlier */
const zuf = i => { const x = Math.sin(i * 91.7 + 3.3) * 43758.5453; return x - Math.floor(x); }; const RANG = Array.from({ length: NP }, (_, i) => i).sort((a, b) => zuf(a) - zuf(b)); const neu = s => { s.tag = 0; };
const modell = {
  cam: [V(0.35, 1.25, 1.75), V(0, 0.18, 0)], schem: L3('Verlauf', '过程', 'Course'),
  init: { kont: 'normal', immun: 0, tag: 0 },
  ctl: {
    kont: { t: 'seg', label: L3('Kontakte', '接触', 'Contacts'), opts: [['normal', L3('normal', '正常', 'normal')], ['halb', L3('halbiert', '减半', 'halved')]], on: neu },
    immun: { t: 'sl', min: 0, max: 80, step: 10, fmt: v => v + ' %', label: L3('Vorher schon immun', '事先已免疫', 'Immune beforehand'), on: neu },
    tag: { t: 'sl', min: 0, max: 200, step: 5, label: L3('Tag', '第几天', 'Day') }
  },
  see: s => (!s.hide && s.tag === 200 ? [`e:${s.kont}:${s.immun}`] : []),
  ro: s => { const [S, I, G] = lauf(s)[s.tag]; return fill(L3('Tag {t}: gerade ansteckend {i}, bisher angesteckt {g} von 400', '第 {t} 天：正有传染性的 {i} 人，累计感染 {g} 人（共 400 人）', 'day {t}: infectious now {i}, infected so far {g} of 400'), { t: s.tag, i: sg(I), g: sg(G) }) + (s.tag === 200 ? fill(L3(' · höchstens {p} gleichzeitig', ' · 同时最多 {p} 人', ' · at most {p} at once'), { p: sg(gipfel(s)) }) : ''); },
  draw(s, g) {
    const A = g.axes({ x0: 0, x1: 200, y0: 0, y1: 140, xs: [0, 50, 100, 150, 200], ys: [0, 20, 40, 60, 80, 100, 120, 140], xl: '', yl: '', t: 24, b: 152 }); g.tx(180, 14, T(L3('Ansteckende Menschen gleichzeitig', '同时有传染性的人数', 'People infectious at the same time')), 9.5, 'middle', 'var(--text)', 700); g.tx(326, 176, T(L3('Tag', '天', 'day')), 9, 'end'); if (s.hide) return;
    const k = `e:${s.kont}:${s.immun}`; s.seen.filter(x => x[0] === 'e' && x !== k).forEach(x => { const [, a, b] = x.split(':'), q = lauf({ kont: a, immun: +b }); A.fn(t => q[Math.round(t)][1], COL.grey, 1.2); }); const L = lauf(s), e = s.seen.includes(k) ? 200 : s.tag; if (e) A.fn(t => L[Math.round(t)][1], COL.red, 2.4, 0, e); A.dot(s.tag, L[s.tag][1], COL.red, 5);
  },
  build(s, k) {
    k.box(1.7, 0.04, 1.14, 0x8b969c, 0, 0.02, 0); const im = Math.round(NP * s.immun / 100), [S, I, G] = s.hide ? [NP - im - 4, 4, 4] : lauf(s)[s.tag], ges = Math.round(G), krank = Math.round(I), F = { frei: 0xe9e4d4, krank: 0xd2392b, weg: 0x5f7fa3, immun: 0x2e8a6e };
    const kg = new THREE.CapsuleGeometry(0.0135, 0.034, 4, 10).translate(0, 0.0305, 0), hg = new THREE.SphereGeometry(0.0145, 14, 10).translate(0, 0.078, 0), m = () => k.mat(0xffffff, { roughness: 0.6 }), A = new THREE.InstancedMesh(kg, m(), NP), B = new THREE.InstancedMesh(hg, m(), NP), O = new THREE.Object3D(), C = new THREE.Color(); A.castShadow = B.castShadow = true;
    RANG.forEach((id, r) => { const c = r >= NP - im ? F.immun : r < ges ? (r >= ges - krank ? F.krank : F.weg) : F.frei, i = id % 25, j = Math.floor(id / 25); O.position.set((i - 12) * 0.065 + 0.018 * (zuf(id + 500) - 0.5), 0.04, (j - 7.5) * 0.068 + 0.02 * (zuf(id + 900) - 0.5)); O.updateMatrix(); [A, B].forEach(q => { q.setMatrixAt(id, O.matrix); q.setColorAt(id, C.set(c)); }); }); k.dyn.add(A, B);
    /* legend blocks in front */
    const Le = [[F.frei, L3('nie angesteckt', '未感染', 'never infected')], [F.krank, L3('ansteckend', '有传染性', 'infectious')], [F.weg, L3('wieder gesund', '已康复', 'recovered')]]; if (im) Le.push([F.immun, L3('schon immun', '事先免疫', 'immune before')]); Le.forEach(([c, l], i) => { const x = (i - (Le.length - 1) / 2) * 0.42; k.ball(0.028, k.mat(c), x, 0.07, 0.66); k.label(V(x, 0.075, 0.68), T(l)); }); k.box(1.7, 0.04, 0.16, 0x8b969c, 0, 0.02, 0.66); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.epidemie3d = makeSim({ modell });
