/* V-D03 · Ebenen im Raum / 空间中的平面 / Planes in space */
Lab.lesson({
  id: 'V-D03',
  requires: ['sims/space.js', { src: 'sims/space3d.js', module: true }],
  sim: () => Sims.space3d({ mode: 'plane', a: [0, 0, 2], u: [2, 0, -1], v: [0, 2, -1] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'plane', a: [0, 0, 2], u: [2, 0, -1], v: [0, 2, -1], s: 0, t: 0, B: null, trace: false, reset: true, locked: ['s', 't', 'trace'] },
      text: {
        de: 'Für eine [[ebene]] braucht man einen Punkt A und **zwei** Richtungen, die nicht parallel sind (orange und grün):\n\n<span class="formula">E: x⃗ = OA⃗ + s · u⃗ + t · v⃗</span>\n\nHier ist A(0 | 0 | 2), u⃗ = (2 | 0 | −1), v⃗ = (0 | 2 | −1). Mit den beiden Parametern s und t erreicht man jeden Punkt der Ebene: s Schritte entlang u⃗, dann t Schritte entlang v⃗.',
        zh: '确定一个[[ebene]]需要一个点 A 和**两个**不平行的方向（橙色和绿色）：\n\n<span class="formula">E: x⃗ = OA⃗ + s · u⃗ + t · v⃗</span>\n\n这里 A(0 | 0 | 2)，u⃗ = (2 | 0 | −1)，v⃗ = (0 | 2 | −1)。用两个参数 s 和 t 可以到达平面上的每一个点：沿 u⃗ 走 s 步，再沿 v⃗ 走 t 步。',
        en: 'A [[ebene]] needs a point A and **two** directions that are not parallel (orange and green):\n\n<span class="formula">E: x⃗ = OA⃗ + s · u⃗ + t · v⃗</span>\n\nHere A(0 | 0 | 2), u⃗ = (2 | 0 | −1), v⃗ = (0 | 2 | −1). With the two parameters s and t you reach every point of the plane: s steps along u⃗, then t steps along v⃗.'
      }
    },
    {
      type: 'task',
      sim: { B: [2, 2, 0], locked: ['trace'] },
      text: {
        de: 'Bringe X mit den Reglern s und t auf den blauen Punkt P(2 | 2 | 0).',
        zh: '用调节器 s 和 t 把 X 移到蓝色的点 P(2 | 2 | 0)。',
        en: 'Use the controls s and t to bring X onto the blue point P(2 | 2 | 0).'
      },
      goal: s => s.seen.includes('X|2,2,0'),
      done: {
        de: 's = 1 und t = 1: (0 | 0 | 2) + (2 | 0 | −1) + (0 | 2 | −1) = (2 | 2 | 0). P liegt also in der Ebene – sogar in der x₁x₂-Ebene, auf dem „Boden“.',
        zh: 's = 1，t = 1：(0 | 0 | 2) + (2 | 0 | −1) + (0 | 2 | −1) = (2 | 2 | 0)。所以 P 在这个平面上——而且也在 x₁x₂ 平面，也就是“地面”上。',
        en: 's = 1 and t = 1: (0 | 0 | 2) + (2 | 0 | −1) + (0 | 2 | −1) = (2 | 2 | 0). So P lies in the plane – and also in the x₁x₂-plane, on the “floor”.'
      }
    },
    {
      type: 'predict',
      sim: { B: null, locked: ['s', 't', 'trace'] },
      text: {
        de: 'Liegt der Punkt Q(4 | 0 | 0) auf der x₁-Achse ebenfalls in der Ebene E?',
        zh: 'x₁ 轴上的点 Q(4 | 0 | 0) 也在平面 E 上吗？',
        en: 'Does the point Q(4 | 0 | 0) on the x₁-axis also lie in the plane E?'
      },
      options: [
        { de: 'Ja, mit s = 2 und t = 0.', zh: '在，s = 2，t = 0。', en: 'Yes, with s = 2 and t = 0.' },
        { de: 'Nein, die Ebene trifft die x₁-Achse nicht.', zh: '不在，这个平面和 x₁ 轴不相交。', en: 'No, the plane does not meet the x₁-axis.' },
        { de: 'Nein, Punkte auf Achsen liegen nie in schrägen Ebenen.', zh: '不在，坐标轴上的点从来不在斜的平面上。', en: 'No, points on axes never lie in slanting planes.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { B: [4, 0, 0], Bn: 'Q', locked: ['trace'] },
      text: {
        de: 'Prüfe es: Bringe X auf Q(4 | 0 | 0).',
        zh: '检验一下：把 X 移到 Q(4 | 0 | 0)。',
        en: 'Check it: bring X onto Q(4 | 0 | 0).'
      },
      goal: s => s.seen.includes('X|4,0,0'),
      done: {
        de: 's = 2, t = 0: (0 | 0 | 2) + 2 · (2 | 0 | −1) = (4 | 0 | 0). Dort durchstößt die Ebene die x₁-Achse – ein [[spurpunkt]].',
        zh: 's = 2，t = 0：(0 | 0 | 2) + 2 · (2 | 0 | −1) = (4 | 0 | 0)。平面在这里穿过 x₁ 轴——这是一个[[spurpunkt]]。',
        en: 's = 2, t = 0: (0 | 0 | 2) + 2 · (2 | 0 | −1) = (4 | 0 | 0). There the plane pierces the x₁-axis – an [[spurpunkt]].'
      }
    },
    {
      type: 'task',
      sim: { B: null, locked: [] },
      text: {
        de: 'Schalte „Spurpunkte zeigen“ ein: die Punkte, in denen E die drei Achsen trifft.',
        zh: '打开“显示与坐标轴的交点”：平面 E 与三条坐标轴相交的点。',
        en: 'Switch on “Show axis intercepts”: the points where E meets the three axes.'
      },
      goal: s => s.seen.includes('trace'),
      done: {
        de: 'S₁(4 | 0 | 0), S₂(0 | 4 | 0), S₃(0 | 0 | 2). Das violette Dreieck ist das Stück der Ebene über dem Boden zwischen den Achsen – so zeichnet man Ebenen im Heft.\n\nAlle Punkte von E erfüllen außerdem eine einzige Gleichung, die [[koordinatenform]]:\n\n<span class="formula">E: x₁ + x₂ + 2x₃ = 4</span>\n\nProbe: S₁: 4 + 0 + 0 = 4 ✓, S₃: 0 + 0 + 2 · 2 = 4 ✓, P: 2 + 2 + 0 = 4 ✓. Woher diese Gleichung kommt, siehst du beim Skalarprodukt.',
        zh: 'S₁(4 | 0 | 0)，S₂(0 | 4 | 0)，S₃(0 | 0 | 2)。紫色三角形是平面在地面以上、三条坐标轴之间的那一块——在本子上就是这样画平面的。\n\n此外，E 上所有的点都满足同一个方程，即[[koordinatenform]]：\n\n<span class="formula">E: x₁ + x₂ + 2x₃ = 4</span>\n\n检验：S₁：4 + 0 + 0 = 4 ✓，S₃：0 + 0 + 2 × 2 = 4 ✓，P：2 + 2 + 0 = 4 ✓。这个方程是怎么来的，在“数量积”一课中会看到。',
        en: 'S₁(4 | 0 | 0), S₂(0 | 4 | 0), S₃(0 | 0 | 2). The violet triangle is the piece of the plane above the floor between the axes – that is how planes are drawn in exercise books.\n\nAll points of E also satisfy one single equation, the [[koordinatenform]]:\n\n<span class="formula">E: x₁ + x₂ + 2x₃ = 4</span>\n\nCheck: S₁: 4 + 0 + 0 = 4 ✓, S₃: 0 + 0 + 2 · 2 = 4 ✓, P: 2 + 2 + 0 = 4 ✓. Where this equation comes from you will see with the dot product.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Liegt der Punkt (1 | 1 | 1) in E: x₁ + x₂ + 2x₃ = 4?', zh: '点 (1 | 1 | 1) 在 E: x₁ + x₂ + 2x₃ = 4 上吗？', en: 'Does the point (1 | 1 | 1) lie in E: x₁ + x₂ + 2x₃ = 4?' },
          options: [{ de: 'Nein, 1 + 1 + 1 = 3', zh: '不在，1 + 1 + 1 = 3', en: 'No, 1 + 1 + 1 = 3' }, { de: 'Ja, 1 + 1 + 2 = 4', zh: '在，1 + 1 + 2 = 4', en: 'Yes, 1 + 1 + 2 = 4' }, { de: 'Das kann man ohne Parameter nicht sagen.', zh: '没有参数就没法判断。', en: 'You cannot tell without parameters.' }],
          answer: 1,
          explain: { de: 'x₃ wird mit 2 multipliziert: 1 + 1 + 2 · 1 = 4 ✓.', zh: 'x₃ 要乘以 2：1 + 1 + 2 × 1 = 4 ✓。', en: 'x₃ is multiplied by 2: 1 + 1 + 2 · 1 = 4 ✓.' }
        },
        {
          q: { de: 'Wo trifft die Ebene 2x₁ + x₂ + 4x₃ = 8 die x₃-Achse?', zh: '平面 2x₁ + x₂ + 4x₃ = 8 与 x₃ 轴交于哪一点？', en: 'Where does the plane 2x₁ + x₂ + 4x₃ = 8 meet the x₃-axis?' },
          options: [{ de: '(0 | 0 | 8)', zh: '(0 | 0 | 8)', en: '(0 | 0 | 8)' }, { de: '(0 | 0 | 4)', zh: '(0 | 0 | 4)', en: '(0 | 0 | 4)' }, { de: '(0 | 0 | 2)', zh: '(0 | 0 | 2)', en: '(0 | 0 | 2)' }],
          answer: 2,
          explain: { de: 'Auf der x₃-Achse ist x₁ = x₂ = 0: 4x₃ = 8 → x₃ = 2.', zh: '在 x₃ 轴上 x₁ = x₂ = 0：4x₃ = 8 → x₃ = 2。', en: 'On the x₃-axis x₁ = x₂ = 0: 4x₃ = 8 → x₃ = 2.' }
        },
        {
          q: { de: 'Warum braucht eine Ebene zwei Richtungsvektoren, die nicht parallel sind?', zh: '为什么平面需要两个不平行的方向向量？', en: 'Why does a plane need two direction vectors that are not parallel?' },
          options: [{ de: 'Mit zwei parallelen Richtungen kommt man nur entlang einer Geraden voran.', zh: '两个平行的方向只能沿着一条直线走。', en: 'With two parallel directions you only move along one line.' }, { de: 'Damit die Ebene durch den Ursprung geht.', zh: '为了让平面经过原点。', en: 'So that the plane passes through the origin.' }, { de: 'Das ist nur eine Vereinbarung, es ginge auch mit einer.', zh: '这只是规定，用一个也行。', en: 'It is only a convention; one would do as well.' }],
          answer: 0,
          explain: { de: 'Sind u⃗ und v⃗ parallel, dann ist s · u⃗ + t · v⃗ immer ein Vielfaches von u⃗ – man bleibt auf einer Geraden.', zh: '如果 u⃗ 和 v⃗ 平行，s · u⃗ + t · v⃗ 总是 u⃗ 的倍数——只能停留在一条直线上。', en: 'If u⃗ and v⃗ are parallel, s · u⃗ + t · v⃗ is always a multiple of u⃗ – you stay on one line.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { trace: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Parameterform einer [[ebene]]: E: x⃗ = OA⃗ + s · u⃗ + t · v⃗, u⃗ und v⃗ nicht parallel.</li><li>Punktprobe: passende s und t suchen.</li><li>[[spurpunkt]]e: Schnittpunkte mit den Achsen; das Spurdreieck zeigt die Lage der Ebene.</li><li>[[koordinatenform]]: eine Gleichung a·x₁ + b·x₂ + c·x₃ = d, hier x₁ + x₂ + 2x₃ = 4.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[ebene]]的参数式：E: x⃗ = OA⃗ + s · u⃗ + t · v⃗，u⃗ 和 v⃗ 不平行。</li><li>点的检验：寻找合适的 s 和 t。</li><li>[[spurpunkt]]：与坐标轴的交点；由它们组成的三角形显示平面的位置。</li><li>[[koordinatenform]]：一个方程 a·x₁ + b·x₂ + c·x₃ = d，这里是 x₁ + x₂ + 2x₃ = 4。</li></ul>',
        en: '**Summary**\n\n<ul><li>Parametric form of a [[ebene]]: E: x⃗ = OA⃗ + s · u⃗ + t · v⃗, u⃗ and v⃗ not parallel.</li><li>Point test: look for suitable s and t.</li><li>[[spurpunkt]]s: the points where the axes meet the plane; their triangle shows where the plane lies.</li><li>[[koordinatenform]]: one equation a·x₁ + b·x₂ + c·x₃ = d, here x₁ + x₂ + 2x₃ = 4.</li></ul>'
      }
    }
  ]
});
