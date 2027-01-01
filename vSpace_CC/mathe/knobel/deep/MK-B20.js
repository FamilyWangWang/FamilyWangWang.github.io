/* MK-B20 · Wissen: Was beim Rollen gleich bleibt */
Lab.deep({
  id: 'MK-B20',
  lead: {
    de: 'Ein Würfel kann auf 24 Arten auf dem Tisch liegen. Rollt man ihn über ein Brett, kommt auf jedem Feld nur die Hälfte davon vor. Schuld ist eine verborgene Regel über gerade und ungerade.',
    zh: '骰子在桌上有 24 种摆法。在棋盘上滚动时，每一格只会出现其中一半。原因是一条隐藏的奇偶规律。',
    en: 'A die can lie on the table in 24 ways. If you roll it over a board, only half of them occur on each field. The reason is a hidden rule about even and odd.'
  },
  seen: {
    de: '<table><tr><th>Zug</th><th>oben</th><th>vorn</th><th>rechts</th><th>Summe</th></tr><tr><td>Start</td><td>1</td><td>2</td><td>3</td><td>6</td></tr><tr><td>rechts</td><td>4</td><td>2</td><td>1</td><td>7</td></tr><tr><td>hinten</td><td>2</td><td>3</td><td>1</td><td>6</td></tr><tr><td>links</td><td>1</td><td>3</td><td>5</td><td>9</td></tr></table>',
    zh: '<table><tr><th>走法</th><th>上</th><th>前</th><th>右</th><th>和</th></tr><tr><td>开始</td><td>1</td><td>2</td><td>3</td><td>6</td></tr><tr><td>右</td><td>4</td><td>2</td><td>1</td><td>7</td></tr><tr><td>后</td><td>2</td><td>3</td><td>1</td><td>6</td></tr><tr><td>左</td><td>1</td><td>3</td><td>5</td><td>9</td></tr></table>',
    en: '<table><tr><th>move</th><th>top</th><th>front</th><th>right</th><th>sum</th></tr><tr><td>start</td><td>1</td><td>2</td><td>3</td><td>6</td></tr><tr><td>right</td><td>4</td><td>2</td><td>1</td><td>7</td></tr><tr><td>back</td><td>2</td><td>3</td><td>1</td><td>6</td></tr><tr><td>left</td><td>1</td><td>3</td><td>5</td><td>9</td></tr></table>'
  },
  why: {
    de: '**Warum gibt es 24 Lagen?** Oben kann jede der 6 Zahlen liegen. Ist sie festgelegt, kann man den Würfel noch in 4 Stellungen drehen. 6 · 4 = 24. Kennt man die Zahlen oben und vorn, liegt die rechte fest, denn der Würfel ist ein bestimmter und kein Spiegelbild.\n\n**Was passiert bei einem Zug?** Kippt der Würfel nach rechts, drehen sich vier Flächen im Kreis: links → oben → rechts → unten → links. Die Vorder- und die Rückseite bleiben. Von den drei sichtbaren Zahlen oben, vorn und rechts bleibt die vordere gleich. Die obere wandert nach rechts und ist noch sichtbar. Die rechte verschwindet nach unten, und die linke kommt nach oben. Links und rechts sind Gegenseiten: Aus r wird 7 − r.\n\n**Warum ändert sich die Summe um eine ungerade Zahl?** Eine Zahl a wird durch 7 − a ersetzt. Die Änderung ist 7 − 2a. Weil 2a gerade ist und 7 ungerade, ist sie immer ungerade. Bei den anderen drei Richtungen geht es genauso.\n\n**Warum hängt das mit den Feldfarben zusammen?** Jeder Zug wechselt von Hell nach Dunkel oder umgekehrt. Jeder Zug wechselt auch zwischen gerader und ungerader Summe. Beides läuft im Gleichtakt. Auf allen Feldern einer Farbe ist die Summe also immer gleichartig, egal auf welchem Weg man hingekommen ist.\n\n**Warum sind es 12 Lagen pro Feld?** Von den 24 Lagen haben 12 eine gerade und 12 eine ungerade Summe. Denn dreht man den Würfel auf der Stelle um eine Vierteldrehung, ändert sich die Summe ebenfalls um eine ungerade Zahl. So gehört zu jeder geraden Lage genau eine ungerade.\n\n**Kommen die 12 wirklich alle vor?** Auf einem Brett von 6 × 5 Feldern kann ein Computer alle Wege durchspielen: Auf jedem Feld werden genau 12 Lagen erreicht. Die Invariante ist hier das **einzige** Hindernis.\n\n**Warum ist die Reihenfolge wichtig?** Rechts und dann nach hinten ergibt oben 2. Hinten und dann rechts ergibt oben 4. Drehungen um verschiedene Achsen darf man nicht vertauschen. Genau das macht auch den Zauberwürfel schwierig.\n\n**Musterlösung: sieben Züge.** „Kann der Würfel nach genau sieben Zügen wieder dieselbe Lage haben wie am Anfang, also oben 1, vorn 2 und rechts 3? Das Feld ist dabei egal. Nein. Jeder Zug ändert die Summe aus oben, vorn und rechts um eine ungerade Zahl. Nach sieben Zügen ist die Änderung eine Summe aus sieben ungeraden Zahlen, also ungerade. Die Summe kann dann nicht wieder 6 sein.“\n\nMit einer geraden Zahl von Zügen geht es dagegen leicht, zum Beispiel mit vier Zügen nach rechts.',
    zh: '**为什么有 24 种状态？** 朝上的可以是 6 个数中任何一个。确定之后，还能转成 4 种方位。6 × 4 = 24。知道了上面和前面的数，右面就确定了，因为骰子是某个确定的骰子，不是它的镜像。\n\n**一步中发生什么？** 向右翻时，四个面轮转：左 → 上 → 右 → 下 → 左。前后两面不变。看得见的三个数中，前面的不变；上面的转到右面，仍然看得见；右面的转到底下消失，左面的转到上面。左右是相对的面：r 变成 7 − r。\n\n**为什么和的改变是奇数？** 一个数 a 被 7 − a 代替，改变了 7 − 2a。2a 是偶数，7 是奇数，所以总是奇数。其他三个方向也一样。\n\n**这与格子颜色有什么关系？** 每一步都从浅色到深色或相反。每一步和的奇偶也都改变。两者同步。所以在同一种颜色的格子上，和的奇偶总相同，不管走哪条路来的。\n\n**为什么每格 12 种状态？** 24 种状态中，12 种的和是偶数，12 种是奇数。因为把骰子原地转四分之一圈，和也改变一个奇数，于是每个偶状态正好对应一个奇状态。\n\n**这 12 种真的都会出现吗？** 在 6 × 5 的棋盘上，可以让计算机走遍所有路线：每一格恰好能达到 12 种状态。所以在这里，不变量是**唯一**的障碍。\n\n**为什么顺序重要？** 先右后后，朝上的是 2；先后后右，朝上的是 4。绕不同轴的旋转不能交换。魔方难就难在这里。\n\n**标准解答：七步。** “恰好七步之后，骰子能不能回到开始的状态，即上 1、前 2、右 3？在哪一格无所谓。不能。每一步使上、前、右之和改变一个奇数。七步的总改变是七个奇数之和，仍是奇数。所以和不可能又是 6。”\n\n步数为偶数时却很容易，例如向右翻四次。',
    en: '**Why are there 24 positions?** Any of the 6 numbers can be on top. Once it is fixed, the die can still be turned into 4 positions. 6 · 4 = 24. If you know the numbers on top and in front, the right one is fixed, because the die is a particular one and not its mirror image.\n\n**What happens in one move?** If the die tips to the right, four faces turn in a circle: left → top → right → bottom → left. The front and the back face stay. Of the three visible numbers top, front and right, the front one stays the same. The top one moves to the right and is still visible. The right one disappears to the bottom, and the left one comes to the top. Left and right are opposite faces: r becomes 7 − r.\n\n**Why does the sum change by an odd number?** A number a is replaced by 7 − a. The change is 7 − 2a. As 2a is even and 7 is odd, it is always odd. For the other three directions it is just the same.\n\n**Why is this connected with the colours of the fields?** Every move changes from light to dark or the other way round. Every move also changes between an even and an odd sum. Both run in step. So on all fields of one colour the sum is always of the same kind, no matter by which way you got there.\n\n**Why are there 12 positions per field?** Of the 24 positions, 12 have an even and 12 an odd sum. For if you turn the die on the spot by a quarter turn, the sum also changes by an odd number. So exactly one odd position belongs to each even one.\n\n**Do all 12 really occur?** On a board of 6 × 5 fields a computer can play through all ways: on every field exactly 12 positions are reached. So the invariant is the **only** obstacle here.\n\n**Why is the order important?** Right and then back gives 2 on top. Back and then right gives 4 on top. Rotations about different axes must not be swapped. This is exactly what makes the magic cube difficult.\n\n**Model solution: seven moves.** “Can the die be in the same position as at the beginning after exactly seven moves, that is top 1, front 2 and right 3? The field does not matter. No. Every move changes the sum of top, front and right by an odd number. After seven moves the change is a sum of seven odd numbers, so odd. Then the sum cannot be 6 again.”\n\nWith an even number of moves, on the other hand, it is easy, for example with four moves to the right.'
  },
  formula: {
    intro: {
      de: 'Verschwindet beim Kippen die sichtbare Zahl a, so gilt für die Summe S aus oben, vorn und rechts:',
      zh: '翻动时看得见的数 a 消失，则上、前、右之和 S 变为：',
      en: 'If the visible number a disappears when tipping, then for the sum S of top, front and right:'
    },
    eq: 'S′ = S + 7 − 2a',
    read: { de: 'Die Summe ändert sich um 7 − 2a, also immer um eine ungerade Zahl.', zh: '和改变 7 − 2a，总是奇数。', en: 'The sum changes by 7 − 2a, always an odd number.' },
    symbols: [
      ['S', { de: 'Summe aus oben, vorn und rechts', zh: '上、前、右之和', en: 'sum of top, front and right' }],
      ['a', { de: 'die verschwindende Zahl', zh: '消失的数', en: 'the number that disappears' }],
      ['S′', { de: 'Summe nach dem Zug', zh: '这一步之后的和', en: 'sum after the move' }]
    ],
    example: {
      de: 'Start mit S = 6, Zug nach rechts: a = 3, S′ = 6 + 7 − 6 = 7.',
      zh: '开始 S = 6，向右翻：a = 3，S′ = 6 + 7 − 6 = 7。',
      en: 'Start with S = 6, move to the right: a = 3, S′ = 6 + 7 − 6 = 7.'
    },
    deeper: {
      de: 'Auch ohne Zahlen geht es: Eine Vierteldrehung des Würfels vertauscht seine vier Raumdiagonalen reihum. Eine solche Vertauschung ist immer **ungerade**. Die 24 Lagen entsprechen genau den 24 Reihenfolgen von vier Dingen, und 12 davon sind gerade.',
      zh: '不用数字也可以：正方体转四分之一圈，它的四条体对角线依次轮换。这样的置换总是**奇**的。24 种状态正好对应四样东西的 24 种排列，其中 12 种是偶的。',
      en: 'It also works without numbers: a quarter turn of the cube moves its four space diagonals round in turn. Such a permutation is always **odd**. The 24 positions correspond exactly to the 24 orders of four things, and 12 of them are even.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Gleiches Feld, also gleiche Zahl oben.“', zh: '“同一格，朝上的数就相同。”', en: '“Same field, so the same number on top.”' },
      fix: {
        de: 'Der Weg entscheidet. Schon ein Rundgang über vier Felder bringt eine andere Zahl nach oben.',
        zh: '由路线决定。绕四格一圈，朝上的数就变了。',
        en: 'The way decides. Even a round trip over four fields brings another number to the top.'
      }
    },
    {
      claim: { de: '„Auf dem Startfeld kann nur die 1 oben liegen.“', zh: '“在出发格只能是 1 朝上。”', en: '“On the starting field only the 1 can be on top.”' },
      fix: {
        de: 'Alle sechs Zahlen sind möglich. Eingeschränkt ist nur die Kombination mit vorn und rechts.',
        zh: '六个数都可能，受限制的只是与前、右面的组合。',
        en: 'All six numbers are possible. Only the combination with front and right is restricted.'
      }
    },
    {
      claim: { de: '„Die Invariante sagt, was möglich ist.“', zh: '“不变量告诉我们什么是可能的。”', en: '“The invariant says what is possible.”' },
      fix: {
        de: 'Sie sagt nur, was **unmöglich** ist. Dass etwas geht, zeigt man mit einem Weg.',
        zh: '它只说明什么**不可能**。要说明可能，得给出一条路线。',
        en: 'It says only what is **impossible**. That something works is shown by giving a way.'
      }
    }
  ],
  life: {
    de: '**Rollende Roboter:** Kugeln und Räder ändern durch ihre Bewegung auch ihre Ausrichtung. Ein Roboter, der nur seine Raddrehungen zählt, muss beides zusammen berechnen.\n\n**Brettspiele:** Es gibt Spiele, in denen Würfel als Figuren über ein Brett gerollt werden. Wer die Invariante kennt, sieht sofort, welche Zielstellungen ausgeschlossen sind.\n\n**Zum Ausprobieren:** Nimm einen echten Spielwürfel und ein Schachbrett. Stelle ihn so auf, dass die Summe aus oben, vorn und rechts gerade ist, und rolle ihn auf ein Feld der anderen Farbe.\n\n**Aufgabe zum Weiterdenken:** Der Würfel startet mit der 1 oben. Finde einen möglichst kurzen Rundweg zurück zum Startfeld, nach dem die **6** oben liegt. Warum kann ein Rundweg nie eine ungerade Zahl von Zügen haben?',
    zh: '**滚动的机器人：** 球和轮子移动时，方位也在改变。只数轮子转动的机器人必须同时计算两者。\n\n**棋类游戏：** 有些游戏用骰子当棋子，在棋盘上滚动。知道不变量，就能马上看出哪些目标状态不可能。\n\n**动手试试：** 拿一个真骰子和一块国际象棋棋盘。摆成上、前、右之和为偶数，再把它滚到另一种颜色的格子上。\n\n**思考题：** 骰子开始时 1 朝上。找一条尽量短的环路回到出发格，使 **6** 朝上。为什么环路的步数永远不可能是奇数？',
    en: '**Rolling robots:** balls and wheels also change their orientation by moving. A robot that only counts the turns of its wheels has to calculate both together.\n\n**Board games:** there are games in which dice are rolled over a board as pieces. Whoever knows the invariant sees at once which target positions are ruled out.\n\n**Try it out:** take a real die and a chessboard. Put the die so that the sum of top, front and right is even, and roll it to a field of the other colour.\n\n**A problem to think about:** the die starts with the 1 on top. Find a round trip back to the starting field, as short as possible, after which the **6** is on top. Why can a round trip never have an odd number of moves?'
  },
  quiz: [
    {
      q: {
        de: 'Oben 1, vorn 2, rechts 3. Der Würfel wird zum Betrachter (nach vorn) gekippt. Was liegt jetzt oben?',
        zh: '上 1、前 2、右 3。把骰子朝自己（向前）翻。现在哪面朝上？',
        en: 'Top 1, front 2, right 3. The die is tipped towards the viewer (to the front). What is on top now?'
      },
      options: [{ de: '5', zh: '5', en: '5' }, { de: '2', zh: '2', en: '2' }, { de: '6', zh: '6', en: '6' }],
      answer: 0,
      explain: { de: 'Die Rückseite kommt nach oben: 7 − 2 = 5.', zh: '后面转到上面：7 − 2 = 5。', en: 'The back face comes to the top: 7 − 2 = 5.' }
    },
    {
      q: {
        de: 'Auf einem hellen Feld war die Summe aus oben, vorn und rechts 9. Welche Summe kann später auf einem **dunklen** Feld vorkommen?',
        zh: '在一个浅色格上，上、前、右之和是 9。之后在**深色**格上可能出现哪个和？',
        en: 'On a light field the sum of top, front and right was 9. Which sum can occur later on a **dark** field?'
      },
      options: [{ de: '11', zh: '11', en: '11' }, { de: '7', zh: '7', en: '7' }, { de: '10', zh: '10', en: '10' }],
      answer: 2,
      explain: {
        de: 'Nach Dunkel führt eine ungerade Zahl von Zügen, also wird die Summe gerade.',
        zh: '到深色格要奇数步，所以和变成偶数。',
        en: 'An odd number of moves leads to dark, so the sum becomes even.'
      }
    },
    {
      q: {
        de: 'Der Würfel rollt 3-mal nach rechts. Mit welchem **einen** Zug nach rechts oder links hätte man dieselbe Lage (auf einem anderen Feld) erreicht?',
        zh: '骰子向右翻 3 次。用**一步**（向右或向左）能得到同样的状态（在另一格）吗？哪一步？',
        en: 'The die rolls to the right 3 times. With which **single** move to the right or left would you have got the same position (on another field)?'
      },
      options: [
        { de: 'ein Zug nach rechts', zh: '向右一步', en: 'one move to the right' },
        { de: 'ein Zug nach links', zh: '向左一步', en: 'one move to the left' },
        { de: 'mit keinem', zh: '都不行', en: 'with neither' }
      ],
      answer: 1,
      explain: {
        de: 'Vier Züge nach rechts ändern nichts. Drei nach rechts sind also so viel wie einer nach links.',
        zh: '向右四步等于没变，所以向右三步相当于向左一步。',
        en: 'Four moves to the right change nothing. So three to the right are as good as one to the left.'
      }
    }
  ],
  ledger: [
    { v: 24, calc: () => 6 * 4, note: '' },
    { v: 7, calc: () => 6 + 7 - 2 * 3, note: '' },
    { v: 360, calc: () => 30 * 12, note: '' },
    { v: 9, calc: () => 1 + 3 + 5, note: '' },
    { v: 5, calc: () => 7 - 2, note: '' }
  ]
});
