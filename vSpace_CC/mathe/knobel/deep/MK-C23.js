/* MK-C23 · Wissen: Berührende Kreise: zwei Hilfslinien reichen fast immer */
Lab.deep({
  id: 'MK-C23',
  lead: {
    de: 'Berühren sich zwei Kreise, dann steckt alles Wichtige in zwei Linien: der Strecke zwischen den Mittelpunkten und der gemeinsamen Tangente im Berührpunkt. Wer beide einzeichnet, hat die halbe Lösung.',
    zh: '两圆相切时，要紧的都在两条线里：圆心连线和切点处的公切线。把它们画出来，题目就解了一半。',
    en: 'When two circles touch, everything important is in two lines: the segment between the centres and the common tangent at the contact point. If you draw both, you have half the solution.'
  },
  seen: {
    de: '<table><tr><th>Radien</th><th>Mittelpunkte</th><th>Füße AB</th><th>Rolle in der Lücke</th></tr><tr><td>9, 4</td><td>13</td><td>12</td><td>1,44</td></tr><tr><td>8, 2</td><td>10</td><td>8</td><td>0,89</td></tr><tr><td>4, 4</td><td>8</td><td>8</td><td>1</td></tr><tr><td>36, 9</td><td>45</td><td>36</td><td>4</td></tr></table>',
    zh: '<table><tr><th>半径</th><th>圆心距</th><th>接触点距离 AB</th><th>空隙里的圆筒</th></tr><tr><td>9, 4</td><td>13</td><td>12</td><td>1.44</td></tr><tr><td>8, 2</td><td>10</td><td>8</td><td>0.89</td></tr><tr><td>4, 4</td><td>8</td><td>8</td><td>1</td></tr><tr><td>36, 9</td><td>45</td><td>36</td><td>4</td></tr></table>',
    en: '<table><tr><th>radii</th><th>centres</th><th>feet AB</th><th>roller in the gap</th></tr><tr><td>9, 4</td><td>13</td><td>12</td><td>1.44</td></tr><tr><td>8, 2</td><td>10</td><td>8</td><td>0.89</td></tr><tr><td>4, 4</td><td>8</td><td>8</td><td>1</td></tr><tr><td>36, 9</td><td>45</td><td>36</td><td>4</td></tr></table>'
  },
  why: {
    de: '**Warum geht die Strecke zwischen den Mittelpunkten durch T?** In T haben beide Kreise dieselbe Tangente. Der Radius des ersten Kreises steht in T senkrecht darauf, der des zweiten auch. In einem Punkt gibt es nur eine Senkrechte zu einer Geraden. Also liegen beide Radien auf einer Linie, und der Abstand ist genau r₁ + r₂.\n\n**Woher kommt AB = 2 · √(r₁ · r₂)?** Zeichne durch den kleineren Mittelpunkt eine Parallele zum Boden. Es entsteht ein rechtwinkliges Dreieck mit der Hypotenuse r₁ + r₂ und der senkrechten Seite r₁ − r₂. Nach Pythagoras ist AB² = (r₁ + r₂)² − (r₁ − r₂)². Nach der Regel für den Unterschied zweier Quadrate bleibt 4 · r₁ · r₂. Für 9 und 4: √144 = 12.\n\n**Warum ist der Winkel ATB immer ein rechter?** Die gemeinsame Tangente in T trifft den Boden in M. Von M aus gehen zwei Tangentenstücke an den ersten Kreis, MA und MT, und zwei an den zweiten, MT und MB. Also ist MA = MT = MB. Der Punkt T liegt damit auf dem Kreis mit dem Durchmesser AB, und Thales liefert 90°. Die Größe der Kreise kommt nirgends vor.\n\n**Warum verhalten sich die Sehnen wie die Radien?** Die Gerade durch T schneidet die Kreise noch einmal in C und D. Die Dreiecke M₁TC und M₂TD sind gleichschenklig, und ihre Winkel bei T sind Scheitelwinkel, also gleich. Zwei gleichschenklige Dreiecke mit gleichem Basiswinkel sind ähnlich. Ihr Maßstab ist r₁ : r₂, und die Sehnen sind ihre Grundseiten.\n\n**Was folgt noch daraus?** Auch die Winkel bei den Mittelpunkten sind gleich, darum sind M₁C und M₂D parallel. Damit sind auch die Tangenten in C und D parallel. Man kann den einen Kreis durch eine Streckung mit dem Zentrum T in den anderen überführen, der Faktor ist −r₂ : r₁. Das Minus bedeutet: auf die andere Seite von T.\n\n**Warum passt die kleine Rolle nach der Regel mit den Kehrwerten?** Die kleine Rolle berührt beide großen und steht auf dem Boden. Ihre Füße teilen AB in zwei Stücke, für die dieselbe Formel gilt: √(r₁r₂) = √(r₁r₃) + √(r₂r₃). Teilt man durch √(r₁r₂r₃), wird daraus 1/√r₃ = 1/√r₁ + 1/√r₂. Bei 9 und 4 ergibt das 1/3 + 1/2 = 5/6, also r₃ = 36/25 = 1,44.\n\n**Und wenn ein Kreis im anderen liegt?** Bei einer Berührung von innen ist der Abstand der Mittelpunkte die **Differenz** der Radien. Die Strecke zwischen ihnen zeigt, verlängert, wieder auf T. Die gemeinsame Tangente ist auch dort die beste Hilfslinie.\n\n**Wann passt die kleine Rolle zu ganzen Zahlen?** Bei 36 und 9 sind die Wurzeln 6 und 3, und 1/6 + 1/3 = 1/2. Also ist √r₃ = 2 und r₃ = 4. Mit Quadratzahlen als Radien entstehen oft glatte Ergebnisse. Das ist ein guter Hinweis, wenn eine Aufgabe solche Radien vorgibt.\n\n**Musterlösung: ein versteckter Durchmesser.** „Zwei Kreise berühren sich von außen in T. Eine gemeinsame Tangente berührt den ersten in A und den zweiten in B. Die Gerade AT schneidet den zweiten Kreis ein weiteres Mal in D. Zeige: BD ist ein Durchmesser. Die gemeinsame Tangente in T schneidet AB in M. Tangentenstücke von M aus sind gleich lang: MA = MT = MB. Nach Thales ist der Winkel ATB = 90°. Weil A, T und D auf einer Geraden liegen, ist auch der Winkel BTD = 90°. T liegt auf dem zweiten Kreis, und die Sehne BD erscheint von T aus unter 90°. Nach der Umkehrung des Thales ist BD ein Durchmesser.“\n\nBeachte, wie Thales zweimal vorkommt: erst vorwärts, dann rückwärts.',
    zh: '**为什么圆心连线经过 T？** 两圆在 T 处有同一条切线。第一个圆在 T 处的半径垂直于它，第二个圆的也是。过一点只有一条垂线，所以两条半径在同一条直线上，圆心距正好是 r₁ + r₂。\n\n**AB = 2 × √(r₁ × r₂) 从哪里来？** 过较低的圆心作地面的平行线，得到直角三角形，斜边是 r₁ + r₂，竖直边是 r₁ − r₂。由勾股定理，AB² = (r₁ + r₂)² − (r₁ − r₂)²。用平方差公式，剩下 4 × r₁ × r₂。9 和 4 时：√144 = 12。\n\n**为什么角 ATB 总是直角？** T 处的公切线交地面于 M。从 M 向第一个圆有两段切线 MA、MT，向第二个圆有 MT、MB，所以 MA = MT = MB。于是 T 在以 AB 为直径的圆上，由泰勒斯定理是 90°。圆的大小根本没有用到。\n\n**为什么弦长之比等于半径之比？** 过 T 的直线再次交两圆于 C 和 D。三角形 M₁TC 和 M₂TD 都是等腰的，T 处的角是对顶角，所以相等。底角相等的两个等腰三角形相似，比例是 r₁ : r₂，而弦正是它们的底边。\n\n**还能推出什么？** 圆心处的角也相等，所以 M₁C 平行于 M₂D，因此 C 和 D 处的切线也平行。以 T 为中心作位似变换，可以把一个圆变成另一个圆，比是 −r₂ : r₁。负号表示在 T 的另一侧。\n\n**小圆筒为什么满足倒数的规律？** 小圆筒与两个大的都相切，并立在地面上。它的接触点把 AB 分成两段，每段都用同一公式：√(r₁r₂) = √(r₁r₃) + √(r₂r₃)。两边除以 √(r₁r₂r₃)，得到 1/√r₃ = 1/√r₁ + 1/√r₂。9 和 4 时是 1/3 + 1/2 = 5/6，所以 r₃ = 36/25 = 1.44。\n\n**如果一个圆在另一个里面呢？** 内切时，圆心距是半径之**差**。圆心连线延长后仍经过 T。公切线在那里同样是最好的辅助线。\n\n**小圆筒什么时候是整数？** 36 和 9 的平方根是 6 和 3，1/6 + 1/3 = 1/2，所以 √r₃ = 2，r₃ = 4。半径是平方数时，结果常常很整齐。题目给出这样的半径，就是一个好提示。\n\n**标准解答：藏起来的直径。** “两圆外切于 T。一条外公切线与第一个圆切于 A，与第二个圆切于 B。直线 AT 再次交第二个圆于 D。证明 BD 是直径。T 处的公切线交 AB 于 M。从 M 出发的切线段等长：MA = MT = MB。由泰勒斯定理，角 ATB = 90°。因为 A、T、D 共线，角 BTD 也是 90°。T 在第二个圆上，从 T 看弦 BD 的张角是 90°，由泰勒斯定理的逆定理，BD 是直径。”\n\n注意泰勒斯定理用了两次：先正着用，再反着用。',
    en: '**Why does the segment between the centres pass through T?** In T both circles have the same tangent. The radius of the first circle is perpendicular to it in T, and so is that of the second. At one point there is only one perpendicular to a line. So both radii lie on one line, and the distance is exactly r₁ + r₂.\n\n**Where does AB = 2 · √(r₁ · r₂) come from?** Draw a parallel to the floor through the lower centre. A right-angled triangle arises with the hypotenuse r₁ + r₂ and the vertical side r₁ − r₂. By Pythagoras AB² = (r₁ + r₂)² − (r₁ − r₂)². By the rule for the difference of two squares 4 · r₁ · r₂ remains. For 9 and 4: √144 = 12.\n\n**Why is the angle ATB always a right angle?** The common tangent in T meets the floor in M. From M two tangent segments run to the first circle, MA and MT, and two to the second, MT and MB. So MA = MT = MB. Hence the point T lies on the circle with the diameter AB, and Thales gives 90°. The size of the circles occurs nowhere.\n\n**Why are the chords in the ratio of the radii?** The line through T cuts the circles once more in C and D. The triangles M₁TC and M₂TD are isosceles, and their angles at T are vertical angles, so equal. Two isosceles triangles with equal base angles are similar. Their scale is r₁ : r₂, and the chords are their bases.\n\n**What else follows from this?** The angles at the centres are equal too, so M₁C and M₂D are parallel. Hence the tangents in C and D are parallel as well. You can take one circle to the other by an enlargement with the centre T, and the factor is −r₂ : r₁. The minus means: to the other side of T.\n\n**Why does the small roller follow the rule with the reciprocals?** The small roller touches both large ones and stands on the floor. Its foot splits AB into two pieces, for which the same formula holds: √(r₁r₂) = √(r₁r₃) + √(r₂r₃). Dividing by √(r₁r₂r₃) gives 1/√r₃ = 1/√r₁ + 1/√r₂. For 9 and 4 this is 1/3 + 1/2 = 5/6, so r₃ = 36/25 = 1.44.\n\n**And if one circle lies inside the other?** When they touch from inside, the distance between the centres is the **difference** of the radii. The segment between them, extended, again points to T. The common tangent is the best extra line there too.\n\n**When does the small roller fit whole numbers?** For 36 and 9 the roots are 6 and 3, and 1/6 + 1/3 = 1/2. So √r₃ = 2 and r₃ = 4. With square numbers as radii the results are often neat. That is a good hint when a problem gives such radii.\n\n**Model solution: a hidden diameter.** “Two circles touch from outside in T. A common tangent touches the first in A and the second in B. The line AT cuts the second circle once more in D. Show: BD is a diameter. The common tangent in T cuts AB in M. Tangent segments from M are equally long: MA = MT = MB. By Thales the angle ATB = 90°. Because A, T and D lie on one line, the angle BTD = 90° too. T lies on the second circle, and the chord BD is seen from T at 90°. By the converse of Thales BD is a diameter.”\n\nNotice how Thales occurs twice: first forwards, then backwards.'
  },
  formula: {
    intro: {
      de: 'Zwei Kreise berühren sich von außen und haben eine gemeinsame Tangente mit den Berührpunkten A und B:',
      zh: '两圆外切，一条外公切线与它们切于 A 和 B：',
      en: 'Two circles touch from outside and have a common tangent with the contact points A and B:'
    },
    eq: 'M₁M₂ = r₁ + r₂,   AB = 2 · √(r₁ · r₂)',
    read: { de: 'Das Produkt der Radien bestimmt den Abstand der Füße.', zh: '两半径的乘积决定接触点之间的距离。', en: 'The product of the radii determines the distance of the feet.' },
    symbols: [
      ['r₁, r₂', { de: 'Radien der beiden Kreise', zh: '两圆的半径', en: 'radii of the two circles' }],
      ['A, B', { de: 'Berührpunkte der gemeinsamen Tangente', zh: '公切线的切点', en: 'contact points of the common tangent' }]
    ],
    example: {
      de: 'r₁ = 8, r₂ = 2: Abstand der Mittelpunkte 10, AB = 2 · √16 = 8.',
      zh: 'r₁ = 8，r₂ = 2：圆心距 10，AB = 2 × √16 = 8。',
      en: 'r₁ = 8, r₂ = 2: distance of the centres 10, AB = 2 · √16 = 8.'
    }
  },
  mistakes: [
    {
      claim: { de: '„AB ist so lang wie die Summe der Radien.“', zh: '“AB 等于两半径之和。”', en: '“AB is as long as the sum of the radii.”' },
      fix: {
        de: 'Das stimmt nur bei gleichen Radien. Sonst ist AB kürzer als die schräge Strecke zwischen den Mittelpunkten.',
        zh: '只有半径相等时才对。否则 AB 比斜着的圆心连线短。',
        en: 'That is only true for equal radii. Otherwise AB is shorter than the slanted segment between the centres.'
      }
    },
    {
      claim: { de: '„T liegt genau über der Mitte von AB.“', zh: '“T 正好在 AB 中点的上方。”', en: '“T lies exactly above the middle of AB.”' },
      fix: {
        de: 'T liegt näher am Fuß des kleineren Kreises. Nur der **Abstand** zu M ist so groß wie MA.',
        zh: 'T 更靠近小圆的接触点。只是到 M 的**距离**等于 MA。',
        en: 'T lies closer to the foot of the smaller circle. Only the **distance** to M is as large as MA.'
      }
    },
    {
      claim: {
        de: '„Die kleinste Rolle hat als Radius den Mittelwert der Kehrwerte.“',
        zh: '“小圆筒的半径是倒数的平均。”',
        en: '“The small roller has the mean of the reciprocals as its radius.”'
      },
      fix: {
        de: 'Addiert werden die Kehrwerte der **Wurzeln**, und am Ende muss man zurückrechnen.',
        zh: '相加的是**平方根**的倒数，最后还要换算回来。',
        en: 'What is added are the reciprocals of the **square roots**, and at the end you must convert back.'
      }
    }
  ],
  life: {
    de: '**Rohrstapel:** Liegen dicke und dünne Rohre nebeneinander auf einem Lastwagen, bestimmt die Formel, wie viel Breite sie brauchen.\n\n**Zahnräder und Reibräder:** Zwei Räder berühren sich in einem Punkt auf der Verbindung ihrer Achsen. Dort haben beide Ränder dieselbe Geschwindigkeit.\n\n**Brüche im Kreis:** Setzt man immer wieder passende Kreise in die Lücken am Boden, entstehen die Ford-Kreise. Ihre Füße liegen genau bei den Brüchen.\n\n**Aufgabe zum Weiterdenken:** Drei Kreise berühren einander paarweise von außen. Die Mittelpunkte bilden ein Dreieck mit den Seiten 7, 8 und 9. Wie groß sind die Radien? Und was hat der Inkreis dieses Dreiecks mit den drei Berührpunkten zu tun?',
    zh: '**堆放管子：** 粗细不同的管子并排放在卡车上，用这个公式就知道需要多宽。\n\n**齿轮和摩擦轮：** 两个轮子的接触点在两轴的连线上，那里两个轮缘的速度相同。\n\n**圆里的分数：** 不断在地面的空隙里放进合适的圆，就得到福特圆，它们的接触点正好落在分数上。\n\n**思考题：** 三个圆两两外切，圆心组成边长 7、8、9 的三角形。半径各是多少？这个三角形的内切圆与三个切点有什么关系？',
    en: '**Stacks of pipes:** if thick and thin pipes lie side by side on a lorry, the formula determines how much width they need.\n\n**Gears and friction wheels:** two wheels touch at a point on the line between their axes. There both rims have the same speed.\n\n**Fractions in circles:** if you keep putting suitable circles into the gaps at the floor, the Ford circles arise. Their feet lie exactly at the fractions.\n\n**A problem to think about:** three circles touch each other in pairs from outside. The centres form a triangle with the sides 7, 8 and 9. What are the radii? And what does the inscribed circle of this triangle have to do with the three contact points?'
  },
  quiz: [
    {
      q: {
        de: 'Radien 12 und 3, Berührung von außen, gemeinsame Tangente mit A und B. Wie lang ist AB?',
        zh: '半径 12 和 3，外切，公切线切点 A、B。AB 多长？',
        en: 'Radii 12 and 3, touching from outside, common tangent with A and B. How long is AB?'
      },
      options: [{ de: '15', zh: '15', en: '15' }, { de: '9', zh: '9', en: '9' }, { de: '12', zh: '12', en: '12' }],
      answer: 2,
      explain: { de: '2 · √36 = 12.', zh: '2 × √36 = 12。', en: '2 · √36 = 12.' }
    },
    {
      q: {
        de: 'Ein Kreis mit Radius 3 berührt einen Kreis mit Radius 10 von **innen**. Wie weit sind die Mittelpunkte voneinander entfernt?',
        zh: '半径 3 的圆与半径 10 的圆**内切**。圆心距是多少？',
        en: 'A circle with radius 3 touches a circle with radius 10 from **inside**. How far apart are the centres?'
      },
      options: [{ de: '13', zh: '13', en: '13' }, { de: '7', zh: '7', en: '7' }, { de: '10', zh: '10', en: '10' }],
      answer: 1,
      explain: { de: '10 − 3 = 7.', zh: '10 − 3 = 7。', en: '10 − 3 = 7.' }
    },
    {
      q: { de: 'Warum liegt T auf dem Kreis mit dem Durchmesser AB?', zh: '为什么 T 在以 AB 为直径的圆上？', en: 'Why does T lie on the circle with the diameter AB?' },
      options: [
        { de: 'Weil die Tangentenstücke MA, MT und MB gleich lang sind.', zh: '因为切线段 MA、MT、MB 等长。', en: 'Because the tangent segments MA, MT and MB are equally long.' },
        { de: 'Weil beide Kreise gleich groß sind.', zh: '因为两个圆一样大。', en: 'Because both circles are equally large.' },
        { de: 'Weil T auf der Strecke zwischen den Mittelpunkten liegt.', zh: '因为 T 在圆心连线上。', en: 'Because T lies on the segment between the centres.' }
      ],
      answer: 0,
      explain: { de: 'M ist dann der Mittelpunkt dieses Kreises.', zh: '于是 M 就是这个圆的圆心。', en: 'Then M is the centre of this circle.' }
    }
  ],
  ledger: [
    { v: 13, calc: () => 9 + 4, note: '' },
    { v: 12, calc: () => 2 * Math.sqrt(36), note: '' },
    { v: 1.44, calc: () => 1 / (1 / 3 + 1 / 2) ** 2, note: '' },
    { v: 0.89, calc: () => 1 / (1 / Math.sqrt(8) + 1 / Math.sqrt(2)) ** 2, note: '' },
    { v: 8, calc: () => 2 * Math.sqrt(16), note: '' },
    { v: 1, calc: () => 1 / (0.5 + 0.5) ** 2, note: '' },
    { v: 45, calc: () => 36 + 9, note: '' },
    { v: 36, calc: () => 2 * Math.sqrt(324), note: '' },
    { v: 4, calc: () => 1 / (1 / 6 + 1 / 3) ** 2, note: '' },
    { v: 10, calc: () => 8 + 2, note: '' },
    { v: 7, calc: () => 10 - 3, note: '' }
  ]
});
