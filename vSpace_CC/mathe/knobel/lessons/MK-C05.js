/* MK-C05 · Zweimal zählen, einmal staunen / 同一样东西数两遍 / Count twice, be surprised once */
Lab.lesson({
  id: 'MK-C05',
  requires: [{ src: 'sims/doppelt3d.js', module: true }],
  sim: () => Sims.doppelt3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'tabelle', c: 4, f: '110011001001001101100000' },
      text: {
        de: 'Sechs Kinder (Zeilen 1 bis 6) und vier AGs (Spalten A bis D). Ein goldener Stein heißt: Dieses Kind ist in dieser AG.\n\nRechts steht, wie viele AGs ein Kind hat, unten, wie viele Kinder eine AG hat. Tippe Felder an und vergleiche die **Summe rechts** mit der **Summe unten**.',
        zh: '六个孩子（1 到 6 行）和四个社团（A 到 D 列）。金色棋子表示这个孩子参加这个社团。\n\n右边写着每个孩子参加几个社团，下面写着每个社团有几个孩子。点击格子，比较**右边的总和**与**下面的总和**。',
        en: 'Six children (rows 1 to 6) and four clubs (columns A to D). A golden stone means: this child is in this club.\n\nOn the right you see how many clubs a child has, at the bottom how many children a club has. Tap cells and compare the **sum on the right** with the **sum at the bottom**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'tabelle', c: 4, reset: true, locked: ['c'] },
      text: {
        de: 'Jedes Kind soll in genau **zwei** AGs sein und jede AG genau **drei** Kinder haben. Baue so eine Verteilung.',
        zh: '每个孩子恰好参加**两个**社团，每个社团恰好有**三个**孩子。搭出这样的安排。',
        en: 'Every child is to be in exactly **two** clubs and every club is to have exactly **three** children. Build such a distribution.'
      },
      goal: s => s.seen.includes('tab:4'),
      done: {
        de: 'Nach Zeilen gezählt: 6 · 2 = **12** Steine. Nach Spalten gezählt: 4 · 3 = **12**. Es sind dieselben Steine, also **müssen** beide Zahlen gleich sein.',
        zh: '按行数：6 × 2 = **12** 枚。按列数：4 × 3 = **12** 枚。数的是同一些棋子，所以两个数**必须**相等。',
        en: 'Counted by rows: 6 · 2 = **12** stones. Counted by columns: 4 · 3 = **12**. They are the same stones, so both numbers **must** be equal.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tabelle', c: 5, hide: true, locked: ['c', 'leer', 'tap'] },
      text: {
        de: 'Nun gibt es **fünf** AGs. Wieder soll jedes der sechs Kinder in zwei AGs sein und jede AG drei Kinder haben. Geht das?',
        zh: '现在有**五个**社团。六个孩子每人仍参加两个，每个社团仍是三人。做得到吗？',
        en: 'Now there are **five** clubs. Again each of the six children is to be in two clubs and every club is to have three children. Is that possible?'
      },
      options: [
        { de: 'ja, man muss nur geschickt verteilen', zh: '可以，安排得巧就行', en: 'yes, you only have to distribute them cleverly' },
        { de: 'nein, auf keinen Fall', zh: '不行，绝对不行', en: 'no, by no means' },
        { de: 'nur, wenn ein Kind drei AGs nimmt', zh: '只有一个孩子参加三个时才行', en: 'only if one child takes three clubs' }
      ],
      answer: 1
    },
    {
      type: 'explain',
      sim: { teil: 'tabelle', c: 5 },
      text: {
        de: 'Nach Zeilen wären es 6 · 2 = 12 Steine, nach Spalten 5 · 3 = 15. Dieselben Steine können nicht zugleich 12 und 15 sein. **Fertig ist der Beweis**, ganz ohne Probieren.\n\nDas ist die Idee des **doppelten Zählens**: Zähle dieselben Dinge auf zwei Arten und setze die Ergebnisse gleich.',
        zh: '按行数应该是 6 × 2 = 12 枚，按列数是 5 × 3 = 15 枚。同一些棋子不可能既是 12 又是 15。**证明完成**，根本不用试。\n\n这就是**算两次**的思想：把同一些东西用两种方法数，再令两个结果相等。',
        en: 'By rows there would be 6 · 2 = 12 stones, by columns 5 · 3 = 15. The same stones cannot be 12 and 15 at the same time. **The proof is done**, without any trying.\n\nThis is the idea of **double counting**: count the same things in two ways and set the results equal.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'koerper', ko: 'w', auf: 0, reset: true },
      text: {
        de: 'Jetzt Kanten. Ziehe den **Würfel** ganz auseinander und danach den **Fußball** (Regler auf 10). Zähle die roten Ränder der Flächen.',
        zh: '现在数棱。先把**正方体**完全拉开，再把**足球**拉开（滑块到 10）。数一数各个面的红边。',
        en: 'Now edges. Pull the **cube** fully apart and then the **football** (slider to 10). Count the red sides of the faces.'
      },
      goal: s => s.seen.includes('ko:w:10') && s.seen.includes('ko:f:10'),
      done: {
        de: 'An jeder Kante stoßen **zwei** Flächen zusammen. Zählt man die Ränder aller Flächen, hat man jede Kante doppelt.\n\nFußball: 12 Fünfecke und 20 Sechsecke haben zusammen 12 · 5 + 20 · 6 = 180 Seiten, also **90** Nähte. Niemand muss sie einzeln abzählen.',
        zh: '每条棱处有**两个**面相接。数所有面的边，每条棱就数了两次。\n\n足球：12 个五边形和 20 个六边形共有 12 × 5 + 20 × 6 = 180 条边，所以有 **90** 条缝。不用一条一条地数。',
        en: 'At every edge **two** faces meet. If you count the sides of all faces, you have every edge twice.\n\nFootball: 12 pentagons and 20 hexagons together have 12 · 5 + 20 · 6 = 180 sides, so **90** seams. Nobody has to count them one by one.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'koerper', ko: 'f', auf: 0, hide: true, locked: ['ko', 'auf'] },
      text: {
        de: 'An jeder **Ecke** des Fußballs treffen sich genau drei Flächen. Die 32 Flächen haben zusammen 180 Ecken. Wie viele Ecken hat der Fußball?',
        zh: '足球的每个**顶点**处恰好有三个面相遇。32 个面共有 180 个角。足球有几个顶点？',
        en: 'At every **corner** of the football exactly three faces meet. The 32 faces together have 180 corners. How many corners does the football have?'
      },
      options: [{ de: '180', zh: '180', en: '180' }, { de: '90', zh: '90', en: '90' }, { de: '60', zh: '60', en: '60' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'vieleck', n: 5, reset: true },
      text: {
        de: 'Dasselbe mit **Diagonalen**. Finde ein Vieleck mit genau **20** Diagonalen.',
        zh: '对**对角线**也一样。找出恰好有 **20** 条对角线的多边形。',
        en: 'The same with **diagonals**. Find a polygon with exactly **20** diagonals.'
      },
      goal: s => s.seen.includes('d:8'),
      done: {
        de: 'Achteck: Von jeder der 8 Ecken gehen 5 Diagonalen aus. 8 · 5 = 40 zählt jede von **beiden Enden**, also sind es 20.\n\nAllgemein: **n · (n − 3) : 2**.',
        zh: '八边形：8 个顶点各引出 5 条对角线。8 × 5 = 40 从**两端**各数了一次，所以是 20 条。\n\n一般地：**n × (n − 3) ÷ 2**。',
        en: 'Octagon: from each of the 8 corners 5 diagonals start. 8 · 5 = 40 counts each one from **both ends**, so there are 20.\n\nIn general: **n · (n − 3) : 2**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'koerper', ko: 'd', auf: 5 },
      text: {
        de: '**Wann hilft doppeltes Zählen?** Immer, wenn zwei Sorten von Dingen zusammengehören: Kinder und AGs, Flächen und Kanten, Ecken und Diagonalen, Teams und Spiele.\n\nZähle die **Paare** (Kind in AG, Fläche mit Kante). Einmal von der einen Seite, einmal von der anderen.\n\nEin Nebenprodukt: Die Zahl aller Flächenränder ist immer **gerade**. Einen Körper aus lauter Dreiecken mit 11 Flächen kann es deshalb nicht geben.',
        zh: '**什么时候用算两次？** 只要有两类东西互相关联：孩子和社团、面和棱、顶点和对角线、队伍和比赛。\n\n数它们的**配对**（孩子在社团里、面带着棱），从这边数一次，从那边再数一次。\n\n附带的结论：所有面的边数总和总是**偶数**。所以不存在恰好由 11 个三角形围成的立体。',
        en: '**When does double counting help?** Whenever two kinds of things belong together: children and clubs, faces and edges, corners and diagonals, teams and matches.\n\nCount the **pairs** (child in club, face with edge). Once from one side, once from the other.\n\nA by-product: the number of all sides of faces is always **even**. That is why there can be no solid made of triangles only with 11 faces.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: '20 Jugendliche sind in je **drei** AGs. Jede AG hat **zwölf** Mitglieder aus dieser Gruppe. Wie viele AGs gibt es?',
            zh: '20 个学生每人参加**三个**社团，每个社团有这群人中的**十二**名成员。有几个社团？',
            en: '20 young people are in **three** clubs each. Every club has **twelve** members from this group. How many clubs are there?'
          },
          options: [{ de: '5', zh: '5', en: '5' }, { de: '60', zh: '60', en: '60' }, { de: '8', zh: '8', en: '8' }],
          answer: 0,
          explain: { de: '20 · 3 = 60 Mitgliedschaften, 60 : 12 = 5.', zh: '20 × 3 = 60 个名额，60 ÷ 12 = 5。', en: '20 · 3 = 60 memberships, 60 : 12 = 5.' }
        },
        {
          q: {
            de: 'Ein Körper ist aus 20 Dreiecken gebaut (Ikosaeder). Wie viele Kanten hat er?',
            zh: '一个立体由 20 个三角形围成（正二十面体）。它有几条棱？',
            en: 'A solid is built of 20 triangles (icosahedron). How many edges does it have?'
          },
          options: [{ de: '60', zh: '60', en: '60' }, { de: '20', zh: '20', en: '20' }, { de: '30', zh: '30', en: '30' }],
          answer: 2,
          explain: { de: '20 · 3 : 2 = 30.', zh: '20 × 3 ÷ 2 = 30。', en: '20 · 3 : 2 = 30.' }
        },
        {
          q: { de: 'Wie viele Diagonalen hat ein **Zwölfeck**?', zh: '**十二边形**有几条对角线？', en: 'How many diagonals does a **twelve-sided** polygon have?' },
          options: [{ de: '108', zh: '108', en: '108' }, { de: '54', zh: '54', en: '54' }, { de: '66', zh: '66', en: '66' }],
          answer: 1,
          explain: { de: '12 · 9 : 2 = 54.', zh: '12 × 9 ÷ 2 = 54。', en: '12 · 9 : 2 = 54.' }
        },
        {
          q: {
            de: 'Bei einem Fest tanzte jeder Junge mit genau **vier** Mädchen und jedes Mädchen mit genau **drei** Jungen. Es waren 12 Jungen. Wie viele Mädchen waren da?',
            zh: '舞会上，每个男孩恰好和**四个**女孩跳过舞，每个女孩恰好和**三个**男孩跳过舞。男孩有 12 个。女孩有几个？',
            en: 'At a party every boy danced with exactly **four** girls and every girl with exactly **three** boys. There were 12 boys. How many girls were there?'
          },
          options: [{ de: '9', zh: '9', en: '9' }, { de: '16', zh: '16', en: '16' }, { de: '48', zh: '48', en: '48' }],
          answer: 1,
          explain: {
            de: '12 · 4 = 48 Tanzpaare. Aus Sicht der Mädchen sind es 3 · m, also m = 16.',
            zh: '12 × 4 = 48 对舞伴。从女孩看是 3 × m，所以 m = 16。',
            en: '12 · 4 = 48 dancing pairs. Seen from the girls there are 3 · g, so g = 16.'
          }
        }
      ]
    }
  ]
});
