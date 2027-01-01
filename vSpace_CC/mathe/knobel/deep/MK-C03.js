/* MK-C03 · Wissen: Mindestens und höchstens: Bauen nach zwei Ansichten */
Lab.deep({
  id: 'MK-C03',
  lead: {
    de: 'Zwei Ansichten legen ein Bauwerk nicht fest. Dazwischen liegt ein ganzer Spielraum, und seine beiden Grenzen kann man ohne Probieren berechnen.',
    zh: '两个视图不能确定一个建筑。中间有一整段余地，而它的两个界限不用试就能算出来。',
    en: 'Two views do not determine a building. Between them there is a whole range, and its two limits can be calculated without trying.'
  },
  seen: {
    de: '<table><tr><th>von vorn</th><th>von rechts</th><th>mindestens</th><th>höchstens</th></tr><tr><td>2, 1, 3</td><td>2, 1, 3</td><td>6</td><td>14</td></tr><tr><td>2, 2, 1</td><td>1, 2, 1</td><td>6</td><td>11</td></tr><tr><td>3, 3, 1</td><td>3, 2, 1</td><td>9</td><td>15</td></tr></table>',
    zh: '<table><tr><th>从前面看</th><th>从右边看</th><th>至少</th><th>最多</th></tr><tr><td>2、1、3</td><td>2、1、3</td><td>6</td><td>14</td></tr><tr><td>2、2、1</td><td>1、2、1</td><td>6</td><td>11</td></tr><tr><td>3、3、1</td><td>3、2、1</td><td>9</td><td>15</td></tr></table>',
    en: '<table><tr><th>from the front</th><th>from the right</th><th>at least</th><th>at most</th></tr><tr><td>2, 1, 3</td><td>2, 1, 3</td><td>6</td><td>14</td></tr><tr><td>2, 2, 1</td><td>1, 2, 1</td><td>6</td><td>11</td></tr><tr><td>3, 3, 1</td><td>3, 2, 1</td><td>9</td><td>15</td></tr></table>'
  },
  why: {
    de: '**Was verrät eine Ansicht?** Jede Spalte der Vorderansicht sagt zweierlei: Kein Turm in dieser Spalte ist höher als die Zahl, und **mindestens einer** ist genau so hoch. Für die Reihen sagt die Ansicht von rechts dasselbe. Das sind Bedingungen der Art „höchstens“ und „mindestens einer“. Aus der ersten Sorte folgt das Maximum, aus der zweiten das Minimum.\n\n**Warum ist das Maximum so leicht?** Ein Turm gehört zu einer Spalte und zu einer Reihe. Er darf beide Zahlen nicht überschreiten, also höchstens so hoch sein wie die **kleinere**. Füllt man jedes Feld genau bis dorthin auf, ist kein Turm zu hoch. Es wird auch jede Zahl erreicht: Der höchste Wert kommt in beiden Ansichten vor. In der Reihe mit diesem höchsten Wert darf jeder Turm so hoch werden, wie es seine Spalte verlangt. Genauso erreicht in der Spalte mit dem höchsten Wert jede Reihe ihre Zahl.\n\n**Warum genügt es nicht, für das Minimum einfach 2 + 1 + 3 zu rechnen?** Diese Summe ist nur dann richtig, wenn alle Reihen mit denselben Türmen auskommen. Bei 3, 3, 1 von vorn und 3, 2, 1 von rechts verlangt die Vorderansicht 7 Würfel. Aber kein Turm der Höhe 3 oder 1 kann die Reihe mit der Zahl 2 bedienen. Ein Dreierturm wäre dort zu hoch, ein Einerturm zu niedrig. Man braucht einen zusätzlichen Zweierturm, also 9.\n\n**Die Schranke nach Höhen sortiert.** Betrachte eine feste Höhe h. Sie kommt von vorn in einigen Spalten vor, sagen wir p-mal, und von rechts in q Reihen. Für jede dieser p Spalten braucht man einen eigenen Turm der Höhe h, denn ein Turm steht nur in einer Spalte. Ebenso braucht man q Türme für die q Reihen. Also gibt es mindestens so viele Türme der Höhe h, wie die **größere** der Zahlen p und q angibt. Türme verschiedener Höhe sind verschiedene Türme. Darum darf man die Mindestzahlen für alle Höhen addieren.\n\n**Warum reicht diese Zahl auch aus?** Man gibt eine Bauanleitung. Kommt die Höhe h in p Spalten und q Reihen vor, so stellt man zuerst Türme auf Felder, die Spalte und Reihe zugleich bedienen. Das geht so oft, wie die kleinere der beiden Zahlen sagt. Bleiben Spalten übrig, stellt man ihren Turm in die Reihe mit dem **höchsten** Wert, denn dort ist Platz für jede Höhe. Übrige Reihen bekommen ihren Turm in der Spalte mit dem höchsten Wert. So stört kein Turm eine andere Ansicht.\n\n**Passen diese Türme nie auf dasselbe Feld?** Zwei übrige Spalten sind verschieden, also auch ihre Felder. Ebenso zwei übrige Reihen. Ein Turm für eine übrige Spalte und einer für eine übrige Reihe könnten nur auf dem Kreuzungsfeld von höchster Spalte und höchster Reihe zusammenstoßen. Dann hätten beide die größte Höhe, und es wären bei **dieser** Höhe eine Spalte und eine Reihe zugleich übrig. Das gibt es nicht, denn diese beiden hätte man vorher zusammengelegt.\n\n**Welche Zwischenwerte sind möglich?** Alle. Vom kleinsten Bauwerk aus kann man Würfel für Würfel hinzufügen, bis jedes Feld voll ist. Kein Schritt verändert die Ansichten, solange kein Turm seine Grenze überschreitet. Deshalb gibt es beim ersten Beispiel Bauwerke mit 6, 7, 8 und so weiter bis 14 Würfeln.\n\n**Gibt es zu jedem Paar von Ansichten ein Bauwerk?** Nein. Der höchste Turm ist aus jeder Richtung zu sehen. Die größten Zahlen beider Ansichten müssen übereinstimmen. Wenn sie das tun, klappt die Anleitung von oben immer. Eine einzige Bedingung entscheidet also alles.\n\n**Musterlösung: das 4 × 4-Brett.** „Von vorn und von rechts sieht man jeweils Türme der Höhen 1, 2, 3 und 4. Wie viele Würfel sind es mindestens und höchstens? **Mindestens:** Die vier Spalten verlangen Türme der Höhen 1, 2, 3 und 4 auf vier verschiedenen Feldern, also mindestens 10 Würfel. Stellt man jeden Turm auf das Feld, in dem Spalte und Reihe dieselbe Zahl haben, reichen 10. **Höchstens:** Auf jedem Feld steht höchstens die kleinere der beiden Zahlen. Die 4 kommt dabei einmal vor, die 3 dreimal, die 2 fünfmal und die 1 siebenmal. Das sind 4 + 9 + 10 + 7 = 30 Würfel, und dieses Bauwerk hat die verlangten Ansichten.“\n\nJede der beiden Antworten besteht aus einer **Schranke** und einem **Beispiel**. Fehlt eines davon, gibt es im Wettbewerb nur einen Teil der Punkte.',
    zh: '**一个视图透露了什么？** 正视图的每一列说明两件事：这一列没有塔高于这个数，并且**至少有一座**正好这么高。侧视图对每一行说明同样的事。这是“最多”和“至少有一座”两类条件。由前一类得出最大值，由后一类得出最小值。\n\n**为什么最大值这么容易？** 一座塔属于一列和一行，不能超过这两个数，所以最高等于**较小**的那个。把每格都填到这个高度，没有塔过高。每个数也都达到了：最大值在两个视图中都出现；在具有最大值的那一行，每座塔都可以高到它那一列要求的高度。同样，在具有最大值的那一列，每一行都达到自己的数。\n\n**最小值为什么不能直接算 2 + 1 + 3？** 只有当各行用同样的塔就够时，这个和才对。从前面看 3、3、1，从右边看 3、2、1 时，正视图要求 7 个方块。但高 3 或高 1 的塔都不能满足数为 2 的那一行：高 3 太高，高 1 太矮。还需要一座高 2 的塔，所以是 9 个。\n\n**按高度整理的下界。** 看某个固定的高度 h。它在正视图的若干列中出现，设为 p 次，在侧视图的 q 行中出现。这 p 列中每一列都需要自己的一座高 h 的塔，因为一座塔只在一列里。同样，q 行需要 q 座塔。所以高 h 的塔至少有 p 和 q 中**较大**的那么多座。不同高度的塔是不同的塔，所以可以把各高度的最少数目相加。\n\n**为什么这个数也够了？** 给出搭法即可。如果高度 h 在 p 列和 q 行出现，先把塔放在同时满足一列和一行的格子上，能放的次数是两数中较小的。若还剩下列，就把它的塔放在具有**最大**值的那一行，因为那里容得下任何高度。剩下的行，则把塔放在具有最大值的那一列。这样没有塔会破坏另一个视图。\n\n**这些塔会不会撞到同一格？** 两个剩下的列不同，它们的格子也不同；两个剩下的行也一样。为剩余列放的塔与为剩余行放的塔，只可能在最高列与最高行的交叉格相撞。那时两座塔都具有最大高度，也就是说在**这个**高度上同时剩下一列和一行。这不可能，因为这两个早就合用一座塔了。\n\n**中间的值都可能吗？** 都可能。从最小的建筑开始，一块一块地加，直到每格都满。只要没有塔超过界限，每一步都不改变视图。所以第一个例子可以有 6、7、8……直到 14 个方块。\n\n**任何一对视图都有对应的建筑吗？** 不是。最高的塔从任何方向都看得见，所以两个视图的最大数必须相同。只要相同，上面的搭法总能成功。一个条件就决定了一切。\n\n**标准解答：4 × 4 的板。** “从前面和从右边看，都看到高 1、2、3、4 的塔。至少和最多各有几个方块？**至少：** 四列要求在四个不同的格子上有高 1、2、3、4 的塔，所以至少 10 个。把每座塔放在列与行的数相同的格子上，10 个就够。**最多：** 每格最多是两个数中较小的。其中 4 出现一次，3 出现三次，2 出现五次，1 出现七次。共 4 + 9 + 10 + 7 = 30 个，并且这个建筑具有所要求的视图。”\n\n两个答案都由一个**界**和一个**例子**组成。缺少其中之一，竞赛中只能得到部分分数。',
    en: '**What does a view reveal?** Every column of the front view says two things: no tower in this column is higher than the number, and **at least one** is exactly that high. For the rows the view from the right says the same. These are conditions of the kind “at most” and “at least one”. From the first kind follows the maximum, from the second the minimum.\n\n**Why is the maximum so easy?** A tower belongs to one column and one row. It must not exceed either number, so it can be at most as high as the **smaller** one. If you fill every field exactly up to there, no tower is too high. Every number is also reached: the highest value occurs in both views. In the row with this highest value every tower may become as high as its column demands. In the same way, in the column with the highest value every row reaches its number.\n\n**Why is it not enough simply to calculate 2 + 1 + 3 for the minimum?** This sum is right only if all rows manage with the same towers. With 3, 3, 1 from the front and 3, 2, 1 from the right the front view demands 7 cubes. But no tower of height 3 or 1 can serve the row with the number 2. A tower of three would be too high there, a tower of one too low. An additional tower of two is needed, so 9.\n\n**The bound sorted by heights.** Look at a fixed height h. From the front it occurs in some columns, say p times, and from the right in q rows. Each of these p columns needs its own tower of height h, because a tower stands in only one column. In the same way q towers are needed for the q rows. So there are at least as many towers of height h as the **larger** of the numbers p and q says. Towers of different height are different towers. That is why you may add the minimum numbers for all heights.\n\n**Why is this number also enough?** You give building instructions. If the height h occurs in p columns and q rows, you first put towers on fields that serve a column and a row at the same time. That works as often as the smaller of the two numbers says. If columns are left over, you put their tower in the row with the **highest** value, because there is room for any height there. Rows left over get their tower in the column with the highest value. In this way no tower disturbs another view.\n\n**Do these towers never meet on the same field?** Two columns left over are different, so their fields are too. Likewise two rows left over. A tower for a column left over and one for a row left over could only collide on the field where the highest column and the highest row cross. Then both would have the greatest height, and at **this** height a column and a row would be left over at the same time. That does not happen, because these two would have been combined before.\n\n**Which values in between are possible?** All of them. Starting from the smallest building you can add cube after cube until every field is full. No step changes the views as long as no tower exceeds its limit. So for the first example there are buildings with 6, 7, 8 and so on up to 14 cubes.\n\n**Is there a building for every pair of views?** No. The highest tower can be seen from every direction. The largest numbers of both views must agree. If they do, the instructions above always work. So one single condition decides everything.\n\n**Model solution: the 4 × 4 board.** “From the front and from the right you see towers of the heights 1, 2, 3 and 4 each time. How many cubes are there at least and at most? **At least:** the four columns demand towers of the heights 1, 2, 3 and 4 on four different fields, so at least 10 cubes. If every tower is put on the field where column and row have the same number, 10 are enough. **At most:** on every field there is at most the smaller of the two numbers. Here 4 occurs once, 3 three times, 2 five times and 1 seven times. That is 4 + 9 + 10 + 7 = 30 cubes, and this building has the required views.”\n\nEach of the two answers consists of a **bound** and an **example**. If one of them is missing, you get only part of the marks in a competition.'
  },
  formula: {
    intro: { de: 'Für die kleinste Zahl von Würfeln addiert man über alle Höhen:', zh: '求最少方块数，把各个高度加起来：', en: 'For the smallest number of cubes you add over all heights:' },
    eq: { de: 'Minimum = Summe aus h · max(p, q)', zh: '最小值 = 各 h × max(p, q) 之和', en: 'minimum = sum of h · max(p, q)' },
    read: {
      de: 'Jede Höhe mal der größeren der beiden Häufigkeiten, dann alles addieren.',
      zh: '每个高度乘以两个出现次数中较大的，再全部相加。',
      en: 'Each height times the larger of the two frequencies, then add everything.'
    },
    symbols: [
      ['h', { de: 'eine Höhe, die in den Ansichten vorkommt', zh: '视图中出现的某个高度', en: 'a height that occurs in the views' }],
      ['p', { de: 'wie oft h von vorn vorkommt', zh: 'h 在正视图中出现的次数', en: 'how often h occurs from the front' }],
      ['q', { de: 'wie oft h von rechts vorkommt', zh: 'h 在侧视图中出现的次数', en: 'how often h occurs from the right' }]
    ],
    example: {
      de: 'Von vorn 3, 3, 1, von rechts 3, 2, 1: 3 · 2 + 2 · 1 + 1 · 1 = 9.',
      zh: '从前面 3、3、1，从右边 3、2、1：3 × 2 + 2 × 1 + 1 × 1 = 9。',
      en: 'From the front 3, 3, 1, from the right 3, 2, 1: 3 · 2 + 2 · 1 + 1 · 1 = 9.'
    },
    deeper: {
      de: 'Kommt noch der **Plan von oben** dazu (welche Felder sind besetzt?), wird der Spielraum kleiner, aber oft nicht null. Erst der Plan mit den Turmhöhen legt das Bauwerk eindeutig fest. In der Computertomografie nimmt man viele Richtungen auf und misst nicht nur das Höchste, sondern die Summe entlang jedes Strahls. So lässt sich das Innere berechnen.',
      zh: '如果再加上**俯视图**（哪些格子有塔），余地变小，但往往不为零。只有标出塔高的平面图才能唯一确定建筑。计算机断层扫描从许多方向拍摄，而且测的不是最高值，而是每条射线上的总和，因此能算出内部结构。',
      en: 'If the **plan from above** is added (which fields are occupied?), the range becomes smaller but often not zero. Only the plan with the heights of the towers determines the building uniquely. In computed tomography pictures are taken from many directions, and not just the highest value but the sum along every ray is measured. In this way the inside can be calculated.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beide Ansichten zeigen 6 Würfel, also sind es 12.“', zh: '“两个视图各显示 6 个，所以是 12 个。”', en: '“Both views show 6 cubes, so there are 12.”' },
      fix: {
        de: 'Derselbe Würfel ist oft in beiden Ansichten zu sehen. Hier genügen 6.',
        zh: '同一个方块往往在两个视图里都看得见。这里 6 个就够。',
        en: 'The same cube can often be seen in both views. Here 6 are enough.'
      }
    },
    {
      claim: { de: '„Ich finde nichts Kleineres, also ist es das Minimum.“', zh: '“我找不到更小的，所以这就是最小值。”', en: '“I find nothing smaller, so it is the minimum.”' },
      fix: {
        de: 'Nicht gefunden heißt nicht unmöglich. Es fehlt eine Schranke, die für **jedes** Bauwerk gilt.',
        zh: '没找到不等于不可能。还缺一个对**任何**建筑都成立的下界。',
        en: 'Not found does not mean impossible. What is missing is a bound that holds for **every** building.'
      }
    },
    {
      claim: { de: '„Von rechts ist links hinten.“', zh: '“从右边看，左边是后面。”', en: '“From the right, left is the back.”' },
      fix: {
        de: 'Wer von rechts auf das Brett schaut, hat die vordere Reihe zur Linken und die hintere zur Rechten.',
        zh: '站在右边看板，左手边是前排，右手边是后排。',
        en: 'Whoever looks at the board from the right has the front row on the left and the back row on the right.'
      }
    }
  ],
  life: {
    de: '**Technische Zeichnung:** Werkstücke zeichnet man in Vorder-, Seiten- und Draufsicht. Verdeckte Kanten werden gestrichelt ergänzt, weil die Umrisse allein nicht eindeutig sind.\n\n**Stadtplanung:** Aus zwei Fotos einer Skyline kann man nicht sicher sagen, wie viele Hochhäuser es gibt. Ein hohes Haus kann viele andere verdecken.\n\n**Zum Ausprobieren:** Baue mit Zuckerwürfeln oder Klemmbausteinen ein Bauwerk, zeige jemandem nur die zwei Ansichten und lass es nachbauen. Vergleicht die Anzahlen.\n\n**Aufgabe zum Weiterdenken:** Auf einem 4 × 4-Brett sieht man von vorn 4, 4, 2, 1 und von rechts 4, 3, 2, 2. Wie viele Würfel sind es mindestens, und wie viele höchstens? Gib jeweils Schranke und Beispiel an.',
    zh: '**工程制图：** 零件要画正视图、侧视图和俯视图。被遮住的棱用虚线补上，因为只有轮廓并不唯一。\n\n**城市规划：** 根据天际线的两张照片，无法确定有多少座高楼。一座高楼可能挡住许多别的楼。\n\n**动手试试：** 用方糖或积木搭一个建筑，只给别人看两个视图，让对方照着搭。比较方块的个数。\n\n**思考题：** 在 4 × 4 的板上，从前面看是 4、4、2、1，从右边看是 4、3、2、2。至少有几个方块？最多有几个？分别给出界和例子。',
    en: '**Technical drawing:** workpieces are drawn in front view, side view and top view. Hidden edges are added as dashed lines, because outlines alone are not unique.\n\n**Town planning:** from two photos of a skyline you cannot say for certain how many high-rise buildings there are. One tall building can hide many others.\n\n**Try it out:** build something from sugar cubes or toy bricks, show somebody only the two views and have them rebuild it. Compare the numbers.\n\n**A problem to think about:** on a 4 × 4 board you see 4, 4, 2, 1 from the front and 4, 3, 2, 2 from the right. How many cubes are there at least, and how many at most? Give a bound and an example each time.'
  },
  quiz: [
    {
      q: {
        de: '3 × 3-Brett, von vorn 2, 2, 1, von rechts 2, 1, 1. Wie viele Würfel sind es mindestens?',
        zh: '3 × 3 的板，从前面看 2、2、1，从右边看 2、1、1。至少几个方块？',
        en: '3 × 3 board, from the front 2, 2, 1, from the right 2, 1, 1. How many cubes are there at least?'
      },
      options: [{ de: '5', zh: '5', en: '5' }, { de: '6', zh: '6', en: '6' }, { de: '4', zh: '4', en: '4' }],
      answer: 1,
      explain: {
        de: 'Höhe 2: zwei Türme. Höhe 1: zwei Türme. 2 · 2 + 1 · 2 = 6.',
        zh: '高 2：两座。高 1：两座。2 × 2 + 1 × 2 = 6。',
        en: 'Height 2: two towers. Height 1: two towers. 2 · 2 + 1 · 2 = 6.'
      }
    },
    {
      q: {
        de: 'Dieselben Ansichten (2, 2, 1 und 2, 1, 1). Wie viele Würfel sind es höchstens?',
        zh: '同样的视图（2、2、1 和 2、1、1）。最多几个方块？',
        en: 'The same views (2, 2, 1 and 2, 1, 1). How many cubes are there at most?'
      },
      options: [{ de: '9', zh: '9', en: '9' }, { de: '18', zh: '18', en: '18' }, { de: '11', zh: '11', en: '11' }],
      answer: 2,
      explain: {
        de: 'Eine Reihe mit 2 + 2 + 1, zwei Reihen mit 1 + 1 + 1, zusammen 11.',
        zh: '一行 2 + 2 + 1，两行 1 + 1 + 1，共 11。',
        en: 'One row with 2 + 2 + 1, two rows with 1 + 1 + 1, together 11.'
      }
    },
    {
      q: { de: 'Welcher Satz ist eine **Schranke** und kein Beispiel?', zh: '哪句话是**界**，而不是例子？', en: 'Which sentence is a **bound** and not an example?' },
      options: [
        {
          de: '„In jeder der drei Spalten muss ein Turm der Höhe 2 stehen, also sind es immer mindestens 6 Würfel.“',
          zh: '“三列中每一列都必须有一座高 2 的塔，所以总是至少 6 个方块。”',
          en: '“In each of the three columns there must be a tower of height 2, so there are always at least 6 cubes.”'
        },
        { de: '„Stelle drei Zweiertürme auf die Diagonale, das passt.“', zh: '“在对角线上放三座高 2 的塔，正好符合。”', en: '“Put three towers of two on the diagonal, that fits.”' },
        { de: '„Mit 7 Würfeln geht es auch.“', zh: '“用 7 个方块也行。”', en: '“It also works with 7 cubes.”' }
      ],
      answer: 0,
      explain: {
        de: 'Sie spricht über alle Bauwerke auf einmal, das erkennt man an „muss“ und „immer“.',
        zh: '它一次谈到所有的建筑，从“必须”和“总是”可以看出。',
        en: 'It speaks about all buildings at once, as you can tell from “must” and “always”.'
      }
    }
  ],
  ledger: [
    { v: 9, calc: () => 3 * 2 + 2 + 1, note: '' },
    { v: 30, calc: () => { let s = 0; for (let i = 1; i < 5; i++) for (let j = 1; j < 5; j++) s += Math.min(i, j); return s; }, note: '' },
    { v: 14, calc: () => [2, 1, 3].reduce((a, v) => a + [3, 1, 2].reduce((b, s) => b + Math.min(v, s), 0), 0), note: '' },
    { v: 11, calc: () => [2, 2, 1].reduce((a, v) => a + [2, 1, 1].reduce((b, s) => b + Math.min(v, s), 0), 0), note: '' },
    { v: 15, calc: () => [3, 3, 1].reduce((a, v) => a + [3, 2, 1].reduce((b, s) => b + Math.min(v, s), 0), 0), note: '' },
    { v: 10, calc: () => 1 + 2 + 3 + 4, note: '' }
  ]
});
