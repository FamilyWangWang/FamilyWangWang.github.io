/* MK-B18 · Spiegeln und der kürzeste Weg / 镜像与最短路线 / Reflection and the shortest way */
Lab.lesson({
  id: 'MK-B18',
  requires: [{ src: 'sims/umklapp3d.js', module: true }],
  sim: () => Sims.umklapp3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'fluss', x: 8, spiegel: false, locked: ['spiegel'] },
      text: {
        de: 'Von Haus **A** soll jemand zum Fluss gehen, Wasser holen und es zu Haus **B** bringen. Der Fluss ist eine gerade Linie. An welcher Stelle **P** sollte man Wasser holen, damit der Weg möglichst kurz ist?',
        zh: '有人要从房子 **A** 走到河边打水，再送到房子 **B**。河是一条直线。在哪一点 **P** 取水，路程最短？',
        en: 'Somebody is to walk from house **A** to the river, fetch water and take it to house **B**. The river is a straight line. At which place **P** should the water be fetched so that the way is as short as possible?'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fluss', x: 8, spiegel: false, hide: true, locked: ['x', 'spiegel'] },
      text: {
        de: 'A ist 4 vom Fluss entfernt, B ist 8 entfernt. Die Fußpunkte liegen 9 auseinander. Wo liegt das beste P?',
        zh: 'A 离河 4，B 离河 8，两个垂足相距 9。最好的 P 在哪里？',
        en: 'A is 4 away from the river, B is 8 away. The feet of the perpendiculars are 9 apart. Where is the best P?'
      },
      options: [
        { de: 'näher bei A, aber nicht direkt vor A', zh: '离 A 近些，但不是正对 A', en: 'nearer to A, but not directly in front of A' },
        { de: 'genau in der Mitte', zh: '正中间', en: 'exactly in the middle' },
        { de: 'näher bei B', zh: '离 B 近些', en: 'nearer to B' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'fluss', x: 8, spiegel: false, reset: true, locked: ['spiegel'] },
      text: { de: 'Verschiebe P und finde den **kürzesten** Gesamtweg.', zh: '移动 P，找到**最短**的总路程。', en: 'Move P and find the **shortest** total way.' },
      goal: s => s.seen.includes('min'),
      done: {
        de: 'Bei P = 3 ist der Weg 5 + 10 = **15** lang. Die Mitte 4,5 liefert schon 15,2.\n\nWir haben probiert. Aber woher wissen wir, dass es **zwischen** unseren Werten nichts Besseres gibt?',
        zh: 'P = 3 时路程是 5 + 10 = **15**。在中点 4.5 已经是 15.2。\n\n我们是试出来的。可怎么知道在我们试过的值**之间**没有更好的？',
        en: 'At P = 3 the way is 5 + 10 = **15** long. The middle 4.5 already gives 15.2.\n\nWe have been trying. But how do we know that there is nothing better **between** our values?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'fluss', x: 6, spiegel: false, reset: true },
      text: {
        de: 'Schalte das **Spiegelbild** von B ein und stelle P wieder auf die beste Stelle.',
        zh: '打开 B 的**镜像**，再把 P 放到最好的位置。',
        en: 'Switch on the **mirror image** of B and put P in the best place again.'
      },
      goal: s => s.seen.includes('sp') && s.seen.includes('min'),
      done: {
        de: 'B′ liegt auf der anderen Seite, gleich weit vom Fluss. Darum ist P–B′ immer so lang wie P–B. Der ganze Weg ist also so lang wie A–P–B′.\n\nDer kürzeste Weg von A nach B′ ist die **gerade Strecke**. Sie schneidet den Fluss im besten Punkt. Das ist ein Beweis für **alle** Punkte P auf einmal.',
        zh: 'B′ 在河的另一边，离河一样远，所以 P–B′ 总与 P–B 一样长。整段路就等于 A–P–B′。\n\n从 A 到 B′ 最短的是**直线段**，它与河的交点就是最好的点。这一下子就对**所有**的点 P 都证明了。',
        en: 'B′ lies on the other side, equally far from the river. So P–B′ is always as long as P–B. The whole way is therefore as long as A–P–B′.\n\nThe shortest way from A to B′ is the **straight segment**. It meets the river in the best point. That is a proof for **all** points P at once.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'fluss', x: 3, spiegel: true, locked: ['x', 'spiegel'] },
      text: {
        de: 'Was gilt am besten Punkt P für die beiden Winkel, die der Weg mit dem Fluss bildet?',
        zh: '在最好的点 P，路线与河岸所成的两个角有什么关系？',
        en: 'What is true at the best point P for the two angles that the way makes with the river?'
      },
      options: [
        { de: 'Zusammen sind sie immer 90°.', zh: '它们的和总是 90°。', en: 'Together they are always 90°.' },
        { de: 'Der auf der Seite von A ist größer.', zh: 'A 那边的更大。', en: 'The one on the side of A is larger.' },
        { de: 'Sie sind gleich groß.', zh: '它们相等。', en: 'They are equal.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'billard', z: 1, b: 4, spiegel: false, reset: true, locked: ['z'] },
      text: {
        de: 'Genauso läuft eine Billardkugel (ohne Drall, ideal gedacht): **Einfallswinkel = Ausfallswinkel**. Triff die rote Kugel B über **eine** Bande. Das Spiegelbild hilft beim Zielen.',
        zh: '台球也是这样走的（理想情况，不旋转）：**入射角 = 反射角**。让白球碰**一次**边打中红球 B。镜像可以帮你瞄准。',
        en: 'A billiard ball moves in the same way (without spin, ideally): **angle of incidence = angle of reflection**. Hit the red ball B via **one** cushion. The mirror image helps with aiming.'
      },
      goal: s => s.seen.includes('treffer:1'),
      done: {
        de: 'Ziele einfach geradeaus auf das **Spiegelbild** B′. Die Bande macht daraus von selbst den geknickten Weg.',
        zh: '只要直直地瞄准**镜像** B′，台边自然会把它变成折线。',
        en: 'Simply aim straight at the **mirror image** B′. The cushion turns this into the bent path by itself.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'billard', z: 2, b: 6, spiegel: false, reset: true, locked: ['z'] },
      text: {
        de: 'Schwerer: Triff B über **zwei** Banden, erst oben, dann rechts.',
        zh: '更难：碰**两次**边打中 B，先上边，再右边。',
        en: 'Harder: hit B via **two** cushions, first the upper one, then the right one.'
      },
      goal: s => s.seen.includes('treffer:2'),
      done: {
        de: 'Hier wird B **zweimal** gespiegelt: an der rechten und an der oberen Bande. Der Weg zu B″ durch die gespiegelten Tische ist wieder eine einzige Gerade.',
        zh: '这里 B 要镜像**两次**：对右边一次，对上边一次。穿过镜像球台到 B″ 的路线又是一条直线。',
        en: 'Here B is reflected **twice**: in the right and in the upper cushion. The way to B″ through the mirrored tables is again one single straight line.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'fluss', x: 3, spiegel: true },
      text: {
        de: '**Die Idee zum Mitnehmen:** Mache aus einem geknickten Weg durch Spiegeln oder Aufklappen einen geraden.\n\nDas klappt auch bei einer Ameise auf einem Karton: Falte die Seitenflächen in eine Ebene und ziehe eine gerade Linie.\n\nFür den Beweis brauchst du zwei Sätze: „Die Spiegelung erhält Längen“ und „Die gerade Strecke ist die kürzeste Verbindung“.',
        zh: '**要带走的思想：** 用镜像或展开，把折线变成直线。\n\n蚂蚁在纸箱上爬也一样：把各个面展开成平面，再画一条直线。\n\n证明时需要两句话：“反射保持长度”和“两点之间线段最短”。',
        en: '**The idea to take along:** turn a bent way into a straight one by reflecting or unfolding.\n\nThis also works for an ant on a box: unfold the faces into a plane and draw a straight line.\n\nFor the proof you need two sentences: “Reflection preserves lengths” and “The straight segment is the shortest connection”.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'A und B sind beide 6 vom Fluss entfernt, die Fußpunkte liegen 10 auseinander. Wo ist das beste P?',
            zh: 'A 和 B 都离河 6，两垂足相距 10。最好的 P 在哪里？',
            en: 'A and B are both 6 away from the river, the feet of the perpendiculars are 10 apart. Where is the best P?'
          },
          options: [
            { de: 'direkt vor A', zh: '正对 A', en: 'directly in front of A' },
            { de: 'genau in der Mitte', zh: '正中间', en: 'exactly in the middle' },
            { de: 'Jeder Punkt ist gleich gut.', zh: '每一点都一样好。', en: 'Every point is equally good.' }
          ],
          answer: 1,
          explain: { de: 'Aus Symmetrie: Beide Winkel sind nur in der Mitte gleich.', zh: '由对称性：只有在中点两个角才相等。', en: 'By symmetry: the two angles are equal only in the middle.' }
        },
        {
          q: {
            de: 'A ist 3 vom Fluss entfernt, B 9, die Fußpunkte liegen 16 auseinander. Wie lang ist der kürzeste Weg?',
            zh: 'A 离河 3，B 离河 9，两垂足相距 16。最短路程是多少？',
            en: 'A is 3 away from the river, B is 9 away, the feet of the perpendiculars are 16 apart. How long is the shortest way?'
          },
          options: [{ de: '28', zh: '28', en: '28' }, { de: '25', zh: '25', en: '25' }, { de: '20', zh: '20', en: '20' }],
          answer: 2,
          explain: {
            de: 'Die Strecke A–B′ ist die Diagonale eines Rechtecks 16 × 12: √(256 + 144) = 20.',
            zh: '线段 A–B′ 是 16 × 12 长方形的对角线：√(256 + 144) = 20。',
            en: 'The segment A–B′ is the diagonal of a rectangle 16 × 12: √(256 + 144) = 20.'
          }
        },
        {
          q: { de: 'Warum ist A–P–B genauso lang wie A–P–B′?', zh: '为什么 A–P–B 与 A–P–B′ 一样长？', en: 'Why is A–P–B as long as A–P–B′?' },
          options: [
            { de: 'weil P auf der Spiegelachse liegt', zh: '因为 P 在对称轴上', en: 'because P lies on the mirror axis' },
            { de: 'weil A und B gleich weit weg sind', zh: '因为 A 和 B 一样远', en: 'because A and B are equally far away' },
            { de: 'weil der Winkel bei P 90° ist', zh: '因为 P 处的角是 90°', en: 'because the angle at P is 90°' }
          ],
          answer: 0,
          explain: {
            de: 'Jeder Punkt der Achse ist von B und B′ gleich weit entfernt.',
            zh: '对称轴上的每一点到 B 和 B′ 的距离相等。',
            en: 'Every point of the axis is equally far from B and B′.'
          }
        },
        {
          q: {
            de: 'Eine Ameise läuft auf einem Würfel (Kante 1) außen von einer Ecke zur gegenüberliegenden (am weitesten entfernten). Wie findet man den kürzesten Weg?',
            zh: '一只蚂蚁在棱长 1 的正方体表面，从一个顶点爬到最远的对角顶点。怎样找最短路线？',
            en: 'An ant walks on the outside of a cube (edge 1) from one corner to the opposite (farthest) one. How do you find the shortest way?'
          },
          options: [
            { de: 'drei Kanten entlang', zh: '沿三条棱走', en: 'along three edges' },
            { de: 'erst eine Flächendiagonale, dann eine Kante', zh: '先走一条面对角线，再走一条棱', en: 'first a diagonal of a face, then an edge' },
            { de: 'zwei Flächen aufklappen und gerade durch', zh: '展开两个面，走直线', en: 'unfold two faces and go straight through' }
          ],
          answer: 2,
          explain: {
            de: 'Im aufgeklappten Rechteck 1 × 2 ist die Diagonale √5 ≈ 2,24, kürzer als 1 + √2 ≈ 2,41 und als 3.',
            zh: '在展开的 1 × 2 长方形中，对角线 √5 ≈ 2.24，比 1 + √2 ≈ 2.41 和 3 都短。',
            en: 'In the unfolded rectangle 1 × 2 the diagonal is √5 ≈ 2.24, shorter than 1 + √2 ≈ 2.41 and than 3.'
          }
        }
      ]
    }
  ]
});
