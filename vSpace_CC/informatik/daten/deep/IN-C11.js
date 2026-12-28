/* IN-C11 · Wissen: Der billigste Spannbaum */
Lab.deep({
  id: 'IN-C11',
  lead: {
    de: 'Alle verbinden, nichts doppelt, so billig wie möglich: Bei dieser Aufgabe führt der einfachste Gedanke wirklich zum Besten. Das ist seltener, als man denkt.',
    zh: '全部连通，不重复，尽量便宜：在这个问题上，最简单的想法真的能得到最好的结果。这比想象的要少见。',
    en: 'Connect everyone, nothing double, as cheaply as possible: in this task the simplest idea really leads to the best. That is rarer than you think.'
  },
  seen: {
    de: 'Sieben Dörfer, 11 mögliche Kabel, Kosten in tausend Euro:\n\n<table><tr><th>Bau</th><th>Kabel</th><th>Kosten</th></tr><tr><td>alles</td><td>11</td><td>439</td></tr><tr><td>nur ein Ring</td><td>7</td><td>266</td></tr><tr><td>immer das billigste, ohne Ring</td><td>6</td><td>215</td></tr></table>\n\nUnter allen 144 Netzen mit 6 Kabeln war keines billiger als 215 und keines teurer als 267.',
    zh: '七个村庄，11 根可选电缆，费用单位是千欧元：\n\n<table><tr><th>方案</th><th>电缆</th><th>费用</th></tr><tr><td>全部</td><td>11</td><td>439</td></tr><tr><td>只建一个环</td><td>7</td><td>266</td></tr><tr><td>总取最便宜的，不成环</td><td>6</td><td>215</td></tr></table>\n\n全部 144 种 6 根电缆的网络中，没有比 215 便宜的，也没有比 267 贵的。',
    en: 'Seven villages, 11 possible cables, costs in thousand euros:\n\n<table><tr><th>building</th><th>cables</th><th>costs</th></tr><tr><td>everything</td><td>11</td><td>439</td></tr><tr><td>only a ring</td><td>7</td><td>266</td></tr><tr><td>always the cheapest, without a ring</td><td>6</td><td>215</td></tr></table>\n\nAmong all 144 networks with 6 cables none was cheaper than 215 and none more expensive than 267.'
  },
  why: {
    de: '**Warum genau 6 Kabel?** Am Anfang steht jedes Dorf für sich: 7 Teile. Ein sinnvolles Kabel macht aus zwei Teilen einen. Um von 7 auf 1 zu kommen, braucht es 6 solche Schritte. Jedes Kabel mehr würde innerhalb eines Teils liegen und einen Ring schließen.\n\n**Warum darf man einen Ring immer auftrennen?** In einem Ring kommt man von jedem Dorf zu jedem anderen auf zwei Wegen. Nimmt man ein Kabel weg, bleibt der andere Weg. Also lohnt sich in einem billigsten Netz kein Ring: Man könnte sein teuerstes Kabel streichen und Geld sparen.\n\n**Warum ist die gierige Regel hier sicher?** Stell dir die Dörfer in zwei Gruppen geteilt vor. Irgendein Kabel **muss** die Gruppen verbinden. Nimm das billigste davon. Hätte jemand ein Netz mit einem teureren an dieser Stelle, könnte er es gegen das billigste austauschen. Das Netz hängt weiter zusammen und kostet weniger.\n\n**Und warum gilt das nicht beim Rucksack?** Dort nimmt ein Ding den anderen den Platz weg. Hier nimmt ein Kabel den anderen nichts weg, außer sie sind ohnehin überflüssig. Ob ein [[gieriges_verfahren|gieriges Verfahren]] sicher ist, muss man deshalb bei jeder Aufgabe neu beweisen.\n\n**Wie merkt der Computer, dass sich ein Ring schließt?** Er gibt jedem Teil einen Anführer. Bei einem neuen Kabel fragt er beide Enden: Wer ist dein Anführer? Ist es derselbe, wäre es ein Ring. Sind es zwei verschiedene, wird gebaut, und einer der Anführer ordnet sich dem anderen unter. Das geht auch bei Millionen Punkten blitzschnell.\n\n**Was dauert dann am längsten?** Das Sortieren der Kabel nach Preis. Bei einer Million Kabeln ist das in weniger als einer Sekunde erledigt. Alle [[spannbaum|Spannbäume]] durchzuprobieren wäre dagegen hoffnungslos: Sind 20 Dörfer alle miteinander verbindbar, gibt es davon 20 hoch 18.\n\n**Gibt es noch einen anderen Weg?** Ja. Man fängt in einem Dorf an und nimmt immer das billigste Kabel, das ein **neues** Dorf anschließt. Das Netz wächst wie ein Pilz. Am Ende kommt dieselbe Summe heraus. Sind alle Preise verschieden, ist es sogar genau dasselbe Netz.\n\n**Ist der billigste Baum auch der mit den kürzesten Wegen?** Nein! Die Gesamtlänge ist am kleinsten, aber zwischen zwei Dörfern kann der Weg ein großer Umweg sein. Wer schnelle Verbindungen will, stellt eine andere Aufgabe, nämlich die vom Navi.\n\n**Darf man Zwischenpunkte erfinden?** Hier nicht. Dürfte man mitten auf dem Feld einen Verteilerkasten aufstellen, ginge es oft noch etwas kürzer. Dann wird die Aufgabe aber plötzlich so schwer wie die Rundreise.\n\n**Warum baut man echte Netze nicht so?** Weil ein Baum keine Reserve hat. Ein Bagger, ein Kabel, und die Hälfte ist offline. Das europäische Stromnetz ist so geplant, dass jede einzelne Leitung ausfallen darf. Der Spannbaum sagt den Planern, was mindestens nötig ist. Danach entscheiden sie, wo zusätzliche Kabel am meisten Sicherheit bringen.\n\n**Wer hat das erfunden?** Otakar Borůvka sollte 1926 ein Stromnetz für Südmähren planen und schrieb das Verfahren auf. Computer gab es noch nicht. Unsere Regel mit dem Sortieren stammt von Joseph Kruskal aus dem Jahr 1956.',
    zh: '**为什么正好 6 根？** 一开始每个村庄各自独立：7 个部分。一根有用的电缆把两个部分变成一个。从 7 到 1，需要 6 步。再多一根，就在同一部分内部，会闭合成环。\n\n**为什么环总可以拆开？** 在环里，任意两个村庄之间都有两条路。拿掉一根电缆，另一条路还在。所以最便宜的网络里不值得有环：可以删掉其中最贵的那根来省钱。\n\n**为什么贪心规则在这里靠得住？** 设想把村庄分成两组。总得有某根电缆**必须**连接这两组。取其中最便宜的。如果有人在这里用了更贵的一根，就可以换成最便宜的，网络仍然连通，费用却更低。\n\n**为什么背包问题就不行？** 在那里，一件物品会占掉别的物品的位置。而这里，一根电缆不会妨碍别的，除非它们本来就是多余的。所以[[gieriges_verfahren|贪心算法]]是否可靠，每个问题都得重新证明。\n\n**计算机怎么发现要成环了？** 它给每个部分指定一个头领。来了新电缆，就问两端：你的头领是谁？相同就会成环。不同就修建，并让一个头领听命于另一个。即使有几百万个点，也快如闪电。\n\n**那么哪一步最费时间？** 按价格给电缆排序。一百万根电缆，不到一秒就排好。而把所有[[spannbaum|生成树]]都试一遍则毫无希望：如果 20 个村庄两两都能连，就有 20 的 18 次方种。\n\n**还有别的办法吗？** 有。从一个村庄开始，总是取能连上一个**新**村庄的最便宜的电缆，网络像蘑菇一样长大。最后总和一样。如果价格都不相同，得到的甚至就是同一个网络。\n\n**最便宜的树，路也最短吗？** 不！总长最小，但两个村庄之间可能要绕很大的弯。想要快速的连接，就是另一个问题了，也就是导航的问题。\n\n**可以自己加中间点吗？** 这里不行。如果允许在田野中间放一个分线箱，往往还能再短一些。但那样问题一下子就变得和环游一样难。\n\n**为什么真正的网络不这样建？** 因为树没有备用。一台挖土机，一根电缆，一半地方就断网了。欧洲电网的设计要求任何一条线路都可以出故障。生成树告诉规划者最少需要什么，然后他们再决定，在哪里多加电缆最能提高安全性。\n\n**是谁发明的？** 1926 年，奥塔卡尔·博鲁夫卡要为南摩拉维亚规划电网，写下了这种方法，那时还没有计算机。我们这条先排序的规则来自约瑟夫·克鲁斯卡尔，时间是 1956 年。',
    en: '**Why exactly 6 cables?** At the beginning every village stands on its own: 7 parts. A useful cable makes one part out of two. To get from 7 to 1, 6 such steps are needed. Every further cable would lie inside one part and close a ring.\n\n**Why may a ring always be cut open?** In a ring you get from every village to every other by two ways. If you take one cable away, the other way remains. So a ring does not pay in a cheapest network: you could remove its most expensive cable and save money.\n\n**Why is the greedy rule safe here?** Imagine the villages divided into two groups. Some cable **has to** connect the groups. Take the cheapest of them. If someone had a network with a more expensive one at this place, they could exchange it for the cheapest. The network still hangs together and costs less.\n\n**And why does this not hold for the rucksack?** There one thing takes room away from the others. Here a cable takes nothing away from the others, unless they are superfluous anyway. So whether a [[gieriges_verfahren|greedy method]] is safe has to be proved anew for every task.\n\n**How does the computer notice that a ring is closing?** It gives every part a leader. With a new cable it asks both ends: who is your leader? If it is the same one, it would be a ring. If there are two different ones, the cable is built, and one of the leaders submits to the other. This is lightning fast even with millions of points.\n\n**What takes longest then?** Sorting the cables by price. With a million cables that is done in less than a second. Trying out all the [[spannbaum|spanning trees]], on the other hand, would be hopeless: if 20 villages can all be connected with each other, there are 20 to the power of 18 of them.\n\n**Is there another way?** Yes. You start in one village and always take the cheapest cable that connects a **new** village. The network grows like a mushroom. In the end the same sum comes out. If all the prices are different, it is even exactly the same network.\n\n**Is the cheapest tree also the one with the shortest ways?** No! The total length is smallest, but between two villages the way can be a big detour. Whoever wants fast connections sets a different task, namely that of the satnav.\n\n**May you invent points in between?** Not here. If you were allowed to put up a distribution box in the middle of a field, it would often be a little shorter still. But then the task suddenly becomes as hard as the round trip.\n\n**Why are real networks not built like this?** Because a tree has no reserve. One digger, one cable, and half of it is offline. The European power grid is planned so that any single line may fail. The spanning tree tells the planners what is needed at least. After that they decide where additional cables bring the most safety.\n\n**Who invented this?** In 1926 Otakar Borůvka was to plan a power network for southern Moravia and wrote down the method. There were no computers yet. Our rule with the sorting comes from Joseph Kruskal and dates from 1956.'
  },
  formula: {
    intro: { de: 'Wie viele Kabel hat ein Netz ohne Ringe?', zh: '没有环的网络有几根电缆？', en: 'How many cables does a network without rings have?' },
    eq: { de: 'Kabel = Dörfer − 1', zh: '电缆数 = 村庄数 − 1', en: 'cables = villages − 1' },
    read: {
      de: 'In jedem Baum gibt es genau eine Verbindung weniger als Punkte.',
      zh: '任何一棵树，连线数都恰好比点数少一。',
      en: 'In every tree there is exactly one connection fewer than points.'
    },
    symbols: [
      [
        { de: 'Baum', zh: '树', en: 'tree' },
        { de: 'ein Netz, das zusammenhängt und keinen Ring hat', zh: '连通而且没有环的网络', en: 'a network that hangs together and has no ring' }
      ]
    ],
    example: {
      de: 'Fünf Häuser P, Q, R, S, T. Mögliche Leitungen in Metern: P–Q 20, Q–R 25, P–R 30, R–S 35, S–T 40, R–T 50.\n\n1. Sortiert: 20, 25, 30, 35, 40, 50\n\n2. P–Q bauen, Q–R bauen\n\n3. P–R weglassen: P und R hängen schon über Q zusammen\n\n4. R–S bauen, S–T bauen. Jetzt sind es 5 − 1 = 4 Leitungen, fertig\n\n5. Länge: 20 + 25 + 35 + 40 = 120 m',
      zh: '五座房子 P、Q、R、S、T。可选线路（米）：P–Q 20，Q–R 25，P–R 30，R–S 35，S–T 40，R–T 50。\n\n1. 排序：20、25、30、35、40、50\n\n2. 建 P–Q，建 Q–R\n\n3. 不建 P–R：P 和 R 已经经过 Q 连通\n\n4. 建 R–S，建 S–T。现在有 5 − 1 = 4 条，完成\n\n5. 长度：20 + 25 + 35 + 40 = 120 m',
      en: 'Five houses P, Q, R, S, T. Possible lines in metres: P–Q 20, Q–R 25, P–R 30, R–S 35, S–T 40, R–T 50.\n\n1. Sorted: 20, 25, 30, 35, 40, 50\n\n2. Build P–Q, build Q–R\n\n3. Leave out P–R: P and R already hang together via Q\n\n4. Build R–S, build S–T. Now there are 5 − 1 = 4 lines, finished\n\n5. Length: 20 + 25 + 35 + 40 = 120 m'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das teuerste Kabel wird nie gebaut.“', zh: '“最贵的电缆永远不会建。”', en: '"The most expensive cable is never built."' },
      fix: { de: 'Ist es die einzige Verbindung zu einem Dorf, muss es sein.', zh: '如果它是通往某个村庄的唯一连接，就非建不可。', en: 'If it is the only connection to a village, it has to be.' }
    },
    {
      claim: { de: '„Man nimmt einfach die sechs billigsten.“', zh: '“直接取最便宜的六根就行。”', en: '"You simply take the six cheapest."' },
      fix: {
        de: 'Das sechste schloss hier einen Ring, und Dorf C und F wären abgeschnitten geblieben.',
        zh: '这里第六根会成环，C 和 F 两个村庄就仍然连不上。',
        en: 'The sixth closed a ring here, and villages C and F would have stayed cut off.'
      }
    },
    {
      claim: { de: '„Im billigsten Netz ist auch jeder Weg der kürzeste.“', zh: '“最便宜的网络里，每条路也最短。”', en: '"In the cheapest network every way is the shortest too."' },
      fix: {
        de: 'Von D nach G ginge es direkt für 42. Im Baum führt der Weg über A, B und E.',
        zh: '从 D 到 G 直接走是 42，在树里却要经过 A、B 和 E。',
        en: 'From D to G it would be 42 directly. In the tree the way leads via A, B and E.'
      }
    },
    {
      claim: { de: '„Ringe sind immer ein Fehler.“', zh: '“有环就是错误。”', en: '"Rings are always a mistake."' },
      fix: {
        de: 'Sie kosten mehr, aber sie retten das Netz, wenn eine Leitung ausfällt.',
        zh: '环要多花钱，但线路出故障时能救整个网络。',
        en: 'They cost more, but they save the network when a line fails.'
      }
    }
  ],
  life: {
    de: '**Lichterkette.** Verbinde sechs Lampen im Zimmer mit möglichst wenig Schnur. Miss alle Abstände, sortiere sie und wende die Regel an.\n\n**Labyrinth.** Zeichne ein Gitter und streiche Wände in zufälliger Reihenfolge, aber nur, wenn dadurch kein Rundweg entsteht. So bekommst du ein Labyrinth mit genau einem Weg zwischen je zwei Feldern.\n\n**Schaltungen.** Alle Masseanschlüsse einer Leiterplatte müssen verbunden sein. Der billigste Spannbaum spart Kupfer.\n\n**Verwandtschaft.** Biologen verbinden Bakterien nach der Ähnlichkeit ihrer Erbanlagen zu so einem Baum. So sieht man, wer sich bei einem Ausbruch bei wem angesteckt haben könnte.',
    zh: '**彩灯。** 用尽量短的线把房间里六盏灯连起来。量出所有距离，排序，再用这条规则。\n\n**迷宫。** 画一个方格网，按随机顺序拆墙，但只有不产生环路时才拆。这样得到的迷宫，任意两格之间正好只有一条路。\n\n**电路板。** 电路板上所有接地点都要连在一起，最小生成树能节省铜。\n\n**亲缘关系。** 生物学家按基因的相似程度，把细菌连成这样的树，就能看出疫情中谁可能传染了谁。',
    en: '**String of lights.** Connect six lamps in a room with as little cord as possible. Measure all the distances, sort them and apply the rule.\n\n**Maze.** Draw a grid and remove walls in random order, but only if no round trip arises. This gives you a maze with exactly one way between any two squares.\n\n**Circuits.** All the earth connections of a circuit board have to be joined. The cheapest spanning tree saves copper.\n\n**Relationships.** Biologists connect bacteria by the similarity of their genes into such a tree. In this way you see who could have infected whom in an outbreak.'
  },
  quiz: [
    {
      q: {
        de: 'Ein zusammenhängendes Netz hat 10 Punkte und 12 Leitungen. Wie viele kann man höchstens entfernen, ohne dass es zerfällt?',
        zh: '一个连通的网络有 10 个点、12 条线。最多能去掉几条而不散开？',
        en: 'A connected network has 10 points and 12 lines. How many can be removed at most without it falling apart?'
      },
      options: [{ de: '2', zh: '2', en: '2' }, { de: '3', zh: '3', en: '3' }, { de: '9', zh: '9', en: '9' }],
      answer: 1,
      explain: { de: 'Der Baum braucht 9 Leitungen, 12 − 9 = 3.', zh: '树需要 9 条，12 − 9 = 3。', en: 'The tree needs 9 lines, 12 − 9 = 3.' }
    },
    {
      q: {
        de: 'Alle Preise steigen um genau 10 000 €. Welche Kabel wählt die Regel jetzt?',
        zh: '所有价格都正好涨了 10 000 欧元。规则现在会选哪些电缆？',
        en: 'All the prices rise by exactly €10,000. Which cables does the rule choose now?'
      },
      options: [
        { de: 'ganz andere', zh: '完全不同的', en: 'completely different ones' },
        { de: 'weniger als vorher', zh: '比以前少', en: 'fewer than before' },
        { de: 'dieselben', zh: '同样的', en: 'the same ones' }
      ],
      answer: 2,
      explain: { de: 'Die Reihenfolge nach dem Preis bleibt gleich.', zh: '按价格排的顺序没有变。', en: 'The order by price stays the same.' }
    },
    {
      q: { de: 'Was prüft der Computer, bevor er ein Kabel baut?', zh: '修建一根电缆之前，计算机检查什么？', en: 'What does the computer check before it builds a cable?' },
      options: [
        { de: 'ob beide Enden schon zum selben Teil gehören', zh: '两端是否已经属于同一部分', en: 'whether both ends already belong to the same part' },
        { de: 'ob es das kürzeste Dorf erreicht', zh: '是否到达最近的村庄', en: 'whether it reaches the nearest village' },
        { de: 'ob die Summe eine gerade Zahl ist', zh: '总和是不是偶数', en: 'whether the sum is an even number' }
      ],
      answer: 0,
      explain: { de: 'Dann würde sich ein Ring schließen.', zh: '那样会闭合成环。', en: 'Then a ring would close.' }
    }
  ],
  ledger: [
    { v: 215, calc: () => 31 + 32 + 33 + 35 + 41 + 43, note: '' },
    { v: 266, calc: () => 32 + 43 + 41 + 44 + 33 + 42 + 31, note: '' },
    { v: 439, calc: () => 32 + 31 + 45 + 43 + 35 + 47 + 41 + 46 + 42 + 44 + 33, note: '' },
    { v: 120, calc: () => 20 + 25 + 35 + 40, note: '' },
    { v: 4, calc: () => 5 - 1, note: '' },
    { v: 3, calc: () => 12 - 9, note: '' },
    { v: 9, calc: () => 10 - 1, note: '' }
  ]
});
