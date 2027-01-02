/* MK-C09 · Wissen: Sehnenvierecke: der unsichtbare Kreis */
Lab.deep({
  id: 'MK-C09',
  lead: {
    de: 'Gegenüberliegende Winkel, die zusammen 180° ergeben, verraten einen Kreis. Wer ihn entdeckt, darf Winkel von einer Ecke der Zeichnung in die andere tragen.',
    zh: '一组对角之和是 180°，就泄露了一个圆的存在。发现了它，就能把角从图形的一处搬到另一处。',
    en: 'Opposite angles that make 180° together reveal a circle. Whoever discovers it may carry angles from one corner of the drawing to another.'
  },
  seen: {
    de: '<table><tr><th>Lage von D</th><th>A + C</th><th>B + D</th><th>Kreis durch alle vier?</th></tr><tr><td>auf dem Kreis</td><td>180°</td><td>180°</td><td>ja</td></tr><tr><td>innen</td><td>kleiner als 180°</td><td>größer als 180°</td><td>nein</td></tr><tr><td>außen</td><td>größer als 180°</td><td>kleiner als 180°</td><td>nein</td></tr></table>',
    zh: '<table><tr><th>D 的位置</th><th>A + C</th><th>B + D</th><th>四点共圆？</th></tr><tr><td>在圆上</td><td>180°</td><td>180°</td><td>是</td></tr><tr><td>圆内</td><td>小于 180°</td><td>大于 180°</td><td>否</td></tr><tr><td>圆外</td><td>大于 180°</td><td>小于 180°</td><td>否</td></tr></table>',
    en: '<table><tr><th>position of D</th><th>A + C</th><th>B + D</th><th>circle through all four?</th></tr><tr><td>on the circle</td><td>180°</td><td>180°</td><td>yes</td></tr><tr><td>inside</td><td>smaller than 180°</td><td>larger than 180°</td><td>no</td></tr><tr><td>outside</td><td>larger than 180°</td><td>smaller than 180°</td><td>no</td></tr></table>'
  },
  why: {
    de: '**Warum ist ein Winkel auf dem Kreis halb so groß wie sein Bogen?** Zeichne die Radien. Jeder Radius ist gleich lang, also entstehen lauter gleichschenklige Dreiecke. Rechnet man ihre Winkel zusammen, ergibt sich am Mittelpunkt genau das Doppelte vom Winkel am Rand. Das ist der Umfangswinkelsatz aus der Mittelstufe.\n\n**Warum ergeben A und C zusammen 180°?** Der Winkel bei A gehört zum Bogen von B nach D, der **nicht** durch A geht. Der Winkel bei C gehört zum anderen Bogen von B nach D. Beide Bögen sind zusammen der volle Kreis, 360°. Die Hälfte davon sind 180°.\n\n**Geht es auch ohne den Satz?** Ja, mit vier gleichschenkligen Dreiecken. Liegt der Mittelpunkt M im Inneren, so zerlegen die vier Radien das Viereck in die Dreiecke MAB, MBC, MCD und MDA. Ihre Basiswinkel seien a, b, c und d, jeder kommt zweimal vor. Die Winkelsumme im Viereck ist 2a + 2b + 2c + 2d = 360°, also a + b + c + d = 180°. Der Winkel bei A ist d + a, der bei C ist b + c. Zusammen sind sie a + b + c + d = 180°.\n\n**Warum wird die Summe innen größer?** Liegt D innerhalb des Kreises, verlängert man AD bis zum Kreis und nennt den Punkt E. Der Winkel ADC ist ein Außenwinkel des Dreiecks DCE. Er ist größer als der Winkel bei E. Bei E wären es genau 180° minus der Winkel bei B. Also ist B + D größer als 180°. Außen läuft es umgekehrt.\n\n**Warum gilt deshalb die Umkehrung?** Durch A, B und C geht immer genau ein Kreis, wenn sie nicht auf einer Geraden liegen. D liegt innen, außen oder darauf. Innen wäre die Summe zu groß, außen zu klein. Ist sie genau 180°, bleibt nur: D liegt **auf** dem Kreis. So ein Ausschluss aller anderen Fälle ist eine saubere Art, eine Umkehrung zu beweisen.\n\n**Warum sind rechte Winkel so nützlich?** 90° + 90° = 180°. Wo in einer Zeichnung zwei Lote vorkommen, steckt fast immer ein Sehnenviereck. Liegen die rechten Winkel auf derselben Seite einer Strecke, hilft Thales: Auch dann liegen alle vier Punkte auf einem Kreis, mit dieser Strecke als Durchmesser.\n\n**Gibt es noch ein Erkennungszeichen?** Ja. Sieht man eine Strecke von zwei Punkten auf derselben Seite unter gleichen Winkeln, liegen diese Punkte mit den Enden der Strecke auf einem Kreis.\n\n**Musterlösung: Höhen im spitzwinkligen Dreieck.** „Im spitzwinkligen Dreieck ABC sind E auf AC und F auf AB die Fußpunkte der Höhen von B und C. Zeige, dass der Winkel AFE so groß ist wie der Winkel bei C. Die Winkel BEC und BFC sind beide 90°. Nach Thales liegen E und F auf dem Kreis mit dem Durchmesser BC. Also ist BCEF ein Sehnenviereck. Die Winkel bei C und bei F liegen sich darin gegenüber: Winkel BCE + Winkel EFB = 180°. F liegt auf der Strecke AB, also ist auch Winkel AFE + Winkel EFB = 180°. Der Vergleich liefert: Winkel AFE = Winkel BCE, und das ist der Winkel bei C.“\n\nAchte auf den Aufbau: **erst** der Kreis, **dann** der Winkel. Der Kreis kommt in der Aufgabe nicht vor. Er ist das Werkzeug, das du selbst mitbringst.',
    zh: '**为什么圆上的角是所对弧的一半？** 画出半径。每条半径一样长，所以得到许多等腰三角形。把它们的角加起来，圆心处正好是圆周处的两倍。这就是中学里学的圆周角定理。\n\n**为什么 A 与 C 之和是 180°？** A 处的角对着从 B 到 D 且**不**经过 A 的弧。C 处的角对着从 B 到 D 的另一段弧。两段弧合成整个圆，360°。它的一半是 180°。\n\n**不用这个定理行吗？** 行，用四个等腰三角形。如果圆心 M 在内部，四条半径把四边形分成三角形 MAB、MBC、MCD、MDA。设它们的底角是 a、b、c、d，每个出现两次。四边形内角和是 2a + 2b + 2c + 2d = 360°，所以 a + b + c + d = 180°。A 处的角是 d + a，C 处是 b + c，合起来就是 a + b + c + d = 180°。\n\n**为什么在圆内和会变大？** 如果 D 在圆内，把 AD 延长到圆上，交点叫 E。角 ADC 是三角形 DCE 的外角，比 E 处的角大。而 E 处的角正好是 180° 减去 B 处的角。所以 B + D 大于 180°。在圆外则相反。\n\n**为什么由此得到逆命题？** 过不共线的 A、B、C 恰有一个圆。D 在圆内、圆外或圆上。圆内和太大，圆外和太小。如果正好是 180°，就只剩下：D 在圆**上**。这样排除其他所有情形，是证明逆命题的严密方法。\n\n**直角为什么这么有用？** 90° + 90° = 180°。图中只要有两条垂线，几乎总藏着一个圆内接四边形。如果两个直角在一条线段的同一侧，就用泰勒斯定理：四点也在同一个圆上，以这条线段为直径。\n\n**还有别的识别方法吗？** 有。如果从一条线段同侧的两点看它，视角相等，那么这两点与线段的两端共圆。\n\n**标准解答：锐角三角形中的高。** “锐角三角形 ABC 中，从 B 和 C 作高，垂足分别是 AC 上的 E 和 AB 上的 F。证明角 AFE 等于 C 处的角。角 BEC 和 BFC 都是 90°。由泰勒斯定理，E、F 在以 BC 为直径的圆上。所以 BCEF 是圆内接四边形。其中 C 处与 F 处的角相对：角 BCE + 角 EFB = 180°。F 在线段 AB 上，所以也有角 AFE + 角 EFB = 180°。比较得角 AFE = 角 BCE，也就是 C 处的角。”\n\n注意结构：**先**有圆，**后**有角。题目里没有圆，它是你自己带来的工具。',
    en: '**Why is an angle on the circle half as large as its arc?** Draw the radii. Every radius is equally long, so isosceles triangles arise everywhere. If you add up their angles, you get exactly twice the angle at the edge at the centre. This is the inscribed angle theorem from school.\n\n**Why do A and C make 180° together?** The angle at A belongs to the arc from B to D that does **not** go through A. The angle at C belongs to the other arc from B to D. Both arcs together are the full circle, 360°. Half of it is 180°.\n\n**Does it work without the theorem?** Yes, with four isosceles triangles. If the centre M lies inside, the four radii divide the quadrilateral into the triangles MAB, MBC, MCD and MDA. Let their base angles be a, b, c and d, each occurs twice. The angle sum in the quadrilateral is 2a + 2b + 2c + 2d = 360°, so a + b + c + d = 180°. The angle at A is d + a, the one at C is b + c. Together they are a + b + c + d = 180°.\n\n**Why does the sum get larger inside?** If D lies inside the circle, you extend AD to the circle and call the point E. The angle ADC is an exterior angle of the triangle DCE. It is larger than the angle at E. At E it would be exactly 180° minus the angle at B. So B + D is larger than 180°. Outside it is the other way round.\n\n**Why does the converse hold because of this?** Through A, B and C there is always exactly one circle if they do not lie on a straight line. D lies inside, outside or on it. Inside the sum would be too large, outside too small. If it is exactly 180°, only one thing is left: D lies **on** the circle. Ruling out all other cases like this is a clean way to prove a converse.\n\n**Why are right angles so useful?** 90° + 90° = 180°. Where two perpendiculars occur in a drawing, there is almost always a cyclic quadrilateral. If the right angles lie on the same side of a line, Thales helps: then too all four points lie on one circle, with this line as its diameter.\n\n**Is there another sign?** Yes. If a line is seen at equal angles from two points on the same side, these points lie on one circle with the ends of the line.\n\n**Model solution: heights in an acute triangle.** “In the acute triangle ABC, E on AC and F on AB are the feet of the heights from B and C. Show that the angle AFE is as large as the angle at C. The angles BEC and BFC are both 90°. By Thales E and F lie on the circle with the diameter BC. So BCEF is a cyclic quadrilateral. The angles at C and at F are opposite each other in it: angle BCE + angle EFB = 180°. F lies on the line AB, so angle AFE + angle EFB = 180° as well. Comparing gives: angle AFE = angle BCE, and that is the angle at C.”\n\nWatch the structure: **first** the circle, **then** the angle. The circle does not occur in the problem. It is the tool that you bring along yourself.'
  },
  formula: {
    intro: {
      de: 'Ein konvexes Viereck ABCD mit den Winkeln α, β, γ, δ ist genau dann ein Sehnenviereck, wenn gilt:',
      zh: '凸四边形 ABCD 的角为 α、β、γ、δ，它内接于圆当且仅当：',
      en: 'A convex quadrilateral ABCD with the angles α, β, γ, δ is cyclic exactly if:'
    },
    eq: 'α + γ = 180°',
    read: {
      de: 'Ein Paar gegenüberliegender Winkel ergibt 180°. Das andere Paar tut es dann auch.',
      zh: '一组对角之和是 180°，另一组也就是 180°。',
      en: 'One pair of opposite angles makes 180°. The other pair then does so too.'
    },
    symbols: [['α, γ', { de: 'Winkel bei A und C', zh: 'A 和 C 处的角', en: 'angles at A and C' }], ['β, δ', { de: 'Winkel bei B und D', zh: 'B 和 D 处的角', en: 'angles at B and D' }]],
    example: { de: 'α = 70°, β = 100°: γ = 110°, δ = 80°.', zh: 'α = 70°，β = 100°：γ = 110°，δ = 80°。', en: 'α = 70°, β = 100°: γ = 110°, δ = 80°.' },
    deeper: {
      de: 'Auch die Längen verraten den Kreis. Der **Satz des Ptolemäus** sagt: Im Sehnenviereck ist das Produkt der Diagonalen gleich der Summe der Produkte gegenüberliegender Seiten. Im Rechteck mit den Seiten a und b wird daraus d · d = a · a + b · b, also Pythagoras. Ptolemäus berechnete damit im 2. Jahrhundert eine Tafel von Sehnenlängen für die Astronomie.',
      zh: '长度也能透露圆的存在。**托勒密定理**说：在圆内接四边形中，两条对角线的乘积等于两组对边乘积之和。对边长为 a 和 b 的长方形，就成为 d × d = a × a + b × b，即勾股定理。托勒密在 2 世纪用它算出天文用的弦长表。',
      en: 'Lengths reveal the circle too. **Ptolemy’s theorem** says: in a cyclic quadrilateral the product of the diagonals is equal to the sum of the products of opposite sides. In the rectangle with the sides a and b this becomes d · d = a · a + b · b, so Pythagoras. In the 2nd century Ptolemy used it to calculate a table of chord lengths for astronomy.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Benachbarte Winkel ergeben 180°.“', zh: '“相邻的角之和是 180°。”', en: '“Neighbouring angles make 180°.”' },
      fix: {
        de: 'Das gilt im Parallelogramm. Im Sehnenviereck sind es die **gegenüberliegenden**.',
        zh: '那是平行四边形。圆内接四边形是**相对**的角。',
        en: 'That holds in a parallelogram. In a cyclic quadrilateral it is the **opposite** ones.'
      }
    },
    {
      claim: {
        de: '„Jedes Viereck hat einen Umkreis, so wie jedes Dreieck.“',
        zh: '“每个四边形都有外接圆，就像三角形。”',
        en: '“Every quadrilateral has a circumcircle, just like every triangle.”'
      },
      fix: {
        de: 'Drei Punkte legen den Kreis schon fest. Der vierte liegt meist daneben.',
        zh: '三点就已确定圆，第四点通常不在上面。',
        en: 'Three points already fix the circle. The fourth is usually beside it.'
      }
    },
    {
      claim: { de: '„In der Zeichnung sieht es nach einem Kreis aus.“', zh: '“图上看起来像在一个圆上。”', en: '“In the drawing it looks like a circle.”' },
      fix: {
        de: 'Nenne die beiden Winkel, die 180° ergeben, oder die zwei rechten Winkel über einer Strecke. Das ist die Begründung.',
        zh: '要指出哪两个角之和是 180°，或者哪条线段上方有两个直角。这才是理由。',
        en: 'Name the two angles that make 180°, or the two right angles over a line. That is the reason.'
      }
    }
  ],
  life: {
    de: '**Vermessung:** Von allen Punkten eines Kreisbogens sieht man zwei Leuchttürme unter demselben Winkel. Kapitäne markierten so früher auf der Karte einen Gefahrenkreis um eine Untiefe.\n\n**Getriebe:** In Gelenkvierecken von Maschinen hängt die mögliche Fläche von den Winkeln ab. Bei festen Seitenlängen ist die Fläche am größten, wenn die vier Ecken auf einem Kreis liegen.\n\n**Zum Ausprobieren:** Zeichne einen Kreis mit einem Teller, wähle vier Punkte am Rand und miss alle Winkel. Schneide danach zwei gegenüberliegende Ecken ab und lege sie aneinander: Es entsteht eine gerade Linie.\n\n**Aufgabe zum Weiterdenken:** Welche Trapeze sind Sehnenvierecke? Benutze, dass im Trapez die zwei Winkel an einem **Schenkel** zusammen 180° ergeben, und vergleiche mit dem Satz dieser Seite.',
    zh: '**测量：** 从一段圆弧上的任何一点看两座灯塔，视角都相同。过去的船长就这样在海图上画出浅滩周围的危险圆。\n\n**连杆机构：** 机器中的四杆机构，其面积取决于角度。边长固定时，四个顶点共圆时面积最大。\n\n**动手试试：** 用盘子画一个圆，在边上取四点，量出所有的角。然后剪下两个相对的角拼在一起：正好成一条直线。\n\n**思考题：** 哪些梯形是圆内接四边形？利用梯形同一条**腰**两端的角之和是 180°，再与本页的定理比较。',
    en: '**Surveying:** from all points of an arc two lighthouses are seen at the same angle. In the past captains marked a danger circle around a shoal on the chart in this way.\n\n**Linkages:** in four-bar linkages of machines the possible area depends on the angles. With fixed side lengths the area is largest when the four corners lie on one circle.\n\n**Try it out:** draw a circle with a plate, choose four points on the edge and measure all angles. Then cut off two opposite corners and put them together: a straight line arises.\n\n**A problem to think about:** which trapeziums are cyclic quadrilaterals? Use that in a trapezium the two angles at one **leg** make 180° together, and compare with the theorem on this page.'
  },
  quiz: [
    {
      q: {
        de: 'In einem Sehnenviereck ist der Winkel bei A doppelt so groß wie der bei C. Wie groß ist er?',
        zh: '圆内接四边形中，A 处的角是 C 处的两倍。A 处的角是多少？',
        en: 'In a cyclic quadrilateral the angle at A is twice as large as the one at C. How large is it?'
      },
      options: [{ de: '90°', zh: '90°', en: '90°' }, { de: '60°', zh: '60°', en: '60°' }, { de: '120°', zh: '120°', en: '120°' }],
      answer: 2,
      explain: {
        de: 'Drei gleiche Teile von 180° sind je 60°, A hat zwei davon.',
        zh: '180° 分成三份，每份 60°，A 占两份。',
        en: 'Three equal parts of 180° are 60° each, A has two of them.'
      }
    },
    {
      q: {
        de: 'ABCD ist ein Sehnenviereck. Die Seite AB wird über B hinaus bis E verlängert. Welchem Winkel ist der Winkel CBE gleich?',
        zh: 'ABCD 是圆内接四边形。把边 AB 从 B 延长到 E。角 CBE 等于哪个角？',
        en: 'ABCD is a cyclic quadrilateral. The side AB is extended beyond B to E. Which angle is the angle CBE equal to?'
      },
      options: [
        { de: 'dem Winkel bei A', zh: 'A 处的角', en: 'the angle at A' },
        { de: 'dem Winkel bei D', zh: 'D 处的角', en: 'the angle at D' },
        { de: 'dem Winkel bei C', zh: 'C 处的角', en: 'the angle at C' }
      ],
      answer: 1,
      explain: { de: 'CBE = 180° − Winkel bei B, und das ist der Winkel bei D.', zh: 'CBE = 180° − B 处的角，正好是 D 处的角。', en: 'CBE = 180° − angle at B, and that is the angle at D.' }
    },
    {
      q: {
        de: 'Von einem Punkt P im Inneren des Winkels bei A fällt man Lote auf beide Schenkel, mit den Fußpunkten E und F. Was ist AEPF **immer**?',
        zh: '从 A 角内部一点 P 向两边作垂线，垂足为 E 和 F。AEPF **总是**什么？',
        en: 'From a point P inside the angle at A perpendiculars are dropped onto both arms, with the feet E and F. What is AEPF **always**?'
      },
      options: [
        { de: 'ein Sehnenviereck', zh: '圆内接四边形', en: 'a cyclic quadrilateral' },
        { de: 'ein Quadrat', zh: '正方形', en: 'a square' },
        { de: 'ein Parallelogramm', zh: '平行四边形', en: 'a parallelogram' }
      ],
      answer: 0,
      explain: {
        de: 'Bei E und F sind rechte Winkel, und sie liegen sich gegenüber.',
        zh: 'E 和 F 处都是直角，并且相对。',
        en: 'There are right angles at E and F, and they are opposite each other.'
      }
    }
  ],
  ledger: [
    { v: 180, calc: () => 360 / 2, note: '' },
    { v: 110, calc: () => 180 - 70, note: '' },
    { v: 80, calc: () => 180 - 100, note: '' },
    { v: 60, calc: () => 180 / 3, note: '' },
    { v: 120, calc: () => 60 * 2, note: '' },
    { v: 90, calc: () => 180 / 2, note: '' }
  ]
});
