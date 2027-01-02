/* MK-C07 · Wissen: Das pascalsche Dreieck: eine Regel, viele Muster */
Lab.deep({
  id: 'MK-C07',
  lead: {
    de: 'Eine einzige Rechenregel erzeugt Zweierpotenzen, schräge Summen und ein Bild, das sich selbst enthält. Hier siehst du, warum jedes dieser Muster für immer weitergeht.',
    zh: '只凭一条计算规则，就产生了 2 的幂、斜列之和，还有一幅包含自身的图案。这里说明为什么每个规律都会一直延续下去。',
    en: 'A single rule of calculation produces powers of two, diagonal sums and a picture that contains itself. Here you see why each of these patterns goes on forever.'
  },
  seen: {
    de: '<table><tr><th>Zeile</th><th>Zahlen</th><th>Summe</th><th>davon ungerade</th></tr><tr><td>0</td><td>1</td><td>1</td><td>1</td></tr><tr><td>1</td><td>1 1</td><td>2</td><td>2</td></tr><tr><td>2</td><td>1 2 1</td><td>4</td><td>2</td></tr><tr><td>3</td><td>1 3 3 1</td><td>8</td><td>4</td></tr><tr><td>4</td><td>1 4 6 4 1</td><td>16</td><td>2</td></tr><tr><td>5</td><td>1 5 10 10 5 1</td><td>32</td><td>4</td></tr><tr><td>6</td><td>1 6 15 20 15 6 1</td><td>64</td><td>4</td></tr><tr><td>7</td><td>1 7 21 35 35 21 7 1</td><td>128</td><td>8</td></tr></table>',
    zh: '<table><tr><th>行</th><th>数</th><th>和</th><th>其中奇数</th></tr><tr><td>0</td><td>1</td><td>1</td><td>1</td></tr><tr><td>1</td><td>1 1</td><td>2</td><td>2</td></tr><tr><td>2</td><td>1 2 1</td><td>4</td><td>2</td></tr><tr><td>3</td><td>1 3 3 1</td><td>8</td><td>4</td></tr><tr><td>4</td><td>1 4 6 4 1</td><td>16</td><td>2</td></tr><tr><td>5</td><td>1 5 10 10 5 1</td><td>32</td><td>4</td></tr><tr><td>6</td><td>1 6 15 20 15 6 1</td><td>64</td><td>4</td></tr><tr><td>7</td><td>1 7 21 35 35 21 7 1</td><td>128</td><td>8</td></tr></table>',
    en: '<table><tr><th>row</th><th>numbers</th><th>sum</th><th>of these odd</th></tr><tr><td>0</td><td>1</td><td>1</td><td>1</td></tr><tr><td>1</td><td>1 1</td><td>2</td><td>2</td></tr><tr><td>2</td><td>1 2 1</td><td>4</td><td>2</td></tr><tr><td>3</td><td>1 3 3 1</td><td>8</td><td>4</td></tr><tr><td>4</td><td>1 4 6 4 1</td><td>16</td><td>2</td></tr><tr><td>5</td><td>1 5 10 10 5 1</td><td>32</td><td>4</td></tr><tr><td>6</td><td>1 6 15 20 15 6 1</td><td>64</td><td>4</td></tr><tr><td>7</td><td>1 7 21 35 35 21 7 1</td><td>128</td><td>8</td></tr></table>'
  },
  why: {
    de: '**Was haben die Zahlen mit Auswählen zu tun?** Du willst 2 von 5 Freunden einladen. Entweder ist Mia dabei. Dann brauchst du noch 1 von den übrigen 4, das geht auf 4 Arten. Oder Mia ist nicht dabei. Dann wählst du 2 aus den übrigen 4, das geht auf 6 Arten. Zusammen sind es 4 + 6 = 10. Das ist genau die Regel „Summe der zwei darüber“. Platz 2 in Zeile 5 zählt also die Zweiergruppen aus fünf Dingen. Auch die Symmetrie wird so klar: Wer 2 von 5 einlädt, lässt 3 zu Hause. Zu jeder Zweiergruppe gehört genau eine Dreiergruppe.\n\n**Warum verdoppelt sich die Zeilensumme?** Jeder Stein wird für zwei Steine der nächsten Zeile gebraucht, für den links und den rechts unter ihm. Die nächste Zeile enthält deshalb jede Zahl zweimal. Aus 1, 2, 4, 8 geht es für immer so weiter, und Zeile n hat die Summe 2ⁿ.\n\n**Dasselbe, anders gezählt:** Aus n Freunden darfst du beliebig viele einladen, auch keinen. Bei jedem einzelnen entscheidest du Ja oder Nein, das sind 2 · 2 · … · 2 Möglichkeiten. Nach der Größe der Gruppe sortiert sind es alle Zahlen der Zeile n. Das ist wieder doppeltes Zählen.\n\n**Warum stimmt die schräge Summe?** Nimm 1 + 3 + 6 + 10. Der Stein 20 ist die Summe aus 10 und 10, der rechte ist das Ende unserer Reihe. Der linke ist selbst die Summe aus 6 und 4, und die 6 gehört zur Reihe. Die 4 ist 3 + 1, und die 1 ist der Anfang. Rollt man das auf, steht da 20 = 10 + 6 + 3 + 1. Das klappt bei jeder Länge, weil bei jedem Schritt genau ein Stein der Reihe abgespalten wird.\n\n**Warum genügt für das Farbmuster gerade und ungerade?** Ob eine Summe ungerade ist, hängt nur davon ab, ob die beiden Summanden gerade oder ungerade sind. Man kann also das ganze Muster zeichnen, ohne eine einzige große Zahl auszurechnen. Genauso geht es mit den Resten bei 3 oder 5.\n\n**Warum wiederholt sich das Muster?** Zeile 1 ist ganz ungerade: 1 1. Dann ist in Zeile 2 alles im Inneren gerade: 1 2 1. Die beiden ungeraden Einsen am Rand sind jetzt zwei neue Spitzen. Solange sich ihre Dreiecke nicht berühren, wächst unter jeder eine Kopie des Anfangs. Nach genau so vielen Zeilen, wie schon da waren, stoßen sie zusammen. Dann ist wieder eine ganze Zeile ungerade, und alles beginnt von vorn. So sind die Zeilen 1, 3, 7, 15, 31 ganz ungerade.\n\n**Warum wird immer verdreifacht?** Der obere Teil und die zwei Kopien darunter haben gleich viele ungerade Steine, und das Loch dazwischen hat keinen. Aus 1 wird 3, dann 9, 27, 81.\n\n**Wie viele ungerade Zahlen hat eine bestimmte Zeile?** Schreibe die Zeilennummer als Summe verschiedener Zweierpotenzen, zum Beispiel 13 = 8 + 4 + 1. Zeile 13 liegt in den beiden unteren Kopien des Dreiecks mit 8 Zeilen, dort jeweils in der Zeile 13 − 8 = 5. Sie hat also doppelt so viele ungerade Zahlen wie Zeile 5. Zeile 5 hat doppelt so viele wie Zeile 1, denn 5 = 4 + 1, und Zeile 1 hat zwei. Das ergibt 2 · 2 · 2 = 8. Jeder Summand liefert einen Faktor 2. Zeile 12 = 8 + 4 hat nur 4, und Zeile 16 nur die beiden Einsen am Rand.\n\n**Musterlösung: jede zweite Zahl.** „Zeige: In jeder Zeile ab Zeile 1 ist die Summe der Zahlen an den Plätzen 0, 2, 4, … genauso groß wie die Summe an den Plätzen 1, 3, 5, … Jede Zahl der Zeile darüber wird an genau zwei **benachbarte** Plätze weitergegeben, also an einen geraden und an einen ungeraden. Beide Summen sind daher gleich der Summe der vorigen Zeile.“\n\nProbe in Zeile 6: 1 + 15 + 15 + 1 = 32 und 6 + 20 + 6 = 32. Bei Zeilen mit gerader Nummer sieht man das nicht auf den ersten Blick, bei ungerader folgt es schon aus der Symmetrie.',
    zh: '**这些数与挑选有什么关系？** 你想从 5 个朋友中请 2 个。要么有 Mia，那么还要从其余 4 人中选 1 个，有 4 种；要么没有 Mia，就从其余 4 人中选 2 个，有 6 种。一共 4 + 6 = 10。这正是“上面两数之和”的规则。所以第 5 行第 2 位的数，就是五样东西中两个一组的组数。对称性也由此清楚：从 5 人中请 2 人，就是让 3 人留在家里。每个两人组恰好对应一个三人组。\n\n**为什么每行的和翻倍？** 每块石块都用于下一行的两块：左下和右下。所以下一行把每个数都用了两次。从 1、2、4、8 一直这样下去，第 n 行的和是 2ⁿ。\n\n**同一件事换种数法：** n 个朋友中可以请任意多个，也可以一个不请。对每个人决定请或不请，有 2 × 2 × … × 2 种。按人数分类，就是第 n 行的所有数。这又是算两次。\n\n**为什么斜列之和成立？** 看 1 + 3 + 6 + 10。石块 20 是 10 与 10 之和，右边那个是我们这一列的末尾。左边那个又是 6 与 4 之和，6 属于这一列。4 是 3 + 1，而 1 就是开头。展开来就是 20 = 10 + 6 + 3 + 1。任何长度都行，因为每一步恰好分出这一列中的一块。\n\n**为什么涂色图案只需要奇偶？** 和是不是奇数，只取决于两个加数的奇偶。所以不必算出任何一个大数，就能画出整个图案。除以 3 或 5 的余数也一样。\n\n**图案为什么会重复？** 第 1 行全是奇数：1 1。于是第 2 行内部全是偶数：1 2 1。两端的两个 1 成了两个新的顶点。只要它们下面的三角形还没有碰到，每个顶点下就长出开头的一份复制品。经过与已有行数同样多的行之后，它们正好相接。这时又有一整行全是奇数，一切重新开始。所以第 1、3、7、15、31 行全是奇数。\n\n**为什么总是变成三倍？** 上面部分和下面两份复制品的奇数石块一样多，中间的洞里一个也没有。于是 1 变 3，再变 9、27、81。\n\n**某一行有几个奇数？** 把行号写成不同的 2 的幂之和，例如 13 = 8 + 4 + 1。第 13 行位于 8 行三角形的下面两份复制品中，在每份里是第 13 − 8 = 5 行。所以它的奇数是第 5 行的两倍。第 5 行又是第 1 行的两倍，因为 5 = 4 + 1，而第 1 行有两个。一共 2 × 2 × 2 = 8 个。每个加数贡献一个因数 2。第 12 行 = 8 + 4 只有 4 个，第 16 行只有两端的 1。\n\n**标准解答：隔一个取一个。** “证明：从第 1 行起，每行中第 0、2、4、… 位的数之和，等于第 1、3、5、… 位的数之和。上一行的每个数恰好传给两个**相邻**的位置，也就是一个偶数位和一个奇数位。所以两个和都等于上一行的和。”\n\n用第 6 行检验：1 + 15 + 15 + 1 = 32，6 + 20 + 6 = 32。行号为偶数时，这一点并不明显；行号为奇数时，由对称性就能直接看出。',
    en: '**What do the numbers have to do with choosing?** You want to invite 2 of 5 friends. Either Mia is among them. Then you still need 1 of the remaining 4, which works in 4 ways. Or Mia is not among them. Then you choose 2 of the remaining 4, which works in 6 ways. Together there are 4 + 6 = 10. This is exactly the rule “sum of the two above”. So place 2 in row 5 counts the groups of two out of five things. The symmetry becomes clear too: whoever invites 2 of 5 leaves 3 at home. To every group of two belongs exactly one group of three.\n\n**Why does the sum of the row double?** Every stone is used for two stones of the next row, for the one below left and the one below right. So the next row contains every number twice. From 1, 2, 4, 8 it goes on like this forever, and row n has the sum 2ⁿ.\n\n**The same, counted differently:** of n friends you may invite as many as you like, even none. For every single one you decide yes or no, that makes 2 · 2 · … · 2 possibilities. Sorted by the size of the group these are all the numbers of row n. This is double counting again.\n\n**Why is the diagonal sum right?** Take 1 + 3 + 6 + 10. The stone 20 is the sum of 10 and 10, the right one is the end of our diagonal. The left one is itself the sum of 6 and 4, and the 6 belongs to the diagonal. The 4 is 3 + 1, and the 1 is the beginning. If you unroll this, it reads 20 = 10 + 6 + 3 + 1. This works for every length, because at every step exactly one stone of the diagonal is split off.\n\n**Why are even and odd enough for the colour pattern?** Whether a sum is odd depends only on whether the two summands are even or odd. So you can draw the whole pattern without working out a single large number. The same goes for the remainders with 3 or 5.\n\n**Why does the pattern repeat?** Row 1 is all odd: 1 1. So in row 2 everything inside is even: 1 2 1. The two odd ones at the edge are now two new tips. As long as their triangles do not touch, a copy of the beginning grows under each. After exactly as many rows as there were already, they meet. Then a whole row is odd again, and everything starts anew. So rows 1, 3, 7, 15, 31 are all odd.\n\n**Why is it always tripled?** The upper part and the two copies below have equally many odd stones, and the hole in between has none. 1 becomes 3, then 9, 27, 81.\n\n**How many odd numbers does a particular row have?** Write the number of the row as a sum of different powers of two, for example 13 = 8 + 4 + 1. Row 13 lies in the two lower copies of the triangle with 8 rows, in each of them in row 13 − 8 = 5. So it has twice as many odd numbers as row 5. Row 5 has twice as many as row 1, because 5 = 4 + 1, and row 1 has two. That gives 2 · 2 · 2 = 8. Every summand gives a factor of 2. Row 12 = 8 + 4 has only 4, and row 16 only the two ones at the edge.\n\n**Model solution: every other number.** “Show: in every row from row 1 on, the sum of the numbers at places 0, 2, 4, … is as large as the sum at places 1, 3, 5, … Every number of the row above is passed on to exactly two **neighbouring** places, so to an even one and to an odd one. Both sums are therefore equal to the sum of the previous row.”\n\nCheck in row 6: 1 + 15 + 15 + 1 = 32 and 6 + 20 + 6 = 32. In rows with an even number this cannot be seen at first glance, with an odd number it already follows from the symmetry.'
  },
  formula: {
    intro: {
      de: 'Die Zahl an Platz k in Zeile n, beide ab 0 gezählt, geschrieben als „n über k“:',
      zh: '第 n 行第 k 位的数（都从 0 数起），记作组合数 C(n, k)：',
      en: 'The number at place k in row n, both counted from 0, written as “n choose k”:'
    },
    eq: { de: 'C(n, k) = C(n − 1, k − 1) + C(n − 1, k)', zh: 'C(n, k) = C(n − 1, k − 1) + C(n − 1, k)', en: 'C(n, k) = C(n − 1, k − 1) + C(n − 1, k)' },
    read: { de: 'Jede Zahl im Inneren ist die Summe der zwei Zahlen über ihr.', zh: '内部的每个数等于上面两数之和。', en: 'Every number inside is the sum of the two numbers above it.' },
    symbols: [
      ['n', { de: 'Nummer der Zeile, Zahl der Dinge', zh: '行号，也是东西的总数', en: 'number of the row, number of things' }],
      ['k', { de: 'Platz in der Zeile, Größe der Auswahl', zh: '行内位置，也是所选的个数', en: 'place in the row, size of the choice' }],
      ['C(n, k)', { de: 'Zahl der Auswahlen', zh: '选法数', en: 'number of choices' }]
    ],
    example: { de: 'C(6, 2) = C(5, 1) + C(5, 2) = 5 + 10 = 15.', zh: 'C(6, 2) = C(5, 1) + C(5, 2) = 5 + 10 = 15。', en: 'C(6, 2) = C(5, 1) + C(5, 2) = 5 + 10 = 15.' },
    deeper: {
      de: 'Je größer das Dreieck, desto **seltener** sind ungerade Zahlen. In den ersten 16 Zeilen sind 81 von 136 Zahlen ungerade, also rund 60 %. In den ersten 1024 Zeilen sind es 59 049 von 524 800, nur noch rund 11 %. Der Anteil sinkt mit jeder Verdopplung um ein Viertel und kommt der Null beliebig nahe. Auch schön: Ist die Zeilennummer eine Primzahl p, dann sind alle inneren Zahlen der Zeile durch p teilbar, zum Beispiel 7, 21, 35 in Zeile 7. Bei Zeile 4 stimmt das nicht, denn 6 ist nicht durch 4 teilbar.',
      zh: '三角形越大，奇数越**稀少**。前 16 行的 136 个数中有 81 个奇数，约 60 %。前 1024 行的 524 800 个数中只有 59 049 个，约 11 %。行数每翻一倍，比例大约减少四分之一，可以任意接近零。还有一个漂亮的事实：如果行号是质数 p，这一行内部的数都能被 p 整除，例如第 7 行的 7、21、35。第 4 行就不行，因为 6 不能被 4 整除。',
      en: 'The larger the triangle, the **rarer** are odd numbers. In the first 16 rows 81 of 136 numbers are odd, about 60 %. In the first 1024 rows there are 59,049 of 524,800, only about 11 %. With every doubling the share falls by about a quarter and comes as close to zero as you like. Also nice: if the number of the row is a prime p, then all inner numbers of the row are divisible by p, for example 7, 21, 35 in row 7. For row 4 this is not true, because 6 is not divisible by 4.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Spitze ist Zeile 1.“', zh: '“最顶上是第 1 行。”', en: '“The top is row 1.”' },
      fix: {
        de: 'Man zählt ab 0. Nur so passt die Summe 2ⁿ und die Auswahl aus n Dingen.',
        zh: '要从 0 数起。这样和才是 2ⁿ，也才对应从 n 样东西中挑选。',
        en: 'You count from 0. Only then the sum 2ⁿ and the choice from n things fit.'
      }
    },
    {
      claim: { de: '„Das Muster stimmt bis Zeile 15, also immer.“', zh: '“到第 15 行都对，所以永远对。”', en: '“The pattern is right up to row 15, so always.”' },
      fix: {
        de: 'Erst die Begründung mit den zwei neuen Spitzen zeigt, dass es weitergeht.',
        zh: '只有“两个新顶点”的理由，才说明它会延续下去。',
        en: 'Only the reason with the two new tips shows that it goes on.'
      }
    },
    {
      claim: {
        de: '„Die Summe der schrägen Reihe steht in gerader Linie darunter.“',
        zh: '“斜列的和写在同一条直线的下面。”',
        en: '“The sum of the diagonal stands below in the same straight line.”'
      },
      fix: {
        de: 'Man muss am Ende **abbiegen**, zur anderen Seite. Darum heißt das Muster auch Hockeyschläger-Regel.',
        zh: '到末尾要**拐弯**，转向另一侧。所以它也叫曲棍球棒法则。',
        en: 'You have to **turn** at the end, to the other side. That is why the pattern is also called the hockey stick rule.'
      }
    }
  ],
  life: {
    de: '**Galtonbrett:** Kugeln fallen durch ein Brett mit Nägeln. Die Zahlen einer Zeile sagen, wie viele Wege zu jedem Fach führen. In der Mitte landen die meisten Kugeln.\n\n**Ausmultiplizieren:** (a + b)² = a² + 2ab + b² und (a + b)³ = a³ + 3a²b + 3ab² + b³. Die Vorzahlen stehen in den Zeilen 2 und 3.\n\n**Viele Erfinder:** Das Dreieck ist nach Blaise Pascal benannt, dessen Buch darüber 1665 erschien. In China beschrieb es Yang Hui schon 1261 und berief sich auf den noch älteren Gelehrten Jia Xian.\n\n**Zum Ausprobieren:** Zeichne auf Kästchenpapier 32 Zeilen und male nur nach der Regel „gleiche Nachbarn oben ergeben weiß, verschiedene ergeben schwarz“. Du brauchst keine einzige Zahl.\n\n**Aufgabe zum Weiterdenken:** Addiere die Quadrate der Zahlen in Zeile 3 und in Zeile 4. Wo findest du die Ergebnisse im Dreieck wieder? Versuche eine Erklärung mit Auswählen: Teile 2n Dinge in zwei gleich große Hälften.',
    zh: '**高尔顿板：** 小球从钉板上落下。一行中的数表示到每个格子有几条路。落在中间的球最多。\n\n**展开乘法：** (a + b)² = a² + 2ab + b²，(a + b)³ = a³ + 3a²b + 3ab² + b³。系数就在第 2 行和第 3 行。\n\n**许多发明者：** 西方以布莱兹·帕斯卡命名，他的书在 1665 年出版。在中国，杨辉早在 1261 年就记载了它，并说明来自更早的学者贾宪。\n\n**动手试试：** 在方格纸上画 32 行，只按“上面两格相同就涂白，不同就涂黑”的规则。一个数都不需要。\n\n**思考题：** 把第 3 行各数的平方相加，第 4 行也一样。在三角形的哪里能再找到这些结果？试着用挑选来解释：把 2n 样东西分成一样大的两半。',
    en: '**Galton board:** balls fall through a board with nails. The numbers of a row tell how many ways lead to each compartment. Most balls land in the middle.\n\n**Multiplying out:** (a + b)² = a² + 2ab + b² and (a + b)³ = a³ + 3a²b + 3ab² + b³. The coefficients stand in rows 2 and 3.\n\n**Many inventors:** the triangle is named after Blaise Pascal, whose book about it appeared in 1665. In China Yang Hui described it as early as 1261 and referred to the even older scholar Jia Xian.\n\n**Try it out:** draw 32 rows on squared paper and colour only by the rule “equal neighbours above give white, different ones give black”. You do not need a single number.\n\n**A problem to think about:** add the squares of the numbers in row 3 and in row 4. Where in the triangle do you find the results again? Try an explanation by choosing: divide 2n things into two halves of equal size.'
  },
  quiz: [
    {
      q: {
        de: 'Auf wie viele Arten kann man 3 von 7 Büchern auswählen? Zeile 7 lautet 1, 7, 21, 35, 35, 21, 7, 1.',
        zh: '从 7 本书中选 3 本有几种选法？第 7 行是 1、7、21、35、35、21、7、1。',
        en: 'In how many ways can 3 of 7 books be chosen? Row 7 is 1, 7, 21, 35, 35, 21, 7, 1.'
      },
      options: [{ de: '21', zh: '21', en: '21' }, { de: '128', zh: '128', en: '128' }, { de: '35', zh: '35', en: '35' }],
      answer: 2,
      explain: { de: 'Platz 3, ab 0 gezählt: 1, 7, 21, 35.', zh: '从 0 数起的第 3 位：1、7、21、35。', en: 'Place 3, counted from 0: 1, 7, 21, 35.' }
    },
    {
      q: {
        de: 'Wie groß ist die Summe der Zahlen an den **geraden** Plätzen (0, 2, 4, …) in Zeile 9?',
        zh: '第 9 行**偶数**位（0、2、4、…）的数之和是多少？',
        en: 'What is the sum of the numbers at the **even** places (0, 2, 4, …) in row 9?'
      },
      options: [{ de: '256', zh: '256', en: '256' }, { de: '512', zh: '512', en: '512' }, { de: '81', zh: '81', en: '81' }],
      answer: 0,
      explain: { de: 'Die Zeile hat die Summe 512, und beide Hälften sind gleich groß.', zh: '这一行的和是 512，两半相等。', en: 'The row has the sum 512, and both halves are equal.' }
    },
    {
      q: { de: 'Wie viele ungerade Zahlen stehen in den Zeilen 0 bis 31?', zh: '第 0 到 31 行共有多少个奇数？', en: 'How many odd numbers are there in rows 0 to 31?' },
      options: [{ de: '162', zh: '162', en: '162' }, { de: '243', zh: '243', en: '243' }, { de: '496', zh: '496', en: '496' }],
      answer: 1,
      explain: {
        de: 'In den Zeilen 0 bis 15 sind es 81, dann dreimal so viele: 243.',
        zh: '第 0 到 15 行有 81 个，再乘三：243。',
        en: 'In rows 0 to 15 there are 81, then three times as many: 243.'
      }
    }
  ],
  ledger: [
    { v: 10, calc: () => 4 + 6, note: '' },
    { v: 20, calc: () => 10 + 6 + 3 + 1, note: '' },
    { v: 64, calc: () => 2 ** 6, note: '' },
    { v: 32, calc: () => 1 + 15 + 15 + 1, note: '' },
    { v: 81, calc: () => 3 ** 4, note: '' },
    { v: 136, calc: () => 16 * 17 / 2, note: '' },
    { v: 60, calc: () => Math.round(81 / 136 * 100), note: '' },
    { v: 59049, calc: () => 3 ** 10, note: '' },
    { v: 524800, calc: () => 1024 * 1025 / 2, note: '' },
    { v: 11, calc: () => Math.round(59049 / 524800 * 100), note: '' },
    { v: 243, calc: () => 3 ** 5, note: '' },
    { v: 256, calc: () => 2 ** 8, note: '' },
    { v: 512, calc: () => 2 ** 9, note: '' },
    { v: 15, calc: () => 5 + 10, note: '' },
    { v: 128, calc: () => 2 ** 7, note: '' }
  ]
});
