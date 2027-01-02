/* MK-C11 · Wissen: Die Potenz eines Punktes: ein Produkt, das nicht wackelt */
Lab.deep({
  id: 'MK-C11',
  lead: {
    de: 'Dreht man eine Gerade um einen festen Punkt, ändern sich beide Abschnitte bis zum Kreis. Ihr Produkt bleibt stehen. Damit lassen sich Radien, Tangenten und sogar die Sichtweite am Meer berechnen.',
    zh: '让直线绕定点转动，到圆的两段都在变，乘积却不变。用它能算半径、切线，甚至海边的可见距离。',
    en: 'If you turn a line around a fixed point, both pieces up to the circle change. Their product stands still. With it you can calculate radii, tangents and even how far you can see at the seaside.'
  },
  seen: {
    de: '<table><tr><th>Radius</th><th>Abstand MP</th><th>Lage von P</th><th>PA · PB</th></tr><tr><td>5</td><td>3</td><td>innen</td><td>25 − 9 = 16</td></tr><tr><td>5</td><td>4</td><td>innen</td><td>25 − 16 = 9</td></tr><tr><td>5</td><td>5</td><td>auf dem Kreis</td><td>0</td></tr><tr><td>5</td><td>7</td><td>außen</td><td>49 − 25 = 24</td></tr></table>',
    zh: '<table><tr><th>半径</th><th>距离 MP</th><th>P 的位置</th><th>PA × PB</th></tr><tr><td>5</td><td>3</td><td>圆内</td><td>25 − 9 = 16</td></tr><tr><td>5</td><td>4</td><td>圆内</td><td>25 − 16 = 9</td></tr><tr><td>5</td><td>5</td><td>圆上</td><td>0</td></tr><tr><td>5</td><td>7</td><td>圆外</td><td>49 − 25 = 24</td></tr></table>',
    en: '<table><tr><th>radius</th><th>distance MP</th><th>position of P</th><th>PA · PB</th></tr><tr><td>5</td><td>3</td><td>inside</td><td>25 − 9 = 16</td></tr><tr><td>5</td><td>4</td><td>inside</td><td>25 − 16 = 9</td></tr><tr><td>5</td><td>5</td><td>on the circle</td><td>0</td></tr><tr><td>5</td><td>7</td><td>outside</td><td>49 − 25 = 24</td></tr></table>'
  },
  why: {
    de: '**Warum entstehen ähnliche Dreiecke?** Zwei Sehnen AB und CD schneiden sich in P. Verbinde A mit C und B mit D. Die Winkel bei A und bei D stehen über demselben Bogen von B nach C, also sind sie gleich. Die Winkel bei P sind gleich, weil sie Scheitelwinkel sind. Zwei gleiche Winkel genügen: Die Dreiecke PAC und PDB haben dieselbe Form.\n\n**Wie wird daraus ein Produkt?** In ähnlichen Dreiecken sind entsprechende Seiten im selben Verhältnis. PA gehört zu PD, und PC gehört zu PB. Also ist PA : PD = PC : PB. Über Kreuz multipliziert steht da PA · PB = PC · PD. Jede zweite Sehne liefert dasselbe Produkt wie die erste, also haben **alle** Sehnen durch P dasselbe.\n\n**Wie groß ist das Produkt?** Weil es für alle Sehnen gleich ist, darf man sich die bequemste aussuchen: den Durchmesser. Mit dem Radius r und dem Abstand d = MP sind seine Stücke r − d und r + d. Das Produkt ist (r − d) · (r + d) = r · r − d · d. Das ist die dritte binomische Formel.\n\n**Was ändert sich, wenn P außen liegt?** Die Dreiecke PAC und PDB gibt es auch dort. Den Winkel bei P haben sie nun gemeinsam. ABDC ist ein Sehnenviereck, daher ist der Winkel PAC gleich dem Winkel PDB. Der Rest bleibt Wort für Wort. Auf der Geraden durch M sind die Stücke d − r und d + r, also ist das Produkt d · d − r · r.\n\n**Was passiert bei der Tangente?** Dreht man die Gerade nach außen, rücken A und B zusammen. Im Grenzfall treffen sie sich im Berührpunkt T, und aus PA · PB wird PT · PT. Man kann das auch ohne Grenzfall sehen: Der Radius MT steht senkrecht auf der Tangente. Pythagoras im Dreieck PTM liefert PT · PT = d · d − r · r. Das ist derselbe Wert.\n\n**Wozu dient die Umkehrung?** Schneiden sich zwei Strecken AB und CD in P, und gilt PA · PB = PC · PD, so liegen A, B, C und D auf einem Kreis. Denn der Kreis durch A, B und C trifft die Gerade CP in einem zweiten Punkt E. Für ihn gilt PC · PE = PA · PB, also PE = PD. Auf dem Strahl ist E deshalb derselbe Punkt wie D. So findet man einen Kreis ganz ohne Winkel, nur durch Messen von vier Längen.\n\n**Musterlösung: zwei Kreise, gleiche Tangenten.** „Zwei Kreise schneiden sich in X und Y. P liegt auf der Geraden XY, aber außerhalb beider Kreise. Von P geht eine Tangente an den ersten Kreis mit dem Berührpunkt S und eine an den zweiten mit dem Berührpunkt T. Zeige PS = PT. Die Gerade XY schneidet den ersten Kreis in X und Y. Der Satz liefert PS · PS = PX · PY. Dieselbe Gerade schneidet den zweiten Kreis ebenfalls in X und Y, also ist PT · PT = PX · PY. Damit ist PS · PS = PT · PT. Längen sind positiv, also PS = PT.“\n\nDer Trick besteht darin, dass die gemeinsame Gerade zu beiden Kreisen gehört. Radien und Mittelpunkte kommen gar nicht vor, und über sie weiß man auch nichts.',
    zh: '**为什么会出现相似三角形？** 两条弦 AB 和 CD 交于 P。连接 A 与 C、B 与 D。A 处与 D 处的角对着同一段弧 BC，所以相等。P 处的角是对顶角，也相等。有两个角相等就够了：三角形 PAC 与 PDB 形状相同。\n\n**怎样得到乘积？** 相似三角形的对应边成比例。PA 对应 PD，PC 对应 PB，所以 PA : PD = PC : PB。交叉相乘得 PA × PB = PC × PD。每条别的弦都给出与第一条相同的乘积，所以过 P 的**所有**弦乘积都相同。\n\n**乘积是多少？** 既然对所有弦都一样，就可以挑最方便的：直径。设半径为 r，距离 d = MP，直径被分成 r − d 和 r + d。乘积是 (r − d) × (r + d) = r × r − d × d，这就是平方差公式。\n\n**P 在圆外时有什么变化？** 三角形 PAC 和 PDB 依然存在，现在 P 处的角是它们的公共角。ABDC 是圆内接四边形，所以角 PAC 等于角 PDB。其余的话一字不改。在过 M 的直线上，两段是 d − r 和 d + r，乘积就是 d × d − r × r。\n\n**切线时会怎样？** 把直线向外转，A 和 B 逐渐靠拢。在极限情形，它们在切点 T 重合，PA × PB 就变成 PT × PT。不用极限也能看出来：半径 MT 垂直于切线。在三角形 PTM 中用勾股定理，得 PT × PT = d × d − r × r，正是同一个值。\n\n**逆命题有什么用？** 如果线段 AB 和 CD 交于 P，并且 PA × PB = PC × PD，那么 A、B、C、D 共圆。因为过 A、B、C 的圆与直线 CP 还有第二个交点 E，它满足 PC × PE = PA × PB，所以 PE = PD。在这条射线上，E 与 D 就是同一点。这样完全不用角，只量四个长度就能发现圆。\n\n**标准解答：两个圆，相等的切线。** “两圆交于 X 和 Y。P 在直线 XY 上，且在两圆之外。从 P 向第一个圆作切线，切点为 S；向第二个圆作切线，切点为 T。证明 PS = PT。直线 XY 与第一个圆交于 X 和 Y，由定理 PS × PS = PX × PY。同一条直线与第二个圆也交于 X 和 Y，所以 PT × PT = PX × PY。于是 PS × PS = PT × PT。长度是正的，所以 PS = PT。”\n\n窍门在于，这条公共的直线同时属于两个圆。半径和圆心根本没有出现，题目也没有给出它们的任何信息。',
    en: '**Why do similar triangles arise?** Two chords AB and CD cross at P. Join A to C and B to D. The angles at A and at D stand over the same arc from B to C, so they are equal. The angles at P are equal because they are vertically opposite. Two equal angles are enough: the triangles PAC and PDB have the same shape.\n\n**How does this become a product?** In similar triangles corresponding sides are in the same ratio. PA belongs to PD, and PC belongs to PB. So PA : PD = PC : PB. Multiplied crosswise this reads PA · PB = PC · PD. Every second chord gives the same product as the first, so **all** chords through P have the same one.\n\n**How large is the product?** Because it is the same for all chords, you may choose the most convenient one: the diameter. With the radius r and the distance d = MP its pieces are r − d and r + d. The product is (r − d) · (r + d) = r · r − d · d. This is the difference of two squares.\n\n**What changes if P lies outside?** The triangles PAC and PDB exist there too. Now they share the angle at P. ABDC is a cyclic quadrilateral, so the angle PAC is equal to the angle PDB. The rest stays word for word. On the line through M the pieces are d − r and d + r, so the product is d · d − r · r.\n\n**What happens with the tangent?** If you turn the line outwards, A and B move together. In the limiting case they meet at the point of contact T, and PA · PB becomes PT · PT. You can also see this without a limiting case: the radius MT is at right angles to the tangent. Pythagoras in the triangle PTM gives PT · PT = d · d − r · r. That is the same value.\n\n**What is the converse good for?** If two line segments AB and CD cross at P, and PA · PB = PC · PD holds, then A, B, C and D lie on one circle. For the circle through A, B and C meets the line CP at a second point E. For it PC · PE = PA · PB holds, so PE = PD. On the ray E is therefore the same point as D. In this way you find a circle without any angles, just by measuring four lengths.\n\n**Model solution: two circles, equal tangents.** “Two circles cross at X and Y. P lies on the line XY, but outside both circles. From P a tangent goes to the first circle with the point of contact S and one to the second with the point of contact T. Show PS = PT. The line XY cuts the first circle at X and Y. The theorem gives PS · PS = PX · PY. The same line also cuts the second circle at X and Y, so PT · PT = PX · PY. Hence PS · PS = PT · PT. Lengths are positive, so PS = PT.”\n\nThe trick is that the common line belongs to both circles. Radii and centres do not occur at all, and nothing is known about them either.'
  },
  formula: {
    intro: {
      de: 'P liegt im Kreis mit Mittelpunkt M und Radius r, d ist der Abstand MP:',
      zh: 'P 在以 M 为圆心、r 为半径的圆内，d 是距离 MP：',
      en: 'P lies inside the circle with centre M and radius r, d is the distance MP:'
    },
    eq: { de: 'PA · PB = r² − d²', zh: 'PA × PB = r² − d²', en: 'PA · PB = r² − d²' },
    read: {
      de: 'Das Produkt der Abschnitte hängt nur von P ab, nicht von der Sehne. Außerhalb steht d² − r².',
      zh: '两段的乘积只与 P 有关，与弦无关。在圆外则是 d² − r²。',
      en: 'The product of the pieces depends only on P, not on the chord. Outside it is d² − r².'
    },
    symbols: [
      ['PA, PB', { de: 'Abschnitte der Sehne', zh: '弦的两段', en: 'pieces of the chord' }],
      ['r', { de: 'Radius', zh: '半径', en: 'radius' }],
      ['d', { de: 'Abstand von P zur Mitte', zh: 'P 到圆心的距离', en: 'distance of P from the centre' }]
    ],
    example: { de: 'r = 5, d = 3: PA · PB = 25 − 9 = 16.', zh: 'r = 5，d = 3：PA × PB = 25 − 9 = 16。', en: 'r = 5, d = 3: PA · PB = 25 − 9 = 16.' },
    deeper: {
      de: 'Die Zahl d² − r² heißt **Potenz** des Punktes P, innen ist sie negativ. Der Name geht auf Jakob Steiner im 19. Jahrhundert zurück, der Satz selbst steht schon bei Euklid. Alle Punkte mit gleicher Potenz zu zwei Kreisen mit verschiedenen Mittelpunkten liegen auf einer **Geraden**. Schneiden sich die Kreise, ist es die Gerade durch die Schnittpunkte. Bei drei Kreisen mit Mittelpunkten, die nicht auf einer Geraden liegen, treffen sich die drei Geraden in einem Punkt.',
      zh: '数 d² − r² 叫做点 P 的**幂**，在圆内是负数。这个名称来自 19 世纪的雅各布·施泰纳，定理本身早在欧几里得那里就有。对两个不同心的圆幂相等的所有点在一条**直线**上。如果两圆相交，它就是过两交点的直线。三个圆的圆心不共线时，三条这样的直线交于一点。',
      en: 'The number d² − r² is called the **power** of the point P; inside it is negative. The name goes back to Jakob Steiner in the 19th century, the theorem itself is already in Euclid. All points with equal power with respect to two circles with different centres lie on a **straight line**. If the circles cross, it is the line through the points where they cross. With three circles whose centres are not on one line, the three lines meet at one point.'
    }
  },
  mistakes: [
    {
      claim: { de: '„PA + PB ist immer gleich.“', zh: '“PA + PB 总是一样。”', en: '“PA + PB is always the same.”' },
      fix: {
        de: 'Gleich bleibt das Produkt. Bei d = 3 ist die Summe 10 für den Durchmesser, aber nur 8 für die Sehne senkrecht dazu.',
        zh: '不变的是乘积。d = 3 时，直径的和是 10，而与它垂直的弦只有 8。',
        en: 'The product stays the same. For d = 3 the sum is 10 for the diameter but only 8 for the chord at right angles to it.'
      }
    },
    {
      claim: { de: '„Außen ist das Produkt PA mal AB.“', zh: '“圆外的乘积是 PA 乘 AB。”', en: '“Outside, the product is PA times AB.”' },
      fix: {
        de: 'Beide Strecken beginnen bei P: PA mal PB. PB reicht bis zum **zweiten** Schnittpunkt.',
        zh: '两条线段都从 P 开始：PA 乘 PB。PB 一直到**第二个**交点。',
        en: 'Both lines start at P: PA times PB. PB reaches to the **second** intersection.'
      }
    },
    {
      claim: { de: '„Für die Tangente gilt PT = d − r.“', zh: '“切线长 PT = d − r。”', en: '“For the tangent PT = d − r holds.”' },
      fix: {
        de: 'd − r ist der kürzeste Weg zum Kreis. Für die Tangente gilt PT · PT = d · d − r · r.',
        zh: 'd − r 是到圆的最短距离。切线满足 PT × PT = d × d − r × r。',
        en: 'd − r is the shortest way to the circle. For the tangent PT · PT = d · d − r · r holds.'
      }
    }
  ],
  life: {
    de: '**Radius aus einer Scherbe:** Ein Brückenbogen ist Teil eines Kreises. Er überspannt 12 m und ist in der Mitte 2 m hoch. Die Mitte der Spannweite ist P: 6 · 6 = 2 · x, also x = 18 m. Der Durchmesser ist 2 + 18 = 20 m, der Radius 10 m. So bestimmen Archäologen auch die Größe eines Tellers aus einem Bruchstück.\n\n**Wie weit siehst du am Meer?** Deine Augen sind 2 m über dem Wasser, die Erde hat rund 12 742 km Durchmesser. Der Blick zum Horizont ist eine Tangente: PT · PT = 2 m · 12 742 002 m. Das ergibt PT ≈ 5 km. Die Luft lenkt Licht etwas ab, darum sieht man in Wirklichkeit ein wenig weiter.\n\n**Zum Ausprobieren:** Zeichne einen großen Kreis, wähle einen Punkt P und ziehe fünf Sehnen hindurch. Miss die Abschnitte auf Millimeter und vergleiche die Produkte. Kleine Abweichungen kommen vom Messen.\n\n**Aufgabe zum Weiterdenken:** Zwei Kreise schneiden sich in X und Y. Eine Gerade berührt beide Kreise, in S und in T. Zeige, dass die Gerade XY die Strecke ST genau **halbiert**. Tipp: Wende den Satz auf den Punkt an, in dem sich beide Geraden treffen.',
    zh: '**由碎片求半径：** 一座桥拱是圆的一部分，跨度 12 m，中间高 2 m。跨度的中点是 P：6 × 6 = 2 × x，所以 x = 18 m。直径是 2 + 18 = 20 m，半径 10 m。考古学家也这样由碎片求盘子的大小。\n\n**在海边能看多远？** 眼睛高出水面 2 m，地球直径约 12 742 km。望向地平线的视线是切线：PT × PT = 2 m × 12 742 002 m，得 PT ≈ 5 km。空气会使光线略微弯曲，所以实际上能看得稍远一点。\n\n**动手试试：** 画一个大圆，取一点 P，过它画五条弦。把各段量到毫米，比较乘积。小的偏差来自测量。\n\n**思考题：** 两圆交于 X 和 Y。一条直线与两圆都相切，切点是 S 和 T。证明直线 XY 正好**平分**线段 ST。提示：对两条直线的交点应用定理。',
    en: '**Radius from a fragment:** the arch of a bridge is part of a circle. It spans 12 m and is 2 m high in the middle. The middle of the span is P: 6 · 6 = 2 · x, so x = 18 m. The diameter is 2 + 18 = 20 m, the radius 10 m. Archaeologists also find the size of a plate from a fragment in this way.\n\n**How far can you see at the seaside?** Your eyes are 2 m above the water, the Earth has a diameter of about 12 742 km. The view to the horizon is a tangent: PT · PT = 2 m · 12 742 002 m. This gives PT ≈ 5 km. The air bends light a little, so in reality you see slightly farther.\n\n**Try it out:** draw a large circle, choose a point P and draw five chords through it. Measure the pieces to the millimetre and compare the products. Small deviations come from measuring.\n\n**A problem to think about:** two circles cross at X and Y. A line touches both circles, at S and at T. Show that the line XY exactly **bisects** the segment ST. Hint: apply the theorem to the point where the two lines meet.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Kreisbogen überspannt 16 cm und ist in der Mitte 4 cm hoch. Wie groß ist der Radius?',
        zh: '一段圆弧跨度 16 cm，中间高 4 cm。半径是多少？',
        en: 'An arc spans 16 cm and is 4 cm high in the middle. How large is the radius?'
      },
      options: [{ de: '16 cm', zh: '16 cm', en: '16 cm' }, { de: '10 cm', zh: '10 cm', en: '10 cm' }, { de: '20 cm', zh: '20 cm', en: '20 cm' }],
      answer: 1,
      explain: { de: '8 · 8 = 4 · x, x = 16, Durchmesser 20, Radius 10.', zh: '8 × 8 = 4 × x，x = 16，直径 20，半径 10。', en: '8 · 8 = 4 · x, x = 16, diameter 20, radius 10.' }
    },
    {
      q: {
        de: 'P hat den Abstand 13 cm von der Mitte eines Kreises mit Radius 5 cm. Wie lang ist die Tangentenstrecke von P?',
        zh: 'P 到圆心 13 cm，圆半径 5 cm。从 P 到切点的切线长是多少？',
        en: 'P is 13 cm away from the centre of a circle with radius 5 cm. How long is the tangent from P?'
      },
      options: [{ de: '12 cm', zh: '12 cm', en: '12 cm' }, { de: '8 cm', zh: '8 cm', en: '8 cm' }, { de: '18 cm', zh: '18 cm', en: '18 cm' }],
      answer: 0,
      explain: { de: '169 − 25 = 144 = 12 · 12.', zh: '169 − 25 = 144 = 12 × 12。', en: '169 − 25 = 144 = 12 · 12.' }
    },
    {
      q: {
        de: 'In einem Kreis mit Radius 5 ist das Produkt für den Punkt P innen gleich 16. Kann eine Sehne durch P den Abschnitt PA = 1 haben?',
        zh: '半径为 5 的圆内有一点 P，乘积是 16。过 P 的弦能有一段 PA = 1 吗？',
        en: 'In a circle with radius 5 the product for the point P inside is 16. Can a chord through P have the piece PA = 1?'
      },
      options: [
        { de: 'ja, dann ist PB = 16', zh: '能，这时 PB = 16', en: 'yes, then PB = 16' },
        { de: 'ja, aber nur beim Durchmesser', zh: '能，但只在直径上', en: 'yes, but only with the diameter' },
        { de: 'nein, die Sehne wäre zu lang', zh: '不能，弦会太长', en: 'no, the chord would be too long' }
      ],
      answer: 2,
      explain: { de: '1 + 16 = 17 ist länger als der Durchmesser 10.', zh: '1 + 16 = 17，比直径 10 还长。', en: '1 + 16 = 17 is longer than the diameter 10.' }
    }
  ],
  ledger: [
    { v: 16, calc: () => 25 - 9, note: '' },
    { v: 9, calc: () => 25 - 16, note: '' },
    { v: 24, calc: () => 49 - 25, note: '' },
    { v: 18, calc: () => 36 / 2, note: '' },
    { v: 20, calc: () => 2 + 18, note: '' },
    { v: 10, calc: () => (64 / 4 + 4) / 2, note: '' },
    { v: 5, calc: () => Math.sqrt(2 * 12742002) / 1000, note: '' },
    { v: 12, calc: () => Math.sqrt(169 - 25), note: '' },
    { v: 8, calc: () => 2 * 4, note: '' },
    { v: 17, calc: () => 1 + 16, note: '' }
  ]
});
