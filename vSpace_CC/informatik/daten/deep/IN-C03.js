/* IN-C03 · Wissen: Der schnellste Weg */
Lab.deep({
  id: 'IN-C03',
  lead: {
    de: 'Der Dijkstra-Algorithmus breitet sich vom Start aus wie Wasser. Er hakt immer den Ort ab, der als nächster erreicht wird. Darum ist die erste Ankunft am Ziel garantiert die schnellste.',
    zh: '迪杰斯特拉算法像水一样从起点向外扩散，总是勾掉下一个到达的地点。所以第一次到达终点时，走的一定是最快的路。',
    en: 'Dijkstra’s algorithm spreads out from the start like water. It always ticks off the place that is reached next. That is why the first arrival at the destination is guaranteed to be the fastest.'
  },
  seen: {
    de: 'Drei Wege von S nach Z:\n\n<table><tr><th>Idee</th><th>Weg</th><th>Minuten</th></tr><tr><td>direkt</td><td>S, Z</td><td>13</td></tr><tr><td>immer die kürzeste nächste</td><td>S, A, C, E, Z</td><td>15</td></tr><tr><td>Dijkstra</td><td>S, B, D, Z</td><td>11</td></tr></table>\n\nMit Stau zwischen B und D war S, A, D, Z mit 12 Minuten am schnellsten.',
    zh: '从 S 到 Z 的三条路：\n\n<table><tr><th>想法</th><th>路线</th><th>分钟</th></tr><tr><td>直达</td><td>S、Z</td><td>13</td></tr><tr><td>总选下一段最短的</td><td>S、A、C、E、Z</td><td>15</td></tr><tr><td>迪杰斯特拉</td><td>S、B、D、Z</td><td>11</td></tr></table>\n\nB 和 D 之间堵车时，S、A、D、Z 最快，12 分钟。',
    en: 'Three ways from S to Z:\n\n<table><tr><th>idea</th><th>way</th><th>minutes</th></tr><tr><td>direct</td><td>S, Z</td><td>13</td></tr><tr><td>always the shortest next</td><td>S, A, C, E, Z</td><td>15</td></tr><tr><td>Dijkstra</td><td>S, B, D, Z</td><td>11</td></tr></table>\n\nWith the traffic jam between B and D, S, A, D, Z was fastest with 12 minutes.'
  },
  why: {
    de: '**Was ist ein Graph genau?** Er besteht aus Punkten, den **Knoten**, und aus Linien, den **Kanten**. Hier haben die Kanten Zahlen, also Fahrzeiten. Wo die Punkte auf der Karte liegen, ist dem Computer egal. Wichtig ist nur, was womit verbunden ist.\n\n**Wer hat damit angefangen?** 1736 fragte man sich in Königsberg, ob man bei einem Spaziergang jede der sieben Brücken genau einmal überqueren kann. Leonhard Euler zeichnete die Stadt als [[graph_netz|Graph]] und bewies: Es geht nicht. An vier Stellen kamen ungerade viele Brücken an, und damit bleibt man irgendwo stecken.\n\n**Warum probiert man nicht alle Wege durch?** In einer kleinen Stadt ginge das. Doch an jeder Kreuzung verzweigen sich die Möglichkeiten. Schon bei 50 Kreuzungen mit je drei Richtungen gäbe es mehr Wege, als ein Computer in tausend Jahren prüfen könnte.\n\n**Warum ist die erste Ankunft die beste?** Das Verfahren hakt immer den Ort mit der kleinsten Zeit ab. Käme man später auf einem anderen Weg noch einmal dorthin, müsste man vorher über einen Ort, der noch gar nicht abgehakt ist. Der ist aber schon weiter entfernt. Schneller kann es also nicht werden.\n\n**Wann geht das schief?** Wenn eine Straße eine negative Zeit hätte, also Zeit schenken würde. Bei Autos gibt es das nicht. Rechnet man aber mit Geld oder Energie, kann ein Stück etwas einbringen. Dann braucht man ein anderes Verfahren.\n\n**Warum scheitert die gierige Idee?** Sie nimmt an jeder Kreuzung das Bequemste und sieht nicht weiter als eine Straße. Solche Verfahren heißen in der Informatik wirklich **gierig**. Manchmal sind sie perfekt, etwa beim Wechselgeld mit Euromünzen. Hier nicht.\n\n**Wie schafft ein Navi Millionen Kreuzungen?** Mit zwei Tricks. Erstens schaut es vorwärts und schätzt für jeden Ort, wie weit es Luftlinie noch bis zum Ziel ist. Orte in der falschen Richtung kommen so später dran. Dieses Verfahren heißt **A-Stern**. Zweitens hat es Abkürzungen zwischen Autobahnen schon vorher ausgerechnet.\n\n**Woher weiß es vom Stau?** Von den Handys der anderen. Viele Telefone melden, wie schnell sie sich bewegen. Kriechen auf einer Straße zwanzig Handys mit 5 km/h, steht dort wohl eine Schlange. Dann bekommt die Kante eine größere Zahl.\n\n**Kann das Navi selbst Stau machen?** Ja! Schickt es alle auf dieselbe Ausweichstrecke, wird die auch voll. Seltsamer noch: Eine neue Straße kann den Verkehr für alle langsamer machen, wenn jeder nur an sich denkt. Das bewies der Mathematiker Dietrich Braess 1968.\n\n**Wo gibt es noch solche Graphen?** In Spielen suchen sich Figuren damit einen Weg um Mauern herum. Im Internet finden [[router|Router]] Wege für Pakete. In der Biologie sucht man die kürzeste Kette von Reaktionen in einer Zelle.\n\n**Gibt es Wegeprobleme, die man nicht gut lösen kann?** Ja, und sie klingen ganz ähnlich: Ein Paketbote will 50 Adressen besuchen und möglichst kurz fahren. Dafür kennt niemand ein Verfahren, das immer schnell ist. Wer eins findet oder beweist, dass es keins gibt, bekommt eine Million Dollar.\n\n**Wer war Dijkstra?** Ein Informatiker aus den Niederlanden. Er erzählte, das Verfahren sei ihm 1956 in zwanzig Minuten in einem Café in Amsterdam eingefallen, ohne Papier und Bleistift. Veröffentlicht hat er es erst drei Jahre später.',
    zh: '**图到底是什么？** 它由点（**顶点**）和线（**边**）组成。这里的边带有数字，也就是行车时间。点在地图上的位置对计算机无所谓，重要的只是谁和谁相连。\n\n**这门学问是谁开创的？** 1736 年，柯尼斯堡的人们想知道，散步时能否把七座桥每座恰好走一次。欧拉把城市画成一张[[graph_netz|图]]，并证明：不可能。有四个地方连着奇数座桥，这样总会在某处走不下去。\n\n**为什么不把所有路线都试一遍？** 小城市可以。但每个路口都会分岔。只要有 50 个路口、每处三个方向，路线就多到计算机一千年也查不完。\n\n**为什么第一次到达就是最快的？** 这个方法总是勾掉时间最短的地点。如果以后从别的路再到那里，之前必定经过一个还没有勾掉的地点，而那个地点已经更远了。所以不可能更快。\n\n**什么时候会出错？** 如果某条路的时间是负数，也就是“送”你时间。开车没有这种事，但计算金钱或能量时，某一段可能带来收益。那就需要别的方法。\n\n**贪心的想法为什么失败？** 它在每个路口都选最省事的，只看得见下一条路。信息学里真的把这类方法叫做**贪心算法**。有时它很完美，比如用欧元硬币找零。在这里却不行。\n\n**导航怎样处理几百万个路口？** 靠两个诀窍。第一，它会朝前看，估计每个地点离终点的直线距离，方向不对的地点就晚一点再查。这种方法叫 **A 星算法**。第二，高速公路之间的捷径已经事先算好。\n\n**它怎么知道堵车？** 靠别人的手机。许多手机会报告自己的移动速度。如果一条路上有二十部手机以 5 km/h 爬行，那里多半排起了长队，这条边的数字就会变大。\n\n**导航自己会造成堵车吗？** 会！如果它让所有人都走同一条绕行路，那条路也会堵。更奇怪的是：如果人人只顾自己，新修一条路反而可能让所有人都变慢。数学家迪特里希·布雷斯 1968 年证明了这一点。\n\n**哪里还有这样的图？** 游戏里的角色用它绕过墙壁找路。互联网上，[[router|路由器]]用它给数据包找路。生物学家用它寻找细胞里最短的反应链。\n\n**有没有难以解决的路线问题？** 有，而且听起来很相似：快递员要去 50 个地址，希望总路程最短。没有人知道一种总是很快的方法。谁能找到，或者证明不存在，就能得到一百万美元。\n\n**迪杰斯特拉是谁？** 一位荷兰计算机科学家。他说，1956 年在阿姆斯特丹的一家咖啡馆里，他没用纸笔，二十分钟就想出了这个方法。三年后才发表。',
    en: '**What exactly is a graph?** It consists of points, the **nodes**, and of lines, the **edges**. Here the edges have numbers, namely travel times. Where the points lie on the map does not matter to the computer. All that matters is what is connected to what.\n\n**Who started it?** In 1736 people in Königsberg wondered whether you could cross each of the seven bridges exactly once on a walk. Leonhard Euler drew the city as a [[graph_netz|graph]] and proved: it is impossible. At four places an odd number of bridges arrived, and so you get stuck somewhere.\n\n**Why not try out all the ways?** In a small town that would work. But at every junction the possibilities branch. With just 50 junctions with three directions each there would be more ways than a computer could check in a thousand years.\n\n**Why is the first arrival the best?** The method always ticks off the place with the smallest time. If you came there again later by another way, you would first have to pass through a place that has not been ticked off yet. But that one is already further away. So it cannot get any faster.\n\n**When does this go wrong?** If a road had a negative time, that is, if it gave you time as a present. With cars this does not exist. But if you calculate with money or energy, a stretch can bring something in. Then you need another method.\n\n**Why does the greedy idea fail?** At every junction it takes the most convenient option and sees no further than one road. In computing such methods really are called **greedy**. Sometimes they are perfect, for example when giving change in euro coins. Here they are not.\n\n**How does a satnav manage millions of junctions?** With two tricks. First, it looks ahead and estimates for every place how far it still is to the destination as the crow flies. Places in the wrong direction then come later. This method is called **A-star**. Second, it has worked out shortcuts between motorways in advance.\n\n**How does it know about the traffic jam?** From other people’s phones. Many phones report how fast they are moving. If twenty phones are crawling along a road at 5 km/h, there is probably a queue. Then the edge gets a larger number.\n\n**Can the satnav itself cause traffic jams?** Yes! If it sends everyone along the same diversion, that fills up too. Stranger still: a new road can make the traffic slower for everyone if each thinks only of themselves. The mathematician Dietrich Braess proved this in 1968.\n\n**Where else are there such graphs?** In games, characters use them to find a way round walls. On the internet [[router|routers]] find ways for packets. In biology people look for the shortest chain of reactions in a cell.\n\n**Are there route problems that cannot be solved well?** Yes, and they sound quite similar: a parcel courier wants to visit 50 addresses and drive as short a distance as possible. Nobody knows a method for this that is always fast. Anyone who finds one or proves that there is none gets a million dollars.\n\n**Who was Dijkstra?** A computer scientist from the Netherlands. He said the method had come to him in twenty minutes in a café in Amsterdam in 1956, without pencil and paper. He published it only three years later.'
  },
  formula: {
    intro: { de: 'Der eine Schritt, der immer wiederholt wird:', zh: '不断重复的那一步：', en: 'The one step that is repeated again and again:' },
    eq: {
      de: 'neu(Ort) = kleinere von alt(Ort) und Zeit(vorher) + Straße',
      zh: '新(地点) = 取 旧(地点) 与 时间(前一地点) + 道路 中较小的',
      en: 'new(place) = smaller of old(place) and time(before) + road'
    },
    read: {
      de: 'Ist der Umweg über den gerade abgehakten Ort schneller als alles bisher, schreib die kleinere Zahl auf.',
      zh: '如果经过刚勾掉的地点比以前都快，就写下较小的数。',
      en: 'If going via the place just ticked off is faster than anything so far, write down the smaller number.'
    },
    symbols: [
      [
        { de: 'Zeit(vorher)', zh: '时间(前一地点)', en: 'time(before)' },
        { de: 'kürzeste Zeit bis zum eben abgehakten Ort', zh: '到刚勾掉的地点的最短时间', en: 'shortest time to the place just ticked off' }
      ],
      [{ de: 'Straße', zh: '道路', en: 'road' }, { de: 'Zahl an der Linie dorthin', zh: '连接线上的数字', en: 'number on the line there' }],
      [
        { de: 'alt(Ort)', zh: '旧(地点)', en: 'old(place)' },
        { de: 'bisher beste Zeit, am Anfang unendlich', zh: '目前最好的时间，开始时为无穷大', en: 'best time so far, infinite at the beginning' }
      ]
    ],
    example: {
      de: 'Straßen: S–A 2, S–B 5, A–B 1, A–Z 9, B–Z 4. Gesucht ist die Zeit bis Z.\n\n1. S abhaken: A = 2, B = 5\n\n2. Kleinste Zahl ist A = 2, abhaken. B über A: 2 + 1 = 3, besser als 5. Z über A: 2 + 9 = 11\n\n3. Kleinste Zahl ist B = 3, abhaken. Z über B: 3 + 4 = 7, besser als 11\n\n4. Z = 7, fertig. Rückwärts gelesen: Z von B, B von A, A von S.\n\nDer Weg S, A, B, Z dauert 7 Minuten, obwohl er die meisten Stationen hat.',
      zh: '道路：S–A 2，S–B 5，A–B 1，A–Z 9，B–Z 4。求到 Z 的时间。\n\n1. 勾掉 S：A = 2，B = 5\n\n2. 最小的是 A = 2，勾掉。经 A 到 B：2 + 1 = 3，比 5 好。经 A 到 Z：2 + 9 = 11\n\n3. 最小的是 B = 3，勾掉。经 B 到 Z：3 + 4 = 7，比 11 好\n\n4. Z = 7，完成。倒着读：Z 来自 B，B 来自 A，A 来自 S。\n\n路线 S、A、B、Z 要 7 分钟，虽然它经过的站最多。',
      en: 'Roads: S–A 2, S–B 5, A–B 1, A–Z 9, B–Z 4. We are looking for the time to Z.\n\n1. Tick off S: A = 2, B = 5\n\n2. The smallest number is A = 2, tick it off. B via A: 2 + 1 = 3, better than 5. Z via A: 2 + 9 = 11\n\n3. The smallest number is B = 3, tick it off. Z via B: 3 + 4 = 7, better than 11\n\n4. Z = 7, finished. Read backwards: Z from B, B from A, A from S.\n\nThe way S, A, B, Z takes 7 minutes although it has the most stops.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der kürzeste Weg ist der schnellste.“', zh: '“最短的路就是最快的路。”', en: '"The shortest way is the fastest."' },
      fix: {
        de: 'Das hängt davon ab, was die Zahlen bedeuten: Kilometer, Minuten oder Energie. Für jede Frage bekommt der Graph andere Zahlen.',
        zh: '这取决于数字的含义：公里、分钟还是能量。不同的问题，图上的数字也不同。',
        en: 'That depends on what the numbers mean: kilometres, minutes or energy. For each question the graph gets different numbers.'
      }
    },
    {
      claim: { de: '„Wenige Stationen, kurze Zeit.“', zh: '“站少就快。”', en: '"Few stops, short time."' },
      fix: {
        de: 'Im Labor war der direkte Weg langsamer als der über zwei Orte.',
        zh: '实验里，直达路比经过两个地点的路还慢。',
        en: 'In the lab the direct way was slower than the one via two places.'
      }
    },
    {
      claim: {
        de: '„An jeder Kreuzung das Beste wählen ergibt am Ende das Beste.“',
        zh: '“每个路口都选最好的，最后就是最好的。”',
        en: '"Choosing the best at every junction gives the best in the end."'
      },
      fix: {
        de: 'Das ist die gierige Idee. Sie führte zu 15 statt 11 Minuten.',
        zh: '这是贪心的想法，结果是 15 分钟，而不是 11 分钟。',
        en: 'That is the greedy idea. It led to 15 instead of 11 minutes.'
      }
    },
    {
      claim: { de: '„Das Navi sieht mich von oben.“', zh: '“导航从天上看着我。”', en: '"The satnav sees me from above."' },
      fix: {
        de: 'Die Satelliten senden nur Zeitsignale. Dein Gerät rechnet daraus selbst, wo es ist, und auch den Weg findet ein Programm am Boden.',
        zh: '卫星只发送时间信号。你的设备自己由此算出位置，路线也是地面上的程序找出来的。',
        en: 'The satellites only send time signals. Your device works out from them where it is, and the route too is found by a program on the ground.'
      }
    }
  ],
  life: {
    de: '**Dein Schulweg als Graph.** Zeichne Kreuzungen als Punkte, miss die Zeiten zwischen ihnen und rechne den schnellsten Weg aus. Stimmt er mit deinem überein?\n\n**Schnur-Modell.** Knote Schnüre mit passenden Längen aneinander und zieh Start und Ziel auseinander. Was zuerst straff wird, ist der kürzeste Weg.\n\n**Sechs Ecken.** Sind Menschen Knoten und Bekanntschaften Kanten, dann ist fast jeder mit fast jedem über etwa sechs Stationen verbunden.\n\n**Ameisen.** Sie markieren Wege mit Duft. Auf kurzen Wegen sammelt sich schneller mehr davon, und bald laufen alle dort.',
    zh: '**把上学路画成图。** 把路口画成点，量出点与点之间的时间，算出最快的路。和你平时走的一样吗？\n\n**绳子模型。** 把长度合适的绳子打结连起来，再把起点和终点往两边拉。最先绷直的就是最短的路。\n\n**六度分隔。** 把人看成顶点，把相识看成边，几乎任何两个人之间只隔大约六个人。\n\n**蚂蚁。** 它们用气味标记道路。短的路上气味积累得更快，不久大家都走那里。',
    en: '**Your way to school as a graph.** Draw junctions as points, measure the times between them and work out the fastest way. Does it match yours?\n\n**String model.** Knot strings of suitable lengths together and pull start and destination apart. What goes tight first is the shortest way.\n\n**Six degrees.** If people are nodes and acquaintances are edges, almost everyone is connected with almost everyone over about six steps.\n\n**Ants.** They mark paths with scent. On short paths more of it collects more quickly, and soon all of them walk there.'
  },
  quiz: [
    {
      q: {
        de: 'Straßen: S–A 4, S–B 1, B–A 2, A–Z 3. Wie lange dauert der schnellste Weg von S nach Z?',
        zh: '道路：S–A 4，S–B 1，B–A 2，A–Z 3。从 S 到 Z 最快要多久？',
        en: 'Roads: S–A 4, S–B 1, B–A 2, A–Z 3. How long does the fastest way from S to Z take?'
      },
      options: [{ de: '7', zh: '7', en: '7' }, { de: '4', zh: '4', en: '4' }, { de: '6', zh: '6', en: '6' }],
      answer: 2,
      explain: { de: 'S, B, A, Z: 1 + 2 + 3 = 6', zh: 'S、B、A、Z：1 + 2 + 3 = 6', en: 'S, B, A, Z: 1 + 2 + 3 = 6' }
    },
    {
      q: {
        de: 'Offen sind noch A mit 5, B mit 3 und C mit 8 Minuten. Welchen Ort hakt der Dijkstra-Algorithmus als Nächstes ab?',
        zh: '还没勾掉的有 A（5 分钟）、B（3 分钟）和 C（8 分钟）。迪杰斯特拉算法接下来勾掉哪一个？',
        en: 'Still open are A with 5, B with 3 and C with 8 minutes. Which place does Dijkstra’s algorithm tick off next?'
      },
      options: [
        { de: 'C, weil es am weitesten ist', zh: 'C，因为它最远', en: 'C, because it is furthest' },
        { de: 'B, weil es die kleinste Zeit hat', zh: 'B，因为它的时间最短', en: 'B, because it has the smallest time' },
        { de: 'A, der Reihe nach', zh: 'A，按字母顺序', en: 'A, in alphabetical order' }
      ],
      answer: 1,
      explain: { de: 'Alle anderen Wege nach B wären länger.', zh: '到 B 的其他路线都会更长。', en: 'All other ways to B would be longer.' }
    },
    {
      q: {
        de: 'Du willst den Weg mit den wenigsten Umstiegen statt den schnellsten. Was änderst du?',
        zh: '你想要换乘最少的路线，而不是最快的。要改什么？',
        en: 'You want the route with the fewest changes instead of the fastest. What do you change?'
      },
      options: [
        { de: 'Jede Kante bekommt die Zahl 1.', zh: '给每条边都标上 1。', en: 'Every edge gets the number 1.' },
        { de: 'den Startpunkt', zh: '起点', en: 'the starting point' },
        { de: 'Man braucht einen ganz anderen Graphen.', zh: '需要一张完全不同的图。', en: 'You need a completely different graph.' }
      ],
      answer: 0,
      explain: { de: 'Dann zählt das Verfahren einfach die Abschnitte.', zh: '这样算法数的就是段数。', en: 'Then the method simply counts the sections.' }
    }
  ],
  ledger: [
    { v: 11, calc: () => 4 + 3 + 4, note: '' },
    { v: 15, calc: () => 2 + 3 + 2 + 8, note: '' },
    { v: 12, calc: () => 2 + 6 + 4, note: '' },
    { v: 7, calc: () => 2 + 1 + 4, note: '' },
    { v: 6, calc: () => 1 + 2 + 3, note: '' }
  ]
});
