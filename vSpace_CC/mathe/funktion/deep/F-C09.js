/* F-C09 · Wissen: Parabeln verschieben und strecken */
Lab.deep({
  id: 'F-C09',
  lead: {
    de: 'Alle Parabeln haben dieselbe Grundform. Mit drei Zahlen a, d und e kannst du die Normalparabel an jede Stelle schieben und so eng oder weit machen, wie du sie brauchst.',
    zh: '所有抛物线的基本形状都一样。用 a、d、e 三个数，你就能把标准抛物线移到任何地方，并把它变窄或变宽。',
    en: 'All parabolas have the same basic shape. With three numbers a, d and e you can move the standard parabola anywhere and make it as narrow or wide as you need.'
  },
  seen: {
    de: 'Ein blauer Draht lag auf dem Graphen von y = a · (x − d)² + e. Der rote Punkt zeigte den [[scheitelpunkt]].\n\nMit den drei Reglern hast du beobachtet:\n\n<table><tr><th>Regler</th><th>Beispiel</th><th>Wirkung</th></tr><tr><td>e</td><td>x² + 2</td><td>2 nach oben</td></tr><tr><td>d</td><td>(x − 3)²</td><td>3 nach rechts</td></tr><tr><td>d</td><td>(x + 1)²</td><td>1 nach links</td></tr><tr><td>a</td><td>2x²</td><td>schmaler</td></tr><tr><td>a</td><td>0,5x²</td><td>breiter</td></tr><tr><td>a</td><td>−x²</td><td>nach unten geöffnet</td></tr></table>\n\nDann sollte der Draht durch drei Ringe gehen. Beim ersten Mal lagen sie bei (0 | 1), (2 | 3) und (4 | 1). Die passende Gleichung war y = −0,5 · (x − 2)² + 3. Beim zweiten Mal lagen sie bei (−1 | 2), (1 | −2) und (3 | 2), und es passte y = (x − 1)² − 2.\n\nBei a = 0 war der Draht gerade. Dann gibt es keine Parabel mehr.',
    zh: '蓝色铁丝放在 y = a · (x − d)² + e 的图像上，红点表示[[scheitelpunkt]]。\n\n用三个滑块，你观察到：\n\n<table><tr><th>滑块</th><th>例子</th><th>效果</th></tr><tr><td>e</td><td>x² + 2</td><td>向上 2</td></tr><tr><td>d</td><td>(x − 3)²</td><td>向右 3</td></tr><tr><td>d</td><td>(x + 1)²</td><td>向左 1</td></tr><tr><td>a</td><td>2x²</td><td>变窄</td></tr><tr><td>a</td><td>0.5x²</td><td>变宽</td></tr><tr><td>a</td><td>−x²</td><td>开口向下</td></tr></table>\n\n然后铁丝要穿过三个圆环。第一次圆环在 (0 | 1)、(2 | 3) 和 (4 | 1)，合适的方程是 y = −0.5 · (x − 2)² + 3。第二次在 (−1 | 2)、(1 | −2) 和 (3 | 2)，合适的是 y = (x − 1)² − 2。\n\na = 0 时铁丝是直的，就不再是抛物线了。',
    en: 'A blue wire lay on the graph of y = a · (x − d)² + e. The red point showed the [[scheitelpunkt]].\n\nWith the three sliders you observed:\n\n<table><tr><th>slider</th><th>example</th><th>effect</th></tr><tr><td>e</td><td>x² + 2</td><td>2 up</td></tr><tr><td>d</td><td>(x − 3)²</td><td>3 to the right</td></tr><tr><td>d</td><td>(x + 1)²</td><td>1 to the left</td></tr><tr><td>a</td><td>2x²</td><td>narrower</td></tr><tr><td>a</td><td>0.5x²</td><td>wider</td></tr><tr><td>a</td><td>−x²</td><td>opens downwards</td></tr></table>\n\nThen the wire had to pass through three rings. The first time they were at (0 | 1), (2 | 3) and (4 | 1). The right equation was y = −0.5 · (x − 2)² + 3. The second time they were at (−1 | 2), (1 | −2) and (3 | 2), and y = (x − 1)² − 2 fitted.\n\nAt a = 0 the wire was straight. Then there is no parabola any more.'
  },
  why: {
    de: '**Warum geht (x − 3)² nach rechts?** Das überrascht fast alle. Frage dich, wann die Klammer null wird. Ein Quadrat ist nie negativ, der kleinste Wert ist 0. Bei x² passiert das für x = 0, bei (x − 3)² erst für x = 3. Der Scheitel muss also bei 3 liegen. Alle anderen Punkte wandern mit: Was die Normalparabel bei x = 1 macht, macht die neue erst bei x = 4.\n\n**Warum geht + e nach oben?** Hier ist es einfach. Zu jedem Wert kommt e dazu, also rückt jeder Punkt um e nach oben. Die Form bleibt genau gleich.\n\n**Was macht a?** Der Faktor a wirkt auf die Höhe über dem Scheitel. Geh vom Scheitel aus 1 nach rechts: Die Normalparabel steigt um 1, die neue um a. Geh 2 nach rechts: 4 oder 4a. Bei a = 2 ist alles doppelt so hoch, die Parabel sieht schmaler aus. Bei a = 0,5 ist alles halb so hoch, sie sieht breiter aus. Ist a negativ, geht es nach unten statt nach oben.\n\n**Ein Vergleich:** Stell dir ein Foto eines Bogens vor. Mit d und e schiebst du es über den Tisch, mit a ziehst du es in die Höhe oder drückst es flach. Ein negatives a klappt es nach unten um.\n\n**So liest du die Gleichung aus einem Bild ab:** Suche zuerst den Scheitel, das sind d und e. Geh von dort 1 nach rechts und lies ab, wie weit es nach oben oder unten geht. Das ist a. Trifft der Graph dort keinen glatten Wert, nimm einen anderen Punkt und rechne: a ist der Höhenunterschied geteilt durch das Quadrat des waagerechten Abstands.\n\n**Warum kommt es auf die Reihenfolge an?** In y = a · (x − d)² + e wird zuerst gestreckt und danach um e verschoben. Schreibst du dagegen y = a · ((x − d)² + e), wird die Verschiebung mitgestreckt. Bei a = 2 und e = 3 läge der Scheitel dann auf der Höhe 6 statt 3.\n\n**Reicht ein Punkt neben dem Scheitel wirklich aus?** Ja. Sind d und e bekannt, bleibt nur a offen, und eine Gleichung mit einer Unbekannten genügt. Kennst du den Scheitel nicht, brauchst du drei Punkte, denn es gibt drei unbekannte Zahlen. Genau deshalb hatten die Aufgaben im Labor drei Ringe. Der dritte Ring war dabei eine Kontrolle: Er liegt spiegelbildlich zum ersten. Die Parabel ist symmetrisch zur senkrechten Geraden durch den Scheitel, also bringt er nichts Neues.',
    zh: '**为什么 (x − 3)² 是向右？** 几乎所有人都会感到意外。问问自己，括号什么时候为零。平方永远不为负，最小值是 0。x² 在 x = 0 时为零，(x − 3)² 要到 x = 3 时才为零。所以顶点一定在 3。其他点也跟着移动：标准抛物线在 x = 1 处的高度，新抛物线要到 x = 4 才达到。\n\n**为什么 + e 是向上？** 这很简单。每个值都加上 e，每个点就上移 e，形状完全不变。\n\n**a 起什么作用？** 因子 a 作用于相对顶点的高度。从顶点向右走 1：标准抛物线上升 1，新的上升 a。向右走 2：是 4 或 4a。a = 2 时所有高度加倍，抛物线看起来变窄。a = 0.5 时所有高度减半，看起来变宽。a 为负时，不是向上，而是向下。\n\n**打个比方：** 想象一张拱形的照片。用 d 和 e 在桌面上推动它，用 a 把它拉高或压扁。a 为负时，把它向下翻过来。\n\n**怎样从图上读出方程：** 先找顶点，得到 d 和 e。再从那里向右走 1，读出上升或下降多少，那就是 a。如果那里不是整齐的值，就取另一个点来算：a 等于高度差除以水平距离的平方。\n\n**为什么顺序很重要？** 在 y = a · (x − d)² + e 中，先伸缩，再平移 e。如果写成 y = a · ((x − d)² + e)，平移量也会一起被伸缩。a = 2、e = 3 时，顶点的高度就是 6，而不是 3。\n\n**除了顶点，只要再有一个点就够了吗？** 够了。d 和 e 已知，只剩 a 未知，一个方程就能解出一个未知数。如果不知道顶点，就需要三个点，因为有三个未知的数。所以实验里有三个圆环。其中第三个圆环只起检验作用：它与第一个左右对称。抛物线关于经过顶点的竖直直线对称，所以它没有带来新信息。',
    en: '**Why does (x − 3)² go to the right?** This surprises almost everyone. Ask yourself when the bracket is zero. A square is never negative, its smallest value is 0. For x² this happens at x = 0, for (x − 3)² only at x = 3. So the vertex must lie at 3. All the other points move along: what the standard parabola does at x = 1, the new one does only at x = 4.\n\n**Why does + e go up?** Here it is simple. e is added to every value, so every point moves up by e. The shape stays exactly the same.\n\n**What does a do?** The factor a acts on the height above the vertex. Go 1 to the right from the vertex: the standard parabola rises by 1, the new one by a. Go 2 to the right: 4 or 4a. For a = 2 everything is twice as high, and the parabola looks narrower. For a = 0.5 everything is half as high, and it looks wider. If a is negative, it goes down instead of up.\n\n**A comparison:** imagine a photo of an arch. With d and e you push it across the table, with a you pull it taller or press it flat. A negative a flips it upside down.\n\n**How to read the equation from a picture:** first find the vertex, that gives d and e. From there go 1 to the right and read off how far it goes up or down. That is a. If the graph does not meet a neat value there, take another point and calculate: a is the difference in height divided by the square of the horizontal distance.\n\n**Why does the order matter?** In y = a · (x − d)² + e you stretch first and then shift by e. If you write y = a · ((x − d)² + e) instead, the shift is stretched as well. For a = 2 and e = 3 the vertex would then lie at height 6 instead of 3.\n\n**Is one point besides the vertex really enough?** Yes. If d and e are known, only a is open, and one equation with one unknown is enough. If you do not know the vertex, you need three points, because there are three unknown numbers. That is exactly why the tasks in the lab had three rings. The third ring was a check: it is the mirror image of the first. The parabola is symmetric about the vertical line through the vertex, so that ring adds nothing new.'
  },
  formula: {
    intro: { de: 'Die Scheitelpunktform einer Parabel:', zh: '抛物线的顶点式：', en: 'The vertex form of a parabola:' },
    eq: 'y = a · (x − d)² + e    S(d | e)',
    read: {
      de: 'y ist a mal Klammer x minus d zum Quadrat plus e. Der Scheitel liegt bei d und e.',
      zh: 'y 等于 a 乘以 (x − d) 的平方再加 e。顶点在 (d, e)。',
      en: 'y equals a times x minus d squared plus e. The vertex lies at d and e.'
    },
    symbols: [
      ['a', { de: 'Streckfaktor, nicht 0', zh: '伸缩因子，不等于 0', en: 'stretch factor, not 0' }],
      ['d', { de: 'Verschiebung in x-Richtung', zh: 'x 方向的平移', en: 'shift in the x-direction' }],
      ['e', { de: 'Verschiebung in y-Richtung', zh: 'y 方向的平移', en: 'shift in the y-direction' }],
      ['S', { de: 'Scheitelpunkt', zh: '顶点', en: 'vertex' }]
    ],
    example: {
      de: 'Ein Brückenbogen ist am Boden 8 m breit und in der Mitte 4 m hoch. Links beginnt er bei x = 0.\n\n1. Der Scheitel liegt in der Mitte: S(4 | 4). Also y = a · (x − 4)² + 4.\n\n2. Der Bogen beginnt bei (0 | 0): 0 = a · (0 − 4)² + 4 = 16a + 4.\n\n3. a = −4 / 16 = **−0,25**.\n\n4. Passt ein 3 m hoher Wagen 2 m neben der Mitte durch? y(6) = −0,25 · 4 + 4 = 3. Er stößt genau an.',
      zh: '一座桥拱在地面处宽 8 m，中间高 4 m。左端在 x = 0。\n\n1. 顶点在正中间：S(4 | 4)。所以 y = a · (x − 4)² + 4。\n\n2. 桥拱从 (0 | 0) 开始：0 = a · (0 − 4)² + 4 = 16a + 4。\n\n3. a = −4 / 16 = **−0.25**。\n\n4. 离中线 2 m 处，3 m 高的车能通过吗？y(6) = −0.25 · 4 + 4 = 3。正好碰到。',
      en: 'A bridge arch is 8 m wide at the ground and 4 m high in the middle. On the left it begins at x = 0.\n\n1. The vertex lies in the middle: S(4 | 4). So y = a · (x − 4)² + 4.\n\n2. The arch begins at (0 | 0): 0 = a · (0 − 4)² + 4 = 16a + 4.\n\n3. a = −4 / 16 = **−0.25**.\n\n4. Can a van 3 m high pass 2 m beside the middle? y(6) = −0.25 · 4 + 4 = 3. It just touches.'
    },
    deeper: {
      de: 'Oft ist eine Parabel als y = x² − 6x + 11 gegeben. Den Scheitel findet man mit der quadratischen Ergänzung: x² − 6x + 9 ist (x − 3)². Also y = (x − 3)² − 9 + 11 = (x − 3)² + 2, Scheitel (3 | 2). Umgekehrt führt Ausmultiplizieren immer zurück zur ersten Form.\n\nAus der Scheitelpunktform liest man auch die [[nullstelle|Nullstellen]] ab. Bei y = (x − 1)² − 2 muss (x − 1)² = 2 sein, also x = 1 ± √2. Das sind etwa 2,41 und −0,41. Beide liegen gleich weit vom Scheitel entfernt. Ist e positiv und a auch, gibt es keine Nullstelle, denn dann liegt die ganze Parabel über der x-Achse.\n\nWas hier für x² gilt, gilt für jede Funktion: f(x − d) + e verschiebt den Graphen von f, a · f(x) streckt ihn in y-Richtung.',
      zh: '抛物线常常写成 y = x² − 6x + 11 的形式。用配方法求顶点：x² − 6x + 9 就是 (x − 3)²。所以 y = (x − 3)² − 9 + 11 = (x − 3)² + 2，顶点是 (3 | 2)。反过来，展开总能回到原来的形式。\n\n从顶点式还能读出[[nullstelle]]。y = (x − 1)² − 2 时，必须 (x − 1)² = 2，所以 x = 1 ± √2，约为 2.41 和 −0.41。两个零点到顶点的水平距离一样。如果 e 和 a 都是正的，就没有零点，因为整条抛物线都在 x 轴上方。\n\n这里对 x² 成立的，对任何函数都成立：f(x − d) + e 平移 f 的图像，a · f(x) 在 y 方向伸缩图像。',
      en: 'Often a parabola is given as y = x² − 6x + 11. You find the vertex by completing the square: x² − 6x + 9 is (x − 3)². So y = (x − 3)² − 9 + 11 = (x − 3)² + 2, vertex (3 | 2). The other way round, multiplying out always leads back to the first form.\n\nFrom the vertex form you can also read off the [[nullstelle|zeros]]. For y = (x − 1)² − 2, (x − 1)² must be 2, so x = 1 ± √2. That is about 2.41 and −0.41. Both are equally far from the vertex. If e is positive and a is too, there is no zero, because then the whole parabola lies above the x-axis.\n\nWhat is true here for x² is true for every function: f(x − d) + e shifts the graph of f, a · f(x) stretches it in the y-direction.'
    }
  },
  mistakes: [
    {
      claim: { de: '„(x − 3)² ist nach links verschoben.“', zh: '“(x − 3)² 是向左平移。”', en: '"(x − 3)² is shifted to the left."' },
      fix: {
        de: 'Prüfe die Stelle, an der die Klammer null wird: x = 3. Dort liegt der Scheitel, also rechts.',
        zh: '看括号在哪里为零：x = 3。顶点在那里，所以是向右。',
        en: 'Check where the bracket is zero: x = 3. The vertex lies there, so to the right.'
      }
    },
    {
      claim: { de: '„Ein größeres a macht die Parabel breiter.“', zh: '“a 越大抛物线越宽。”', en: '"A larger a makes the parabola wider."' },
      fix: {
        de: 'Größeres a heißt: steiler nach oben, also schmaler. Bei a = 2 ist die Höhe 2 schon bei x = 1 erreicht.',
        zh: 'a 越大，上升越陡，所以越窄。a = 2 时，在 x = 1 就达到高度 2。',
        en: 'A larger a means a steeper rise, so narrower. For a = 2 the height 2 is reached at x = 1 already.'
      }
    },
    {
      claim: { de: '„Das Minus vor a verschiebt nach unten.“', zh: '“a 前面的负号使图像向下平移。”', en: '"The minus in front of a shifts the graph down."' },
      fix: { de: 'Es klappt die Parabel um. Verschoben wird nur durch d und e.', zh: '它使抛物线翻转。只有 d 和 e 才使图像平移。', en: 'It flips the parabola. Only d and e shift it.' }
    },
    {
      claim: { de: '„Der Scheitel von (x + 4)² − 1 ist (4 | −1).“', zh: '“(x + 4)² − 1 的顶点是 (4 | −1)。”', en: '"The vertex of (x + 4)² − 1 is (4 | −1)."' },
      fix: {
        de: 'In der Formel steht x − d. Aus x + 4 = x − (−4) folgt d = −4, also (−4 | −1).',
        zh: '公式里是 x − d。x + 4 = x − (−4)，所以 d = −4，顶点是 (−4 | −1)。',
        en: 'The formula has x − d. From x + 4 = x − (−4) it follows that d = −4, so (−4 | −1).'
      }
    }
  ],
  life: {
    de: 'Ein geworfener Ball fliegt ohne Luftwiderstand auf einer Parabel. Kennt man den höchsten Punkt und einen zweiten Punkt, kennt man die ganze Bahn. So rechnen Programme aus Kamerabildern aus, ob ein Freiwurf in den Korb geht.\n\nBrückenbögen und die Kabel von Hängebrücken sind oft annähernd Parabeln. Auch Scheinwerfer und Satellitenschüsseln haben im Schnitt diese Form. Dort bestimmt a, wie weit der Brennpunkt vom Scheitel entfernt ist.\n\nAuch beim Verkaufen hilft der Scheitel. Verlangt ein Kiosk mehr für ein Eis, verkauft er weniger. Die Einnahmen hängen dann oft ungefähr wie eine nach unten geöffnete Parabel vom Preis ab. Der beste Preis ist die x-Koordinate des Scheitels.\n\nIn der nächsten Lektion **Potenzfunktionen: Symmetrie durch Drehen** siehst du, was passiert, wenn statt der 2 ein anderer Exponent steht.',
    zh: '不计空气阻力，抛出的球沿抛物线飞行。知道最高点和另外一点，就知道整条轨迹。程序就是这样根据摄像机画面算出罚球能不能进篮的。\n\n桥拱和悬索桥的缆索常常近似是抛物线。车灯和卫星天线的剖面也是这种形状。在那里，a 决定焦点离顶点有多远。\n\n做买卖时，顶点也有用。小店把冰淇淋卖得贵一些，卖出的就少一些。收入与价格的关系常常近似是一条开口向下的抛物线。最合适的价格就是顶点的 x 坐标。\n\n在下一课**幂函数：旋转看对称**中，你会看到把指数 2 换成别的数时会怎样。',
    en: 'Without air resistance a thrown ball flies along a parabola. If you know the highest point and a second point, you know the whole path. This is how programs work out from camera images whether a free throw goes into the basket.\n\nBridge arches and the cables of suspension bridges are often close to parabolas. Headlights and satellite dishes have this shape in cross-section too. There a decides how far the focus is from the vertex.\n\nThe vertex also helps in selling. If a kiosk charges more for an ice cream, it sells fewer. The income then often depends on the price roughly like a parabola opening downwards. The best price is the x-coordinate of the vertex.\n\nIn the next lesson, **Power functions: symmetry by turning**, you see what happens when another exponent stands in place of the 2.'
  },
  quiz: [
    {
      q: {
        de: 'Die Normalparabel wird 2 nach links und 5 nach oben verschoben. Wie lautet die Gleichung?',
        zh: '标准抛物线向左平移 2，向上平移 5。方程是什么？',
        en: 'The standard parabola is shifted 2 to the left and 5 up. What is the equation?'
      },
      options: [
        { de: 'y = (x + 2)² + 5', zh: 'y = (x + 2)² + 5', en: 'y = (x + 2)² + 5' },
        { de: 'y = (x − 2)² + 5', zh: 'y = (x − 2)² + 5', en: 'y = (x − 2)² + 5' },
        { de: 'y = (x + 5)² + 2', zh: 'y = (x + 5)² + 2', en: 'y = (x + 5)² + 2' }
      ],
      answer: 0,
      explain: {
        de: 'Links heißt: Die Klammer wird bei x = −2 null, also x + 2.',
        zh: '向左表示括号在 x = −2 时为零，所以是 x + 2。',
        en: 'To the left means the bracket is zero at x = −2, so x + 2.'
      }
    },
    {
      q: {
        de: 'Wie viele gemeinsame Punkte hat y = 2 · (x − 1)² + 3 mit der x-Achse?',
        zh: 'y = 2 · (x − 1)² + 3 与 x 轴有几个公共点？',
        en: 'How many points does y = 2 · (x − 1)² + 3 have in common with the x-axis?'
      },
      options: [{ de: 'keinen', zh: '没有', en: 'none' }, { de: 'einen', zh: '一个', en: 'one' }, { de: 'zwei', zh: '两个', en: 'two' }],
      answer: 0,
      explain: {
        de: 'Der Scheitel liegt bei Höhe 3, und die Parabel ist nach oben geöffnet.',
        zh: '顶点高度是 3，而且开口向上。',
        en: 'The vertex is at height 3, and the parabola opens upwards.'
      }
    },
    {
      q: {
        de: 'Scheitel (0 | 0), und der Punkt (2 | −8) liegt auf der Parabel. Wie groß ist a?',
        zh: '顶点是 (0 | 0)，点 (2 | −8) 在抛物线上。a 等于多少？',
        en: 'Vertex (0 | 0), and the point (2 | −8) lies on the parabola. What is a?'
      },
      options: [{ de: '−2', zh: '−2', en: '−2' }, { de: '−4', zh: '−4', en: '−4' }, { de: '−8', zh: '−8', en: '−8' }],
      answer: 0,
      explain: { de: '−8 = a · 2² = 4a, also a = −2.', zh: '−8 = a · 2² = 4a，所以 a = −2。', en: '−8 = a · 2² = 4a, so a = −2.' }
    }
  ],
  ledger: [
    { v: -0.5, calc: () => (1 - 3) / 4, note: 'a ring 1' },
    { v: -0.25, calc: () => -4 / 16, note: 'arch' },
    { v: 16, calc: () => 4 ** 2, note: '' },
    { v: 3, calc: () => -0.25 * 4 + 4, note: 'y(6)' },
    { v: 0.5, calc: () => 0.5, note: 'a' },
    { v: 11, calc: () => 9 + 2, note: '' },
    { v: 8, calc: () => 8, note: 'given' },
    { v: 9, calc: () => 9, note: '' }
  ]
});
