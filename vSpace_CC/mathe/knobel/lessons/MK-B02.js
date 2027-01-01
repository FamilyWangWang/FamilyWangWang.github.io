/* MK-B02 · Gerade oder ungerade: das Becherspiel / 奇数还是偶数：翻杯子 / Even or odd: the cup game */
Lab.lesson({
  id: 'MK-B02',
  requires: [{ src: 'sims/becher3d.js', module: true }],
  sim: () => Sims.becher3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'summe', a: 4, b: 6, locked: ['a', 'b'] },
      text: {
        de: '**Gerade** Zahlen kann man in zwei gleich langen Reihen legen. Bei **ungeraden** steht am Ende ein Würfel allein.\n\nDas klingt nach Grundschule. Trotzdem löst diese eine Eigenschaft Rätsel, bei denen sonst stundenlanges Probieren nötig wäre. Man nennt sie **Parität**.',
        zh: '**偶数**可以摆成一样长的两行。**奇数**的末尾总会单出一个方块。\n\n听起来像小学内容。可是，光凭这一个性质就能解开一些谜题，不然得试上几个小时。它叫作**奇偶性**。',
        en: '**Even** numbers can be laid in two rows of equal length. With **odd** ones a single cube stands alone at the end.\n\nThat sounds like primary school. Yet this one property solves puzzles that would otherwise need hours of trying. It is called **parity**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'summe', a: 5, b: 7, hide: true, locked: ['a', 'b'] },
      text: {
        de: 'Zwei **ungerade** Zahlen werden addiert, zum Beispiel 5 und 7. Was kommt immer heraus?',
        zh: '两个**奇数**相加，例如 5 和 7。结果总是什么？',
        en: 'Two **odd** numbers are added, for example 5 and 7. What always comes out?'
      },
      options: [
        { de: 'eine gerade Zahl', zh: '偶数', en: 'an even number' },
        { de: 'eine ungerade Zahl', zh: '奇数', en: 'an odd number' },
        { de: 'mal so, mal so', zh: '不一定', en: 'sometimes one, sometimes the other' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'summe', a: 4, b: 6, reset: true },
      text: {
        de: 'Stelle die Fälle **gerade + ungerade** und **ungerade + ungerade** ein.',
        zh: '调出**偶数 + 奇数**和**奇数 + 奇数**两种情况。',
        en: 'Set the cases **even + odd** and **odd + odd**.'
      },
      goal: s => s.seen.includes('p:gu') && s.seen.includes('p:uu'),
      done: {
        de: 'Die zwei einzelnen Würfel bilden ein neues Paar: **ungerade + ungerade = gerade**. Bei gerade + ungerade bleibt einer übrig.\n\nDaraus folgt: Addierst du zu einer Zahl etwas Gerades, **ändert sich die Parität nicht**.',
        zh: '两个单出来的方块凑成一对：**奇数 + 奇数 = 偶数**。偶数加奇数，仍会单出一个。\n\n由此可知：给一个数加上偶数，它的**奇偶性不变**。',
        en: 'The two single cubes form a new pair: **odd + odd = even**. With even + odd one is left over.\n\nIt follows: if you add something even to a number, its **parity does not change**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'becher', n: 6, z: '', reset: true, locked: ['n'] },
      text: {
        de: 'Sechs Becher stehen auf dem Kopf. In jedem Zug drehst du **genau zwei** um, also tippst du zwei Becher an. Stelle **alle** aufrecht hin.',
        zh: '六个杯子都倒扣着。每一步必须**正好翻转两个**，也就是点两个杯子。让它们**全部**正放。',
        en: 'Six cups stand upside down. In every move you turn over **exactly two**, so you tap two cups. Make **all** of them stand upright.'
      },
      goal: s => s.seen.includes('fertig:6'),
      done: { de: 'Drei Züge genügen. Jetzt dasselbe mit sieben Bechern …', zh: '三步就够了。现在换成七个杯子……', en: 'Three moves are enough. Now the same with seven cups …' }
    },
    {
      type: 'predict',
      sim: { teil: 'becher', n: 7, z: '', hide: true, locked: ['n', 'neu'] },
      text: {
        de: '**Sieben** Becher auf dem Kopf, wieder immer genau zwei drehen. Wie viele Züge braucht man mindestens, bis alle aufrecht stehen?',
        zh: '**七个**倒扣的杯子，还是每步正好翻两个。至少几步才能全部正放？',
        en: '**Seven** cups upside down, again always turning exactly two. How many moves are needed at least until all stand upright?'
      },
      options: [{ de: '4', zh: '4', en: '4' }, { de: '7', zh: '7', en: '7' }, { de: 'Es geht nie.', zh: '永远做不到。', en: 'It never works.' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'becher', n: 7, z: '', reset: true, locked: ['n'] },
      text: {
        de: 'Probiere mindestens **vier Züge**. Achte auf die Zahl der aufrechten Becher.',
        zh: '至少试**四步**。注意正放的杯子有几个。',
        en: 'Try at least **four moves**. Watch the number of upright cups.'
      },
      goal: s => s.seen.includes('versuch'),
      done: {
        de: '0, 2, 4, 6: Die Zahl der aufrechten Becher ist **immer gerade**. Denn jeder Zug ändert sie um +2, um 0 oder um −2. Sieben ist ungerade, also unerreichbar.\n\nBeachte, was hier passiert ist: Wir haben nicht alle Zugfolgen probiert und wissen trotzdem sicher, dass **keine** zum Ziel führt.',
        zh: '0、2、4、6：正放的杯子数**总是偶数**。因为每一步只会使它 +2、不变或 −2。7 是奇数，所以永远达不到。\n\n注意这里发生了什么：我们没有试遍所有走法，却能肯定**没有一种**能成功。',
        en: '0, 2, 4, 6: the number of upright cups is **always even**. For every move changes it by +2, by 0 or by −2. Seven is odd, so it cannot be reached.\n\nNotice what has happened: we have not tried all sequences of moves and still know for certain that **none** leads to the goal.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zeichen', nn: 6, vz: '', hide: true, locked: ['nn', 'neuV'] },
      text: {
        de: 'Vor jede Zahl von 1 bis **6** darfst du + oder − schreiben. Kann das Ergebnis 0 sein?',
        zh: '在 1 到 **6** 的每个数前写 + 或 −。结果可能是 0 吗？',
        en: 'You may write + or − in front of each number from 1 to **6**. Can the result be 0?'
      },
      options: [
        { de: 'ja, mit etwas Geduld', zh: '能，耐心试就行', en: 'yes, with some patience' },
        { de: 'nein, nie', zh: '不能，永远不能', en: 'no, never' },
        { de: 'nur mit drei Minuszeichen', zh: '只有用三个负号时才行', en: 'only with three minus signs' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zeichen', nn: 7, vz: '', reset: true },
      text: {
        de: 'Schaffe mit **1 bis 7** genau 0. Komme dann mit **1 bis 6** so nah an 0 wie möglich.',
        zh: '用 **1 到 7** 凑出 0。再用 **1 到 6** 尽量接近 0。',
        en: 'Reach exactly 0 with **1 to 7**. Then get as close to 0 as possible with **1 to 6**.'
      },
      goal: s => s.seen.includes('null:7') && s.seen.includes('eins:6'),
      done: {
        de: 'Wechselt ein Vorzeichen, ändert sich das Ergebnis um das **Doppelte** der Zahl, also um etwas Gerades. Die Parität bleibt.\n\n1 + 2 + … + 6 = 21 ist ungerade, also ist jedes Ergebnis ungerade. 1 + 2 + … + 7 = 28 ist gerade. Dass die Parität passt, ist aber noch kein Beweis, dass es geht. Dafür braucht man ein **Beispiel**.',
        zh: '改变一个符号，结果就变化这个数的**两倍**，也就是一个偶数，所以奇偶性不变。\n\n1 + 2 + … + 6 = 21 是奇数，所以每个结果都是奇数。1 + 2 + … + 7 = 28 是偶数。但奇偶性相符还不能证明一定做得到，还需要举出一个**例子**。',
        en: 'If one sign changes, the result changes by **twice** the number, so by something even. The parity stays.\n\n1 + 2 + … + 6 = 21 is odd, so every result is odd. 1 + 2 + … + 7 = 28 is even. But fitting parity is not yet a proof that it works. For that you need an **example**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Acht ungerade Zahlen werden addiert. Das Ergebnis ist …', zh: '八个奇数相加，结果是……', en: 'Eight odd numbers are added. The result is …' },
          options: [
            { de: 'immer ungerade', zh: '总是奇数', en: 'always odd' },
            { de: 'immer gerade', zh: '总是偶数', en: 'always even' },
            { de: 'nicht vorhersagbar', zh: '无法预测', en: 'not predictable' }
          ],
          answer: 1,
          explain: {
            de: 'Je zwei ungerade ergeben zusammen etwas Gerades, das sind vier gerade Zahlen.',
            zh: '每两个奇数合成一个偶数，共四个偶数。',
            en: 'Every two odd ones make something even, which gives four even numbers.'
          }
        },
        {
          q: {
            de: 'Neun Lampen sind aus. In jedem Zug schaltest du genau zwei Lampen um. Können irgendwann alle neun brennen?',
            zh: '九盏灯都关着。每步正好切换两盏。能不能在某一时刻九盏全亮？',
            en: 'Nine lamps are off. In every move you switch exactly two lamps. Can all nine be on at some point?'
          },
          options: [
            { de: 'nein', zh: '不能', en: 'no' },
            { de: 'ja, nach 9 Zügen', zh: '能，9 步之后', en: 'yes, after 9 moves' },
            { de: 'ja, nach 5 Zügen', zh: '能，5 步之后', en: 'yes, after 5 moves' }
          ],
          answer: 0,
          explain: { de: 'Die Zahl der brennenden Lampen bleibt gerade.', zh: '亮着的灯数始终是偶数。', en: 'The number of lamps that are on stays even.' }
        },
        {
          q: {
            de: 'Sieben Becher auf dem Kopf, aber jetzt drehst du in jedem Zug genau **drei** um. Was stimmt?',
            zh: '七个倒扣的杯子，但现在每步正好翻**三个**。哪句对？',
            en: 'Seven cups upside down, but now you turn exactly **three** in every move. What is true?'
          },
          options: [
            { de: 'Die Zahl der aufrechten Becher ist immer gerade.', zh: '正放的杯子数总是偶数。', en: 'The number of upright cups is always even.' },
            { de: 'Alle aufrecht ist nach genau 2 Zügen möglich.', zh: '正好 2 步就能全部正放。', en: 'All upright is possible after exactly 2 moves.' },
            {
              de: 'Die Parität wechselt mit jedem Zug, es ist also nicht ausgeschlossen.',
              zh: '每一步奇偶性都改变，所以不能排除。',
              en: 'The parity changes with every move, so it is not ruled out.'
            }
          ],
          answer: 2,
          explain: {
            de: 'Drei Becher ändern die Zahl um eine ungerade Zahl. Mit 3 Zügen klappt es wirklich, zum Beispiel 3, dann 4, dann 7 aufrechte.',
            zh: '翻三个杯子，数目变化奇数。确实 3 步可以做到，例如正放数依次为 3、4、7。',
            en: 'Three cups change the number by an odd amount. It really works in 3 moves, for example 3, then 4, then 7 upright.'
          }
        },
        {
          q: {
            de: 'Die Zahlen 1 bis 9 bekommen + oder −. Welches Ergebnis ist **unmöglich**?',
            zh: '1 到 9 各加上 + 或 −。哪个结果**不可能**？',
            en: 'The numbers 1 to 9 get + or −. Which result is **impossible**?'
          },
          options: [{ de: '1', zh: '1', en: '1' }, { de: '45', zh: '45', en: '45' }, { de: '10', zh: '10', en: '10' }],
          answer: 2,
          explain: {
            de: '1 + 2 + … + 9 = 45 ist ungerade, also sind alle Ergebnisse ungerade.',
            zh: '1 + 2 + … + 9 = 45 是奇数，所以所有结果都是奇数。',
            en: '1 + 2 + … + 9 = 45 is odd, so all results are odd.'
          }
        }
      ]
    }
  ]
});
