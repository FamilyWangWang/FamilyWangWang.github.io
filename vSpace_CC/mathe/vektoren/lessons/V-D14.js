/* V-D14 · Das Gauß-Verfahren / 高斯消元法 / Gaussian elimination */
Lab.lesson({
  id: 'V-D14',
  requires: [{ src: 'sims/lin3d.js', module: true }],
  sim: () => Sims.lin3d({ mode: 'gauss', step: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'gauss', step: 0, locked: ['step'] },
      text: {
        de: 'Beim [[gauss_verfahren|Gauß-Verfahren]] formt man das System so lange um, bis man die Lösung ablesen kann. Erlaubt sind Umformungen, die die Lösungsmenge nicht ändern:\n\n• eine Gleichung mit einer Zahl ≠ 0 multiplizieren,\n• ein Vielfaches einer Gleichung zu einer anderen addieren,\n• Gleichungen vertauschen.\n\nIm Bild heißt das: Die Ebenen drehen sich, aber ihr gemeinsamer Punkt bleibt, wo er ist.',
        zh: '用[[gauss_verfahren|高斯消元法]]时，不断对方程组变形，直到能直接读出解。允许的是不改变解集的变形：\n\n• 把一个方程乘以一个不为 0 的数；\n• 把一个方程的倍数加到另一个方程上；\n• 交换方程的位置。\n\n在图上，这意味着：平面在转动，但它们的公共点保持不动。',
        en: 'In [[gauss_verfahren|Gaussian elimination]] the system is transformed until the solution can be read off. Allowed are transformations that do not change the solution set:\n\n• multiply an equation by a number ≠ 0,\n• add a multiple of one equation to another,\n• swap equations.\n\nIn the picture this means: the planes turn, but their common point stays where it is.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'gauss', step: 0, reset: true },
      text: {
        de: 'Führe den ersten Schritt aus: E2 − E1.',
        zh: '做第一步：E2 − E1。',
        en: 'Carry out the first step: E2 − E1.'
      },
      goal: s => s.seen.includes('g:1'),
      done: {
        de: '(x₁ − x₂ + 2x₃) − (x₁ + x₂ + x₃) = 4 − 4 ergibt −2x₂ + x₃ = 0. x₁ ist verschwunden: Die neue Ebene E2\' ist **parallel zur x₁-Achse**. Sie geht trotzdem durch den alten Schnittpunkt.',
        zh: '(x₁ − x₂ + 2x₃) − (x₁ + x₂ + x₃) = 4 − 4，得 −2x₂ + x₃ = 0。x₁ 消失了：新平面 E2\' **平行于 x₁ 轴**。但它仍然经过原来的交点。',
        en: '(x₁ − x₂ + 2x₃) − (x₁ + x₂ + x₃) = 4 − 4 gives −2x₂ + x₃ = 0. x₁ has disappeared: the new plane E2\' is **parallel to the x₁-axis**. It still passes through the old intersection point.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'gauss', step: 1, hide: true, locked: ['step'] },
      text: {
        de: 'E3: 2x₁ + x₂ − x₃ = 1. Mit welcher Umformung verschwindet x₁ auch aus E3?',
        zh: 'E3：2x₁ + x₂ − x₃ = 1。用哪种变形可以把 E3 中的 x₁ 也消去？',
        en: 'E3: 2x₁ + x₂ − x₃ = 1. Which transformation also removes x₁ from E3?'
      },
      options: [
        { de: 'E3 − 2 · E1', zh: 'E3 − 2 · E1', en: 'E3 − 2 · E1' },
        { de: 'E3 − E1', zh: 'E3 − E1', en: 'E3 − E1' },
        { de: 'E3 + E2\'', zh: 'E3 + E2\'', en: 'E3 + E2\'' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'gauss', step: 1, reset: true },
      text: {
        de: 'Überprüfe: Gehe zu Schritt 2.',
        zh: '检验一下：进入第 2 步。',
        en: 'Check: go to step 2.'
      },
      goal: s => s.seen.includes('g:2'),
      done: {
        de: '(2x₁ + x₂ − x₃) − 2 · (x₁ + x₂ + x₃) = 1 − 8 ergibt −x₂ − 3x₃ = −7. Jetzt enthalten E2\' und E3\' nur noch x₂ und x₃: ein System mit zwei Unbekannten.',
        zh: '(2x₁ + x₂ − x₃) − 2 × (x₁ + x₂ + x₃) = 1 − 8，得 −x₂ − 3x₃ = −7。现在 E2\' 和 E3\' 只含 x₂ 和 x₃：成了一个二元方程组。',
        en: '(2x₁ + x₂ − x₃) − 2 · (x₁ + x₂ + x₃) = 1 − 8 gives −x₂ − 3x₃ = −7. Now E2\' and E3\' contain only x₂ and x₃: a system in two unknowns.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'gauss', step: 2, hide: true, locked: ['step'] },
      text: {
        de: 'Im nächsten Schritt wird mit 2 · E3\' − E2\' auch x₂ entfernt. Wie liegt die entstehende Ebene E3\'\'?',
        zh: '下一步用 2 · E3\' − E2\' 把 x₂ 也消去。得到的平面 E3\'\' 是什么样的？',
        en: 'In the next step x₂ is also removed with 2 · E3\' − E2\'. How does the resulting plane E3\'\' lie?'
      },
      options: [
        { de: 'Waagerecht: x₃ = konstant', zh: '水平的：x₃ = 常数', en: 'Horizontal: x₃ = constant' },
        { de: 'Senkrecht zur x₁-Achse', zh: '垂直于 x₁ 轴', en: 'Perpendicular to the x₁-axis' },
        { de: 'Sie geht durch den Ursprung.', zh: '它经过原点。', en: 'It passes through the origin.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'gauss', step: 2, reset: true },
      text: {
        de: 'Überprüfe: Gehe zu Schritt 3.',
        zh: '检验一下：进入第 3 步。',
        en: 'Check: go to step 3.'
      },
      goal: s => s.seen.includes('g:3'),
      done: {
        de: '−7x₃ = −14, also x₃ = 2: eine waagerechte Ebene in Höhe 2. Das System hat jetzt **Stufenform** (Dreiecksform): Jede Zeile hat eine Unbekannte weniger als die vorige.',
        zh: '−7x₃ = −14，所以 x₃ = 2：高度为 2 的水平平面。方程组现在是**阶梯形**（三角形）：每一行都比上一行少一个未知数。',
        en: '−7x₃ = −14, so x₃ = 2: a horizontal plane at height 2. The system is now in **echelon form** (triangular form): each row has one unknown fewer than the one before.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'gauss', step: 3, reset: true },
      text: {
        de: 'Setze rückwärts ein: Gehe zu Schritt 4.',
        zh: '回代：进入第 4 步。',
        en: 'Substitute backwards: go to step 4.'
      },
      goal: s => s.seen.includes('g:4'),
      done: {
        de: 'x₃ = 2 in E2\': −2x₂ + 2 = 0 ⇒ x₂ = 1. Dann in E1: x₁ + 1 + 2 = 4 ⇒ x₁ = 1. Die Lösung ist (1 | 1 | 2). Die drei Ebenen am Ende, x₁ = 1, x₂ = 1, x₃ = 2, sind parallel zu den Koordinatenebenen und schneiden sich im selben Punkt wie am Anfang.',
        zh: '把 x₃ = 2 代入 E2\'：−2x₂ + 2 = 0 ⇒ x₂ = 1。再代入 E1：x₁ + 1 + 2 = 4 ⇒ x₁ = 1。解是 (1 | 1 | 2)。最后的三个平面 x₁ = 1、x₂ = 1、x₃ = 2 平行于坐标平面，它们的交点和开始时完全相同。',
        en: 'x₃ = 2 in E2\': −2x₂ + 2 = 0 ⇒ x₂ = 1. Then in E1: x₁ + 1 + 2 = 4 ⇒ x₁ = 1. The solution is (1 | 1 | 2). The three planes at the end, x₁ = 1, x₂ = 1, x₃ = 2, are parallel to the coordinate planes and meet in the same point as at the start.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'gauss', step: 3, locked: ['step'] },
      text: {
        de: 'In der Stufenform erkennt man auch die anderen Fälle:\n\n• Entsteht eine Zeile **0 = 0**, ist eine Gleichung überflüssig. Gibt es keinen Widerspruch in einer anderen Zeile, so hat das System unendlich viele Lösungen (die Ebenen haben eine Gerade gemeinsam oder sind alle gleich).\n• Entsteht ein Widerspruch wie **0 = 3**, gibt es keine Lösung (parallele Ebenen oder Prisma).\n\nComputer lösen Systeme mit Tausenden von Unbekannten im Kern genau so.',
        zh: '从阶梯形中也能看出其他情况：\n\n• 如果出现一行 **0 = 0**，说明有一个方程是多余的。只要其他行没有矛盾，方程组就有无穷多个解（平面有一条公共直线，或者全都重合）。\n• 如果出现像 **0 = 3** 这样的矛盾，就没有解（平行平面或棱柱）。\n\n计算机求解含成千上万个未知数的方程组，核心方法也正是这样。',
        en: 'The echelon form also reveals the other cases:\n\n• If a row **0 = 0** appears, one equation is redundant. If no other row is a contradiction, the system has infinitely many solutions (the planes share a line or are all the same).\n• If a contradiction like **0 = 3** appears, there is no solution (parallel planes or prism).\n\nComputers solve systems with thousands of unknowns in essentially the same way.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Umformung ändert die Lösungsmenge?', zh: '哪种变形会改变解集？', en: 'Which transformation changes the solution set?' },
          options: [{ de: 'Eine Gleichung mit 0 multiplizieren', zh: '把一个方程乘以 0', en: 'Multiplying an equation by 0' }, { de: 'E2 durch E2 − 3 · E1 ersetzen', zh: '用 E2 − 3 · E1 代替 E2', en: 'Replacing E2 by E2 − 3 · E1' }, { de: 'E1 und E3 vertauschen', zh: '交换 E1 和 E3', en: 'Swapping E1 and E3' }],
          answer: 0,
          explain: { de: 'Aus der Gleichung wird 0 = 0: Ihre Information geht verloren.', zh: '方程变成了 0 = 0：它的信息丢失了。', en: 'The equation becomes 0 = 0: its information is lost.' }
        },
        {
          q: { de: 'Ein System in Stufenform endet mit 0x₃ = 5. Was folgt?', zh: '阶梯形方程组的最后一行是 0x₃ = 5。可得出什么？', en: 'A system in echelon form ends with 0x₃ = 5. What follows?' },
          options: [{ de: 'Keine Lösung', zh: '无解', en: 'No solution' }, { de: 'x₃ = 5', zh: 'x₃ = 5', en: 'x₃ = 5' }, { de: 'Unendlich viele Lösungen', zh: '无穷多个解', en: 'Infinitely many solutions' }],
          answer: 0,
          explain: { de: '0 = 5 ist ein Widerspruch.', zh: '0 = 5 是矛盾。', en: '0 = 5 is a contradiction.' }
        },
        {
          q: { de: 'Stufenform: x₁ + x₂ + x₃ = 6, x₂ − x₃ = 1, x₃ = 2. Wie lautet x₁?', zh: '阶梯形：x₁ + x₂ + x₃ = 6，x₂ − x₃ = 1，x₃ = 2。x₁ 等于多少？', en: 'Echelon form: x₁ + x₂ + x₃ = 6, x₂ − x₃ = 1, x₃ = 2. What is x₁?' },
          options: [{ de: '1', zh: '1', en: '1' }, { de: '3', zh: '3', en: '3' }, { de: '2', zh: '2', en: '2' }],
          answer: 0,
          explain: { de: 'x₂ = 1 + 2 = 3, x₁ = 6 − 3 − 2 = 1.', zh: 'x₂ = 1 + 2 = 3，x₁ = 6 − 3 − 2 = 1。', en: 'x₂ = 1 + 2 = 3, x₁ = 6 − 3 − 2 = 1.' }
        },
        {
          q: { de: 'Was zeigt die Simulation über die Ebenen während des Verfahrens?', zh: '模拟显示，在消元过程中平面有什么变化？', en: 'What does the simulation show about the planes during elimination?' },
          options: [{ de: 'Sie drehen sich, aber der gemeinsame Punkt bleibt gleich.', zh: '平面在转动，但公共点不变。', en: 'They turn, but the common point stays the same.' }, { de: 'Der Schnittpunkt wandert zum Ursprung.', zh: '交点移向原点。', en: 'The intersection point moves to the origin.' }, { de: 'Sie bleiben unverändert.', zh: '平面保持不变。', en: 'They stay unchanged.' }],
          answer: 0,
          explain: { de: 'Äquivalenzumformungen ändern die Gleichungen, aber nicht die Lösungsmenge.', zh: '等价变形改变了方程，但不改变解集。', en: 'Equivalence transformations change the equations but not the solution set.' }
        }
      ]
    }
  ]
});
