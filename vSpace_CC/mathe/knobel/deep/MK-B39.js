/* MK-B39 · Wissen: Die Mitte der Hypotenuse als Hilfspunkt */
Lab.deep({
  id: 'MK-B39',
  lead: {
    de: 'In einem rechtwinkligen Dreieck gibt es einen Punkt, der von allen drei Ecken gleich weit entfernt ist. Verbindet man ihn mit dem rechten Winkel, zerfällt das Dreieck in zwei gleichschenklige.',
    zh: '直角三角形中有一个点，到三个顶点一样远。把它与直角顶点连起来，三角形就分成两个等腰三角形。',
    en: 'In a right-angled triangle there is a point equally far from all three corners. If you connect it with the right angle, the triangle splits into two isosceles ones.'
  },
  seen: {
    de: '<table><tr><th>Figur</th><th>Winkel bei C</th><th>CM bei AB = 10</th></tr><tr><td>Leiter in jeder Lage</td><td>90°</td><td>5</td></tr><tr><td>stumpfes Dreieck</td><td>120°</td><td>kürzer als 5</td></tr><tr><td>spitzes Dreieck</td><td>60°</td><td>länger als 5</td></tr></table>',
    zh: '<table><tr><th>图形</th><th>C 处的角</th><th>AB = 10 时的 CM</th></tr><tr><td>任何位置的梯子</td><td>90°</td><td>5</td></tr><tr><td>钝角三角形</td><td>120°</td><td>小于 5</td></tr><tr><td>锐角三角形</td><td>60°</td><td>大于 5</td></tr></table>',
    en: '<table><tr><th>figure</th><th>angle at C</th><th>CM for AB = 10</th></tr><tr><td>ladder in any position</td><td>90°</td><td>5</td></tr><tr><td>obtuse triangle</td><td>120°</td><td>shorter than 5</td></tr><tr><td>acute triangle</td><td>60°</td><td>longer than 5</td></tr></table>'
  },
  why: {
    de: '**Warum ist CM die halbe Hypotenuse?** Drehe das rechtwinklige Dreieck um 180° um M. A und B tauschen die Plätze, und C landet auf einem neuen Punkt C′. Das Viereck ACBC′ hat bei C einen rechten Winkel und gegenüberliegende Seiten, die gleich lang und parallel sind. Es ist also ein Rechteck. Seine Diagonalen AB und CC′ sind gleich lang und halbieren einander in M.\n\n**Was hat das mit Thales zu tun?** Der Satz des Thales sagt: Liegt C auf dem Kreis über AB, ist der Winkel bei C ein rechter. Hier lesen wir ihn rückwärts: Ist der Winkel ein rechter, liegt C auf dem Kreis. Der Mittelpunkt dieses Kreises ist M, und CM ist ein Radius.\n\n**Warum läuft die Katze auf einem Kreis?** Zwischen Wand und Boden ist immer ein rechter Winkel. Die Leiter ist die Hypotenuse und ändert ihre Länge nicht. Also bleibt der Abstand von der Ecke zur Mitte immer 5 m. Viele erwarten, dass die Bahn zur Ecke hin durchhängt. Durchhängend ist aber nur die Linie, die alle Lagen der Leiter zusammen einhüllen.\n\n**Warum wird CM beim stumpfen Winkel kürzer?** Liegt C im Inneren des Kreises über AB, sieht man AB unter einem größeren Winkel als 90°, und der Abstand zu M ist kleiner als der Radius. Außerhalb ist es umgekehrt. Der Vergleich von CM mit AB : 2 verrät also, ob ein Winkel stumpf, recht oder spitz ist.\n\n**Warum verdoppeln sich Winkel bei M?** Das Dreieck AMC ist gleichschenklig, seine Winkel bei A und C sind gleich groß, nennen wir sie α. Der Winkel BMC ist ein **Außenwinkel** dieses Dreiecks und damit α + α = 2α. Liegen zwei rechtwinklige Dreiecke über AB, gilt das für beide. Der Winkel CMD ist die Differenz zweier doppelter Winkel: 2 · 50° − 2 · 20° = 60°.\n\n**Woher weiß man, dass dieser Hilfspunkt hilft?** Es gibt drei Zeichen: ein rechter Winkel, die Mitte einer Seite oder **zwei** rechte Winkel über derselben Strecke. Vor allem Höhen im Dreieck liefern solche Paare, denn ihre Fußpunkte tragen rechte Winkel.\n\n**Musterlösung: zwei Höhen.** „Im spitzwinkligen Dreieck ABC sind E und F die Fußpunkte der Höhen von A und B. M ist die Mitte von AB, N die Mitte von EF. Zeige: MN steht senkrecht auf EF. Das Dreieck ABE hat bei E einen rechten Winkel, also ist ME = AB : 2. Das Dreieck ABF hat bei F einen rechten Winkel, also ist MF = AB : 2. Somit ist ME = MF, und das Dreieck EMF ist gleichschenklig. Im gleichschenkligen Dreieck steht die Strecke von der Spitze zur Mitte der Basis senkrecht auf der Basis.“\n\nDrei Sätze, und kein einziger Winkel musste berechnet werden.',
    zh: '**为什么 CM 是斜边的一半？** 把直角三角形绕 M 转 180°。A 和 B 互换位置，C 落到新的点 C′。四边形 ACBC′ 在 C 处是直角，对边平行且相等，所以是长方形。它的对角线 AB 和 CC′ 一样长，并在 M 处互相平分。\n\n**这与泰勒斯定理有什么关系？** 泰勒斯定理说：C 在以 AB 为直径的圆上，C 处就是直角。这里把它反过来用：如果是直角，C 就在圆上。圆心是 M，CM 是半径。\n\n**为什么猫沿圆弧运动？** 墙和地面之间总是直角。梯子是斜边，长度不变。所以墙角到中点的距离总是 5 m。许多人以为路线会向墙角凹进去。其实凹进去的是梯子所有位置合起来的包络线。\n\n**为什么钝角时 CM 变短？** 如果 C 在以 AB 为直径的圆内，看 AB 的张角就大于 90°，到 M 的距离小于半径。在圆外正好相反。所以把 CM 与 AB ÷ 2 比较，就知道这个角是钝角、直角还是锐角。\n\n**为什么 M 处的角加倍？** 三角形 AMC 是等腰的，A 和 C 处的角相等，记作 α。角 BMC 是它的**外角**，等于 α + α = 2α。如果 AB 上有两个直角三角形，两个都这样。角 CMD 是两个加倍角之差：2 × 50° − 2 × 20° = 60°。\n\n**怎么知道该用这个辅助点？** 有三个信号：一个直角；某边的中点；同一线段上的**两个**直角。特别是三角形的高会提供这样的一对，因为垂足处都是直角。\n\n**标准解答：两条高。** “锐角三角形 ABC 中，E、F 是 A、B 处高的垂足，M 是 AB 的中点，N 是 EF 的中点。证明 MN 垂直于 EF。三角形 ABE 在 E 处是直角，所以 ME = AB ÷ 2。三角形 ABF 在 F 处是直角，所以 MF = AB ÷ 2。因此 ME = MF，三角形 EMF 是等腰的。等腰三角形中，顶点到底边中点的连线垂直于底边。”\n\n只用几句话，没有计算任何一个角。',
    en: '**Why is CM half the hypotenuse?** Turn the right-angled triangle by 180° about M. A and B change places, and C lands on a new point C′. The quadrilateral ACBC′ has a right angle at C and opposite sides that are equal and parallel. So it is a rectangle. Its diagonals AB and CC′ are equally long and bisect each other in M.\n\n**What does this have to do with Thales?** The theorem of Thales says: if C lies on the circle over AB, the angle at C is a right angle. Here we read it backwards: if the angle is a right angle, C lies on the circle. The centre of this circle is M, and CM is a radius.\n\n**Why does the cat move on a circle?** Between wall and floor there is always a right angle. The ladder is the hypotenuse and does not change its length. So the distance from the corner to the middle always stays 5 m. Many people expect the path to sag towards the corner. But only the line that envelops all positions of the ladder sags.\n\n**Why does CM become shorter with an obtuse angle?** If C lies inside the circle over AB, AB is seen at an angle larger than 90°, and the distance to M is smaller than the radius. Outside it is the other way round. So comparing CM with AB : 2 tells you whether an angle is obtuse, right or acute.\n\n**Why do angles at M double?** The triangle AMC is isosceles, its angles at A and C are equal, call them α. The angle BMC is an **exterior angle** of this triangle and so α + α = 2α. If two right-angled triangles lie over AB, this holds for both. The angle CMD is the difference of two doubled angles: 2 · 50° − 2 · 20° = 60°.\n\n**How do you know that this extra point helps?** There are three signs: a right angle, the midpoint of a side, or **two** right angles over the same segment. Altitudes in a triangle in particular supply such pairs, because their feet carry right angles.\n\n**Model solution: two altitudes.** “In the acute triangle ABC, E and F are the feet of the altitudes from A and B. M is the midpoint of AB, N the midpoint of EF. Show: MN is perpendicular to EF. The triangle ABE has a right angle at E, so ME = AB : 2. The triangle ABF has a right angle at F, so MF = AB : 2. Hence ME = MF, and the triangle EMF is isosceles. In an isosceles triangle the segment from the apex to the midpoint of the base is perpendicular to the base.”\n\nA few sentences, and not a single angle had to be calculated.'
  },
  formula: {
    intro: { de: 'M ist die Mitte von AB:', zh: 'M 是 AB 的中点：', en: 'M is the midpoint of AB:' },
    eq: { de: 'Winkel bei C = 90° ⟺ CM = AB : 2', zh: 'C 处的角 = 90° ⟺ CM = AB ÷ 2', en: 'angle at C = 90° ⟺ CM = AB : 2' },
    read: { de: 'Ein rechter Winkel und die halbe Länge bedeuten dasselbe.', zh: '直角和一半的长度说的是同一件事。', en: 'A right angle and the half length mean the same.' },
    symbols: [
      ['M', { de: 'Mitte der Hypotenuse AB', zh: '斜边 AB 的中点', en: 'midpoint of the hypotenuse AB' }],
      ['CM', { de: 'Seitenhalbierende von C aus', zh: '从 C 出发的中线', en: 'median from C' }]
    ],
    example: { de: 'Katheten 6 und 8: AB = 10, also CM = 5.', zh: '直角边 6 和 8：AB = 10，所以 CM = 5。', en: 'Legs 6 and 8: AB = 10, so CM = 5.' }
  },
  mistakes: [
    {
      claim: { de: '„CM ist die Höhe.“', zh: '“CM 就是高。”', en: '“CM is the altitude.”' },
      fix: {
        de: 'Nur im gleichschenkligen rechtwinkligen Dreieck. Sonst ist die Höhe kürzer, bei 6, 8, 10 etwa 4,8 statt 5.',
        zh: '只有在等腰直角三角形中才是。否则高更短，例如 6、8、10 时是 4.8，不是 5。',
        en: 'Only in the isosceles right-angled triangle. Otherwise the altitude is shorter, for 6, 8, 10 it is 4.8 instead of 5.'
      }
    },
    {
      claim: { de: '„CM halbiert den rechten Winkel.“', zh: '“CM 平分直角。”', en: '“CM bisects the right angle.”' },
      fix: {
        de: 'CM teilt ihn in die beiden spitzen Winkel des Dreiecks. Gleich sind sie nur bei gleichen Katheten.',
        zh: 'CM 把直角分成三角形的两个锐角。只有直角边相等时才相等。',
        en: 'CM splits it into the two acute angles of the triangle. They are equal only for equal legs.'
      }
    },
    {
      claim: { de: '„Das gilt in jedem Dreieck.“', zh: '“任何三角形都这样。”', en: '“This holds in every triangle.”' },
      fix: {
        de: 'Es gilt nur beim rechten Winkel, und genau das macht den Satz nützlich.',
        zh: '只有直角时才成立，正因如此这条定理才有用。',
        en: 'It holds only for the right angle, and that is exactly what makes the theorem useful.'
      }
    }
  ],
  life: {
    de: '**Ellipsenzirkel:** Wählt man auf der rutschenden Leiter nicht die Mitte, sondern einen anderen Punkt, beschreibt er einen Teil einer **Ellipse**. So funktionieren einfache Ellipsenzeichner.\n\n**Rechte Winkel prüfen:** Ist die Strecke von der Ecke zur Mitte der Gegenseite halb so lang wie diese, steht die Ecke im rechten Winkel. Dazu braucht man nur eine Schnur.\n\n**Treffpunkt:** Wohnen drei Personen an den Ecken eines rechtwinkligen Dreiecks, ist die Mitte der längsten Strecke für alle gleich weit.\n\n**Aufgabe zum Weiterdenken:** In einem rechtwinkligen Dreieck teilen die Höhe und die Seitenhalbierende von C aus den rechten Winkel in drei gleiche Teile. Welche Winkel hat das Dreieck?',
    zh: '**椭圆规：** 在滑动的梯子上，如果不取中点而取别的点，它画出的是**椭圆**的一部分。简单的椭圆规就是这样工作的。\n\n**检验直角：** 如果从一个角到对边中点的距离是对边的一半，这个角就是直角。只需要一根绳子。\n\n**集合地点：** 三个人分别住在直角三角形的三个顶点，最长边的中点对大家一样远。\n\n**思考题：** 在一个直角三角形中，从 C 出发的高和中线把直角分成相等的三份。这个三角形的角各是多少？',
    en: '**Ellipse compasses:** if you choose not the middle but another point on the slipping ladder, it describes part of an **ellipse**. Simple ellipse drawers work this way.\n\n**Checking right angles:** if the segment from a corner to the midpoint of the opposite side is half as long as that side, the corner is a right angle. You only need a string for this.\n\n**Meeting point:** if three people live at the corners of a right-angled triangle, the middle of the longest side is equally far for all.\n\n**A problem to think about:** in a right-angled triangle the altitude and the median from C split the right angle into three equal parts. Which angles does the triangle have?'
  },
  quiz: [
    {
      q: {
        de: 'Rechtwinkliges Dreieck, Winkel bei A 35°, rechter Winkel bei C. Wie groß ist der Winkel BMC?',
        zh: '直角三角形，A 处的角为 35°，C 处是直角。角 BMC 是多少？',
        en: 'Right-angled triangle, angle at A 35°, right angle at C. How large is the angle BMC?'
      },
      options: [{ de: '55°', zh: '55°', en: '55°' }, { de: '70°', zh: '70°', en: '70°' }, { de: '110°', zh: '110°', en: '110°' }],
      answer: 1,
      explain: { de: 'Außenwinkel des gleichschenkligen Dreiecks AMC: 2 · 35°.', zh: '等腰三角形 AMC 的外角：2 × 35°。', en: 'Exterior angle of the isosceles triangle AMC: 2 · 35°.' }
    },
    {
      q: {
        de: 'Im Dreieck ist AB = 14, und die Strecke von C zur Mitte von AB ist 8 lang. Was folgt für den Winkel bei C?',
        zh: '三角形中 AB = 14，C 到 AB 中点的距离是 8。C 处的角怎样？',
        en: 'In a triangle AB = 14, and the segment from C to the midpoint of AB is 8 long. What follows for the angle at C?'
      },
      options: [
        { de: 'Er ist stumpf.', zh: '是钝角。', en: 'It is obtuse.' },
        { de: 'Er ist ein rechter.', zh: '是直角。', en: 'It is a right angle.' },
        { de: 'Er ist spitz.', zh: '是锐角。', en: 'It is acute.' }
      ],
      answer: 2,
      explain: {
        de: '8 ist mehr als die Hälfte 7, also liegt C außerhalb des Kreises.',
        zh: '8 大于一半 7，所以 C 在圆外。',
        en: '8 is more than the half 7, so C lies outside the circle.'
      }
    },
    {
      q: {
        de: 'Warum ist das Viereck aus Dreieck und gedrehtem Dreieck ein Rechteck?',
        zh: '为什么三角形与转过的三角形拼成长方形？',
        en: 'Why is the quadrilateral made of the triangle and the turned triangle a rectangle?'
      },
      options: [
        { de: 'Gegenseiten sind parallel, und ein Winkel ist ein rechter.', zh: '对边平行，而且有一个直角。', en: 'Opposite sides are parallel, and one angle is a right angle.' },
        { de: 'Alle Seiten sind gleich lang.', zh: '所有边都相等。', en: 'All sides are equally long.' },
        { de: 'Die Diagonalen stehen senkrecht aufeinander.', zh: '对角线互相垂直。', en: 'The diagonals are perpendicular to each other.' }
      ],
      answer: 0,
      explain: { de: 'Ein Parallelogramm mit einem rechten Winkel ist ein Rechteck.', zh: '有一个直角的平行四边形是长方形。', en: 'A parallelogram with a right angle is a rectangle.' }
    }
  ],
  ledger: [
    { v: 5, calc: () => 10 / 2, note: '' },
    { v: 60, calc: () => 2 * 50 - 2 * 20, note: '' },
    { v: 4.8, calc: () => 6 * 8 / 10, note: '' },
    { v: 10, calc: () => Math.hypot(6, 8), note: '' },
    { v: 70, calc: () => 2 * 35, note: '' },
    { v: 7, calc: () => 14 / 2, note: '' }
  ]
});
