/* MK-B03 · Wissen: Färben als Beweis */
Lab.deep({
  id: 'MK-B03',
  lead: {
    de: 'Farben verraten, was die bloße Zahl der Felder verschweigt. Wer ein Brett geschickt färbt, beweist in zwei Sätzen, dass eine Bedeckung unmöglich ist.',
    zh: '颜色能透露单看格数看不出来的东西。把棋盘巧妙地染色，两句话就能证明某种铺法不可能。',
    en: 'Colours reveal what the mere number of squares conceals. Whoever colours a board cleverly proves in two sentences that a covering is impossible.'
  },
  seen: {
    de: '<table><tr><th>Brett</th><th>es fehlen</th><th>dunkel / hell</th><th>bedeckbar?</th></tr><tr><td>4 · 4</td><td>zwei Ecken oben</td><td>7 / 7</td><td>ja</td></tr><tr><td>4 · 4</td><td>zwei Ecken gegenüber</td><td>6 / 8</td><td>nein</td></tr><tr><td>8 · 8</td><td>zwei Felder gleicher Farbe</td><td>30 / 32</td><td>nein</td></tr><tr><td>8 · 8</td><td>zwei Felder verschiedener Farbe</td><td>31 / 31</td><td>ja, immer</td></tr></table>\n\nBei Steinen aus drei Feldern halfen drei Farben: Nur vier Felder des großen Bretts darf man weglassen.',
    zh: '<table><tr><th>棋盘</th><th>缺少</th><th>深 / 浅</th><th>能盖满？</th></tr><tr><td>4 × 4</td><td>上边两个角</td><td>7 / 7</td><td>能</td></tr><tr><td>4 × 4</td><td>对角两个角</td><td>6 / 8</td><td>不能</td></tr><tr><td>8 × 8</td><td>两个同色格</td><td>30 / 32</td><td>不能</td></tr><tr><td>8 × 8</td><td>两个异色格</td><td>31 / 31</td><td>总是能</td></tr></table>\n\n用三格的骨牌时，三种颜色帮了忙：大棋盘上只有四个格子可以拿掉。',
    en: '<table><tr><th>board</th><th>missing</th><th>dark / light</th><th>coverable?</th></tr><tr><td>4 · 4</td><td>two corners at the top</td><td>7 / 7</td><td>yes</td></tr><tr><td>4 · 4</td><td>two opposite corners</td><td>6 / 8</td><td>no</td></tr><tr><td>8 · 8</td><td>two squares of the same colour</td><td>30 / 32</td><td>no</td></tr><tr><td>8 · 8</td><td>two squares of different colours</td><td>31 / 31</td><td>yes, always</td></tr></table>\n\nWith tiles of three squares three colours helped: only four squares of the large board may be left out.'
  },
  why: {
    de: '**Warum bedeckt jeder Stein beide Farben?** Nachbarfelder sind auf dem Schachbrett immer verschieden gefärbt. Ein Dominostein liegt auf zwei Nachbarfeldern, egal wo und egal in welcher Richtung. Also nimmt er stets ein dunkles und ein helles Feld.\n\n**Warum folgt daraus so viel?** Liegen n Steine ohne Überlappung, haben sie n dunkle und n helle Felder verbraucht. Eine lückenlose Bedeckung verlangt daher gleich viele von beiden. Bei 6 dunklen und 8 hellen ist das ausgeschlossen. Kein Computer muss dafür auch nur eine Anordnung prüfen.\n\n**Warum klappt es bei verschiedenen Farben immer?** Ralph Gomory hatte eine hübsche Idee. Lege einen **Rundweg** durch alle 64 Felder, von Nachbar zu Nachbar, der am Ende wieder am Anfang ankommt. Auf dem Weg wechseln sich die Farben ab. Nimm nun ein dunkles und ein helles Feld heraus. Der Rundweg zerfällt in zwei Stücke. Jedes Stück beginnt und endet mit verschiedenen Farben, hat also eine gerade Länge. Ein Weg aus einer geraden Zahl von Feldern lässt sich einfach der Reihe nach mit Steinen belegen. (Liegen die Felder auf dem Weg nebeneinander, bleibt nur ein Stück, und es geht genauso.)\n\n**Warum drei Farben bei Dreiersteinen?** Mit zwei Farben nähme ein gerader Dreierstein mal zwei dunkle, mal zwei helle Felder. Das hilft wenig. Färbt man schräg in drei Farben, trifft jeder Stein jede Farbe genau einmal. 21 Steine brauchen dann von jeder Farbe 21 Felder.\n\n**Warum nur vier Felder?** Auf dem 8 · 8-Brett kommen die drei Farben 21-, 22- und 21-mal vor. Das fehlende Feld muss die häufigste Farbe haben, das erlaubt 22 Felder. Dieselbe Färbung **gespiegelt** verlangt dasselbe noch einmal. Nur vier Felder erfüllen beide Bedingungen. Dass es dort wirklich geht, zeigte die Lösung im Bild.\n\n**Musterlösung.** „Ich färbe das Brett wie ein Schachbrett. Die fehlenden Ecken haben dieselbe Farbe, es bleiben 30 dunkle und 32 helle Felder. Jeder Dominostein bedeckt genau ein dunkles und ein helles Feld. 31 Steine würden 31 dunkle Felder brauchen. Widerspruch.“',
    zh: '**为什么每块骨牌都盖住两种颜色？** 国际象棋棋盘上，相邻格子颜色总是不同。骨牌总是盖住两个相邻格，不管放在哪里、朝哪个方向。所以总是一深一浅。\n\n**为什么由此能推出这么多？** n 块不重叠的骨牌用掉 n 个深色格和 n 个浅色格。所以要盖满，两种颜色必须一样多。6 深 8 浅就被排除了。计算机连一种摆法都不用检查。\n\n**为什么颜色不同时总能盖满？** 拉尔夫·戈莫里有个漂亮的主意。画一条**环形路线**，从相邻格走到相邻格，经过全部 64 格，最后回到起点。沿路颜色一深一浅交替。现在拿掉一个深色格和一个浅色格，环路断成两段。每段的首尾颜色不同，所以长度是偶数。由偶数个格子组成的路，只要依次放骨牌就行了。（如果两格在路线上正好相邻，就只剩一段，做法一样。）\n\n**三格骨牌为什么用三种颜色？** 只用两种颜色时，直的三格骨牌有时盖两深，有时盖两浅，帮助不大。如果斜着染三种颜色，每块骨牌都正好碰到每种颜色一次。21 块骨牌就需要每种颜色 21 格。\n\n**为什么只有四个格子？** 在 8 × 8 棋盘上，三种颜色分别有 21、22、21 格。拿掉的必须是最多的那种颜色，有 22 个候选。把同样的染色**左右翻转**，又得到同样的要求。同时满足两个条件的只有四格。图里的摆法说明那里确实可行。\n\n**标准解答。** “我把棋盘按国际象棋的方式染色。缺掉的两个角同色，剩下 30 个深色格和 32 个浅色格。每块骨牌正好盖住一深一浅。31 块骨牌需要 31 个深色格。矛盾。”',
    en: '**Why does every domino cover both colours?** On the chessboard neighbouring squares always have different colours. A domino lies on two neighbouring squares, no matter where and in which direction. So it always takes one dark and one light square.\n\n**Why does so much follow from this?** If n dominoes lie without overlapping, they have used up n dark and n light squares. So a covering without gaps needs equally many of both. With 6 dark and 8 light ones this is ruled out. No computer has to check a single arrangement for it.\n\n**Why does it always work with different colours?** Ralph Gomory had a pretty idea. Lay a **round trip** through all 64 squares, from neighbour to neighbour, that arrives at its beginning again. Along the way the colours alternate. Now take out one dark and one light square. The round trip falls into two pieces. Each piece begins and ends with different colours, so it has an even length. A path of an even number of squares can simply be covered with dominoes one after another. (If the squares are next to each other on the way, only one piece remains, and it works in the same way.)\n\n**Why three colours for tiles of three?** With two colours a straight tile of three would sometimes take two dark, sometimes two light squares. That helps little. If you colour diagonally in three colours, every tile meets each colour exactly once. 21 tiles then need 21 squares of each colour.\n\n**Why only four squares?** On the 8 · 8 board the three colours occur 21, 22 and 21 times. The missing square must have the most frequent colour, which allows 22 squares. The same colouring **mirrored** demands the same once more. Only four squares fulfil both conditions. That it really works there was shown by the solution in the picture.\n\n**Model solution.** “I colour the board like a chessboard. The missing corners have the same colour, 30 dark and 32 light squares remain. Every domino covers exactly one dark and one light square. 31 dominoes would need 31 dark squares. Contradiction.”'
  },
  formula: {
    intro: { de: 'Notwendig für eine Bedeckung mit Dominosteinen:', zh: '用多米诺骨牌盖满的必要条件：', en: 'Necessary for a covering with dominoes:' },
    eq: { de: 'dunkle Felder = helle Felder', zh: '深色格数 = 浅色格数', en: 'dark squares = light squares' },
    read: {
      de: 'Sind die Anzahlen verschieden, ist eine Bedeckung unmöglich. Sind sie gleich, ist die Frage noch offen.',
      zh: '数目不同，就不可能盖满。数目相同，问题还没有答案。',
      en: 'If the numbers differ, a covering is impossible. If they are equal, the question is still open.'
    },
    symbols: [[{ de: 'dunkel, hell', zh: '深色、浅色', en: 'dark, light' }, { de: 'Farben im Schachbrettmuster', zh: '国际象棋式的两种颜色', en: 'colours in the chessboard pattern' }]],
    example: {
      de: 'Ein 3 · 5-Brett ohne ein Feld hat 14 Felder. Sind die Ecken dunkel, gibt es 8 dunkle und 7 helle. Fehlen muss also ein dunkles Feld.',
      zh: '3 × 5 的棋盘去掉一格，剩 14 格。若角是深色，则有 8 深 7 浅。所以必须拿掉一个深色格。',
      en: 'A 3 · 5 board without one square has 14 squares. If the corners are dark, there are 8 dark and 7 light ones. So a dark square must be missing.'
    },
    deeper: {
      de: 'Bei anderen Steinen probiert man andere Färbungen: Streifen, Diagonalen oder nur einzelne markierte Felder. Gesucht ist immer ein Muster, bei dem jeder Stein gleich viel von jeder Farbe bedeckt.',
      zh: '对其他形状的骨牌，要试别的染色：条纹、对角线，或者只标出个别格子。总之要找一种图案，使每块骨牌盖住的各色格数固定。',
      en: 'With other tiles you try other colourings: stripes, diagonals or only some marked squares. You always look for a pattern in which every tile covers the same amount of each colour.'
    }
  },
  mistakes: [
    {
      claim: { de: '„62 Felder sind gerade, also passen 31 Steine.“', zh: '“62 格是偶数，所以放得下 31 块。”', en: '“62 squares are an even number, so 31 dominoes fit.”' },
      fix: {
        de: 'Die gerade Anzahl ist nur eine erste Bedingung. Die Farben liefern eine zweite, strengere.',
        zh: '总数为偶数只是第一个条件。颜色给出第二个更严格的条件。',
        en: 'The even number is only a first condition. The colours give a second, stricter one.'
      }
    },
    {
      claim: { de: '„Gleich viele dunkle und helle Felder genügen.“', zh: '“深浅格数相等就够了。”', en: '“Equally many dark and light squares are enough.”' },
      fix: {
        de: 'Auf dem vollen 8 · 8-Brett ohne zwei Felder stimmt das. Bei anderen Formen kann ein Feld ganz allein stehen.',
        zh: '对 8 × 8 棋盘去掉两格，确实如此。换成别的形状，可能有一格孤零零地被隔开。',
        en: 'For the 8 · 8 board without two squares this is true. With other shapes a square may stand all alone.'
      }
    },
    {
      claim: { de: '„Die Farben müssen auf dem Brett schon drauf sein.“', zh: '“颜色必须是棋盘上本来就有的。”', en: '“The colours must already be on the board.”' },
      fix: {
        de: 'Man darf jedes Brett in Gedanken färben. Die Aufgabe ändert sich dadurch nicht.',
        zh: '任何棋盘都可以在脑子里染色，题目不会因此改变。',
        en: 'You may colour any board in your mind. That does not change the problem.'
      }
    }
  ],
  life: {
    de: '**Fliesen legen:** Ob sich ein Boden mit ganzen Doppelfliesen auslegen lässt, zeigt eine Schachbrettskizze, bevor die erste Fliese geklebt ist.\n\n**Kristalle:** In Kochsalz wechseln sich zwei Sorten Teilchen wie auf einem räumlichen Schachbrett ab.\n\n**Zum Ausprobieren:** Zeichne einen Rundweg durch alle Felder eines 4 · 4-Karos. Streiche zwei Nachbarn auf dem Weg, dann zwei andere Felder verschiedener Farbe. Bedecke den Rest mit Papierstreifen.\n\n**Aufgabe zum Weiterdenken:** Ein Würfel aus 27 kleinen Würfeln soll aus Steinen der Größe 1 · 1 · 2 gebaut werden, nur der **mittlere** Würfel bleibt leer. Geht das? (Tipp: räumliches Schachbrett. Welche Farbe hat die Mitte, welche haben die Ecken?)',
    zh: '**铺地砖：** 一块地能不能用完整的双格砖铺满，贴第一块之前，画个棋盘草图就知道了。\n\n**晶体：** 食盐里两种粒子像立体棋盘一样交替排列。\n\n**动手试试：** 在 4 × 4 的方格里画一条经过所有格子的环形路线。划掉路线上相邻的两格，再换成另外两个异色格，用纸条盖满其余部分。\n\n**思考题：** 用 1 × 1 × 2 的木块搭一个由 27 个小方块组成的正方体，只有**正中间**那块空着。做得到吗？（提示：立体棋盘。中心是什么颜色，角上又是什么颜色？）',
    en: '**Laying tiles:** whether a floor can be laid with whole double tiles is shown by a chessboard sketch before the first tile is glued.\n\n**Crystals:** in table salt two kinds of particles alternate as on a chessboard in space.\n\n**Try it out:** draw a round trip through all squares of a 4 · 4 grid. Cross out two neighbours on the way, then two other squares of different colours. Cover the rest with strips of paper.\n\n**A problem to think about:** a cube of 27 small cubes is to be built from blocks of size 1 · 1 · 2, only the **middle** cube stays empty. Is that possible? (Hint: a chessboard in space. Which colour does the middle have, which do the corners have?)'
  },
  quiz: [
    {
      q: {
        de: 'Auf einem 7 · 7-Brett sind die Ecken dunkel. Wie viele helle Felder gibt es?',
        zh: '7 × 7 棋盘的角是深色的。有多少个浅色格？',
        en: 'On a 7 · 7 board the corners are dark. How many light squares are there?'
      },
      options: [{ de: '25', zh: '25', en: '25' }, { de: '24', zh: '24', en: '24' }, { de: '28', zh: '28', en: '28' }],
      answer: 1,
      explain: { de: 'Von 49 Feldern haben 25 die Farbe der Ecken.', zh: '49 格中有 25 格与角同色。', en: 'Of 49 squares 25 have the colour of the corners.' }
    },
    {
      q: {
        de: 'Warum ist das Brett ohne zwei gegenüberliegende Ecken nicht bedeckbar?',
        zh: '为什么缺了对角两个角的棋盘盖不满？',
        en: 'Why can the board without two opposite corners not be covered?'
      },
      options: [
        { de: 'weil die Zahl der Felder ungerade ist', zh: '因为格数是奇数', en: 'because the number of squares is odd' },
        { de: 'weil man die Steine nicht drehen darf', zh: '因为骨牌不能转向', en: 'because the dominoes may not be turned' },
        { de: 'weil die Ecken gleich gefärbt sind', zh: '因为两个角同色', en: 'because the corners have the same colour' }
      ],
      answer: 2,
      explain: { de: 'So fehlen zwei Felder derselben Farbe.', zh: '于是少了两个同色的格子。', en: 'So two squares of the same colour are missing.' }
    },
    {
      q: {
        de: 'Gomorys Rundweg wird an einem dunklen und einem hellen Feld aufgetrennt. Warum haben die Stücke eine gerade Länge?',
        zh: '戈莫里的环路在一个深色格和一个浅色格处断开。为什么每段长度都是偶数？',
        en: 'Gomory’s round trip is cut at one dark and one light square. Why do the pieces have an even length?'
      },
      options: [
        { de: 'Jedes Stück beginnt und endet mit verschiedenen Farben.', zh: '每段的两端颜色不同。', en: 'Each piece begins and ends with different colours.' },
        { de: 'Beide Stücke sind gleich lang.', zh: '两段一样长。', en: 'Both pieces are equally long.' },
        { de: '64 ist durch 4 teilbar.', zh: '64 能被 4 整除。', en: '64 is divisible by 4.' }
      ],
      answer: 0,
      explain: {
        de: 'Bei abwechselnden Farben heißt das: gerade viele Felder.',
        zh: '颜色交替排列时，这就意味着格数为偶数。',
        en: 'With alternating colours this means: an even number of squares.'
      }
    }
  ],
  ledger: [
    { v: 63, calc: () => 21 * 3, note: '' },
    { v: 64, calc: () => 21 + 22 + 21, note: '' },
    { v: 62, calc: () => 30 + 32, note: '' },
    { v: 31, calc: () => 62 / 2, note: '' },
    { v: 25, calc: () => (49 + 1) / 2, note: '' },
    { v: 27, calc: () => 3 ** 3, note: '' }
  ]
});
