/* MK-B36 · Wissen: Zählen Stelle für Stelle: Produktregel, Gegenteil, Fälle */
Lab.deep({
  id: 'MK-B36',
  lead: {
    de: 'Niemand schreibt 27 216 Zahlen auf, um sie zu zählen. Drei Werkzeuge genügen: malnehmen, das Gegenteil abziehen und in Fälle zerlegen. Die Kunst ist, das richtige zu wählen.',
    zh: '没有人会为了计数而写下 27 216 个数。三件工具就够了：相乘、减去反面、分情况。难点在于选对工具。',
    en: 'Nobody writes down 27,216 numbers in order to count them. Three tools are enough: multiplying, subtracting the opposite, and splitting into cases. The art is to choose the right one.'
  },
  seen: {
    de: '<table><tr><th>dreistellige Zahlen</th><th>Rechnung</th><th>Anzahl</th></tr><tr><td>alle</td><td>9 · 10 · 10</td><td>900</td></tr><tr><td>drei verschiedene Ziffern</td><td>9 · 9 · 8</td><td>648</td></tr><tr><td>keine 7</td><td>8 · 9 · 9</td><td>648</td></tr><tr><td>mindestens eine 7</td><td>900 − 648</td><td>252</td></tr><tr><td>verschieden und gerade</td><td>5 · 40 + 4 · 32</td><td>328</td></tr></table>',
    zh: '<table><tr><th>三位数</th><th>算法</th><th>个数</th></tr><tr><td>全部</td><td>9 · 10 · 10</td><td>900</td></tr><tr><td>三个数字互不相同</td><td>9 · 9 · 8</td><td>648</td></tr><tr><td>没有 7</td><td>8 · 9 · 9</td><td>648</td></tr><tr><td>至少有一个 7</td><td>900 − 648</td><td>252</td></tr><tr><td>互不相同且为偶数</td><td>5 · 40 + 4 · 32</td><td>328</td></tr></table>',
    en: '<table><tr><th>three-digit numbers</th><th>calculation</th><th>number</th></tr><tr><td>all</td><td>9 · 10 · 10</td><td>900</td></tr><tr><td>three different digits</td><td>9 · 9 · 8</td><td>648</td></tr><tr><td>no 7</td><td>8 · 9 · 9</td><td>648</td></tr><tr><td>at least one 7</td><td>900 − 648</td><td>252</td></tr><tr><td>different and even</td><td>5 · 40 + 4 · 32</td><td>328</td></tr></table>'
  },
  why: {
    de: '**Warum darf man malnehmen?** Zu jeder der 9 Hunderterziffern gehören gleich viele Zehnerziffern, und zu jedem dieser Paare gleich viele Einer. Im Würfel sind das Schichten, Reihen und einzelne Steine. Entscheidend ist, dass die **Anzahl** der Möglichkeiten immer gleich ist. Welche Ziffern es sind, darf sich ändern.\n\n**Warum sind es bei verschiedenen Ziffern 9 · 9 · 8 und nicht 9 · 8 · 7?** An der ersten Stelle fehlt die 0. An der zweiten ist die benutzte Ziffer verboten, dafür darf die 0 jetzt mitspielen. Es bleiben wieder 9. An der dritten Stelle sind zwei Ziffern verbraucht, also bleiben 8.\n\n**Warum ist das Gegenteil bei „mindestens“ so praktisch?** „Mindestens eine 7“ umfasst sieben verschiedene Lagen: eine, zwei oder drei Siebenen an wechselnden Stellen. „Keine 7“ ist dagegen nur ein einziger Fall. Zusammen ergeben beide genau alle 900 Zahlen.\n\n**Warum scheitert die Produktregel bei den geraden Zahlen?** Beginnt die Zahl mit 1, gibt es fünf gerade Einerziffern. Beginnt sie mit 2, sind es nur vier, denn die 2 ist verbraucht. Die Anzahl hängt also von der vorigen Wahl ab. Dann zerlegt man in Fälle, in denen die Regel wieder gilt, und **addiert**.\n\n**Warum sollte man mit der strengsten Stelle beginnen?** Bei geraden Zahlen ist die Einerstelle am stärksten eingeschränkt. Man kann auch so zählen: Endet die Zahl auf 0, bleiben 9 · 8 = 72 Möglichkeiten. Endet sie auf 2, 4, 6 oder 8, bleiben vorn 8 (ohne 0 und ohne die Endziffer) und in der Mitte 8, also 4 · 8 · 8 = 256. Zusammen sind es wieder 328. Zwei Wege mit demselben Ergebnis sind die beste Probe.\n\n**Musterlösung: mindestens zwei gleiche.** „Wie viele vierstellige Zahlen haben mindestens zwei gleiche Ziffern? Es gibt 9000 vierstellige Zahlen. Lauter verschiedene Ziffern haben 9 · 9 · 8 · 7 = 4536 von ihnen. Alle übrigen haben mindestens zwei gleiche Ziffern. Das sind 9000 − 4536 = 4464.“\n\nDer kürzeste Weg führt hier über das Gegenteil. Wer direkt zählt, muss Paare, Doppelpaare, Drillinge und Vierlinge einzeln behandeln.',
    zh: '**为什么可以相乘？** 9 个百位数字中的每一个，都对应同样多的十位数字；每一对又对应同样多的个位数字。在方块图里就是层、行和单个小方块。关键是选择的**个数**总是相同，至于是哪些数字，可以不同。\n\n**为什么数字互不相同时是 9 × 9 × 8，而不是 9 × 8 × 7？** 第一位不能用 0。第二位不能用已经用过的数字，但现在可以用 0，所以还是 9 个。第三位已经用掉两个数字，剩 8 个。\n\n**为什么遇到“至少”时，数反面这么方便？** “至少一个 7”包含七种不同情况：一个、两个或三个 7，位置各不相同。而“没有 7”只有一种情况。两者合起来恰好是全部 900 个数。\n\n**为什么数偶数时乘法规则行不通？** 以 1 开头时，个位有五个偶数可选。以 2 开头时只有四个，因为 2 已经用掉。选择的个数取决于前面选了什么。这时要分成几种情况，在每种情况里规则又成立，然后**相加**。\n\n**为什么要从限制最严的位开始？** 数偶数时，个位的限制最严。也可以这样数：以 0 结尾，有 9 × 8 = 72 种。以 2、4、6、8 结尾，最高位有 8 种（不能是 0，也不能是末位数字），中间有 8 种，共 4 × 8 × 8 = 256。合起来又是 328。两种方法得到同样的结果，是最好的验算。\n\n**标准解答：至少两个相同。** “有多少个四位数至少有两个相同的数字？四位数共 9000 个。其中数字互不相同的有 9 × 9 × 8 × 7 = 4536 个。其余的都至少有两个相同的数字，共 9000 − 4536 = 4464 个。”\n\n这里最短的路是数反面。直接数的话，要分别处理一对、两对、三个相同和四个相同。',
    en: '**Why may we multiply?** Equally many tens digits belong to each of the 9 hundreds digits, and equally many ones to each of these pairs. In the cube these are layers, rows and single bricks. What matters is that the **number** of choices is always the same. Which digits they are may change.\n\n**Why is it 9 · 9 · 8 for different digits and not 9 · 8 · 7?** In the first place the 0 is missing. In the second the digit already used is forbidden, but the 0 may now join in. So 9 remain again. In the third place two digits are used up, so 8 remain.\n\n**Why is the opposite so handy with “at least”?** “At least one 7” covers seven different situations: one, two or three sevens in changing places. “No 7”, on the other hand, is a single case. Together both give exactly all 900 numbers.\n\n**Why does the product rule fail for the even numbers?** If the number begins with 1, there are five even ones digits. If it begins with 2, there are only four, because the 2 is used up. So the number of choices depends on the earlier choice. Then you split into cases in which the rule holds again, and **add**.\n\n**Why should you begin with the strictest place?** For even numbers the ones place is restricted most strongly. You can also count like this: if the number ends in 0, 9 · 8 = 72 choices remain. If it ends in 2, 4, 6 or 8, there are 8 in front (without 0 and without the last digit) and 8 in the middle, so 4 · 8 · 8 = 256. Together it is 328 again. Two ways with the same result are the best check.\n\n**Model solution: at least two equal.** “How many four-digit numbers have at least two equal digits? There are 9000 four-digit numbers. 9 · 9 · 8 · 7 = 4536 of them have only different digits. All the others have at least two equal digits. That is 9000 − 4536 = 4464.”\n\nThe shortest way here is the opposite. If you count directly, you must treat pairs, double pairs, triples and quadruples one by one.'
  },
  formula: {
    intro: {
      de: 'Gibt es an den Stellen nacheinander n₁, n₂, … , nₖ Möglichkeiten, unabhängig von der vorigen Wahl, so gilt:',
      zh: '各位依次有 n₁，n₂，…，nₖ 种选择，而且个数与前面的选择无关，那么：',
      en: 'If there are n₁, n₂, … , nₖ choices at the places one after another, whatever was chosen before, then:'
    },
    eq: { de: 'Anzahl = n₁ · n₂ · … · nₖ', zh: '个数 = n₁ × n₂ × … × nₖ', en: 'number = n₁ · n₂ · … · nₖ' },
    read: {
      de: 'Nacheinander wählen heißt malnehmen, getrennte Fälle heißt addieren.',
      zh: '先后选择用乘法，分开的情况用加法。',
      en: 'Choosing one after another means multiplying, separate cases mean adding.'
    },
    symbols: [['n₁, n₂, … , nₖ', { de: 'Zahl der Möglichkeiten an jeder Stelle', zh: '每一位的选择个数', en: 'number of choices at each place' }]],
    example: { de: 'Ungerade vierstellige Zahlen: 9 · 10 · 10 · 5 = 4500.', zh: '四位奇数：9 × 10 × 10 × 5 = 4500。', en: 'Odd four-digit numbers: 9 · 10 · 10 · 5 = 4500.' }
  },
  mistakes: [
    {
      claim: { de: '„Es gibt 10 · 10 · 10 dreistellige Zahlen.“', zh: '“三位数有 10 × 10 × 10 个。”', en: '“There are 10 · 10 · 10 three-digit numbers.”' },
      fix: {
        de: 'Vorn darf keine 0 stehen, sonst wäre 042 dreistellig. Bei einem Zahlenschloss mit drei Rädern stimmt die 1000 dagegen.',
        zh: '最前面不能是 0，否则 042 就成了三位数。但三个转轮的密码锁确实有 1000 种。',
        en: 'There must be no 0 in front, otherwise 042 would be a three-digit number. For a lock with three wheels, on the other hand, 1000 is right.'
      }
    },
    {
      claim: { de: '„Mindestens eine 7: 100 + 90 + 90 = 280.“', zh: '“至少一个 7：100 + 90 + 90 = 280。”', en: '“At least one 7: 100 + 90 + 90 = 280.”' },
      fix: {
        de: 'Zahlen wie 707 sind dabei doppelt gezählt, 777 sogar dreifach. Richtig sind 252.',
        zh: '像 707 这样的数算了两次，777 甚至算了三次。正确的是 252。',
        en: 'Numbers such as 707 are counted twice here, 777 even three times. The right result is 252.'
      }
    },
    {
      claim: { de: '„Verschiedene Ziffern und gerade: die Hälfte von 648.“', zh: '“互不相同又是偶数：648 的一半。”', en: '“Different digits and even: half of 648.”' },
      fix: {
        de: 'Die 0 zerstört die Gleichheit, denn sie ist gerade und darf nicht vorn stehen. Es sind 328, nicht 324.',
        zh: '0 打破了对等：它是偶数，又不能放在最前面。应该是 328，不是 324。',
        en: 'The 0 destroys the balance, because it is even and must not stand in front. There are 328, not 324.'
      }
    }
  ],
  life: {
    de: '**Passwörter:** Ein Zeichen mehr vervielfacht die Zahl der Möglichkeiten, ein Sonderzeichen vergrößert nur einen Faktor. Darum ist ein langes Passwort meist besser als ein kurzes kompliziertes.\n\n**Kennzeichen:** Aus der Zahl der Buchstaben und Ziffern berechnet eine Stadt, für wie viele Autos ihre Nummernschilder reichen.\n\n**Siegertreppchen:** Bei 8 Läuferinnen gibt es für Gold, Silber und Bronze 8 · 7 · 6 = 336 mögliche Ergebnisse. Auch hier schrumpft die Auswahl bei jedem Schritt um eins.\n\n**Aufgabe zum Weiterdenken:** Wie viele dreistellige Zahlen haben eine gerade Quersumme? Überlege, was die Einerziffer bewirkt, wenn die ersten beiden Ziffern schon feststehen.',
    zh: '**密码：** 多一位，可能性就成倍增加；多一种特殊符号，只是让其中一个因数变大。所以长密码通常比短而复杂的密码好。\n\n**车牌：** 城市根据字母和数字的个数，算出车牌够多少辆车用。\n\n**领奖台：** 8 名选手争夺金、银、铜牌，有 8 × 7 × 6 = 336 种可能的结果。这里每一步的选择也都少一个。\n\n**思考题：** 有多少个三位数的数字之和是偶数？想一想，前两位确定以后，个位起什么作用。',
    en: '**Passwords:** one more character multiplies the number of possibilities, a special character only enlarges one factor. That is why a long password is usually better than a short complicated one.\n\n**Number plates:** from the number of letters and digits a city calculates for how many cars its plates are enough.\n\n**The podium:** with 8 runners there are 8 · 7 · 6 = 336 possible results for gold, silver and bronze. Here too the choice shrinks by one at every step.\n\n**A problem to think about:** how many three-digit numbers have an even digit sum? Think about what the ones digit does when the first two digits are already fixed.'
  },
  quiz: [
    {
      q: { de: 'Wie viele dreistellige Zahlen haben nur gerade Ziffern?', zh: '有多少个三位数的数字全是偶数？', en: 'How many three-digit numbers have only even digits?' },
      options: [{ de: '125', zh: '125', en: '125' }, { de: '100', zh: '100', en: '100' }, { de: '64', zh: '64', en: '64' }],
      answer: 1,
      explain: {
        de: 'Vorn 2, 4, 6, 8, danach je fünf: 4 · 5 · 5 = 100.',
        zh: '最高位是 2、4、6、8，后面各有五种：4 × 5 × 5 = 100。',
        en: '2, 4, 6, 8 in front, then five each: 4 · 5 · 5 = 100.'
      }
    },
    {
      q: { de: 'Wann muss man Fälle unterscheiden?', zh: '什么时候必须分情况？', en: 'When do you have to distinguish cases?' },
      options: [
        { de: 'immer, wenn die Zahl mehr als drei Stellen hat', zh: '只要超过三位数', en: 'always when the number has more than three places' },
        { de: 'nie, die Produktregel gilt immer', zh: '从不需要，乘法规则总成立', en: 'never, the product rule always holds' },
        { de: 'wenn die Zahl der Möglichkeiten von der vorigen Wahl abhängt', zh: '当选择的个数取决于前面的选择时', en: 'when the number of choices depends on the earlier choice' }
      ],
      answer: 2,
      explain: { de: 'In jedem Fall für sich gilt die Produktregel dann wieder.', zh: '在每种情况内部，乘法规则又成立。', en: 'Within each case the product rule then holds again.' }
    },
    {
      q: { de: 'Wie viele zweistellige Zahlen enthalten mindestens eine 5?', zh: '有多少个两位数至少含有一个 5？', en: 'How many two-digit numbers contain at least one 5?' },
      options: [{ de: '18', zh: '18', en: '18' }, { de: '19', zh: '19', en: '19' }, { de: '20', zh: '20', en: '20' }],
      answer: 0,
      explain: { de: '90 − 8 · 9 = 18. Die 55 zählt nur einmal.', zh: '90 − 8 × 9 = 18。55 只算一次。', en: '90 − 8 · 9 = 18. 55 counts only once.' }
    }
  ],
  ledger: [
    { v: 27216, calc: () => 9 * 9 * 8 * 7 * 6, note: '' },
    { v: 900, calc: () => 9 * 10 * 10, note: '' },
    { v: 648, calc: () => 9 * 9 * 8, note: '' },
    { v: 252, calc: () => 900 - 648, note: '' },
    { v: 328, calc: () => 5 * 40 + 4 * 32, note: '' },
    { v: 72, calc: () => 9 * 8, note: '' },
    { v: 256, calc: () => 4 * 8 * 8, note: '' },
    { v: 4536, calc: () => 9 * 9 * 8 * 7, note: '' },
    { v: 4464, calc: () => 9000 - 4536, note: '' },
    { v: 4500, calc: () => 9 * 10 * 10 * 5, note: '' },
    { v: 336, calc: () => 8 * 7 * 6, note: '' },
    { v: 280, calc: () => 100 + 90 + 90, note: '' },
    { v: 324, calc: () => 648 / 2, note: '' },
    { v: 18, calc: () => 90 - 72, note: '' },
    { v: 1000, calc: () => 10 * 10 * 10, note: '' },
    { v: 100, calc: () => 4 * 5 * 5, note: '' }
  ]
});
