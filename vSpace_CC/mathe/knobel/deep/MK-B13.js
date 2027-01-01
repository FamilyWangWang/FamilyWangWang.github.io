/* MK-B13 · Wissen: Zählen, indem man kleiner wird */
Lab.deep({
  id: 'MK-B13',
  lead: {
    de: 'Statt alle Wege aufzuschreiben, teilt man sie nach dem ersten Schritt ein und greift auf schon gezählte kleinere Fälle zurück. So zählt man 233 Wege, ohne sie je gesehen zu haben.',
    zh: '不必写出所有走法，而是按第一步分类，利用已经数过的小情况。这样不用看到就能数出 233 种走法。',
    en: 'Instead of writing down all ways you sort them by the first step and use smaller cases that have already been counted. This way you count 233 ways without ever having seen them.'
  },
  seen: {
    de: '<table><tr><th>Stufen</th><th>zuerst 1</th><th>zuerst 2</th><th>zusammen</th></tr><tr><td>3</td><td>2</td><td>1</td><td>3</td></tr><tr><td>4</td><td>3</td><td>2</td><td>5</td></tr><tr><td>5</td><td>5</td><td>3</td><td>8</td></tr><tr><td>10</td><td>55</td><td>34</td><td>89</td></tr></table>',
    zh: '<table><tr><th>台阶</th><th>先走 1</th><th>先走 2</th><th>合计</th></tr><tr><td>3</td><td>2</td><td>1</td><td>3</td></tr><tr><td>4</td><td>3</td><td>2</td><td>5</td></tr><tr><td>5</td><td>5</td><td>3</td><td>8</td></tr><tr><td>10</td><td>55</td><td>34</td><td>89</td></tr></table>',
    en: '<table><tr><th>stairs</th><th>first 1</th><th>first 2</th><th>together</th></tr><tr><td>3</td><td>2</td><td>1</td><td>3</td></tr><tr><td>4</td><td>3</td><td>2</td><td>5</td></tr><tr><td>5</td><td>5</td><td>3</td><td>8</td></tr><tr><td>10</td><td>55</td><td>34</td><td>89</td></tr></table>'
  },
  why: {
    de: '**Warum teilt man nach dem ersten Schritt ein?** Jeder Weg beginnt entweder mit 1 oder mit 2. Etwas Drittes gibt es nicht, und beides zugleich geht auch nicht. Solche Gruppen heißen **vollständig und überschneidungsfrei**. Nur dann ist die Gesamtzahl einfach die Summe.\n\n**Warum ist die Gruppe „zuerst 1“ genau so groß wie der kleinere Fall?** Streiche bei jedem Weg dieser Gruppe den ersten Schritt weg. Übrig bleibt ein Weg für eine Stufe weniger. Umgekehrt kann man vor jeden solchen Weg wieder eine 1 setzen. Die Wege lassen sich also eins zu eins zuordnen. Mathematiker nennen das eine **Bijektion**. Man zählt etwas, indem man es mit etwas Bekanntem paart.\n\n**Könnte man auch nach dem letzten Schritt sortieren?** Ja. Die Regel wäre dieselbe. Wichtig ist nur, dass man sich für eine Art entscheidet.\n\n**Warum braucht man zwei Startwerte?** Jede Zahl stützt sich auf die beiden vorigen. Für 1 Stufe gibt es 1 Weg, für 2 Stufen 2 Wege. Erst mit diesen beiden ist die ganze Folge festgelegt. Mit anderen Startwerten, zum Beispiel 1 und 3, entsteht eine andere Folge: 1, 3, 4, 7, 11 …\n\n**Warum sind Brett und Treppe dieselbe Aufgabe?** Lies das Brett von links nach rechts. Ein senkrechter Stein entspricht einem Schritt von 1, ein waagerechtes Paar einem Schritt von 2. Zwei waagerechte Steine können nicht gegeneinander versetzt liegen: Beginnt oben einer in der ersten Spalte, muss unten auch einer dort beginnen, sonst bliebe ein einzelnes Feld.\n\n**Wie schnell wächst die Folge?** Teilt man eine Zahl durch die vorige, nähert man sich rasch 1,618. Bei 89 : 55 sind es schon 1,618. Diese Zahl heißt **goldener Schnitt**.\n\n**Musterlösung.** „Sei f(n) die Zahl der Wege für n Stufen, n mindestens 3. Beginnt ein Weg mit 1, gibt es für den Rest f(n − 1) Möglichkeiten, beginnt er mit 2, sind es f(n − 2). Jeder Weg gehört zu genau einem Fall. Also gilt f(n) = f(n − 1) + f(n − 2). Mit f(1) = 1 und f(2) = 2 folgt 3, 5, 8, 13, …“',
    zh: '**为什么按第一步分类？** 每种走法不是以 1 开头，就是以 2 开头，没有第三种，也不可能两者都是。这样的分组叫作**不遗漏、不重叠**。只有这样，总数才是简单的和。\n\n**为什么“先走 1”这组正好等于小一级的情况？** 把这组每种走法的第一步去掉，剩下的就是少一级台阶的走法。反过来，在每个这样的走法前再加上一个 1 就行。两边一一对应，数学家称之为**双射**。把要数的东西与已知的东西配对，就数出来了。\n\n**也可以按最后一步分类吗？** 可以，规则相同。重要的只是选定一种。\n\n**为什么需要两个起始值？** 每个数都依靠前两个数。1 级有 1 种，2 级有 2 种。有了这两个，整个数列才确定。换成别的起始值，例如 1 和 3，就得到另一个数列：1、3、4、7、11……\n\n**为什么铺板和上楼梯是同一道题？** 从左往右看这块板。一块竖放的相当于走 1 级，一对横放的相当于走 2 级。两块横放的不可能错开：如果上面一块从第一列开始，下面也必须从那里开始，否则会剩下单独一格。\n\n**数列增长多快？** 用一个数除以前一个数，很快就接近 1.618。89 ÷ 55 已经是 1.618。这个数叫作**黄金比例**。\n\n**标准解答。** “设 f(n) 为 n 级台阶的走法数，n 至少为 3。如果先走 1 级，剩下有 f(n − 1) 种；如果先走 2 级，有 f(n − 2) 种。每种走法恰好属于一种情况。所以 f(n) = f(n − 1) + f(n − 2)。由 f(1) = 1、f(2) = 2 得 3、5、8、13……”',
    en: '**Why do you sort by the first step?** Every way begins either with 1 or with 2. There is no third possibility, and both at once is impossible too. Such groups are called **complete and without overlap**. Only then is the total simply the sum.\n\n**Why is the group “first 1” exactly as large as the smaller case?** Cross out the first step of every way in this group. What remains is a way for one stair less. Conversely you can put a 1 in front of every such way again. So the ways can be matched one to one. Mathematicians call this a **bijection**. You count something by pairing it with something known.\n\n**Could you also sort by the last step?** Yes. The rule would be the same. What matters is only that you decide on one kind.\n\n**Why do you need two starting values?** Every number rests on the two before. For 1 stair there is 1 way, for 2 stairs there are 2 ways. Only with these two is the whole sequence fixed. With other starting values, for example 1 and 3, a different sequence arises: 1, 3, 4, 7, 11 …\n\n**Why are board and staircase the same problem?** Read the board from left to right. An upright domino corresponds to a step of 1, a horizontal pair to a step of 2. Two horizontal dominoes cannot lie shifted against each other: if one begins in the first column at the top, one must begin there at the bottom too, otherwise a single square would remain.\n\n**How fast does the sequence grow?** If you divide a number by the one before, you quickly approach 1.618. For 89 : 55 it is already 1.618. This number is called the **golden ratio**.\n\n**Model solution.** “Let f(n) be the number of ways for n stairs, n at least 3. If a way begins with 1, there are f(n − 1) possibilities for the rest, if it begins with 2, there are f(n − 2). Every way belongs to exactly one case. So f(n) = f(n − 1) + f(n − 2). With f(1) = 1 and f(2) = 2 we get 3, 5, 8, 13, …”'
  },
  formula: {
    intro: { de: 'Die Regel der Folge:', zh: '数列的规则：', en: 'The rule of the sequence:' },
    eq: 'f(n) = f(n − 1) + f(n − 2)',
    read: {
      de: 'Die Anzahl für n Stufen ist die Summe der Anzahlen für eine und zwei Stufen weniger.',
      zh: 'n 级的走法数，等于少一级和少两级的走法数之和。',
      en: 'The number for n stairs is the sum of the numbers for one and two stairs less.'
    },
    symbols: [
      ['f(n)', { de: 'Zahl der Wege für n Stufen', zh: 'n 级台阶的走法数', en: 'number of ways for n stairs' }],
      ['n', { de: 'Zahl der Stufen, hier ab 3', zh: '台阶数，这里从 3 开始', en: 'number of stairs, here from 3 on' }]
    ],
    example: { de: 'f(7) = f(6) + f(5) = 13 + 8 = 21.', zh: 'f(7) = f(6) + f(5) = 13 + 8 = 21。', en: 'f(7) = f(6) + f(5) = 13 + 8 = 21.' },
    deeper: {
      de: 'Die Folge war in Indien schon lange vor Leonardo bekannt. Gelehrte zählten damit Versmaße aus kurzen und langen Silben, wobei eine lange so viel zählt wie zwei kurze. Das ist wieder genau unsere Treppe.',
      zh: '早在列奥纳多之前很久，印度就知道这个数列。学者用它来数由短音节和长音节组成的诗律，一个长音节相当于两个短音节。这又正好是我们的楼梯。',
      en: 'The sequence was known in India long before Leonardo. Scholars used it to count verse metres of short and long syllables, where a long one counts as much as two short ones. That is exactly our staircase again.'
    }
  },
  mistakes: [
    {
      claim: { de: '„1, 2, 3, 5 …, dann kommt sicher 7.“', zh: '“1、2、3、5……，接下来肯定是 7。”', en: '“1, 2, 3, 5 …, then 7 certainly comes.”' },
      fix: {
        de: 'Eine Folge ist erst bekannt, wenn die Regel begründet ist. Hier folgt 8.',
        zh: '只有规则得到论证，才算真正知道这个数列。这里接下来是 8。',
        en: 'A sequence is only known once the rule is justified. Here 8 follows.'
      }
    },
    {
      claim: { de: '„1 + 2 und 2 + 1 sind derselbe Weg.“', zh: '“1 + 2 和 2 + 1 是同一种走法。”', en: '“1 + 2 and 2 + 1 are the same way.”' },
      fix: {
        de: 'Hier zählt die Reihenfolge, denn man tritt auf andere Stufen. Lies immer genau, ob sie zählt.',
        zh: '这里顺序是算的，因为踩到的台阶不同。读题时一定要看清顺序算不算。',
        en: 'The order counts here, because you step on different stairs. Always read carefully whether it counts.'
      }
    },
    {
      claim: { de: '„Für 10 Stufen gibt es doppelt so viele Wege wie für 5.“', zh: '“10 级的走法是 5 级的两倍。”', en: '“There are twice as many ways for 10 stairs as for 5.”' },
      fix: { de: 'Es sind 89 statt 8, also mehr als elfmal so viele.', zh: '5 级是 8 种，10 级是 89 种，超过十一倍。', en: 'There are 89 instead of 8, so more than eleven times as many.' }
    }
  ],
  life: {
    de: '**Pflanzen:** Bei vielen Tannenzapfen und Sonnenblumen zählt man Spiralen in Fibonacci-Zahlen, zum Beispiel 8 und 13. Es gibt aber auch Ausnahmen.\n\n**Programme:** Viele Algorithmen zerlegen eine große Aufgabe in kleinere der gleichen Art. Merkt man sich die Zwischenergebnisse, geht es schnell.\n\n**Zum Ausprobieren:** Lege mit 7 Dominosteinen ein Brett mit 2 · 7 Feldern. Wie viele Muster müsste es geben?\n\n**Aufgabe zum Weiterdenken:** Auf wie viele Arten kann man 6 Münzen in eine Reihe legen, sodass nie zweimal „Kopf“ nebeneinanderliegt? (Tipp: Sortiere danach, ob die erste Münze Kopf oder Zahl zeigt.)',
    zh: '**植物：** 许多松果和向日葵上，螺线的条数是斐波那契数，例如 8 和 13。但也有例外。\n\n**程序：** 许多算法把大问题拆成同类的小问题。把中间结果记下来，就会很快。\n\n**动手试试：** 用 7 块多米诺骨牌铺 2 × 7 的板。应该有几种铺法？\n\n**思考题：** 把 6 枚硬币排成一行，使“正面”从不相邻，有几种排法？（提示：按第一枚是正面还是反面来分类。）',
    en: '**Plants:** on many fir cones and sunflowers you count spirals in Fibonacci numbers, for example 8 and 13. But there are exceptions too.\n\n**Programs:** many algorithms split a large problem into smaller ones of the same kind. If you remember the intermediate results, it goes quickly.\n\n**Try it out:** cover a board of 2 · 7 squares with 7 dominoes. How many patterns should there be?\n\n**A problem to think about:** in how many ways can you lay 6 coins in a row so that two “heads” are never next to each other? (Hint: sort by whether the first coin shows heads or tails.)'
  },
  quiz: [
    {
      q: {
        de: 'Ein Band wird mit Plättchen der Länge 1 (rot **oder** blau) und der Länge 2 (nur gelb) belegt. Für 1 Feld gibt es 2 Muster, für 2 Felder 5. Wie viele sind es für **3** Felder?',
        zh: '用长 1 的小片（红**或**蓝）和长 2 的小片（只有黄）铺一条带子。1 格有 2 种铺法，2 格有 5 种。**3** 格有几种？',
        en: 'A strip is covered with tiles of length 1 (red **or** blue) and length 2 (only yellow). For 1 square there are 2 patterns, for 2 squares 5. How many are there for **3** squares?'
      },
      options: [{ de: '7', zh: '7', en: '7' }, { de: '12', zh: '12', en: '12' }, { de: '10', zh: '10', en: '10' }],
      answer: 1,
      explain: {
        de: 'Zuerst Länge 1: 2 Farben · 5 = 10. Zuerst Länge 2: 2. Zusammen 12.',
        zh: '先放长 1：2 种颜色 × 5 = 10。先放长 2：2 种。共 12。',
        en: 'First length 1: 2 colours · 5 = 10. First length 2: 2. Together 12.'
      }
    },
    {
      q: {
        de: 'Erlaubt sind nur Schritte von 1 oder **3** Stufen. Welche Regel gilt ab 4 Stufen?',
        zh: '只允许走 1 级或 **3** 级。从 4 级起有什么规则？',
        en: 'Only steps of 1 or **3** stairs are allowed. Which rule holds from 4 stairs on?'
      },
      options: [
        { de: 'f(n) = f(n − 1) + f(n − 3)', zh: 'f(n) = f(n − 1) + f(n − 3)', en: 'f(n) = f(n − 1) + f(n − 3)' },
        { de: 'f(n) = f(n − 1) + f(n − 2)', zh: 'f(n) = f(n − 1) + f(n − 2)', en: 'f(n) = f(n − 1) + f(n − 2)' },
        { de: 'f(n) = 3 · f(n − 1)', zh: 'f(n) = 3 × f(n − 1)', en: 'f(n) = 3 · f(n − 1)' }
      ],
      answer: 0,
      explain: { de: 'Nach dem ersten Schritt bleiben n − 1 oder n − 3 Stufen.', zh: '第一步之后还剩 n − 1 或 n − 3 级。', en: 'After the first step n − 1 or n − 3 stairs remain.' }
    },
    {
      q: {
        de: 'Wie viele Wege für 6 Stufen (Schritte 1 oder 2) treten auf Stufe 3?',
        zh: '上 6 级（每步 1 或 2 级），有几种走法会踩到第 3 级？',
        en: 'How many ways for 6 stairs (steps 1 or 2) step on stair 3?'
      },
      options: [{ de: '6', zh: '6', en: '6' }, { de: '13', zh: '13', en: '13' }, { de: '9', zh: '9', en: '9' }],
      answer: 2,
      explain: {
        de: '3 Wege bis Stufe 3 und danach 3 Wege für die restlichen 3 Stufen: 3 · 3 = 9.',
        zh: '到第 3 级有 3 种，剩下 3 级又有 3 种：3 × 3 = 9。',
        en: '3 ways to stair 3 and then 3 ways for the remaining 3 stairs: 3 · 3 = 9.'
      }
    }
  ],
  ledger: [
    { v: 233, calc: () => { let a = 1, b = 2; for (let i = 2; i < 12; i++) [a, b] = [b, a + b]; return b; }, note: '' },
    { v: 89, calc: () => 55 + 34, note: '' },
    { v: 1.618, calc: () => 89 / 55, note: '' },
    { v: 21, calc: () => 13 + 8, note: '' },
    { v: 12, calc: () => 2 * 5 + 2, note: '' },
    { v: 9, calc: () => 3 * 3, note: '' }
  ]
});
