/* MK-C04 · 1, 2, 4, 8, 16, … 31: Muster, die trügen / 1、2、4、8、16、……31：骗人的规律 / 1, 2, 4, 8, 16, … 31: patterns that deceive */
Lab.lesson({
  id: 'MK-C04',
  requires: [{ src: 'sims/kreisteil3d.js', module: true }],
  sim: () => Sims.kreisteil3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'punkte', n: 3 },
      text: {
        de: 'Auf dem Rand einer runden Platte liegen Punkte. **Jeder** wird mit **jedem** gerade verbunden. Die Linien zerschneiden die Platte in Stücke.\n\nWichtig: Die Punkte liegen so unregelmäßig, dass sich im Inneren nie mehr als **zwei** Linien in einem Punkt treffen.',
        zh: '圆盘边上有若干点，**每两个**点之间都用直线连起来。这些线把圆盘切成小块。\n\n注意：点的位置不规则，内部任何一点最多只有**两条**线相交。',
        en: 'There are points on the rim of a round plate. **Each** is joined to **each** other by a straight line. The lines cut the plate into pieces.\n\nImportant: the points are so irregular that inside never more than **two** lines meet in one point.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'punkte', n: 1, reset: true },
      text: {
        de: 'Gehe von 1 bis **5** Punkten und schreibe die Anzahlen der Stücke auf.',
        zh: '从 1 个点到 **5** 个点，记下块数。',
        en: 'Go from 1 to **5** points and write down the numbers of pieces.'
      },
      goal: s => ['n:2', 'n:3', 'n:4', 'n:5'].every(x => s.seen.includes(x)),
      done: { de: '1, 2, 4, 8, 16. Das sieht nach einer klaren Regel aus.', zh: '1、2、4、8、16。看起来规律很明显。', en: '1, 2, 4, 8, 16. That looks like a clear rule.' }
    },
    {
      type: 'predict',
      sim: { teil: 'punkte', n: 5, hide: true, locked: ['n'] },
      text: {
        de: 'Was würdest du für **6** Punkte erwarten, und wie sicher wäre das?',
        zh: '对 **6** 个点，你会怎么预期？有多大把握？',
        en: 'What would you expect for **6** points, and how certain would that be?'
      },
      options: [
        { de: '32, und das ist durch fünf Beispiele bewiesen', zh: '32，五个例子已经证明了', en: '32, and that is proved by five examples' },
        { de: '32 wäre nur eine Vermutung, man muss nachprüfen', zh: '32 只是猜想，必须检验', en: '32 would be only a conjecture, you have to check' },
        { de: '25, denn 5 · 5 = 25', zh: '25，因为 5 × 5 = 25', en: '25, because 5 · 5 = 25' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'punkte', n: 5, reset: true },
      text: { de: 'Prüfe nach: Stelle **6** und dann **7** Punkte ein.', zh: '检验一下：调到 **6** 个点，再调到 **7** 个点。', en: 'Check it: set **6** and then **7** points.' },
      goal: s => s.seen.includes('n:6') && s.seen.includes('n:7'),
      done: {
        de: '**31**, nicht 32! Und bei 7 Punkten sind es **57**, nicht 64. Das Verdoppeln war nur Zufall am Anfang.\n\nFünf passende Beispiele sind kein Beweis. Aber welche Regel gilt wirklich?',
        zh: '**31**，不是 32！7 个点时是 **57**，不是 64。翻倍只是开头的巧合。\n\n五个符合的例子不是证明。那么真正的规律是什么？',
        en: '**31**, not 32! And with 7 points there are **57**, not 64. The doubling was only a coincidence at the beginning.\n\nFive fitting examples are not a proof. But which rule really holds?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'pizza', c: 0, reset: true },
      text: {
        de: 'Erst etwas Einfacheres: **gerade Schnitte** durch eine Pizza, jeder kreuzt alle früheren. Mache bis zu **5** Schnitte und achte auf die neuen Stücke.',
        zh: '先看简单些的：用**直线**切比萨，每一刀都与前面各刀相交。切到 **5** 刀，注意新增的块数。',
        en: 'First something simpler: **straight cuts** through a pizza, each crossing all earlier ones. Make up to **5** cuts and watch the new pieces.'
      },
      goal: s => ['c:3', 'c:4', 'c:5'].every(x => s.seen.includes(x)),
      done: {
        de: '1, 2, 4, 7, 11, 16. Kreuzt ein neuer Schnitt **k** alte Linien, so wird er in k + 1 Abschnitte geteilt. Jeder Abschnitt halbiert ein Stück. Es entstehen also **k + 1** neue Stücke.',
        zh: '1、2、4、7、11、16。新的一刀若与 **k** 条旧线相交，就被分成 k + 1 段，每一段把一块切成两块，所以新增 **k + 1** 块。',
        en: '1, 2, 4, 7, 11, 16. If a new cut crosses **k** old lines, it is divided into k + 1 sections. Each section halves one piece. So **k + 1** new pieces arise.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'sehnen', k: 0, reset: true },
      text: {
        de: 'Dieselbe Idee für 6 Randpunkte: Ziehe alle **15** Linien nacheinander. Jede bringt „Kreuzungen + 1“ neue Stücke.',
        zh: '同样的思路用于 6 个点：依次画出全部 **15** 条线。每条带来“交点数 + 1”块。',
        en: 'The same idea for 6 points on the rim: draw all **15** lines one after another. Each brings “crossings + 1” new pieces.'
      },
      goal: s => s.seen.includes('k:15'),
      done: {
        de: 'Am Ende gilt: Stücke = 1 + **Linien** + **Kreuzungen**.\n\nBei 6 Punkten sind es 15 Linien und 15 Kreuzungen: 1 + 15 + 15 = **31**.',
        zh: '最后得到：块数 = 1 + **线数** + **交点数**。\n\n6 个点时有 15 条线、15 个交点：1 + 15 + 15 = **31**。',
        en: 'In the end: pieces = 1 + **lines** + **crossings**.\n\nWith 6 points there are 15 lines and 15 crossings: 1 + 15 + 15 = **31**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'punkte', n: 6, locked: ['n'] },
      text: {
        de: 'Warum gibt es bei 6 Punkten genau **15** Kreuzungen im Inneren?',
        zh: '为什么 6 个点时内部正好有 **15** 个交点？',
        en: 'Why are there exactly **15** crossings inside with 6 points?'
      },
      options: [
        {
          de: 'Je vier Randpunkte liefern genau eine Kreuzung, und es gibt 15 Vierergruppen.',
          zh: '圆周上每四个点恰好给出一个交点，而四点组共有 15 个。',
          en: 'Every four points on the rim give exactly one crossing, and there are 15 groups of four.'
        },
        { de: 'Jede Linie hat genau eine Kreuzung.', zh: '每条线恰好有一个交点。', en: 'Every line has exactly one crossing.' },
        { de: 'Es gibt immer so viele Kreuzungen wie Linien.', zh: '交点数总与线数相同。', en: 'There are always as many crossings as lines.' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { teil: 'punkte', n: 7 },
      text: {
        de: 'Vier Randpunkte bilden ein Viereck, und nur seine zwei **Diagonalen** kreuzen sich im Inneren. Also: Kreuzungen = Anzahl der **Vierergruppen**, Linien = Anzahl der **Paare**.\n\n**7 Punkte:** 21 Paare, 35 Vierergruppen, 1 + 21 + 35 = 57.\n\nDie Regel: vermuten, **nachprüfen**, und dann einen Grund suchen, der für alle Fälle gilt.',
        zh: '圆周上四个点构成四边形，只有它的两条**对角线**在内部相交。所以：交点数 = **四点组**的个数，线数 = **点对**的个数。\n\n**7 个点：** 21 个点对，35 个四点组，1 + 21 + 35 = 57。\n\n做法：猜想、**检验**，再找一个对所有情形都成立的理由。',
        en: 'Four points on the rim form a quadrilateral, and only its two **diagonals** cross inside. So: crossings = number of **groups of four**, lines = number of **pairs**.\n\n**7 points:** 21 pairs, 35 groups of four, 1 + 21 + 35 = 57.\n\nThe rule: conjecture, **check**, and then look for a reason that holds in all cases.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: '6 Schnitte durch eine Pizza, jeder kreuzt jeden anderen im Inneren, nie drei in einem Punkt. Wie viele Stücke?',
            zh: '切比萨 6 刀，每两刀都在内部相交，没有三刀交于一点。共几块？',
            en: '6 cuts through a pizza, each crossing every other inside, never three in one point. How many pieces?'
          },
          options: [{ de: '22', zh: '22', en: '22' }, { de: '21', zh: '21', en: '21' }, { de: '32', zh: '32', en: '32' }],
          answer: 0,
          explain: { de: '1 + 1 + 2 + 3 + 4 + 5 + 6 = 22.', zh: '1 + 1 + 2 + 3 + 4 + 5 + 6 = 22。', en: '1 + 1 + 2 + 3 + 4 + 5 + 6 = 22.' }
        },
        {
          q: {
            de: '8 Randpunkte: 28 Paare, 70 Vierergruppen. Wie viele Stücke, wenn sich nie drei Linien in einem inneren Punkt treffen?',
            zh: '8 个点：28 个点对，70 个四点组。内部没有三线共点时有几块？',
            en: '8 points on the rim: 28 pairs, 70 groups of four. How many pieces if never three lines meet in an inner point?'
          },
          options: [{ de: '128', zh: '128', en: '128' }, { de: '98', zh: '98', en: '98' }, { de: '99', zh: '99', en: '99' }],
          answer: 2,
          explain: { de: '1 + 28 + 70 = 99.', zh: '1 + 28 + 70 = 99。', en: '1 + 28 + 70 = 99.' }
        },
        {
          q: {
            de: '6 Punkte bilden ein **regelmäßiges** Sechseck. Dann treffen sich drei lange Diagonalen in der Mitte. Wie viele Stücke sind es?',
            zh: '6 个点构成**正**六边形，这时三条长对角线交于中心。共几块？',
            en: '6 points form a **regular** hexagon. Then three long diagonals meet in the middle. How many pieces are there?'
          },
          options: [{ de: '31', zh: '31', en: '31' }, { de: '30', zh: '30', en: '30' }, { de: '32', zh: '32', en: '32' }],
          answer: 1,
          explain: {
            de: 'Das kleine Dreieck in der Mitte schrumpft zu einem Punkt: ein Stück weniger.',
            zh: '中间的小三角形缩成一点：少一块。',
            en: 'The small triangle in the middle shrinks to a point: one piece fewer.'
          }
        },
        {
          q: {
            de: 'Eine Behauptung stimmt für n = 1, 2, 3, …, 40. Was folgt für n = 41?',
            zh: '一个结论对 n = 1、2、3、……、40 都成立。对 n = 41 能推出什么？',
            en: 'A claim is true for n = 1, 2, 3, …, 40. What follows for n = 41?'
          },
          options: [
            { de: 'Sie stimmt auch dort.', zh: '也成立。', en: 'It is true there too.' },
            { de: 'Sie ist dort falsch.', zh: '不成立。', en: 'It is false there.' },
            { de: 'Nichts, man braucht eine Begründung.', zh: '什么也推不出，需要理由。', en: 'Nothing, a reason is needed.' }
          ],
          answer: 2,
          explain: {
            de: 'n · n + n + 41 ist für n = 0 bis 39 prim, für n = 40 aber 41 · 41.',
            zh: 'n × n + n + 41 对 n = 0 到 39 都是质数，但 n = 40 时等于 41 × 41。',
            en: 'n · n + n + 41 is prime for n = 0 to 39, but for n = 40 it is 41 · 41.'
          }
        }
      ]
    }
  ]
});
