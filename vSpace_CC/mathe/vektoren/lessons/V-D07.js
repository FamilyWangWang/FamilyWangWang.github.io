/* V-D07 · Ein Lichtstrahl trifft eine Ebene / 光线射向平面 / A light ray hits a plane */
Lab.lesson({
  id: 'V-D07',
  requires: [{ src: 'sims/ray3d.js', module: true }],
  sim: () => Sims.ray3d({ u: [-1, -1, -1] }),
  steps: [
    {
      type: 'explain',
      sim: { u: [-1, -1, -1], Z: null, reset: true, locked: ['u'] },
      text: {
        de: 'Eine schräge Glasscheibe liegt in der [[ebene]] E: x₁ + x₂ + x₃ = 4 ([[koordinatenform]], [[normalenvektor]] n⃗ = (1 | 1 | 1)). Ein Laser steht im Punkt A(3 | 3 | 4) und leuchtet in Richtung u⃗.\n\nDer Laserstrahl ist ein Teil der Geraden x⃗ = A + t · u⃗ – aber nur für **t ≥ 0**, denn nach hinten leuchtet der Laser nicht. Mit u⃗ = (−1 | −1 | −1) trifft er die Scheibe im Punkt S(1 | 1 | 2).',
        zh: '一块倾斜的玻璃板位于[[ebene]] E: x₁ + x₂ + x₃ = 4 上（[[koordinatenform]]，[[normalenvektor]] n⃗ = (1 | 1 | 1)）。一台激光器放在点 A(3 | 3 | 4)，朝方向 u⃗ 发光。\n\n激光是直线 x⃗ = A + t · u⃗ 的一部分——但只取 **t ≥ 0** 的部分，因为激光器不会向后发光。取 u⃗ = (−1 | −1 | −1) 时，它射到玻璃板上的点 S(1 | 1 | 2)。',
        en: 'A slanted glass pane lies in the [[ebene]] E: x₁ + x₂ + x₃ = 4 ([[koordinatenform]], [[normalenvektor]] n⃗ = (1 | 1 | 1)). A laser stands at the point A(3 | 3 | 4) and shines in the direction u⃗.\n\nThe laser beam is part of the line x⃗ = A + t · u⃗ – but only for **t ≥ 0**, because the laser does not shine backwards. With u⃗ = (−1 | −1 | −1) it hits the pane at the point S(1 | 1 | 2).'
      }
    },
    {
      type: 'task',
      sim: { Z: [2, 0, 2], locked: [] },
      text: {
        de: 'Der blaue Punkt Z(2 | 0 | 2) liegt auf der Scheibe (Probe: 2 + 0 + 2 = 4). Stelle u⃗ so ein, dass der Laser genau Z trifft.',
        zh: '蓝色的点 Z(2 | 0 | 2) 在玻璃板上（检验：2 + 0 + 2 = 4）。调节 u⃗，使激光正好射中 Z。',
        en: 'The blue point Z(2 | 0 | 2) lies on the pane (check: 2 + 0 + 2 = 4). Set u⃗ so that the laser hits Z exactly.'
      },
      goal: s => s.seen.includes('Z'),
      done: {
        de: 'Der Strahl muss von A nach Z zeigen: u⃗ = Z − A = (2 − 3 | 0 − 3 | 2 − 4) = (−1 | −3 | −2). Dann ist Z = A + 1 · u⃗.',
        zh: '光线必须从 A 指向 Z：u⃗ = Z − A = (2 − 3 | 0 − 3 | 2 − 4) = (−1 | −3 | −2)。于是 Z = A + 1 · u⃗。',
        en: 'The beam must point from A to Z: u⃗ = Z − A = (2 − 3 | 0 − 3 | 2 − 4) = (−1 | −3 | −2). Then Z = A + 1 · u⃗.'
      }
    },
    {
      type: 'explain',
      sim: { u: [-1, -3, -2], Z: [2, 0, 2], locked: ['u'] },
      text: {
        de: 'So rechnet man den Treffpunkt aus, ohne zu probieren: Man setzt die Koordinaten des Strahls in die Ebenengleichung ein. Mit x₁ = 3 − t, x₂ = 3 − 3t, x₃ = 4 − 2t:\n\n<span class="formula">(3 − t) + (3 − 3t) + (4 − 2t) = 4 → 10 − 6t = 4 → t = 1</span>\n\nDieses t setzt man in die Geradengleichung ein: S = A + 1 · u⃗ = (2 | 0 | 2). Die Zahl vor dem t ist übrigens n⃗ · u⃗ = 1 · (−1) + 1 · (−3) + 1 · (−2) = −6.',
        zh: '不用试，也能算出交点：把光线上点的坐标代入平面方程。x₁ = 3 − t，x₂ = 3 − 3t，x₃ = 4 − 2t：\n\n<span class="formula">(3 − t) + (3 − 3t) + (4 − 2t) = 4 → 10 − 6t = 4 → t = 1</span>\n\n再把这个 t 代回直线方程：S = A + 1 · u⃗ = (2 | 0 | 2)。顺便说一句，t 前面的系数正是 n⃗ · u⃗ = 1 · (−1) + 1 · (−3) + 1 · (−2) = −6。',
        en: 'This is how to compute the hit point without trying: insert the coordinates of the beam into the plane equation. With x₁ = 3 − t, x₂ = 3 − 3t, x₃ = 4 − 2t:\n\n<span class="formula">(3 − t) + (3 − 3t) + (4 − 2t) = 4 → 10 − 6t = 4 → t = 1</span>\n\nInsert this t into the line equation: S = A + 1 · u⃗ = (2 | 0 | 2). By the way, the number in front of t is n⃗ · u⃗ = 1 · (−1) + 1 · (−3) + 1 · (−2) = −6.'
      }
    },
    {
      type: 'predict',
      sim: { u: [-1, -3, -2], Z: null, reset: true, locked: ['u'] },
      text: {
        de: 'Jetzt wird der Laser auf u⃗ = (1 | −1 | 0) gedreht. Was passiert mit dem Strahl?',
        zh: '现在把激光器转到 u⃗ = (1 | −1 | 0)。光线会怎样？',
        en: 'Now the laser is turned to u⃗ = (1 | −1 | 0). What happens to the beam?'
      },
      options: [
        { de: 'Er trifft die Scheibe in genau einem Punkt.', zh: '它射到玻璃板上的恰好一个点。', en: 'It hits the pane in exactly one point.' },
        { de: 'Er trifft die Scheibe nie – er läuft parallel zu ihr.', zh: '它永远射不到玻璃板——它与玻璃板平行。', en: 'It never hits the pane – it runs parallel to it.' },
        { de: 'Er verläuft ganz in der Scheibe.', zh: '它整条都在玻璃板里。', en: 'It runs entirely inside the pane.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Finde zwei verschiedene Arten, die Scheibe zu verfehlen: eine Richtung, die parallel zur Scheibe läuft, und eine, bei der der Laser von der Scheibe weg zeigt.',
        zh: '找出两种不同的方式让激光射不到玻璃板：一个与玻璃板平行的方向，以及一个让激光背向玻璃板的方向。',
        en: 'Find two different ways to miss the pane: a direction parallel to the pane, and one where the laser points away from the pane.'
      },
      goal: s => s.seen.includes('par') && s.seen.includes('back'),
      done: {
        de: '<ul><li>**Parallel:** n⃗ · u⃗ = 0, z. B. u⃗ = (1 | −1 | 0). Die Gleichung wird 10 + 0 · t = 4 – sie hat keine Lösung. u⃗ steht senkrecht auf n⃗, also läuft der Strahl längs der Ebene.</li><li>**Weg von der Scheibe:** Die Gleichung hat eine Lösung, aber t < 0. Die Gerade schneidet E hinter dem Laser (gestrichelt) – der Strahl selbst nicht.</li></ul>Läge A in der Ebene, hätte man bei n⃗ · u⃗ = 0 unendlich viele Lösungen: Der Strahl liefe dann in der Scheibe.',
        zh: '<ul><li>**平行：** n⃗ · u⃗ = 0，例如 u⃗ = (1 | −1 | 0)。方程变成 10 + 0 · t = 4——无解。u⃗ 与 n⃗ 垂直，所以光线沿着平面走。</li><li>**背向玻璃板：** 方程有解，但 t < 0。直线与 E 的交点在激光器后面（虚线）——光线本身射不到。</li></ul>如果 A 在平面上，那么 n⃗ · u⃗ = 0 时会有无穷多个解：光线就在玻璃板里传播。',
        en: '<ul><li>**Parallel:** n⃗ · u⃗ = 0, e.g. u⃗ = (1 | −1 | 0). The equation becomes 10 + 0 · t = 4 – it has no solution. u⃗ is perpendicular to n⃗, so the beam runs along the plane.</li><li>**Away from the pane:** the equation has a solution, but t < 0. The line meets E behind the laser (dashed) – the beam itself does not.</li></ul>If A lay in the plane, n⃗ · u⃗ = 0 would give infinitely many solutions: the beam would run inside the pane.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wo schneidet die Gerade x⃗ = t · (1 | 2 | 1) die Ebene x₁ + x₂ + x₃ = 4?', zh: '直线 x⃗ = t · (1 | 2 | 1) 与平面 x₁ + x₂ + x₃ = 4 的交点是哪个？', en: 'Where does the line x⃗ = t · (1 | 2 | 1) meet the plane x₁ + x₂ + x₃ = 4?' },
          options: [{ de: 'S(1 | 2 | 1)', zh: 'S(1 | 2 | 1)', en: 'S(1 | 2 | 1)' }, { de: 'S(4 | 8 | 4)', zh: 'S(4 | 8 | 4)', en: 'S(4 | 8 | 4)' }, { de: 'S(2 | 1 | 1)', zh: 'S(2 | 1 | 1)', en: 'S(2 | 1 | 1)' }],
          answer: 0,
          explain: { de: 'Einsetzen: t + 2t + t = 4 → 4t = 4 → t = 1, also S = 1 · (1 | 2 | 1).', zh: '代入：t + 2t + t = 4 → 4t = 4 → t = 1，所以 S = 1 · (1 | 2 | 1)。', en: 'Insert: t + 2t + t = 4 → 4t = 4 → t = 1, so S = 1 · (1 | 2 | 1).' }
        },
        {
          q: { de: 'E: 2x₁ − x₂ + x₃ = 5 und g: x⃗ = (0 | 0 | 1) + t · (1 | 3 | 1). Wie liegen g und E zueinander?', zh: 'E: 2x₁ − x₂ + x₃ = 5，g: x⃗ = (0 | 0 | 1) + t · (1 | 3 | 1)。g 和 E 的位置关系是什么？', en: 'E: 2x₁ − x₂ + x₃ = 5 and g: x⃗ = (0 | 0 | 1) + t · (1 | 3 | 1). How do g and E lie?' },
          options: [{ de: 'g schneidet E in einem Punkt.', zh: 'g 与 E 交于一点。', en: 'g meets E in one point.' }, { de: 'g ist parallel zu E und hat keinen gemeinsamen Punkt.', zh: 'g 与 E 平行，没有公共点。', en: 'g is parallel to E and has no common point.' }, { de: 'g liegt in E.', zh: 'g 在 E 内。', en: 'g lies in E.' }],
          answer: 1,
          explain: { de: 'Einsetzen: 2t − 3t + 1 + t = 5 → 1 = 5, ein Widerspruch. n⃗ · u⃗ = 2 − 3 + 1 = 0: parallel; und (0 | 0 | 1) liegt nicht in E.', zh: '代入：2t − 3t + 1 + t = 5 → 1 = 5，矛盾。n⃗ · u⃗ = 2 − 3 + 1 = 0：平行；而 (0 | 0 | 1) 不在 E 上。', en: 'Insert: 2t − 3t + 1 + t = 5 → 1 = 5, a contradiction. n⃗ · u⃗ = 2 − 3 + 1 = 0: parallel; and (0 | 0 | 1) is not in E.' }
        },
        {
          q: { de: 'Für einen Laser bei A mit Richtung u⃗ liefert das Einsetzen t = −2. Trifft der Laserstrahl die Ebene?', zh: '对于放在 A、方向为 u⃗ 的激光器，代入后得到 t = −2。激光射得到平面吗？', en: 'For a laser at A with direction u⃗, inserting gives t = −2. Does the laser beam hit the plane?' },
          options: [{ de: 'Ja, im Punkt A + 2 · u⃗.', zh: '射得到，在点 A + 2 · u⃗。', en: 'Yes, at the point A + 2 · u⃗.' }, { de: 'Ja, im Punkt A − 2 · u⃗.', zh: '射得到，在点 A − 2 · u⃗。', en: 'Yes, at the point A − 2 · u⃗.' }, { de: 'Nein – der Schnittpunkt der Geraden liegt hinter dem Laser.', zh: '射不到——直线的交点在激光器后面。', en: 'No – the intersection point of the line lies behind the laser.' }],
          answer: 2,
          explain: { de: 'Der Strahl besteht nur aus den Punkten mit t ≥ 0. Die Gerade trifft E zwar in A − 2 · u⃗, aber dieser Punkt liegt hinter dem Laser.', zh: '光线只包含 t ≥ 0 的点。直线确实在 A − 2 · u⃗ 处与 E 相交，但这个点在激光器后面。', en: 'The beam consists only of the points with t ≥ 0. The line does meet E at A − 2 · u⃗, but that point lies behind the laser.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Schnitt Gerade–Ebene: Koordinaten der Geraden in die Koordinatenform einsetzen, nach t auflösen, t in die Geradengleichung einsetzen.</li><li>Eine Lösung → Schnittpunkt. Keine Lösung (n⃗ · u⃗ = 0) → parallel. Unendlich viele → die Gerade liegt in der Ebene.</li><li>Ein Strahl ist nur der Teil mit t ≥ 0: Bei t < 0 verfehlt er die Ebene.</li></ul>',
        zh: '**小结**\n\n<ul><li>求直线与平面的交点：把直线上点的坐标代入坐标方程，解出 t，再把 t 代回直线方程。</li><li>一个解 → 交点。无解（n⃗ · u⃗ = 0）→ 平行。无穷多个解 → 直线在平面内。</li><li>射线只是 t ≥ 0 的部分：t < 0 时它射不到平面。</li></ul>',
        en: '**Summary**\n\n<ul><li>Line meets plane: insert the coordinates of the line into the coordinate form, solve for t, insert t into the line equation.</li><li>One solution → intersection point. No solution (n⃗ · u⃗ = 0) → parallel. Infinitely many → the line lies in the plane.</li><li>A ray is only the part with t ≥ 0: with t < 0 it misses the plane.</li></ul>'
      }
    }
  ]
});
