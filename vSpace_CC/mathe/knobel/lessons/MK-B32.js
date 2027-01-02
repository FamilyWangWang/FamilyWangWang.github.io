/* MK-B32 · Das Schiebepuzzle: lösbar oder nie? / 滑块拼图：能解开还是永远不能？ / The sliding puzzle: solvable or never? */
Lab.lesson({
  id: 'MK-B32',
  requires: [{ src: 'sims/schiebe3d.js', module: true }],
  sim: () => Sims.schiebe3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { anf: [1, 2, 3, 4, 0, 6, 7, 5, 8] },
      text: {
        de: 'Acht Steine und eine Lücke. Ein Stein neben der Lücke kann hineinrutschen, herausheben ist verboten.\n\nDas **Ziel** ist die Reihenfolge 1, 2, 3 in der ersten Zeile, 4, 5, 6 in der zweiten und 7, 8, Lücke in der dritten.',
        zh: '八个方块和一个空位。空位旁边的方块可以滑进去，不许拿出来。\n\n**目标**是第一行 1、2、3，第二行 4、5、6，第三行 7、8、空位。',
        en: 'Eight tiles and a gap. A tile next to the gap can slide into it; lifting out is forbidden.\n\nThe **goal** is the order 1, 2, 3 in the first row, 4, 5, 6 in the second and 7, 8, gap in the third.'
      }
    },
    {
      type: 'task',
      sim: { anf: [0, 1, 3, 4, 2, 6, 7, 5, 8], reset: true },
      text: { de: 'Löse dieses Puzzle. Es geht mit vier Zügen.', zh: '解开这个拼图。四步就可以。', en: 'Solve this puzzle. Four moves are enough.' },
      goal: s => s.seen.includes('ziel'),
      done: {
        de: 'Erst die 1 nach links, dann 2, 5 und 8.\n\nAber lässt sich **jede** Anfangsstellung lösen? Dafür brauchen wir eine Größe, die sich beim Schieben kaum ändert.',
        zh: '先把 1 向左，再依次 2、5、8。\n\n可是**每种**开局都能解开吗？为此需要一个在滑动时几乎不变的量。',
        en: 'First the 1 to the left, then 2, 5 and 8.\n\nBut can **every** starting position be solved? For that we need a quantity that hardly changes when sliding.'
      }
    },
    {
      type: 'task',
      sim: { anf: [3, 1, 2, 4, 0, 5, 8, 7, 6], reset: true },
      text: {
        de: 'Lies alle Steine Zeile für Zeile in einer Reihe, ohne die Lücke. Ein **Fehlstand** ist ein Paar, bei dem die größere Zahl vor der kleineren steht. Jeder Bogen unten ist einer.\n\nMache Züge seitwärts und senkrecht. Wie ändert sich die Zahl der Fehlstände? Finde bei senkrechten Zügen mindestens **zwei** verschiedene Änderungen.',
        zh: '把所有方块逐行读成一行，不算空位。如果大数排在小数前面，这一对就叫一个**逆序**。下面每条弧就是一个。\n\n试试横移和竖移。逆序数怎样变化？对竖移，至少找出**两种**不同的变化。',
        en: 'Read all tiles row by row in one line, without the gap. A **disorder** is a pair in which the larger number comes before the smaller one. Every arc below is one.\n\nMake moves sideways and up or down. How does the number of disorders change? For moves up or down find at least **two** different changes.'
      },
      goal: s => s.seen.includes('h') && s.seen.filter(x => x.startsWith('dv:')).length >= 2,
      done: {
        de: 'Seitwärts ändert sich **nichts**, denn die Reihenfolge beim Lesen bleibt gleich.\n\nSenkrecht springt der Stein in der Reihe über genau **zwei** andere. Mit jedem der beiden wird ein Fehlstand mehr oder einer weniger. Zusammen ist das −2, 0 oder +2.',
        zh: '横移时**什么都不变**，因为读出的顺序相同。\n\n竖移时，方块在这一行里恰好跳过**两个**方块。与其中每一个的逆序要么多一个，要么少一个。合起来是 −2、0 或 +2。',
        en: 'Sideways **nothing** changes, because the reading order stays the same.\n\nUp or down the tile jumps over exactly **two** others in the line. With each of the two there is one disorder more or one fewer. Together that is −2, 0 or +2.'
      }
    },
    {
      type: 'predict',
      sim: { anf: [1, 2, 3, 4, 5, 6, 8, 7, 0], hide: true, locked: ['tap', 'neu'] },
      text: {
        de: 'Hier sind nur die **7 und die 8 vertauscht**, alles andere stimmt. Lässt sich das durch Schieben lösen?',
        zh: '这里只有 **7 和 8 对调了**，其余都对。能通过滑动解开吗？',
        en: 'Here only the **7 and the 8 are swapped**, everything else is right. Can this be solved by sliding?'
      },
      options: [
        { de: 'ja, mit sehr vielen Zügen', zh: '能，要很多步', en: 'yes, with very many moves' },
        { de: 'nein, nie', zh: '不能，永远不行', en: 'no, never' },
        { de: 'ja, mit wenigen Zügen', zh: '能，只要几步', en: 'yes, with few moves' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { anf: [1, 2, 3, 4, 5, 6, 8, 7, 0], reset: true },
      text: {
        de: 'Versuche es trotzdem: Mache mindestens **zehn** Züge und achte darauf, ob die Zahl der Fehlstände gerade oder ungerade ist.',
        zh: '还是试试看：至少走**十步**，注意逆序数是奇数还是偶数。',
        en: 'Try it all the same: make at least **ten** moves and watch whether the number of disorders is even or odd.'
      },
      goal: s => s.seen.includes('z:10'),
      done: {
        de: 'Sie bleibt **ungerade**, egal was du tust. Jeder Zug ändert sie um eine gerade Zahl.\n\nAm Ziel gibt es 0 Fehlstände, und 0 ist gerade. Also ist das Ziel von hier aus unerreichbar.',
        zh: '不管怎么走，它一直是**奇数**。每一步的变化都是偶数。\n\n目标的逆序数是 0，是偶数。所以从这里永远到不了目标。',
        en: 'It stays **odd**, whatever you do. Every move changes it by an even number.\n\nAt the goal there are 0 disorders, and 0 is even. So the goal cannot be reached from here.'
      }
    },
    {
      type: 'explain',
      sim: { anf: [8, 1, 3, 4, 0, 2, 7, 6, 5] },
      text: {
        de: '**So fragst du bei solchen Aufgaben:** Welche Größe ändert sich bei keinem Zug? Hier ist es nicht die Zahl der Fehlstände selbst, sondern nur **gerade oder ungerade**.\n\nDamit ist bewiesen: Ungerade Stellungen sind nie lösbar. Dass alle geraden wirklich lösbar sind, stimmt auch. Dafür braucht man aber einen eigenen Beweis, nämlich ein Verfahren, das immer zum Ziel führt.',
        zh: '**遇到这类题就问：**哪个量在每一步都不变？这里不是逆序数本身，而只是它的**奇偶性**。\n\n这样就证明了：奇的局面永远解不开。偶的局面都能解开，这也是对的，但需要另外证明，即给出一个总能到达目标的方法。',
        en: '**This is what to ask in such problems:** which quantity does not change in any move? Here it is not the number of disorders itself but only **even or odd**.\n\nThis proves: odd positions can never be solved. That all even ones really can be solved is true as well. But that needs a proof of its own, namely a procedure that always leads to the goal.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Wie viele Fehlstände hat die Reihe 2, 1, 4, 3, 5, 6, 7, 8?',
            zh: '序列 2、1、4、3、5、6、7、8 有几个逆序？',
            en: 'How many disorders does the line 2, 1, 4, 3, 5, 6, 7, 8 have?'
          },
          options: [{ de: '1', zh: '1', en: '1' }, { de: '2', zh: '2', en: '2' }, { de: '4', zh: '4', en: '4' }],
          answer: 1,
          explain: { de: 'Nur die Paare 2, 1 und 4, 3 stehen falsch herum.', zh: '只有 2、1 和 4、3 这两对顺序反了。', en: 'Only the pairs 2, 1 and 4, 3 are the wrong way round.' }
        },
        {
          q: { de: 'Eine Stellung hat 7 Fehlstände. Was weißt du?', zh: '某个局面有 7 个逆序。你知道什么？', en: 'A position has 7 disorders. What do you know?' },
          options: [
            { de: 'Sie ist nicht lösbar.', zh: '它解不开。', en: 'It cannot be solved.' },
            { de: 'Sie ist in 7 Zügen lösbar.', zh: '7 步能解开。', en: 'It can be solved in 7 moves.' },
            { de: 'Man muss es ausprobieren.', zh: '要试过才知道。', en: 'You have to try it out.' }
          ],
          answer: 0,
          explain: { de: '7 ist ungerade, das Ziel hat 0.', zh: '7 是奇数，而目标是 0。', en: '7 is odd, the goal has 0.' }
        },
        {
          q: { de: 'Warum ändert ein Zug zur Seite die Fehlstände nicht?', zh: '为什么横移不改变逆序数？', en: 'Why does a move sideways not change the disorders?' },
          options: [
            { de: 'weil die Lücke am Rand liegt', zh: '因为空位在边上', en: 'because the gap is at the edge' },
            { de: 'weil sich +1 und −1 aufheben', zh: '因为 +1 与 −1 抵消', en: 'because +1 and −1 cancel out' },
            { de: 'weil beim Lesen nur die Lücke ihren Platz wechselt', zh: '因为读的时候只有空位换了地方', en: 'because in reading only the gap changes its place' }
          ],
          answer: 2,
          explain: { de: 'Die Steine selbst bleiben in derselben Reihenfolge.', zh: '方块本身的顺序没有变。', en: 'The tiles themselves stay in the same order.' }
        },
        {
          q: {
            de: 'Auf einem Brett mit **4 × 4** Feldern rutscht ein Stein senkrecht. Über wie viele andere springt er beim Lesen?',
            zh: '在 **4 × 4** 格的拼图上竖移一个方块。读的时候它跳过几个方块？',
            en: 'On a board with **4 × 4** fields a tile slides up or down. How many others does it jump over in reading?'
          },
          options: [{ de: '2', zh: '2', en: '2' }, { de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }],
          answer: 1,
          explain: {
            de: 'Eine Zeile hat vier Plätze, dazwischen liegen drei Steine. Dort ändert sich gerade und ungerade also bei jedem senkrechten Zug.',
            zh: '一行有四个位置，中间隔着三个方块。所以那里每次竖移奇偶性都改变。',
            en: 'A row has four places, and three tiles lie in between. So there even and odd change with every move up or down.'
          }
        }
      ]
    }
  ]
});
