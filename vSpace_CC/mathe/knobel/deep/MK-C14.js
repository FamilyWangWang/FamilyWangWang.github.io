/* MK-C14 · Wissen: Der chinesische Restsatz: zwei Reste legen eine Zahl fest */
Lab.deep({
  id: 'MK-C14',
  lead: {
    de: 'Man weiß von einer Zahl nur, was beim Teilen übrig bleibt, und kennt sie trotzdem ganz. Ein Rätsel aus dem alten China zeigt, wie man sie ausrechnet, statt zu suchen.',
    zh: '只知道一个数相除后剩下多少，却能完全确定这个数。中国古代的一道题告诉我们，怎样把它算出来，而不是去找。',
    en: 'Of a number you only know what is left over in division, and yet you know it completely. A puzzle from ancient China shows how to calculate it instead of searching.'
  },
  seen: {
    de: '<table><tr><th>Scheiben</th><th>Felder der Tafel</th><th>besuchte Felder</th><th>Neubeginn nach</th></tr><tr><td>3 und 5</td><td>15</td><td>15</td><td>15 Schritten</td></tr><tr><td>4 und 6</td><td>24</td><td>12</td><td>12 Schritten</td></tr><tr><td>5 und 7</td><td>35</td><td>35</td><td>35 Schritten</td></tr><tr><td>6 und 3</td><td>18</td><td>6</td><td>6 Schritten</td></tr></table>',
    zh: '<table><tr><th>圆盘</th><th>表格的格数</th><th>走过的格</th><th>重新开始</th></tr><tr><td>3 和 5</td><td>15</td><td>15</td><td>15 步后</td></tr><tr><td>4 和 6</td><td>24</td><td>12</td><td>12 步后</td></tr><tr><td>5 和 7</td><td>35</td><td>35</td><td>35 步后</td></tr><tr><td>6 和 3</td><td>18</td><td>6</td><td>6 步后</td></tr></table>',
    en: '<table><tr><th>discs</th><th>fields of the board</th><th>fields visited</th><th>starts again after</th></tr><tr><td>3 and 5</td><td>15</td><td>15</td><td>15 steps</td></tr><tr><td>4 and 6</td><td>24</td><td>12</td><td>12 steps</td></tr><tr><td>5 and 7</td><td>35</td><td>35</td><td>35 steps</td></tr><tr><td>6 and 3</td><td>18</td><td>6</td><td>6 steps</td></tr></table>'
  },
  why: {
    de: '**Warum trifft keine Zahl von 0 bis p · q − 1 ein besetztes Feld?** Zwei Zahlen x und y auf demselben Feld haben gleiche Reste bei p und bei q. Ihr Unterschied ist dann durch p und durch q teilbar. Sind p und q teilerfremd, so ist er auch durch p · q teilbar. Der Unterschied zweier Zahlen aus dem Bereich ist aber kleiner als p · q. Also ist er 0, und x = y.\n\n**Warum sind dann alle Felder besetzt?** Es gibt p · q Zahlen und p · q Felder. Auf jedes Feld kommt höchstens eine Zahl. Bliebe eines leer, müssten sich anderswo zwei Zahlen ein Feld teilen. Das ist das Schubfachprinzip, diesmal umgekehrt benutzt.\n\n**Warum braucht man „teilerfremd“?** 12 ist durch 4 und durch 6 teilbar, aber nicht durch 24. Haben p und q einen gemeinsamen Teiler, beginnt die Folge schon nach dem kleinsten gemeinsamen Vielfachen von vorn. Der Rest der Tafel bleibt leer.\n\n**Wie findet man die Bausteine?** Gesucht ist für 3, 5 und 7 eine Zahl mit den Resten 1 | 0 | 0. Sie muss ein Vielfaches von 35 sein. 35 selbst hat bei 3 den Rest 2, aber 70 hat den Rest 1. Ebenso findet man 21 mit den Resten 0 | 1 | 0 und 15 mit 0 | 0 | 1.\n\n**Warum darf man Bausteine mischen?** Mit Resten darf man addieren und malnehmen. Nimmt man 70 zweimal, so ist der Rest bei 3 gleich 2, bei 5 und 7 bleibt er 0. Die anderen Bausteine stören nicht, denn sie haben bei 3 den Rest 0. Jeder Baustein ist für genau **einen** Rest zuständig.\n\n**Und mit drei oder mehr Teilern?** Man fasst schrittweise zusammen. Die Reste bei 3 und 5 bestimmen genau einen Rest bei 15. Danach hat man nur noch zwei Teiler, 15 und 7, und die sind wieder teilerfremd. So kommt man mit beliebig vielen Teilern zurecht, solange je zwei davon teilerfremd sind.\n\n**Was nützt das in Beweisen?** Eine Frage über einen großen Teiler zerfällt in leichte Fragen über kleine. Beispiel: Für welche x von 0 bis 14 hat x · x bei 15 den Rest 1? Bei 3 muss x den Rest 1 oder 2 haben. Bei 5 muss x den Rest 1 oder 4 haben. Das sind 2 · 2 = 4 Restpaare, und zu jedem gehört genau eine Zahl: 1, 4, 11 und 14. Ohne den Satz müsste man alle 15 Zahlen durchprobieren und hätte trotzdem nicht verstanden, warum es gerade vier sind.\n\n**Musterlösung: das Rätsel des Sunzi.** „Gesucht ist die kleinste positive Zahl mit Rest 2 bei 3, Rest 3 bei 5 und Rest 2 bei 7. Ich nehme 2 · 70 + 3 · 21 + 2 · 15 = 140 + 63 + 30 = 233. Diese Zahl hat die verlangten Reste. Alle Lösungen unterscheiden sich um Vielfache von 3 · 5 · 7 = 105. 233 − 2 · 105 = 23. Da 23 kleiner als 105 ist, ist es die kleinste. Probe: 23 = 7 · 3 + 2 = 4 · 5 + 3 = 3 · 7 + 2.“\n\nDie Aufgabe steht im Rechenbuch Sunzi Suanjing, das etwa zwischen dem 3. und 5. Jahrhundert entstand. Daher hat der Satz seinen Namen.\n\n**Ein Kniff: Was fehlt?** Gesucht ist eine Zahl mit Rest 4 bei 5 und Rest 6 bei 7. Statt zu rechnen, schaut man, was bis zum nächsten Vielfachen fehlt: in beiden Fällen genau 1. Also ist x + 1 durch 5 und durch 7 teilbar, somit durch 35. Die kleinste positive Lösung ist 34. Suche immer erst nach so einer Gemeinsamkeit, bevor du rechnest.\n\n**Ein zweiter Weg: sieben.** Man schreibt die Zahlen mit dem richtigen Rest bei der größten Zahl auf, hier 2, 9, 16, 23, und prüft die anderen Reste der Reihe nach. Bei kleinen Zahlen geht das schneller. In einem Beweis musst du dann aber sagen, warum du keine Lösung übersehen hast.',
    zh: '**为什么从 0 到 p × q − 1 的数不会落在已占的格上？** 同一格上的两个数 x、y 除以 p、除以 q 的余数都相同。它们的差就能被 p 和 q 整除。p 与 q 互质时，差也能被 p × q 整除。但这个范围内两个数的差小于 p × q。所以差是 0，即 x = y。\n\n**为什么这样所有格都占满了？** 有 p × q 个数和 p × q 个格，每格至多一个数。如果有一格空着，别处就一定有两个数共用一格。这是抽屉原理，这次是反过来用。\n\n**为什么需要“互质”？** 12 能被 4 和 6 整除，却不能被 24 整除。如果 p、q 有公因数，那么走过最小公倍数那么多步就重新开始，表格的其余部分空着。\n\n**怎样找积木？** 对 3、5、7，要找余数为 1 | 0 | 0 的数。它必须是 35 的倍数。35 本身除以 3 余 2，而 70 余 1。同样得到余数为 0 | 1 | 0 的 21 和 0 | 0 | 1 的 15。\n\n**为什么可以混合积木？** 余数可以相加、相乘。取两个 70，除以 3 就余 2，除以 5 和 7 仍余 0。别的积木不会干扰，因为它们除以 3 余 0。每块积木只管**一个**余数。\n\n**有三个或更多除数时呢？** 一步步合并。除以 3 和除以 5 的余数恰好决定一个除以 15 的余数。之后只剩两个除数，15 和 7，它们又是互质的。只要两两互质，不管多少个除数都可以这样做。\n\n**在证明中有什么用？** 关于大除数的问题，分解成几个关于小除数的容易问题。例如：0 到 14 中，哪些 x 使 x × x 除以 15 余 1？除以 3，x 必须余 1 或 2。除以 5，x 必须余 1 或 4。这样有 2 × 2 = 4 对余数，每一对恰好对应一个数：1、4、11 和 14。没有这个定理，就得把 15 个数全试一遍，而且仍然不明白为什么恰好是四个。\n\n**标准解答：孙子的问题。** “求最小的正数，除以 3 余 2，除以 5 余 3，除以 7 余 2。取 2 × 70 + 3 × 21 + 2 × 15 = 140 + 63 + 30 = 233。这个数的余数符合要求。所有的解相差 3 × 5 × 7 = 105 的倍数。233 − 2 × 105 = 23。23 小于 105，所以它最小。验算：23 = 7 × 3 + 2 = 4 × 5 + 3 = 3 × 7 + 2。”\n\n这道题出自《孙子算经》，成书大约在 3 世纪到 5 世纪之间。定理因此得名。\n\n**一个窍门：差多少？** 求除以 5 余 4、除以 7 余 6 的数。不用计算，先看离下一个倍数差多少：两种情况都恰好差 1。所以 x + 1 能被 5 和 7 整除，也就能被 35 整除。最小的正数解是 34。计算之前，总要先找找这样的共同点。\n\n**第二种办法：筛选。** 先写出对最大的除数余数正确的数，这里是 2、9、16、23，再依次检查别的余数。数小的时候这样更快。但在证明中，你要说明为什么没有漏掉解。',
    en: '**Why does no number from 0 to p · q − 1 hit a field that is taken?** Two numbers x and y on the same field have equal remainders with p and with q. Their difference is then divisible by p and by q. If p and q have no common divisor, it is also divisible by p · q. But the difference of two numbers from this range is smaller than p · q. So it is 0, and x = y.\n\n**Why are all fields taken then?** There are p · q numbers and p · q fields. At most one number comes to each field. If one stayed empty, two numbers would have to share a field somewhere else. This is the pigeonhole principle, this time used the other way round.\n\n**Why do you need “no common divisor”?** 12 is divisible by 4 and by 6, but not by 24. If p and q have a common divisor, the sequence starts again as early as after the least common multiple. The rest of the board stays empty.\n\n**How do you find the building blocks?** For 3, 5 and 7 we look for a number with the remainders 1 | 0 | 0. It must be a multiple of 35. 35 itself has the remainder 2 with 3, but 70 has the remainder 1. In the same way you find 21 with the remainders 0 | 1 | 0 and 15 with 0 | 0 | 1.\n\n**Why may you mix building blocks?** Remainders may be added and multiplied. If you take 70 twice, the remainder with 3 is 2, and with 5 and 7 it stays 0. The other blocks do not disturb, because they have the remainder 0 with 3. Every block is in charge of exactly **one** remainder.\n\n**And with three or more divisors?** You combine them step by step. The remainders with 3 and 5 determine exactly one remainder with 15. After that there are only two divisors left, 15 and 7, and they again have no common divisor. In this way you can cope with any number of divisors, as long as no two of them have a common divisor.\n\n**What is this good for in proofs?** A question about a large divisor splits into easy questions about small ones. Example: for which x from 0 to 14 does x · x have the remainder 1 with 15? With 3, x must have the remainder 1 or 2. With 5, x must have the remainder 1 or 4. That makes 2 · 2 = 4 pairs of remainders, and exactly one number belongs to each: 1, 4, 11 and 14. Without the theorem you would have to try all 15 numbers and would still not have understood why there are just four.\n\n**Model solution: the puzzle of Sunzi.** “We look for the smallest positive number with remainder 2 with 3, remainder 3 with 5 and remainder 2 with 7. I take 2 · 70 + 3 · 21 + 2 · 15 = 140 + 63 + 30 = 233. This number has the required remainders. All solutions differ by multiples of 3 · 5 · 7 = 105. 233 − 2 · 105 = 23. As 23 is smaller than 105, it is the smallest. Check: 23 = 7 · 3 + 2 = 4 · 5 + 3 = 3 · 7 + 2.”\n\nThe problem is in the arithmetic book Sunzi Suanjing, which was written roughly between the 3rd and the 5th century. That is where the theorem has its name from.\n\n**A trick: what is missing?** We look for a number with remainder 4 with 5 and remainder 6 with 7. Instead of calculating you look at what is missing to the next multiple: in both cases exactly 1. So x + 1 is divisible by 5 and by 7, hence by 35. The smallest positive solution is 34. Always look for such a common feature before you calculate.\n\n**A second way: sieving.** You write down the numbers with the right remainder with the largest number, here 2, 9, 16, 23, and check the other remainders one after the other. With small numbers this is faster. But in a proof you then have to say why you have not missed a solution.'
  },
  formula: {
    intro: {
      de: 'p und q haben außer 1 keinen gemeinsamen Teiler, a und b sind die gewünschten Reste:',
      zh: 'p 与 q 互质，a 和 b 是所要的余数：',
      en: 'p and q have no common divisor except 1, a and b are the wanted remainders:'
    },
    eq: { de: 'x = a · E + b · F', zh: 'x = a × E + b × F', en: 'x = a · E + b · F' },
    read: {
      de: 'E hat die Reste 1 | 0 und F die Reste 0 | 1. Vielfache von p · q darf man abziehen.',
      zh: 'E 的余数是 1 | 0，F 的余数是 0 | 1。可以减去 p × q 的倍数。',
      en: 'E has the remainders 1 | 0 and F the remainders 0 | 1. Multiples of p · q may be subtracted.'
    },
    symbols: [
      ['a, b', { de: 'Rest bei p und Rest bei q', zh: '除以 p 的余数和除以 q 的余数', en: 'remainder with p and remainder with q' }],
      ['E, F', { de: 'die beiden Bausteine', zh: '两块积木', en: 'the two building blocks' }],
      ['x', { de: 'eine Lösung', zh: '一个解', en: 'a solution' }]
    ],
    example: {
      de: 'p = 3, q = 5, E = 10, F = 6. Reste 1 | 4: x = 10 + 24 = 34, minus 30 ist 4.',
      zh: 'p = 3，q = 5，E = 10，F = 6。余数 1 | 4：x = 10 + 24 = 34，减去 30 得 4。',
      en: 'p = 3, q = 5, E = 10, F = 6. Remainders 1 | 4: x = 10 + 24 = 34, minus 30 is 4.'
    },
    deeper: {
      de: 'Haben p und q den größten gemeinsamen Teiler g, so gibt es genau dann eine Lösung, wenn a und b bei g denselben Rest haben. Bei 4 und 6 müssen also beide Reste gerade oder beide ungerade sein. Die Lösungen wiederholen sich dann im Abstand des kleinsten gemeinsamen Vielfachen.',
      zh: '如果 p 与 q 的最大公因数是 g，那么当且仅当 a 和 b 除以 g 的余数相同时才有解。对 4 和 6，两个余数必须同为偶数或同为奇数。这时，解每隔一个最小公倍数重复出现。',
      en: 'If p and q have the greatest common divisor g, there is a solution exactly if a and b have the same remainder with g. With 4 and 6, then, both remainders must be even or both odd. The solutions then repeat at the distance of the least common multiple.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Lösung ist eindeutig.“', zh: '“解是唯一的。”', en: '“The solution is unique.”' },
      fix: {
        de: 'Eindeutig ist sie nur im Bereich von 0 bis p · q − 1. Danach kommt alle p · q Schritte eine weitere.',
        zh: '只有在 0 到 p × q − 1 的范围内才唯一。之后每隔 p × q 又有一个。',
        en: 'It is unique only in the range from 0 to p · q − 1. After that another one comes every p · q steps.'
      }
    },
    {
      claim: { de: '„Es geht nur mit Primzahlen.“', zh: '“只对质数有效。”', en: '“It works only with primes.”' },
      fix: {
        de: 'Teilerfremd genügt. 4 und 9 oder 8 und 15 gehen auch.',
        zh: '互质就够了。4 和 9，8 和 15 也行。',
        en: 'Having no common divisor is enough. 4 and 9 or 8 and 15 work too.'
      }
    },
    {
      claim: { de: '„Was durch 4 und 6 teilbar ist, ist durch 24 teilbar.“', zh: '“能被 4 和 6 整除，就能被 24 整除。”', en: '“What is divisible by 4 and 6 is divisible by 24.”' },
      fix: {
        de: '12 zeigt das Gegenteil. Der Schluss gilt nur bei teilerfremden Zahlen.',
        zh: '12 就是反例。只有两数互质时才能这样推。',
        en: '12 shows the opposite. The conclusion holds only for numbers without common divisor.'
      }
    }
  ],
  life: {
    de: '**Zahnräder:** Ein Rad mit 15 und eines mit 8 Zähnen greifen ineinander. Derselbe Zahn trifft erst nach 120 Zähnen wieder auf dieselbe Lücke. Deshalb wählt man oft teilerfremde Zähnezahlen: So nutzen sich alle Zähne gleichmäßig ab.\n\n**Periodische Ereignisse:** Ein Bus fährt alle 7 Minuten, ein anderer alle 12. Ihre gemeinsamen Abfahrten wiederholen sich alle 84 Minuten.\n\n**Rechnen mit großen Zahlen:** Computer zerlegen riesige Rechnungen in mehrere kleine, jede mit einem eigenen Rest. Am Ende setzt man das Ergebnis mit dem Restsatz zusammen.\n\n**Zum Ausprobieren:** Jemand denkt sich eine Zahl von 1 bis 100 und nennt dir nur die Reste bei 3, 5 und 7. Rechne 70, 21 und 15 mal die Reste, addiere und ziehe 105 ab, so oft es geht.\n\n**Aufgabe zum Weiterdenken:** Zeige, dass es drei aufeinanderfolgende Zahlen gibt, von denen die erste durch 4, die zweite durch 9 und die dritte durch 25 teilbar ist. Du musst sie nicht ausrechnen.',
    zh: '**齿轮：** 15 齿的轮子与 8 齿的轮子啮合。同一个齿要过 120 个齿之后，才会再遇到同一个齿槽。所以人们常选互质的齿数，让所有的齿均匀磨损。\n\n**周期性的事件：** 一路公交车每 7 分钟一班，另一路每 12 分钟一班。它们同时发车的时刻每 84 分钟重复一次。\n\n**大数计算：** 计算机把巨大的计算分成几个小的，各自只算一个余数。最后用剩余定理把结果合起来。\n\n**动手试试：** 让别人想一个 1 到 100 的数，只告诉你除以 3、5、7 的余数。用 70、21、15 分别乘这些余数，相加，再反复减去 105。\n\n**思考题：** 证明存在三个连续的数，第一个能被 4 整除，第二个能被 9 整除，第三个能被 25 整除。不必把它们算出来。',
    en: '**Gear wheels:** a wheel with 15 teeth and one with 8 mesh. The same tooth meets the same gap again only after 120 teeth. That is why numbers of teeth without common divisor are often chosen: in this way all teeth wear evenly.\n\n**Periodic events:** one bus runs every 7 minutes, another every 12. Their common departures repeat every 84 minutes.\n\n**Calculating with large numbers:** computers split huge calculations into several small ones, each with its own remainder. In the end the result is put together with the remainder theorem.\n\n**Try it yourself:** somebody thinks of a number from 1 to 100 and tells you only the remainders with 3, 5 and 7. Multiply 70, 21 and 15 by the remainders, add and subtract 105 as often as possible.\n\n**A problem to think about:** show that there are three consecutive numbers of which the first is divisible by 4, the second by 9 and the third by 25. You need not calculate them.'
  },
  quiz: [
    {
      q: {
        de: 'Welche Zahl von 0 bis 34 hat bei 5 den Rest 1 und bei 7 den Rest 1?',
        zh: '0 到 34 中，哪些数除以 5 余 1，除以 7 也余 1？',
        en: 'Which number from 0 to 34 has remainder 1 with 5 and remainder 1 with 7?'
      },
      options: [{ de: 'nur die 1', zh: '只有 1', en: 'only 1' }, { de: '1 und 12', zh: '1 和 12', en: '1 and 12' }, { de: 'nur die 6', zh: '只有 6', en: 'only 6' }],
      answer: 0,
      explain: {
        de: 'Zu jedem Restpaar gehört dort genau eine Zahl, und 1 passt. Die nächste ist 36.',
        zh: '每对余数在这个范围内恰好对应一个数，而 1 符合。下一个是 36。',
        en: 'In that range exactly one number belongs to every pair of remainders, and 1 fits. The next is 36.'
      }
    },
    {
      q: {
        de: 'Welcher Baustein hat bei 4 den Rest 0 und bei 5 den Rest 1?',
        zh: '哪块积木除以 4 余 0，除以 5 余 1？',
        en: 'Which building block has remainder 0 with 4 and remainder 1 with 5?'
      },
      options: [{ de: '5', zh: '5', en: '5' }, { de: '21', zh: '21', en: '21' }, { de: '16', zh: '16', en: '16' }],
      answer: 2,
      explain: {
        de: '16 = 4 · 4 = 3 · 5 + 1. Die 21 hat bei 4 den Rest 1.',
        zh: '16 = 4 × 4 = 3 × 5 + 1。21 除以 4 余 1。',
        en: '16 = 4 · 4 = 3 · 5 + 1. The 21 has remainder 1 with 4.'
      }
    },
    {
      q: {
        de: 'Scheiben mit 6 und 10 Feldern: Wie viele der 60 Felder werden besucht?',
        zh: '圆盘有 6 格和 10 格：60 格中会走过多少格？',
        en: 'Discs with 6 and 10 fields: how many of the 60 fields are visited?'
      },
      options: [{ de: '60', zh: '60', en: '60' }, { de: '30', zh: '30', en: '30' }, { de: '16', zh: '16', en: '16' }],
      answer: 1,
      explain: { de: 'Das kleinste gemeinsame Vielfache von 6 und 10 ist 30.', zh: '6 和 10 的最小公倍数是 30。', en: 'The least common multiple of 6 and 10 is 30.' }
    }
  ],
  ledger: [
    { v: 15, calc: () => 3 * 5, note: '' },
    { v: 24, calc: () => 4 * 6, note: '' },
    { v: 35, calc: () => 5 * 7, note: '' },
    { v: 18, calc: () => 6 * 3, note: '' },
    { v: 70, calc: () => 2 * 35, note: '' },
    { v: 140, calc: () => 2 * 70, note: '' },
    { v: 63, calc: () => 3 * 21, note: '' },
    { v: 233, calc: () => 140 + 63 + 30, note: '' },
    { v: 105, calc: () => 3 * 5 * 7, note: '' },
    { v: 23, calc: () => 233 - 210, note: '' },
    { v: 34, calc: () => 10 + 24, note: '' },
    { v: 120, calc: () => 15 * 8, note: '' },
    { v: 84, calc: () => 7 * 12, note: '' },
    { v: 36, calc: () => 35 + 1, note: '' },
    { v: 60, calc: () => 6 * 10, note: '' }
  ]
});
