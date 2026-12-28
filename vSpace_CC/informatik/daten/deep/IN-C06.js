/* IN-C06 · Wissen: Das Spiel des Lebens */
Lab.deep({
  id: 'IN-C06',
  lead: {
    de: 'Aus zwei winzigen Regeln entsteht eine Welt voller Überraschungen. Das Spiel des Lebens zeigt, dass man alle Regeln kennen und trotzdem nicht wissen kann, was passieren wird.',
    zh: '两条小小的规则，就能产生一个充满惊奇的世界。生命游戏告诉我们：即使知道全部规则，也可能不知道将会发生什么。',
    en: 'From two tiny rules arises a world full of surprises. The Game of Life shows that you can know all the rules and still not know what will happen.'
  },
  seen: {
    de: 'Fünf Anfänge und ihr Schicksal:\n\n<table><tr><th>Anfang</th><th>Zellen</th><th>was daraus wird</th></tr><tr><td>Paar</td><td>2</td><td>stirbt nach 1 Runde</td></tr><tr><td>Winkel</td><td>3</td><td>wird zum Block</td></tr><tr><td>Block</td><td>4</td><td>bleibt für immer</td></tr><tr><td>Blinker</td><td>3</td><td>wiederholt sich alle 2 Runden</td></tr><tr><td>Gleiter</td><td>5</td><td>alle 4 Runden 1 Feld schräg weiter</td></tr></table>',
    zh: '五种开头和它们的命运：\n\n<table><tr><th>开头</th><th>细胞数</th><th>结果</th></tr><tr><td>一对</td><td>2</td><td>1 代后死亡</td></tr><tr><td>直角</td><td>3</td><td>变成方块</td></tr><tr><td>方块</td><td>4</td><td>永远不变</td></tr><tr><td>闪烁器</td><td>3</td><td>每 2 代重复一次</td></tr><tr><td>滑翔机</td><td>5</td><td>每 4 代斜着前进 1 格</td></tr></table>',
    en: 'Five beginnings and their fate:\n\n<table><tr><th>beginning</th><th>cells</th><th>what becomes of it</th></tr><tr><td>pair</td><td>2</td><td>dies after 1 round</td></tr><tr><td>corner</td><td>3</td><td>becomes a block</td></tr><tr><td>block</td><td>4</td><td>stays for ever</td></tr><tr><td>blinker</td><td>3</td><td>repeats every 2 rounds</td></tr><tr><td>glider</td><td>5</td><td>moves 1 square diagonally every 4 rounds</td></tr></table>'
  },
  why: {
    de: '**Warum gerade 2, 3 und genau 3?** Conway hat lange probiert. Lässt man Zellen leichter entstehen, wuchert alles zu. Macht man es schwerer, stirbt alles aus. Diese Regeln liegen genau dazwischen. Nur an dieser Grenze passiert Interessantes.\n\n**Warum müssen sich alle gleichzeitig ändern?** Würde man die Kästchen nacheinander ändern, sähe das nächste schon die neuen Nachbarn und nicht mehr die alten. Das Ergebnis hinge von der Reihenfolge ab. Ein Programm braucht deshalb zwei Felder: Es liest aus dem alten und schreibt in das neue.\n\n**Was bewegt sich beim Gleiter?** Keine Zelle. Nur die Form wandert. Das kennst du von einer Laufschrift: Die Lämpchen bleiben an ihrem Platz, aber die Buchstaben ziehen vorbei. Auch bei einer Wasserwelle wandert die Form und nicht das Wasser.\n\n**Wie schnell kann etwas in dieser Welt sein?** In einer Runde wirkt eine Zelle nur auf direkte Nachbarn. Schneller als ein Feld pro Runde geht also nichts. Conway nannte das die **Lichtgeschwindigkeit** seines Spiels. Der Gleiter schafft ein Viertel davon.\n\n**Kann ein Muster ewig wachsen?** Conway bot 50 Dollar für die Antwort. Noch im selben Jahr fand eine Gruppe um Bill Gosper die **Gleiterkanone**: Sie schießt alle 30 Runden einen neuen Gleiter ab. Damit wächst die Zahl der Zellen ohne Ende.\n\n**Wie baut man daraus einen Computer?** Ein Strom von Gleitern ist wie ein Draht: Gleiter da heißt 1, Lücke heißt 0. Treffen sich zwei Ströme, löschen sich Gleiter gegenseitig aus. Damit lassen sich die [[gatter|Gatter]] UND, ODER und NICHT nachbauen und aus ihnen alles andere. Jemand hat sogar das Spiel des Lebens im Spiel des Lebens gebaut.\n\n**Dann kann man alles vorhersagen, oder?** Seltsamerweise nicht. Es gibt kein Verfahren, das für jeden Anfang sagen kann, ob er irgendwann ausstirbt. Das folgt aus einem Satz von Alan Turing. Für viele Muster bleibt nur eines: nachspielen und abwarten.\n\n**Kann man die Zeit zurückdrehen?** Nein. Das Paar und eine einzelne Zelle führen beide zum leeren Feld. Aus dem leeren Feld kann man also nicht ablesen, was vorher war. Es gibt sogar Muster, die nur als Anfang vorkommen können. Man nennt sie **Garten Eden**.\n\n**Ist das wirklich Leben?** Nein, aber es hat mehr damit zu tun, als man denkt. Auch in deinem Körper folgt jede Zelle nur Signalen aus ihrer Nachbarschaft. Keine kennt den ganzen Bauplan im Überblick. Trotzdem entstehen Finger, Augen und die Streifen des Zebras.\n\n**Wo benutzt man so etwas ernsthaft?** Solche Welten heißen **zelluläre Automaten**. Mit ihnen simuliert man Waldbrände: Ein Baum fängt Feuer, wenn sein Nachbar brennt. Auch Staus, wachsende Kristalle und die Ausbreitung von Krankheiten lassen sich so untersuchen.\n\n**Was heißt [[emergenz|Emergenz]] genau?** Das Ganze zeigt etwas, das in keinem Teil steckt. Kein Vogel kennt die Form des Schwarms, und kein Wassermolekül ist nass. „Gleiter“ kommt in den Regeln nicht vor. Trotzdem sind Gleiter da, und man kann mit ihnen rechnen.\n\n**Was wurde aus dem Erfinder?** John Conway ärgerte sich manchmal, dass alle nur dieses Spiel kannten, denn er hatte auch in der Mathematik Großes geleistet. Er starb 2020. Im selben Jahr wurde sein Spiel 50 Jahre alt.',
    zh: '**为什么偏偏是 2、3 和恰好 3？** 康威试了很久。诞生太容易，整片就会疯长；太难，又会全部灭绝。这几条规则正好在两者之间。只有在这个边界上，才会发生有趣的事。\n\n**为什么必须同时改变？** 如果一格一格地改，后面的格子看到的就是新邻居，而不是旧邻居，结果会取决于顺序。所以程序需要两张方格：从旧的读，往新的写。\n\n**滑翔机里移动的是什么？** 没有一个细胞在动，移动的只是形状。就像滚动字幕：小灯都待在原地，字却在移动。水波也是这样，移动的是形状，而不是水。\n\n**在这个世界里最快能有多快？** 每一代，一个细胞只影响直接的邻居。所以没有什么能超过每代一格。康威把它叫做这个游戏的**光速**。滑翔机的速度是它的四分之一。\n\n**有没有永远增长的图案？** 康威悬赏 50 美元。就在同一年，比尔·高斯珀等人找到了**滑翔机枪**：每 30 代射出一个新的滑翔机，细胞数就无限增长下去。\n\n**怎样用它造计算机？** 一串滑翔机就像一根导线：有滑翔机表示 1，空缺表示 0。两串相遇时，滑翔机会互相抵消。由此可以造出与、或、非[[gatter|门]]，再造出其他一切。甚至有人在生命游戏里造出了生命游戏。\n\n**那就什么都能预测了吧？** 奇怪的是，不能。没有一种方法能对每个开头都判断出它最终会不会灭绝。这可以由图灵的一条定理推出。对许多图案，唯一的办法就是一代代算下去，等着看。\n\n**能让时间倒流吗？** 不能。一对细胞和单独一个细胞都会变成空白，所以从空白看不出之前是什么。甚至有些图案只能作为开头出现，叫做**伊甸园**。\n\n**这真的是生命吗？** 不是，但两者的关系比你想的要近。在你身体里，每个细胞也只听从周围的信号，没有哪个细胞纵览整张蓝图。可是手指、眼睛和斑马的条纹还是长出来了。\n\n**哪里会认真使用它？** 这样的世界叫**元胞自动机**。人们用它模拟森林火灾：邻居着火，树就会着火。堵车、晶体生长和疾病传播也可以这样研究。\n\n**[[emergenz|涌现]]到底是什么意思？** 整体表现出任何部分都没有的东西。没有一只鸟知道鸟群的形状，没有一个水分子是“湿”的。规则里没有出现“滑翔机”，可滑翔机就在那里，还能用来计算。\n\n**发明者后来怎样了？** 约翰·康威有时会不高兴，因为大家只知道这个游戏，而他在数学上还有重大成就。他于 2020 年去世，这个游戏正好在那年满 50 岁。',
    en: '**Why 2, 3 and exactly 3 of all numbers?** Conway tried things out for a long time. If cells arise more easily, everything becomes overgrown. If you make it harder, everything dies out. These rules lie exactly in between. Only at this border do interesting things happen.\n\n**Why do all have to change at the same time?** If you changed the squares one after the other, the next one would already see the new neighbours and no longer the old ones. The result would depend on the order. So a program needs two fields: it reads from the old one and writes into the new one.\n\n**What is moving in the glider?** No cell. Only the shape travels. You know this from a scrolling text display: the little lamps stay where they are, but the letters move past. In a water wave too it is the shape that travels and not the water.\n\n**How fast can something be in this world?** In one round a cell acts only on direct neighbours. So nothing goes faster than one square per round. Conway called this the **speed of light** of his game. The glider manages a quarter of it.\n\n**Can a pattern grow for ever?** Conway offered 50 dollars for the answer. In the same year a group around Bill Gosper found the **glider gun**: it fires a new glider every 30 rounds. With it the number of cells grows without end.\n\n**How do you build a computer from this?** A stream of gliders is like a wire: glider there means 1, gap means 0. When two streams meet, gliders cancel each other out. With this the [[gatter|gates]] AND, OR and NOT can be built, and from them everything else. Someone has even built the Game of Life in the Game of Life.\n\n**Then everything can be predicted, can it not?** Strangely enough, no. There is no method that can say for every beginning whether it will die out at some point. This follows from a theorem by Alan Turing. For many patterns there is only one thing to do: play it through and wait.\n\n**Can you turn back time?** No. The pair and a single cell both lead to the empty field. So from the empty field you cannot tell what was there before. There are even patterns that can occur only as a beginning. They are called **Garden of Eden**.\n\n**Is this really life?** No, but it has more to do with it than you might think. In your body too every cell only follows signals from its neighbourhood. None knows the whole building plan at a glance. And yet fingers, eyes and the stripes of the zebra come about.\n\n**Where is something like this used seriously?** Such worlds are called **cellular automata**. They are used to simulate forest fires: a tree catches fire if its neighbour is burning. Traffic jams, growing crystals and the spread of diseases can be studied in this way too.\n\n**What exactly does [[emergenz|emergence]] mean?** The whole shows something that is not in any part. No bird knows the shape of the flock, and no water molecule is wet. "Glider" does not occur in the rules. And yet gliders are there, and you can calculate with them.\n\n**What became of the inventor?** John Conway was sometimes annoyed that everyone knew only this game, for he had also achieved great things in mathematics. He died in 2020. In the same year his game turned 50.'
  },
  formula: {
    intro: { de: 'Die ganze Welt in einer Zeile:', zh: '整个世界只有一行：', en: 'The whole world in one line:' },
    eq: {
      de: 'neu = 1, wenn N = 3 oder (N = 2 und alt = 1), sonst 0',
      zh: '新 = 1，如果 N = 3 或（N = 2 且 旧 = 1），否则为 0',
      en: 'new = 1 if N = 3 or (N = 2 and old = 1), otherwise 0'
    },
    read: {
      de: 'Mit drei Nachbarn lebt die Zelle auf jeden Fall, mit zweien bleibt alles beim Alten, sonst ist sie tot.',
      zh: '有三个邻居，一定是活的；有两个，保持原样；其他情况都是死的。',
      en: 'With three neighbours the cell lives in any case, with two everything stays as it was, otherwise it is dead.'
    },
    symbols: [
      ['N', { de: 'Zahl der lebenden Nachbarn (0 bis 8)', zh: '活邻居的个数（0 到 8）', en: 'number of living neighbours (0 to 8)' }],
      [{ de: 'alt', zh: '旧', en: 'old' }, { de: '1, wenn die Zelle vorher lebte, sonst 0', zh: '原来活着为 1，否则为 0', en: '1 if the cell was alive before, otherwise 0' }],
      [{ de: 'neu', zh: '新', en: 'new' }, { de: 'Zustand in der nächsten Runde', zh: '下一代的状态', en: 'state in the next round' }]
    ],
    example: {
      de: 'Vier lebende Zellen liegen nebeneinander in einer Reihe. Wie viele leben nach einer Runde?\n\n1. Die beiden äußeren haben je 1 Nachbarn: tot\n\n2. Die beiden inneren haben je 2: Sie bleiben, das sind 2 Zellen\n\n3. Über jeder inneren Zelle liegt ein leeres Feld mit genau 3 Nachbarn: 2 Geburten. Darunter ebenso: noch 2\n\n4. Zusammen: 2 + 2 + 2 = 6 Zellen in einem Rechteck, 2 breit und 3 hoch\n\nEine Runde später wird daraus ein Ring aus 6 Zellen, der **Bienenstock**. Er bleibt für immer.',
      zh: '四个活细胞排成一行。一代以后有几个活着？\n\n1. 两头的各有 1 个邻居：死亡\n\n2. 中间两个各有 2 个邻居：继续活着，共 2 个\n\n3. 中间每个细胞的上方，都有一个恰好 3 个邻居的空格：诞生 2 个。下方也一样：再 2 个\n\n4. 合计：2 + 2 + 2 = 6 个细胞，组成宽 2、高 3 的长方形\n\n再过一代，它变成 6 个细胞围成的环，叫做**蜂巢**，永远不变。',
      en: 'Four living cells lie side by side in a row. How many are alive after one round?\n\n1. The two outer ones have 1 neighbour each: dead\n\n2. The two inner ones have 2 each: they stay, that is 2 cells\n\n3. Above each inner cell there is an empty square with exactly 3 neighbours: 2 births. Below likewise: another 2\n\n4. Together: 2 + 2 + 2 = 6 cells in a rectangle, 2 wide and 3 high\n\nOne round later this becomes a ring of 6 cells, the **beehive**. It stays for ever.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Man spielt es wie ein Brettspiel gegeneinander.“', zh: '“这是像棋类那样对战的游戏。”', en: '"You play it against each other like a board game."' },
      fix: { de: 'Es gibt keine Spieler. Man legt den Anfang fest und schaut zu.', zh: '没有玩家。定好开头，然后看着就行。', en: 'There are no players. You set the beginning and watch.' }
    },
    {
      claim: { de: '„Bei den Nachbarn zählen nur oben, unten, links und rechts.“', zh: '“邻居只算上下左右。”', en: '"Only up, down, left and right count as neighbours."' },
      fix: { de: 'Auch die vier schrägen zählen, zusammen sind es 8.', zh: '四个斜角也算，一共 8 个。', en: 'The four diagonal ones count too, that makes 8 altogether.' }
    },
    {
      claim: { de: '„Da ist Zufall im Spiel.“', zh: '“里面有随机成分。”', en: '"Chance plays a part in it."' },
      fix: {
        de: 'Kein bisschen. Gleicher Anfang, gleicher Verlauf, jedes Mal.',
        zh: '一点也没有。开头相同，过程就每次都相同。',
        en: 'Not a bit. The same beginning, the same course, every time.'
      }
    },
    {
      claim: { de: '„Wer die Regeln kennt, kennt auch das Ergebnis.“', zh: '“知道规则，就知道结果。”', en: '"If you know the rules, you know the result too."' },
      fix: { de: 'Oft hilft nur Nachrechnen, Runde für Runde.', zh: '往往只能一代一代算下去。', en: 'Often the only thing that helps is calculating, round by round.' }
    }
  ],
  life: {
    de: '**Mit Spielsteinen.** Leg auf einem Schachbrett drei Steine in eine Reihe. Markiere Sterbende mit einem zweiten Stein und Neugeborene mit einer Münze. Räum erst auf, wenn alle geprüft sind.\n\n**Beim Googeln.** Wer in der Suchmaschine „Conway\'s Game of Life“ eingibt, sieht im Hintergrund oft das Spiel laufen.\n\n**Stau aus dem Nichts.** Bremst ein Auto kurz, bremst das nächste etwas stärker. Weiter hinten stehen alle. Der Stau wandert rückwärts, obwohl jedes Auto vorwärts fährt.\n\n**La-Ola-Welle.** Jeder folgt nur einer Regel: Steh auf, wenn dein Nachbar aufsteht. Die Welle läuft um das Stadion, aber niemand verlässt seinen Platz.',
    zh: '**用棋子玩。** 在棋盘上把三枚棋子排成一行。要死的，上面再放一枚棋子；新生的，用硬币标记。全部检查完再整理。\n\n**在搜索引擎里。** 输入“Conway\'s Game of Life”，背景里常常会出现这个游戏在运行。\n\n**凭空出现的堵车。** 一辆车轻轻刹一下，后面的就刹得更重一些，再往后就全停了。堵车点向后移动，尽管每辆车都在向前开。\n\n**人浪。** 每个人只遵守一条规则：邻座站起来，你就站起来。浪绕着体育场跑，却没有人离开座位。',
    en: '**With counters.** Put three counters in a row on a chessboard. Mark dying ones with a second counter and newborn ones with a coin. Tidy up only when all have been checked.\n\n**When googling.** If you enter "Conway’s Game of Life" in the search engine, you often see the game running in the background.\n\n**Traffic jam out of nothing.** If a car brakes briefly, the next one brakes a little harder. Further back everyone is standing. The jam travels backwards although every car drives forwards.\n\n**Mexican wave.** Everyone follows just one rule: stand up when your neighbour stands up. The wave runs round the stadium, but nobody leaves their seat.'
  },
  quiz: [
    {
      q: {
        de: 'Eine einzelne lebende Zelle liegt allein auf dem Feld. Was ist nach einer Runde da?',
        zh: '场上只有一个孤零零的活细胞。一代以后还有什么？',
        en: 'A single living cell lies alone on the field. What is there after one round?'
      },
      options: [
        { de: 'immer noch eine Zelle', zh: '还是一个细胞', en: 'still one cell' },
        { de: 'acht Zellen', zh: '八个细胞', en: 'eight cells' },
        { de: 'nichts', zh: '什么都没有', en: 'nothing' }
      ],
      answer: 2,
      explain: { de: 'Sie hat 0 Nachbarn und stirbt. Kein Feld hat genau 3.', zh: '它有 0 个邻居，死去。没有哪一格恰好有 3 个邻居。', en: 'It has 0 neighbours and dies. No square has exactly 3.' }
    },
    {
      q: { de: 'Warum bleibt der Block (2 × 2) immer gleich?', zh: '方块（2 × 2）为什么永远不变？', en: 'Why does the block (2 × 2) always stay the same?' },
      options: [
        {
          de: 'Jede Zelle hat genau 3 Nachbarn, und kein leeres Feld daneben hat 3.',
          zh: '每个细胞恰好有 3 个邻居，而旁边没有哪个空格有 3 个。',
          en: 'Each cell has exactly 3 neighbours, and no empty square beside it has 3.'
        },
        { de: 'Weil vier eine gerade Zahl ist.', zh: '因为四是偶数。', en: 'Because four is an even number.' },
        { de: 'Weil er zu schwer ist.', zh: '因为它太重了。', en: 'Because it is too heavy.' }
      ],
      answer: 0,
      explain: { de: 'Niemand stirbt, niemand wird geboren.', zh: '没有谁死去，也没有谁诞生。', en: 'Nobody dies, nobody is born.' }
    },
    {
      q: {
        de: 'Ein Gleiter und ein Muster mit „Lichtgeschwindigkeit“ (1 Feld pro Runde) starten zugleich. Wie weit ist der Gleiter nach 20 Runden, gezählt in Feldern schräg?',
        zh: '滑翔机和一个“光速”（每代 1 格）的图案同时出发。20 代后滑翔机斜着走了几格？',
        en: 'A glider and a pattern at the "speed of light" (1 square per round) start together. How far is the glider after 20 rounds, counted in squares diagonally?'
      },
      options: [{ de: '20', zh: '20', en: '20' }, { de: '5', zh: '5', en: '5' }, { de: '4', zh: '4', en: '4' }],
      answer: 1,
      explain: { de: 'Alle 4 Runden ein Feld: 20 : 4 = 5.', zh: '每 4 代一格：20 : 4 = 5。', en: 'One square every 4 rounds: 20 : 4 = 5.' }
    }
  ],
  ledger: [
    { v: 6, calc: () => 2 + 2 + 2, note: '' },
    { v: 5, calc: () => 20 / 4, note: '' },
    { v: 0.25, calc: () => 1 / 4, note: 'speed of the glider, text: a quarter' },
    { v: 50, calc: () => 2020 - 1970, note: '' }
  ]
});
