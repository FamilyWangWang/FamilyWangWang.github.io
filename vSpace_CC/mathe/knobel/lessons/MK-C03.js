/* MK-C03 · Mit wie wenigen Würfeln geht es? / 最少要几个方块？ / How few cubes are enough? */
Lab.lesson({
  id: 'MK-C03',
  requires: [{ src: 'sims/ansicht3d.js', module: true }],
  sim: () => Sims.ansicht3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'bauen', z: 0, h: '211000200', locked: ['z', 'tap', 'neu'] },
      text: {
        de: 'Auf ein Brett mit 3 × 3 Feldern werden Würfeltürme gebaut. Von **vorn** siehst du in jeder Spalte nur den **höchsten** Turm. Von **rechts** siehst du in jeder Reihe nur den höchsten Turm.\n\nWer nur diese zwei Ansichten kennt, weiß also nicht alles über das Bauwerk.',
        zh: '在 3 × 3 格的板上用方块搭塔。从**前面**看，每一列只看得到**最高**的塔；从**右边**看，每一行只看得到最高的塔。\n\n所以，只知道这两个视图，并不能知道建筑的全部。',
        en: 'Towers of cubes are built on a board with 3 × 3 fields. From the **front** you see only the **highest** tower of every column. From the **right** you see only the highest tower of every row.\n\nSo whoever knows only these two views does not know everything about the building.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bauen', z: 0, h: '000000000', reset: true, locked: ['z'] },
      text: {
        de: 'Tippe die Felder an und baue so, dass **beide** Ansichten zum goldenen Ziel passen. Die Zahl der Würfel ist zunächst egal.',
        zh: '点格子搭方块，使**两个**视图都符合金色目标。先不管用了多少个。',
        en: 'Tap the fields and build so that **both** views match the golden goal. For now the number of cubes does not matter.'
      },
      goal: s => s.seen.some(x => x.startsWith('ok:0:')),
      done: {
        de: 'Die Reihe ganz hinten steht in der Ansicht von rechts auf der **rechten** Seite. Räumliches Umdenken ist hier die halbe Arbeit.',
        zh: '最后面那一行，在从右边看的视图里位于**右**侧。在空间里转换视角，就已经是一半的工作了。',
        en: 'The row at the very back is on the **right** side in the view from the right. Changing the viewpoint in your head is half the work here.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bauen', z: 0, h: '000000000', hide: true, locked: ['z', 'tap', 'neu'] },
      text: {
        de: 'Von vorn sieht man 2, 1, 3, von rechts 2, 1, 3. Jede Ansicht zeigt 6 Würfel. Wie viele Würfel braucht man **mindestens**?',
        zh: '从前面看是 2、1、3，从右边看是 2、1、3。每个视图显示 6 个方块。**至少**需要几个方块？',
        en: 'From the front you see 2, 1, 3, from the right 2, 1, 3. Each view shows 6 cubes. How many cubes are needed **at least**?'
      },
      options: [{ de: '12', zh: '12', en: '12' }, { de: '9', zh: '9', en: '9' }, { de: '6', zh: '6', en: '6' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'bauen', z: 0, h: '000000000', reset: true, locked: ['z'] },
      text: { de: 'Baue dasselbe Ziel mit genau **6** Würfeln.', zh: '用正好 **6** 个方块搭出同样的目标。', en: 'Build the same goal with exactly **6** cubes.' },
      goal: s => s.seen.includes('ok:0:6'),
      done: {
        de: '**Weniger als 6 geht nicht:** In den drei Spalten müssen Türme der Höhe 2, 1 und 3 stehen. Das sind verschiedene Felder, also mindestens 2 + 1 + 3 Würfel.\n\n**6 reichen:** Jeder Turm wird gleichzeitig für eine Spalte **und** eine Reihe benutzt.\n\nDas sind immer die zwei Teile eines Minimumbeweises: eine **Schranke** und ein **Beispiel**.',
        zh: '**少于 6 个不行：** 三列中必须有高 2、1、3 的塔，它们在不同的格子上，所以至少要 2 + 1 + 3 个。\n\n**6 个够了：** 每座塔同时用于一列**和**一行。\n\n证明最小值总有这两部分：一个**下界**和一个**例子**。',
        en: '**Fewer than 6 is impossible:** in the three columns there must be towers of height 2, 1 and 3. These are different fields, so at least 2 + 1 + 3 cubes.\n\n**6 are enough:** every tower is used for a column **and** a row at the same time.\n\nThese are always the two parts of a proof about a minimum: a **bound** and an **example**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bauen', z: 0, h: '000000000', hide: true, locked: ['z', 'tap', 'neu'] },
      text: {
        de: 'Und wie viele Würfel können es **höchstens** sein, wenn die beiden Ansichten gleich bleiben?',
        zh: '如果两个视图不变，**最多**可以有几个方块？',
        en: 'And how many cubes can there be **at most** if the two views stay the same?'
      },
      options: [{ de: '14', zh: '14', en: '14' }, { de: '18', zh: '18', en: '18' }, { de: '27', zh: '27', en: '27' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'bauen', z: 0, h: '000000000', reset: true, locked: ['z'] },
      text: {
        de: 'Fülle so weit auf wie möglich: Erreiche **14** Würfel mit denselben Ansichten.',
        zh: '尽量填满：用 **14** 个方块得到同样的视图。',
        en: 'Fill up as far as possible: reach **14** cubes with the same views.'
      },
      goal: s => s.seen.includes('ok:0:14'),
      done: {
        de: 'Auf jedem Feld darf der Turm höchstens so hoch sein wie in der Spalte **und** in der Reihe erlaubt. Man nimmt also überall die **kleinere** der beiden Zahlen:\n\nhinten 2 + 1 + 3, Mitte 1 + 1 + 1, vorn 2 + 1 + 2, zusammen 14.',
        zh: '每一格的塔最高不能超过所在列**和**所在行允许的高度。所以处处取两个数中**较小**的：\n\n后排 2 + 1 + 3，中排 1 + 1 + 1，前排 2 + 1 + 2，共 14。',
        en: 'On every field the tower may be at most as high as allowed in its column **and** in its row. So everywhere you take the **smaller** of the two numbers:\n\nback 2 + 1 + 3, middle 1 + 1 + 1, front 2 + 1 + 2, together 14.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'bauen', z: 2, h: '000000000', reset: true, locked: ['z'] },
      text: {
        de: 'Jetzt wird es kniffliger: von vorn **3, 3, 1**, von rechts **3, 2, 1**. Finde eine Lösung mit möglichst wenigen Würfeln: Es geht mit **9**.',
        zh: '更难了：从前面看 **3、3、1**，从右边看 **3、2、1**。用尽量少的方块：**9** 个就行。',
        en: 'Now it gets trickier: from the front **3, 3, 1**, from the right **3, 2, 1**. Find a solution with as few cubes as possible: it works with **9**.'
      },
      goal: s => s.seen.includes('ok:2:9'),
      done: {
        de: 'Zwei Türme der Höhe 3 stehen in **verschiedenen Spalten**, aber in **derselben Reihe**. Ein Turm der Höhe 2 wird nur von rechts gebraucht. Von vorn versteckt er sich hinter oder vor einem höheren Turm.\n\n3 + 3 + 2 + 1 = 9.',
        zh: '两座高 3 的塔在**不同的列**，但在**同一行**。高 2 的塔只在从右边看时需要；从前面看，它与更高的塔在同一列，看不出来。\n\n3 + 3 + 2 + 1 = 9。',
        en: 'Two towers of height 3 stand in **different columns** but in the **same row**. A tower of height 2 is needed only from the right. From the front it hides behind or in front of a higher tower.\n\n3 + 3 + 2 + 1 = 9.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'bauen', z: 2, h: '001200330', locked: ['z', 'tap', 'neu'] },
      text: {
        de: '**Die allgemeine Regel:** Gehe die Höhen einzeln durch. Zähle, wie oft eine Höhe von vorn und wie oft sie von rechts vorkommt. Die **größere** der beiden Anzahlen sagt, wie viele Türme dieser Höhe du brauchst.\n\nGleich hohe Türme aus beiden Ansichten darfst du zusammenlegen, verschieden hohe nie: Ein Turm hat nur **eine** Höhe.',
        zh: '**一般规律：** 逐个高度来看。数一数某个高度在正视图中出现几次、在侧视图中出现几次，**较大**的那个次数就是这种高度的塔所需的座数。\n\n两个视图中一样高的塔可以合用，不一样高的永远不行：一座塔只有**一个**高度。',
        en: '**The general rule:** go through the heights one by one. Count how often a height occurs from the front and how often from the right. The **larger** of the two numbers tells how many towers of this height you need.\n\nTowers of equal height from both views may be combined, towers of different heights never: a tower has only **one** height.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Brett 3 × 3, von vorn 2, 2, 2 und von rechts 2, 2, 2. Wie viele Würfel mindestens?',
            zh: '3 × 3 的板，从前面看 2、2、2，从右边看 2、2、2。至少几个方块？',
            en: 'Board 3 × 3, from the front 2, 2, 2 and from the right 2, 2, 2. How many cubes at least?'
          },
          options: [{ de: '12', zh: '12', en: '12' }, { de: '6', zh: '6', en: '6' }, { de: '18', zh: '18', en: '18' }],
          answer: 1,
          explain: { de: 'Drei Zweiertürme auf einer Diagonale.', zh: '对角线上三座高 2 的塔。', en: 'Three towers of two on a diagonal.' }
        },
        {
          q: { de: 'Dieselben Ansichten (überall 2). Wie viele Würfel höchstens?', zh: '视图相同（都是 2）。最多几个方块？', en: 'The same views (2 everywhere). How many cubes at most?' },
          options: [{ de: '18', zh: '18', en: '18' }, { de: '12', zh: '12', en: '12' }, { de: '27', zh: '27', en: '27' }],
          answer: 0,
          explain: { de: 'Neun Felder mit je 2 Würfeln.', zh: '九格，每格 2 个。', en: 'Nine fields with 2 cubes each.' }
        },
        {
          q: {
            de: 'Von vorn sieht man auf einem 3 × 3-Brett 3, 1, 1. Welche Ansicht von rechts ist **unmöglich**?',
            zh: '3 × 3 的板，从前面看是 3、1、1。从右边看**不可能**是哪一个？',
            en: 'On a 3 × 3 board you see 3, 1, 1 from the front. Which view from the right is **impossible**?'
          },
          options: [{ de: '1, 3, 1', zh: '1、3、1', en: '1, 3, 1' }, { de: '3, 3, 3', zh: '3、3、3', en: '3, 3, 3' }, { de: '2, 2, 1', zh: '2、2、1', en: '2, 2, 1' }],
          answer: 2,
          explain: {
            de: 'Der höchste Turm ist aus beiden Richtungen sichtbar. Die größte Zahl muss in beiden Ansichten gleich sein.',
            zh: '最高的塔从两个方向都看得到，所以两个视图中最大的数必须相同。',
            en: 'The highest tower is visible from both directions. The largest number must be the same in both views.'
          }
        },
        {
          q: {
            de: 'Jemand hat ein Bauwerk mit 7 Würfeln gefunden und sagt: „7 ist das Minimum.“ Was fehlt?',
            zh: '有人找到一个用 7 个方块的搭法，并说：“7 是最小值。”还缺什么？',
            en: 'Somebody has found a building with 7 cubes and says: “7 is the minimum.” What is missing?'
          },
          options: [
            { de: 'ein zweites Beispiel mit 7 Würfeln', zh: '另一个用 7 个方块的例子', en: 'a second example with 7 cubes' },
            { de: 'eine Begründung, dass 6 oder weniger nicht reichen', zh: '说明 6 个或更少不够的理由', en: 'a reason why 6 or fewer are not enough' },
            { de: 'ein Beispiel mit 8 Würfeln', zh: '用 8 个方块的例子', en: 'an example with 8 cubes' }
          ],
          answer: 1,
          explain: { de: 'Ein Beispiel zeigt nur: 7 genügt.', zh: '例子只说明 7 个够了。', en: 'An example shows only that 7 is enough.' }
        }
      ]
    }
  ]
});
