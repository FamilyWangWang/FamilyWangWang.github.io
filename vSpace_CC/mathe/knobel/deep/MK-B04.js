/* MK-B04 · Wissen: Invarianten: der ruhende Punkt im Durcheinander */
Lab.deep({
  id: 'MK-B04',
  lead: {
    de: 'Tausende Zugfolgen sind möglich, und doch kann man sie alle auf einmal ausschließen. Man sucht dazu etwas, das kein einziger Zug verändert.',
    zh: '可能的走法成千上万，却能一下子全部排除。办法是找到一个任何一步都改变不了的量。',
    en: 'Thousands of sequences of moves are possible, and yet all of them can be ruled out at once. For this you look for something that not a single move changes.'
  },
  seen: {
    de: '<table><tr><th>Insel</th><th>Start</th><th>Reste bei 3</th><th>alle gleich?</th></tr><tr><td>A</td><td>3, 4, 7</td><td>0, 1, 1</td><td>ja</td></tr><tr><td>B</td><td>3, 4, 5</td><td>0, 1, 2</td><td>nein</td></tr></table>\n\nAn der Tafel mit 1 bis 6 blieb am Ende 1, 3 oder 5 übrig. Eine gerade Zahl kam nie heraus.',
    zh: '<table><tr><th>岛</th><th>开始</th><th>除以 3 的余数</th><th>能全部同色？</th></tr><tr><td>A</td><td>3、4、7</td><td>0、1、1</td><td>能</td></tr><tr><td>B</td><td>3、4、5</td><td>0、1、2</td><td>不能</td></tr></table>\n\n黑板上写 1 到 6 时，最后剩下的是 1、3 或 5，从来不是偶数。',
    en: '<table><tr><th>island</th><th>start</th><th>remainders for 3</th><th>all the same?</th></tr><tr><td>A</td><td>3, 4, 7</td><td>0, 1, 1</td><td>yes</td></tr><tr><td>B</td><td>3, 4, 5</td><td>0, 1, 2</td><td>no</td></tr></table>\n\nOn the board with 1 to 6 what remained at the end was 1, 3 or 5. An even number never came out.'
  },
  why: {
    de: '**Was passiert bei einem Treffen?** Zwei Farben verlieren je ein Tier, die dritte gewinnt zwei. Die Anzahlen ändern sich also um − 1, − 1 und + 2. Der **Unterschied** zweier Farben ändert sich um 0 oder um 3: Zwischen den beiden Verlierern bleibt er gleich, zwischen Gewinner und Verlierer wächst oder schrumpft er um 3.\n\n**Warum sind Reste hier das richtige Werkzeug?** Ein Unterschied, der sich nur in Dreierschritten ändert, behält seinen Rest beim Teilen durch 3. Auf Insel B sind die Unterschiede 1, 1 und 2. Keiner davon ist durch 3 teilbar, und keiner wird es je sein.\n\n**Was müsste am Ziel gelten?** Wenn alle Tiere eine Farbe haben, sind die beiden anderen Anzahlen 0 und 0. Ihr Unterschied ist 0, also durch 3 teilbar. Genau das ist auf Insel B unerreichbar.\n\n**Warum klappt es auf Insel A?** 7 und 4 unterscheiden sich um 3. Ein Treffen von Rot und Blau macht daraus 6 und 6. Danach treffen sich sechsmal Grün und Blau, bis beide Farben verschwunden sind. Rot hat dann 2 + 6 · 2 = 14 Tiere.\n\n**Warum bleibt die Summe an der Tafel in ihrer Parität?** Aus a und b, mit a größer oder gleich b, wird a − b. Die Summe aller Zahlen sinkt von a + b auf a − b, also um 2b. Das ist gerade. Aus 21 kann daher nie eine gerade Zahl werden.\n\n**Invariante oder Monovariante?** Manchmal bleibt eine Größe nicht gleich, sondern wird **immer kleiner**. An der Tafel sinkt mit jedem Zug die Anzahl der Zahlen um 1. Deshalb endet das Spiel sicher, hier nach fünf Zügen. Solche Größen zeigen, dass etwas aufhören muss. Invarianten zeigen, wo es **nicht** aufhören kann.\n\n**Musterlösung zu Insel B.** „Ich betrachte die Anzahlen r, g, b und ihre Reste beim Teilen durch 3. Bei jedem Treffen sinken alle drei Reste um 1 (nach 0 kommt 2), denn + 2 und − 1 haben dieselbe Wirkung auf den Rest. Am Anfang sind die Reste 0, 1, 2, also alle verschieden. Sie bleiben verschieden. Am Ziel wären zwei Anzahlen 0, und ihre Reste wären gleich. Widerspruch.“',
    zh: '**一次相遇会发生什么？** 两种颜色各少一只，第三种多两只。数目变化是 −1、−1、+2。两种颜色的**差**变化 0 或 3：两个减少的颜色之间，差不变；增加的与减少的之间，差增减 3。\n\n**为什么余数是合适的工具？** 一个量如果只按 3 增减，它除以 3 的余数就不变。B 岛上三个差是 1、1、2，没有一个能被 3 整除，以后也永远不能。\n\n**达到目标时必须怎样？** 如果所有变色龙同色，另外两种的数目就是 0 和 0，差为 0，能被 3 整除。这在 B 岛恰恰达不到。\n\n**为什么 A 岛可以？** 7 和 4 相差 3。红蓝相遇一次，就变成 6 和 6。然后绿蓝相遇六次，两种颜色都消失。这时红色有 2 + 6 × 2 = 14 只。\n\n**黑板上总和的奇偶性为什么不变？** a 和 b（a 不小于 b）换成 a − b。总和由 a + b 变为 a − b，减少 2b，是偶数。所以从 21 出发，永远得不到偶数。\n\n**不变量还是单调量？** 有时某个量并非不变，而是**越来越小**。黑板上每走一步，数的个数就少 1。所以游戏一定会结束，这里是五步之后。这样的量说明事情必定会停下来；不变量则说明它**不能**停在哪里。\n\n**B 岛的标准解答。** “考虑数目 r、g、b 除以 3 的余数。每次相遇，三个余数都减 1（0 之后是 2），因为 +2 和 −1 对余数的作用相同。开始时余数是 0、1、2，互不相同，所以一直互不相同。若达到目标，有两个数目为 0，余数相同。矛盾。”',
    en: '**What happens in a meeting?** Two colours lose one animal each, the third gains two. So the numbers change by − 1, − 1 and + 2. The **difference** of two colours changes by 0 or by 3: between the two losers it stays the same, between winner and loser it grows or shrinks by 3.\n\n**Why are remainders the right tool here?** A difference that only changes in steps of three keeps its remainder on division by 3. On island B the differences are 1, 1 and 2. None of them is divisible by 3, and none ever will be.\n\n**What would have to hold at the goal?** If all animals have one colour, the two other numbers are 0 and 0. Their difference is 0, so divisible by 3. Exactly this cannot be reached on island B.\n\n**Why does it work on island A?** 7 and 4 differ by 3. One meeting of red and blue turns this into 6 and 6. After that green and blue meet six times until both colours have vanished. Red then has 2 + 6 · 2 = 14 animals.\n\n**Why does the sum on the board keep its parity?** From a and b, with a greater than or equal to b, comes a − b. The sum of all numbers falls from a + b to a − b, so by 2b. That is even. So 21 can never become an even number.\n\n**Invariant or monovariant?** Sometimes a quantity does not stay the same but gets **smaller and smaller**. On the board the number of numbers falls by 1 with each move. So the game certainly ends, here after five moves. Such quantities show that something must stop. Invariants show where it can **not** stop.\n\n**Model solution for island B.** “I look at the numbers r, g, b and their remainders on division by 3. In every meeting all three remainders fall by 1 (after 0 comes 2), because + 2 and − 1 have the same effect on the remainder. At the start the remainders are 0, 1, 2, so all different. They stay different. At the goal two numbers would be 0, and their remainders would be equal. Contradiction.”'
  },
  formula: {
    intro: { de: 'Wirkung eines Treffens auf die Anzahlen:', zh: '一次相遇对数目的作用：', en: 'Effect of a meeting on the numbers:' },
    eq: '(r, g, b) → (r − 1, g − 1, b + 2)',
    read: { de: 'Zwei Farben verlieren ein Tier, die dritte bekommt beide.', zh: '两种颜色各少一只，第三种得到这两只。', en: 'Two colours lose one animal, the third gets both.' },
    symbols: [['r, g, b', { de: 'Anzahl der roten, grünen, blauen Tiere', zh: '红、绿、蓝变色龙的数目', en: 'number of red, green, blue animals' }]],
    example: {
      de: 'Aus (3, 4, 7) wird, wenn sich Rot und Blau treffen, (2, 6, 6).',
      zh: '(3, 4, 7) 中红蓝相遇，得到 (2, 6, 6)。',
      en: 'When red and blue meet, (3, 4, 7) becomes (2, 6, 6).'
    },
    deeper: {
      de: 'Allgemein können genau dann alle gleich werden, wenn mindestens zwei der drei Anzahlen denselben Rest beim Teilen durch 3 haben. Den Rückweg beweist man durch Angleichen: Ein Unterschied von 3 verschwindet mit einem passenden Treffen. Fehlt dafür gerade die dritte Farbe, lässt man zuerst die beiden anderen aufeinandertreffen. Nur wenn am Anfang schon alle gleich sind, ist gar nichts zu tun.',
      zh: '一般地：当且仅当三个数目中至少有两个除以 3 余数相同时，才能全部同色。反方向用“拉平”来证明：一次合适的相遇可以消去 3 的差。如果恰好缺第三种颜色，就先让另外两种相遇。如果一开始就全部同色，那就什么也不用做。',
      en: 'In general all can become the same exactly when at least two of the three numbers leave the same remainder on division by 3. The way back is proved by levelling: a difference of 3 disappears with one suitable meeting. If the third colour is missing for this, you first let the other two meet. Only if all are the same from the start is there nothing to do at all.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Auf Insel B muss man es nur lange genug versuchen.“', zh: '“B 岛只要试得够久就行。”', en: '“On island B you only have to try long enough.”' },
      fix: {
        de: 'Kein Zug ändert die Verschiedenheit der Reste, auch der tausendste nicht.',
        zh: '没有任何一步能改变余数互不相同这一点，第一千步也不行。',
        en: 'No move changes the fact that the remainders differ, not even the thousandth.'
      }
    },
    {
      claim: { de: '„Die Gesamtzahl bleibt gleich, also ist es unmöglich.“', zh: '“总数不变，所以不可能。”', en: '“The total stays the same, so it is impossible.”' },
      fix: {
        de: 'Die Gesamtzahl ist zwar eine Invariante, aber 12 passt auch zum Ziel 12, 0, 0. Sie schließt nichts aus.',
        zh: '总数确实是不变量，但 12 与目标 12、0、0 也相符，没有排除什么。',
        en: 'The total is indeed an invariant, but 12 also fits the goal 12, 0, 0. It rules nothing out.'
      }
    },
    {
      claim: { de: '„Jede Aufgabe mit Zügen hat eine unmögliche Antwort.“', zh: '“凡是一步步操作的题，答案都是不可能。”', en: '“Every problem with moves has the answer impossible.”' },
      fix: {
        de: 'Insel A zeigt das Gegenteil. Suche immer in beide Richtungen: einen Weg und ein Hindernis.',
        zh: 'A 岛就是反例。总要两边都想：找一条路，也找一个障碍。',
        en: 'Island A shows the opposite. Always search in both directions: for a way and for an obstacle.'
      }
    }
  ],
  life: {
    de: '**Schiebepuzzle:** Beim 15er-Spiel sind genau die Hälfte aller Anordnungen nicht lösbar. Auch dahinter steckt eine Parität als Invariante.\n\n**Chemie:** In einer Reaktionsgleichung ändert sich die Anzahl der Atome jeder Sorte nicht. Ausgleichen heißt, diese Invariante zu beachten.\n\n**Physik:** Energie- und Impulserhaltung sind Invarianten der Natur. Man kennt das Ergebnis eines Stoßes, ohne jede Einzelheit zu verfolgen.\n\n**Aufgabe zum Weiterdenken:** In einem Zauberbeutel liegen 50 Perlen. Nimmst du 6 heraus, kommen von selbst 10 neue dazu. Nimmst du 11, kommen 3 dazu. Nimmst du 5, kommt 1 dazu. Andere Züge gibt es nicht. Kann der Beutel nach einem Zug samt Auffüllen leer sein? (Tipp: Um wie viel ändert sich die Zahl der Perlen jeweils?)',
    zh: '**华容道式数字拼图：** 在 15 格数字滑块游戏里，恰好一半的排列是无解的。背后也是奇偶性这个不变量。\n\n**化学：** 化学方程式中，每种原子的个数不变。配平就是遵守这个不变量。\n\n**物理：** 能量守恒和动量守恒是自然界的不变量。不用追踪每个细节，也能知道碰撞的结果。\n\n**思考题：** 魔法袋里有 50 颗珠子。拿出 6 颗，会自动补进 10 颗；拿出 11 颗，补进 3 颗；拿出 5 颗，补进 1 颗。没有别的操作。某一步连同补充之后，袋子可能是空的吗？（提示：每次珠子的数目变化多少？）',
    en: '**Sliding puzzle:** in the 15 puzzle exactly half of all arrangements cannot be solved. Behind this too there is a parity as an invariant.\n\n**Chemistry:** in a reaction equation the number of atoms of each kind does not change. Balancing means respecting this invariant.\n\n**Physics:** conservation of energy and momentum are invariants of nature. You know the result of a collision without following every detail.\n\n**A problem to think about:** a magic bag holds 50 beads. If you take out 6, 10 new ones appear by themselves. If you take 11, 3 appear. If you take 5, 1 appears. There are no other moves. Can the bag be empty after a move including the refill? (Hint: by how much does the number of beads change each time?)'
  },
  quiz: [
    {
      q: {
        de: 'Eine Insel hat 1 rotes, 4 grüne und 9 blaue Chamäleons. Welche zwei Farben kann man gemeinsam verschwinden lassen?',
        zh: '一个岛有 1 红、4 绿、9 蓝。可以让哪两种颜色一起消失？',
        en: 'An island has 1 red, 4 green and 9 blue chameleons. Which two colours can be made to vanish together?'
      },
      options: [
        { de: 'Rot und Grün', zh: '红和绿', en: 'red and green' },
        { de: 'Rot und Blau', zh: '红和蓝', en: 'red and blue' },
        { de: 'Grün und Blau', zh: '绿和蓝', en: 'green and blue' }
      ],
      answer: 0,
      explain: {
        de: '1 und 4 haben denselben Rest beim Teilen durch 3, nämlich 1.',
        zh: '1 和 4 除以 3 的余数相同，都是 1。',
        en: '1 and 4 leave the same remainder on division by 3, namely 1.'
      }
    },
    {
      q: {
        de: 'An der Tafel stehen 1 bis 10. Zwei Zahlen werden durch ihre **Summe** ersetzt, bis eine übrig ist. Welche?',
        zh: '黑板上写着 1 到 10。每次把两个数换成它们的**和**，直到剩一个。是多少？',
        en: 'On the board there are 1 to 10. Two numbers are replaced by their **sum** until one is left. Which one?'
      },
      options: [{ de: 'Das hängt von der Reihenfolge ab.', zh: '取决于顺序。', en: 'It depends on the order.' }, { de: '55', zh: '55', en: '55' }, { de: '100', zh: '100', en: '100' }],
      answer: 1,
      explain: { de: 'Die Gesamtsumme ist hier selbst die Invariante.', zh: '这里总和本身就是不变量。', en: 'Here the total itself is the invariant.' }
    },
    {
      q: {
        de: 'Welche Größe ist beim Becherspiel (immer zwei umdrehen) **keine** Invariante?',
        zh: '翻杯子游戏（每次翻两个）中，哪个量**不是**不变量？',
        en: 'Which quantity is **not** an invariant in the cup game (always turning two)?'
      },
      options: [
        { de: 'die Parität der aufrechten Becher', zh: '正放杯子数的奇偶性', en: 'the parity of the upright cups' },
        { de: 'die Gesamtzahl der Becher', zh: '杯子总数', en: 'the total number of cups' },
        { de: 'die Anzahl der aufrechten Becher', zh: '正放杯子的个数', en: 'the number of upright cups' }
      ],
      answer: 2,
      explain: { de: 'Sie ändert sich um 2, nur ihre Parität bleibt.', zh: '它会变化 2，不变的只是奇偶性。', en: 'It changes by 2, only its parity stays.' }
    }
  ],
  ledger: [
    { v: 14, calc: () => 2 + 6 * 2, note: '' },
    { v: 21, calc: () => 1 + 2 + 3 + 4 + 5 + 6, note: '' },
    { v: 55, calc: () => 10 * 11 / 2, note: '' },
    { v: 12, calc: () => 3 + 4 + 5, note: '' },
    { v: 4, calc: () => 10 - 6, note: '' },
    { v: -8, calc: () => 3 - 11, note: '' },
    { v: -4, calc: () => 1 - 5, note: '' },
    { v: 50, calc: () => 12 * 4 + 2, note: '' }
  ]
});
