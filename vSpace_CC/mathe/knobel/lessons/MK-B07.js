/* MK-B07 · Die sieben Brücken von Königsberg / 哥尼斯堡的七座桥 / The seven bridges of Königsberg */
Lab.lesson({
  id: 'MK-B07',
  requires: [{ src: 'sims/bruecken3d.js', module: true }],
  sim: () => Sims.bruecken3d({ mode: 'modell' }),
  steps: [
    {
      type: 'task',
      sim: { g: 'haus', weg: '', grad: false, reset: true, locked: ['g', 'grad'] },
      text: {
        de: 'Zeichne das Haus in **einem Zug**: jede der 8 Linien genau einmal, ohne abzusetzen. Tippe eine Ecke als Start an und dann Linie für Linie.',
        zh: '**一笔**画出小房子：8 条线每条正好画一次，笔不离纸。先点一个角作起点，再一条一条点线。',
        en: 'Draw the house in **one stroke**: each of the 8 lines exactly once, without lifting the pen. Tap a corner as the start and then line after line.'
      },
      goal: s => s.seen.includes('fertig:haus'),
      done: {
        de: 'Merke dir, an welcher Ecke du angefangen hast. Es war eine der beiden **unteren**, A oder B. Von den anderen Ecken aus klappt es nie.',
        zh: '记住你从哪个角出发。一定是**下面**两个之一，A 或 B。从其他角出发永远不行。',
        en: 'Remember at which corner you started. It was one of the two **lower** ones, A or B. From the other corners it never works.'
      }
    },
    {
      type: 'explain',
      sim: { g: 'koenig', weg: '', locked: ['g', 'grad', 'zurueck', 'neu', 'tap'] },
      text: {
        de: '**Königsberg, um 1735.** In der Stadt liegt eine Insel (I) im Fluss Pregel. Sieben Brücken verbinden das Nordufer (N), das Südufer (S), die Insel und das Land im Osten (O).\n\nDie Leute fragten sich: Gibt es einen Spaziergang, der über **jede Brücke genau einmal** führt? Niemand fand einen. Aber niemand konnte sagen, ob es wirklich unmöglich ist.',
        zh: '**哥尼斯堡，1735 年前后。** 普雷格尔河中有一座岛（I）。七座桥连接北岸（N）、南岸（S）、小岛和东边的陆地（O）。\n\n人们想知道：有没有一条散步路线，使**每座桥正好走一次**？没有人找到，但也没有人能说清是不是真的不可能。',
        en: '**Königsberg, around 1735.** In the town there is an island (I) in the river Pregel. Seven bridges connect the north bank (N), the south bank (S), the island and the land in the east (O).\n\nPeople wondered: is there a walk that crosses **every bridge exactly once**? Nobody found one. But nobody could say whether it is really impossible.'
      }
    },
    {
      type: 'task',
      sim: { g: 'koenig', weg: '', grad: false, reset: true, locked: ['g', 'grad'] },
      text: {
        de: 'Versuche es selbst. Gehe so weit, bis du in einer **Sackgasse** steckst.',
        zh: '自己试试。一直走到**走不动**为止。',
        en: 'Try it yourself. Walk until you are stuck in a **dead end**.'
      },
      goal: s => s.seen.includes('fest:koenig'),
      done: {
        de: 'Mindestens eine Brücke bleibt immer übrig. Die Lösung fand der Mathematiker **Leonhard Euler**; seine Arbeit trägt die Jahreszahl 1736. Er probierte nicht alle Wege aus. Er schaute sich nur an, was an **einem einzelnen Ort** passiert.',
        zh: '总会剩下至少一座桥。解开它的是数学家**莱昂哈德·欧拉**，他的论文标注的年份是 1736 年。他没有试遍所有路线，只看**一个地点**发生了什么。',
        en: 'At least one bridge is always left over. The mathematician **Leonhard Euler** found the solution; his paper bears the year 1736. He did not try all the walks. He only looked at what happens at **one single place**.'
      }
    },
    {
      type: 'predict',
      sim: { g: 'koenig', weg: '', hide: true, locked: ['g', 'grad', 'zurueck', 'neu'] },
      text: {
        de: 'Du kommst unterwegs an einen Ort und gehst wieder weg. Wie viele seiner Brücken verbrauchst du dabei?',
        zh: '你途中来到一个地点，然后离开。这用掉了它的几座桥？',
        en: 'On your way you come to a place and leave it again. How many of its bridges do you use up?'
      },
      options: [{ de: 'zwei', zh: '两座', en: 'two' }, { de: 'eine', zh: '一座', en: 'one' }, { de: 'drei', zh: '三座', en: 'three' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { g: 'haus', weg: '', grad: false, reset: true, locked: ['zurueck', 'neu'] },
      text: {
        de: 'Schalte **Linien zählen** ein und sieh dir das **Haus** und die **7 Brücken** an. Rot heißt: ungerade Zahl.',
        zh: '打开**数线**，看看**小房子**和 **7 座桥**。红色表示奇数。',
        en: 'Switch on **count the lines** and look at the **house** and the **7 bridges**. Red means: an odd number.'
      },
      goal: s => s.seen.includes('grad:haus') && s.seen.includes('grad:koenig'),
      done: {
        de: 'Ankommen und weggehen verbraucht immer **zwei** Linien. An einem Ort mit **ungerader** Zahl bleibt eine übrig. Dort muss der Weg also anfangen oder enden.\n\nEin Weg hat nur einen Anfang und ein Ende. Darum darf es **höchstens zwei** ungerade Orte geben. Das Haus hat zwei, nämlich A und B. Königsberg hat **vier**. Damit ist der Spaziergang unmöglich.',
        zh: '到达加离开，总是用掉**两条**线。在线数为**奇数**的地点，会剩下一条。所以路线必须在那里开始或结束。\n\n一条路线只有一个起点和一个终点，所以**最多只能有两个**奇数点。小房子有两个：A 和 B。哥尼斯堡有**四个**。因此这样的散步不可能。',
        en: 'Arriving and leaving always uses up **two** lines. At a place with an **odd** number one is left over. So the walk has to begin or end there.\n\nA walk has only one beginning and one end. So there may be **at most two** odd places. The house has two, namely A and B. Königsberg has **four**. So the walk is impossible.'
      }
    },
    {
      type: 'predict',
      sim: { g: 'plus', weg: '', grad: true, hide: true, locked: ['g', 'grad', 'zurueck', 'neu'] },
      text: {
        de: 'Eine **achte Brücke** wird gebaut, direkt zwischen Nord- und Südufer. Die Zahlen sind jetzt N 4, S 4, I 5, O 3. Gibt es jetzt einen Spaziergang über alle acht?',
        zh: '再建**第八座桥**，直接连接北岸和南岸。现在的数目是 N 4、S 4、I 5、O 3。能走遍全部八座吗？',
        en: 'An **eighth bridge** is built, directly between the north and the south bank. The numbers are now N 4, S 4, I 5, O 3. Is there a walk over all eight now?'
      },
      options: [
        { de: 'nein, noch immer nicht', zh: '不能，还是不行', en: 'no, still not' },
        { de: 'ja, wenn man bei I oder O beginnt', zh: '能，只要从 I 或 O 出发', en: 'yes, if you begin at I or O' },
        { de: 'ja, von überall aus', zh: '能，从哪里出发都行', en: 'yes, from anywhere' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { g: 'plus', weg: '', grad: false, reset: true, locked: ['g'] },
      text: { de: 'Finde den Spaziergang über **alle acht** Brücken.', zh: '找出走遍**全部八座**桥的路线。', en: 'Find the walk over **all eight** bridges.' },
      goal: s => s.seen.includes('fertig:plus'),
      done: {
        de: 'Mit nur zwei ungeraden Orten klappt es: Start am einen, Ende am anderen.\n\nHätte **jeder** Ort eine gerade Zahl, käme man sogar genau am Startpunkt wieder an.',
        zh: '只有两个奇数点就行得通：从一个出发，在另一个结束。\n\n如果**每个**地点的线数都是偶数，还能正好回到起点。',
        en: 'With only two odd places it works: start at one, end at the other.\n\nIf **every** place had an even number, you would even arrive back exactly at the starting point.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Quadrat mit **beiden Diagonalen** (ohne Schnittpunkt als Ecke): An jeder Ecke treffen sich 3 Linien. Geht es in einem Zug?',
            zh: '一个正方形加**两条对角线**（交点不算顶点）：每个角连着 3 条线。能一笔画吗？',
            en: 'A square with **both diagonals** (the crossing does not count as a corner): 3 lines meet at each corner. Can it be drawn in one stroke?'
          },
          options: [
            { de: 'ja, von jeder Ecke aus', zh: '能，从任何角出发', en: 'yes, from every corner' },
            { de: 'ja, aber nur von zwei Ecken aus', zh: '能，但只能从两个角出发', en: 'yes, but only from two corners' },
            { de: 'nein', zh: '不能', en: 'no' }
          ],
          answer: 2,
          explain: { de: 'Es gibt vier ungerade Ecken, erlaubt sind höchstens zwei.', zh: '有四个奇数点，最多只允许两个。', en: 'There are four odd corners, at most two are allowed.' }
        },
        {
          q: {
            de: 'In einer zusammenhängenden Figur haben alle Ecken eine gerade Linienzahl. Was folgt?',
            zh: '一个连通的图形，每个顶点的线数都是偶数。由此可知什么？',
            en: 'In a connected figure all corners have an even number of lines. What follows?'
          },
          options: [
            { de: 'Man kann sie in einem Zug zeichnen und endet am Start.', zh: '可以一笔画成，并回到起点。', en: 'It can be drawn in one stroke, ending at the start.' },
            { de: 'Man kann sie nicht in einem Zug zeichnen.', zh: '不能一笔画成。', en: 'It cannot be drawn in one stroke.' },
            { de: 'Man muss an verschiedenen Ecken anfangen und enden.', zh: '起点和终点必须不同。', en: 'You have to begin and end at different corners.' }
          ],
          answer: 0,
          explain: { de: 'Kein Ort ist gezwungen, Anfang oder Ende zu sein.', zh: '没有哪个点必须是起点或终点。', en: 'No place is forced to be the beginning or the end.' }
        },
        {
          q: {
            de: 'Eine Figur hat genau zwei ungerade Ecken, P und Q. Du beginnst bei P. Wo endest du, wenn du alle Linien genau einmal gezeichnet hast?',
            zh: '一个图形正好有两个奇数点 P 和 Q。你从 P 出发，把每条线画一次后，终点在哪里？',
            en: 'A figure has exactly two odd corners, P and Q. You begin at P. Where do you end when you have drawn all the lines exactly once?'
          },
          options: [{ de: 'wieder bei P', zh: '回到 P', en: 'at P again' }, { de: 'bei Q', zh: '在 Q', en: 'at Q' }, { de: 'irgendwo', zh: '任意处', en: 'anywhere' }],
          answer: 1,
          explain: { de: 'Ungerade Ecken können nur Anfang oder Ende sein.', zh: '奇数点只能是起点或终点。', en: 'Odd corners can only be the beginning or the end.' }
        },
        {
          q: {
            de: 'Addiere die Linienzahlen aller Ecken einer Figur. Was ist das Ergebnis immer?',
            zh: '把一个图形所有顶点的线数相加。结果总是什么？',
            en: 'Add up the numbers of lines at all corners of a figure. What is the result always?'
          },
          options: [{ de: 'ungerade', zh: '奇数', en: 'odd' }, { de: 'ein Vielfaches von 3', zh: '3 的倍数', en: 'a multiple of 3' }, { de: 'gerade', zh: '偶数', en: 'even' }],
          answer: 2,
          explain: { de: 'Jede Linie hat zwei Enden und wird doppelt gezählt.', zh: '每条线有两端，被数了两次。', en: 'Every line has two ends and is counted twice.' }
        }
      ]
    }
  ]
});
