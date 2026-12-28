/* IN-C06 · Das Spiel des Lebens: zwei Regeln, eine Welt / 生命游戏：两条规则，一个世界 / The Game of Life: two rules, one world */
Lab.lesson({
  id: 'IN-C06',
  requires: [{ src: 'sims/leben3d.js', module: true }],
  sim: () => Sims.leben3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { muster: 'gleiter', g: 0, turm: false, hide: true, locked: ['muster', 'g', 'turm'] },
      text: {
        de: 'Ein Feld aus Kästchen. Jedes ist **lebendig** (grün) oder **tot**. Jedes hat 8 Nachbarn, auch schräg. In jeder Runde gelten für alle zugleich nur zwei Regeln:\n\n1. Eine lebende Zelle **bleibt** am Leben, wenn sie **2 oder 3** lebende Nachbarn hat. Sonst stirbt sie.\n\n2. Eine tote Zelle wird **geboren**, wenn sie **genau 3** lebende Nachbarn hat.',
        zh: '一片方格。每一格不是**活的**（绿色）就是**死的**。每格有 8 个邻居，斜的也算。每一代，所有格子同时遵守仅有的两条规则：\n\n1. 活细胞如果有 **2 个或 3 个**活邻居，就**继续活着**，否则死去。\n\n2. 死细胞如果**恰好有 3 个**活邻居，就会**诞生**。',
        en: 'A field of squares. Each is **alive** (green) or **dead**. Each has 8 neighbours, diagonal ones included. In every round only two rules apply to all of them at the same time:\n\n1. A living cell **stays** alive if it has **2 or 3** living neighbours. Otherwise it dies.\n\n2. A dead cell is **born** if it has **exactly 3** living neighbours.'
      }
    },
    {
      type: 'task',
      sim: { muster: 'paar', g: 0, turm: false, reset: true, locked: ['turm'] },
      text: {
        de: 'Spiele eine Runde mit dem **Paar** und eine mit dem **Winkel**.',
        zh: '用**一对**玩一代，再用**直角**玩一代。',
        en: 'Play one round with the **pair** and one with the **corner**.'
      },
      goal: s => s.seen.includes('paar:1') && s.seen.includes('winkel:1'),
      done: {
        de: 'Beim Paar hat jede Zelle nur 1 Nachbarn. Beide sterben an Einsamkeit. Beim Winkel hat jede 2 Nachbarn und überlebt. In der Lücke wird eine vierte geboren, denn dort sind es genau 3. Der **Block** ändert sich danach nie mehr.',
        zh: '一对里，每个细胞只有 1 个邻居，都因孤单而死。直角里，每个有 2 个邻居，都活下来。空角上恰好有 3 个邻居，于是诞生第四个。之后这个**方块**再也不变。',
        en: 'In the pair each cell has only 1 neighbour. Both die of loneliness. In the corner each has 2 neighbours and survives. In the gap a fourth is born, because there it is exactly 3. After that the **block** never changes again.'
      }
    },
    {
      type: 'predict',
      sim: { muster: 'blinker', g: 0, turm: false, hide: true, locked: ['muster', 'g', 'turm'] },
      text: {
        de: 'Drei Zellen liegen nebeneinander in einer **Reihe**. Zähle für jede die Nachbarn, auch für die toten darüber und darunter. Wie sieht es nach einer Runde aus?',
        zh: '三个细胞横着排成**一行**。数一数每个格子的邻居，上面和下面的死格子也要数。一代以后是什么样子？',
        en: 'Three cells lie side by side in a **row**. Count the neighbours of each, also for the dead ones above and below. What does it look like after one round?'
      },
      options: [
        { de: 'Drei Zellen stehen senkrecht untereinander.', zh: '三个细胞竖着排成一列。', en: 'Three cells stand vertically one below the other.' },
        { de: 'Nichts ändert sich.', zh: '什么都没变。', en: 'Nothing changes.' },
        { de: 'Nur die mittlere bleibt übrig.', zh: '只剩中间一个。', en: 'Only the middle one is left.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { muster: 'blinker', g: 0, turm: false, reset: true, locked: ['muster', 'turm'] },
      text: { de: 'Lass den **Blinker** zwei Runden laufen.', zh: '让**闪烁器**走两代。', en: 'Let the **blinker** run for two rounds.' },
      goal: s => s.seen.includes('blinker:1') && s.seen.includes('blinker:2'),
      done: {
        de: 'Die äußeren Zellen haben nur 1 Nachbarn und sterben. Die mittlere hat 2 und bleibt. Darüber und darunter sind es genau 3, dort entsteht neues Leben. Nach zwei Runden ist alles wieder wie am Anfang.',
        zh: '两头的细胞只有 1 个邻居，死去。中间的有 2 个，活着。它的上方和下方恰好有 3 个，于是诞生新细胞。两代以后又回到开头的样子。',
        en: 'The outer cells have only 1 neighbour and die. The middle one has 2 and stays. Above and below it there are exactly 3, new life arises there. After two rounds everything is as it was at the beginning.'
      }
    },
    {
      type: 'predict',
      sim: { muster: 'gleiter', g: 0, turm: false, hide: true, locked: ['muster', 'g', 'turm'] },
      text: {
        de: 'Dieses Muster aus 5 Zellen heißt **Gleiter**. Nach 4 Runden hat es wieder genau dieselbe Form. Der Name verrät, was außerdem passiert ist:',
        zh: '这个由 5 个细胞组成的图案叫**滑翔机**。4 代以后它又变回完全相同的形状。名字透露了还发生了什么：',
        en: 'This pattern of 5 cells is called a **glider**. After 4 rounds it has exactly the same shape again. The name gives away what else has happened:'
      },
      options: [
        { de: 'Es ist größer geworden.', zh: '它变大了。', en: 'It has become larger.' },
        { de: 'Es gibt jetzt zwei davon.', zh: '现在有两个了。', en: 'There are now two of them.' },
        { de: 'Es ist ein Feld schräg weitergerückt.', zh: '它斜着移动了一格。', en: 'It has moved on one square diagonally.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { muster: 'gleiter', g: 0, turm: false, reset: true, locked: ['muster'] },
      text: {
        de: 'Lass den Gleiter **4 Runden** laufen. Staple dann die Runden und geh mindestens bis **8**: Die Zeit wächst nach oben.',
        zh: '让滑翔机走 **4 代**。然后把各代叠起来，至少走到第 **8** 代：时间向上生长。',
        en: 'Let the glider run for **4 rounds**. Then stack the rounds and go to at least **8**: time grows upwards.'
      },
      goal: s => s.seen.includes('gleiter:4') && s.seen.includes('turm:gleiter'),
      done: {
        de: 'Alle 4 Runden ein Feld schräg weiter, für immer. Dabei bewegt sich **keine einzige Zelle**. Sie werden nur geboren und sterben. Was wandert, ist das Muster, wie bei einer Welle im Stadion.',
        zh: '每 4 代斜着前进一格，永远如此。可是**没有一个细胞在移动**，它们只是诞生和死亡。移动的是图案，就像体育场里的人浪。',
        en: 'One square further diagonally every 4 rounds, for ever. And yet **not a single cell** moves. They are only born and die. What travels is the pattern, like a wave in a stadium.'
      }
    },
    {
      type: 'explain',
      sim: { muster: 'gleiter', g: 12, turm: true, locked: ['muster', 'g'] },
      text: {
        de: 'Der Mathematiker John Conway erfand das **Spiel des Lebens** 1970. Niemand spielt mit, man legt nur den Anfang fest.\n\nAus zwei einfachen Regeln entstehen Muster, die niemand vorhergesehen hat: Kanonen, die Gleiter abschießen, ja sogar ein kompletter Computer aus Gleitern. Dass aus Einfachem Kompliziertes wird, nennt man **Emergenz**. Auch Vogelschwärme und Schneeflocken entstehen so.',
        zh: '数学家约翰·康威 1970 年发明了**生命游戏**。没有人在玩，只需定好开头。\n\n两条简单的规则产生了谁都没有料到的图案：能发射滑翔机的“大炮”，甚至用滑翔机搭成的完整计算机。简单产生复杂，这叫做**涌现**。鸟群和雪花也是这样形成的。',
        en: 'The mathematician John Conway invented the **Game of Life** in 1970. Nobody plays along, you only set the beginning.\n\nFrom two simple rules arise patterns that nobody had foreseen: guns that fire gliders, even a complete computer made of gliders. When something complicated comes from something simple, this is called **emergence**. Flocks of birds and snowflakes come about in this way too.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine lebende Zelle hat 4 lebende Nachbarn. Was geschieht?', zh: '一个活细胞有 4 个活邻居。会怎样？', en: 'A living cell has 4 living neighbours. What happens?' },
          options: [
            { de: 'Sie lebt weiter.', zh: '继续活着。', en: 'It lives on.' },
            { de: 'Sie stirbt.', zh: '死去。', en: 'It dies.' },
            { de: 'Sie teilt sich.', zh: '分裂。', en: 'It divides.' }
          ],
          answer: 1,
          explain: { de: 'Zu eng: Nur mit 2 oder 3 überlebt sie.', zh: '太挤了：只有 2 个或 3 个邻居才能活。', en: 'Too crowded: it survives only with 2 or 3.' }
        },
        {
          q: { de: 'Eine tote Zelle hat 2 lebende Nachbarn. Was geschieht?', zh: '一个死细胞有 2 个活邻居。会怎样？', en: 'A dead cell has 2 living neighbours. What happens?' },
          options: [
            { de: 'Sie wird geboren.', zh: '诞生。', en: 'It is born.' },
            { de: 'Es ist Zufall.', zh: '看运气。', en: 'It is chance.' },
            { de: 'Sie bleibt tot.', zh: '仍然是死的。', en: 'It stays dead.' }
          ],
          answer: 2,
          explain: { de: 'Dafür müssten es genau 3 sein.', zh: '必须恰好 3 个才行。', en: 'For that there would have to be exactly 3.' }
        },
        {
          q: {
            de: 'Ein Gleiter rückt alle 4 Runden ein Feld schräg weiter. Wie viele Runden braucht er für 10 Felder?',
            zh: '滑翔机每 4 代斜着前进一格。前进 10 格要多少代？',
            en: 'A glider moves on one square diagonally every 4 rounds. How many rounds does it need for 10 squares?'
          },
          options: [{ de: '40', zh: '40', en: '40' }, { de: '10', zh: '10', en: '10' }, { de: '14', zh: '14', en: '14' }],
          answer: 0,
          explain: { de: '10 · 4 = 40', zh: '10 · 4 = 40', en: '10 · 4 = 40' }
        }
      ]
    }
  ]
});
