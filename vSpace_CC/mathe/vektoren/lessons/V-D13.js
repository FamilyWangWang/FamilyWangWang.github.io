/* V-D13 · Lineare Gleichungssysteme: drei Ebenen / 三元一次方程组：三个平面 / Linear systems: three planes */
Lab.lesson({
  id: 'V-D13',
  requires: [{ src: 'sims/lin3d.js', module: true }],
  sim: () => Sims.lin3d({ mode: 'lgs', sys: 'A', d: 1 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'lgs', sys: 'A', d: 1, locked: ['sys', 'd'] },
      text: {
        de: 'Jede lineare Gleichung mit drei Unbekannten, zum Beispiel x₁ + x₂ + x₃ = 4, beschreibt eine **Ebene** im Raum. Ein [[lgs|lineares Gleichungssystem]] aus drei solchen Gleichungen löst man, indem man die Punkte sucht, die auf **allen drei Ebenen** liegen.\n\nHier schneiden sich E1, E2 und E3 in genau einem Punkt S(1 | 1 | 2). Probe:\n\n1 + 1 + 2 = 4,   1 − 1 + 4 = 4,   2 + 1 − 2 = 1 ✓',
        zh: '每个含三个未知数的一次方程，例如 x₁ + x₂ + x₃ = 4，都表示空间中的一个**平面**。解由三个这样的方程组成的[[lgs|线性方程组]]，就是寻找同时位于**三个平面上**的点。\n\n这里 E1、E2 和 E3 恰好交于一点 S(1 | 1 | 2)。验证：\n\n1 + 1 + 2 = 4，1 − 1 + 4 = 4，2 + 1 − 2 = 1 ✓',
        en: 'Every linear equation in three unknowns, e.g. x₁ + x₂ + x₃ = 4, describes a **plane** in space. A [[lgs|system of linear equations]] of three such equations is solved by finding the points that lie on **all three planes**.\n\nHere E1, E2 and E3 meet in exactly one point S(1 | 1 | 2). Check:\n\n1 + 1 + 2 = 4,   1 − 1 + 4 = 4,   2 + 1 − 2 = 1 ✓'
      }
    },
    {
      type: 'task',
      sim: { mode: 'lgs', sys: 'A', d: 1, reset: true, locked: ['sys'] },
      text: {
        de: 'Verändere die rechte Seite d der dritten Gleichung. Probiere mindestens drei verschiedene Werte.',
        zh: '改变第三个方程的右边 d。至少试三个不同的值。',
        en: 'Change the right-hand side d of the third equation. Try at least three different values.'
      },
      goal: s => s.seen.filter(x => x.startsWith('L:A:')).length >= 3,
      done: {
        de: 'E3 verschiebt sich parallel, und der Schnittpunkt wandert mit. Es bleibt aber immer **genau ein** Schnittpunkt, denn die drei Normalenvektoren (1 | 1 | 1), (1 | −1 | 2) und (2 | 1 | −1) zeigen in drei wirklich verschiedene Richtungen.',
        zh: 'E3 平行移动，交点也随之移动。但始终**恰好有一个**交点，因为三个法向量 (1 | 1 | 1)、(1 | −1 | 2) 和 (2 | 1 | −1) 指向三个真正不同的方向。',
        en: 'E3 shifts parallel to itself and the intersection point moves along. But there is always **exactly one** intersection point, because the three normal vectors (1 | 1 | 1), (1 | −1 | 2) and (2 | 1 | −1) point in three truly different directions.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'lgs', sys: 'A', d: 1, hide: true, locked: ['sys', 'd'] },
      text: {
        de: 'Nun lautet die dritte Gleichung x₁ + x₂ + x₃ = 6. Wie viele Lösungen hat das System?',
        zh: '现在第三个方程是 x₁ + x₂ + x₃ = 6。方程组有几个解？',
        en: 'Now the third equation is x₁ + x₂ + x₃ = 6. How many solutions does the system have?'
      },
      options: [
        { de: 'Keine', zh: '没有解', en: 'None' },
        { de: 'Genau eine', zh: '恰有一个', en: 'Exactly one' },
        { de: 'Unendlich viele', zh: '无穷多个', en: 'Infinitely many' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'lgs', sys: 'A', d: 1, reset: true },
      text: {
        de: 'Überprüfe: Wähle die dritte Gleichung x₁ + x₂ + x₃ = d und stelle d = 6 ein.',
        zh: '检验一下：选择第三个方程 x₁ + x₂ + x₃ = d，并调到 d = 6。',
        en: 'Check: choose the third equation x₁ + x₂ + x₃ = d and set d = 6.'
      },
      goal: s => s.seen.includes('L:C:6:none'),
      done: {
        de: 'E3 ist parallel zu E1 (gleicher Normalenvektor), aber nicht dieselbe Ebene. Kein Punkt kann x₁ + x₂ + x₃ = 4 und = 6 zugleich erfüllen: Widerspruch, L = { }.',
        zh: 'E3 与 E1 平行（法向量相同），但不是同一个平面。没有一个点能同时满足 x₁ + x₂ + x₃ = 4 和 = 6：矛盾，L = { }。',
        en: 'E3 is parallel to E1 (same normal vector) but not the same plane. No point can satisfy x₁ + x₂ + x₃ = 4 and = 6 at the same time: contradiction, L = { }.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'lgs', sys: 'C', d: 6, reset: true, locked: ['sys'] },
      text: {
        de: 'Finde ein d, für das dieses System **unendlich viele** Lösungen hat.',
        zh: '找出一个 d，使这个方程组有**无穷多个**解。',
        en: 'Find a d for which this system has **infinitely many** solutions.'
      },
      goal: s => s.seen.includes('L:C:4:line'),
      done: {
        de: 'Bei d = 4 ist E3 dieselbe Ebene wie E1. Es bleiben nur zwei verschiedene Ebenen, und die schneiden sich in einer Geraden: x⃗ = (4 | 0 | 0) + s · (−3 | 1 | 2). Jeder Punkt dieser Geraden ist eine Lösung.',
        zh: 'd = 4 时，E3 与 E1 是同一个平面。只剩下两个不同的平面，它们交于一条直线：x⃗ = (4 | 0 | 0) + s · (−3 | 1 | 2)。这条直线上的每个点都是解。',
        en: 'At d = 4, E3 is the same plane as E1. Only two different planes remain, and they meet in a line: x⃗ = (4 | 0 | 0) + s · (−3 | 1 | 2). Every point of this line is a solution.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'lgs', sys: 'B', d: 5, locked: ['sys', 'd'] },
      text: {
        de: 'Ein dritter Fall ist überraschender. Die linke Seite von E3: 2x₁ + 3x₃ ist genau die Summe der linken Seiten von E1 und E2. Keine zwei Ebenen sind parallel, und doch gibt es hier (d = 5) keinen gemeinsamen Punkt: Je zwei Ebenen schneiden sich in einer Geraden, aber die drei Geraden sind parallel. Die Ebenen bilden ein **Prisma**.\n\nGrund: Für einen gemeinsamen Punkt müsste wegen E1 + E2 gelten 2x₁ + 3x₃ = 4 + 4 = 8, aber E3 verlangt 5.',
        zh: '第三种情况更出人意料。E3 的左边 2x₁ + 3x₃ 恰好是 E1 和 E2 左边之和。没有任何两个平面平行，然而这里（d = 5）却没有公共点：每两个平面都交于一条直线，但三条直线互相平行。这些平面围成一个**棱柱**。\n\n原因：若有公共点，由 E1 + E2 必须有 2x₁ + 3x₃ = 4 + 4 = 8，但 E3 要求它等于 5。',
        en: 'A third case is more surprising. The left side of E3, 2x₁ + 3x₃, is exactly the sum of the left sides of E1 and E2. No two planes are parallel, and yet here (d = 5) there is no common point: each two planes meet in a line, but the three lines are parallel. The planes form a **prism**.\n\nReason: for a common point, E1 + E2 would require 2x₁ + 3x₃ = 4 + 4 = 8, but E3 demands 5.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'lgs', sys: 'B', d: 5, hide: true, locked: ['sys', 'd'] },
      text: {
        de: 'Was passiert bei dieser dritten Gleichung 2x₁ + 3x₃ = d, wenn man d = 8 wählt?',
        zh: '对第三个方程 2x₁ + 3x₃ = d，如果取 d = 8，会怎样？',
        en: 'What happens with this third equation 2x₁ + 3x₃ = d if d = 8 is chosen?'
      },
      options: [
        { de: 'Alle drei Ebenen schneiden sich in einer Geraden: unendlich viele Lösungen.', zh: '三个平面交于一条直线：无穷多个解。', en: 'All three planes meet in one line: infinitely many solutions.' },
        { de: 'Sie schneiden sich in genau einem Punkt.', zh: '它们恰好交于一点。', en: 'They meet in exactly one point.' },
        { de: 'Es gibt immer noch keine Lösung.', zh: '仍然没有解。', en: 'There is still no solution.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'lgs', sys: 'B', d: 5, reset: true, locked: ['sys'] },
      text: {
        de: 'Überprüfe: Stelle d = 8 ein.',
        zh: '检验一下：调到 d = 8。',
        en: 'Check: set d = 8.'
      },
      goal: s => s.seen.includes('L:B:8:line'),
      done: {
        de: 'Das Prisma klappt zusammen: E3 geht jetzt durch die Schnittgerade von E1 und E2. Die drei Ebenen bilden ein „Ebenenbüschel“ um eine gemeinsame Gerade. Zusammengefasst kann ein System aus drei Ebenen keine, genau eine oder unendlich viele Lösungen haben, nie zum Beispiel genau zwei.',
        zh: '棱柱合拢了：E3 现在经过 E1 和 E2 的交线。三个平面构成绕一条公共直线的“平面束”。总之，三个平面组成的方程组可能无解、恰有一解或有无穷多解，绝不会恰好有两个解。',
        en: 'The prism collapses: E3 now passes through the line of intersection of E1 and E2. The three planes form a "sheaf" around a common line. In summary, a system of three planes can have no, exactly one or infinitely many solutions, never e.g. exactly two.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was beschreibt eine einzelne Gleichung ax₁ + bx₂ + cx₃ = d (nicht alle a, b, c null) im Raum?', zh: '单个方程 ax₁ + bx₂ + cx₃ = d（a、b、c 不全为零）在空间中表示什么？', en: 'What does a single equation ax₁ + bx₂ + cx₃ = d (not all of a, b, c zero) describe in space?' },
          options: [{ de: 'Eine Ebene', zh: '一个平面', en: 'A plane' }, { de: 'Eine Gerade', zh: '一条直线', en: 'A line' }, { de: 'Einen Punkt', zh: '一个点', en: 'A point' }],
          answer: 0,
          explain: { de: 'Es ist die Koordinatenform einer Ebene mit Normalenvektor (a | b | c).', zh: '这是法向量为 (a | b | c) 的平面的坐标式方程。', en: 'It is the coordinate form of a plane with normal vector (a | b | c).' }
        },
        {
          q: { de: 'Wie viele Lösungen kann ein lineares System aus drei Gleichungen mit drei Unbekannten nicht haben?', zh: '由三个三元一次方程组成的线性方程组不可能有几个解？', en: 'How many solutions can a linear system of three equations in three unknowns not have?' },
          options: [{ de: 'Genau zwei', zh: '恰好两个', en: 'Exactly two' }, { de: 'Keine', zh: '没有', en: 'None' }, { de: 'Unendlich viele', zh: '无穷多个', en: 'Infinitely many' }],
          answer: 0,
          explain: { de: 'Liegen zwei Punkte auf allen drei Ebenen, dann auch ihre ganze Verbindungsgerade.', zh: '如果两个点都在三个平面上，那么它们的连线也整条都在三个平面上。', en: 'If two points lie on all three planes, so does the whole line through them.' }
        },
        {
          q: { de: 'E1: x₁ + 2x₂ − x₃ = 1 und E2: 2x₁ + 4x₂ − 2x₃ = 5. Wie liegen die Ebenen?', zh: 'E1：x₁ + 2x₂ − x₃ = 1，E2：2x₁ + 4x₂ − 2x₃ = 5。这两个平面的位置关系如何？', en: 'E1: x₁ + 2x₂ − x₃ = 1 and E2: 2x₁ + 4x₂ − 2x₃ = 5. How do the planes lie?' },
          options: [{ de: 'Parallel, nicht identisch', zh: '平行但不重合', en: 'Parallel, not identical' }, { de: 'Identisch', zh: '重合', en: 'Identical' }, { de: 'Sie schneiden sich.', zh: '相交', en: 'They intersect.' }],
          answer: 0,
          explain: { de: 'Die linke Seite von E2 ist das Doppelte von E1, die rechte nicht (5 ≠ 2).', zh: 'E2 的左边是 E1 的两倍，右边却不是（5 ≠ 2）。', en: 'The left side of E2 is twice that of E1, the right side is not (5 ≠ 2).' }
        },
        {
          q: { de: 'Drei Ebenen schneiden sich paarweise in drei parallelen Geraden. Wie viele Lösungen hat das System?', zh: '三个平面两两相交于三条平行直线。方程组有几个解？', en: 'Three planes meet in pairs in three parallel lines. How many solutions does the system have?' },
          options: [{ de: 'Keine', zh: '没有', en: 'None' }, { de: 'Drei', zh: '三个', en: 'Three' }, { de: 'Unendlich viele', zh: '无穷多个', en: 'Infinitely many' }],
          answer: 0,
          explain: { de: 'Das ist das Prisma: Kein Punkt liegt auf allen drei Ebenen.', zh: '这就是棱柱的情况：没有一个点同时在三个平面上。', en: 'That is the prism: no point lies on all three planes.' }
        }
      ]
    }
  ]
});
