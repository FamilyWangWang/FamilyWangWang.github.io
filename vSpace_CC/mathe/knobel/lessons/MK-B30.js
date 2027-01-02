/* MK-B30 · Dominosteine und Winkelsteine: vollständige Induktion / 多米诺与角块：数学归纳法 / Dominoes and corner pieces: induction */
Lab.lesson({
  id: 'MK-B30',
  requires: [{ src: 'sims/triomino3d.js', module: true }],
  sim: () => Sims.triomino3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'stein', start: false, gap: 0 },
      text: {
        de: 'Zwölf Dominosteine in einer Reihe. Du kannst den ersten Stein anstoßen und an einer Stelle den Abstand so groß machen, dass der nächste Stein nicht mehr getroffen wird.\n\nDie Frage dieser Lektion: Wie beweist man etwas für **unendlich viele** Fälle auf einmal?',
        zh: '十二块多米诺骨牌排成一行。你可以推倒第一块，也可以在某处把间距拉得太大，使下一块碰不到。\n\n这节课的问题是：怎样一次证明**无穷多个**情形？',
        en: 'Twelve dominoes in a row. You can push the first stone and at one place make the distance so large that the next stone is no longer hit.\n\nThe question of this lesson: how do you prove something for **infinitely many** cases at once?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'stein', start: false, gap: 4, reset: true },
      text: { de: 'Lass **alle zwölf** Steine fallen. Was brauchst du dafür?', zh: '让**十二块**骨牌全部倒下。需要什么？', en: 'Make **all twelve** stones fall. What do you need for that?' },
      goal: s => s.seen.includes('s:1:0'),
      done: {
        de: 'Zwei Dinge:\n\n1. Der **Anfang**: Der erste Stein fällt.\n2. Der **Schritt**: Jeder fallende Stein trifft den nächsten.\n\nFehlt eines davon, bleiben Steine stehen. Mit beidem fallen alle, auch wenn die Reihe nie endet.',
        zh: '两件事：\n\n1. **起点**：第一块倒下。\n2. **递推**：每块倒下时都碰到下一块。\n\n缺了哪一样，都有骨牌立着。两样都有，就全部倒下，哪怕这一行没有尽头。',
        en: 'Two things:\n\n1. The **beginning**: the first stone falls.\n2. The **step**: every falling stone hits the next.\n\nIf one of them is missing, stones remain standing. With both, all fall, even if the row never ends.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stein', start: true, gap: 5, hide: true, locked: ['start', 'gap'] },
      text: {
        de: 'Der erste Stein wird angestoßen. Nach dem **fünften** Stein ist der Abstand zu groß. Wie viele Steine fallen?',
        zh: '第一块被推倒。**第五**块之后的间距太大。会倒几块？',
        en: 'The first stone is pushed. After the **fifth** stone the distance is too large. How many stones fall?'
      },
      options: [{ de: 'fünf', zh: '五块', en: 'five' }, { de: 'alle zwölf', zh: '十二块全倒', en: 'all twelve' }, { de: 'sieben', zh: '七块', en: 'seven' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'brett', n: 1, loch: [0, 0], w: 0, locked: ['n'], reset: true },
      text: {
        de: 'Jetzt ein Brett mit 2 × 2 Feldern. Das schwarze Feld bleibt frei. Ein **Winkelstein** bedeckt drei Felder.\n\nLege die erste Runde. Tippe dann ein anderes Feld an, das frei bleiben soll. Klappt es für jedes?',
        zh: '现在是 2 × 2 格的棋盘。黑色的格子空着。一块**角块**盖住三格。\n\n铺第一轮。然后点另一格，让它空着。每一格都行吗？',
        en: 'Now a board with 2 × 2 fields. The black field stays free. A **corner piece** covers three fields.\n\nLay the first round. Then tap another field that is to stay free. Does it work for each?'
      },
      goal: s => s.seen.filter(x => x.startsWith('loch:1:')).length >= 2,
      done: {
        de: 'Ja: Nimmt man irgendein Feld weg, bleiben genau die drei Felder eines Winkelsteins übrig.\n\nDas ist unser **Anfang**.',
        zh: '行：去掉任何一格，剩下的恰好是一块角块的三格。\n\n这就是我们的**起点**。',
        en: 'Yes: if you take away any field, exactly the three fields of a corner piece are left.\n\nThat is our **beginning**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'brett', n: 2, loch: [1, 0], w: 0, hide: true, locked: ['n', 'w', 'tap'] },
      text: {
        de: 'Ein Brett mit 4 × 4 Feldern, eines bleibt frei. Es sind 15 Felder, also fünf Winkelsteine. Für welche freien Felder geht es ohne Lücke und ohne Überlappung?',
        zh: '4 × 4 格的棋盘，空一格。剩下 15 格，即五块角块。空哪些格时，能不重不漏地铺满？',
        en: 'A board with 4 × 4 fields, one stays free. That leaves 15 fields, so five corner pieces. For which free fields does it work without gaps and overlaps?'
      },
      options: [
        { de: 'nur für die Eckfelder', zh: '只有角上的格', en: 'only for the corner fields' },
        { de: 'nur für die vier mittleren Felder', zh: '只有中间四格', en: 'only for the four middle fields' },
        { de: 'für jedes Feld', zh: '每一格都行', en: 'for every field' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'brett', n: 3, loch: [2, 5], w: 0, locked: ['n'], reset: true },
      text: {
        de: '8 × 8 Felder, eines frei. Lege Runde für Runde und schau genau hin: Wohin kommt der **allererste** Stein, und was bewirkt er in den vier Vierteln?',
        zh: '8 × 8 格，空一格。一轮一轮地铺，仔细看：**第一块**放在哪里？它在四个四分之一里起了什么作用？',
        en: '8 × 8 fields, one free. Lay round by round and look closely: where does the **very first** piece go, and what does it do in the four quarters?'
      },
      goal: s => s.seen.includes('voll:3'),
      done: {
        de: 'Der erste Stein liegt in der **Mitte**. Er bedeckt je ein Feld von den drei Vierteln, in denen das freie Feld nicht liegt.\n\nJetzt fehlt in **jedem** Viertel genau ein Feld. Jedes Viertel ist also dieselbe Aufgabe, nur kleiner.',
        zh: '第一块放在**正中间**。空格不在的那三个四分之一，它各盖住一格。\n\n这样**每个**四分之一都恰好缺一格，所以每个都是同样的问题，只是小一号。',
        en: 'The first piece lies in the **middle**. It covers one field of each of the three quarters that do not contain the free field.\n\nNow exactly one field is missing in **every** quarter. So every quarter is the same problem, only smaller.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'brett', n: 3, loch: [6, 1], w: 1 },
      text: {
        de: '**Vollständige Induktion:** So heißt diese Art zu beweisen.\n\n– **Anfang:** Für 2 × 2 klappt es bei jedem freien Feld.\n– **Schritt:** Angenommen, es klappt für ein Brett, bei jedem freien Feld. Dann klappt es auch für das doppelt so breite: erst den Stein in die Mitte, dann vier kleinere Bretter.\n\nAlso gilt es für 4 × 4, dann für 8 × 8, dann für 16 × 16 und **immer weiter**.',
        zh: '**数学归纳法：**这种证明方法就叫这个名字。\n\n– **起点：**2 × 2 时，空哪一格都行。\n– **递推：**假设某个棋盘空哪一格都行，那么宽度加倍的棋盘也行：先在中间放一块，再铺四个小棋盘。\n\n所以 4 × 4 行，于是 8 × 8 行，于是 16 × 16 行，**一直下去**。',
        en: '**Induction:** this is the name of this kind of proof.\n\n– **Beginning:** for 2 × 2 it works with every free field.\n– **Step:** suppose it works for a board, with every free field. Then it also works for the board twice as wide: first the piece in the middle, then four smaller boards.\n\nSo it holds for 4 × 4, then for 8 × 8, then for 16 × 16 and **on and on**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Wie viele Winkelsteine braucht man für 8 × 8 Felder, wenn eines frei bleibt?',
            zh: '8 × 8 格空一格，需要几块角块？',
            en: 'How many corner pieces are needed for 8 × 8 fields if one stays free?'
          },
          options: [{ de: '16', zh: '16', en: '16' }, { de: '21', zh: '21', en: '21' }, { de: '32', zh: '32', en: '32' }],
          answer: 1,
          explain: { de: '64 − 1 = 63 Felder, und 63 : 3 = 21.', zh: '64 − 1 = 63 格，63 ÷ 3 = 21。', en: '64 − 1 = 63 fields, and 63 : 3 = 21.' }
        },
        {
          q: {
            de: 'Jemand zeigt nur: „Wenn es für n stimmt, dann auch für n + 1.“ Den Anfang lässt er weg. Was ist damit für n = 1 bewiesen?',
            zh: '有人只证明了：“如果对 n 成立，那么对 n + 1 也成立。”他省略了起点。关于 n = 1，这证明了什么？',
            en: 'Somebody shows only: “If it is right for n, then for n + 1 too.” The beginning is left out. What has been proved for n = 1?'
          },
          options: [
            { de: 'nichts', zh: '什么也没有', en: 'nothing' },
            { de: 'dass es stimmt', zh: '它成立', en: 'that it is right' },
            { de: 'dass es falsch ist', zh: '它不成立', en: 'that it is wrong' }
          ],
          answer: 0,
          explain: {
            de: 'Die Steine stehen richtig, aber niemand hat den ersten angestoßen.',
            zh: '骨牌摆得没错，但是没有人推第一块。',
            en: 'The stones stand correctly, but nobody has pushed the first.'
          }
        },
        {
          q: {
            de: 'Ein Brett mit 6 × 6 Feldern, eines bleibt frei. Lassen sich die übrigen mit Winkelsteinen bedecken?',
            zh: '6 × 6 格的棋盘空一格。其余的能用角块铺满吗？',
            en: 'A board with 6 × 6 fields, one stays free. Can the others be covered with corner pieces?'
          },
          options: [
            { de: 'ja, immer', zh: '能，总是可以', en: 'yes, always' },
            { de: 'nur wenn eine Ecke frei bleibt', zh: '只有空角格时可以', en: 'only if a corner stays free' },
            { de: 'nein, nie', zh: '不能，永远不行', en: 'no, never' }
          ],
          answer: 2,
          explain: { de: '35 ist nicht durch 3 teilbar.', zh: '35 不能被 3 整除。', en: '35 is not divisible by 3.' }
        },
        {
          q: {
            de: 'Warum muss der Anfang für **jedes** freie Feld stimmen und nicht nur für ein bestimmtes?',
            zh: '为什么起点必须对**每一个**空格都成立，而不只是某一个？',
            en: 'Why must the beginning be right for **every** free field and not just for a particular one?'
          },
          options: [
            { de: 'weil das Brett sonst zu klein ist', zh: '否则棋盘太小', en: 'because otherwise the board is too small' },
            {
              de: 'weil die Lücken in den Vierteln an verschiedenen Stellen liegen',
              zh: '因为各个四分之一里的空格位置不同',
              en: 'because the gaps in the quarters are at different places'
            },
            { de: 'weil ein Winkelstein drei Felder hat', zh: '因为一块角块有三格', en: 'because a corner piece has three fields' }
          ],
          answer: 1,
          explain: {
            de: 'In jedem Viertel fehlt ein anderes Feld. Der Schritt benutzt den Satz für alle diese Lagen.',
            zh: '每个四分之一缺的格子位置不同，递推时要对所有这些位置用到这个结论。',
            en: 'In every quarter a different field is missing. The step uses the theorem for all these positions.'
          }
        }
      ]
    }
  ]
});
