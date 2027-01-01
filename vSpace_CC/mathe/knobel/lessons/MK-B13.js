/* MK-B13 · Die Treppe und die Fibonacci-Zahlen / 上楼梯与斐波那契数 / The staircase and the Fibonacci numbers */
Lab.lesson({
  id: 'MK-B13',
  requires: [{ src: 'sims/treppe3d.js', module: true }],
  sim: () => Sims.treppe3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'treppe', n: 3, i: 0, locked: ['n'] },
      text: {
        de: 'Du steigst eine Treppe hinauf. Mit jedem Schritt nimmst du **eine** Stufe (blau) oder **zwei** Stufen (rot).\n\nAuf wie viele Arten kommst du 3 Stufen hinauf? Die Reihenfolge zählt: 1 + 2 ist ein anderer Weg als 2 + 1. Drücke auf „nächste Möglichkeit“.',
        zh: '你在上楼梯。每一步走**一级**（蓝）或**两级**（红）。\n\n上 3 级有几种走法？顺序不同算不同的走法：1 + 2 和 2 + 1 不一样。点“下一种”看看。',
        en: 'You climb a staircase. With every step you take **one** stair (blue) or **two** stairs (red).\n\nIn how many ways can you get up 3 stairs? The order counts: 1 + 2 is a different way from 2 + 1. Press “next possibility”.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'treppe', n: 4, i: 0, reset: true, locked: ['n'] },
      text: { de: 'Finde **alle** Wege für 4 Stufen.', zh: '找出 4 级台阶的**所有**走法。', en: 'Find **all** ways for 4 stairs.' },
      goal: s => [0, 1, 2, 3, 4].every(i => s.seen.includes('w:4:' + i)),
      done: {
        de: 'Es sind 5: 1+1+1+1, 1+1+2, 1+2+1, 2+1+1 und 2+2.\n\nFür 1, 2, 3, 4 Stufen gibt es 1, 2, 3, 5 Wege. Wer jetzt „dann kommt 7“ rät, sollte vorsichtig sein.',
        zh: '共 5 种：1+1+1+1、1+1+2、1+2+1、2+1+1、2+2。\n\n1、2、3、4 级分别有 1、2、3、5 种走法。如果你猜“接下来是 7”，可要小心。',
        en: 'There are 5: 1+1+1+1, 1+1+2, 1+2+1, 2+1+1 and 2+2.\n\nFor 1, 2, 3, 4 stairs there are 1, 2, 3, 5 ways. Anyone who now guesses “then comes 7” should be careful.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'treppe', n: 5, i: 0, hide: true, locked: ['n', 'vor'] },
      text: { de: 'Wie viele Wege gibt es für **5 Stufen**?', zh: '**5 级台阶**有几种走法？', en: 'How many ways are there for **5 stairs**?' },
      options: [{ de: '7', zh: '7', en: '7' }, { de: '10', zh: '10', en: '10' }, { de: '8', zh: '8', en: '8' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'letzter', n: 5, reset: true },
      text: {
        de: 'Sortiere die Wege nach dem **ersten Schritt**. Sieh dir 3, 4 und 5 Stufen an.',
        zh: '按**第一步**给走法分类。看看 3、4、5 级的情况。',
        en: 'Sort the ways by the **first step**. Look at 3, 4 and 5 stairs.'
      },
      goal: s => ['l:3', 'l:4', 'l:5'].every(x => s.seen.includes(x)),
      done: {
        de: 'Beginnst du mit 1, bleiben 4 Stufen: dafür gibt es 5 Wege. Beginnst du mit 2, bleiben 3 Stufen: 3 Wege. Zusammen **5 + 3 = 8**.\n\nJeder Weg kommt in genau einer der beiden Gruppen vor. Deshalb darf man addieren.',
        zh: '如果第一步走 1 级，还剩 4 级：有 5 种走法。如果第一步走 2 级，还剩 3 级：3 种。合起来 **5 + 3 = 8**。\n\n每种走法恰好属于其中一组，所以可以相加。',
        en: 'If you begin with 1, 4 stairs are left: there are 5 ways for that. If you begin with 2, 3 stairs are left: 3 ways. Together **5 + 3 = 8**.\n\nEvery way occurs in exactly one of the two groups. That is why you may add.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'zahlen', m: 2, reset: true },
      text: {
        de: 'Die Regel lautet: **Jede Zahl ist die Summe der beiden vorigen.** Rechne damit die Zahl für 10 Stufen aus und prüfe sie mit dem Regler.',
        zh: '规则是：**每个数都是前两个数之和。** 用它算出 10 级的数目，再用滑块检验。',
        en: 'The rule is: **every number is the sum of the two before.** Use it to work out the number for 10 stairs and check it with the slider.'
      },
      goal: s => s.seen.includes('f:10'),
      done: {
        de: '1, 2, 3, 5, 8, 13, 21, 34, 55, **89**. Das sind die **Fibonacci-Zahlen**, benannt nach Leonardo von Pisa, der im Jahr 1202 eine Kaninchenaufgabe mit ihnen beschrieb.\n\nSo zu rechnen nennt man **rekursiv**: Ein großes Problem wird auf kleinere der gleichen Art zurückgeführt.',
        zh: '1、2、3、5、8、13、21、34、55、**89**。这就是**斐波那契数**，得名于比萨的列奥纳多，他在 1202 年的书中用它们描述了一道兔子问题。\n\n这种算法叫作**递推**：把大问题归结为同类的小问题。',
        en: '1, 2, 3, 5, 8, 13, 21, 34, 55, **89**. These are the **Fibonacci numbers**, named after Leonardo of Pisa, who described a rabbit problem with them in 1202.\n\nCalculating like this is called **recursive**: a large problem is traced back to smaller ones of the same kind.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'streifen', n: 4, i: 0, hide: true, locked: ['n', 'vor'] },
      text: {
        de: 'Ein Brett mit 2 Reihen und **4 Spalten** wird lückenlos mit Dominosteinen belegt. Wie viele Muster gibt es?',
        zh: '一块 2 行 **4 列**的板用多米诺骨牌铺满。有几种铺法？',
        en: 'A board with 2 rows and **4 columns** is covered with dominoes without gaps. How many patterns are there?'
      },
      options: [{ de: '5', zh: '5', en: '5' }, { de: '4', zh: '4', en: '4' }, { de: '16', zh: '16', en: '16' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'streifen', n: 4, i: 0, reset: true, locked: ['n'] },
      text: { de: 'Zeige **alle** Muster für 4 Spalten.', zh: '显示 4 列的**所有**铺法。', en: 'Show **all** patterns for 4 columns.' },
      goal: s => [0, 1, 2, 3, 4].every(i => s.seen.includes('s:4:' + i)),
      done: {
        de: 'Wieder 5! Ein **senkrechter** Stein füllt eine Spalte, ein **Paar waagerechter** Steine füllt zwei. Ein einzelner waagerechter Stein braucht immer einen zweiten genau darüber oder darunter.\n\nDas ist also dieselbe Aufgabe wie die Treppe, nur anders verkleidet.',
        zh: '又是 5！一块**竖放**的骨牌占一列，**一对横放**的占两列。单独一块横放的，正上方或正下方必须再配一块。\n\n所以这和上楼梯是同一道题，只是换了外衣。',
        en: '5 again! An **upright** domino fills one column, a **pair of horizontal** ones fills two. A single horizontal domino always needs a second one exactly above or below it.\n\nSo this is the same problem as the staircase, just in a different costume.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'zahlen', m: 12 },
      text: {
        de: '**So gehst du bei Zählaufgaben vor:**\n\n1. Zähle kleine Fälle **vollständig** aus.\n2. Frage: Wie kann es **anfangen**? Teile danach in Gruppen ein, die sich nicht überschneiden.\n3. Was nach dem ersten Schritt übrig bleibt, ist die gleiche Aufgabe, nur kleiner.\n\nEin Muster aus kleinen Fällen ist nur eine Vermutung. Erst Schritt 2 und 3 liefern den Beweis.',
        zh: '**计数题可以这样做：**\n\n1. 把小的情况**完整地**数出来。\n2. 问：**开头**有哪几种可能？据此分成互不重叠的组。\n3. 第一步之后剩下的，是同样的问题，只是更小。\n\n从小情况看出的规律只是猜想，第 2、3 步才给出证明。',
        en: '**How to proceed in counting problems:**\n\n1. Count small cases **completely**.\n2. Ask: how can it **begin**? Divide into groups that do not overlap.\n3. What is left after the first step is the same problem, only smaller.\n\nA pattern from small cases is only a conjecture. Only steps 2 and 3 provide the proof.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Für 11 Stufen gibt es 144 Wege, für 12 Stufen 233. Wie viele gibt es für 13?',
            zh: '11 级有 144 种走法，12 级有 233 种。13 级有几种？',
            en: 'There are 144 ways for 11 stairs and 233 for 12. How many are there for 13?'
          },
          options: [{ de: '377', zh: '377', en: '377' }, { de: '322', zh: '322', en: '322' }, { de: '466', zh: '466', en: '466' }],
          answer: 0,
          explain: { de: '144 + 233 = 377.', zh: '144 + 233 = 377。', en: '144 + 233 = 377.' }
        },
        {
          q: {
            de: 'Jetzt sind Schritte von 1, 2 **oder 3** Stufen erlaubt. Wie viele Wege gibt es für 4 Stufen? (Für 1, 2, 3 Stufen sind es 1, 2, 4.)',
            zh: '现在允许每步走 1、2 **或 3** 级。4 级有几种走法？（1、2、3 级分别是 1、2、4 种。）',
            en: 'Now steps of 1, 2 **or 3** stairs are allowed. How many ways are there for 4 stairs? (For 1, 2, 3 stairs there are 1, 2, 4.)'
          },
          options: [{ de: '5', zh: '5', en: '5' }, { de: '8', zh: '8', en: '8' }, { de: '7', zh: '7', en: '7' }],
          answer: 2,
          explain: { de: 'Erster Schritt 1, 2 oder 3: 4 + 2 + 1 = 7.', zh: '第一步走 1、2 或 3 级：4 + 2 + 1 = 7。', en: 'First step 1, 2 or 3: 4 + 2 + 1 = 7.' }
        },
        {
          q: {
            de: 'Bei einer Zählung ergeben kleine Fälle 1, 2, 4, 8. Was darf man daraus schließen?',
            zh: '计数时小的情况得出 1、2、4、8。由此可以断定什么？',
            en: 'In a counting problem small cases give 1, 2, 4, 8. What may you conclude?'
          },
          options: [
            { de: 'Der nächste Fall ergibt sicher 16.', zh: '下一个一定是 16。', en: 'The next case certainly gives 16.' },
            { de: '16 ist eine Vermutung, die noch begründet werden muss.', zh: '16 是一个猜想，还需要论证。', en: '16 is a conjecture that still has to be justified.' },
            { de: 'Man kann gar nichts vermuten.', zh: '什么也不能猜。', en: 'You cannot conjecture anything.' }
          ],
          answer: 1,
          explain: {
            de: 'Mit Schritten von 1 bis 4 Stufen gibt es für 1, 2, 3, 4 Stufen genau 1, 2, 4, 8 Wege, für 5 Stufen aber 15.',
            zh: '如果每步可走 1 到 4 级，1、2、3、4 级正好是 1、2、4、8 种，而 5 级却是 15 种。',
            en: 'With steps of 1 to 4 stairs there are exactly 1, 2, 4, 8 ways for 1, 2, 3, 4 stairs, but 15 for 5 stairs.'
          }
        },
        {
          q: {
            de: 'Warum darf man die beiden Gruppen „zuerst 1“ und „zuerst 2“ einfach addieren?',
            zh: '为什么“先走 1”和“先走 2”两组可以直接相加？',
            en: 'Why may you simply add the two groups “first 1” and “first 2”?'
          },
          options: [
            { de: 'weil beide gleich groß sind', zh: '因为两组一样大', en: 'because both are equally large' },
            { de: 'weil jeder Weg in genau einer Gruppe liegt', zh: '因为每种走法恰好在一组里', en: 'because every way lies in exactly one group' },
            { de: 'weil 1 + 2 = 3 ist', zh: '因为 1 + 2 = 3', en: 'because 1 + 2 = 3' }
          ],
          answer: 1,
          explain: { de: 'Nichts wird doppelt gezählt und nichts vergessen.', zh: '既不重复，也不遗漏。', en: 'Nothing is counted twice and nothing is forgotten.' }
        }
      ]
    }
  ]
});
