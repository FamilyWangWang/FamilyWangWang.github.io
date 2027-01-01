/* MK-C02 · Wissen: Was zwei Krüge können und was nicht */
Lab.deep({
  id: 'MK-C02',
  lead: {
    de: 'Mit Krügen für a und b Liter erreicht man genau die Vielfachen ihres größten gemeinsamen Teilers. Der Beweis hat zwei Hälften: eine Invariante und eine Anleitung.',
    zh: '用容量为 a 升和 b 升的壶，恰好能量出它们最大公因数的倍数。证明分两半：一个不变量和一套操作方法。',
    en: 'With jugs for a and b litres you reach exactly the multiples of their greatest common divisor. The proof has two halves: an invariant and a set of instructions.'
  },
  seen: {
    de: '<table><tr><th>Krüge</th><th>nach jeder kleinen Füllung im großen Krug</th><th>messbar</th></tr><tr><td>3 l und 5 l</td><td>3, 1, 4, 2, 0</td><td>1, 2, 3, 4, 5</td></tr><tr><td>4 l und 7 l</td><td>4, 1, 5, 2, 6, 3, 0</td><td>1 bis 7</td></tr><tr><td>4 l und 6 l</td><td>4, 2, 0, 4, 2, 0</td><td>nur 2, 4, 6</td></tr></table>',
    zh: '<table><tr><th>水壶</th><th>每倒一次小壶后大壶的水量</th><th>能量出</th></tr><tr><td>3 升和 5 升</td><td>3、1、4、2、0</td><td>1、2、3、4、5</td></tr><tr><td>4 升和 7 升</td><td>4、1、5、2、6、3、0</td><td>1 到 7</td></tr><tr><td>4 升和 6 升</td><td>4、2、0、4、2、0</td><td>只有 2、4、6</td></tr></table>',
    en: '<table><tr><th>jugs</th><th>in the large jug after each small filling</th><th>can be measured</th></tr><tr><td>3 l and 5 l</td><td>3, 1, 4, 2, 0</td><td>1, 2, 3, 4, 5</td></tr><tr><td>4 l and 7 l</td><td>4, 1, 5, 2, 6, 3, 0</td><td>1 to 7</td></tr><tr><td>4 l and 6 l</td><td>4, 2, 0, 4, 2, 0</td><td>only 2, 4, 6</td></tr></table>'
  },
  why: {
    de: '**Warum sind nur diese Züge erlaubt?** Bei jedem anderen Zug müsste man eine Menge schätzen. Nur „ganz voll“, „ganz leer“ und „umgießen, bis es nicht weitergeht“ liefern genaue Mengen. Deshalb ist nach jedem Zug mindestens ein Krug leer oder voll.\n\n**Warum bleiben alle Mengen Vielfache des ggT?** Nenne den ggT g. Am Anfang stehen 0 und 0 Liter da, und 0 ist ein Vielfaches von g. Füllen macht aus einem Inhalt a oder b, beides Vielfache von g. Leeren macht 0. Beim Umgießen wandert entweder der ganze Inhalt oder genau das, was im anderen Krug noch fehlt. Beides ist eine Differenz von Vielfachen von g, also wieder eines. Mehr kann nicht passieren.\n\n**Warum liefert die einfache Strategie Reste?** In den großen Krug fließen nach k Füllungen insgesamt k · a Liter. Weggeschüttet wird immer genau ein voller großer Krug, also b Liter. Im großen Krug steht daher k · a minus einige Male b, und die Zahl liegt zwischen 0 und b. Das ist der Rest von k · a beim Teilen durch b.\n\n**Was passiert, wenn der große Krug mitten beim Gießen voll wird?** Dann bleibt im kleinen etwas übrig. Man leert den großen und gießt den Rest hinterher. Kein Tropfen geht dabei ungezählt verloren.\n\n**Warum kommen bei teilerfremden Zahlen alle Reste vor?** Angenommen, nach i und nach j Füllungen steht gleich viel im großen Krug, mit i kleiner als j und j kleiner als b. Dann wäre (j − i) · a durch b teilbar. Weil a und b keinen gemeinsamen Teiler haben, müsste b schon j − i teilen. Aber j − i ist kleiner als b und größer als 0. Widerspruch. Also sind die ersten b Werte alle verschieden, und es gibt nur b mögliche Reste. Jeder kommt genau einmal vor.\n\n**Und wenn der ggT größer als 1 ist?** Dann misst man einfach in anderen Einheiten. Krüge zu 4 und 6 Litern sind Krüge zu 2 und 3 „Doppellitern“. 2 und 3 sind teilerfremd, also geht jede Zahl von Doppellitern bis 3.\n\n**Was sagt das über Gleichungen?** 4 Liter mit den Krügen 3 und 5 bedeuten: 3 · 3 − 1 · 5 = 4. Oder anders: 2 · 5 − 2 · 3 = 4. Der erste Weg füllt immer den kleinen Krug, der zweite immer den großen. Eine Zahl d lässt sich genau dann als x · a + y · b mit ganzen Zahlen x und y schreiben, wenn der ggT sie teilt. Dieser Satz trägt den Namen von **Bézout**.\n\n**Wie plant man einen kurzen Weg?** Vergleiche beide Richtungen. Für 4 Liter mit 3 und 5 braucht man entweder drei kleine Füllungen oder zwei große. Die zweite Richtung ist hier kürzer: 6 statt 8 Züge. Bei anderen Krügen kann es umgekehrt sein. Rechne also zuerst aus, welches Vielfache von a bei b den gewünschten Rest hat, und danach, welches Vielfache von b bei a passt. Erst dann beginnst du zu gießen.\n\n**Musterlösung.** „Gesucht ist, ob man mit Krügen zu 9 l und 15 l genau 4 l abmessen kann. Anfangs sind beide Inhalte 0, also durch 3 teilbar. Füllen setzt einen Inhalt auf 9 oder 15, Leeren auf 0. Umgießen verschiebt eine Menge, die Differenz durch 3 teilbarer Zahlen ist. Also bleiben alle Inhalte immer durch 3 teilbar. 4 ist nicht durch 3 teilbar. Es geht nicht.“',
    zh: '**为什么只允许这些操作？** 其他任何操作都得估计水量。只有“完全灌满”“完全倒空”“一直倒到不能再倒”才能得到准确的量。所以每一步之后，至少有一个壶是空的或满的。\n\n**为什么所有水量都是最大公因数的倍数？** 把最大公因数叫作 g。开始时是 0 升和 0 升，0 是 g 的倍数。灌满使水量变成 a 或 b，都是 g 的倍数。倒空变成 0。互倒时，倒过去的要么是全部，要么正好是对方还缺的量，都是 g 的倍数之差，仍是 g 的倍数。不会有别的情况。\n\n**为什么简单策略得到的是余数？** 灌 k 次小壶后，一共有 k × a 升流进大壶。每次倒掉的正好是满满一大壶，即 b 升。所以大壶里是 k × a 减去若干个 b，而且在 0 与 b 之间。这就是 k × a 除以 b 的余数。\n\n**倒到一半大壶满了怎么办？** 小壶里会剩下一些。把大壶倒空，再把剩下的倒进去。没有一滴水漏算。\n\n**为什么两数互质时，所有余数都会出现？** 假设灌 i 次和 j 次后大壶里一样多，i 小于 j，j 小于 b。那么 (j − i) × a 能被 b 整除。因为 a 与 b 没有公因数，b 必须整除 j − i。可是 j − i 小于 b 又大于 0，矛盾。所以前 b 个值各不相同，而可能的余数只有 b 个，每个恰好出现一次。\n\n**如果最大公因数大于 1 呢？** 换个单位来量就行。4 升和 6 升的壶，就是 2 个和 3 个“双升”的壶。2 和 3 互质，所以 3 以内的任何整数个双升都能量出。\n\n**这对方程意味着什么？** 用 3 升和 5 升的壶得到 4 升，就是 3 × 3 − 1 × 5 = 4，或者 2 × 5 − 2 × 3 = 4。前一种总是灌小壶，后一种总是灌大壶。一个数 d 能写成 x × a + y × b（x、y 为整数），当且仅当最大公因数整除 d。这个定理以**裴蜀**（Bézout）命名。\n\n**怎样设计短的路线？** 比较两个方向。用 3 升和 5 升得到 4 升，要么灌三次小壶，要么灌两次大壶。这里第二个方向更短：6 步而不是 8 步。换别的壶可能正好相反。所以先算 a 的哪个倍数除以 b 有所需的余数，再算 b 的哪个倍数除以 a 合适，然后才开始倒水。\n\n**标准解答。** “问：用 9 升和 15 升的壶能否正好量出 4 升。开始时两个水量都是 0，能被 3 整除。灌满使水量变成 9 或 15，倒空变成 0。互倒时移动的量是能被 3 整除的数之差。所以所有水量始终能被 3 整除。4 不能被 3 整除，因此做不到。”',
    en: '**Why are only these moves allowed?** With any other move you would have to estimate an amount. Only “completely full”, “completely empty” and “pour until it cannot go on” give exact amounts. That is why after every move at least one jug is empty or full.\n\n**Why do all amounts stay multiples of the gcd?** Call the gcd g. At the beginning there are 0 and 0 litres, and 0 is a multiple of g. Filling turns a content into a or b, both multiples of g. Emptying makes 0. When pouring, either the whole content moves or exactly what is still missing in the other jug. Both are differences of multiples of g, so again a multiple. Nothing more can happen.\n\n**Why does the simple strategy give remainders?** After k fillings a total of k · a litres flow into the large jug. What is thrown away is always exactly one full large jug, so b litres. So the large jug holds k · a minus several times b, and the number lies between 0 and b. That is the remainder of k · a on division by b.\n\n**What happens if the large jug gets full in the middle of pouring?** Then something is left in the small one. You empty the large one and pour the rest in afterwards. Not a drop gets lost uncounted.\n\n**Why do all remainders occur for coprime numbers?** Assume that after i and after j fillings there is the same amount in the large jug, with i smaller than j and j smaller than b. Then (j − i) · a would be divisible by b. Because a and b have no common divisor, b would have to divide j − i. But j − i is smaller than b and larger than 0. Contradiction. So the first b values are all different, and there are only b possible remainders. Each occurs exactly once.\n\n**And if the gcd is larger than 1?** Then you simply measure in other units. Jugs of 4 and 6 litres are jugs of 2 and 3 “double litres”. 2 and 3 are coprime, so every number of double litres up to 3 works.\n\n**What does this say about equations?** 4 litres with the jugs 3 and 5 means: 3 · 3 − 1 · 5 = 4. Or in another way: 2 · 5 − 2 · 3 = 4. The first way always fills the small jug, the second always the large one. A number d can be written as x · a + y · b with whole numbers x and y exactly when the gcd divides it. This theorem bears the name of **Bézout**.\n\n**How do you plan a short way?** Compare both directions. For 4 litres with 3 and 5 you need either three small fillings or two large ones. The second direction is shorter here: 6 instead of 8 moves. With other jugs it may be the other way round. So first work out which multiple of a has the desired remainder for b, and then which multiple of b fits for a. Only then do you start pouring.\n\n**Model solution.** “The question is whether you can measure exactly 4 l with jugs of 9 l and 15 l. At the beginning both contents are 0, so divisible by 3. Filling sets a content to 9 or 15, emptying to 0. Pouring moves an amount that is a difference of numbers divisible by 3. So all contents always stay divisible by 3. 4 is not divisible by 3. It is impossible.”'
  },
  formula: {
    intro: { de: 'Nach k Füllungen des kleinen Krugs stehen im großen:', zh: '灌 k 次小壶后，大壶里有：', en: 'After k fillings of the small jug the large one holds:' },
    eq: { de: 'r = k · a − q · b,  0 ≤ r < b', zh: 'r = k × a − q × b，0 ≤ r < b', en: 'r = k · a − q · b,  0 ≤ r < b' },
    read: { de: 'k kleine Krüge hinein, q große Krüge weg.', zh: '倒进 k 个小壶，倒掉 q 个大壶。', en: 'k small jugs in, q large jugs out.' },
    symbols: [
      ['a, b', { de: 'Größe des kleinen und des großen Krugs in Litern', zh: '小壶和大壶的容量，单位升', en: 'size of the small and the large jug in litres' }],
      ['k', { de: 'Zahl der Füllungen des kleinen Krugs', zh: '灌满小壶的次数', en: 'number of fillings of the small jug' }],
      ['q', { de: 'wie oft der große Krug geleert wurde', zh: '倒空大壶的次数', en: 'how often the large jug was emptied' }]
    ],
    example: { de: 'a = 4, b = 7, k = 5: 20 − 14 = 6 Liter.', zh: 'a = 4，b = 7，k = 5：20 − 14 = 6 升。', en: 'a = 4, b = 7, k = 5: 20 − 14 = 6 litres.' },
    deeper: {
      de: 'Der Plan im Experiment ist ein Graph: Jeder Füllstand ist ein Punkt, jeder Zug eine Linie. Ein Computer sucht darin den kürzesten Weg, indem er erst alle Punkte mit einem Zug markiert, dann alle mit zwei Zügen und so weiter. So weiß man, dass für 4 Liter mit den Krügen 3 und 5 kein Weg kürzer ist als 6 Züge.',
      zh: '实验里的图是一个图论中的“图”：每种水量状态是一个点，每个操作是一条线。计算机在里面找最短路：先标出一步能到的点，再标两步能到的，依此类推。由此知道，用 3 升和 5 升的壶得到 4 升，没有少于 6 步的办法。',
      en: 'The plan in the experiment is a graph: every state of the levels is a point, every move a line. A computer searches it for the shortest way by first marking all points reached in one move, then all reached in two and so on. This is how we know that for 4 litres with the jugs 3 and 5 no way is shorter than 6 moves.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ich gieße einfach den halben Krug aus.“', zh: '“我倒掉半壶就行。”', en: '“I simply pour out half the jug.”' },
      fix: {
        de: 'Die Hälfte kann man nicht genau treffen. Erlaubt ist nur ganz voll, ganz leer oder umgießen bis zum Anschlag.',
        zh: '“一半”是倒不准的。只允许灌满、倒空，或倒到不能再倒。',
        en: 'You cannot hit half exactly. Only completely full, completely empty or pouring as far as it goes is allowed.'
      }
    },
    {
      claim: { de: '„Ich habe lange probiert, also geht es nicht.“', zh: '“我试了很久，所以做不到。”', en: '“I have tried for a long time, so it is impossible.”' },
      fix: {
        de: 'Probieren beweist nie, dass etwas unmöglich ist. Dafür braucht man eine Eigenschaft, die jeder Zug erhält.',
        zh: '光靠尝试永远证明不了“不可能”。需要一个每步都保持不变的性质。',
        en: 'Trying never proves that something is impossible. For that you need a property that every move preserves.'
      }
    },
    {
      claim: {
        de: '„Der ggT von 4 und 6 ist 2, also geht jede gerade Menge, auch 8 Liter.“',
        zh: '“4 和 6 的最大公因数是 2，所以任何偶数升都行，8 升也行。”',
        en: '“The gcd of 4 and 6 is 2, so every even amount works, even 8 litres.”'
      },
      fix: {
        de: 'In einen Krug passen höchstens 6 Liter. 8 Liter gehen nur in beiden zusammen, zum Beispiel 2 und 6.',
        zh: '一个壶最多装 6 升。8 升只能两个壶合起来装，例如 2 升和 6 升。',
        en: 'At most 6 litres fit into one jug. 8 litres are only possible in both together, for example 2 and 6.'
      }
    }
  ],
  life: {
    de: '**Zeit messen:** Mit zwei Sanduhren für 4 und 7 Minuten kann man auch 1 Minute abmessen: Starte beide zugleich und drehe die kleine sofort wieder um, wenn sie abgelaufen ist. Zwischen dem Ende der großen und dem zweiten Ende der kleinen liegt 1 Minute.\n\n**Küche:** Mit Messbechern für 150 ml und 250 ml lassen sich alle Vielfachen von 50 ml bis 250 ml herstellen.\n\n**Zum Ausprobieren:** Nimm zwei verschieden große Becher und einen Eimer Wasser. Bestimme mit einer Küchenwaage ihre Größen in Gramm Wasser und plane dann eine dritte Menge.\n\n**Aufgabe zum Weiterdenken:** Du hast Krüge zu 5 l und 7 l. Gib einen Plan an, der genau 6 l im großen Krug ergibt. (Tipp: Welches Vielfache von 5 lässt bei 7 den Rest 6?)',
    zh: '**计时：** 用 4 分钟和 7 分钟的两个沙漏也能量出 1 分钟：两个同时开始，小的一漏完就立刻再翻过来。大的漏完到小的第二次漏完之间正好是 1 分钟。\n\n**厨房：** 用 150 毫升和 250 毫升的量杯，可以量出 250 毫升以内所有 50 毫升的倍数。\n\n**动手试试：** 拿两个大小不同的杯子和一桶水。用厨房秤称出它们各装多少克水，再设计怎样量出第三种水量。\n\n**思考题：** 你有 5 升和 7 升的壶。写出一个方案，使大壶里正好有 6 升。（提示：5 的哪个倍数除以 7 余 6？）',
    en: '**Measuring time:** with two sand timers for 4 and 7 minutes you can also measure 1 minute: start both at once, turn the small one over again as soon as it has run out. Between the end of the large one and the second end of the small one lies 1 minute.\n\n**Kitchen:** with measuring cups for 150 ml and 250 ml you can make all multiples of 50 ml up to 250 ml.\n\n**Try it out:** take two cups of different size and a bucket of water. Use kitchen scales to find their sizes in grams of water and then plan a third amount.\n\n**A problem to think about:** you have jugs of 5 l and 7 l. Give a plan that yields exactly 6 l in the large jug. (Hint: which multiple of 5 leaves the remainder 6 for 7?)'
  },
  quiz: [
    {
      q: {
        de: 'Krüge zu 6 l und 10 l. Welche Mengen sind in einem Krug messbar?',
        zh: '6 升和 10 升的壶。一个壶里能量出哪些水量？',
        en: 'Jugs of 6 l and 10 l. Which amounts can be measured in one jug?'
      },
      options: [
        { de: 'nur 6 und 10 Liter', zh: '只有 6 升和 10 升', en: 'only 6 and 10 litres' },
        { de: 'alle geraden Literzahlen bis 10', zh: '10 以内所有偶数升', en: 'all even numbers of litres up to 10' },
        { de: 'alle Literzahlen bis 10', zh: '10 以内所有整数升', en: 'all numbers of litres up to 10' }
      ],
      answer: 1,
      explain: {
        de: 'Der ggT ist 2. Reste von 6, 12, 18, 24, 30 bei 10: 6, 2, 8, 4, 0.',
        zh: '最大公因数是 2。6、12、18、24、30 除以 10 的余数：6、2、8、4、0。',
        en: 'The gcd is 2. Remainders of 6, 12, 18, 24, 30 for 10: 6, 2, 8, 4, 0.'
      }
    },
    {
      q: {
        de: 'Welche Gleichung beschreibt: kleinen Krug (7 l) dreimal füllen, großen (10 l) zweimal leeren?',
        zh: '小壶（7 升）灌三次，大壶（10 升）倒空两次。哪个式子描述它？',
        en: 'Which equation describes: fill the small jug (7 l) three times, empty the large one (10 l) twice?'
      },
      options: [
        { de: '3 · 10 − 2 · 7 = 16', zh: '3 × 10 − 2 × 7 = 16', en: '3 · 10 − 2 · 7 = 16' },
        { de: '3 · 7 + 2 · 10 = 41', zh: '3 × 7 + 2 × 10 = 41', en: '3 · 7 + 2 · 10 = 41' },
        { de: '3 · 7 − 2 · 10 = 1', zh: '3 × 7 − 2 × 10 = 1', en: '3 · 7 − 2 · 10 = 1' }
      ],
      answer: 2,
      explain: { de: 'Hinein 21 Liter, weg 20 Liter. Es bleibt 1 Liter.', zh: '倒进 21 升，倒掉 20 升，剩 1 升。', en: '21 litres in, 20 litres out. 1 litre remains.' }
    },
    {
      q: {
        de: 'Ein Roboter springt auf einer Zahlengeraden immer um 12 oder um 18 nach links oder rechts. Er startet bei 0. Welche Zahl kann er erreichen?',
        zh: '一个机器人在数轴上每次向左或向右跳 12 或 18，从 0 出发。它能到达哪个数？',
        en: 'A robot always jumps by 12 or by 18 to the left or right on a number line. It starts at 0. Which number can it reach?'
      },
      options: [
        { de: '30 und auch 6', zh: '30，也能到 6', en: '30 and also 6' },
        { de: '30, aber nicht 6', zh: '30，但到不了 6', en: '30 but not 6' },
        { de: 'auch 10', zh: '10 也能到', en: '10 as well' }
      ],
      answer: 0,
      explain: {
        de: '12 + 18 = 30 und 18 − 12 = 6. Erreichbar sind genau die Vielfachen von 6.',
        zh: '12 + 18 = 30，18 − 12 = 6。能到达的正好是 6 的倍数。',
        en: '12 + 18 = 30 and 18 − 12 = 6. Exactly the multiples of 6 can be reached.'
      }
    }
  ],
  ledger: [
    { v: 4, calc: () => 3 * 3 - 5, note: '' },
    { v: 4, calc: () => 2 * 5 - 2 * 3, note: '' },
    { v: 6, calc: () => 20 - 14, note: '' },
    { v: 1, calc: () => 2 * 4 - 7, note: '' },
    { v: 6, calc: () => 4 * 5 % 7, note: '' },
    { v: 1, calc: () => 3 * 7 - 2 * 10, note: '' }
  ]
});
