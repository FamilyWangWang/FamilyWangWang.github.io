/* V-C01 · Punkte im räumlichen Koordinatensystem / 空间直角坐标系中的点 / Points in a 3D coordinate system */
const LOCK_ALL = ['x1', 'x2', 'x3'];
Lab.lesson({
  id: 'V-C01',
  requires: ['sims/coords.js', { src: 'sims/coords3d.js', module: true }],
  sim: () => Sims.coords3d({ p: [2, 3, 4] }),
  steps: [
    {
      type: 'explain',
      sim: { p: [2, 3, 4], q: null, path: true, dist: false, reset: true, locked: LOCK_ALL },
      text: {
        de: 'Im Raum braucht man drei Achsen. Im [[koordinatensystem|räumlichen Koordinatensystem]] der Schule zeigt die x₁-Achse (rot) schräg nach vorn auf dich zu, die x₂-Achse (grün) nach rechts und die x₃-Achse (blau) nach oben. Sie schneiden sich im [[ursprung]] O(0 | 0 | 0).\n\nDer Punkt P(2 | 3 | 4) hat drei [[koordinate]]n. Man erreicht ihn so: vom Ursprung 2 Schritte in x₁-Richtung, dann 3 Schritte in x₂-Richtung, dann 4 Schritte nach oben. Die gestrichelte Linie zeigt diesen Weg.',
        zh: '在空间中需要三条坐标轴。在学校用的[[koordinatensystem]]中，x₁ 轴（红色）斜着朝前指向你，x₂ 轴（绿色）指向右边，x₃ 轴（蓝色）指向上方。它们相交于[[ursprung]] O(0 | 0 | 0)。\n\n点 P(2 | 3 | 4) 有三个[[koordinate]]。这样走到它：从原点出发，沿 x₁ 方向走 2 步，再沿 x₂ 方向走 3 步，然后向上走 4 步。虚线显示的就是这条路。',
        en: 'In space you need three axes. In the school [[koordinatensystem]] the x₁-axis (red) points diagonally forward towards you, the x₂-axis (green) to the right and the x₃-axis (blue) upwards. They meet at the [[ursprung]] O(0 | 0 | 0).\n\nThe point P(2 | 3 | 4) has three [[koordinate]]s. You reach it like this: from the origin 2 steps in the x₁-direction, then 3 steps in the x₂-direction, then 4 steps up. The dashed line shows this way.'
      }
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Verschiebe P mit den drei Reglern zum Punkt **A(3 | −2 | 1)**. Drehe die Ansicht, um sicher zu sein.',
        zh: '用三个调节器把 P 移到点 **A(3 | −2 | 1)**。旋转视角确认一下。',
        en: 'Use the three controls to move P to the point **A(3 | −2 | 1)**. Turn the view to make sure.'
      },
      goal: s => s.p[0] === 3 && s.p[1] === -2 && s.p[2] === 1,
      done: {
        de: 'Eine negative Koordinate heißt: in die Gegenrichtung der Achse. Hier geht es 2 Schritte nach links statt nach rechts.',
        zh: '坐标是负数，表示朝坐标轴的反方向走。这里是向左走 2 步，而不是向右。',
        en: 'A negative coordinate means: against the direction of the axis. Here you go 2 steps to the left instead of the right.'
      }
    },
    {
      type: 'predict',
      sim: { p: [0, 0, 0], q: [1, 4, 2], locked: LOCK_ALL },
      text: {
        de: 'Jetzt ist ein blauer Punkt Q mit seinem Weg zu sehen. Drehe die Ansicht und lies seine Koordinaten ab. Welche sind es?',
        zh: '现在能看到一个蓝色的点 Q 和它的路线。旋转视角，读出它的坐标。是哪一组？',
        en: 'Now a blue point Q is shown with its way. Turn the view and read off its coordinates. Which are they?'
      },
      options: [
        { de: 'Q(4 | 1 | 2)', zh: 'Q(4 | 1 | 2)', en: 'Q(4 | 1 | 2)' },
        { de: 'Q(1 | 4 | 2)', zh: 'Q(1 | 4 | 2)', en: 'Q(1 | 4 | 2)' },
        { de: 'Q(1 | 2 | 4)', zh: 'Q(1 | 2 | 4)', en: 'Q(1 | 2 | 4)' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Prüfe es: Schiebe P genau auf Q. Dann werden die Koordinaten von Q angezeigt.',
        zh: '检验一下：把 P 正好移到 Q 上。这时会显示 Q 的坐标。',
        en: 'Check it: move P exactly onto Q. Then the coordinates of Q are shown.'
      },
      goal: s => s.seen.includes('onQ'),
      done: {
        de: 'Q(1 | 4 | 2): 1 Schritt nach vorn, 4 nach rechts, 2 nach oben. Die Reihenfolge der Koordinaten ist immer x₁, x₂, x₃.',
        zh: 'Q(1 | 4 | 2)：向前 1 步，向右 4 步，向上 2 步。坐标的顺序永远是 x₁、x₂、x₃。',
        en: 'Q(1 | 4 | 2): 1 step forward, 4 to the right, 2 up. The order of the coordinates is always x₁, x₂, x₃.'
      }
    },
    {
      type: 'predict',
      sim: { q: null, locked: LOCK_ALL },
      text: {
        de: 'Wo liegen alle Punkte, deren x₃-Koordinate 0 ist?',
        zh: 'x₃ 坐标为 0 的点都在哪里？',
        en: 'Where do all the points lie whose x₃-coordinate is 0?'
      },
      options: [
        { de: 'auf der x₃-Achse', zh: '在 x₃ 轴上', en: 'on the x₃-axis' },
        { de: 'in der x₁x₂-Ebene – dem „Boden“ mit dem Gitter', zh: '在 x₁x₂ 平面上——也就是有网格的“地面”', en: 'in the x₁x₂-plane – the “floor” with the grid' },
        { de: 'nur im Ursprung', zh: '只在原点', en: 'only at the origin' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Setze P auf die x₂-Achse, 3 Einheiten rechts vom Ursprung. Achte auf den Text unter „Der Punkt P“.',
        zh: '把 P 放到 x₂ 轴上，在原点右边 3 个单位处。注意“点 P”下面的文字。',
        en: 'Put P on the x₂-axis, 3 units to the right of the origin. Watch the text under “The point P”.'
      },
      goal: s => s.p[0] === 0 && s.p[1] === 3 && s.p[2] === 0,
      done: {
        de: 'P(0 | 3 | 0). Auf einer Achse sind **zwei** Koordinaten 0; in einer [[koordinatenebene]] (x₁x₂-, x₁x₃- oder x₂x₃-Ebene) ist **eine** Koordinate 0.',
        zh: 'P(0 | 3 | 0)。在坐标轴上的点有**两个**坐标为 0；在[[koordinatenebene]]（x₁x₂、x₁x₃ 或 x₂x₃ 平面）上的点有**一个**坐标为 0。',
        en: 'P(0 | 3 | 0). On an axis **two** coordinates are 0; in a [[koordinatenebene]] (the x₁x₂-, x₁x₃- or x₂x₃-plane) **one** coordinate is 0.'
      }
    },
    {
      type: 'task',
      sim: { dist: true, locked: [] },
      text: {
        de: 'Der Abstand vom Ursprung folgt aus Pythagoras im Raum: |OP| = √(x₁² + x₂² + x₃²). Finde einen Punkt mit ganzzahligen Koordinaten, der **genau 3** vom Ursprung entfernt ist, aber auf **keiner Achse** liegt.',
        zh: '到原点的距离由空间中的勾股定理得到：|OP| = √(x₁² + x₂² + x₃²)。找一个坐标都是整数的点，它到原点的距离**正好是 3**，但**不在任何坐标轴上**。',
        en: 'The distance from the origin follows from Pythagoras in space: |OP| = √(x₁² + x₂² + x₃²). Find a point with whole-number coordinates that is **exactly 3** from the origin but lies on **no axis**.'
      },
      goal: s => s.p[0] ** 2 + s.p[1] ** 2 + s.p[2] ** 2 === 9 && s.p.filter(v => v === 0).length < 2,
      done: {
        de: 'Das klappt nur mit den Zahlen 1, 2, 2 (in irgendeiner Reihenfolge, auch mit Minuszeichen): 1 + 4 + 4 = 9, also |OP| = 3. Zum Beispiel P(1 | 2 | 2) oder P(−2 | 1 | 2).',
        zh: '只有用 1、2、2 这几个数才行（顺序任意，也可以带负号）：1 + 4 + 4 = 9，所以 |OP| = 3。例如 P(1 | 2 | 2) 或 P(−2 | 1 | 2)。',
        en: 'This only works with the numbers 1, 2, 2 (in any order, also with minus signs): 1 + 4 + 4 = 9, so |OP| = 3. For example P(1 | 2 | 2) or P(−2 | 1 | 2).'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wo liegt der Punkt (0 | 0 | 5)?', zh: '点 (0 | 0 | 5) 在哪里？', en: 'Where does the point (0 | 0 | 5) lie?' },
          options: [{ de: 'auf der x₃-Achse', zh: '在 x₃ 轴上', en: 'on the x₃-axis' }, { de: 'in der x₁x₂-Ebene', zh: '在 x₁x₂ 平面上', en: 'in the x₁x₂-plane' }, { de: 'auf der x₁-Achse', zh: '在 x₁ 轴上', en: 'on the x₁-axis' }],
          answer: 0,
          explain: { de: 'x₁ = x₂ = 0: Er liegt 5 Einheiten über dem Ursprung auf der x₃-Achse.', zh: 'x₁ = x₂ = 0：它在 x₃ 轴上，原点上方 5 个单位处。', en: 'x₁ = x₂ = 0: it lies 5 units above the origin on the x₃-axis.' }
        },
        {
          q: { de: 'Wie weit ist der Punkt (2 | 3 | 6) vom Ursprung entfernt?', zh: '点 (2 | 3 | 6) 到原点的距离是多少？', en: 'How far is the point (2 | 3 | 6) from the origin?' },
          options: [{ de: '11', zh: '11', en: '11' }, { de: '√13', zh: '√13', en: '√13' }, { de: '7', zh: '7', en: '7' }],
          answer: 2,
          explain: { de: '√(4 + 9 + 36) = √49 = 7.', zh: '√(4 + 9 + 36) = √49 = 7。', en: '√(4 + 9 + 36) = √49 = 7.' }
        },
        {
          q: { de: 'In welcher Koordinatenebene liegt der Punkt (−1 | 0 | 2)?', zh: '点 (−1 | 0 | 2) 在哪个坐标平面上？', en: 'In which coordinate plane does the point (−1 | 0 | 2) lie?' },
          options: [{ de: 'in der x₁x₂-Ebene', zh: '在 x₁x₂ 平面上', en: 'in the x₁x₂-plane' }, { de: 'in der x₁x₃-Ebene', zh: '在 x₁x₃ 平面上', en: 'in the x₁x₃-plane' }, { de: 'in der x₂x₃-Ebene', zh: '在 x₂x₃ 平面上', en: 'in the x₂x₃-plane' }],
          answer: 1,
          explain: { de: 'Die x₂-Koordinate ist 0, also liegt er in der Ebene, die von der x₁- und der x₃-Achse aufgespannt wird.', zh: 'x₂ 坐标是 0，所以它在由 x₁ 轴和 x₃ 轴确定的平面上。', en: 'The x₂-coordinate is 0, so it lies in the plane spanned by the x₁- and x₃-axes.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { p: [2, 3, 4], q: null, dist: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[koordinatensystem]]: x₁ nach vorn, x₂ nach rechts, x₃ nach oben; Schnittpunkt ist der [[ursprung]].</li><li>P(x₁ | x₂ | x₃): x₁ Schritte nach vorn, x₂ nach rechts, x₃ nach oben; negative Werte in die Gegenrichtung.</li><li>Auf einer Achse: zwei Koordinaten 0. In einer [[koordinatenebene]]: eine Koordinate 0.</li><li>|OP| = √(x₁² + x₂² + x₃²).</li></ul>',
        zh: '**小结**\n\n<ul><li>[[koordinatensystem]]：x₁ 朝前，x₂ 朝右，x₃ 朝上；三轴的交点是[[ursprung]]。</li><li>P(x₁ | x₂ | x₃)：向前 x₁ 步，向右 x₂ 步，向上 x₃ 步；负值表示反方向。</li><li>在坐标轴上：两个坐标为 0。在[[koordinatenebene]]上：一个坐标为 0。</li><li>|OP| = √(x₁² + x₂² + x₃²)。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[koordinatensystem]]: x₁ forward, x₂ to the right, x₃ up; they meet at the [[ursprung]].</li><li>P(x₁ | x₂ | x₃): x₁ steps forward, x₂ to the right, x₃ up; negative values in the opposite direction.</li><li>On an axis: two coordinates are 0. In a [[koordinatenebene]]: one coordinate is 0.</li><li>|OP| = √(x₁² + x₂² + x₃²).</li></ul>'
      }
    }
  ]
});
