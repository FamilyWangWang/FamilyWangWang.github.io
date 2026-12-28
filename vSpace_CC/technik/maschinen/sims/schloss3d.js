/* Pin tumbler lock – lesson TM-B01, built on mathe/idee/sims/kit3d.js (ES module).
   keys teil 'normal' | 'haupt' (pins 2 and 4 carry an extra disc of 2 steps); k1…k5 height of the key under pin 1…5 (1…6, 6 = uncut); dreh (try to turn)
   seen when turning: 'auf' · 'zu' · 'tief' (some notch too deep) · 'hoch' (some too high) · in 'haupt' 'h:<five heights>' for every key that fits
   Registers window.Sims.schloss3d(init). */
import { T, L3, V, COL, fill, makeSim, THREE } from '../../../mathe/idee/sims/kit3d.js';
import { SCHLUESSEL, HAUPT, stifte, oeffnet } from '../../shared/mechanik.js';
import { gruppe, hinein } from '../../shared/teile.js';
const K = ['k1', 'k2', 'k3', 'k4', 'k5'], key = s => K.map(k => s[k]), h2 = s => s.teil === 'haupt', off = s => stifte(key(s), h2(s)), auf = s => oeffnet(key(s), h2(s)), zahl = s => s.seen.filter(x => x[0] === 'h' && x[1] === ':').length;
const sl = i => ({ t: 'sl', min: 1, max: 6, step: 1, fmt: v => `${v}`, label: L3(`Höhe ${i}`, `高度 ${i}`, `Height ${i}`), on: s => { s.dreh = false; } });
const modell = {
  cam: [V(-0.55, 0.85, 1.9), V(0, 0.36, 0)], schem: L3('Schnitt durch das Schloss: Die rote Linie muss frei sein', '锁的剖面：红线处必须没有阻挡', 'Section through the lock: the red line must be free'),
  init: { teil: 'normal', k1: 6, k2: 6, k3: 6, k4: 6, k5: 6, dreh: false },
  ctl: { k1: sl(1), k2: sl(2), k3: sl(3), k4: sl(4), k5: sl(5), dreh: { t: 'tog', label: L3('Schlüssel drehen', '转动钥匙', 'Turn the key') } },
  see(s) { if (s.hide || !s.dreh) return []; const o = off(s); return auf(s) ? ['auf', ...(h2(s) ? ['h:' + key(s).join('')] : [])] : ['zu', ...(o.some(d => d < 0) ? ['tief'] : []), ...(o.some(d => d > 0) ? ['hoch'] : [])]; },
  ro(s) {
    const n = off(s).filter(d => d).length, a = auf(s), z = h2(s) ? ' ' + fill(L3('Gefundene Schlüssel: {z}', '已找到的钥匙：{z}', 'Keys found: {z}'), { z: zahl(s) }) : '';
    return (s.dreh ? T(a ? L3('Das Schloss ist offen!', '锁开了！', 'The lock is open!') : L3('Der Schlüssel lässt sich nicht drehen.', '钥匙转不动。', 'The key cannot be turned.')) : n ? fill(n === 1 ? L3('1 Stift steht noch über der Trennlinie oder darunter.', '还有 1 根弹子高于或低于分界线。', '1 pin is still above or below the dividing line.') : L3('{n} Stifte stehen noch über der Trennlinie oder darunter.', '还有 {n} 根弹子高于或低于分界线。', '{n} pins are still above or below the dividing line.'), { n }) : T(L3('Alle Fugen liegen auf der Trennlinie.', '所有接缝都在分界线上。', 'All the joints lie on the dividing line.'))) + z;
  },
  draw(s, g) {
    const u = 7, y0 = 86, X = i => 70 + i * 48, ks = key(s), o = off(s); g.rect(40, 12, 250, y0 - 12, 'fill:var(--line)'); g.rect(40, y0, 250, 74, 'fill:#c9a24a;opacity:.45');
    if (s.hide) { g.line(30, y0, 304, y0, `stroke:${COL.red};stroke-width:1.6`); g.tx(165, 60, '?', 26, 'middle', COL.red, 700); return; }
    ks.forEach((h, i) => { const top = y0 - (h - SCHLUESSEL[i]) * u, ky = 150 - h * u, x = X(i) - 9, disc = h2(s) && HAUPT[i] ? HAUPT[i] * u : 0; g.rect(x, 14, 18, y0 - 14, 'fill:var(--bg,#fff);opacity:.85'); g.rect(x, top, 18, ky - top, `fill:${o[i] ? '#b86a3a' : '#d8a92c'};stroke:#3a2c10;stroke-width:.7`); if (disc) g.rect(x, top - disc, 18, disc, 'fill:#2e8a6e;stroke:#0d3328;stroke-width:.7'); g.rect(x, top - disc - 24, 18, 24, 'fill:#8f9aa6;stroke:#30363c;stroke-width:.7'); const z = []; for (let j = 0; j <= 8; j++) z.push([x + (j % 2 ? 15 : 3), 14 + (top - disc - 24 - 14) * j / 8]); g.path(z, 'stroke:var(--muted);stroke-width:1.2'); });
    const p = [[24, 162], [24, 108]]; ks.forEach((h, i) => { p.push([X(i) - 12, 150 - h * u], [X(i) + 12, 150 - h * u]); if (i < 4) p.push([X(i) + 24, 150 - Math.max(h, ks[i + 1]) * u - 3]); }); p.push([300, 156], [292, 162]); g.poly(p, 'fill:#a9b4bf;stroke:#30363c;stroke-width:1'); ks.forEach((h, i) => g.tx(X(i), 160, h, 9, 'middle', '#1c2228', 700)); g.line(30, y0, 304, y0, `stroke:${COL.red};stroke-width:1.8`);
  },
  build(s, k) {
    const u = 0.026, y0 = 0.42, X = i => -0.42 + i * 0.21, ks = key(s), a = auf(s) && s.dreh && !s.hide, r = 0.21, steel = 0x9aa6b2, G = gruppe(k, 0, y0 - r, 0);   // G: plug, lower pins and key; axis x at height y0 - r
    k.box(1.3, 0.02, 0.7, 0x5b6670, 0, 0.01, 0); const geh = k.glass(0x7d8894, 0.3); k.add(new THREE.BoxGeometry(1.14, 0.42, 0.24), geh, 0, y0 + 0.21, 0); [-1, 1].forEach(e => k.box(1.14, 0.03, 0.02, 0x5d6771, 0, y0 + 0.42, e * 0.11));
    const z = k.add(new THREE.CylinderGeometry(r, r, 1.14, 40), k.glass(0xd9a93a, 0.33), 0, 0, 0); z.rotation.z = Math.PI / 2; const ring = k.add(new THREE.TorusGeometry(r, 0.012, 8, 40), 0xb8862b, -0.57, 0, 0); ring.rotation.y = Math.PI / 2; hinein(G, z, ring); const kb = h => h * u - 0.11;                                   // top of the key in plug coordinates
    const sh = new THREE.Shape(); sh.moveTo(-0.6, -0.15); sh.lineTo(-0.6, kb(6) + 0.0); ks.forEach((h, i) => { sh.lineTo(X(i) - 0.055, kb(h)); sh.lineTo(X(i) + 0.055, kb(h)); if (i < 4) sh.lineTo(X(i) + 0.105, kb(Math.max(h, ks[i + 1])) + 0.012); }); sh.lineTo(0.55, -0.12); sh.lineTo(0.52, -0.15); sh.closePath();
    const kg = new THREE.ExtrudeGeometry(sh, { depth: 0.03, bevelEnabled: false }); kg.translate(0, 0, -0.015); const schl = k.add(kg, steel, 0, 0, 0), griff = k.add(new THREE.CylinderGeometry(0.15, 0.15, 0.03, 32), steel, -0.75, -0.06, 0); griff.rotation.x = Math.PI / 2; hinein(G, schl, griff);
    ks.forEach((h, i) => {
      const d = s.hide ? 0 : h - SCHLUESSEL[i], unten = kb(h), oben = r + d * u, disc = h2(s) && HAUPT[i] ? HAUPT[i] * u : 0, ok = !off(s)[i]; if (s.hide) { k.cyl(0.03, 0.2, 0x8f9aa6, X(i), y0 + 0.12, 0); return; }
      const p = k.add(new THREE.CylinderGeometry(0.032, 0.032, oben - unten, 18), ok ? 0xe0ad2c : 0xb65a2c, X(i), (oben + unten) / 2, 0); hinein(G, p);
      if (disc) { const q = k.add(new THREE.CylinderGeometry(0.032, 0.032, disc - 0.003, 18), 0x2e8a6e, X(i), 0, 0); if (d === -HAUPT[i]) { q.position.y = oben + disc / 2; hinein(G, q); } else { q.position.y = y0 - r + oben + disc / 2; } }
      const top = y0 - r + oben + disc; k.cyl(0.032, 0.1, 0x7f8b97, X(i), top + 0.052, 0); const f = []; for (let j = 0; j <= 40; j++) f.push(V(X(i) + 0.024 * Math.cos(j * 0.9), top + 0.105 + (y0 + 0.4 - top - 0.105) * j / 40, 0.024 * Math.sin(j * 0.9))); k.tube(f, 0.004, 0xdfe5ea); if (!ok) k.label(V(X(i), y0 + 0.44, 0), T(d > 0 ? L3('zu hoch', '太高', 'too high') : L3('zu tief', '太低', 'too low')));
    });
    G.rotation.x = a ? -0.9 : s.dreh && !s.hide ? -0.05 : 0; k.rod(V(-0.6, y0, 0.125), V(0.6, y0, 0.125), 0.004, 0xd23b2a); if (a) k.label(V(-0.75, 0.5, 0), T(L3('offen', '开了', 'open'))); if (s.hide) k.label(V(0, y0 + 0.5, 0), '?'); return null;
  }
};
window.Sims = window.Sims || {};
window.Sims.schloss3d = makeSim({ modell });
