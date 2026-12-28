/* IN-B08 · Wissen: Färben */
Lab.deep({
  id: 'IN-B08',
  lead: {
    de: 'Bunte Landkarten und volle Stundenpläne haben etwas gemeinsam: Was sich stört, darf nicht dasselbe bekommen. Daraus wird eine Aufgabe über Punkte, Linien und Farben.',
    zh: '彩色地图和排满的课表有共同点：互相冲突的不能给一样的。于是就成了关于点、线和颜色的问题。',
    en: 'Colourful maps and full timetables have something in common: things that disturb each other must not get the same. This becomes a task about points, lines and colours.'
  },
  seen: {
    de: 'So viele Farben waren mindestens nötig:\n\n<table><tr><th>Karte</th><th>Farben</th></tr><tr><td>6 Länder im Ring und eins in der Mitte</td><td>3</td></tr><tr><td>5 Länder im Ring und eins in der Mitte</td><td>4</td></tr><tr><td>4 Länder in einer Reihe</td><td>2</td></tr></table>\n\nBei der Reihe brauchte die einfache Regel aber 3 Farben, wenn sie in der Reihenfolge 1, 4, 2, 3 malte.',
    zh: '最少需要的颜色数：\n\n<table><tr><th>地图</th><th>颜色数</th></tr><tr><td>环上 6 个国家加中间 1 个</td><td>3</td></tr><tr><td>环上 5 个国家加中间 1 个</td><td>4</td></tr><tr><td>4 个国家排成一行</td><td>2</td></tr></table>\n\n不过排成一行时，如果按 1、4、2、3 的顺序上色，简单规则就用了 3 种。',
    en: 'This many colours were needed at least:\n\n<table><tr><th>map</th><th>colours</th></tr><tr><td>6 countries in a ring and one in the middle</td><td>3</td></tr><tr><td>5 countries in a ring and one in the middle</td><td>4</td></tr><tr><td>4 countries in a row</td><td>2</td></tr></table>\n\nBut for the row the simple rule needed 3 colours when it painted in the order 1, 4, 2, 3.'
  },
  why: {
    de: '**Warum macht man aus der Karte Punkte und Linien?** Weil Größe und Form der Länder egal sind. Es zählt nur, wer an wen grenzt. So eine Zeichnung aus Punkten und Linien heißt [[graph_netz|Graph]]. Für den Computer ist er eine Liste von Paaren.\n\n**Warum macht gerade oder ungerade so viel aus?** Geh im Ring herum und wechsle ab: Rot, Blau, Rot, Blau. Bei gerader Zahl kommst du mit Blau am roten Anfang an, das passt. Bei ungerader Zahl kommst du mit Rot an, und da steht schon Rot. Du brauchst eine dritte Farbe.\n\n**Wie beweist man, dass es mit weniger nicht geht?** Man sucht Länder, die sich gegenseitig **alle** berühren. Jedes davon braucht eine eigene Farbe. Beim Ring mit fünf Ländern gibt es keine vier solchen, trotzdem braucht man vier Farben. Dort hilft nur der Gedanke mit dem Abwechseln.\n\n**Warum ist die Reihenfolge bei der einfachen Regel wichtig?** Die Regel schaut nur auf Nachbarn, die schon bemalt sind. Sie weiß nicht, was noch kommt. So legt sie sich bei Land 4 auf Rot fest, ohne zu ahnen, dass Land 3 dadurch in die Klemme gerät. Weil sie immer nimmt, was gerade gut aussieht, heißt so etwas [[gieriges_verfahren|gieriges Verfahren]].\n\n**Gibt es eine bessere Reihenfolge?** Oft hilft es, mit den Ländern anzufangen, die die meisten Nachbarn haben. Eine Garantie ist das nicht.\n\n**Warum reichen für Landkarten immer vier Farben?** Weil sich Grenzlinien auf dem Papier nicht überkreuzen können. Fünf Länder, die sich alle gegenseitig berühren, lassen sich gar nicht zeichnen. Der vollständige Beweis ist viel schwerer. Ihn schaffte man 1976 nur mit Hilfe eines Computers.\n\n**Und bei Stundenplänen?** Dort dürfen sich Linien kreuzen. Dann können auch fünf, zehn oder hundert Farben nötig sein. Das beste Ergebnis zu finden dauert bei großen Plänen sehr lange, darum gibt man sich mit einem guten zufrieden.',
    zh: '**为什么把地图变成点和线？** 因为国家的大小和形状无关紧要，只看谁和谁相邻。这样由点和线组成的图叫做[[graph_netz|图]]。对计算机来说，它就是一张“对子”的清单。\n\n**为什么奇数偶数差别这么大？** 沿着环交替涂：红、蓝、红、蓝。个数是偶数时，最后一个是蓝，回到红色的起点，正好。个数是奇数时，最后一个是红，旁边已经是红的，就需要第三种颜色。\n\n**怎样证明颜色不能更少？** 找出彼此**全都**相邻的国家，每个都要一种自己的颜色。但五国环里找不到四个这样的国家，却仍要四种颜色，那里只能靠“交替涂色”的思路来说明。\n\n**简单规则为什么和顺序有关？** 规则只看已经涂好的邻居，不知道后面还有什么。它给 4 号国涂了红色，没想到 3 号国会因此左右为难。因为它总是拿眼前看起来不错的，所以叫做[[gieriges_verfahren|贪心算法]]。\n\n**有没有更好的顺序？** 从邻居最多的国家开始往往有帮助，但并不能保证。\n\n**为什么地图总是四种颜色就够？** 因为纸上的边界不会互相穿过。五个彼此全都相邻的国家根本画不出来。完整的证明难得多，直到 1976 年才借助计算机完成。\n\n**那课表呢？** 那里的线可以交叉，所以可能需要五种、十种甚至一百种颜色。课表很大时，要找到最好的结果非常费时间，所以人们满足于一个不错的结果。',
    en: '**Why turn the map into points and lines?** Because the size and shape of the countries do not matter. All that counts is who borders on whom. Such a drawing of points and lines is called a [[graph_netz|graph]]. For the computer it is a list of pairs.\n\n**Why does even or odd make such a difference?** Go round the ring and alternate: red, blue, red, blue. With an even number you arrive with blue at the red start, which fits. With an odd number you arrive with red, and red is already there. You need a third colour.\n\n**How do you prove that fewer will not do?** You look for countries that **all** touch each other. Each of them needs a colour of its own. In the ring with five countries there are no four like this, and yet you need four colours. There only the idea of alternating helps.\n\n**Why does the order matter for the simple rule?** The rule looks only at neighbours that are already painted. It does not know what is still to come. So it settles on red for country 4 without suspecting that this puts country 3 in a tight spot. Because it always takes what looks good at the moment, this is called a [[gieriges_verfahren|greedy method]].\n\n**Is there a better order?** It often helps to begin with the countries that have the most neighbours. That is no guarantee.\n\n**Why are four colours always enough for maps?** Because borders cannot cross each other on paper. Five countries that all touch each other cannot even be drawn. The complete proof is much harder. It was managed only in 1976 with the help of a computer.\n\n**And with timetables?** There lines may cross. Then five, ten or a hundred colours may be needed. Finding the best result takes very long for large timetables, so people are content with a good one.'
  },
  formula: {
    intro: { de: 'Die Regel, nach der der Computer malt:', zh: '计算机上色的规则：', en: 'The rule by which the computer paints:' },
    eq: {
      de: 'Farbe eines Landes = kleinste Nummer, die kein bemalter Nachbar hat',
      zh: '一个国家的颜色 = 已着色的邻居都没用过的最小编号',
      en: 'colour of a country = smallest number that no painted neighbour has'
    },
    read: {
      de: 'Nummeriere die Farben. Geh die Länder durch und nimm jedes Mal die erste freie Nummer.',
      zh: '给颜色编号。逐个处理国家，每次取第一个空着的编号。',
      en: 'Number the colours. Go through the countries and each time take the first free number.'
    },
    symbols: [
      [
        { de: 'Nachbar', zh: '邻居', en: 'neighbour' },
        {
          de: 'ein Land mit gemeinsamer Grenzlinie, eine Ecke genügt nicht',
          zh: '有共同边界线的国家，只碰到一个角不算',
          en: 'a country with a shared border line, a corner is not enough'
        }
      ]
    ],
    example: {
      de: 'Fünf Prüfungen: Mathe, Englisch, Bio, Kunst, Sport. Jemand hat Mathe und Englisch, jemand Mathe und Bio, jemand Englisch und Bio, jemand Bio und Kunst. Wie viele Termine braucht man?\n\n1. Linien: M–E, M–B, E–B, B–K. Sport hat keine.\n\n2. M, E und B stören sich alle gegenseitig: mindestens 3 Termine\n\n3. Regel: Mathe 1, Englisch 2, Bio 3, Kunst 1, Sport 1\n\nEs geht also mit 3 Terminen, und weniger ist nicht möglich.',
      zh: '五门考试：数学、英语、生物、美术、体育。有人同时考数学和英语，有人数学和生物，有人英语和生物，有人生物和美术。需要几个考试时间？\n\n1. 连线：数–英、数–生、英–生、生–美。体育没有连线。\n\n2. 数、英、生彼此都冲突：至少 3 个时间\n\n3. 按规则：数学 1，英语 2，生物 3，美术 1，体育 1\n\n所以 3 个时间就行，而且不可能更少。',
      en: 'Five exams: maths, English, biology, art, sport. Someone has maths and English, someone maths and biology, someone English and biology, someone biology and art. How many time slots do you need?\n\n1. Lines: M–E, M–B, E–B, B–A. Sport has none.\n\n2. M, E and B all disturb each other: at least 3 slots\n\n3. Rule: maths 1, English 2, biology 3, art 1, sport 1\n\nSo it works with 3 slots, and fewer is impossible.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Mehr Länder brauchen immer mehr Farben.“', zh: '“国家越多，需要的颜色越多。”', en: '"More countries always need more colours."' },
      fix: {
        de: 'Sieben Länder kamen mit 3 aus, sechs brauchten 4. Es kommt auf die Grenzen an.',
        zh: '七个国家用 3 种就行，六个却要 4 种。关键看边界。',
        en: 'Seven countries managed with 3, six needed 4. It depends on the borders.'
      }
    },
    {
      claim: { de: '„Die Regel hat 3 Farben gebraucht, also geht es nicht mit 2.“', zh: '“规则用了 3 种，所以 2 种不行。”', en: '"The rule needed 3 colours, so 2 are impossible."' },
      fix: {
        de: 'Ein Ergebnis zeigt nur, dass 3 reichen. Dass 2 nicht reichen, muss man eigens begründen.',
        zh: '一个结果只说明 3 种够用。要说 2 种不够，得另外论证。',
        en: 'A result only shows that 3 are enough. That 2 are not enough has to be justified separately.'
      }
    },
    {
      claim: { de: '„Vier Farben reichen für jeden Graphen.“', zh: '“任何图四种颜色都够。”', en: '"Four colours are enough for every graph."' },
      fix: {
        de: 'Nur wenn man ihn ohne Kreuzungen zeichnen kann, wie bei Landkarten in der Ebene.',
        zh: '只有能画得没有交叉时才行，比如平面上的地图。',
        en: 'Only if it can be drawn without crossings, as with maps in the plane.'
      }
    }
  ],
  life: {
    de: '**Deutschlandkarte.** Pause die 16 Bundesländer ab und färbe sie mit möglichst wenigen Farben. Thüringen hat fünf Nachbarn im Ring um sich herum, daher brauchst du wirklich vier.\n\n**Sudoku.** 81 Felder sind die Punkte, 9 Ziffern die Farben. Verbunden sind Felder in derselben Zeile, Spalte oder im selben Block.\n\n**Mobilfunk.** Benachbarte Funkmasten sollen sich nicht stören. Jeder bekommt eine Frequenz, die kein Nachbar hat.\n\n**Sitzordnung.** Schreib auf, wer nicht mit wem an einem Tisch sitzen soll. Färbe die Punkte: Jede Farbe ist ein Tisch.',
    zh: '**德国地图。** 描下 16 个联邦州，用尽量少的颜色涂。图林根州被五个邻居围成一圈，所以确实需要四种颜色。\n\n**数独。** 81 个格子是点，9 个数字是颜色。同一行、同一列或同一宫的格子之间有连线。\n\n**手机信号。** 相邻的基站不能互相干扰，每个都得到一个邻居没有的频率。\n\n**座位安排。** 写下谁和谁不该坐同一桌。给点上色：每种颜色就是一张桌子。',
    en: '**Map of Germany.** Trace the 16 federal states and colour them with as few colours as possible. Thuringia has five neighbours in a ring around it, so you really need four.\n\n**Sudoku.** 81 squares are the points, 9 digits the colours. Squares in the same row, column or block are connected.\n\n**Mobile phones.** Neighbouring masts should not disturb each other. Each gets a frequency that no neighbour has.\n\n**Seating plan.** Write down who should not sit at a table with whom. Colour the points: every colour is a table.'
  },
  quiz: [
    {
      q: {
        de: 'Sieben Länder bilden einen Ring ohne Mitte. Jedes grenzt nur an seine beiden Nachbarn. Wie viele Farben braucht man mindestens?',
        zh: '七个国家围成一个环，没有中间国，每个只和左右两个相邻。最少需要几种颜色？',
        en: 'Seven countries form a ring without a middle. Each borders only on its two neighbours. How many colours do you need at least?'
      },
      options: [{ de: '2', zh: '2', en: '2' }, { de: '3', zh: '3', en: '3' }, { de: '7', zh: '7', en: '7' }],
      answer: 1,
      explain: { de: 'Sieben ist ungerade, das Abwechseln geht nicht auf.', zh: '七是奇数，没法交替。', en: 'Seven is odd, so alternating does not work out.' }
    },
    {
      q: {
        de: 'Ein Schachbrett: Felder mit gemeinsamer Kante sind Nachbarn. Wie viele Farben reichen?',
        zh: '国际象棋棋盘：有公共边的格子算相邻。几种颜色就够？',
        en: 'A chessboard: squares with a shared edge are neighbours. How many colours are enough?'
      },
      options: [{ de: '4', zh: '4', en: '4' }, { de: '3', zh: '3', en: '3' }, { de: '2', zh: '2', en: '2' }],
      answer: 2,
      explain: { de: 'Schwarz und Weiß, jede Nachbarschaft ist verschiedenfarbig.', zh: '黑和白，相邻的颜色都不同。', en: 'Black and white, all neighbours have different colours.' }
    },
    {
      q: {
        de: 'Vier Kinder vertragen sich alle gegenseitig nicht, ein fünftes mit allen. Wie viele Tische braucht man mindestens?',
        zh: '四个孩子彼此全都合不来，第五个和谁都合得来。最少需要几张桌子？',
        en: 'Four children all do not get on with each other, a fifth gets on with everyone. How many tables do you need at least?'
      },
      options: [{ de: '4', zh: '4', en: '4' }, { de: '5', zh: '5', en: '5' }, { de: '2', zh: '2', en: '2' }],
      answer: 0,
      explain: {
        de: 'Jedes der vier braucht einen eigenen, das fünfte setzt sich dazu.',
        zh: '四个孩子各要一张，第五个随便坐一张。',
        en: 'Each of the four needs one of their own, the fifth joins one.'
      }
    }
  ],
  ledger: [
    { v: 81, calc: () => 9 * 9, note: '' },
    { v: 7, calc: () => 6 + 1, note: 'text: seven countries' },
    { v: 6, calc: () => 5 + 1, note: 'text: six countries' },
    { v: 16, calc: () => 13 + 3, note: 'federal states' }
  ]
});
