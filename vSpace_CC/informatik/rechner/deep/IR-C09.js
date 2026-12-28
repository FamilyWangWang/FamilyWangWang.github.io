/* IR-C09 · Wissen: k-Means */
Lab.deep({
  id: 'IR-C09',
  lead: {
    de: 'Ordnung finden, ohne dass jemand die richtige Antwort kennt: Ein Computer kann das mit zwei einfachen Schritten im Wechsel. Verstehen muss das Ergebnis aber ein Mensch.',
    zh: '在没有人知道正确答案时找出秩序：计算机只要交替做两个简单步骤就行。但结果的含义要由人来理解。',
    en: 'Finding order without anyone knowing the right answer: a computer can do this with two simple steps in turn. But a person has to understand the result.'
  },
  seen: {
    de: '24 Lieder, drei Fahnen. Die Summe der Abstandsquadrate am Ende:\n\n<table><tr><th>Start</th><th>am Anfang</th><th>am Ende</th></tr><tr><td>Start 1</td><td>251</td><td>25</td></tr><tr><td>Start 2 (alle in einer Wolke)</td><td>433</td><td>127</td></tr></table>\n\nMit verschieden vielen Fahnen, jeweils das beste Ergebnis: 274, 131, 25, 19, 14, 11 für 1 bis 6 Fahnen.',
    zh: '24 首歌，三面旗子。最后的距离平方之和：\n\n<table><tr><th>起点</th><th>开始</th><th>最后</th></tr><tr><td>起点 1</td><td>251</td><td>25</td></tr><tr><td>起点 2（都在同一团）</td><td>433</td><td>127</td></tr></table>\n\n旗子数不同时，各自的最好结果：1 到 6 面分别是 274、131、25、19、14、11。',
    en: '24 songs, three flags. The sum of the squared distances in the end:\n\n<table><tr><th>start</th><th>at the beginning</th><th>at the end</th></tr><tr><td>start 1</td><td>251</td><td>25</td></tr><tr><td>start 2 (all in one cloud)</td><td>433</td><td>127</td></tr></table>\n\nWith different numbers of flags, the best result each time: 274, 131, 25, 19, 14, 11 for 1 to 6 flags.'
  },
  why: {
    de: '**Warum werden aus Liedern Punkte?** Man misst an jedem Lied zwei Zahlen, zum Beispiel Tempo und Lautstärke. Damit ist es ein Punkt auf einer Karte. Ähnliche Lieder liegen nah beieinander. Mit drei Zahlen wäre es ein Punkt im Raum. Mit hundert kann man es nicht mehr zeichnen, aber Abstände ausrechnen geht genauso.\n\n**Warum wird es in jeder Runde besser?** Im ersten Schritt geht jedes Lied zur nächsten Fahne. Dabei kann sein Abstand nur kleiner werden oder gleich bleiben. Im zweiten Schritt rückt die Fahne in die Mitte, und der Mittelwert ist genau der Ort mit der kleinsten Summe der Abstandsquadrate. Also sinkt die Summe in beiden Schritten.\n\n**Warum hört es sicher auf?** Es gibt nur endlich viele Arten, 24 Lieder auf drei Fahnen zu verteilen. Die Summe sinkt ständig, darum kann keine Verteilung zweimal vorkommen. Irgendwann ändert sich nichts mehr. Meist reichen dafür weniger als 20 Runden.\n\n**Warum Quadrate und nicht einfach die Abstände?** Damit der Mittelwert die beste Stelle ist. Außerdem zählen weit entfernte Punkte dann besonders stark: Doppelt so weit weg heißt viermal so schlimm. Das hat auch einen Nachteil. Ein einziger Ausreißer kann eine Fahne weit zu sich ziehen.\n\n**Warum bleibt Start 2 stecken?** Zwei Fahnen teilen sich eine Wolke, und jede steht dort in der Mitte ihrer Hälfte. Die dritte steht zwischen zwei Wolken, genau in der Mitte ihrer 16 Lieder. Keine hat einen Grund, sich zu bewegen. Um besser zu werden, müsste eine Fahne quer über die Karte springen. Das ist wieder ein **lokales Optimum**, wie bei der Rundreise.\n\n**Was tut man dagegen?** Erstens viele Male starten. Zweitens klug starten: Die erste Fahne kommt auf ein zufälliges Lied, jede weitere möglichst weit weg von den schon aufgestellten. Dieser Trick heißt k-Means++ und hilft fast immer.\n\n**Woran erkennt man die richtige Zahl der Gruppen?** Sicher sagen kann es niemand. Der Knick in den Säulen ist ein guter Hinweis: Von 2 auf 3 Fahnen fällt die Summe um 106, von 3 auf 4 nur noch um 6. Bei echten Daten ist der Knick oft verwaschen. Dann hilft die Frage: Mit welcher Einteilung kann man etwas anfangen?\n\n**Was, wenn man Tempo in Schlägen pro Minute und Lautstärke von 0 bis 1 misst?** Dann ist ein Unterschied im Tempo hundertmal größer als einer in der Lautstärke, und die Lautstärke zählt praktisch nicht mehr. Darum rechnet man zuerst alles auf eine ähnliche Spanne um.\n\n**Findet das Verfahren jede Form von Gruppe?** Nein. Jede Fahne bekommt die Punkte, die ihr am nächsten sind. So entstehen immer Gebiete mit geraden Grenzen. Zwei Ringe ineinander oder zwei lange Schlangen kann es nicht trennen. Dafür gibt es andere Verfahren, die von Nachbar zu Nachbar weitergehen.\n\n**Gibt es wirklich Gruppen, nur weil welche herauskommen?** Vorsicht! Auch ganz gleichmäßig verstreute Punkte teilt k-Means brav in drei Teile. Und bei Menschen kann eine solche Einteilung ungerecht werden: Wer in der falschen Schublade landet, bekommt andere Werbung oder einen schlechteren Vertrag, ohne den Grund zu erfahren.\n\n**Wie unterscheidet sich das vom neuronalen Netz?** Beim Netz für Äpfel und Birnen kannte man zu jeder Frucht die richtige Antwort und besserte nach. Hier kennt sie niemand. Es wird nur nach Ähnlichkeit sortiert.',
    zh: '**歌曲怎么变成点？** 在每首歌上测两个数，比如速度和响度，它就成了地图上的一个点。相似的歌靠得近。有三个数时，就是空间里的点。有一百个数时画不出来了，但计算距离的方法完全一样。\n\n**为什么每一轮都会变好？** 第一步，每首歌归到最近的旗子，它的距离只会变小或不变。第二步，旗子移到中心，而平均值正好是距离平方之和最小的位置。所以两步都让总和下降。\n\n**为什么一定会停下来？** 把 24 首歌分给三面旗子，方法只有有限多种。总和不断下降，所以同一种分法不会出现两次。总有一刻不再变化，通常不到 20 轮就够了。\n\n**为什么用平方，而不直接用距离？** 这样平均值才是最佳位置。而且离得远的点会格外重要：距离两倍，就算四倍糟。这也有缺点，一个离群的点就可能把旗子拉过去很远。\n\n**起点 2 为什么卡住了？** 两面旗子分了同一团，各自站在自己那一半的中心。第三面站在另外两团之间，正好是它那 16 首歌的中心。谁也没有理由移动。要变好，就得有一面旗子横跨地图跳过去。这又是**局部最优**，和环游问题一样。\n\n**怎么办？** 第一，多次重新开始。第二，聪明地选起点：第一面旗子放在随机的一首歌上，之后每一面都尽量远离已经放好的。这个窍门叫 k-means++，几乎总是有帮助。\n\n**怎样看出正确的组数？** 没有人能说得肯定。柱子的拐点是个好线索：从 2 面到 3 面，总和下降 106，从 3 面到 4 面只下降 6。真实数据的拐点往往很模糊。这时要问：哪种分法有用？\n\n**如果速度用每分钟节拍数，响度用 0 到 1 呢？** 那么速度的差别就比响度大一百倍，响度几乎不起作用了。所以要先把所有的量换算到差不多的范围。\n\n**这种方法能找出任何形状的组吗？** 不能。每面旗子得到离自己最近的点，所以区域的边界总是直的。两个套在一起的环，或两条长蛇，它分不开。为此有别的方法，从邻居走到邻居。\n\n**得到了分组，就说明真的有分组吗？** 小心！就算点均匀地撒开，k 均值也会乖乖分成三份。用在人身上时，这种分法可能不公平：被放错抽屉的人，会收到不同的广告或更差的合同，却不知道原因。\n\n**它和神经网络有什么不同？** 区分苹果和梨的网络，每个水果都有正确答案，可以据此改进。这里谁也不知道答案，只是按相似程度来归类。',
    en: '**Why do songs become points?** You measure two numbers for every song, for example speed and loudness. This makes it a point on a map. Similar songs lie close together. With three numbers it would be a point in space. With a hundred it can no longer be drawn, but working out distances goes the same way.\n\n**Why does it get better in every round?** In the first step every song goes to the nearest flag. Its distance can only become smaller or stay the same. In the second step the flag moves to the middle, and the mean is exactly the place with the smallest sum of squared distances. So the sum falls in both steps.\n\n**Why is it certain to stop?** There are only finitely many ways of sharing 24 songs among three flags. The sum falls all the time, so no way of sharing can occur twice. At some point nothing changes any more. Usually fewer than 20 rounds are enough for this.\n\n**Why squares and not simply the distances?** So that the mean is the best place. Besides, points far away then count especially strongly: twice as far away means four times as bad. This has a disadvantage too. A single outlier can pull a flag far towards itself.\n\n**Why does start 2 get stuck?** Two flags share one cloud, and each stands there in the middle of its half. The third stands between two clouds, exactly in the middle of its 16 songs. None has a reason to move. To get better, a flag would have to jump right across the map. This is again a **local optimum**, as with the round trip.\n\n**What do people do about it?** First, start many times. Second, start cleverly: the first flag goes onto a random song, each further one as far away as possible from those already put up. This trick is called k-means++ and almost always helps.\n\n**How do you recognise the right number of groups?** Nobody can say for certain. The bend in the columns is a good hint: from 2 to 3 flags the sum falls by 106, from 3 to 4 only by 6. With real data the bend is often blurred. Then the question helps: with which division can you do something useful?\n\n**What if you measure speed in beats per minute and loudness from 0 to 1?** Then a difference in speed is a hundred times larger than one in loudness, and loudness practically no longer counts. That is why everything is first converted to a similar range.\n\n**Does the method find every shape of group?** No. Every flag gets the points that are nearest to it. So areas with straight borders always arise. It cannot separate two rings one inside the other or two long snakes. For these there are other methods that go on from neighbour to neighbour.\n\n**Are there really groups just because some come out?** Beware! k-means also dutifully divides quite evenly scattered points into three parts. And with people such a division can become unfair: whoever lands in the wrong drawer gets different advertising or a worse contract without learning the reason.\n\n**How does this differ from the neural network?** With the network for apples and pears the right answer was known for every fruit and used for improving. Here nobody knows it. Things are only sorted by similarity.'
  },
  formula: {
    intro: { de: 'Was das Verfahren klein machen will:', zh: '这个方法要让什么变小：', en: 'What the method wants to make small:' },
    eq: { de: 'Summe = d₁² + d₂² + … + d₂₄²', zh: '总和 = d₁² + d₂² + … + d₂₄²', en: 'sum = d₁² + d₂² + … + d₂₄²' },
    read: {
      de: 'Miss für jedes Lied den Abstand zu seiner Fahne, nimm ihn mit sich selbst mal und zähle alles zusammen.',
      zh: '量出每首歌到自己旗子的距离，乘以它自己，再全部加起来。',
      en: 'Measure the distance of every song to its flag, multiply it by itself and add everything up.'
    },
    symbols: [
      [
        { de: 'd₁, d₂, …', zh: 'd₁、d₂、…', en: 'd₁, d₂, …' },
        { de: 'Abstand des ersten, zweiten, … Liedes zu seiner Fahne', zh: '第一首、第二首……歌到自己旗子的距离', en: 'distance of the first, second, … song to its flag' }
      ]
    ],
    example: {
      de: 'Sechs Zahlen auf einer Geraden: 1, 2, 3, 10, 11, 15. Zwei Fahnen starten bei 1 und 2.\n\n1. Zuordnen: zur 1 gehört nur die 1, zur 2 alle anderen\n\n2. Rücken: Fahne A bleibt bei 1, Fahne B geht zu (2 + 3 + 10 + 11 + 15) : 5 = 8,2\n\n3. Zuordnen: 1, 2, 3 zu A, der Rest zu B\n\n4. Rücken: A nach (1 + 2 + 3) : 3 = 2, B nach (10 + 11 + 15) : 3 = 12\n\n5. Zuordnen: nichts ändert sich, fertig\n\nSumme: 1 + 0 + 1 + 4 + 1 + 9 = 16',
      zh: '一条直线上的六个数：1、2、3、10、11、15。两面旗子从 1 和 2 出发。\n\n1. 归类：归到 1 的只有 1，其余都归到 2\n\n2. 移动：旗子 A 留在 1，旗子 B 移到 (2 + 3 + 10 + 11 + 15) : 5 = 8.2\n\n3. 归类：1、2、3 归 A，其余归 B\n\n4. 移动：A 到 (1 + 2 + 3) : 3 = 2，B 到 (10 + 11 + 15) : 3 = 12\n\n5. 归类：没有变化，完成\n\n总和：1 + 0 + 1 + 4 + 1 + 9 = 16',
      en: 'Six numbers on a line: 1, 2, 3, 10, 11, 15. Two flags start at 1 and 2.\n\n1. Assign: only the 1 belongs to 1, all the others to 2\n\n2. Move: flag A stays at 1, flag B goes to (2 + 3 + 10 + 11 + 15) : 5 = 8.2\n\n3. Assign: 1, 2, 3 to A, the rest to B\n\n4. Move: A to (1 + 2 + 3) : 3 = 2, B to (10 + 11 + 15) : 3 = 12\n\n5. Assign: nothing changes, finished\n\nSum: 1 + 0 + 1 + 4 + 1 + 9 = 16'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Computer weiß jetzt, was Rockmusik ist.“', zh: '“计算机现在知道什么是摇滚了。”', en: '"The computer now knows what rock music is."' },
      fix: {
        de: 'Er weiß nur, welche Lieder ähnlich schnell und laut sind. Den Namen gibt ein Mensch.',
        zh: '它只知道哪些歌的速度和响度相近，名字要由人来取。',
        en: 'It only knows which songs are similarly fast and loud. A person gives the name.'
      }
    },
    {
      claim: { de: '„Die Fahnen stehen immer auf einem Lied.“', zh: '“旗子总是插在某首歌上。”', en: '"The flags always stand on a song."' },
      fix: { de: 'Sie stehen im Mittelwert. Dort muss gar kein Lied liegen.', zh: '旗子在平均值处，那里不一定有歌。', en: 'They stand at the mean. There need not be any song there.' }
    },
    {
      claim: { de: '„Je kleiner die Summe, desto besser die Gruppen.“', zh: '“总和越小，分组越好。”', en: '"The smaller the sum, the better the groups."' },
      fix: {
        de: 'Das gilt nur bei gleich vielen Fahnen. Mit mehr Fahnen lässt sich die Summe immer kleiner machen.',
        zh: '只有旗子数相同时才能这样比。旗子越多，总和总能变得更小。',
        en: 'That holds only with equally many flags. With more flags the sum can always be made smaller.'
      }
    },
    {
      claim: { de: '„Wenn sich nichts mehr bewegt, ist es die beste Lösung.“', zh: '“不再移动，就是最好的结果。”', en: '"When nothing moves any more, it is the best solution."' },
      fix: {
        de: 'Start 2 kam auch zur Ruhe, mit einer fünfmal so großen Summe.',
        zh: '起点 2 也停下来了，总和却是五倍大。',
        en: 'Start 2 also came to rest, with a sum five times as large.'
      }
    }
  ],
  life: {
    de: '**Farben sparen.** Ein Foto hat oft Zehntausende Farben. Mit k-Means und 16 Fahnen findet man die 16 Farben, die es am besten wiedergeben. Der Raum dafür hat die Achsen Rot, Grün und Blau.\n\n**Murmeln.** Kipp Murmeln auf ein Tuch, stell drei Münzen dazu und spiel das Verfahren mit der Hand durch. Wie oft ändert sich etwas?\n\n**Kleidergrößen.** Aus den Körpermaßen von Tausenden Menschen berechnet man S, M und L. Wer zwischen zwei Fahnen liegt, kennt das Problem.\n\n**Deine Playlists.** „Ähnlich wie dieses Lied“ beruht auf Abständen zwischen Punkten, nur mit viel mehr als zwei Zahlen pro Lied.',
    zh: '**减少颜色。** 一张照片常有好几万种颜色。用 k 均值和 16 面旗子，就能找出最能代表它的 16 种颜色。这里空间的坐标轴是红、绿、蓝。\n\n**弹珠。** 把弹珠倒在布上，放三枚硬币，用手把这个方法走一遍。要变动几次？\n\n**衣服尺码。** 根据几千人的身材数据算出 S、M、L。身材在两面旗子之间的人，都懂这个烦恼。\n\n**你的播放列表。** “与这首歌相似”靠的就是点与点之间的距离，只不过每首歌远不止两个数。',
    en: '**Saving colours.** A photo often has tens of thousands of colours. With k-means and 16 flags you find the 16 colours that represent it best. The space for this has the axes red, green and blue.\n\n**Marbles.** Tip marbles onto a cloth, put three coins next to them and play the method through by hand. How often does something change?\n\n**Clothing sizes.** From the measurements of thousands of people S, M and L are worked out. Whoever lies between two flags knows the problem.\n\n**Your playlists.** "Similar to this song" is based on distances between points, only with far more than two numbers per song.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Fahne hat die Lieder mit Tempo 1, 1 und 10. Wo steht sie nach dem Rücken?',
        zh: '一面旗子有速度为 1、1 和 10 的三首歌。移动后它在哪里？',
        en: 'A flag has the songs with speeds 1, 1 and 10. Where does it stand after moving?'
      },
      options: [{ de: 'bei 1', zh: '在 1', en: 'at 1' }, { de: 'bei 4', zh: '在 4', en: 'at 4' }, { de: 'bei 5,5', zh: '在 5.5', en: 'at 5.5' }],
      answer: 1,
      explain: { de: '12 : 3 = 4. Der Ausreißer zieht sie weit weg.', zh: '12 : 3 = 4。离群的点把它拉远了。', en: '12 : 3 = 4. The outlier pulls it far away.' }
    },
    {
      q: {
        de: 'Auf der Zahlengeraden stehen Fahnen bei 2 und 8. Zu welcher gehört der Punkt 4?',
        zh: '数轴上 2 和 8 处有旗子。点 4 归哪一面？',
        en: 'On the number line flags stand at 2 and 8. To which does the point 4 belong?'
      },
      options: [{ de: 'zur 2', zh: '归 2', en: 'to 2' }, { de: 'zur 8', zh: '归 8', en: 'to 8' }, { de: 'zu beiden gleich', zh: '两边一样', en: 'to both equally' }],
      answer: 0,
      explain: { de: 'Abstand 2 gegen 4.', zh: '距离 2 对 4。', en: 'Distance 2 against 4.' }
    },
    {
      q: {
        de: 'Du lässt k-Means mit 3 Fahnen auf ganz zufällig verstreute Punkte los. Was passiert?',
        zh: '把 3 面旗子的 k 均值用在完全随机撒开的点上。会怎样？',
        en: 'You let k-means with 3 flags loose on quite randomly scattered points. What happens?'
      },
      options: [
        { de: 'Es meldet, dass es keine Gruppen gibt.', zh: '它报告没有分组。', en: 'It reports that there are no groups.' },
        { de: 'Es läuft ewig.', zh: '它永远运行下去。', en: 'It runs forever.' },
        { de: 'Es liefert trotzdem drei Gruppen.', zh: '它照样给出三组。', en: 'It delivers three groups all the same.' }
      ],
      answer: 2,
      explain: { de: 'Ob sie etwas bedeuten, musst du selbst prüfen.', zh: '它们有没有意义，得你自己检查。', en: 'You have to check yourself whether they mean anything.' }
    }
  ],
  ledger: [
    { v: 8.2, calc: () => (2 + 3 + 10 + 11 + 15) / 5, note: '' },
    { v: 2, calc: () => (1 + 2 + 3) / 3, note: '' },
    { v: 12, calc: () => (10 + 11 + 15) / 3, note: '' },
    { v: 16, calc: () => 1 + 0 + 1 + 4 + 1 + 9, note: '' },
    { v: 106, calc: () => 131 - 25, note: '' },
    { v: 6, calc: () => 25 - 19, note: '' },
    { v: 4, calc: () => (1 + 1 + 10) / 3, note: '' },
    { v: 5, calc: () => 127 / 25, note: 'times, text: five times' },
    { v: 16, calc: () => 24 - 8, note: 'songs of the third flag' }
  ]
});
