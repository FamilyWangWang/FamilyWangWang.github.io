/* MK-B02 · Wissen: Parität: eine Frage, zwei Antworten */
Lab.deep({
  id: 'MK-B02',
  lead: {
    de: 'Gerade oder ungerade: Mehr muss man oft nicht wissen, um zu beweisen, dass etwas unmöglich ist. Die Parität wirft fast alle Information weg und behält genau das Nötige.',
    zh: '奇数还是偶数：要证明某事不可能，往往知道这一点就够了。奇偶性几乎丢掉了所有信息，只留下最需要的。',
    en: 'Even or odd: often you need to know no more to prove that something is impossible. Parity throws away almost all information and keeps exactly what is needed.'
  },
  seen: {
    de: '<table><tr><th>Rechnung</th><th>Ergebnis</th></tr><tr><td>gerade + gerade</td><td>gerade</td></tr><tr><td>gerade + ungerade</td><td>ungerade</td></tr><tr><td>ungerade + ungerade</td><td>gerade</td></tr></table>\n\nSechs Becher ließen sich in drei Zügen aufrichten, sieben nie. Die Zahlen 1 bis 7 ergaben mit passenden Vorzeichen 0, die Zahlen 1 bis 6 höchstens fast: 1 oder −1.',
    zh: '<table><tr><th>计算</th><th>结果</th></tr><tr><td>偶 + 偶</td><td>偶</td></tr><tr><td>偶 + 奇</td><td>奇</td></tr><tr><td>奇 + 奇</td><td>偶</td></tr></table>\n\n六个杯子三步就能全部正放，七个永远不行。1 到 7 配上合适的正负号可以得 0，1 到 6 最多只能接近：1 或 −1。',
    en: '<table><tr><th>calculation</th><th>result</th></tr><tr><td>even + even</td><td>even</td></tr><tr><td>even + odd</td><td>odd</td></tr><tr><td>odd + odd</td><td>even</td></tr></table>\n\nSix cups could be set upright in three moves, seven never. With suitable signs the numbers 1 to 7 made 0, the numbers 1 to 6 only nearly: 1 or −1.'
  },
  why: {
    de: '**Warum ist ungerade + ungerade gerade?** Eine gerade Zahl ist ein Doppeltes, also 2m. Eine ungerade ist eins mehr, also 2m + 1. Addiert man zwei ungerade, erhält man 2m + 1 + 2n + 1 = 2(m + n + 1). Das ist wieder ein Doppeltes. Im Bild waren es die zwei einzelnen Würfel, die sich gefunden haben.\n\n**Warum ändern zwei Becher die Parität nicht?** Es gibt nur drei Fälle. Beide stehen auf dem Kopf: zwei aufrechte mehr. Beide stehen aufrecht: zwei weniger. Einer so, einer so: Es bleibt gleich. In jedem Fall ändert sich die Anzahl um etwas Gerades. Am Anfang sind 0 Becher aufrecht. Null ist gerade, also bleibt es für immer gerade.\n\n**Warum ändert ein Vorzeichen die Parität nicht?** Aus + 5 wird − 5. Das Ergebnis sinkt um 10. Allgemein ändert es sich um das Doppelte der Zahl. Alle Ergebnisse haben also dieselbe Parität wie die Summe mit lauter Pluszeichen.\n\n**Warum genügt die passende Parität nicht?** Ein Hindernis ist weg, aber es könnte andere geben. Bei 1 bis 7 ist die Summe 28. Man muss die Zahlen in zwei Gruppen mit je 14 teilen. Erst das Beispiel 1 + 2 + 4 + 7 = 14 und 3 + 5 + 6 = 14 beweist, dass es geht.\n\n**Wann denkt man an Parität?** Bei allem, was paarweise auftritt oder hin- und herspringt: umdrehen, ein- und ausschalten, zwei Farben im Wechsel, Hinweg und Rückweg. Auch das Wort „abwechselnd“ ist ein starkes Signal.\n\n**Ein Beispiel vom Gitter.** Eine Ameise läuft auf den Linien eines Karopapiers und kommt an ihren Startpunkt zurück. Ihr Weg hat immer eine gerade Länge. Denn zu jedem Kästchen nach rechts gehört eines nach links, zu jedem nach oben eines nach unten.\n\n**Musterlösung zu den sieben Bechern.** „Sei a die Anzahl der aufrechten Becher. Ein Zug dreht zwei Becher um. Dabei ändert sich a um + 2, um 0 oder um − 2. Also bleibt a gerade, wenn es gerade war. Am Anfang ist a = 0, gerade. Am Ziel wäre a = 7, ungerade. Das Ziel ist daher nicht erreichbar.“ Vier Sätze genügen. Lange Listen mit Versuchen sind dagegen kein Beweis.',
    zh: '**为什么奇数 + 奇数是偶数？** 偶数是某数的两倍，即 2m。奇数多一个，即 2m + 1。两个奇数相加：2m + 1 + 2n + 1 = 2(m + n + 1)，又是两倍。在图里，就是那两个单出来的方块凑成了一对。\n\n**为什么翻两个杯子不改变奇偶性？** 只有三种情况。两个都倒扣：正放的多两个。两个都正放：少两个。一正一倒：不变。无论哪种，数目都变化一个偶数。开始时有 0 个正放。零是偶数，所以永远是偶数。\n\n**为什么改变一个符号不影响奇偶性？** +5 变成 −5，结果减少 10。一般来说，变化量是这个数的两倍。所以所有结果都与全部取加号的总和奇偶性相同。\n\n**为什么奇偶性相符还不够？** 一个障碍没有了，但可能还有别的。1 到 7 的和是 28，要把这些数分成两组，每组 14。只有举出 1 + 2 + 4 + 7 = 14 和 3 + 5 + 6 = 14 这个例子，才证明做得到。\n\n**什么时候该想到奇偶性？** 凡是成对出现或来回跳变的：翻转、开关、两色交替、去程和回程。“轮流”“交替”这样的词也是强烈的信号。\n\n**方格纸上的例子。** 一只蚂蚁沿方格纸的线爬行，最后回到起点。它走过的长度总是偶数格。因为每向右一格，就有一格向左；每向上一格，就有一格向下。\n\n**七个杯子的标准解答。** “设 a 为正放杯子的个数。每一步翻两个杯子，a 变化 +2、0 或 −2。所以 a 原来是偶数，就一直是偶数。开始时 a = 0，偶数。目标是 a = 7，奇数。因此目标达不到。”几句话就够了。罗列一长串尝试则不是证明。',
    en: '**Why is odd + odd even?** An even number is a double, so 2m. An odd one is one more, so 2m + 1. Adding two odd ones gives 2m + 1 + 2n + 1 = 2(m + n + 1). That is a double again. In the picture it was the two single cubes that found each other.\n\n**Why do two cups not change the parity?** There are only three cases. Both stand upside down: two more upright. Both stand upright: two fewer. One of each: it stays the same. In every case the number changes by something even. At the start 0 cups are upright. Zero is even, so it stays even for ever.\n\n**Why does a sign not change the parity?** + 5 becomes − 5. The result falls by 10. In general it changes by twice the number. So all results have the same parity as the sum with only plus signs.\n\n**Why is fitting parity not enough?** One obstacle is gone, but there could be others. For 1 to 7 the sum is 28. You have to split the numbers into two groups of 14 each. Only the example 1 + 2 + 4 + 7 = 14 and 3 + 5 + 6 = 14 proves that it works.\n\n**When do you think of parity?** With everything that comes in pairs or jumps back and forth: turning over, switching on and off, two colours in turn, the way there and the way back. The word “alternately” is a strong signal too.\n\n**An example on a grid.** An ant walks along the lines of squared paper and returns to its starting point. Its path always has an even length. For each square to the right there is one to the left, for each one up there is one down.\n\n**Model solution for the seven cups.** “Let a be the number of upright cups. A move turns over two cups. This changes a by + 2, by 0 or by − 2. So a stays even if it was even. At the start a = 0, even. At the goal a would be 7, odd. So the goal cannot be reached.” Four sentences are enough. Long lists of tries, in contrast, are no proof.'
  },
  formula: {
    intro: { de: 'Gerade und ungerade Zahlen schreibt man so:', zh: '偶数和奇数可以这样写：', en: 'Even and odd numbers are written like this:' },
    eq: { de: 'gerade: 2m, ungerade: 2m + 1', zh: '偶数：2m，奇数：2m + 1', en: 'even: 2m, odd: 2m + 1' },
    read: {
      de: 'Gerade heißt: ein Doppeltes. Ungerade heißt: ein Doppeltes plus eins.',
      zh: '偶数：某数的两倍。奇数：某数的两倍加一。',
      en: 'Even means: a double. Odd means: a double plus one.'
    },
    symbols: [['m', { de: 'irgendeine ganze Zahl', zh: '任意整数', en: 'any whole number' }]],
    example: {
      de: '11 = 2 · 5 + 1 ist ungerade. Auch 0 = 2 · 0 ist eine gerade Zahl.',
      zh: '11 = 2 × 5 + 1 是奇数。0 = 2 × 0 也是偶数。',
      en: '11 = 2 · 5 + 1 is odd. And 0 = 2 · 0 is an even number.'
    },
    deeper: {
      de: 'Beim Malnehmen gilt: Ein Produkt ist nur dann ungerade, wenn **alle** Faktoren ungerade sind. Darum ist von zwei aufeinanderfolgenden Zahlen das Produkt immer gerade, denn eine der beiden ist gerade.',
      zh: '乘法的规律：只有当**所有**因数都是奇数时，积才是奇数。所以两个相邻整数的积总是偶数，因为其中必有一个偶数。',
      en: 'For multiplication: a product is odd only if **all** factors are odd. So the product of two consecutive numbers is always even, because one of the two is even.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Null ist weder gerade noch ungerade.“', zh: '“零既不是偶数也不是奇数。”', en: '“Zero is neither even nor odd.”' },
      fix: {
        de: 'Null ist gerade, denn 0 = 2 · 0. Beim Becherspiel ist genau das wichtig.',
        zh: '零是偶数，因为 0 = 2 × 0。在翻杯子游戏里，这一点正是关键。',
        en: 'Zero is even, because 0 = 2 · 0. In the cup game exactly this matters.'
      }
    },
    {
      claim: { de: '„Ich habe es 50-mal versucht, also geht es nicht.“', zh: '“我试了 50 次，所以做不到。”', en: '“I have tried 50 times, so it does not work.”' },
      fix: {
        de: 'Vielleicht kommt die Lösung beim 51. Versuch. Unmöglichkeit zeigt nur ein Grund, der für alle Versuche gilt.',
        zh: '说不定第 51 次就成功了。要说明不可能，必须有对所有尝试都成立的理由。',
        en: 'Perhaps the solution comes on the 51st try. Impossibility is only shown by a reason that holds for all tries.'
      }
    },
    {
      claim: { de: '„Die Parität stimmt, also geht es.“', zh: '“奇偶性对上了，所以做得到。”', en: '“The parity fits, so it works.”' },
      fix: {
        de: 'Sie schließt nur nichts aus. Ein Beispiel muss noch dazu.',
        zh: '它只说明没有被排除，还需要举出一个例子。',
        en: 'It merely rules nothing out. An example still has to be added.'
      }
    }
  ],
  life: {
    de: '**Lichtschalter im Treppenhaus:** Zwei Schalter für eine Lampe. Ob sie brennt, hängt nur davon ab, ob insgesamt gerade oder ungerade oft geschaltet wurde.\n\n**Prüfbit:** Computer hängen an eine Folge aus Nullen und Einsen eine weitere Ziffer, sodass die Zahl der Einsen gerade wird. Kippt unterwegs eine Ziffer, fällt es auf.\n\n**Zum Ausprobieren:** Lege 7 Münzen mit Zahl nach oben. Drehe zweimal nacheinander je zwei beliebige um, während du wegsiehst. Ein Freund deckt eine zu. Aus der Parität der sichtbaren Zahlen kannst du sagen, was darunter liegt.\n\n**Aufgabe zum Weiterdenken:** 25 Kinder sitzen auf den Feldern eines Bretts mit 5 · 5 Plätzen. Jedes soll auf einen direkt benachbarten Platz wechseln, sodass wieder alle sitzen. Geht das? (Tipp: Färbe das Brett wie ein Schachbrett.)',
    zh: '**楼道的灯开关：** 两个开关控制一盏灯。灯亮不亮，只取决于总共按了奇数次还是偶数次。\n\n**校验位：** 计算机在一串 0 和 1 后面再加一位，使 1 的个数为偶数。途中有一位出错，就会被发现。\n\n**动手试试：** 把 7 枚硬币都数字朝上。你转过头，请朋友连续两次、每次任意翻两枚，再遮住一枚。根据看得见的数字面个数的奇偶，你就能说出遮住的是哪一面。\n\n**思考题：** 25 个孩子坐在 5 × 5 的座位上。每人都要换到直接相邻的座位，之后仍然每个座位一人。做得到吗？（提示：像国际象棋棋盘那样给座位染色。）',
    en: '**Light switches on the stairs:** two switches for one lamp. Whether it is on depends only on whether the switches have been pressed an even or an odd number of times in total.\n\n**Parity bit:** computers add another digit to a sequence of zeros and ones so that the number of ones becomes even. If a digit flips on the way, it is noticed.\n\n**Try it out:** lay 7 coins with tails up. While you look away, a friend turns over any two, then again any two, and covers one coin. From the parity of the visible tails you can say what lies underneath.\n\n**A problem to think about:** 25 children sit on the squares of a board with 5 · 5 places. Each is to move to a directly neighbouring place so that all are seated again. Is that possible? (Hint: colour the board like a chessboard.)'
  },
  quiz: [
    {
      q: {
        de: 'Das Produkt von fünf ganzen Zahlen ist ungerade. Was gilt für ihre Summe?',
        zh: '五个整数的积是奇数。它们的和怎样？',
        en: 'The product of five whole numbers is odd. What is true of their sum?'
      },
      options: [
        { de: 'Sie ist ungerade.', zh: '是奇数。', en: 'It is odd.' },
        { de: 'Sie ist gerade.', zh: '是偶数。', en: 'It is even.' },
        { de: 'Beides kommt vor.', zh: '两种都可能。', en: 'Both can happen.' }
      ],
      answer: 0,
      explain: {
        de: 'Alle fünf müssen ungerade sein, und fünf ungerade Zahlen haben eine ungerade Summe.',
        zh: '五个数都必须是奇数，五个奇数之和是奇数。',
        en: 'All five must be odd, and five odd numbers have an odd sum.'
      }
    },
    {
      q: {
        de: 'Die Zahlen 1 bis 8 bekommen + oder −. Welche Ergebnisse sind nach der Parität **nicht ausgeschlossen**?',
        zh: '1 到 8 各加 + 或 −。从奇偶性看，哪些结果**没有被排除**？',
        en: 'The numbers 1 to 8 get + or −. Which results are **not ruled out** by parity?'
      },
      options: [
        { de: 'nur die ungeraden', zh: '只有奇数', en: 'only the odd ones' },
        { de: 'nur die geraden', zh: '只有偶数', en: 'only the even ones' },
        { de: 'alle', zh: '全部', en: 'all' }
      ],
      answer: 1,
      explain: { de: '1 + 2 + … + 8 = 36 ist gerade.', zh: '1 + 2 + … + 8 = 36 是偶数。', en: '1 + 2 + … + 8 = 36 is even.' }
    },
    {
      q: {
        de: 'Neun Becher stehen auf dem Kopf, in jedem Zug werden genau **vier** umgedreht. Können alle aufrecht stehen?',
        zh: '九个倒扣的杯子，每步正好翻**四个**。能全部正放吗？',
        en: 'Nine cups stand upside down, exactly **four** are turned in every move. Can all stand upright?'
      },
      options: [
        { de: 'ja, nach 3 Zügen', zh: '能，3 步', en: 'yes, after 3 moves' },
        { de: 'ja, nach 9 Zügen', zh: '能，9 步', en: 'yes, after 9 moves' },
        { de: 'nein', zh: '不能', en: 'no' }
      ],
      answer: 2,
      explain: {
        de: 'Vier Becher ändern die Anzahl der aufrechten immer um etwas Gerades. 9 ist ungerade.',
        zh: '翻四个杯子，正放的个数总是变化偶数。9 是奇数。',
        en: 'Four cups always change the number of upright ones by something even. 9 is odd.'
      }
    }
  ],
  ledger: [
    { v: 28, calc: () => 7 * 8 / 2, note: '' },
    { v: 14, calc: () => 1 + 2 + 4 + 7, note: '' },
    { v: 14, calc: () => 3 + 5 + 6, note: '' },
    { v: 36, calc: () => 8 * 9 / 2, note: '' },
    { v: 11, calc: () => 2 * 5 + 1, note: '' }
  ]
});
