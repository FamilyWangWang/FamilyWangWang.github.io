/* MK-B33 · Köpfe und Beine: zwei Gleichungen, drei Unbekannte / 头和脚：两个方程，三个未知数 / Heads and legs: two equations, three unknowns */
Lab.lesson({
  id: 'MK-B33',
  requires: [{ src: 'sims/koepfe3d.js', module: true }],
  sim: () => Sims.koepfe3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'zwei', a: 12, b: 0 },
      text: {
        de: 'Auf einer Wiese stehen Hühner und Schafe. Man zählt zusammen **12 Köpfe** und **34 Beine**.\n\nHier stehen erst einmal 12 Hühner. Die Köpfe stimmen, aber es sind nur 24 Beine.',
        zh: '草地上有鸡和羊。一共数到 **12 个头**和 **34 条腿**。\n\n这里先放 12 只鸡。头的数目对了，但只有 24 条腿。',
        en: 'Hens and sheep stand on a meadow. Together one counts **12 heads** and **34 legs**.\n\nHere we start with 12 hens. The heads are right, but there are only 24 legs.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'zwei', a: 12, b: 0, reset: true },
      text: { de: 'Tausche Hühner gegen Schafe, bis **beide** Zahlen stimmen.', zh: '把鸡换成羊，直到**两个**数都对。', en: 'Swap hens for sheep until **both** numbers are right.' },
      goal: s => s.seen.includes('zwei:7:5:0'),
      done: {
        de: '7 Hühner und 5 Schafe. Jeder Tausch lässt die Köpfe gleich und bringt 2 Beine mehr. Es fehlten 34 − 24 = 10 Beine, also braucht man 5 Täusche.\n\nZwei Bedingungen und zwei Unbekannte: Es gibt genau eine Lösung.',
        zh: '7 只鸡和 5 只羊。每换一次，头数不变，腿多 2 条。原来差 34 − 24 = 10 条腿，所以要换 5 次。\n\n两个条件，两个未知数：恰好有一个解。',
        en: '7 hens and 5 sheep. Every swap leaves the heads the same and brings 2 legs more. 34 − 24 = 10 legs were missing, so 5 swaps are needed.\n\nTwo conditions and two unknowns: there is exactly one solution.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'drei', a: 4, b: 3, c: 3, hide: true, locked: ['a', 'b', 'c'] },
      text: {
        de: 'Jetzt kommen Käfer mit 6 Beinen dazu. Zusammen sind es **10 Köpfe** und **36 Beine**. Jede Tierart kommt mindestens einmal vor.\n\nWie viele Lösungen gibt es?',
        zh: '现在加上有 6 条腿的甲虫。一共 **10 个头**和 **36 条腿**。每种动物至少有一只。\n\n有几个解？',
        en: 'Now beetles with 6 legs join in. Together there are **10 heads** and **36 legs**. Every kind of animal occurs at least once.\n\nHow many solutions are there?'
      },
      options: [
        { de: 'genau eine', zh: '恰好一个', en: 'exactly one' },
        { de: 'mehrere, aber nur wenige', zh: '不止一个，但只有几个', en: 'several, but only a few' },
        { de: 'unendlich viele', zh: '无穷多个', en: 'infinitely many' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'drei', a: 4, b: 3, c: 3, reset: true },
      text: {
        de: 'Finde **alle drei** Lösungen, bei denen jede Tierart vorkommt.',
        zh: '找出每种动物都有的**全部三个**解。',
        en: 'Find **all three** solutions in which every kind of animal occurs.'
      },
      goal: s => s.seen.includes('drei:3:6:1') && s.seen.includes('drei:4:4:2') && s.seen.includes('drei:5:2:3'),
      done: {
        de: 'So geht es ohne Raten: Hätten alle 10 Tiere 2 Beine, wären es 20. Es bleiben 16 Beine. Jedes Schaf braucht davon 2, jeder Käfer 4. Also ist Schafe + 2 · Käfer = 8.\n\nMit 1, 2 oder 3 Käfern sind es 6, 4 oder 2 Schafe. Bei 4 Käfern bliebe kein Schaf übrig.',
        zh: '不用猜的办法：如果 10 只动物都是 2 条腿，就有 20 条。还剩 16 条。每只羊要其中 2 条，每只甲虫要 4 条。所以 羊 + 2 × 甲虫 = 8。\n\n甲虫有 1、2、3 只时，羊有 6、4、2 只。甲虫有 4 只时，就没有羊了。',
        en: 'This is how it goes without guessing: if all 10 animals had 2 legs, there would be 20. 16 legs are left. Every sheep needs 2 of them, every beetle 4. So sheep + 2 · beetles = 8.\n\nWith 1, 2 or 3 beetles there are 6, 4 or 2 sheep. With 4 beetles no sheep would be left.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'drei', a: 3, b: 6, c: 1, locked: ['a', 'b', 'c'] },
      text: {
        de: 'Hier siehst du eine Lösung. Welcher Tausch führt zur nächsten, ohne Köpfe und Beine zu ändern?',
        zh: '这里是一个解。怎样交换能得到下一个解，而头数和腿数都不变？',
        en: 'Here you see one solution. Which swap leads to the next one without changing heads and legs?'
      },
      options: [
        { de: 'ein Schaf gegen ein Huhn', zh: '一只羊换一只鸡', en: 'one sheep for one hen' },
        { de: 'zwei Schafe gegen zwei Käfer', zh: '两只羊换两只甲虫', en: 'two sheep for two beetles' },
        { de: 'zwei Schafe gegen ein Huhn und einen Käfer', zh: '两只羊换一只鸡和一只甲虫', en: 'two sheep for one hen and one beetle' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'drei', a: 3, b: 6, c: 1, reset: true },
      text: {
        de: 'In Wettbewerben steht dann noch ein Satz dabei. Zum Beispiel: „Jede Tierart kommt vor, und es gibt **mehr Hühner als Schafe**.“ Stelle diese Lösung ein.',
        zh: '竞赛题里这时往往还有一句话，例如：“每种动物都有，并且**鸡比羊多**。”调出这个解。',
        en: 'In competitions there is then one more sentence. For example: “Every kind of animal occurs, and there are **more hens than sheep**.” Set this solution.'
      },
      goal: s => s.seen.includes('drei:5:2:3'),
      done: {
        de: 'Nur 5 Hühner, 2 Schafe und 3 Käfer passen. Bei 3 | 6 | 1 sind es weniger Hühner als Schafe, bei 4 | 4 | 2 gleich viele.\n\nErst alle Lösungen aufschreiben, dann mit dem letzten Satz auswählen.',
        zh: '只有 5 只鸡、2 只羊、3 只甲虫符合。3 | 6 | 1 时鸡比羊少，4 | 4 | 2 时一样多。\n\n先写出全部解，再用最后一句话来选。',
        en: 'Only 5 hens, 2 sheep and 3 beetles fit. With 3 | 6 | 1 there are fewer hens than sheep, with 4 | 4 | 2 equally many.\n\nFirst write down all solutions, then choose with the last sentence.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'preis', x: 0, y: 0, z: 12, reset: true },
      text: {
        de: 'Derselbe Gedanke mit Geld: **12 Figuren** kosten zusammen **30 €**. Die großen kosten 5 €, die mittleren 2 €, die kleinen 1 €. Jede Sorte ist dabei. Finde beide Lösungen.',
        zh: '同样的想法用在钱上：**12 个雕像**一共 **30 欧元**。大的 5 欧元，中的 2 欧元，小的 1 欧元。每种都有。找出两个解。',
        en: 'The same idea with money: **12 figures** cost **30 €** together. The large ones cost 5 €, the medium ones 2 €, the small ones 1 €. Every kind is included. Find both solutions.'
      },
      goal: s => s.seen.includes('preis:3:6:3') && s.seen.includes('preis:4:2:6'),
      done: {
        de: 'Ziehe für jede Figur 1 € ab: 4 · große + mittlere = 18. Also sind es höchstens 4 große.\n\nMit 4 großen bleiben 2 mittlere und 6 kleine, mit 3 großen 6 mittlere und 3 kleine. Bei 2 großen wären es 10 mittlere, und für kleine wäre kein Platz mehr.',
        zh: '每个雕像减去 1 欧元：4 × 大 + 中 = 18。所以大的最多 4 个。\n\n大的 4 个时，中的 2 个、小的 6 个；大的 3 个时，中的 6 个、小的 3 个。大的 2 个时，中的有 10 个，就没有小的了。',
        en: 'Subtract 1 € for every figure: 4 · large + medium = 18. So there are at most 4 large ones.\n\nWith 4 large ones 2 medium and 6 small ones remain, with 3 large ones 6 medium and 3 small ones. With 2 large ones there would be 10 medium ones and no room for small ones.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'preis', x: 4, y: 2, z: 6 },
      text: {
        de: '**Der Plan für solche Aufgaben**\n\n1. Unbekannte benennen und Gleichungen aufschreiben.\n2. Eine Unbekannte durch Abziehen loswerden.\n3. Die Zahlen sind ganz und nicht negativ: Das setzt eine **Grenze**.\n4. Die wenigen Fälle der Reihe nach prüfen, die letzte Bedingung anwenden, Probe machen.',
        zh: '**这类题的步骤**\n\n1. 给未知数取名，写出方程。\n2. 用相减消去一个未知数。\n3. 这些数是整数而且不是负数：这就给出了**范围**。\n4. 依次检查剩下的几种情况，用上最后一个条件，再验算。',
        en: '**The plan for such problems**\n\n1. Name the unknowns and write down the equations.\n2. Get rid of one unknown by subtracting.\n3. The numbers are whole and not negative: this sets a **bound**.\n4. Check the few cases one by one, use the last condition, and test the result.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Hühner und Schafe haben zusammen 8 Köpfe und 22 Beine. Wie viele Schafe sind es?',
            zh: '鸡和羊一共有 8 个头、22 条腿。羊有几只？',
            en: 'Hens and sheep have 8 heads and 22 legs together. How many sheep are there?'
          },
          options: [{ de: '3', zh: '3', en: '3' }, { de: '5', zh: '5', en: '5' }, { de: '4', zh: '4', en: '4' }],
          answer: 0,
          explain: { de: '8 · 2 = 16, es fehlen 6 Beine, also 3 Schafe.', zh: '8 × 2 = 16，还差 6 条腿，所以 3 只羊。', en: '8 · 2 = 16, 6 legs are missing, so 3 sheep.' }
        },
        {
          q: {
            de: 'x und y sind ganze Zahlen ab 0 mit 3x + 7y = 20. Wie viele Lösungen gibt es?',
            zh: 'x、y 是大于等于 0 的整数，3x + 7y = 20。有几个解？',
            en: 'x and y are whole numbers from 0 on with 3x + 7y = 20. How many solutions are there?'
          },
          options: [{ de: 'keine', zh: '没有', en: 'none' }, { de: 'zwei', zh: '两个', en: 'two' }, { de: 'genau eine', zh: '恰好一个', en: 'exactly one' }],
          answer: 2,
          explain: {
            de: 'y kann nur 0, 1 oder 2 sein. Übrig bleiben 20, 13 oder 6. Nur 6 ist durch 3 teilbar: x = 2, y = 2.',
            zh: 'y 只能是 0、1、2。剩下 20、13、6。只有 6 能被 3 整除：x = 2，y = 2。',
            en: 'y can only be 0, 1 or 2. This leaves 20, 13 or 6. Only 6 is divisible by 3: x = 2, y = 2.'
          }
        },
        {
          q: {
            de: 'Die Tiere der Wiese haben 2, 4 oder 6 Beine. Kann es insgesamt 35 Beine geben?',
            zh: '草地上的动物有 2、4 或 6 条腿。总共可能有 35 条腿吗？',
            en: 'The animals on the meadow have 2, 4 or 6 legs. Can there be 35 legs in total?'
          },
          options: [
            { de: 'Ja, mit genügend vielen Tieren.', zh: '能，只要动物够多。', en: 'Yes, with enough animals.' },
            { de: 'Nein, die Summe ist immer gerade.', zh: '不能，总和总是偶数。', en: 'No, the sum is always even.' },
            { de: 'Ja, wenn es ungerade viele Tiere sind.', zh: '能，当动物的只数是奇数时。', en: 'Yes, if the number of animals is odd.' }
          ],
          answer: 1,
          explain: { de: 'Gerade Zahlen ergeben zusammen immer eine gerade Zahl.', zh: '偶数相加总是偶数。', en: 'Even numbers always add up to an even number.' }
        },
        {
          q: {
            de: '6 Fahrzeuge mit 2, 3 oder 4 Rädern haben zusammen 24 Räder. Was folgt?',
            zh: '6 辆车，每辆有 2、3 或 4 个轮子，一共 24 个轮子。可以推出什么？',
            en: '6 vehicles with 2, 3 or 4 wheels have 24 wheels together. What follows?'
          },
          options: [
            { de: 'Es sind von jeder Sorte zwei.', zh: '每种各两辆。', en: 'There are two of each kind.' },
            { de: 'Alle haben 4 Räder.', zh: '全部是 4 个轮子的。', en: 'All of them have 4 wheels.' },
            { de: 'Das ist unmöglich.', zh: '这不可能。', en: 'This is impossible.' }
          ],
          answer: 1,
          explain: {
            de: '6 · 4 = 24 ist die größte mögliche Zahl. Sie wird nur erreicht, wenn jedes Fahrzeug 4 Räder hat.',
            zh: '6 × 4 = 24 是最大可能的数，只有每辆车都有 4 个轮子时才达到。',
            en: '6 · 4 = 24 is the largest possible number. It is only reached if every vehicle has 4 wheels.'
          }
        }
      ]
    }
  ]
});
