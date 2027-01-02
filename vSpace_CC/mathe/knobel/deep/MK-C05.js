/* MK-C05 · Wissen: Doppeltes Zählen: eine Gleichung geschenkt */
Lab.deep({
  id: 'MK-C05',
  lead: {
    de: 'Zählt man dasselbe auf zwei Arten, müssen beide Ergebnisse gleich sein. So einfach das klingt: Daraus folgen Kantenzahlen, Diagonalen, Summenformeln und sogar Beweise, dass etwas unmöglich ist.',
    zh: '同一样东西用两种方法数，结果必须相等。听起来很简单，却能推出棱数、对角线数、求和公式，甚至能证明某件事不可能。',
    en: 'If you count the same thing in two ways, both results must be equal. Simple as it sounds, it gives numbers of edges, diagonals, formulas for sums and even proofs that something is impossible.'
  },
  seen: {
    de: '<table><tr><th>Körper</th><th>Flächen</th><th>Ränder aller Flächen</th><th>Kanten</th><th>Ecken</th></tr><tr><td>Würfel</td><td>6 Quadrate</td><td>24</td><td>12</td><td>8</td></tr><tr><td>Oktaeder</td><td>8 Dreiecke</td><td>24</td><td>12</td><td>6</td></tr><tr><td>Dodekaeder</td><td>12 Fünfecke</td><td>60</td><td>30</td><td>20</td></tr><tr><td>Fußball</td><td>12 Fünfecke, 20 Sechsecke</td><td>180</td><td>90</td><td>60</td></tr></table>',
    zh: '<table><tr><th>立体</th><th>面</th><th>所有面的边数</th><th>棱</th><th>顶点</th></tr><tr><td>正方体</td><td>6 个正方形</td><td>24</td><td>12</td><td>8</td></tr><tr><td>正八面体</td><td>8 个三角形</td><td>24</td><td>12</td><td>6</td></tr><tr><td>正十二面体</td><td>12 个五边形</td><td>60</td><td>30</td><td>20</td></tr><tr><td>足球</td><td>12 个五边形，20 个六边形</td><td>180</td><td>90</td><td>60</td></tr></table>',
    en: '<table><tr><th>solid</th><th>faces</th><th>sides of all faces</th><th>edges</th><th>corners</th></tr><tr><td>cube</td><td>6 squares</td><td>24</td><td>12</td><td>8</td></tr><tr><td>octahedron</td><td>8 triangles</td><td>24</td><td>12</td><td>6</td></tr><tr><td>dodecahedron</td><td>12 pentagons</td><td>60</td><td>30</td><td>20</td></tr><tr><td>football</td><td>12 pentagons, 20 hexagons</td><td>180</td><td>90</td><td>60</td></tr></table>'
  },
  why: {
    de: '**Was genau wird gezählt?** Nicht Kinder und nicht AGs, sondern die **Paare** aus beidem: „Dieses Kind ist in dieser AG.“ In der Tabelle ist jedes Paar ein goldener Stein. Auf diese Übersetzung kommt es an. Wer Paare zählt, hat zwei Wege: zeilenweise und spaltenweise.\n\n**Warum ist das Ergebnis dasselbe?** Jeder Stein liegt in genau einer Zeile und in genau einer Spalte. Ob man zuerst die Zeilen zusammenfasst oder zuerst die Spalten, ändert nur die Reihenfolge beim Zählen. Die Zahl der Steine hängt davon nicht ab.\n\n**Was bringt die Gleichung?** Hat jede der z Zeilen genau a Steine und jede der s Spalten genau b, so gilt z · a = s · b. Kennt man drei der Zahlen, folgt die vierte. Und wenn die Gleichung nicht aufgehen kann, ist die ganze Verteilung unmöglich. So fiel der Versuch mit sechs Kindern und fünf AGs: 12 ist nicht 15.\n\n**Folgt umgekehrt aus der Gleichung, dass es geht?** Nein, das muss man eigens zeigen, am besten mit einem Beispiel. Die Gleichung schließt nur aus. Bei sechs Kindern und vier AGs hast du selbst ein Beispiel gebaut. Erst damit war die Frage wirklich beantwortet.\n\n**Warum hat ein Körper halb so viele Kanten wie Flächenränder?** Die Paare sind hier „Fläche mit Kante“. Von den Flächen aus gezählt ergibt sich die Summe aller Seitenzahlen. Von den Kanten aus gezählt sind es genau zwei Flächen je Kante. Also ist die Summe der Seitenzahlen gleich 2 · K. Beim Fußball: 12 · 5 + 20 · 6 = 180 und K = 90.\n\n**Und die Ecken?** An jeder Ecke des Fußballs treffen sich drei Flächen. Die Paare „Fläche mit Ecke“ sind wieder 180, denn ein Vieleck hat so viele Ecken wie Seiten. Also E = 180 : 3 = 60. Zur Kontrolle hilft Euler: 60 − 90 + 32 = 2.\n\n**Ein kleiner Satz nebenbei.** Auf jeder Party ist die Zahl der Leute, die **ungerade** oft Hände geschüttelt haben, gerade. Denn zählt man die Paare „Person mit Händedruck“ nach Personen, erhält man die Summe aller Einzelzahlen. Nach Händedrücken gezählt ist es das Doppelte, also gerade. Eine gerade Summe kann nur eine gerade Zahl ungerader Summanden haben.\n\n**Auch Formeln entstehen so.** Lege n Reihen mit 1, 2, 3, …, n Steinen und daneben dasselbe noch einmal, auf den Kopf gestellt. Es entsteht ein Rechteck mit n Zeilen und n + 1 Spalten. Einmal sind es n · (n + 1) Steine, einmal das Doppelte der gesuchten Summe. Also 1 + 2 + … + n = n · (n + 1) : 2.\n\n**Musterlösung: Wettbewerbsklausur.** „An einer Klausur mit 6 Aufgaben nehmen 20 Jugendliche teil. Jede Aufgabe wurde von genau 15 von ihnen gelöst. Zeige, dass mindestens fünf Jugendliche fünf oder sechs Aufgaben gelöst haben. Wir zählen die Paare aus Person und gelöster Aufgabe. Nach Aufgaben sind es 6 · 15 = 90. Sei k die Zahl derer mit mindestens fünf gelösten Aufgaben. Sie tragen höchstens je 6 Paare bei, die anderen 20 − k höchstens je 4. Also 90 ≤ 6 · k + 4 · (20 − k) = 80 + 2 · k. Daraus folgt 2 · k ≥ 10, also k ≥ 5.“\n\n**Geht es noch besser?** Könnte man sogar sechs beweisen? Nein, denn es gibt ein Beispiel mit genau fünf: Fünf Jugendliche lösen alles, die übrigen fünfzehn je vier Aufgaben. Das sind 5 · 6 + 15 · 4 = 90 Paare. Die fünfzehn lassen reihum die Aufgaben 1 und 2, 3 und 4 oder 5 und 6 aus, jedes Paar fünfmal. Dann fehlt jede Aufgabe genau fünfmal und wurde von 15 gelöst. Schranke und Beispiel treffen sich, die Zahl fünf ist also die bestmögliche.',
    zh: '**到底数的是什么？** 不是孩子，也不是社团，而是两者的**配对**：“这个孩子参加这个社团。”在表格里，每个配对就是一枚金色棋子。关键就在这一步翻译。数配对有两条路：按行数和按列数。\n\n**为什么结果相同？** 每枚棋子恰好在一行、一列里。先合并行还是先合并列，只改变数的次序，棋子的总数不受影响。\n\n**等式有什么用？** 如果 z 行中每行恰好 a 枚，s 列中每列恰好 b 枚，那么 z × a = s × b。知道其中三个数，就能推出第四个。如果等式不可能成立，整个安排就不可能。六个孩子五个社团的尝试就是这样否定的：12 不等于 15。\n\n**反过来，等式成立就一定做得到吗？** 不一定，要另外说明，最好给出例子。等式只能排除。六个孩子四个社团的例子是你自己搭出来的，这样问题才真正解决。\n\n**为什么立体的棱数是所有面的边数的一半？** 这里的配对是“面与棱”。从面来数，得到所有边数之和。从棱来数，每条棱恰好有两个面。所以边数之和等于 2 × K。足球：12 × 5 + 20 × 6 = 180，K = 90。\n\n**顶点呢？** 足球的每个顶点处有三个面相遇。“面与顶点”的配对也是 180，因为多边形的顶点与边一样多。所以 E = 180 ÷ 3 = 60。可以用欧拉公式检验：60 − 90 + 32 = 2。\n\n**顺便得到一个小定理。** 在任何聚会上，握手次数为**奇数**的人数一定是偶数。因为数“人与握手”的配对：按人数，得到每人次数之和；按握手数，是握手总数的两倍，所以是偶数。和为偶数，奇数加数的个数就只能是偶数。\n\n**公式也能这样得到。** 摆 n 行石子，分别是 1、2、3、…、n 颗，旁边再倒着摆一份同样的。拼成 n 行、n + 1 列的长方形。一方面是 n × (n + 1) 颗，另一方面是所求和的两倍。所以 1 + 2 + … + n = n × (n + 1) ÷ 2。\n\n**标准解答：竞赛试卷。** “20 名学生参加一场有 6 道题的考试。每道题恰好有 15 人做对。证明至少有五名学生做对了五道或六道。我们数‘学生与做对的题’的配对。按题数是 6 × 15 = 90。设做对至少五道的有 k 人。他们每人最多贡献 6 对，其余 20 − k 人每人最多 4 对。所以 90 ≤ 6 × k + 4 × (20 − k) = 80 + 2 × k。由此 2 × k ≥ 10，即 k ≥ 5。”\n\n**还能更好吗？** 能不能证明有六个？不能，因为有恰好五个的例子：五人全对，其余十五人每人对四道，共 5 × 6 + 15 × 4 = 90 对。那十五人轮流漏掉第 1 和 2 题、第 3 和 4 题、第 5 和 6 题，每组五人。这样每道题恰好被漏掉五次，即有 15 人做对。界与例子相遇，所以五就是最好的结果。',
    en: '**What exactly is counted?** Not children and not clubs, but the **pairs** of both: “This child is in this club.” In the table every pair is a golden stone. This translation is what matters. Whoever counts pairs has two ways: by rows and by columns.\n\n**Why is the result the same?** Every stone lies in exactly one row and in exactly one column. Whether you combine the rows first or the columns first changes only the order of counting. The number of stones does not depend on it.\n\n**What is the equation good for?** If each of the z rows has exactly a stones and each of the s columns exactly b, then z · a = s · b. If you know three of the numbers, the fourth follows. And if the equation cannot work out, the whole distribution is impossible. That is how the attempt with six children and five clubs failed: 12 is not 15.\n\n**Does it follow conversely from the equation that it works?** No, this has to be shown separately, best with an example. The equation only rules things out. With six children and four clubs you built an example yourself. Only then was the question really answered.\n\n**Why does a solid have half as many edges as sides of faces?** Here the pairs are “face with edge”. Counted from the faces the result is the sum of all numbers of sides. Counted from the edges there are exactly two faces for each edge. So the sum of the numbers of sides is 2 · K. For the football: 12 · 5 + 20 · 6 = 180 and K = 90.\n\n**And the corners?** At every corner of the football three faces meet. The pairs “face with corner” are 180 again, because a polygon has as many corners as sides. So E = 180 : 3 = 60. Euler helps as a check: 60 − 90 + 32 = 2.\n\n**A little theorem by the way.** At every party the number of people who have shaken hands an **odd** number of times is even. For if you count the pairs “person with handshake” by people, you get the sum of all the single numbers. Counted by handshakes it is twice their number, so even. An even sum can only have an even number of odd summands.\n\n**Formulas arise like this too.** Lay n rows with 1, 2, 3, …, n stones and next to them the same once more, upside down. A rectangle with n rows and n + 1 columns arises. Once there are n · (n + 1) stones, once twice the sum wanted. So 1 + 2 + … + n = n · (n + 1) : 2.\n\n**Model solution: a competition paper.** “20 young people take part in a paper with 6 problems. Every problem was solved by exactly 15 of them. Show that at least five young people solved five or six problems. We count the pairs of person and solved problem. By problems there are 6 · 15 = 90. Let k be the number of those with at least five solved problems. They contribute at most 6 pairs each, the other 20 − k at most 4 each. So 90 ≤ 6 · k + 4 · (20 − k) = 80 + 2 · k. It follows that 2 · k ≥ 10, so k ≥ 5.”\n\n**Can it be improved?** Could one even prove six? No, because there is an example with exactly five: five young people solve everything, the remaining fifteen four problems each. That makes 5 · 6 + 15 · 4 = 90 pairs. The fifteen in turn leave out problems 1 and 2, 3 and 4 or 5 and 6, each pair five times. Then every problem is missing exactly five times and was solved by 15. Bound and example meet, so the number five is the best possible.'
  },
  formula: {
    intro: { de: 'z Zeilen mit je a Steinen und s Spalten mit je b Steinen:', zh: 'z 行每行 a 枚，s 列每列 b 枚：', en: 'z rows with a stones each and s columns with b stones each:' },
    eq: { de: 'z · a = s · b', zh: 'z × a = s × b', en: 'z · a = s · b' },
    read: { de: 'Nach Zeilen gezählt ist es genauso viel wie nach Spalten.', zh: '按行数与按列数一样多。', en: 'Counted by rows it is as much as counted by columns.' },
    symbols: [
      ['z, a', { de: 'Zahl der Zeilen, Steine je Zeile', zh: '行数，每行棋子数', en: 'number of rows, stones per row' }],
      ['s, b', { de: 'Zahl der Spalten, Steine je Spalte', zh: '列数，每列棋子数', en: 'number of columns, stones per column' }]
    ],
    example: {
      de: '6 Kinder mit je 2 AGs, 4 AGs mit je 3 Kindern: 6 · 2 = 4 · 3 = 12.',
      zh: '6 个孩子各 2 个社团，4 个社团各 3 个孩子：6 × 2 = 4 × 3 = 12。',
      en: '6 children with 2 clubs each, 4 clubs with 3 children each: 6 · 2 = 4 · 3 = 12.'
    },
    deeper: {
      de: 'Sind die Zeilen verschieden voll, bleibt die Idee dieselbe: Summe aller Zeilensummen = Summe aller Spaltensummen. Aus der Kantenformel folgt zusammen mit Euler, dass jeder Körper aus Fünfecken und Sechsecken, an dessen Ecken je drei Flächen zusammenstoßen, genau **zwölf** Fünfecke hat, egal wie viele Sechsecke es sind.',
      zh: '如果每行的数目不同，想法也一样：所有行和之总和 = 所有列和之总和。由棱数公式加上欧拉公式可以推出：由五边形和六边形围成、每个顶点处三个面相遇的立体，恰好有**十二个**五边形，不管有几个六边形。',
      en: 'If the rows are filled differently, the idea stays the same: sum of all row sums = sum of all column sums. From the edge formula together with Euler it follows that every solid made of pentagons and hexagons, with three faces meeting at each corner, has exactly **twelve** pentagons, no matter how many hexagons there are.'
    }
  },
  mistakes: [
    {
      claim: { de: '„12 Fünfecke und 20 Sechsecke, also 180 Kanten.“', zh: '“12 个五边形、20 个六边形，所以有 180 条棱。”', en: '“12 pentagons and 20 hexagons, so 180 edges.”' },
      fix: {
        de: 'So zählt man jede Kante von beiden Seiten. Richtig sind 90.',
        zh: '这样每条棱从两边各数了一次。正确的是 90。',
        en: 'In this way every edge is counted from both sides. 90 is right.'
      }
    },
    {
      claim: { de: '„Die Gleichung geht auf, also gibt es eine Verteilung.“', zh: '“等式成立，所以安排存在。”', en: '“The equation works out, so there is a distribution.”' },
      fix: {
        de: 'Sie ist nur eine notwendige Bedingung. Dass es geht, zeigt erst ein Beispiel.',
        zh: '它只是必要条件。要说明做得到，还需要例子。',
        en: 'It is only a necessary condition. Only an example shows that it works.'
      }
    },
    {
      claim: {
        de: '„An jeder Ecke treffen sich drei Flächen, also teile ich immer durch 3.“',
        zh: '“每个顶点有三个面，所以总是除以 3。”',
        en: '“Three faces meet at every corner, so I always divide by 3.”'
      },
      fix: {
        de: 'Beim Oktaeder sind es vier: 24 : 4 = 6 Ecken. Schau erst nach.',
        zh: '正八面体是四个：24 ÷ 4 = 6 个顶点。先看清楚。',
        en: 'With the octahedron there are four: 24 : 4 = 6 corners. Look first.'
      }
    }
  ],
  life: {
    de: '**Kontrolle in der Buchhaltung:** In einer Tabelle müssen die Summe der Zeilensummen und die Summe der Spaltensummen übereinstimmen. Weicht etwas ab, steckt ein Fehler darin.\n\n**Kohlenstoffbälle:** Das Molekül C₆₀ hat die Form eines Fußballs: 60 Atome an den Ecken, 90 Bindungen an den Kanten. Die Zahl der Bindungen erhält man durch doppeltes Zählen, denn jedes Atom hat drei Nachbarn: 60 · 3 : 2.\n\n**Stundenplan:** Ob 24 Klassen mit je 30 Stunden zu 40 Lehrkräften mit je 18 Stunden passen, sagt eine Gleichung: 24 · 30 = 40 · 18 = 720.\n\n**Zum Ausprobieren:** Nimm einen Fußball klassischer Bauart und zähle die Nähte einzeln. Vergleiche mit der Rechnung.\n\n**Aufgabe zum Weiterdenken:** In einem Raum sind 9 Personen. Kann jede genau **fünf** der anderen kennen? Und warum geht es mit vier? Denke daran, dass zu einem Nein ein Grund und zu einem Ja ein Beispiel gehört.',
    zh: '**会计核对：** 表格中，各行合计之和必须等于各列合计之和。如果不等，就有错误。\n\n**碳球：** C₆₀ 分子的形状像足球：60 个原子在顶点，90 个键在棱上。键数也可以用算两次得到，因为每个原子有三个邻居：60 × 3 ÷ 2。\n\n**课程表：** 24 个班每班 30 节课，与 40 位老师每人 18 节课是否相符，一个等式就能说明：24 × 30 = 40 × 18 = 720。\n\n**动手试试：** 拿一个传统样式的足球，一条一条地数缝，再与计算比较。\n\n**思考题：** 房间里有 9 个人。能不能每人恰好认识另外**五个**？四个为什么可以？记住：说“不能”要有理由，说“能”要有例子。',
    en: '**Checking in bookkeeping:** in a table the sum of the row sums and the sum of the column sums must agree. If something differs, there is a mistake in it.\n\n**Carbon balls:** the molecule C₆₀ has the shape of a football: 60 atoms at the corners, 90 bonds along the edges. The number of bonds comes from double counting, because every atom has three neighbours: 60 · 3 : 2.\n\n**Timetable:** whether 24 classes with 30 lessons each fit 40 teachers with 18 lessons each is told by an equation: 24 · 30 = 40 · 18 = 720.\n\n**Try it out:** take a football of the classic kind and count the seams one by one. Compare with the calculation.\n\n**A problem to think about:** there are 9 people in a room. Can each know exactly **five** of the others? And why does it work with four? Remember that a no needs a reason and a yes an example.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Körper hat 6 Quadrate und 8 Dreiecke als Flächen. Wie viele Kanten hat er?',
        zh: '一个立体的面是 6 个正方形和 8 个三角形。它有几条棱？',
        en: 'A solid has 6 squares and 8 triangles as faces. How many edges does it have?'
      },
      options: [{ de: '48', zh: '48', en: '48' }, { de: '24', zh: '24', en: '24' }, { de: '14', zh: '14', en: '14' }],
      answer: 1,
      explain: { de: '(6 · 4 + 8 · 3) : 2 = 48 : 2 = 24.', zh: '(6 × 4 + 8 × 3) ÷ 2 = 48 ÷ 2 = 24。', en: '(6 · 4 + 8 · 3) : 2 = 48 : 2 = 24.' }
    },
    {
      q: {
        de: 'Warum kann es keinen Körper geben, dessen 7 Flächen alle **Dreiecke** sind?',
        zh: '为什么不存在 7 个面全是**三角形**的立体？',
        en: 'Why can there be no solid whose 7 faces are all **triangles**?'
      },
      options: [
        { de: 'weil 7 eine Primzahl ist', zh: '因为 7 是质数', en: 'because 7 is a prime number' },
        { de: 'weil Dreiecke nicht zusammenpassen', zh: '因为三角形拼不起来', en: 'because triangles do not fit together' },
        { de: 'weil 7 · 3 = 21 ungerade ist', zh: '因为 7 × 3 = 21 是奇数', en: 'because 7 · 3 = 21 is odd' }
      ],
      answer: 2,
      explain: {
        de: 'Die Zahl der Flächenränder ist immer das Doppelte der Kantenzahl.',
        zh: '所有面的边数总是棱数的两倍。',
        en: 'The number of sides of faces is always twice the number of edges.'
      }
    },
    {
      q: {
        de: 'Auf einer Party gab es 12 Händedrücke. Wie groß ist die Summe aller Zahlen, wenn jeder Gast sagt, wie oft er Hände geschüttelt hat?',
        zh: '聚会上共有 12 次握手。每位客人说出自己握了几次手，这些数的和是多少？',
        en: 'At a party there were 12 handshakes. What is the sum of all numbers if every guest says how often they shook hands?'
      },
      options: [
        { de: '24', zh: '24', en: '24' },
        { de: '12', zh: '12', en: '12' },
        { de: 'Das hängt von der Zahl der Gäste ab.', zh: '取决于客人数。', en: 'That depends on the number of guests.' }
      ],
      answer: 0,
      explain: { de: 'Jeder Händedruck wird von zwei Gästen genannt.', zh: '每次握手都被两位客人各说一次。', en: 'Every handshake is named by two guests.' }
    }
  ],
  ledger: [
    { v: 180, calc: () => 12 * 5 + 20 * 6, note: '' },
    { v: 90, calc: () => 180 / 2, note: '' },
    { v: 60, calc: () => 180 / 3, note: '' },
    { v: 2, calc: () => 60 - 90 + 32, note: '' },
    { v: 12, calc: () => 6 * 2, note: '' },
    { v: 15, calc: () => 5 * 3, note: '' },
    { v: 80, calc: () => 4 * 20, note: '' },
    { v: 30, calc: () => 12 * 5 / 2, note: '' },
    { v: 20, calc: () => 60 / 3, note: '' },
    { v: 24, calc: () => 48 / 2, note: '' },
    { v: 720, calc: () => 24 * 30, note: '' },
    { v: 48, calc: () => 6 * 4 + 8 * 3, note: '' },
    { v: 21, calc: () => 7 * 3, note: '' }
  ]
});
