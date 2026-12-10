/* V-D10 · Spiegelungen im Raum / 空间中的对称变换 / Reflections in space */
Lab.lesson({
  id: 'V-D10',
  requires: [{ src: 'sims/geo3d.js', module: true }],
  sim: () => Sims.geo3d({ mode: 'mirror', mt: 'point', P: [2, 1, 3] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'mirror', mt: 'point', P: [2, 1, 3], locked: ['mt', 'P'] },
      text: {
        de: '**Punktspiegelung.** Bei der Spiegelung am Punkt Z liegt Z genau in der Mitte zwischen P und seinem Bildpunkt P\'. Aus z⃗ = ½ (p⃗ + p⃗\') folgt\n\n<span class="formula">p⃗\' = 2 · z⃗ − p⃗</span>\n\nBeispiel: Z(1 | 1 | 1), P(2 | 1 | 3): P\' = (2 − 2 | 2 − 1 | 2 − 3) = (0 | 1 | −1).',
        zh: '**点对称（中心对称）。**关于点 Z 作对称时，Z 正好是 P 与其像点 P\' 的中点。由 z⃗ = ½ (p⃗ + p⃗\') 得\n\n<span class="formula">p⃗\' = 2 · z⃗ − p⃗</span>\n\n例子：Z(1 | 1 | 1)，P(2 | 1 | 3)：P\' = (2 − 2 | 2 − 1 | 2 − 3) = (0 | 1 | −1)。',
        en: '**Point reflection.** In the reflection in the point Z, Z lies exactly in the middle between P and its image P\'. From z⃗ = ½ (p⃗ + p⃗\') it follows that\n\n<span class="formula">p⃗\' = 2 · z⃗ − p⃗</span>\n\nExample: Z(1 | 1 | 1), P(2 | 1 | 3): P\' = (2 − 2 | 2 − 1 | 2 − 3) = (0 | 1 | −1).'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'mirror', mt: 'point', P: [2, 1, 3], hide: true, locked: ['mt', 'P'] },
      text: {
        de: 'Welcher Punkt ist das Bild von P(3 | 2 | 1) bei der Spiegelung an Z(1 | 1 | 1)?',
        zh: 'P(3 | 2 | 1) 关于 Z(1 | 1 | 1) 对称的像点是哪个？',
        en: 'Which point is the image of P(3 | 2 | 1) under the reflection in Z(1 | 1 | 1)?'
      },
      options: [
        { de: '(−1 | 0 | 1)', zh: '(−1 | 0 | 1)', en: '(−1 | 0 | 1)' },
        { de: '(−3 | −2 | −1)', zh: '(−3 | −2 | −1)', en: '(−3 | −2 | −1)' },
        { de: '(2 | 1 | 0)', zh: '(2 | 1 | 0)', en: '(2 | 1 | 0)' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'mirror', mt: 'point', P: [2, 1, 3], reset: true, locked: ['mt'] },
      text: {
        de: 'Überprüfe: Stelle P(3 | 2 | 1) ein.',
        zh: '检验一下：调到 P(3 | 2 | 1)。',
        en: 'Check: set P(3 | 2 | 1).'
      },
      goal: s => s.seen.includes('m:point:3,2,1'),
      done: {
        de: 'p⃗\' = (2 | 2 | 2) − (3 | 2 | 1) = (−1 | 0 | 1). Die Spiegelung an (0 | 0 | 0) wäre einfach p⃗\' = −p⃗.',
        zh: 'p⃗\' = (2 | 2 | 2) − (3 | 2 | 1) = (−1 | 0 | 1)。关于原点 (0 | 0 | 0) 的对称就是 p⃗\' = −p⃗。',
        en: 'p⃗\' = (2 | 2 | 2) − (3 | 2 | 1) = (−1 | 0 | 1). The reflection in (0 | 0 | 0) would simply be p⃗\' = −p⃗.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'mirror', mt: 'point', P: [3, 2, 1], reset: true, locked: ['mt'] },
      text: {
        de: 'Finde einen Punkt P, der bei der Spiegelung an Z auf sich selbst abgebildet wird (P\' = P).',
        zh: '找出一个点 P，使它关于 Z 对称后仍是它自己（P\' = P）。',
        en: 'Find a point P that is mapped onto itself by the reflection in Z (P\' = P).'
      },
      goal: s => s.seen.includes('fix:point'),
      done: {
        de: 'Nur Z selbst bleibt fest: 2z⃗ − p⃗ = p⃗ ⇔ p⃗ = z⃗. Eine Punktspiegelung hat genau **einen** Fixpunkt.',
        zh: '只有 Z 本身不动：2z⃗ − p⃗ = p⃗ ⇔ p⃗ = z⃗。点对称恰好有**一个**不动点。',
        en: 'Only Z itself stays fixed: 2z⃗ − p⃗ = p⃗ ⇔ p⃗ = z⃗. A point reflection has exactly **one** fixed point.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'mirror', mt: 'line', P: [2, 1, 3], locked: ['mt', 'P'] },
      text: {
        de: '**Spiegelung an einer Geraden.** Man fällt von P das Lot auf die Gerade. Der Lotfußpunkt F ist die Mitte von P und P\': p⃗\' = 2 · f⃗ − p⃗.\n\nAn der x₃-Achse ist das besonders einfach: F(0 | 0 | p₃), also\n\n<span class="formula">P\'(−p₁ | −p₂ | p₃)</span>\n\nIm Raum ist das dasselbe wie eine **Drehung um 180°** um die Achse.',
        zh: '**关于直线的对称。**从 P 向直线作垂线。垂足 F 是 P 与 P\' 的中点：p⃗\' = 2 · f⃗ − p⃗。\n\n关于 x₃ 轴的对称特别简单：F(0 | 0 | p₃)，所以\n\n<span class="formula">P\'(−p₁ | −p₂ | p₃)</span>\n\n在空间中，这与绕该轴**旋转 180°** 是一样的。',
        en: '**Reflection in a line.** Drop the perpendicular from P to the line. The foot F is the midpoint of P and P\': p⃗\' = 2 · f⃗ − p⃗.\n\nFor the x₃-axis this is especially simple: F(0 | 0 | p₃), so\n\n<span class="formula">P\'(−p₁ | −p₂ | p₃)</span>\n\nIn space this is the same as a **rotation by 180°** about the axis.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'mirror', mt: 'line', P: [2, 1, 3], reset: true, locked: ['mt'] },
      text: {
        de: 'Stelle P so ein, dass sein Bild bei der Spiegelung an der x₃-Achse P\'(2 | −1 | 3) ist.',
        zh: '调整 P，使它关于 x₃ 轴对称的像点为 P\'(2 | −1 | 3)。',
        en: 'Set P so that its image under the reflection in the x₃-axis is P\'(2 | −1 | 3).'
      },
      goal: s => s.seen.includes('m:line:-2,1,3'),
      done: {
        de: 'P(−2 | 1 | 3). Spiegelt man zweimal, ist man wieder am Anfang. Darum findet man das Urbild mit derselben Formel.',
        zh: 'P(−2 | 1 | 3)。对称两次就回到原处。所以用同一个公式就能求出原像。',
        en: 'P(−2 | 1 | 3). Reflecting twice brings you back to the start. That is why the same formula gives the original point.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'mirror', mt: 'plane', P: [3, 3, 3], locked: ['mt', 'P'] },
      text: {
        de: '**Spiegelung an einer Ebene** E: x₁ + 2x₂ + 2x₃ = 6 mit dem Normalenvektor n⃗ = (1 | 2 | 2), |n⃗| = 3.\n\n<ul><li>Lotgerade durch P in Richtung n⃗: x⃗ = p⃗ + s · n⃗.</li><li>Schnitt mit E liefert den Lotfußpunkt F: s = −(n⃗ · p⃗ − 6) / |n⃗|².</li><li>Bildpunkt: doppelt so weit, p⃗\' = p⃗ + 2s · n⃗.</li></ul>\n\nBeispiel P(3 | 3 | 3): n⃗ · p⃗ = 15, s = −9 / 9 = −1. F = P − n⃗ = (2 | 1 | 1), P\' = P − 2n⃗ = (1 | −1 | −1). Der Abstand von P zu E ist |s| · |n⃗| = 3.',
        zh: '**关于平面的对称**，平面 E：x₁ + 2x₂ + 2x₃ = 6，法向量 n⃗ = (1 | 2 | 2)，|n⃗| = 3。\n\n<ul><li>过 P 沿 n⃗ 方向的垂线：x⃗ = p⃗ + s · n⃗。</li><li>与 E 的交点就是垂足 F：s = −(n⃗ · p⃗ − 6) / |n⃗|²。</li><li>像点：走两倍远，p⃗\' = p⃗ + 2s · n⃗。</li></ul>\n\n例子 P(3 | 3 | 3)：n⃗ · p⃗ = 15，s = −9 / 9 = −1。F = P − n⃗ = (2 | 1 | 1)，P\' = P − 2n⃗ = (1 | −1 | −1)。P 到 E 的距离为 |s| · |n⃗| = 3。',
        en: '**Reflection in a plane** E: x₁ + 2x₂ + 2x₃ = 6 with normal vector n⃗ = (1 | 2 | 2), |n⃗| = 3.\n\n<ul><li>Perpendicular line through P in direction n⃗: x⃗ = p⃗ + s · n⃗.</li><li>Intersecting with E gives the foot F: s = −(n⃗ · p⃗ − 6) / |n⃗|².</li><li>Image: twice as far, p⃗\' = p⃗ + 2s · n⃗.</li></ul>\n\nExample P(3 | 3 | 3): n⃗ · p⃗ = 15, s = −9 / 9 = −1. F = P − n⃗ = (2 | 1 | 1), P\' = P − 2n⃗ = (1 | −1 | −1). The distance from P to E is |s| · |n⃗| = 3.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'mirror', mt: 'plane', P: [3, 3, 3], hide: true, locked: ['mt', 'P'] },
      text: {
        de: 'Was ist das Bild von P(2 | 0 | 2) bei der Spiegelung an E: x₁ + 2x₂ + 2x₃ = 6?',
        zh: 'P(2 | 0 | 2) 关于 E：x₁ + 2x₂ + 2x₃ = 6 对称的像点是什么？',
        en: 'What is the image of P(2 | 0 | 2) under the reflection in E: x₁ + 2x₂ + 2x₃ = 6?'
      },
      options: [
        { de: 'P selbst', zh: 'P 本身', en: 'P itself' },
        { de: '(0 | 0 | 0)', zh: '(0 | 0 | 0)', en: '(0 | 0 | 0)' },
        { de: '(−2 | 0 | −2)', zh: '(−2 | 0 | −2)', en: '(−2 | 0 | −2)' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'mirror', mt: 'plane', P: [3, 3, 3], reset: true, locked: ['mt'] },
      text: {
        de: 'Finde einen Punkt P, der bei der Spiegelung an E fest bleibt.',
        zh: '找出一个关于 E 对称后不动的点 P。',
        en: 'Find a point P that stays fixed under the reflection in E.'
      },
      goal: s => s.seen.includes('fix:plane'),
      done: {
        de: 'Jeder Punkt **auf** E bleibt fest, z. B. (2 | 0 | 2), (0 | 0 | 3) oder (2 | 2 | 0): Für sie ist n⃗ · p⃗ = 6, also s = 0. Vergleich der Fixpunkte: Punktspiegelung ein Punkt, Geradenspiegelung eine ganze Gerade, Ebenenspiegelung eine ganze Ebene.',
        zh: '**在** E 上的每一点都不动，例如 (2 | 0 | 2)、(0 | 0 | 3) 或 (2 | 2 | 0)：对它们有 n⃗ · p⃗ = 6，所以 s = 0。比较不动点：点对称只有一个点，关于直线的对称是整条直线，关于平面的对称是整个平面。',
        en: 'Every point **on** E stays fixed, e.g. (2 | 0 | 2), (0 | 0 | 3) or (2 | 2 | 0): for them n⃗ · p⃗ = 6, so s = 0. Comparing fixed points: point reflection one point, line reflection a whole line, plane reflection a whole plane.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'P(1 | −2 | 4) wird am Ursprung gespiegelt. Wie lautet P\'?', zh: 'P(1 | −2 | 4) 关于原点对称。P\' 是什么？', en: 'P(1 | −2 | 4) is reflected in the origin. What is P\'?' },
          options: [{ de: '(−1 | 2 | −4)', zh: '(−1 | 2 | −4)', en: '(−1 | 2 | −4)' }, { de: '(1 | 2 | −4)', zh: '(1 | 2 | −4)', en: '(1 | 2 | −4)' }, { de: '(−1 | −2 | 4)', zh: '(−1 | −2 | 4)', en: '(−1 | −2 | 4)' }],
          answer: 0,
          explain: { de: 'Spiegelung am Ursprung: p⃗\' = −p⃗.', zh: '关于原点对称：p⃗\' = −p⃗。', en: 'Reflection in the origin: p⃗\' = −p⃗.' }
        },
        {
          q: { de: 'P(2 | 5 | 3) wird an der x₁x₂-Ebene (x₃ = 0) gespiegelt. Wie lautet P\'?', zh: 'P(2 | 5 | 3) 关于 x₁x₂ 平面（x₃ = 0）对称。P\' 是什么？', en: 'P(2 | 5 | 3) is reflected in the x₁x₂-plane (x₃ = 0). What is P\'?' },
          options: [{ de: '(2 | 5 | −3)', zh: '(2 | 5 | −3)', en: '(2 | 5 | −3)' }, { de: '(−2 | −5 | 3)', zh: '(−2 | −5 | 3)', en: '(−2 | −5 | 3)' }, { de: '(2 | 5 | 0)', zh: '(2 | 5 | 0)', en: '(2 | 5 | 0)' }],
          answer: 0,
          explain: { de: 'Der Lotfußpunkt ist (2 | 5 | 0); nur die x₃-Koordinate wechselt das Vorzeichen. (2 | 5 | 0) wäre der Lotfußpunkt, nicht das Bild.', zh: '垂足是 (2 | 5 | 0)；只有 x₃ 坐标变号。(2 | 5 | 0) 是垂足，不是像点。', en: 'The foot of the perpendicular is (2 | 5 | 0); only the x₃-coordinate changes sign. (2 | 5 | 0) would be the foot, not the image.' }
        },
        {
          q: { de: 'Bei einer Punktspiegelung ist A(4 | 0 | 2) das Bild von B(0 | 2 | 0). Wo liegt das Spiegelzentrum Z?', zh: '在一个点对称下，A(4 | 0 | 2) 是 B(0 | 2 | 0) 的像。对称中心 Z 在哪里？', en: 'In a point reflection, A(4 | 0 | 2) is the image of B(0 | 2 | 0). Where is the centre Z?' },
          options: [{ de: '(2 | 1 | 1)', zh: '(2 | 1 | 1)', en: '(2 | 1 | 1)' }, { de: '(4 | 2 | 2)', zh: '(4 | 2 | 2)', en: '(4 | 2 | 2)' }, { de: '(4 | −2 | 2)', zh: '(4 | −2 | 2)', en: '(4 | −2 | 2)' }],
          answer: 0,
          explain: { de: 'Z ist der Mittelpunkt von A und B: ½ · ((4 | 0 | 2) + (0 | 2 | 0)) = (2 | 1 | 1).', zh: 'Z 是 A 与 B 的中点：½ × ((4 | 0 | 2) + (0 | 2 | 0)) = (2 | 1 | 1)。', en: 'Z is the midpoint of A and B: ½ · ((4 | 0 | 2) + (0 | 2 | 0)) = (2 | 1 | 1).' }
        },
        {
          q: { de: 'Wie viele Fixpunkte hat die Spiegelung an einer Ebene?', zh: '关于平面的对称有多少个不动点？', en: 'How many fixed points does the reflection in a plane have?' },
          options: [{ de: 'Unendlich viele: alle Punkte der Ebene', zh: '无穷多个：平面上的所有点', en: 'Infinitely many: all points of the plane' }, { de: 'Genau einen', zh: '恰好一个', en: 'Exactly one' }, { de: 'Keinen', zh: '没有', en: 'None' }],
          answer: 0,
          explain: { de: 'Für Punkte auf der Ebene ist der Abstand 0, sie werden auf sich selbst abgebildet.', zh: '平面上的点到平面的距离为 0，它们的像就是它们自己。', en: 'Points on the plane have distance 0 and are mapped onto themselves.' }
        }
      ]
    }
  ]
});
