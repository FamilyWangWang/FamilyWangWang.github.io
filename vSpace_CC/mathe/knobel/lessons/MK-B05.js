/* MK-B05 · Das letzte Hölzchen: rückwärts denken / 最后一根火柴：倒着想 / The last stick: thinking backwards */
Lab.lesson({
  id: 'MK-B05',
  requires: [{ src: 'sims/hoelzchen3d.js', module: true }],
  sim: () => Sims.hoelzchen3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'spiel', N: 10, g: 3, locked: ['z1', 'z2', 'z3', 'z4', 'neu'] },
      text: {
        de: 'Zwei spielen, 10 Hölzchen liegen auf dem Tisch. Abwechselnd nimmt jeder **1, 2 oder 3** weg. Wer das **letzte** nimmt, gewinnt.\n\nDu fängst an, der Computer antwortet. Er spielt so gut, wie es überhaupt geht.',
        zh: '两人玩，桌上有 10 根火柴。两人轮流拿走 **1、2 或 3** 根。拿到**最后**一根的人赢。\n\n你先走，电脑应对。它会尽可能走得最好。',
        en: 'Two play, 10 sticks lie on the table. In turn each takes away **1, 2 or 3**. Whoever takes the **last** one wins.\n\nYou begin, the computer answers. It plays as well as is possible at all.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'spiel', N: 10, g: 3, hide: true, locked: ['z1', 'z2', 'z3', 'z4', 'neu'] },
      text: { de: 'Was glaubst du: Hängt es vom **Glück** ab, wer gewinnt?', zh: '你觉得谁赢是靠**运气**吗？', en: 'What do you think: does it depend on **luck** who wins?' },
      options: [
        { de: 'Ja, es ist ein Glücksspiel.', zh: '是的，这是碰运气的游戏。', en: 'Yes, it is a game of luck.' },
        { de: 'Nein, einer von beiden kann den Sieg erzwingen.', zh: '不是，其中一方能保证自己赢。', en: 'No, one of the two can force a win.' },
        { de: 'Bei gutem Spiel endet es unentschieden.', zh: '双方都走得好就是平局。', en: 'With good play it ends in a draw.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'spiel', N: 10, g: 3, reset: true },
      text: {
        de: '**Gewinne** gegen den Computer. Mehrere Versuche sind normal. Merke dir, bei wie vielen Hölzchen du in Schwierigkeiten kommst.',
        zh: '**战胜**电脑。试几次很正常。记住剩几根时你就陷入困境。',
        en: '**Beat** the computer. Several tries are normal. Remember at how many sticks you get into trouble.'
      },
      goal: s => s.seen.includes('sieg:10:3'),
      done: {
        de: 'Dein erster Zug war sicher die **2**, denn nur damit kann man gewinnen. Warum gerade 2? Um das zu verstehen, fangen wir am **Ende** an.',
        zh: '你的第一步一定是拿 **2** 根，因为只有这样才能赢。为什么正好是 2？要弄明白，我们从**结局**开始想。',
        en: 'Your first move must have been **2**, because only with that can one win. Why 2 of all numbers? To understand this we start at the **end**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'rueck', n0: 1, reset: true },
      text: {
        de: 'Jetzt liegen nur wenige Hölzchen da, und **du bist am Zug**. Gehe Schritt für Schritt von 1 bis **8**.',
        zh: '现在桌上只有几根，**轮到你走**。从 1 一步一步加到 **8**。',
        en: 'Now only a few sticks are there and **it is your turn**. Go step by step from 1 to **8**.'
      },
      goal: s => [1, 2, 3, 4, 5, 6, 7, 8].every(n => s.seen.includes('r:' + n)),
      done: {
        de: 'Bei 1, 2 und 3 nimmst du alles. Bei **4** bleiben danach immer 3, 2 oder 1 übrig, und der andere gewinnt. Also ist 4 ein **Verlustplatz**.\n\nVon 5, 6 und 7 kannst du den anderen auf die 4 schicken. Darum sind sie Gewinnplätze. Bei 8 geht das nicht, 8 ist wieder ein Verlustplatz.',
        zh: '剩 1、2、3 根时，你全部拿走。剩 **4** 根时，不管怎么拿都会留下 3、2 或 1 根，对方就赢了。所以 4 是**必败位置**。\n\n从 5、6、7 你能把对方送到 4，所以它们是必胜位置。从 8 做不到，8 又是必败位置。',
        en: 'With 1, 2 and 3 you take everything. With **4** there are always 3, 2 or 1 left afterwards, and the other one wins. So 4 is a **losing position**.\n\nFrom 5, 6 and 7 you can send the other one to 4. So they are winning positions. From 8 you cannot, 8 is a losing position again.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rueck', n0: 12, hide: true, locked: ['n0'] },
      text: { de: 'Welche Plätze sind bei diesem Spiel **alle** Verlustplätze?', zh: '这个游戏里，**全部**必败位置是哪些？', en: 'Which are **all** the losing positions in this game?' },
      options: [
        { de: 'alle geraden Zahlen', zh: '所有偶数', en: 'all even numbers' },
        { de: 'nur 4 und 8', zh: '只有 4 和 8', en: 'only 4 and 8' },
        { de: 'alle Vielfachen von 4', zh: '所有 4 的倍数', en: 'all multiples of 4' }
      ],
      answer: 2
    },
    {
      type: 'explain',
      sim: { teil: 'rueck', n0: 12 },
      text: {
        de: '**Die Strategie in einem Satz:** Lass dem anderen immer ein **Vielfaches von 4** übrig.\n\nDas geht, weil ihr zusammen immer auf 4 kommt: Nimmt er 1, nimmst du 3. Nimmt er 2, nimmst du 2. Nimmt er 3, nimmst du 1. So schrumpft der Haufen in Viererschritten, und das letzte Hölzchen gehört dir.\n\nBei 10 ist der Rest beim Teilen durch 4 gleich 2, also beginnst du mit 2.',
        zh: '**一句话策略：** 总给对方留下 **4 的倍数**。\n\n这总能做到，因为你们两人合起来可以凑成 4：对方拿 1，你拿 3；对方拿 2，你拿 2；对方拿 3，你拿 1。这样火柴四根四根地减少，最后一根归你。\n\n10 除以 4 余 2，所以你先拿 2。',
        en: '**The strategy in one sentence:** always leave the other one a **multiple of 4**.\n\nThat works because together you can always make 4: if they take 1, you take 3. If they take 2, you take 2. If they take 3, you take 1. So the pile shrinks in steps of four, and the last stick is yours.\n\nWith 10 the remainder on division by 4 is 2, so you begin with 2.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'spiel', N: 17, g: 4, hide: true, locked: ['z1', 'z2', 'z3', 'z4', 'neu'] },
      text: {
        de: 'Neue Regel: **17** Hölzchen, und man darf **1 bis 4** nehmen. Wie viele nimmst du als Erstes?',
        zh: '新规则：**17** 根火柴，每次可拿 **1 到 4** 根。你第一步拿几根？',
        en: 'New rule: **17** sticks, and you may take **1 to 4**. How many do you take first?'
      },
      options: [{ de: '1', zh: '1', en: '1' }, { de: '2', zh: '2', en: '2' }, { de: '4', zh: '4', en: '4' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'spiel', N: 17, g: 4, reset: true },
      text: { de: 'Gewinne auch dieses Spiel.', zh: '这一局也要赢。', en: 'Win this game too.' },
      goal: s => s.seen.includes('sieg:17:4'),
      done: {
        de: 'Jetzt ergeben zwei Züge zusammen immer **5**: 1 + 4 oder 2 + 3. Die Verlustplätze sind 5, 10 und 15. Von 17 kommst du mit 2 auf 15.\n\nAllgemein: Darf man 1 bis g nehmen, sind die Vielfachen von **g + 1** die Verlustplätze.',
        zh: '现在两步合起来总能凑成 **5**：1 + 4 或 2 + 3。必败位置是 5、10、15。从 17 拿 2 根就到 15。\n\n一般地：每次可拿 1 到 g 根时，**g + 1** 的倍数就是必败位置。',
        en: 'Now two moves together can always make **5**: 1 + 4 or 2 + 3. The losing positions are 5, 10 and 15. From 17 you get to 15 with 2.\n\nIn general: if one may take 1 to g, the multiples of **g + 1** are the losing positions.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Es liegen 21 Hölzchen da, erlaubt sind 1 bis 3, das letzte gewinnt. Wie viele nimmst du zuerst?',
            zh: '有 21 根，每次拿 1 到 3 根，拿最后一根者赢。你先拿几根？',
            en: 'There are 21 sticks, 1 to 3 are allowed, the last one wins. How many do you take first?'
          },
          options: [{ de: '1', zh: '1', en: '1' }, { de: '2', zh: '2', en: '2' }, { de: '3', zh: '3', en: '3' }],
          answer: 0,
          explain: { de: '21 − 1 = 20 ist ein Vielfaches von 4.', zh: '21 − 1 = 20 是 4 的倍数。', en: '21 − 1 = 20 is a multiple of 4.' }
        },
        {
          q: {
            de: 'Es liegen 18 Hölzchen da, erlaubt sind 1 bis 5. Du darfst wählen, ob du anfängst. Was ist klug?',
            zh: '有 18 根，每次拿 1 到 5 根。你可以选择先走或后走。怎样聪明？',
            en: 'There are 18 sticks, 1 to 5 are allowed. You may choose whether to begin. What is clever?'
          },
          options: [
            { de: 'anfangen und 3 nehmen', zh: '先走，拿 3 根', en: 'begin and take 3' },
            { de: 'den anderen anfangen lassen', zh: '让对方先走', en: 'let the other one begin' },
            { de: 'Es ist egal.', zh: '无所谓。', en: 'It does not matter.' }
          ],
          answer: 1,
          explain: {
            de: '18 ist ein Vielfaches von 6. Wer dort am Zug ist, verliert gegen gutes Spiel.',
            zh: '18 是 6 的倍数。轮到谁走，谁就会输给走得好的对手。',
            en: '18 is a multiple of 6. Whoever is on the move there loses against good play.'
          }
        },
        {
          q: { de: 'Was macht einen Platz zum **Gewinnplatz**?', zh: '什么样的位置是**必胜位置**？', en: 'What makes a position a **winning position**?' },
          options: [
            { de: 'Alle Züge führen auf Gewinnplätze.', zh: '所有走法都通向必胜位置。', en: 'All moves lead to winning positions.' },
            { de: 'Es liegen viele Hölzchen da.', zh: '桌上火柴很多。', en: 'There are many sticks.' },
            { de: 'Mindestens ein Zug führt auf einen Verlustplatz.', zh: '至少有一种走法通向必败位置。', en: 'At least one move leads to a losing position.' }
          ],
          answer: 2,
          explain: { de: 'Dann schickst du den Gegner dorthin.', zh: '那你就把对手送到那里。', en: 'Then you send your opponent there.' }
        },
        {
          q: {
            de: 'Neue Regel: Man darf nur **1 oder 2** nehmen, das letzte gewinnt. Welcher Platz ist ein Verlustplatz?',
            zh: '新规则：每次只能拿 **1 或 2** 根，拿最后一根者赢。哪个是必败位置？',
            en: 'New rule: you may take only **1 or 2**, the last one wins. Which position is a losing one?'
          },
          options: [{ de: '4', zh: '4', en: '4' }, { de: '6', zh: '6', en: '6' }, { de: '8', zh: '8', en: '8' }],
          answer: 1,
          explain: { de: 'Die Vielfachen von 3: 3, 6, 9 und so weiter.', zh: '3 的倍数：3、6、9 等等。', en: 'The multiples of 3: 3, 6, 9 and so on.' }
        }
      ]
    }
  ]
});
