/* IN-C05 · Wissen: Suchen im Labyrinth */
Lab.deep({
  id: 'IN-C05',
  lead: {
    de: 'Tiefensuche und Breitensuche besuchen beide jedes erreichbare Feld höchstens einmal. Sie unterscheiden sich nur darin, welches der wartenden Felder als nächstes drankommt. Das ändert alles.',
    zh: '深度优先和广度优先都最多进入每个能到的格子一次。它们只差在一点：在等待的格子里，下一个轮到谁。可这一点改变了一切。',
    en: 'Depth-first and breadth-first search both visit every cell they can reach at most once. They differ only in which of the waiting cells comes next. That changes everything.'
  },
  seen: {
    de: 'Dasselbe Labyrinth, zwei Verfahren:\n\n<table><tr><th>Verfahren</th><th>besuchte Felder</th><th>Länge des Weges</th></tr><tr><td>Tiefensuche</td><td>27</td><td>24</td></tr><tr><td>Breitensuche</td><td>47</td><td>16</td></tr><tr><td>Ziel zugemauert, beide</td><td>48</td><td>kein Weg</td></tr></table>\n\nDie Tiefensuche war hier schneller fertig, die Breitensuche fand den kürzesten Weg.',
    zh: '同一个迷宫，两种方法：\n\n<table><tr><th>方法</th><th>走过的格子</th><th>路线长度</th></tr><tr><td>深度优先</td><td>27</td><td>24</td></tr><tr><td>广度优先</td><td>47</td><td>16</td></tr><tr><td>终点封死，两种都一样</td><td>48</td><td>没有路</td></tr></table>\n\n这里深度优先更早结束，广度优先找到了最短的路。',
    en: 'The same maze, two methods:\n\n<table><tr><th>method</th><th>visited cells</th><th>length of the way</th></tr><tr><td>depth-first search</td><td>27</td><td>24</td></tr><tr><td>breadth-first search</td><td>47</td><td>16</td></tr><tr><td>goal walled in, both</td><td>48</td><td>no way</td></tr></table>\n\nDepth-first search was finished sooner here, breadth-first search found the shortest way.'
  },
  why: {
    de: '**Warum findet die [[breitensuche|Breitensuche]] immer den kürzesten Weg?** Sie arbeitet in Ringen. Erst wenn alle Felder mit Abstand 5 erledigt sind, kommen die mit Abstand 6. Erreicht sie das Ziel mit 16 Schritten, dann war es in den Ringen 1 bis 15 nicht dabei. Es kann also keinen kürzeren Weg geben.\n\n**Warum nimmt dann überhaupt jemand die Tiefensuche?** Weil sie wenig Gedächtnis braucht. Sie muss sich nur den Gang merken, in dem sie gerade steckt, und die offenen Abzweigungen daran. Die Breitensuche hält einen ganzen Ring im Kopf, und Ringe können riesig werden. Wo man jeden Weg nehmen darf, ist die Tiefensuche oft die bessere Wahl.\n\n**Wie unterscheiden sich die Programme?** Nur in einem Wort! Beide führen eine Liste der Felder, die noch warten. Nimmt man immer das älteste, ist die Liste eine **Schlange** wie im Supermarkt. Nimmt man das neueste, ist sie ein **Stapel** wie bei Tellern. Aus Schlange wird Breite, aus Stapel wird Tiefe.\n\n**Hat man das schon früher gekannt?** Ja, lange vor dem Computer. In der griechischen Sage rollt Theseus im Labyrinth einen Faden ab, den ihm Ariadne gegeben hat. Damit findet er zurück und erkennt, wo er schon war. Das ist fast eine Tiefensuche. Um 1880 beschrieb Charles Trémaux dasselbe Verfahren mit Kreidestrichen.\n\n**Stimmt der Trick mit der rechten Hand?** Halte die rechte Hand immer an der Wand und geh los. Das klappt, wenn alle Mauern mit dem Rand verbunden sind, also bei vielen Heckenlabyrinthen. Steht irgendwo eine Insel aus Mauern und du startest daran, läufst du für immer um sie herum. Unser Computer fällt darauf nicht herein, weil er sich besuchte Felder merkt.\n\n**Was hat das mit dem Navi zu tun?** Die Breitensuche ist ein Sonderfall des Dijkstra-Verfahrens: Alle Straßen sind gleich lang. Sobald die Wege verschieden viele Minuten brauchen, reicht sie nicht mehr. Dann muss man immer den Ort mit der kleinsten Zeit nehmen.\n\n**Wie malt der Farbeimer im Malprogramm?** Genau so. Du klickst ein Feld an, und die Farbe wandert von Nachbar zu Nachbar, bis sie an eine Grenze stößt. Hat der Umriss eine Lücke von einem [[pixel|Pixel]], läuft die ganze Seite voll.\n\n**Wie löst ein Computer ein Sudoku?** Mit Tiefensuche. Er schreibt in ein leeres Kästchen die erste erlaubte Ziffer und macht weiter. Passt irgendwann nichts mehr, geht er zur letzten Stelle zurück und probiert die nächste Ziffer. Das nennt man **Backtracking**.\n\n**Gehen Schachprogramme alle Züge durch?** Sie würden nie fertig. In einer Stellung sind etwa 30 Züge möglich. Vier halbe Züge weiter sind es schon 810 000 Stellungen. Darum suchen sie nur bis zu einer bestimmten Tiefe und schätzen dann, wie gut die Lage ist. Schlechte Äste schneiden sie früh ab.\n\n**Wie findet eine Suchmaschine neue Seiten?** Ein Programm liest eine Seite, sammelt alle Links darauf und stellt sie in die Liste. Dann holt es die nächste. Auch hier ist das Merken wichtig, denn viele Seiten verweisen im Kreis aufeinander.\n\n**Was sagt die Suche über Freundschaften?** Mit einer Breitensuche von dir aus findet ein soziales Netz erst deine Freunde, dann deren Freunde und so weiter. Der zweite Ring ergibt die Vorschläge „Personen, die du vielleicht kennst“.\n\n**Und wenn das Labyrinth unendlich ist?** Dann kann die Tiefensuche in einem endlosen Gang verschwinden und nie zurückkehren. Die Breitensuche findet das Ziel trotzdem, wenn es eines gibt. Es kann nur sehr lange dauern.',
    zh: '**[[breitensuche|广度优先搜索]]为什么总能找到最短的路？** 它一圈一圈地工作。距离为 5 的格子全部处理完，才轮到距离为 6 的。如果它用 16 步到达终点，说明终点不在第 1 到第 15 圈里，所以不可能有更短的路。\n\n**那为什么还有人用深度优先？** 因为它需要记住的东西少：只要记住正在走的那条通道，以及沿途没走过的岔路口。广度优先则要记住整整一圈，而圈可能非常大。如果随便哪条路都行，深度优先往往更好。\n\n**两个程序有什么不同？** 只差一个词！两者都有一张等待清单。总取最早的，清单就是**队列**，像超市排队；总取最新的，清单就是**栈**，像一叠盘子。队列带来广度，栈带来深度。\n\n**以前的人知道这些吗？** 知道，远早于计算机。希腊神话里，忒修斯在迷宫中放出阿里阿德涅给他的线团，靠它找到归路，也能认出自己去过的地方。这几乎就是深度优先搜索。1880 年前后，特雷莫描述了用粉笔做记号的同样方法。\n\n**“右手扶墙”的诀窍对吗？** 右手一直摸着墙走。如果所有的墙都和外墙相连，就行得通，许多树篱迷宫都是这样。但如果有一处孤立的墙，而你正好从它旁边出发，就会永远绕着它转。我们的计算机不会上当，因为它记得走过的格子。\n\n**这和导航有什么关系？** 广度优先是迪杰斯特拉算法的特例：所有的路一样长。如果各条路需要的分钟数不同，它就不够用了，必须总取时间最短的地点。\n\n**画图程序里的油漆桶怎样工作？** 就是这样。你点一个格子，颜色从邻居传到邻居，直到碰到边界。如果轮廓有一个[[pixel|像素]]的缺口，整页都会被染上。\n\n**计算机怎样解数独？** 用深度优先。它在一个空格里写下第一个允许的数字，继续往下做。走不通了，就退回上一处，换下一个数字。这叫**回溯**。\n\n**下棋程序会把所有走法都试一遍吗？** 那永远也试不完。一个局面大约有 30 种走法，再走四步（双方各两步）就有 810 000 种局面。所以它们只搜索到一定深度，然后估计局面好坏，并且尽早剪掉差的分支。\n\n**搜索引擎怎样发现新网页？** 程序读一个网页，把上面的链接都放进清单，再取下一个。这里“记住”也很重要，因为许多网页互相链接，会绕成圈。\n\n**搜索和朋友关系有什么关系？** 社交网络从你出发做广度优先搜索，先找到你的朋友，再找到朋友的朋友，依此类推。第二圈就是“你可能认识的人”。\n\n**如果迷宫无限大呢？** 深度优先可能钻进一条没有尽头的通道，再也回不来。广度优先只要有终点就一定能找到，只是可能要很久。',
    en: '**Why does [[breitensuche|breadth-first search]] always find the shortest way?** It works in rings. Only when all the cells at distance 5 are done do those at distance 6 come. If it reaches the goal with 16 steps, then the goal was not in rings 1 to 15. So there can be no shorter way.\n\n**Then why does anyone use depth-first search at all?** Because it needs little memory. It only has to remember the passage it is in at the moment and the open forks along it. Breadth-first search keeps a whole ring in its head, and rings can become huge. Where any way will do, depth-first search is often the better choice.\n\n**How do the programs differ?** In just one word! Both keep a list of the cells that are still waiting. If you always take the oldest, the list is a **queue** as in the supermarket. If you take the newest, it is a **stack** as with plates. A queue gives breadth, a stack gives depth.\n\n**Was this known earlier?** Yes, long before computers. In the Greek legend Theseus unrolls a thread in the labyrinth that Ariadne gave him. With it he finds his way back and recognises where he has already been. That is almost a depth-first search. Around 1880 Charles Trémaux described the same method with chalk marks.\n\n**Is the right-hand trick true?** Always keep your right hand on the wall and set off. It works if all the walls are connected to the edge, as in many hedge mazes. If there is an island of walls somewhere and you start next to it, you walk round it for ever. Our computer does not fall for that, because it remembers visited cells.\n\n**What has this to do with the satnav?** Breadth-first search is a special case of Dijkstra’s method: all roads are equally long. As soon as the ways take different numbers of minutes, it is no longer enough. Then you always have to take the place with the smallest time.\n\n**How does the paint bucket in a drawing program work?** In just this way. You click on a square, and the colour travels from neighbour to neighbour until it meets a border. If the outline has a gap of one [[pixel|pixel]], the whole page fills up.\n\n**How does a computer solve a sudoku?** With depth-first search. It writes the first permitted digit into an empty box and carries on. If at some point nothing fits any more, it goes back to the last place and tries the next digit. This is called **backtracking**.\n\n**Do chess programs go through all the moves?** They would never finish. In one position about 30 moves are possible. Four half-moves later there are already 810,000 positions. So they search only to a certain depth and then estimate how good the situation is. They cut off bad branches early.\n\n**How does a search engine find new pages?** A program reads a page, collects all the links on it and puts them into the list. Then it fetches the next one. Here too remembering is important, because many pages refer to each other in circles.\n\n**What does the search say about friendships?** With a breadth-first search starting from you, a social network first finds your friends, then their friends and so on. The second ring gives the suggestions "people you may know".\n\n**And if the maze is infinite?** Then depth-first search can disappear into an endless passage and never return. Breadth-first search finds the goal all the same if there is one. It may just take a very long time.'
  },
  formula: {
    intro: {
      de: 'Wie schnell wachsen die Möglichkeiten, wenn es an jeder Stelle gleich viele Wege weitergeht?',
      zh: '如果每一处都有同样多的路可走，可能性增长得多快？',
      en: 'How fast do the possibilities grow if the same number of ways lead on from every place?'
    },
    eq: { de: 'Stellungen = b · b · … · b = bᵗ', zh: '局面数 = b · b · … · b = bᵗ', en: 'positions = b · b · … · b = bᵗ' },
    read: {
      de: 'Nimm die Zahl der Möglichkeiten so oft mit sich selbst mal, wie du Schritte vorausschaust.',
      zh: '往前看几步，就把可能的走法数自乘几次。',
      en: 'Multiply the number of possibilities by itself as many times as the steps you look ahead.'
    },
    symbols: [
      ['b', { de: 'Möglichkeiten an jeder Stelle (Breite)', zh: '每一处的可能走法数（宽度）', en: 'possibilities at each place (breadth)' }],
      ['t', { de: 'Zahl der Schritte (Tiefe)', zh: '步数（深度）', en: 'number of steps (depth)' }]
    ],
    example: {
      de: 'Ein Schachprogramm rechnet mit b = 30 Zügen pro Stellung und prüft 10 Millionen Stellungen pro Sekunde.\n\n1. Tiefe 4: 30 · 30 · 30 · 30 = 810 000, das dauert 0,08 Sekunden\n\n2. Tiefe 6: 810 000 · 900 = 729 000 000, das dauert 73 Sekunden\n\n3. Tiefe 8: noch einmal 900-mal so lange, rund 18 Stunden\n\nZwei halbe Züge weiter zu schauen kostet also 900-mal so viel Zeit. Darum schneiden gute Programme die meisten Äste ab.',
      zh: '一个下棋程序按每个局面 b = 30 种走法计算，每秒检查 1000 万个局面。\n\n1. 深度 4：30 · 30 · 30 · 30 = 810 000，要 0.08 秒\n\n2. 深度 6：810 000 · 900 = 729 000 000，要 73 秒\n\n3. 深度 8：时间再乘 900，大约 18 小时\n\n多看两步，时间就是 900 倍。所以好程序会剪掉大部分分支。',
      en: 'A chess program reckons with b = 30 moves per position and checks 10 million positions per second.\n\n1. Depth 4: 30 · 30 · 30 · 30 = 810,000, that takes 0.08 seconds\n\n2. Depth 6: 810,000 · 900 = 729,000,000, that takes 73 seconds\n\n3. Depth 8: 900 times as long again, around 18 hours\n\nSo looking two half-moves further costs 900 times as much time. That is why good programs cut off most of the branches.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Tiefensuche ist schlechter.“', zh: '“深度优先更差。”', en: '"Depth-first search is worse."' },
      fix: {
        de: 'Sie findet jedes erreichbare Ziel in einem endlichen Labyrinth und braucht meist weniger Gedächtnis. Nur ist der Weg vielleicht länger.',
        zh: '在有限的迷宫里，它能找到任何可到达的终点，通常需要的记忆更少，只是路可能更长。',
        en: 'It finds every goal that can be reached in a finite maze and usually needs less memory. The way may just be longer.'
      }
    },
    {
      claim: { de: '„Die Tiefensuche ist immer schneller.“', zh: '“深度优先总是更快。”', en: '"Depth-first search is always faster."' },
      fix: {
        de: 'Im Labor war sie es zufällig. Läuft sie zuerst in den falschen Teil, besucht sie fast alles.',
        zh: '实验里只是碰巧。如果先钻进错误的一边，它几乎要走遍整个迷宫。',
        en: 'In the lab it happened to be so. If it first runs into the wrong part, it visits almost everything.'
      }
    },
    {
      claim: { de: '„Der Computer sieht das Labyrinth von oben.“', zh: '“计算机从上面看到整个迷宫。”', en: '"The computer sees the maze from above."' },
      fix: {
        de: 'Er kennt nur das aktuelle Feld, die Nachbarn und seine Liste.',
        zh: '它只知道当前的格子、相邻的格子和自己的清单。',
        en: 'It knows only the current cell, its neighbours and its list.'
      }
    },
    {
      claim: { de: '„Mit der rechten Hand an der Wand kommt man immer heraus.“', zh: '“右手扶墙总能走出去。”', en: '"With your right hand on the wall you always get out."' },
      fix: { de: 'Nur wenn die Mauer mit dem Außenrand zusammenhängt.', zh: '只有当墙和外墙相连时才行。', en: 'Only if the wall is connected to the outer edge.' }
    }
  ],
  life: {
    de: '**Maislabyrinth.** Leg an jeder Abzweigung einen Maiskolben hin, wo du hineingegangen bist. Kommst du zurück, nimm den nächsten Gang. So findest du den Ausgang sicher.\n\n**Schlüssel verloren?** Wer erst ein Zimmer ganz durchsucht und dann das nächste, macht Tiefensuche. Wer überall kurz auf die Tische schaut und erst dann in die Schubladen, sucht in die Breite.\n\n**Wikipedia-Spiel.** Komm mit möglichst wenigen Klicks von „Banane“ zu „Mond“. Der kürzeste Weg wäre eine Aufgabe für die Breitensuche.\n\n**Selbst zeichnen.** Schreib auf Karopapier in jedes Feld eines Labyrinths seinen Abstand vom Start. Das ist Breitensuche von Hand.',
    zh: '**玉米地迷宫。** 在每个岔路口，走进哪条就在哪条放一根玉米。退回来时走下一条。这样一定能找到出口。\n\n**钥匙丢了？** 把一个房间彻底找完再找下一个，是深度优先。先把各处桌面扫一眼，再去翻抽屉，是广度优先。\n\n**维基百科游戏。** 用尽量少的点击，从“香蕉”走到“月球”。求最短路线就要用广度优先。\n\n**自己画。** 在方格纸上画个迷宫，给每格写上离起点的步数。这就是手工的广度优先搜索。',
    en: '**Maize maze.** At every fork put down a corn cob where you went in. If you come back, take the next passage. In this way you are sure to find the exit.\n\n**Lost your keys?** Anyone who first searches one room completely and then the next is doing depth-first search. Anyone who takes a quick look at the tables everywhere and only then opens the drawers is searching in breadth.\n\n**Wikipedia game.** Get from "Banana" to "Moon" with as few clicks as possible. The shortest way would be a job for breadth-first search.\n\n**Draw it yourself.** On squared paper write into every cell of a maze its distance from the start. That is breadth-first search by hand.'
  },
  quiz: [
    {
      q: {
        de: 'Die wartenden Felder sind in dieser Reihenfolge in die Liste gekommen: A, B, C. Welches nimmt die **Tiefensuche** als Nächstes?',
        zh: '等待的格子按 A、B、C 的顺序进入清单。**深度优先**接下来取哪个？',
        en: 'The waiting cells entered the list in this order: A, B, C. Which does **depth-first search** take next?'
      },
      options: [{ de: 'A', zh: 'A', en: 'A' }, { de: 'B', zh: 'B', en: 'B' }, { de: 'C', zh: 'C', en: 'C' }],
      answer: 2,
      explain: { de: 'Das neueste, wie den obersten Teller.', zh: '最新的那个，就像最上面的盘子。', en: 'The newest, like the plate on top.' }
    },
    {
      q: {
        de: 'Die Breitensuche ist gerade mit allen Feldern im Abstand 9 fertig und hat das Ziel noch nicht gefunden. Was weiß man sicher?',
        zh: '广度优先刚处理完所有距离为 9 的格子，还没有找到终点。可以确定什么？',
        en: 'Breadth-first search has just finished all the cells at distance 9 and has not found the goal yet. What do you know for certain?'
      },
      options: [
        { de: 'Es gibt keinen Weg.', zh: '没有路。', en: 'There is no way.' },
        { de: 'Jeder Weg zum Ziel hat mindestens 10 Schritte.', zh: '到终点的任何路至少有 10 步。', en: 'Every way to the goal has at least 10 steps.' },
        { de: 'Das Ziel ist genau 10 Schritte entfernt.', zh: '终点正好在 10 步处。', en: 'The goal is exactly 10 steps away.' }
      ],
      answer: 1,
      explain: { de: 'Es könnte auch weiter weg oder unerreichbar sein.', zh: '它也可能更远，或者根本到不了。', en: 'It could also be further away or out of reach.' }
    },
    {
      q: {
        de: 'An jeder Kreuzung gibt es 3 Wege weiter. Wie viele verschiedene Wege mit 4 Entscheidungen gibt es?',
        zh: '每个路口都有 3 条路可继续走。做 4 次选择，一共有多少种不同的走法？',
        en: 'At every junction there are 3 ways on. How many different ways with 4 decisions are there?'
      },
      options: [{ de: '81', zh: '81', en: '81' }, { de: '12', zh: '12', en: '12' }, { de: '64', zh: '64', en: '64' }],
      answer: 0,
      explain: { de: '3 · 3 · 3 · 3 = 81', zh: '3 · 3 · 3 · 3 = 81', en: '3 · 3 · 3 · 3 = 81' }
    }
  ],
  ledger: [
    { v: 810000, calc: () => 30 ** 4, note: '' },
    { v: 0.08, calc: () => 810000 / 1e7, note: '' },
    { v: 729000000, calc: () => 30 ** 6, note: '' },
    { v: 72.9, calc: () => 30 ** 6 / 1e7, note: 's, text: 73' },
    { v: 18.2, calc: () => 30 ** 8 / 1e7 / 3600, note: 'h, text: 18' },
    { v: 81, calc: () => 3 ** 4, note: '' }
  ]
});
