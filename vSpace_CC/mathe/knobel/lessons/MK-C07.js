/* MK-C07 · Muster im pascalschen Dreieck / 帕斯卡三角形里的图案 / Patterns in Pascal’s triangle */
Lab.lesson({
  id: 'MK-C07',
  requires: [{ src: 'sims/pascal3d.js', module: true }],
  sim: () => Sims.pascal3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'zahlen', z: 6, sum: false },
      text: {
        de: 'Am Rand stehen lauter Einsen. Jeder andere Stein trägt die **Summe der zwei Steine über ihm**. Das ist das pascalsche Dreieck.\n\nTippe Steine an: Rot ist der gewählte, gelb sind die beiden darüber. Die Spitze ist **Zeile 0**, darunter kommt Zeile 1 und so weiter.',
        zh: '边上全是 1。其他每块石块上写着**上面两块之和**。这就是帕斯卡三角形，在中国也叫杨辉三角。\n\n点击石块：红色是选中的，黄色是上面的两块。最顶上是**第 0 行**，下面是第 1 行，依此类推。',
        en: 'At the edge there are only ones. Every other stone carries the **sum of the two stones above it**. This is Pascal’s triangle.\n\nTap stones: red is the chosen one, yellow are the two above. The top is **row 0**, below it comes row 1 and so on.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zahlen', z: 6, sum: true, hide: true, locked: ['tap', 'sum'] },
      text: {
        de: 'Addiere alle Zahlen einer Zeile. Zeile 1: 2. Zeile 2: 4. Zeile 3: 8. Wie groß ist die Summe in Zeile **6**?',
        zh: '把一行的所有数相加。第 1 行：2。第 2 行：4。第 3 行：8。第 **6** 行的和是多少？',
        en: 'Add all numbers of a row. Row 1: 2. Row 2: 4. Row 3: 8. What is the sum in row **6**?'
      },
      options: [{ de: '32', zh: '32', en: '32' }, { de: '36', zh: '36', en: '36' }, { de: '64', zh: '64', en: '64' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'zahlen', z: 6, sum: false, reset: true },
      text: {
        de: 'Lass dir die Summen zeigen und tippe außerdem **drei** Steine im Inneren an. Warum verdoppelt sich die Summe?',
        zh: '显示各行的和，并且再点**三块**内部的石块。为什么和会翻倍？',
        en: 'Have the sums shown and also tap **three** stones inside. Why does the sum double?'
      },
      goal: s => s.seen.includes('sum:6') && s.seen.filter(x => { const [k, r, c] = x.split(':'); return k === 'c' && +c > 0 && +c < +r; }).length >= 3,
      done: {
        de: 'Jeder Stein gibt seine Zahl an **zwei** Steine der nächsten Zeile weiter, nach links unten und nach rechts unten. Darum zählt jede Zahl doppelt, und die Summe verdoppelt sich.\n\nZeile n hat also die Summe **2ⁿ**.',
        zh: '每块石块把自己的数传给下一行的**两块**石块：左下和右下。所以每个数都算了两次，和就翻倍。\n\n因此第 n 行的和是 **2ⁿ**。',
        en: 'Every stone passes its number on to **two** stones of the next row, down left and down right. So every number counts twice, and the sum doubles.\n\nSo row n has the sum **2ⁿ**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'reste', m: 2, z: 3 },
      text: {
        de: 'Jetzt färben wir: Blaue Steine sind **ungerade**, helle sind **gerade**. Die Zahlen selbst brauchen wir nicht mehr.\n\nEs genügt die Regel für gerade und ungerade: Gleiche Sorten ergeben gerade, verschiedene ergeben ungerade. Schiebe den Regler langsam nach rechts.',
        zh: '现在涂色：蓝色是**奇数**，浅色是**偶数**。数字本身已经不需要了。\n\n只要奇偶规则就够：同类相加得偶数，不同类相加得奇数。慢慢把滑块向右拖。',
        en: 'Now we colour: blue stones are **odd**, light ones are **even**. We no longer need the numbers themselves.\n\nThe rule for even and odd is enough: equal kinds give even, different ones give odd. Move the slider slowly to the right.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'reste', m: 2, z: 7, hide: true, locked: ['z', 'm'] },
      text: {
        de: 'In den Zeilen 0 bis 3 sind **9** Steine ungerade. Wie viele sind es in den Zeilen 0 bis **7**?',
        zh: '第 0 到 3 行有 **9** 块奇数。第 0 到 **7** 行有几块？',
        en: 'In rows 0 to 3 there are **9** odd stones. How many are there in rows 0 to **7**?'
      },
      options: [{ de: '27', zh: '27', en: '27' }, { de: '18', zh: '18', en: '18' }, { de: '36', zh: '36', en: '36' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'reste', m: 2, z: 3, reset: true },
      text: {
        de: 'Vergleiche die Muster bis Zeile **7** und bis Zeile **15**. Schau dir danach auch das Teilen durch **3** bei Zeile 8 an.',
        zh: '比较到第 **7** 行和到第 **15** 行的图案。然后再看看除以 **3**、到第 8 行的图案。',
        en: 'Compare the patterns up to row **7** and up to row **15**. After that also look at dividing by **3** with row 8.'
      },
      goal: s => s.seen.includes('m:2:7') && s.seen.includes('m:2:15') && s.seen.includes('m:3:8'),
      done: {
        de: 'Das Muster besteht aus **drei Kopien** seiner selbst mit einem hellen Loch in der Mitte. Darum wird die Zahl der ungeraden Steine immer verdreifacht: 1, 3, 9, 27, 81.\n\nGrund: Zeile 7 ist ganz ungerade, Zeile 8 dann bis auf die Ränder ganz gerade. An beiden Rändern beginnt das Dreieck neu. Dieses Muster heißt **Sierpinski-Dreieck**.',
        zh: '图案由它自己的**三份复制品**组成，中间有一个浅色的洞。所以奇数石块的个数每次变成三倍：1、3、9、27、81。\n\n原因：第 7 行全是奇数，于是第 8 行除两端外全是偶数，三角形在两端重新开始。这个图案叫做**谢尔宾斯基三角形**。',
        en: 'The pattern consists of **three copies** of itself with a light hole in the middle. So the number of odd stones is tripled every time: 1, 3, 9, 27, 81.\n\nReason: row 7 is all odd, so row 8 is all even except for the edges. At both edges the triangle starts anew. This pattern is called the **Sierpinski triangle**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'stock', d: 1, L: 3, reset: true },
      text: {
        de: 'Addiere eine **schräge Reihe** vom Rand aus (gelb). Die Summe steht immer auf dem roten Stein, um die Ecke. Finde so **1 + 3 + 6 + 10**.',
        zh: '从边上开始，把一条**斜列**相加（黄色）。和总是写在拐角处的红色石块上。用这种方法求 **1 + 3 + 6 + 10**。',
        en: 'Add up a **diagonal** starting at the edge (yellow). The sum is always on the red stone, round the corner. In this way find **1 + 3 + 6 + 10**.'
      },
      goal: s => s.seen.includes('h:2:4'),
      done: {
        de: '1 + 3 + 6 + 10 = **20**.\n\nWarum? Der rote Stein ist die Summe der beiden über ihm. Der eine ist die letzte gelbe Zahl. Der andere ist die rote Zahl für eine Reihe, die um eins **kürzer** ist. So baut sich die Summe Schritt für Schritt auf.',
        zh: '1 + 3 + 6 + 10 = **20**。\n\n为什么？红色石块是上面两块之和。一块是最后一个黄色的数，另一块是**少一项**时的红色数。和就这样一步步累积起来。',
        en: '1 + 3 + 6 + 10 = **20**.\n\nWhy? The red stone is the sum of the two above it. One is the last yellow number. The other is the red number for a diagonal that is **shorter** by one. In this way the sum builds up step by step.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'stock', d: 2, L: 5 },
      text: {
        de: '**Was du mitnehmen kannst:**\n\n1. Oft genügt der **Rest** einer Zahl. Gerade oder ungerade lässt sich ausrechnen, ohne die Zahl zu kennen.\n2. Ein Muster wird erst durch eine **Begründung** sicher. Hier trägt die einfache Regel „Summe der zwei darüber“ alle drei Beweise.\n3. Die Zahl an Platz k in Zeile n sagt, auf wie viele Arten man k aus n Dingen auswählen kann. Beide Zählungen beginnen bei 0.',
        zh: '**可以带走的东西：**\n\n1. 往往只需要数的**余数**。是奇是偶，不知道这个数也能算出来。\n2. 规律要有**理由**才可靠。这里三个证明都只靠“上面两数之和”这条简单的规则。\n3. 第 n 行第 k 个数，就是从 n 样东西中选 k 样的方法数。行和位置都从 0 开始数。',
        en: '**What you can take with you:**\n\n1. Often the **remainder** of a number is enough. Even or odd can be worked out without knowing the number.\n2. A pattern becomes certain only through a **reason**. Here the simple rule “sum of the two above” carries all three proofs.\n3. The number at place k in row n says in how many ways k out of n things can be chosen. Both counts start at 0.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Zeile 5 lautet 1, 5, 10, 10, 5, 1. Wie lautet die **dritte** Zahl in Zeile 6?',
            zh: '第 5 行是 1、5、10、10、5、1。第 6 行的**第三个**数是多少？',
            en: 'Row 5 is 1, 5, 10, 10, 5, 1. What is the **third** number in row 6?'
          },
          options: [{ de: '20', zh: '20', en: '20' }, { de: '15', zh: '15', en: '15' }, { de: '11', zh: '11', en: '11' }],
          answer: 1,
          explain: { de: 'Die Zeile beginnt 1, 6, und dann kommt 5 + 10 = 15.', zh: '这一行开头是 1、6，接着是 5 + 10 = 15。', en: 'The row begins 1, 6, and then comes 5 + 10 = 15.' }
        },
        {
          q: { de: 'Wie groß ist die Summe aller Zahlen in Zeile **10**?', zh: '第 **10** 行所有数的和是多少？', en: 'What is the sum of all numbers in row **10**?' },
          options: [{ de: '100', zh: '100', en: '100' }, { de: '512', zh: '512', en: '512' }, { de: '1024', zh: '1024', en: '1024' }],
          answer: 2,
          explain: { de: '2 · 2 · 2 · … mit zehn Faktoren ergibt 1024.', zh: '十个 2 相乘等于 1024。', en: '2 · 2 · 2 · … with ten factors gives 1024.' }
        },
        {
          q: { de: 'Zeile 7 ist ganz ungerade. Was gilt für Zeile **8**?', zh: '第 7 行全是奇数。第 **8** 行怎样？', en: 'Row 7 is all odd. What is true for row **8**?' },
          options: [
            { de: 'Nur die beiden Einsen am Rand sind ungerade.', zh: '只有两端的 1 是奇数。', en: 'Only the two ones at the edge are odd.' },
            { de: 'Sie ist auch ganz ungerade.', zh: '也全是奇数。', en: 'It is all odd too.' },
            { de: 'Genau die Hälfte ist ungerade.', zh: '正好一半是奇数。', en: 'Exactly half of it is odd.' }
          ],
          answer: 0,
          explain: {
            de: 'Jede innere Zahl ist Summe zweier ungerader Zahlen, also gerade.',
            zh: '内部每个数都是两个奇数之和，所以是偶数。',
            en: 'Every inner number is the sum of two odd numbers, so it is even.'
          }
        },
        {
          q: {
            de: '1 + 2 + 3 + 4 + 5 steht als Summe einer schrägen Reihe im Dreieck. Auf welchem Stein?',
            zh: '1 + 2 + 3 + 4 + 5 是一条斜列的和。它写在哪块石块上？',
            en: '1 + 2 + 3 + 4 + 5 is the sum of a diagonal in the triangle. On which stone is it?'
          },
          options: [
            { de: 'auf der 10 in Zeile 5', zh: '第 5 行的 10', en: 'on the 10 in row 5' },
            { de: 'auf der 15 in Zeile 6', zh: '第 6 行的 15', en: 'on the 15 in row 6' },
            { de: 'auf der 20 in Zeile 6', zh: '第 6 行的 20', en: 'on the 20 in row 6' }
          ],
          answer: 1,
          explain: {
            de: 'Die Reihe endet mit der 5 in Zeile 5, die Summe 15 steht eine Zeile tiefer.',
            zh: '斜列在第 5 行的 5 结束，和 15 在下一行。',
            en: 'The diagonal ends with the 5 in row 5, the sum 15 is one row lower.'
          }
        }
      ]
    }
  ]
});
