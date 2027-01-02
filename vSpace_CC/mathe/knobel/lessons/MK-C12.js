/* MK-C12 · Ein Tetraeder im Würfel / 正方体里的正四面体 / A tetrahedron in the cube */
Lab.lesson({
  id: 'MK-C12',
  requires: [{ src: 'sims/tetra3d.js', module: true }],
  sim: () => Sims.tetra3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'ecken', n: 0, auf: 0 },
      text: {
        de: 'Ein Würfel mit der Kante 6 cm. Auf seinen sechs Seiten ist jeweils **eine Diagonale** eingezeichnet, und zwar so, dass sie sich an vier Würfelecken treffen.\n\nEntlang dieser Linien kann man vier Ecken abschneiden.',
        zh: '棱长 6 cm 的正方体。六个面上各画了**一条对角线**，它们在正方体的四个顶点处相遇。\n\n沿着这些线可以切下四个角。',
        en: 'A cube with the edge 6 cm. On each of its six faces **one diagonal** is drawn, in such a way that they meet at four corners of the cube.\n\nAlong these lines four corners can be cut off.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ecken', n: 4, auf: 0, hide: true, locked: ['n', 'auf'] },
      text: { de: 'Was bleibt übrig, wenn alle vier Ecken weg sind?', zh: '四个角都切掉后，剩下什么？', en: 'What remains when all four corners are gone?' },
      options: [
        { de: 'ein kleinerer Würfel', zh: '一个小正方体', en: 'a smaller cube' },
        { de: 'eine Pyramide mit quadratischem Boden', zh: '底面为正方形的棱锥', en: 'a pyramid with a square base' },
        { de: 'ein Körper aus vier gleichseitigen Dreiecken', zh: '由四个等边三角形围成的立体', en: 'a solid of four equilateral triangles' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'ecken', n: 0, auf: 0, reset: true },
      text: {
        de: 'Schneide alle vier Ecken ab und ziehe die Stücke ganz auseinander. Betrachte das Mittelstück von allen Seiten.',
        zh: '切下四个角，把各块完全拉开。从各个方向观察中间那块。',
        en: 'Cut off all four corners and pull the pieces fully apart. Look at the piece in the middle from all sides.'
      },
      goal: s => s.seen.includes('e:4:10'),
      done: {
        de: 'In der Mitte steht ein **regelmäßiges Tetraeder**. Alle sechs Kanten sind Diagonalen gleich großer Quadrate, also gleich lang. Jede Kante liegt auf einer anderen Würfelfläche.\n\n6 Flächen, 6 Kanten: Das passt genau.',
        zh: '中间是一个**正四面体**。六条棱都是同样大的正方形的对角线，所以一样长。每条棱在正方体的不同面上。\n\n6 个面，6 条棱：正好对应。',
        en: 'In the middle there is a **regular tetrahedron**. All six edges are diagonals of equally large squares, so they are equally long. Every edge lies on a different face of the cube.\n\n6 faces, 6 edges: that fits exactly.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ecken', n: 4, auf: 6, hide: true, locked: ['n', 'auf'] },
      text: {
        de: 'Der Würfel hat das Volumen 6 · 6 · 6 = 216 cm³. Jede Ecke ist eine Pyramide mit einem **halben Quadrat** als Boden und der Höhe 6 cm. Wie groß ist das Tetraeder?',
        zh: '正方体体积是 6 × 6 × 6 = 216 cm³。每个角是一个棱锥，底面是**半个正方形**，高 6 cm。正四面体有多大？',
        en: 'The cube has the volume 6 · 6 · 6 = 216 cm³. Every corner is a pyramid with **half a square** as its base and the height 6 cm. How large is the tetrahedron?'
      },
      options: [
        { de: '72 cm³, ein Drittel', zh: '72 cm³，三分之一', en: '72 cm³, one third' },
        { de: '108 cm³, die Hälfte', zh: '108 cm³，一半', en: '108 cm³, one half' },
        { de: '36 cm³, ein Sechstel', zh: '36 cm³，六分之一', en: '36 cm³, one sixth' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { teil: 'ecken', n: 4, auf: 6 },
      text: {
        de: '**Die Rechnung:** Das halbe Quadrat hat 18 cm², also ist eine Ecke 18 · 6 : 3 = 36 cm³ groß. Das ist ein **Sechstel** des Würfels.\n\nVier Ecken sind vier Sechstel. Es bleiben zwei Sechstel, also **ein Drittel**: 216 − 4 · 36 = 72 cm³.\n\nDirekt wäre es mühsam: Man bräuchte die Höhe des Tetraeders, und die ist keine schöne Zahl. Den **Rest** auszurechnen ist viel leichter.',
        zh: '**计算：**半个正方形面积 18 cm²，所以一个角是 18 × 6 ÷ 3 = 36 cm³，即正方体的**六分之一**。\n\n四个角是六分之四，剩下六分之二，也就是**三分之一**：216 − 4 × 36 = 72 cm³。\n\n直接算会很麻烦：需要四面体的高，而那不是整齐的数。算**剩下的部分**容易得多。',
        en: '**The calculation:** the half square has 18 cm², so a corner has 18 · 6 : 3 = 36 cm³. That is **one sixth** of the cube.\n\nFour corners are four sixths. Two sixths are left, so **one third**: 216 − 4 · 36 = 72 cm³.\n\nDirectly it would be laborious: you would need the height of the tetrahedron, and that is not a nice number. Calculating the **remainder** is much easier.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ebene', h: 3, hide: true, locked: ['h'] },
      text: {
        de: 'Das Tetraeder steht so im Würfel, dass unten und oben je eine Kante liegt. Wir schneiden es **waagerecht in halber Höhe** durch. Welche Form hat die Schnittfläche?',
        zh: '正四面体在正方体里的放法是：下面一条棱，上面一条棱。在**一半高度水平**切开，截面是什么形状？',
        en: 'The tetrahedron stands in the cube so that there is one edge at the bottom and one at the top. We cut it **horizontally at half its height**. What shape does the cut have?'
      },
      options: [{ de: 'ein Dreieck', zh: '三角形', en: 'a triangle' }, { de: 'ein Quadrat', zh: '正方形', en: 'a square' }, { de: 'ein Sechseck', zh: '六边形', en: 'a hexagon' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'ebene', h: 1, reset: true },
      text: {
        de: 'Fahre die Schnitthöhe ganz durch, von 0 bis 6, und halte auch bei **3** an. Achte auf den **Umfang**.',
        zh: '让截面高度从 0 走到 6，并在 **3** 处停一下。注意**周长**。',
        en: 'Run the height of the cut all the way from 0 to 6, and also stop at **3**. Watch the **perimeter**.'
      },
      goal: s => s.seen.includes('h:0') && s.seen.includes('h:3') && s.seen.includes('h:6'),
      done: {
        de: 'Die Schnittfläche ist immer ein Rechteck. Eine Seite wächst genau so viel, wie die andere schrumpft. Darum ist der Umfang **immer gleich**: rund 16,97 cm.\n\nIn der Mitte ist es ein Quadrat mit 18 cm². Das ist die größte Schnittfläche.',
        zh: '截面总是长方形。一条边增加多少，另一条就减少多少，所以周长**始终不变**：约 16.97 cm。\n\n正中间是面积 18 cm² 的正方形，这是最大的截面。',
        en: 'The cut is always a rectangle. One side grows by exactly as much as the other shrinks. So the perimeter is **always the same**: about 16.97 cm.\n\nIn the middle it is a square with 18 cm². That is the largest cut.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'ecken', n: 2, auf: 5 },
      text: {
        de: '**Die Idee zum Mitnehmen:** Setze einen schiefen Körper in einen **einfachen Kasten**. Dann werden schwierige Längen und Winkel zu Diagonalen und rechten Winkeln.\n\nDas geht auch mit einem Quader. Zeichnet man dort genauso sechs Diagonalen ein, entsteht ein Tetraeder, bei dem **gegenüberliegende** Kanten gleich lang sind. Auch sein Volumen ist ein Drittel des Kastens.',
        zh: '**值得带走的想法：**把倾斜的立体放进一个**简单的盒子**里，难算的长度和角就变成了对角线和直角。\n\n长方体也可以。同样画六条对角线，就得到一个**相对**的棱相等的四面体，它的体积也是盒子的三分之一。',
        en: '**The idea to take with you:** put a slanting solid into a **simple box**. Then difficult lengths and angles become diagonals and right angles.\n\nThis works with a cuboid too. If you draw six diagonals there in the same way, a tetrahedron arises in which **opposite** edges are equally long. Its volume is also one third of the box.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Würfel hat 1000 cm³. Wie groß ist das Tetraeder, das aus sechs Flächendiagonalen entsteht?',
            zh: '正方体体积 1000 cm³。由六条面对角线构成的正四面体有多大？',
            en: 'A cube has 1000 cm³. How large is the tetrahedron formed by six face diagonals?'
          },
          options: [
            { de: 'rund 167 cm³', zh: '约 167 cm³', en: 'about 167 cm³' },
            { de: '500 cm³', zh: '500 cm³', en: '500 cm³' },
            { de: 'rund 333 cm³', zh: '约 333 cm³', en: 'about 333 cm³' }
          ],
          answer: 2,
          explain: { de: 'Ein Drittel von 1000.', zh: '1000 的三分之一。', en: 'One third of 1000.' }
        },
        {
          q: { de: 'Warum ist das Mittelstück **regelmäßig**?', zh: '中间那块为什么是**正**四面体？', en: 'Why is the middle piece **regular**?' },
          options: [
            { de: 'weil alle Kanten Diagonalen gleich großer Quadrate sind', zh: '因为所有棱都是同样大的正方形的对角线', en: 'because all edges are diagonals of equally large squares' },
            { de: 'weil der Würfel acht Ecken hat', zh: '因为正方体有八个顶点', en: 'because the cube has eight corners' },
            { de: 'weil sein Volumen ein Drittel ist', zh: '因为它的体积是三分之一', en: 'because its volume is one third' }
          ],
          answer: 0,
          explain: {
            de: 'Sechs gleich lange Kanten: Alle vier Flächen sind gleichseitige Dreiecke.',
            zh: '六条棱相等，四个面就都是等边三角形。',
            en: 'Six equally long edges: all four faces are equilateral triangles.'
          }
        },
        {
          q: {
            de: 'Ein Quader 3 × 4 × 5 cm wird genauso zerschnitten. Welches Volumen hat das Mittelstück?',
            zh: '把 3 × 4 × 5 cm 的长方体同样切开。中间那块的体积是多少？',
            en: 'A cuboid 3 × 4 × 5 cm is cut up in the same way. What volume does the middle piece have?'
          },
          options: [{ de: '30 cm³', zh: '30 cm³', en: '30 cm³' }, { de: '20 cm³', zh: '20 cm³', en: '20 cm³' }, { de: '10 cm³', zh: '10 cm³', en: '10 cm³' }],
          answer: 1,
          explain: {
            de: 'Jede Ecke ist ein Sechstel von 60, also 10. Es bleiben 60 − 40 = 20.',
            zh: '每个角是 60 的六分之一，即 10。剩下 60 − 40 = 20。',
            en: 'Every corner is one sixth of 60, so 10. 60 − 40 = 20 are left.'
          }
        },
        {
          q: {
            de: 'Die Sonne steht senkrecht über dem Würfel mit dem Tetraeder. Welche Form hat der Schatten des **Tetraeders** allein auf dem waagerechten Boden?',
            zh: '太阳在正方体正上方。单独看**正四面体**，它在水平地面上的影子是什么形状？',
            en: 'The sun is vertically above the cube with the tetrahedron. What shape does the shadow of the **tetrahedron** alone have on the horizontal ground?'
          },
          options: [
            { de: 'ein gleichseitiges Dreieck', zh: '等边三角形', en: 'an equilateral triangle' },
            { de: 'ein Rechteck, das kein Quadrat ist', zh: '不是正方形的长方形', en: 'a rectangle that is not a square' },
            { de: 'ein Quadrat', zh: '正方形', en: 'a square' }
          ],
          answer: 2,
          explain: {
            de: 'Untere und obere Kante sind die beiden Diagonalen des Quadrats. Die vier Ecken liegen genau über den Quadratecken.',
            zh: '下棱与上棱就是正方形的两条对角线，四个顶点正好对着正方形的四个角。',
            en: 'The lower and upper edge are the two diagonals of the square. The four corners lie exactly above the corners of the square.'
          }
        }
      ]
    }
  ]
});
