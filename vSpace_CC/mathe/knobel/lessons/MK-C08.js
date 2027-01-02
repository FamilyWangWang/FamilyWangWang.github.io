/* MK-C08 · Der beste Treffpunkt für drei Dörfer / 三个村庄的最佳集合点 / The best meeting point for three villages */
Lab.lesson({
  id: 'MK-C08',
  requires: [{ src: 'sims/doerfer3d.js', module: true }],
  sim: () => Sims.doerfer3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { v: 0, teil: 'suche', x: 7, y: 5 },
      text: {
        de: 'Drei Dörfer A, B und C wollen einen Treffpunkt P bauen und von dort zu jedem Dorf eine gerade Straße. Die **Summe** der drei Straßen soll möglichst klein sein.\n\nDas Modell aus der Physik: Unter dem Tisch hängen drei gleich schwere Gewichte an Fäden, die durch Löcher in den Dörfern laufen. Verschiebe P mit den zwei Reglern.',
        zh: '三个村庄 A、B、C 要建一个集合点 P，并从那里向每个村庄修一条直路。三条路的**总长**要尽量小。\n\n物理模型：桌子下面挂着三个一样重的砝码，线穿过村庄处的小孔。用两个滑块移动 P。',
        en: 'Three villages A, B and C want to build a meeting point P and from there a straight road to every village. The **sum** of the three roads is to be as small as possible.\n\nThe model from physics: under the table three equal weights hang on strings that run through holes in the villages. Move P with the two sliders.'
      }
    },
    {
      type: 'task',
      sim: { v: 0, teil: 'suche', x: 7, y: 5, reset: true },
      text: {
        de: 'Finde einen Punkt, bei dem die Summe höchstens **12,65 km** beträgt. Achte dabei auf die drei Winkel bei P.',
        zh: '找一个点，使总长不超过 **12.65 km**。同时注意 P 处的三个角。',
        en: 'Find a point at which the sum is at most **12.65 km**. At the same time watch the three angles at P.'
      },
      goal: s => s.seen.includes('s:0:0') || s.seen.includes('s:0:1'),
      done: {
        de: 'Der kleinste Wert liegt bei rund **12,57 km**. Dort sind alle drei Winkel bei P etwa **120°**.\n\nAuch die Gewichte kämen genau dort zur Ruhe: Drei gleich große Kräfte heben sich auf, wenn sie gleichmäßig verteilt ziehen.',
        zh: '最小值约为 **12.57 km**。在那里，P 处的三个角都约为 **120°**。\n\n砝码也正好会在那里静止：三个同样大的力均匀分布地拉，就互相抵消。',
        en: 'The smallest value is about **12.57 km**. There all three angles at P are about **120°**.\n\nThe weights would come to rest exactly there as well: three equal forces cancel out if they pull in evenly spread directions.'
      }
    },
    {
      type: 'predict',
      sim: { v: 0, teil: 'dreh', x: 7, y: 5, hide: true, locked: ['x', 'y'] },
      text: {
        de: 'Warum gerade 120°? Die Idee: Drei Strecken, die von einem Punkt ausgehen, kann man schlecht vergleichen. Wann wäre die Summe leicht zu verkleinern?',
        zh: '为什么偏偏是 120°？想法是：从一点出发的三条线段不好比较。什么情况下才容易让总长变小？',
        en: 'Why exactly 120°? The idea: three lines starting at one point are hard to compare. When would the sum be easy to make smaller?'
      },
      options: [
        { de: 'wenn sie alle gleich lang wären', zh: '当它们一样长时', en: 'if they were all equally long' },
        { de: 'wenn sie hintereinander einen einzigen Weg bildeten', zh: '当它们首尾相接成一条路时', en: 'if they formed a single path one after the other' },
        { de: 'wenn sie ein Dreieck bildeten', zh: '当它们组成三角形时', en: 'if they formed a triangle' }
      ],
      answer: 1
    },
    {
      type: 'explain',
      sim: { v: 0, teil: 'dreh', x: 7, y: 5 },
      text: {
        de: 'Wir **drehen** das Dreieck ABP um 60° um B. Aus P wird P′, aus A wird A′. Die Karte liegt dazu quer, Norden ist links.\n\n– BP und BP′ sind gleich lang mit 60° dazwischen. Das Dreieck BPP′ ist also **gleichseitig**, und PP′ = BP.\n– A′P′ ist die gedrehte Strecke AP, also gleich lang.\n\nJetzt hängen alle drei Strecken aneinander: **C – P – P′ – A′**.',
        zh: '我们把三角形 ABP 绕 B **旋转** 60°。P 变成 P′，A 变成 A′。地图在这里横放，北在左边。\n\n– BP 与 BP′ 一样长，夹角 60°。所以三角形 BPP′ 是**等边三角形**，PP′ = BP。\n– A′P′ 是旋转后的 AP，长度相同。\n\n现在三条线段连成一条路：**C – P – P′ – A′**。',
        en: 'We **turn** the triangle ABP by 60° around B. P becomes P′, A becomes A′. The map lies sideways for this, north is on the left.\n\n– BP and BP′ are equally long with 60° in between. So the triangle BPP′ is **equilateral**, and PP′ = BP.\n– A′P′ is the turned line AP, so equally long.\n\nNow all three lines hang together: **C – P – P′ – A′**.'
      }
    },
    {
      type: 'task',
      sim: { v: 0, teil: 'dreh', x: 7, y: 5, reset: true },
      text: {
        de: 'C und A′ liegen fest. Verschiebe P so, dass der Weg C – P – P′ – A′ möglichst **gerade** wird.',
        zh: 'C 和 A′ 是固定的。移动 P，使路线 C – P – P′ – A′ 尽量成为**直线**。',
        en: 'C and A′ are fixed. Move P so that the path C – P – P′ – A′ becomes as **straight** as possible.'
      },
      goal: s => s.seen.includes('dreh:0'),
      done: {
        de: 'Kein Weg von C nach A′ ist kürzer als die **gerade Strecke**. Genau das ist der Beweis.\n\nLiegen C, P und P′ auf einer Geraden, so ist der Winkel BPC = 180° − 60° = **120°**. Ebenso folgt für den Winkel APB = 120°, und der dritte bleibt auch 120°.',
        zh: '从 C 到 A′ 没有比**直线段**更短的路。这就是证明。\n\n当 C、P、P′ 在一条直线上时，角 BPC = 180° − 60° = **120°**。同样可得角 APB = 120°，第三个角也就是 120°。',
        en: 'No path from C to A′ is shorter than the **straight line**. That is exactly the proof.\n\nIf C, P and P′ lie on a straight line, the angle BPC = 180° − 60° = **120°**. In the same way the angle APB = 120° follows, and the third is 120° as well.'
      }
    },
    {
      type: 'predict',
      sim: { v: 2, teil: 'suche', x: 5, y: 6, hide: true, locked: ['x', 'y'] },
      text: {
        de: 'Diese drei Dörfer liegen fast in einer Reihe. Der Winkel bei C ist rund **136°**. Wo liegt jetzt der beste Treffpunkt?',
        zh: '这三个村庄几乎在一条线上。C 处的角约为 **136°**。现在最佳集合点在哪里？',
        en: 'These three villages lie almost in a row. The angle at C is about **136°**. Where is the best meeting point now?'
      },
      options: [
        { de: 'genau in der Mitte zwischen A und B', zh: '正好在 A 与 B 的中点', en: 'exactly in the middle between A and B' },
        { de: 'unterhalb von C, mit drei Winkeln von 120°', zh: '在 C 下方，三个角都是 120°', en: 'below C, with three angles of 120°' },
        { de: 'im Dorf C selbst', zh: '就在村庄 C', en: 'in village C itself' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { v: 2, teil: 'suche', x: 5, y: 6, reset: true },
      text: {
        de: 'Prüfe es: Suche den kleinsten Wert, den die Regler hergeben. Er liegt bei **8,62 km**.',
        zh: '检验一下：找出滑块能得到的最小值，它是 **8.62 km**。',
        en: 'Check it: look for the smallest value the sliders allow. It is **8.62 km**.'
      },
      goal: s => s.seen.includes('s:2:0'),
      done: {
        de: 'Ist ein Winkel des Dreiecks **120° oder größer**, so gibt es innen keinen Punkt mit dreimal 120°. Dann ist die Ecke selbst der beste Ort.\n\nSolche Sonderfälle gehören in jede vollständige Lösung.',
        zh: '如果三角形有一个角**大于或等于 120°**，内部就没有三个角都是 120° 的点。这时那个顶点本身就是最佳位置。\n\n完整的解答必须包括这样的特殊情形。',
        en: 'If an angle of the triangle is **120° or larger**, there is no point inside with three times 120°. Then the corner itself is the best place.\n\nSuch special cases belong in every complete solution.'
      }
    },
    {
      type: 'explain',
      sim: { v: 1, teil: 'suche', x: 5, y: 3.3 },
      text: {
        de: '**Was du mitnimmst:**\n\n1. „Möglichst kurz“ heißt oft: Mach aus einem Knick eine **Gerade**. Beim Weg über den Fluss half das Spiegeln, hier hilft das **Drehen**.\n2. 60° sind besonders, weil dabei ein gleichseitiges Dreieck entsteht. So wird aus einer Strecke zum Drehpunkt eine Verbindungsstrecke.\n3. Der Punkt heißt **Fermat-Punkt**. Im gleichseitigen Dreieck ist er der Mittelpunkt.',
        zh: '**你可以带走的：**\n\n1. “尽量短”往往意味着：把折线变成**直线**。在河边取水的问题中用的是反射，这里用的是**旋转**。\n2. 60° 很特别，因为会产生等边三角形。这样，到旋转中心的线段就变成了连接线段。\n3. 这个点叫做**费马点**。在等边三角形中，它就是中心。',
        en: '**What you take with you:**\n\n1. “As short as possible” often means: make a **straight line** out of a bend. With the path to the river reflecting helped, here **turning** helps.\n2. 60° is special because an equilateral triangle arises. In this way a line to the centre of rotation becomes a connecting line.\n3. The point is called the **Fermat point**. In an equilateral triangle it is the centre.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum ist PP′ genauso lang wie BP?', zh: '为什么 PP′ 与 BP 一样长？', en: 'Why is PP′ as long as BP?' },
          options: [
            { de: 'weil P′ auf AB liegt', zh: '因为 P′ 在 AB 上', en: 'because P′ lies on AB' },
            { de: 'weil BPP′ ein gleichseitiges Dreieck ist', zh: '因为 BPP′ 是等边三角形', en: 'because BPP′ is an equilateral triangle' },
            { de: 'weil P die Mitte ist', zh: '因为 P 是中点', en: 'because P is the midpoint' }
          ],
          answer: 1,
          explain: {
            de: 'BP = BP′ und der Winkel dazwischen ist 60°. Dann sind alle Winkel 60°.',
            zh: 'BP = BP′，夹角 60°，所以三个角都是 60°。',
            en: 'BP = BP′ and the angle in between is 60°. Then all angles are 60°.'
          }
        },
        {
          q: {
            de: 'Ein Dreieck hat die Winkel 30°, 20° und 130°. Wo ist die Summe der Abstände zu den Ecken am kleinsten?',
            zh: '三角形的角是 30°、20° 和 130°。到三个顶点距离之和最小的点在哪里？',
            en: 'A triangle has the angles 30°, 20° and 130°. Where is the sum of the distances to the corners smallest?'
          },
          options: [
            { de: 'in der Ecke mit 130°', zh: '在 130° 的顶点', en: 'at the corner with 130°' },
            { de: 'im Schwerpunkt', zh: '在重心', en: 'at the centroid' },
            { de: 'in der Mitte der längsten Seite', zh: '在最长边的中点', en: 'at the midpoint of the longest side' }
          ],
          answer: 0,
          explain: { de: 'Ein Winkel ist mindestens 120°, also gilt der Sonderfall.', zh: '有一个角不小于 120°，属于特殊情形。', en: 'One angle is at least 120°, so the special case applies.' }
        },
        {
          q: {
            de: 'Der beste Punkt P ist gefunden. Nun rückt Dorf A auf der Straße PA **näher** an P heran, bleibt aber außerhalb von P. Wo liegt jetzt der beste Treffpunkt?',
            zh: '已找到最佳点 P。现在村庄 A 沿着路 PA 向 P **靠近**，但没有到达 P。新的最佳集合点在哪里？',
            en: 'The best point P has been found. Now village A moves **closer** to P along the road PA but stays away from P. Where is the best meeting point now?'
          },
          options: [
            { de: 'näher an A', zh: '更靠近 A', en: 'closer to A' },
            { de: 'näher an B und C', zh: '更靠近 B 和 C', en: 'closer to B and C' },
            { de: 'immer noch in P', zh: '仍在 P', en: 'still at P' }
          ],
          answer: 2,
          explain: {
            de: 'Die Richtungen von P aus ändern sich nicht, also bleiben alle Winkel 120°.',
            zh: '从 P 出发的方向没有变，所以三个角仍是 120°。',
            en: 'The directions from P do not change, so all angles stay 120°.'
          }
        },
        {
          q: {
            de: 'Vier Dörfer bilden ein konvexes Viereck. Welcher Punkt hat die kleinste Summe der vier Abstände?',
            zh: '四个村庄组成一个凸四边形。到四个村庄距离之和最小的是哪一点？',
            en: 'Four villages form a convex quadrilateral. Which point has the smallest sum of the four distances?'
          },
          options: [
            { de: 'der Schnittpunkt der Diagonalen', zh: '对角线的交点', en: 'the point where the diagonals cross' },
            { de: 'der Punkt mit vier gleichen Abständen', zh: '到四点距离相等的点', en: 'the point with four equal distances' },
            { de: 'eine der Ecken', zh: '某个顶点', en: 'one of the corners' }
          ],
          answer: 0,
          explain: {
            de: 'PA + PC ist mindestens AC, und PB + PD ist mindestens BD. Beides zugleich gilt genau am Schnittpunkt.',
            zh: 'PA + PC 不小于 AC，PB + PD 不小于 BD。两者同时取等只在交点处。',
            en: 'PA + PC is at least AC, and PB + PD is at least BD. Both are reached together exactly at the crossing point.'
          }
        }
      ]
    }
  ]
});
