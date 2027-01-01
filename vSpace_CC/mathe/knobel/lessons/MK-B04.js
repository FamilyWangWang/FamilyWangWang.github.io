/* MK-B04 · Was sich nie ändert: die Chamäleon-Inseln / 永远不变的量：变色龙岛 / What never changes: the chameleon islands */
Lab.lesson({
  id: 'MK-B04',
  requires: [{ src: 'sims/chamaeleon3d.js', module: true }],
  sim: () => Sims.chamaeleon3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'insel', i: 'A', c: '', locked: ['i', 'k01', 'k02', 'k12', 'neu'] },
      text: {
        de: 'Auf einer Insel leben 14 Chamäleons: 3 rote, 4 grüne und 7 blaue. Treffen sich zwei **verschiedenfarbige**, erschrecken beide und nehmen die **dritte** Farbe an. Rot und Blau werden also beide grün.\n\nTreffen sich zwei gleichfarbige, passiert nichts. Können irgendwann **alle** dieselbe Farbe haben?',
        zh: '岛上住着 14 只变色龙：3 只红、4 只绿、7 只蓝。两只**不同色**的相遇时，都会吓一跳，一起变成**第三种**颜色。比如红和蓝都变成绿。\n\n同色的相遇，什么也不发生。有没有可能在某一时刻**全部**同色？',
        en: 'On an island live 14 chameleons: 3 red, 4 green and 7 blue. If two of **different colours** meet, both get a fright and take on the **third** colour. So red and blue both turn green.\n\nIf two of the same colour meet, nothing happens. Can **all** have the same colour at some point?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'insel', i: 'A', c: '', reset: true, locked: ['i'] },
      text: {
        de: 'Schaffe es auf Insel A, dass **alle 14** dieselbe Farbe haben. Tipp: Mache zuerst zwei Farben gleich häufig.',
        zh: '在 A 岛上让 **14 只全部**同色。提示：先让其中两种颜色的数目相等。',
        en: 'On island A, make **all 14** have the same colour. Hint: first make two colours equally frequent.'
      },
      goal: s => s.seen.includes('gleich:A'),
      done: {
        de: 'Sind zwei Farben gleich häufig, lässt du sie immer wieder aufeinandertreffen, bis beide verschwunden sind.\n\nAuf Insel B leben nur 12 Chamäleons: 3 rote, 4 grüne, 5 blaue. Geht es dort auch?',
        zh: '只要两种颜色一样多，就让它们不断相遇，直到都消失。\n\nB 岛上只有 12 只：3 红、4 绿、5 蓝。那里也行吗？',
        en: 'Once two colours are equally frequent, you let them meet again and again until both have vanished.\n\nOn island B there are only 12 chameleons: 3 red, 4 green, 5 blue. Does it work there too?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'insel', i: 'B', c: '', hide: true, locked: ['i', 'k01', 'k02', 'k12', 'neu'] },
      text: {
        de: 'Insel B: **3, 4 und 5**. Können dort alle dieselbe Farbe bekommen?',
        zh: 'B 岛：**3、4、5**。那里能全部变成同色吗？',
        en: 'Island B: **3, 4 and 5**. Can all get the same colour there?'
      },
      options: [
        { de: 'ja, sogar schneller, weil es weniger sind', zh: '能，而且更快，因为数量少', en: 'yes, even faster because there are fewer' },
        { de: 'nein, egal in welcher Reihenfolge', zh: '不能，不管什么顺序', en: 'no, whatever the order' },
        { de: 'nur, wenn alle blau werden', zh: '只有全变蓝才行', en: 'only if all turn blue' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'insel', i: 'B', c: '', reset: true, locked: ['i'] },
      text: {
        de: 'Lass mindestens **sechs** Treffen stattfinden. Achte rechts auf die **Reste** beim Teilen durch 3.',
        zh: '让它们至少相遇**六次**。注意右边除以 3 的**余数**。',
        en: 'Let at least **six** meetings happen. Watch the **remainders** on division by 3 on the right.'
      },
      goal: s => s.seen.includes('versuch'),
      done: {
        de: 'Die drei Reste sind immer **0, 1 und 2**, nur in wechselnder Reihenfolge. Am Ziel stünden dort 12, 0 und 0, also die Reste 0, 0, 0. Das ist unerreichbar.\n\nEtwas, das sich bei **keinem** Zug ändert, heißt **Invariante**.',
        zh: '三个余数总是 **0、1、2**，只是顺序会变。若达到目标，数目是 12、0、0，余数就是 0、0、0。这不可能达到。\n\n不管走哪一步都**不改变**的东西，叫作**不变量**。',
        en: 'The three remainders are always **0, 1 and 2**, only in changing order. At the goal there would be 12, 0 and 0, so the remainders 0, 0, 0. That cannot be reached.\n\nSomething that does not change in **any** move is called an **invariant**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'insel', i: 'B', c: '', locked: ['i'] },
      text: {
        de: '**Warum bleiben die Reste verschieden?** Bei einem Treffen ändern sich die Anzahlen um −1, −1 und +2. Beim Teilen durch 3 ist +2 aber dasselbe wie −1: Beide rücken den Rest um eins zurück.\n\nAlle drei Reste gehen also **gemeinsam** einen Schritt zurück. Waren sie verschieden, bleiben sie verschieden. Auf Insel A waren zwei Reste gleich (4 und 7 haben beide Rest 1). Darum ging es dort.',
        zh: '**为什么余数总是互不相同？** 每次相遇，数目变化是 −1、−1 和 +2。对于除以 3 的余数，+2 与 −1 效果相同：都使余数后退一位。\n\n于是三个余数**一起**后退一步。原来互不相同，之后仍互不相同。A 岛上有两个余数相同（4 和 7 都余 1），所以那里可以。',
        en: '**Why do the remainders stay different?** In a meeting the numbers change by −1, −1 and +2. On division by 3, however, +2 is the same as −1: both move the remainder back by one.\n\nSo all three remainders go back one step **together**. If they were different, they stay different. On island A two remainders were equal (4 and 7 both leave 1). That is why it worked there.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tafel', t: '1,2,3,4,5,6', hide: true, locked: ['neuT'] },
      text: {
        de: 'Ein neues Spiel: An der Tafel stehen 1 bis 6. Du wischst zwei Zahlen weg und schreibst ihre **Differenz** hin (größere minus kleinere). Das wiederholst du, bis eine Zahl übrig ist. Kann das die **0** sein?',
        zh: '新游戏：黑板上写着 1 到 6。擦掉两个数，写上它们的**差**（大减小）。一直重复，直到只剩一个数。这个数可能是 **0** 吗？',
        en: 'A new game: 1 to 6 are on the board. You wipe out two numbers and write down their **difference** (larger minus smaller). You repeat this until one number is left. Can it be **0**?'
      },
      options: [
        { de: 'ja, wenn man es geschickt macht', zh: '能，只要做得巧', en: 'yes, if you do it cleverly' },
        { de: 'ja, immer', zh: '能，总是 0', en: 'yes, always' },
        { de: 'nein', zh: '不能', en: 'no' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'tafel', t: '1,2,3,4,5,6', reset: true },
      text: {
        de: 'Spiele **zweimal** bis zum Ende und versuche, **verschiedene** Endzahlen zu bekommen.',
        zh: '玩**两遍**到底，争取得到**不同**的最后结果。',
        en: 'Play to the end **twice** and try to get **different** final numbers.'
      },
      goal: s => s.seen.filter(x => x.startsWith('ende:')).length >= 2,
      done: {
        de: '1, 3 oder 5, aber nie eine gerade Zahl. Statt a und b steht nun a − b da. Die Summe sinkt dabei um **2b**, also um etwas Gerades. Ihre Parität ist die Invariante.\n\nAm Anfang ist die Summe 21, ungerade. Also ist auch die letzte Zahl ungerade.',
        zh: '可能是 1、3 或 5，但绝不会是偶数。a 和 b 换成了 a − b，总和减少了 **2b**，是偶数。总和的奇偶性就是不变量。\n\n开始时总和是 21，奇数。所以最后一个数也是奇数。',
        en: '1, 3 or 5, but never an even number. Instead of a and b there is now a − b. The sum falls by **2b**, so by something even. Its parity is the invariant.\n\nAt the start the sum is 21, odd. So the last number is odd too.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'tafel', t: '1,2,3,4,5,6' },
      text: {
        de: '**Invarianten suchen: eine kleine Liste**\n\n1. die **Summe**\n2. **gerade oder ungerade**\n3. der **Rest** bei 3, 4 oder 9\n4. die Anzahl je **Farbe**\n5. eine Differenz\n\nRechne aus, was **ein** Zug mit jeder Größe macht. Bleibt etwas gleich, vergleiche Start und Ziel. Passt es nicht zusammen, ist das Ziel unmöglich, und du bist fertig. Passt es, suche einen Weg.',
        zh: '**寻找不变量：一份小清单**\n\n1. **总和**\n2. **奇偶性**\n3. 除以 3、4 或 9 的**余数**\n4. 每种**颜色**的数目\n5. 某个差\n\n算一算**一步**会让每个量怎样变化。如果有什么不变，就比较起点和目标。对不上，说明目标不可能，题就做完了。对得上，就去找一条路。',
        en: '**Looking for invariants: a short list**\n\n1. the **sum**\n2. **even or odd**\n3. the **remainder** for 3, 4 or 9\n4. the number of each **colour**\n5. a difference\n\nWork out what **one** move does to each quantity. If something stays the same, compare start and goal. If they do not fit, the goal is impossible and you are done. If they fit, look for a way.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Insel hat 2 rote, 5 grüne und 6 blaue Chamäleons. Können alle gleich werden?',
            zh: '一个岛上有 2 红、5 绿、6 蓝。能全部变成同色吗？',
            en: 'An island has 2 red, 5 green and 6 blue chameleons. Can all become the same?'
          },
          options: [
            { de: 'ja, denn 2 und 5 haben denselben Rest', zh: '能，因为 2 和 5 余数相同', en: 'yes, because 2 and 5 leave the same remainder' },
            { de: 'nein, denn 13 ist ungerade', zh: '不能，因为 13 是奇数', en: 'no, because 13 is odd' },
            { de: 'nein, denn es sind zu viele blaue', zh: '不能，因为蓝的太多', en: 'no, because there are too many blue ones' }
          ],
          answer: 0,
          explain: {
            de: '2 und 5 haben beide Rest 2. Man macht sie gleich häufig, dann verschwinden sie.',
            zh: '2 和 5 都余 2。先让它们一样多，再一起消失。',
            en: '2 and 5 both leave 2. You make them equally frequent, then they vanish.'
          }
        },
        {
          q: { de: 'Was ist eine Invariante?', zh: '什么是不变量？', en: 'What is an invariant?' },
          options: [
            { de: 'der kürzeste Lösungsweg', zh: '最短的解法', en: 'the shortest solution' },
            { de: 'eine Zahl, die immer kleiner wird', zh: '一个不断变小的数', en: 'a number that keeps getting smaller' },
            { de: 'etwas, das bei jedem erlaubten Zug gleich bleibt', zh: '每一步允许的操作都不改变的东西', en: 'something that stays the same in every allowed move' }
          ],
          answer: 2,
          explain: {
            de: 'Sie verbindet Start und Ziel, ohne dass man die Züge kennen muss.',
            zh: '它把起点和目标联系起来，不需要知道具体走法。',
            en: 'It links start and goal without having to know the moves.'
          }
        },
        {
          q: {
            de: 'An der Tafel stehen 1, 2, 3, 4. Du ersetzt immer zwei Zahlen durch ihre Differenz. Welche Endzahl ist **unmöglich**?',
            zh: '黑板上有 1、2、3、4。每次用两个数的差代替它们。哪个最后结果**不可能**？',
            en: 'On the board there are 1, 2, 3, 4. You always replace two numbers by their difference. Which final number is **impossible**?'
          },
          options: [{ de: '0', zh: '0', en: '0' }, { de: '1', zh: '1', en: '1' }, { de: '2', zh: '2', en: '2' }],
          answer: 1,
          explain: { de: 'Die Summe 10 ist gerade, also auch die letzte Zahl.', zh: '总和 10 是偶数，所以最后的数也是偶数。', en: 'The sum 10 is even, so the last number is even too.' }
        },
        {
          q: {
            de: 'Start und Ziel haben denselben Wert der Invariante. Was folgt daraus?',
            zh: '起点和目标的不变量相同。由此能得出什么？',
            en: 'Start and goal have the same value of the invariant. What follows?'
          },
          options: [
            { de: 'Das Ziel ist sicher erreichbar.', zh: '目标一定能达到。', en: 'The goal can certainly be reached.' },
            { de: 'Das Ziel ist unmöglich.', zh: '目标不可能达到。', en: 'The goal is impossible.' },
            {
              de: 'Es ist nicht ausgeschlossen. Ob es geht, muss man noch zeigen.',
              zh: '还不能排除。能不能做到，仍需说明。',
              en: 'It is not ruled out. Whether it works still has to be shown.'
            }
          ],
          answer: 2,
          explain: { de: 'Eine Invariante kann nur Unmöglichkeit beweisen.', zh: '不变量只能证明“不可能”。', en: 'An invariant can only prove impossibility.' }
        }
      ]
    }
  ]
});
