/* P-B06 · Wissen: Händeschütteln / 握手问题 / Handshakes */
Lab.deep({
  id: 'P-B06',
  lead: {
    de: 'Wenn sich n Personen gegenseitig je einmal die Hand geben, gibt es **n · (n − 1) : 2** Handschläge. Mit derselben Rechnung zählst du alle **Paare**, die man aus n Dingen bilden kann.',
    zh: 'n 个人互相各握一次手，一共握手 **n · (n − 1) ÷ 2** 次。从 n 个对象中能组成多少**对**，也用同样的算法来数。',
    en: 'When n people each shake hands with one another once, there are **n · (n − 1) ÷ 2** handshakes. The same calculation counts all the **pairs** you can form from n things.'
  },
  seen: {
    de: `Im Labor standen die Personen im Kreis, und jede Linie zwischen zwei Figuren war ein Handschlag. Am Anfang waren es 4 Personen mit 6 Linien. Bei 6 Personen waren die Linien zuerst verdeckt, und du solltest die Anzahl vorhersagen: Es sind 15.

Dann hast du mit dem Regler **Anzahl Personen** gesucht: Zu 28 Handschlägen gehören 8 Personen. Mehr als 40 Handschläge gibt es zum ersten Mal bei 10 Personen. Im Diagramm war für jede Personenzahl eine Säule gezeichnet, und die Säulen wurden immer schneller höher.

<table><tr><th>Personen</th><th>4</th><th>6</th><th>8</th><th>9</th><th>10</th></tr><tr><td>Handschläge</td><td>6</td><td>15</td><td>28</td><td>36</td><td>45</td></tr></table>`,
    zh: `在实验室里，人们站成一圈，两个人物之间的每条线表示一次握手。开始时是 4 个人，有 6 条线。换成 6 个人时，线先被藏了起来，要你预测次数：是 15 次。

接着你用滑块**人数**去寻找：握手 28 次对应 8 个人。握手次数第一次超过 40 是在 10 个人时。图表中每种人数都画了一根柱子，柱子长高得越来越快。

<table><tr><th>人数</th><th>4</th><th>6</th><th>8</th><th>9</th><th>10</th></tr><tr><td>握手次数</td><td>6</td><td>15</td><td>28</td><td>36</td><td>45</td></tr></table>`,
    en: `In the lab the people stood in a circle, and every line between two figures was one handshake. At the start there were 4 people with 6 lines. With 6 people the lines were hidden at first, and you had to predict the number: it is 15.

Then you searched with the slider **Number of people**: 28 handshakes belong to 8 people. There are more than 40 handshakes for the first time with 10 people. The diagram had one column for each number of people, and the columns grew faster and faster.

<table><tr><th>people</th><th>4</th><th>6</th><th>8</th><th>9</th><th>10</th></tr><tr><td>handshakes</td><td>6</td><td>15</td><td>28</td><td>36</td><td>45</td></tr></table>`
  },
  why: {
    de: `**Erster Weg: alles zählen, dann halbieren.** Frage jede Person: „Wie viele Hände hast du geschüttelt?“ Jede antwortet: n − 1, denn sich selbst gibt man nicht die Hand. Zusammen sind das n · (n − 1) Antworten. An jedem Handschlag sind aber genau zwei Personen beteiligt, und beide haben ihn mitgezählt. Jeder Handschlag steckt also genau zweimal in der Summe. Deshalb teilst du durch 2.

**Zweiter Weg: nacheinander ankommen.** Die Personen kommen einzeln, und wer neu ist, begrüßt alle, die schon da sind. Die erste Person findet niemanden vor, die zweite gibt 1 Hand, die dritte 2, die vierte 3. Bei 6 Personen sind das 1 + 2 + 3 + 4 + 5 = 15. Allgemein addierst du alle Zahlen von 1 bis n − 1. Solche Summen heißen [[dreieckszahl|Dreieckszahlen]], weil man sie als Punkte in Dreiecksform legen kann.

**Beide Wege passen zusammen.** Schreibe die Summe zweimal untereinander, einmal vorwärts und einmal rückwärts: 1, 2, 3, 4, 5 und 5, 4, 3, 2, 1. Jede Spalte ergibt 6, und es sind 5 Spalten: 6 · 5 = 30. Das ist die doppelte Summe, also ist die Summe 15. Dasselbe geht mit jedem n: n − 1 Spalten mit je n.`,
    zh: `**第一种方法：全部数一遍，再除以 2。** 问每个人：“你握过几次手？”每个人都回答：n − 1 次，因为人不和自己握手。加起来就是 n · (n − 1)。可是每次握手恰好有两个人参加，两个人都把它数进去了。所以每次握手在这个总数里正好出现两次。因此要除以 2。

**第二种方法：让人一个一个到场。** 新来的人要和所有已经在场的人握手。第一个人来时没有别人，第二个人握 1 次，第三个人握 2 次，第四个人握 3 次。6 个人时就是 1 + 2 + 3 + 4 + 5 = 15。一般地，就是把从 1 到 n − 1 的所有整数加起来。这样的和叫作[[dreieckszahl]]，因为这么多个点可以摆成三角形。

**两种方法是一致的。** 把这个和上下写两遍，一遍顺着写，一遍倒着写：1、2、3、4、5 和 5、4、3、2、1。每一列都等于 6，一共 5 列：6 · 5 = 30。这是和的两倍，所以和是 15。对任何 n 都可以这样做：有 n − 1 列，每列等于 n。`,
    en: `**First way: count everything, then halve.** Ask every person: "How many hands did you shake?" Each one answers: n − 1, because you do not shake your own hand. Together that makes n · (n − 1). But exactly two people take part in every handshake, and both of them counted it. So every handshake is in this total exactly twice. That is why you divide by 2.

**Second way: arriving one after another.** The people come one at a time, and each newcomer greets everyone who is already there. The first person finds nobody, the second shakes 1 hand, the third 2, the fourth 3. With 6 people that is 1 + 2 + 3 + 4 + 5 = 15. In general you add all the numbers from 1 to n − 1. Such sums are called [[dreieckszahl|triangular numbers]], because that many dots can be laid out as a triangle.

**The two ways agree.** Write the sum twice, one line under the other, once forwards and once backwards: 1, 2, 3, 4, 5 and 5, 4, 3, 2, 1. Every column adds up to 6, and there are 5 columns: 6 · 5 = 30. That is twice the sum, so the sum is 15. This works for every n: n − 1 columns, each adding up to n.`
  },
  formula: {
    intro: {
      de: 'Nach dem [[zaehlprinzip|Zählprinzip]] gibt es n Möglichkeiten für die erste Person eines Paares und dann n − 1 für die zweite. Weil die Reihenfolge im Paar keine Rolle spielt, wird durch 2 geteilt.',
      zh: '按照[[zaehlprinzip]]，组成一对时，先选一个人有 n 种选法，再选另一个人有 n − 1 种选法。由于一对里的先后顺序无关紧要，所以要除以 2。',
      en: 'By the [[zaehlprinzip|counting principle]] there are n choices for the first person of a pair and then n − 1 for the second. Since the order within a pair does not matter, you divide by 2.'
    },
    eq: { de: 'H = n · (n − 1) : 2', zh: 'H = n · (n − 1) ÷ 2', en: 'H = n · (n − 1) ÷ 2' },
    read: {
      de: 'H ist gleich n mal n minus 1, geteilt durch 2.',
      zh: 'H 等于 n 乘以 n 减 1 的差，再除以 2。',
      en: 'H equals n times n minus 1, divided by 2.'
    },
    symbols: [
      ['H', { de: 'Anzahl der Handschläge (Paare)', zh: '握手次数（对数）', en: 'number of handshakes (pairs)' }],
      ['n', { de: 'Anzahl der Personen', zh: '人数', en: 'number of people' }]
    ],
    example: {
      de: `8 Personen: H = 8 · 7 : 2 = 56 : 2 = **28**.

Rückwärts: Sind 45 Handschläge gegeben, muss n · (n − 1) = 90 sein. Gesucht sind also zwei aufeinanderfolgende Zahlen mit dem Produkt 90: 10 · 9 = 90. Es sind **10 Personen**.`,
      zh: `8 个人：H = 8 · 7 ÷ 2 = 56 ÷ 2 = **28**。

反过来算：已知握手 45 次，那么 n · (n − 1) = 90。也就是要找乘积为 90 的两个相邻整数：10 · 9 = 90。所以是 **10 个人**。`,
      en: `8 people: H = 8 · 7 ÷ 2 = 56 ÷ 2 = **28**.

Backwards: if 45 handshakes are given, n · (n − 1) must be 90. So you are looking for two consecutive numbers with the product 90: 10 · 9 = 90. There are **10 people**.`
    },
    deeper: {
      de: 'Stelle dir die n Personen als Ecken eines Vielecks vor (ab n = 3). Die Handschläge sind dann alle Verbindungsstrecken: n Seiten und dazu die Diagonalen. Ein Sechseck hat also 15 − 6 = 9 Diagonalen.',
      zh: '把 n 个人想象成一个多边形的顶点（n 至少为 3）。这样每次握手就是一条连接两个顶点的线段：其中 n 条是边，其余是对角线。所以六边形有 15 − 6 = 9 条对角线。',
      en: 'Think of the n people as the corners of a polygon (from n = 3). The handshakes are then all the connecting segments: n sides plus the diagonals. So a hexagon has 15 − 6 = 9 diagonals.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Bei 6 Personen gibt jede 5 die Hand, also sind es 30 Handschläge.“', zh: '“6 个人，每人和 5 个人握手，所以一共握手 30 次。”', en: '"With 6 people each shakes 5 hands, so there are 30 handshakes."' },
      fix: {
        de: '6 · 5 = 30 zählt jeden Handschlag zweimal: einmal bei der einen Person und einmal bei der anderen. Richtig sind 30 : 2 = 15.',
        zh: '6 · 5 = 30 把每次握手数了两次：在一个人那里数一次，在另一个人那里又数一次。正确结果是 30 ÷ 2 = 15。',
        en: '6 · 5 = 30 counts every handshake twice: once for one person and once for the other. The correct number is 30 ÷ 2 = 15.'
      }
    },
    {
      claim: { de: '„Doppelt so viele Personen, doppelt so viele Handschläge.“', zh: '“人数加倍，握手次数也加倍。”', en: '"Twice as many people, twice as many handshakes."' },
      fix: {
        de: 'Bei 5 Personen sind es 10, bei 10 Personen aber 45 Handschläge, mehr als viermal so viele. Es wächst nämlich beides: die Zahl der Personen und die Zahl der Partner für jede Person.',
        zh: '5 个人握手 10 次，10 个人却握手 45 次，是原来的四倍多。因为两样东西同时在增加：人数，以及每个人的握手对象数。',
        en: 'With 5 people there are 10 handshakes, but with 10 people there are 45, more than four times as many. That is because two things grow: the number of people and the number of partners for each person.'
      }
    },
    {
      claim: { de: '„Kommt eine Person dazu, kommt ein Handschlag dazu.“', zh: '“多来一个人，就多握一次手。”', en: '"One more person means one more handshake."' },
      fix: {
        de: 'Die neue Person begrüßt alle, die schon da sind. Von 9 auf 10 Personen kommen 9 Handschläge dazu: 36 + 9 = 45.',
        zh: '新来的人要和所有在场的人握手。从 9 个人变成 10 个人，增加 9 次握手：36 + 9 = 45。',
        en: 'The newcomer greets everyone who is already there. Going from 9 to 10 people adds 9 handshakes: 36 + 9 = 45.'
      }
    }
  ],
  life: {
    de: `**Sport:** Spielt in einer Liga jede Mannschaft gegen jede andere genau einmal, zählst du die Spiele wie Handschläge. Die Fußball-Bundesliga hat 18 Mannschaften und spielt Hin- und Rückspiele, also 18 · 17 = 306 Spiele ohne Halbieren.

**Anstoßen:** Stoßen 5 Personen nacheinander so an, dass jedes Paar genau einmal die Gläser berührt, klingt es 10-mal.

**Netze:** Soll jedes von n Geräten mit jedem anderen direkt durch ein eigenes Kabel verbunden sein, braucht man n · (n − 1) : 2 Kabel. Bei vielen Geräten wird das schnell unpraktisch.

Auch beim Ziehen von Kugeln steht für die zweite Wahl eine weniger bereit, wenn die erste nicht zurückkommt. Darum geht es in der nächsten Lektion „Ziehen ohne Zurücklegen“.`,
    zh: `**体育：** 如果联赛中每两支球队恰好比赛一次，数比赛场数就和数握手次数一样。德国足球甲级联赛有 18 支球队，实行主客场两回合，所以场数是 18 · 17 = 306，不用除以 2。

**碰杯：** 5 个人碰杯，如果每两个人的杯子恰好碰一次，而且一次只碰一对，就会响 10 次。

**网络：** 如果 n 台设备中的每一台都要用一根单独的电缆与其他每一台直接相连，就需要 n · (n − 1) ÷ 2 根电缆。设备一多，这样做很快就不现实了。

摸球时，如果第一个球不放回去，第二次可选的球也会少一个。这就是下一课“不放回地摸球”要讲的内容。`,
    en: `**Sport:** if every team in a league plays every other team exactly once, you count the matches like handshakes. The German football Bundesliga has 18 teams and plays home and away, so 18 · 17 = 306 matches, without halving.

**Clinking glasses:** if 5 people clink one pair at a time so that every pair of glasses touches exactly once, you hear 10 clinks.

**Networks:** if each of n devices is to be connected directly to every other one by its own cable, you need n · (n − 1) ÷ 2 cables. With many devices this soon becomes impractical.

When drawing balls, too, there is one fewer to choose from the second time if the first is not put back. That is the topic of the next lesson, "Drawing without replacement".`
  },
  quiz: [
    {
      q: { de: '12 Personen geben sich gegenseitig je einmal die Hand. Wie viele Handschläge sind das?', zh: '12 个人互相各握一次手。一共握手多少次？', en: '12 people each shake hands with one another once. How many handshakes is that?' },
      options: [
        { de: '66', zh: '66', en: '66' },
        { de: '132', zh: '132', en: '132' },
        { de: '72', zh: '72', en: '72' }
      ],
      answer: 0,
      explain: { de: '12 · 11 : 2 = 66. Bei 132 wurde jeder Handschlag doppelt gezählt, 72 entsteht aus 12 · 12 : 2.', zh: '12 · 11 ÷ 2 = 66。132 把每次握手数了两次，72 是按 12 · 12 ÷ 2 算出来的。', en: '12 · 11 ÷ 2 = 66. 132 counts every handshake twice, 72 comes from 12 · 12 ÷ 2.' }
    },
    {
      q: { de: '7 Personen haben sich schon alle begrüßt. Eine achte kommt und gibt jeder die Hand. Wie viele Handschläge kommen dazu?', zh: '7 个人已经互相握过手。第八个人来了，和每个人都握一次手。新增多少次握手？', en: '7 people have all greeted each other. An eighth arrives and shakes hands with each of them. How many handshakes are added?' },
      options: [
        { de: '7', zh: '7', en: '7' },
        { de: '8', zh: '8', en: '8' },
        { de: '1', zh: '1', en: '1' },
        { de: '28', zh: '28', en: '28' }
      ],
      answer: 0,
      explain: { de: 'Die neue Person gibt den 7 anderen die Hand. Vorher waren es 21, nachher sind es 28. Die 28 ist also die Gesamtzahl, nicht der Zuwachs.', zh: '新来的人和另外 7 个人握手。之前是 21 次，之后是 28 次。所以 28 是总次数，不是增加的次数。', en: 'The newcomer shakes hands with the 7 others. Before there were 21, afterwards 28. So 28 is the total, not the increase.' }
    },
    {
      q: { de: 'Alle haben sich gegenseitig genau einmal die Hand gegeben, es waren 55 Handschläge. Wie viele Personen waren da?', zh: '所有人互相恰好各握了一次手，一共 55 次。有多少个人？', en: 'Everyone shook hands with everyone else exactly once, 55 handshakes in all. How many people were there?' },
      options: [
        { de: '11', zh: '11', en: '11' },
        { de: '10', zh: '10', en: '10' },
        { de: '110', zh: '110', en: '110' }
      ],
      answer: 0,
      explain: { de: 'n · (n − 1) = 2 · 55 = 110 = 11 · 10, also n = 11. Bei 10 Personen wären es nur 45.', zh: 'n · (n − 1) = 2 · 55 = 110 = 11 · 10，所以 n = 11。10 个人只能握手 45 次。', en: 'n · (n − 1) = 2 · 55 = 110 = 11 · 10, so n = 11. With 10 people there would be only 45.' }
    }
  ],
  ledger: [
    { v: 6, calc: () => 4 * 3 / 2, note: 'handshakes, n = 4' },
    { v: 15, calc: () => 6 * 5 / 2, note: 'handshakes, n = 6' },
    { v: 28, calc: () => 8 * 7 / 2, note: 'handshakes, n = 8' },
    { v: 36, calc: () => 9 * 8 / 2, note: 'handshakes, n = 9' },
    { v: 45, calc: () => 10 * 9 / 2, note: 'handshakes, n = 10' },
    { v: 15, calc: () => 1 + 2 + 3 + 4 + 5, note: 'sum for n = 6' },
    { v: 30, calc: () => 6 * 5, note: 'twice the sum' },
    { v: 56, calc: () => 8 * 7, note: 'ordered pairs, n = 8' },
    { v: 90, calc: () => 2 * 45, note: 'reverse calculation' },
    { v: 9, calc: () => 15 - 6, note: 'diagonals of a hexagon' },
    { v: 10, calc: () => 5 * 4 / 2, note: 'handshakes / clinks, n = 5' },
    { v: 45, calc: () => 36 + 9, note: 'from 9 to 10 people' },
    { v: 306, calc: () => 18 * 17, note: 'Bundesliga matches' },
    { v: 66, calc: () => 12 * 11 / 2, note: 'quiz 1' },
    { v: 132, calc: () => 12 * 11, note: 'quiz 1 distractor' },
    { v: 72, calc: () => 12 * 12 / 2, note: 'quiz 1 distractor' },
    { v: 21, calc: () => 7 * 6 / 2, note: 'quiz 2 before' },
    { v: 110, calc: () => 2 * 55, note: 'quiz 3' },
    { v: 55, calc: () => 11 * 10 / 2, note: 'quiz 3 given' },
    { v: 17, calc: () => 18 - 1, note: 'Bundesliga opponents' }
  ]
});
