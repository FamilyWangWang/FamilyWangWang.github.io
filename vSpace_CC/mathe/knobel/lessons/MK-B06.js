/* MK-B06 · Gewinnen mit Symmetrie / 用对称取胜 / Winning with symmetry */
Lab.lesson({
  id: 'MK-B06',
  requires: [{ src: 'sims/spiegelzug3d.js', module: true }],
  sim: () => Sims.spiegelzug3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'haufen', A: 7, B: 4, locked: ['neu', 'tap'] },
      text: {
        de: 'Zwei Stapel mit Münzen: links **7**, rechts **4**. Wer am Zug ist, nimmt von **einem** Stapel beliebig viele Münzen, mindestens eine.\n\nWer die allerletzte Münze nimmt, gewinnt. Du fängst an.',
        zh: '两摞硬币：左边 **7** 枚，右边 **4** 枚。轮到谁，谁就从**其中一摞**拿走任意多枚，至少一枚。\n\n拿到最后一枚的人赢。你先走。',
        en: 'Two stacks of coins: **7** on the left, **4** on the right. Whoever is on the move takes any number of coins from **one** stack, at least one.\n\nWhoever takes the very last coin wins. You begin.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'haufen', A: 7, B: 4, reset: true },
      text: {
        de: '**Gewinne** gegen den Computer. Tippe eine Münze an: Sie und alle darüber werden genommen.',
        zh: '**战胜**电脑。点一枚硬币：它和它上面的全部被拿走。',
        en: '**Beat** the computer. Tap a coin: it and all above it are taken.'
      },
      goal: s => s.seen.includes('sieg:haufen'),
      done: {
        de: 'Der richtige Anfang: links **3** nehmen. Dann sind beide Stapel gleich hoch. Ab jetzt machst du dem Computer alles nach, nur auf dem **anderen** Stapel.\n\nKann er noch ziehen, kannst du es auch. Also geht ihm zuerst die Möglichkeit aus.',
        zh: '正确的开局：从左边拿 **3** 枚，两摞就一样高。以后电脑怎么走，你就在**另一摞**上照做。\n\n只要它能走，你也能走。所以先走不了的是它。',
        en: 'The right start: take **3** on the left. Then both stacks are equally high. From now on you copy everything the computer does, only on the **other** stack.\n\nAs long as it can move, so can you. So it is the first to run out of moves.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'haufen', A: 5, B: 5, hide: true, locked: ['neu'] },
      text: {
        de: 'Beide Stapel haben **5** Münzen, und **du** musst anfangen. Der andere kennt den Trick. Wer gewinnt?',
        zh: '两摞都是 **5** 枚，而且**你**必须先走。对方知道窍门。谁会赢？',
        en: 'Both stacks have **5** coins, and **you** have to begin. The other one knows the trick. Who wins?'
      },
      options: [
        { de: 'du', zh: '你', en: 'you' },
        { de: 'der andere', zh: '对方', en: 'the other one' },
        { de: 'Das hängt vom Zufall ab.', zh: '看运气。', en: 'It depends on chance.' }
      ],
      answer: 1
    },
    {
      type: 'predict',
      sim: { teil: 'reihe', f: '00000000', hide: true, locked: ['neu'] },
      text: {
        de: 'Neues Spiel: eine Reihe mit **8 Plätzen**. Ein Zug deckt zwei **freie Nachbarplätze** zu. Wer nicht mehr ziehen kann, verliert. Du beginnst. Was ist ein sicherer erster Zug?',
        zh: '新游戏：一排 **8 个格子**。每步盖住两个**相邻的空格**。走不了的人输。你先走。哪一步开局稳赢？',
        en: 'New game: a row of **8 places**. A move covers two **free neighbouring places**. Whoever cannot move loses. You begin. Which first move is safe?'
      },
      options: [
        { de: 'ganz links', zh: '最左边', en: 'far left' },
        { de: 'die Plätze 3 und 4', zh: '第 3 和第 4 格', en: 'places 3 and 4' },
        { de: 'genau in der Mitte', zh: '正中间', en: 'exactly in the middle' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'reihe', f: '00000000', reset: true },
      text: {
        de: 'Gewinne dieses Spiel. Spiele nach deinem ersten Zug immer **spiegelbildlich** zum Computer.',
        zh: '赢下这局。走完第一步后，总是走电脑的**镜像**位置。',
        en: 'Win this game. After your first move always play the **mirror image** of the computer’s move.'
      },
      goal: s => s.seen.includes('sieg:reihe'),
      done: {
        de: 'Nach deinem Zug in die Mitte ist das Spielfeld links und rechts gleich. Jeder Zug des Computers hat ein freies **Spiegelbild**.\n\nWarum ist das Spiegelbild immer frei? Weil du nach **jedem** deiner Züge wieder für Gleichheit gesorgt hast. Und weil ein Zug nie sein eigenes Spiegelbild berührt: Dazwischen liegt dein erster Stein.',
        zh: '你先占中间，左右两边就完全一样。电脑走的每一步都有一个空着的**镜像**位置。\n\n为什么镜像位置总是空的？因为你**每走一步**都恢复了两边相同。而且一步棋绝不会碰到自己的镜像：中间隔着你的第一块。',
        en: 'After your move in the middle the field is the same on the left and on the right. Every move of the computer has a free **mirror image**.\n\nWhy is the mirror image always free? Because after **each** of your moves you have restored equality. And because a move never touches its own mirror image: your first piece lies in between.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tisch', t: 0, hide: true, locked: ['t'] },
      text: {
        de: 'Ein runder Tisch und beliebig viele gleich große Münzen. Abwechselnd legt jeder eine Münze, ohne dass sie eine andere verdeckt oder übersteht. Wer keinen Platz mehr findet, verliert. Wer kann den Sieg erzwingen?',
        zh: '一张圆桌和许多一样大的硬币。两人轮流放一枚，不能压住别的硬币，也不能伸出桌边。找不到空位的人输。谁能保证赢？',
        en: 'A round table and any number of coins of equal size. In turn each puts down a coin that must not cover another one or stick out. Whoever finds no place any more loses. Who can force a win?'
      },
      options: [
        { de: 'wer anfängt', zh: '先放的人', en: 'the one who begins' },
        { de: 'wer als Zweiter legt', zh: '后放的人', en: 'the one who goes second' },
        { de: 'Das hängt von der Größe des Tisches ab.', zh: '取决于桌子大小。', en: 'It depends on the size of the table.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'tisch', t: 0, reset: true },
      text: {
        de: 'Lege nacheinander Münzen, bis **9** liegen. Achte auf Blau.',
        zh: '依次放硬币，直到 **9** 枚。注意蓝方。',
        en: 'Lay coins one after another until there are **9**. Watch blue.'
      },
      goal: s => s.seen.includes('t:9'),
      done: {
        de: 'Blau legt die erste Münze genau in die **Mitte** und danach immer **gegenüber** von Rot. Findet Rot einen Platz, ist auch der Platz gegenüber frei.\n\nDas klappt auf jedem runden Tisch, auf dem mindestens eine Münze Platz hat. Niemand muss dafür ausrechnen, wie viele Münzen auf den Tisch passen.',
        zh: '蓝方第一枚正好放在**中心**，以后总放在红方的**正对面**。只要红方找得到空位，对面的位置也一定空着。\n\n只要圆桌放得下至少一枚硬币，这个办法都管用。根本不用算桌上能放多少枚。',
        en: 'Blue puts the first coin exactly in the **middle** and after that always **opposite** red. If red finds a place, the place opposite is free too.\n\nThis works on every round table on which at least one coin fits. Nobody has to work out how many coins fit on the table.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Zwei Stapel: 9 und 6 Münzen. Man nimmt beliebig viele von einem Stapel, die letzte gewinnt. Dein erster Zug?',
            zh: '两摞：9 枚和 6 枚。从一摞拿任意多枚，拿最后一枚者赢。你的第一步？',
            en: 'Two stacks: 9 and 6 coins. You take any number from one stack, the last one wins. Your first move?'
          },
          options: [
            { de: '6 vom kleineren Stapel', zh: '从少的一摞拿 6 枚', en: '6 from the smaller stack' },
            { de: '3 vom größeren Stapel', zh: '从多的一摞拿 3 枚', en: '3 from the larger stack' },
            { de: '9 vom größeren Stapel', zh: '从多的一摞拿 9 枚', en: '9 from the larger stack' }
          ],
          answer: 1,
          explain: {
            de: 'Danach sind beide gleich hoch. Räumst du einen Stapel ganz ab, nimmt der andere den zweiten.',
            zh: '这样两摞一样高。如果你拿光一摞，对方就拿光另一摞。',
            en: 'Then both are equally high. If you clear one stack completely, the other one takes the second.'
          }
        },
        {
          q: {
            de: 'Warum muss Blau am runden Tisch die **erste** Münze in die Mitte legen?',
            zh: '圆桌游戏中，蓝方为什么必须把**第一枚**放在中心？',
            en: 'Why must blue put the **first** coin in the middle of the round table?'
          },
          options: [
            { de: 'Nur die Mitte hat keinen Platz gegenüber.', zh: '只有中心没有“对面”。', en: 'Only the middle has no place opposite.' },
            { de: 'Dort hat die Münze am meisten Platz.', zh: '那里地方最大。', en: 'The coin has the most room there.' },
            { de: 'Sonst fällt sie herunter.', zh: '否则会掉下去。', en: 'Otherwise it falls off.' }
          ],
          answer: 0,
          explain: {
            de: 'Die Mitte ist ihr eigener Gegenpunkt. Liegt sie frei, könnte Rot sie nehmen und selbst spiegeln.',
            zh: '中心的对面就是它自己。如果空着，红方可以占住它，反过来用对称策略。',
            en: 'The middle is its own opposite point. If it is free, red could take it and do the mirroring.'
          }
        },
        {
          q: {
            de: 'Bei einer Reihe mit **9** Plätzen und Steinen für **drei** Nachbarplätze: Welcher erste Zug macht beide Seiten gleich?',
            zh: '一排 **9** 格，每步盖住**三个**相邻格。第一步盖哪里能使两边相同？',
            en: 'With a row of **9** places and pieces for **three** neighbouring places: which first move makes both sides equal?'
          },
          options: [{ de: '1, 2, 3', zh: '1、2、3', en: '1, 2, 3' }, { de: '3, 4, 5', zh: '3、4、5', en: '3, 4, 5' }, { de: '4, 5, 6', zh: '4、5、6', en: '4, 5, 6' }],
          answer: 2,
          explain: { de: 'Links und rechts bleiben je drei Plätze.', zh: '左右各剩三格。', en: 'Three places remain on the left and on the right.' }
        },
        {
          q: { de: 'Wann darf man eine Spiegelstrategie benutzen?', zh: '什么时候可以用对称策略？', en: 'When may you use a mirror strategy?' },
          options: [
            { de: 'wenn der Gegner langsam spielt', zh: '对手走得慢时', en: 'when the opponent plays slowly' },
            {
              de: 'wenn nach jedem eigenen Zug wieder alles symmetrisch ist und der Gegenzug immer erlaubt bleibt',
              zh: '自己每走一步都恢复对称，而且对应的一步总是允许的',
              en: 'when everything is symmetric again after each of your moves and the answering move is always allowed'
            },
            { de: 'wenn es mindestens zehn Münzen gibt', zh: '至少有十枚硬币时', en: 'when there are at least ten coins' }
          ],
          answer: 1,
          explain: { de: 'Beides muss man in einer Lösung begründen.', zh: '在解答中，这两点都要说明理由。', en: 'In a solution both have to be justified.' }
        }
      ]
    }
  ]
});
