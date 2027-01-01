/* MK-B15 · Winkeljagd im Stern / 星形里的找角游戏 / Hunting angles in the star */
Lab.lesson({
  id: 'MK-B15',
  requires: [{ src: 'sims/stern3d.js', module: true }],
  sim: () => Sims.stern3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'dreieck', c: 0 },
      text: {
        de: 'Schneidet man die drei Ecken eines Dreiecks ab und legt sie aneinander, entsteht eine **gerade Linie**: 180°.\n\nDas weißt du vielleicht schon. Heute benutzen wir dieses eine Werkzeug, um Winkel in viel verwickelteren Figuren zu finden, **ohne zu messen**.',
        zh: '把三角形的三个角剪下来拼在一起，正好成一条**直线**：180°。\n\n这你也许已经知道。今天我们就用这一件工具，在复杂得多的图形里求角，而且**不用量**。',
        en: 'If you cut off the three corners of a triangle and lay them side by side, a **straight line** appears: 180°.\n\nYou may know this already. Today we use this one tool to find angles in much more complicated figures, **without measuring**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'dreieck', c: 0, reset: true },
      text: {
        de: 'Verschiebe die obere Ecke und probiere mindestens **vier** Dreiecke.',
        zh: '移动上面的顶点，至少试**四个**三角形。',
        en: 'Move the upper corner and try at least **four** triangles.'
      },
      goal: s => s.seen.filter(x => x.startsWith('c:')).length >= 4,
      done: {
        de: 'Wird ein Winkel größer, werden andere kleiner. Die Summe bleibt **180°**.',
        zh: '一个角变大，别的角就变小。和始终是 **180°**。',
        en: 'If one angle gets larger, others get smaller. The sum stays **180°**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'vieleck', n: 6, hide: true, locked: ['n'] },
      text: { de: 'Wie groß ist die Summe aller Innenwinkel in einem **Sechseck**?', zh: '**六边形**所有内角的和是多少？', en: 'What is the sum of all interior angles in a **hexagon**?' },
      options: [{ de: '360°', zh: '360°', en: '360°' }, { de: '1080°', zh: '1080°', en: '1080°' }, { de: '720°', zh: '720°', en: '720°' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'vieleck', n: 3, reset: true },
      text: {
        de: 'Stelle **5, 6** und **8** Ecken ein. Zähle jeweils die Dreiecke.',
        zh: '调出 **5、6** 和 **8** 个顶点，数一数各有几个三角形。',
        en: 'Set **5, 6** and **8** corners. Count the triangles each time.'
      },
      goal: s => ['n:5', 'n:6', 'n:8'].every(x => s.seen.includes(x)),
      done: {
        de: 'Von einer Ecke aus zerfällt ein n-Eck in **n − 2** Dreiecke. Zusammen bilden ihre Winkel genau die Winkel des Vielecks. Die Summe ist also (n − 2) · 180°.\n\nFremde Figuren in Dreiecke zu zerlegen ist fast immer ein guter Anfang.',
        zh: '从一个顶点出发，n 边形分成 **n − 2** 个三角形。它们的角合起来正好是多边形的角，所以和是 (n − 2) × 180°。\n\n遇到陌生图形，把它分成三角形几乎总是好的开始。',
        en: 'From one corner an n-gon falls into **n − 2** triangles. Together their angles are exactly the angles of the polygon. So the sum is (n − 2) · 180°.\n\nCutting strange figures into triangles is almost always a good beginning.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stern', v: 0, hide: true, locked: ['v', 'aussen'] },
      text: {
        de: 'Ein Stern mit fünf Spitzen, in einem Zug gezeichnet. Wie groß ist die Summe der **fünf Spitzenwinkel**?',
        zh: '一笔画成的五角星。**五个尖角**的和是多少？',
        en: 'A star with five tips, drawn in one stroke. What is the sum of the **five angles at the tips**?'
      },
      options: [
        { de: 'immer 180°', zh: '总是 180°', en: 'always 180°' },
        { de: 'immer 540°', zh: '总是 540°', en: 'always 540°' },
        { de: 'Das hängt von der Form ab.', zh: '取决于形状。', en: 'That depends on the shape.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'stern', v: 0, reset: true, locked: ['aussen'] },
      text: {
        de: 'Vergleiche **alle fünf** Sterne. Sie sind verschieden verzerrt.',
        zh: '比较**全部五个**星形，它们变形各不相同。',
        en: 'Compare **all five** stars. They are distorted in different ways.'
      },
      goal: s => [0, 1, 2, 3, 4].every(v => s.seen.includes('v:' + v)),
      done: {
        de: 'Die Spitzen passen immer zu einer geraden Linie zusammen. Aber fünf Beispiele sind noch kein Beweis. Warum ist das so?',
        zh: '五个尖角总能拼成一条直线。但五个例子还不是证明。为什么会这样？',
        en: 'The tips always fit together to make a straight line. But five examples are not yet a proof. Why is it so?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'stern', v: 1, aussen: false, reset: true, locked: ['v'] },
      text: {
        de: 'Schalte **„Beweis zeigen“** ein. Betrachte das gelbe Dreieck an der blauen Spitze.',
        zh: '打开**“显示证明”**。看蓝色尖角处的黄色三角形。',
        en: 'Switch on **“Show the proof”**. Look at the yellow triangle at the blue tip.'
      },
      goal: s => s.seen.includes('aussen'),
      done: {
        de: 'Das gelbe Dreieck hat drei Winkel: die **blaue** Spitze und zwei graue. Jeder graue Winkel ist **Außenwinkel** eines anderen großen Dreiecks. Ein Außenwinkel ist so groß wie die beiden gegenüberliegenden Innenwinkel zusammen.\n\nDer eine graue Winkel ist also orange + violett, der andere rot + grün. Zusammen: alle fünf Spitzen in einem einzigen Dreieck, also **180°**.',
        zh: '黄色三角形有三个角：**蓝色**尖角和两个灰色角。每个灰色角都是另一个大三角形的**外角**。外角等于不相邻的两个内角之和。\n\n所以一个灰角是橙 + 紫，另一个是红 + 绿。合起来：五个尖角都在同一个三角形里，正好 **180°**。',
        en: 'The yellow triangle has three angles: the **blue** tip and two grey ones. Each grey angle is an **exterior angle** of another large triangle. An exterior angle is as large as the two opposite interior angles together.\n\nSo one grey angle is orange + violet, the other red + green. Together: all five tips in one single triangle, so **180°**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'dreieck', c: 3 },
      text: {
        de: '**Dein Werkzeugkasten für die Winkeljagd:**\n\n1. Winkelsumme im Dreieck: 180°.\n2. Nebenwinkel ergeben 180°, Scheitelwinkel sind gleich.\n3. Außenwinkel = Summe der zwei fernen Innenwinkel.\n4. Gleich lange Seiten: gleiche Winkel an der Grundseite.\n\nSchreibe jeden gefundenen Winkel sofort in die Zeichnung und notiere den **Grund**.',
        zh: '**找角的工具箱：**\n\n1. 三角形内角和：180°。\n2. 邻补角之和为 180°，对顶角相等。\n3. 外角 = 不相邻的两个内角之和。\n4. 两边相等，底角就相等。\n\n求出一个角，就马上写进图里，并写下**理由**。',
        en: '**Your toolbox for hunting angles:**\n\n1. Sum of angles in a triangle: 180°.\n2. Adjacent angles make 180°, vertically opposite angles are equal.\n3. Exterior angle = sum of the two remote interior angles.\n4. Equal sides: equal angles at the base.\n\nWrite every angle you find into the drawing at once and note the **reason**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'In einem Dreieck sind zwei Winkel 35° und 65°. Wie groß ist der **Außenwinkel** an der dritten Ecke?',
            zh: '三角形有两个角是 35° 和 65°。第三个顶点处的**外角**是多少？',
            en: 'Two angles of a triangle are 35° and 65°. How large is the **exterior angle** at the third corner?'
          },
          options: [{ de: '80°', zh: '80°', en: '80°' }, { de: '100°', zh: '100°', en: '100°' }, { de: '145°', zh: '145°', en: '145°' }],
          answer: 1,
          explain: { de: '35° + 65° = 100°. Der Innenwinkel ist 80°.', zh: '35° + 65° = 100°。内角是 80°。', en: '35° + 65° = 100°. The interior angle is 80°.' }
        },
        {
          q: {
            de: 'Wie groß ist jeder Innenwinkel im **regelmäßigen** Achteck?',
            zh: '**正**八边形的每个内角是多少？',
            en: 'How large is every interior angle in a **regular** octagon?'
          },
          options: [{ de: '135°', zh: '135°', en: '135°' }, { de: '120°', zh: '120°', en: '120°' }, { de: '140°', zh: '140°', en: '140°' }],
          answer: 0,
          explain: { de: '6 · 180° = 1080°, geteilt durch 8.', zh: '6 × 180° = 1080°，除以 8。', en: '6 · 180° = 1080°, divided by 8.' }
        },
        {
          q: {
            de: 'Vier Spitzen eines fünfzackigen Sterns sind 30°, 40°, 45° und 25°. Wie groß ist die fünfte?',
            zh: '五角星的四个尖角是 30°、40°、45° 和 25°。第五个是多少？',
            en: 'Four tips of a five-pointed star are 30°, 40°, 45° and 25°. How large is the fifth?'
          },
          options: [{ de: '36°', zh: '36°', en: '36°' }, { de: '50°', zh: '50°', en: '50°' }, { de: '40°', zh: '40°', en: '40°' }],
          answer: 2,
          explain: { de: '180° − 140° = 40°.', zh: '180° − 140° = 40°。', en: '180° − 140° = 40°.' }
        },
        {
          q: {
            de: 'Ein gleichschenkliges Dreieck hat an der Spitze 40°. Wie groß ist ein Winkel an der Grundseite?',
            zh: '等腰三角形的顶角是 40°。底角是多少？',
            en: 'An isosceles triangle has 40° at the apex. How large is an angle at the base?'
          },
          options: [{ de: '40°', zh: '40°', en: '40°' }, { de: '70°', zh: '70°', en: '70°' }, { de: '140°', zh: '140°', en: '140°' }],
          answer: 1,
          explain: { de: '(180° − 40°) : 2 = 70°.', zh: '(180° − 40°) ÷ 2 = 70°。', en: '(180° − 40°) : 2 = 70°.' }
        }
      ]
    }
  ]
});
