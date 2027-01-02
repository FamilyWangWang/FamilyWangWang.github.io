/* MK-C10 · Wissen: Winkelhalbierende: zwei Blicke auf dieselbe Fläche */
Lab.deep({
  id: 'MK-C10',
  lead: {
    de: 'Halbiert man einen Winkel, wird die Seite gegenüber meistens nicht halbiert. Sie wird im Verhältnis der beiden anderen Seiten geteilt, und der Beweis ist reine Flächenrechnung.',
    zh: '平分一个角，对边通常并不被平分，而是按另外两边的比来分。证明纯粹是算面积。',
    en: 'If you halve an angle, the side opposite is usually not halved. It is divided in the ratio of the other two sides, and the proof is pure calculation with areas.'
  },
  seen: {
    de: '<table><tr><th>AB</th><th>AC</th><th>BC</th><th>BD</th><th>DC</th><th>BD : DC</th></tr><tr><td>6</td><td>3</td><td>6</td><td>4</td><td>2</td><td>2 : 1</td></tr><tr><td>10</td><td>6</td><td>8</td><td>5</td><td>3</td><td>5 : 3</td></tr><tr><td>5</td><td>5</td><td>6</td><td>3</td><td>3</td><td>1 : 1</td></tr><tr><td>4</td><td>8</td><td>9</td><td>3</td><td>6</td><td>1 : 2</td></tr></table>',
    zh: '<table><tr><th>AB</th><th>AC</th><th>BC</th><th>BD</th><th>DC</th><th>BD : DC</th></tr><tr><td>6</td><td>3</td><td>6</td><td>4</td><td>2</td><td>2 : 1</td></tr><tr><td>10</td><td>6</td><td>8</td><td>5</td><td>3</td><td>5 : 3</td></tr><tr><td>5</td><td>5</td><td>6</td><td>3</td><td>3</td><td>1 : 1</td></tr><tr><td>4</td><td>8</td><td>9</td><td>3</td><td>6</td><td>1 : 2</td></tr></table>',
    en: '<table><tr><th>AB</th><th>AC</th><th>BC</th><th>BD</th><th>DC</th><th>BD : DC</th></tr><tr><td>6</td><td>3</td><td>6</td><td>4</td><td>2</td><td>2 : 1</td></tr><tr><td>10</td><td>6</td><td>8</td><td>5</td><td>3</td><td>5 : 3</td></tr><tr><td>5</td><td>5</td><td>6</td><td>3</td><td>3</td><td>1 : 1</td></tr><tr><td>4</td><td>8</td><td>9</td><td>3</td><td>6</td><td>1 : 2</td></tr></table>'
  },
  why: {
    de: '**Warum haben alle Punkte der Winkelhalbierenden gleichen Abstand zu den Schenkeln?** Die Winkelhalbierende ist die Symmetrieachse des Winkels. Beim Umklappen fällt der eine Schenkel auf den anderen. Das Lot von D auf AB fällt dabei auf das Lot von D auf AC. Beide sind also gleich lang. Nennen wir diese Länge d.\n\n**Erster Blick auf die Flächen.** Das Dreieck ABD hat die Grundseite AB und dazu die Höhe d. Seine Fläche ist AB · d : 2. Das Dreieck ADC hat die Grundseite AC und die Höhe d, also AC · d : 2. Im Verhältnis kürzen sich d und die 2 weg: ABD : ADC = AB : AC.\n\n**Zweiter Blick.** Jetzt nehmen wir BD und DC als Grundseiten. Beide liegen auf der Geraden BC, und beide Dreiecke haben die Spitze A. Ihre Höhe ist dieselbe. Also ist ABD : ADC = BD : DC.\n\n**Zusammen:** Dieselben zwei Flächen, zweimal verglichen. Darum muss BD : DC = AB : AC sein. Der Beweis ist ein Musterbeispiel für doppeltes Zählen in der Geometrie.\n\n**Warum ändert der Winkel bei A nichts am Verhältnis?** Öffnet man den Winkel, wird BC länger, und beide Stücke wachsen. In den Beweis geht der Winkel aber nirgends ein, nur dass er halbiert wird. Solange AB und AC gleich bleiben, bleibt auch das Verhältnis gleich.\n\n**Wie berechnet man BD und DC?** Denke an das Verteilen nach Anteilen. Bei AB = 10 und AC = 6 zerlegt man BC in 10 + 6 = 16 gleiche Teile. Ist BC = 8, so ist ein Teil 0,5 lang. BD bekommt 10 Teile, das sind 5, und DC bekommt 6 Teile, das sind 3.\n\n**Gilt auch die Umkehrung?** Ja. Angenommen, ein Punkt E auf BC teilt die Seite im Verhältnis AB : AC. Die Winkelhalbierende trifft BC in einem Punkt D, der sie im selben Verhältnis teilt. Auf einer Strecke gibt es für jedes Verhältnis nur **einen** Teilpunkt zwischen den Enden. Also sind E und D derselbe Punkt, und AE ist die Winkelhalbierende.\n\n**Warum treffen sich alle drei Winkelhalbierenden in einem Punkt?** Nimm den Schnittpunkt I der Halbierenden von A und B. Er ist von AB und AC gleich weit entfernt, und ebenso von AB und BC. Also ist er auch von AC und BC gleich weit entfernt. Damit liegt er auf der Halbierenden von C. Der Kreis um I mit diesem Abstand berührt alle drei Seiten, das ist der **Inkreis**.\n\n**Musterlösung: der Inkreismittelpunkt.** „Im Dreieck ABC ist AB = 6, AC = 4 und BC = 5. Die Winkelhalbierende von A trifft BC in D, und die Winkelhalbierende von B trifft AD in I. In welchem Verhältnis teilt I die Strecke AD? Zuerst bestimmen wir BD. Es gilt BD : DC = 6 : 4, und BC = 5 wird in 10 Teile zerlegt. Also ist BD = 6 · 0,5 = 3. Nun betrachten wir das Dreieck ABD. In ihm ist BI die Halbierende des Winkels bei B. Der Satz liefert AI : ID = AB : BD = 6 : 3 = 2 : 1.“\n\nDer Satz wurde zweimal benutzt, in zwei verschiedenen Dreiecken. Das ist typisch: Nach dem ersten Schritt entsteht eine neue Figur, in der dasselbe Werkzeug wieder passt. Beim Aufschreiben muss man jedes Mal sagen, in **welchem** Dreieck man gerade arbeitet.\n\n**Warum ist das nicht der Schwerpunkt?** Auch dort kommt 2 : 1 vor, aber bei den Seitenhalbierenden und in jedem Dreieck. Hier hängt das Verhältnis von den Seiten ab: Es ist allgemein (AB + AC) : BC, und 10 : 5 ergibt zufällig 2 : 1.',
    zh: '**为什么角平分线上的点到两边距离相等？** 角平分线是角的对称轴。沿它翻折，一边落到另一边上。从 D 到 AB 的垂线就落到从 D 到 AC 的垂线上，所以两条一样长。设这个长度为 d。\n\n**第一次看面积。** 三角形 ABD 以 AB 为底，高是 d，面积是 AB × d ÷ 2。三角形 ADC 以 AC 为底，高是 d，面积是 AC × d ÷ 2。求比时 d 和 2 都约掉：ABD : ADC = AB : AC。\n\n**第二次看面积。** 现在以 BD 和 DC 为底。它们都在直线 BC 上，两个三角形的顶点都是 A，高相同。所以 ABD : ADC = BD : DC。\n\n**合起来：** 同样的两块面积，比较了两次，所以必有 BD : DC = AB : AC。这个证明是几何中算两次的典范。\n\n**为什么 A 处的角不影响比值？** 角张大，BC 就变长，两段都增加。但证明中没有用到角的大小，只用到它被平分。只要 AB 和 AC 不变，比值就不变。\n\n**怎样计算 BD 和 DC？** 想一想按比分配。AB = 10，AC = 6，就把 BC 分成 10 + 6 = 16 份。如果 BC = 8，每份长 0.5。BD 得 10 份，即 5；DC 得 6 份，即 3。\n\n**逆命题也成立吗？** 成立。假设 BC 上一点 E 按 AB : AC 分这条边。角平分线交 BC 于 D，也按同样的比分。在一条线段的两端之间，每个比只对应**一个**分点。所以 E 与 D 是同一点，AE 就是角平分线。\n\n**为什么三条角平分线交于一点？** 取 A 与 B 的角平分线的交点 I。它到 AB 与 AC 的距离相等，到 AB 与 BC 的距离也相等，所以到 AC 与 BC 的距离也相等。因此它在 C 的角平分线上。以 I 为圆心、以这个距离为半径的圆与三边都相切，这就是**内切圆**。\n\n**标准解答：内心。** “三角形 ABC 中，AB = 6，AC = 4，BC = 5。A 的角平分线交 BC 于 D，B 的角平分线交 AD 于 I。I 按什么比分线段 AD？先求 BD。BD : DC = 6 : 4，把 BC = 5 分成 10 份，所以 BD = 6 × 0.5 = 3。再看三角形 ABD，其中 BI 平分 B 处的角。由定理，AI : ID = AB : BD = 6 : 3 = 2 : 1。”\n\n定理用了两次，在两个不同的三角形中。这很典型：第一步之后出现新的图形，同样的工具又能用上。书写时每次都要说清楚是在**哪个**三角形里。\n\n**为什么这不是重心？** 重心也出现 2 : 1，但那是中线，而且对每个三角形都成立。这里的比取决于边：一般是 (AB + AC) : BC，而 10 : 5 碰巧等于 2 : 1。',
    en: '**Why do all points of the angle bisector have equal distance from the arms?** The angle bisector is the axis of symmetry of the angle. In folding, one arm falls onto the other. The perpendicular from D to AB falls onto the perpendicular from D to AC. So both are equally long. Let us call this length d.\n\n**First look at the areas.** The triangle ABD has the base AB and the height d belonging to it. Its area is AB · d : 2. The triangle ADC has the base AC and the height d, so AC · d : 2. In the ratio d and the 2 cancel out: ABD : ADC = AB : AC.\n\n**Second look.** Now we take BD and DC as the bases. Both lie on the line BC, and both triangles have the tip A. Their height is the same. So ABD : ADC = BD : DC.\n\n**Together:** the same two areas, compared twice. Therefore BD : DC = AB : AC has to hold. The proof is a prime example of double counting in geometry.\n\n**Why does the angle at A not change the ratio?** If you open the angle, BC gets longer and both pieces grow. But the angle does not enter the proof anywhere, only that it is halved. As long as AB and AC stay the same, the ratio stays the same.\n\n**How do you calculate BD and DC?** Think of sharing by parts. With AB = 10 and AC = 6 you divide BC into 10 + 6 = 16 equal parts. If BC = 8, one part is 0.5 long. BD gets 10 parts, that is 5, and DC gets 6 parts, that is 3.\n\n**Does the converse hold as well?** Yes. Suppose a point E on BC divides the side in the ratio AB : AC. The angle bisector meets BC at a point D that divides it in the same ratio. On a line there is only **one** dividing point between the ends for every ratio. So E and D are the same point, and AE is the angle bisector.\n\n**Why do all three angle bisectors meet at one point?** Take the point I where the bisectors of A and B cross. It is equally far from AB and AC, and also from AB and BC. So it is equally far from AC and BC as well. Hence it lies on the bisector of C. The circle around I with this distance touches all three sides; this is the **incircle**.\n\n**Model solution: the incentre.** “In the triangle ABC, AB = 6, AC = 4 and BC = 5. The bisector of the angle at A meets BC at D, and the bisector of the angle at B meets AD at I. In which ratio does I divide the line AD? First we find BD. BD : DC = 6 : 4, and BC = 5 is divided into 10 parts. So BD = 6 · 0.5 = 3. Now we look at the triangle ABD. In it BI is the bisector of the angle at B. The theorem gives AI : ID = AB : BD = 6 : 3 = 2 : 1.”\n\nThe theorem was used twice, in two different triangles. That is typical: after the first step a new figure arises in which the same tool fits again. In writing it down you have to say every time in **which** triangle you are working.\n\n**Why is this not the centroid?** There 2 : 1 occurs too, but with the medians and in every triangle. Here the ratio depends on the sides: in general it is (AB + AC) : BC, and 10 : 5 happens to give 2 : 1.'
  },
  formula: {
    intro: { de: 'AD halbiert den Winkel bei A, und D liegt auf BC:', zh: 'AD 平分 A 处的角，D 在 BC 上：', en: 'AD halves the angle at A, and D lies on BC:' },
    eq: 'BD : DC = AB : AC',
    read: {
      de: 'Die Winkelhalbierende teilt die Gegenseite im Verhältnis der anliegenden Seiten.',
      zh: '角平分线按两邻边的比分对边。',
      en: 'The angle bisector divides the opposite side in the ratio of the adjacent sides.'
    },
    symbols: [
      ['AB, AC', { de: 'die Seiten am halbierten Winkel', zh: '被平分的角的两边', en: 'the sides at the halved angle' }],
      ['BD, DC', { de: 'die Stücke der Gegenseite', zh: '对边的两段', en: 'the pieces of the opposite side' }]
    ],
    example: { de: 'AB = 10, AC = 6, BC = 8: BD = 5 und DC = 3.', zh: 'AB = 10，AC = 6，BC = 8：BD = 5，DC = 3。', en: 'AB = 10, AC = 6, BC = 8: BD = 5 and DC = 3.' },
    deeper: {
      de: 'Sucht man **alle** Punkte, die von B doppelt so weit entfernt sind wie von C, so erhält man einen **Kreis**, den Kreis des Apollonios. Er schneidet die Gerade BC im Teilpunkt D und in einem zweiten Punkt außerhalb der Strecke. Zu diesem gehört die Halbierende des Außenwinkels.',
      zh: '寻找到 B 的距离是到 C 的两倍的**所有**点，得到的是一个**圆**，叫阿波罗尼奥斯圆。它与直线 BC 交于分点 D 以及线段外的另一点。后者对应外角平分线。',
      en: 'If you look for **all** points that are twice as far from B as from C, you get a **circle**, the circle of Apollonius. It cuts the line BC at the dividing point D and at a second point outside the line segment. To this one belongs the bisector of the exterior angle.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Winkelhalbierende heißt: Sie halbiert die Seite.“', zh: '“角平分线就是平分对边。”', en: '“Angle bisector means: it halves the side.”' },
      fix: {
        de: 'Die Seite halbiert die **Seitenhalbierende**. Beide fallen nur zusammen, wenn AB = AC ist.',
        zh: '平分边的是**中线**。只有 AB = AC 时两者才重合。',
        en: 'The side is halved by the **median**. Both coincide only if AB = AC.'
      }
    },
    {
      claim: { de: '„Das größere Stück liegt an der kürzeren Seite.“', zh: '“较长的一段靠近较短的边。”', en: '“The larger piece is at the shorter side.”' },
      fix: {
        de: 'Umgekehrt: BD grenzt an AB. Ist AB länger, so auch BD.',
        zh: '正相反：BD 与 AB 相邻，AB 较长，BD 也较长。',
        en: 'The other way round: BD adjoins AB. If AB is longer, so is BD.'
      }
    },
    {
      claim: { de: '„Der Abstand von D zu AB ist die Strecke DB.“', zh: '“D 到 AB 的距离就是 DB。”', en: '“The distance of D from AB is the line DB.”' },
      fix: {
        de: 'Der Abstand wird senkrecht gemessen. DB ist nur dann der Abstand, wenn bei B ein rechter Winkel ist.',
        zh: '距离要垂直量。只有 B 处是直角时，DB 才是距离。',
        en: 'The distance is measured at right angles. DB is the distance only if there is a right angle at B.'
      }
    }
  ],
  life: {
    de: '**Billard und Licht:** Ein Lichtstrahl wird so gespiegelt, dass das Lot den Winkel zwischen Hin- und Rückweg halbiert. Liegt zwischen Lampe und Auge eine Strecke, so teilt das Lot sie im Verhältnis der beiden Lichtwege.\n\n**Grenzen ziehen:** Zwei Straßen treffen sich in einem Dorf. Eine Grenze, von der beide Straßen gleich weit entfernt sind, ist die Winkelhalbierende.\n\n**Zum Ausprobieren:** Zeichne ein Dreieck auf Papier und falte es so, dass AB genau auf AC liegt. Die Faltlinie ist die Winkelhalbierende. Miss beide Stücke von BC und vergleiche die Verhältnisse.\n\n**Aufgabe zum Weiterdenken:** In einem rechtwinkligen Dreieck mit den Seiten 3, 4 und 5 wird der **rechte** Winkel halbiert. Wie lang sind die beiden Stücke der Hypotenuse? Und wie weit ist der Teilpunkt von den Katheten entfernt? Tipp: Zerlege die Fläche 6.',
    zh: '**台球与光：** 光反射时，法线平分入射与反射光线的夹角。灯与眼睛之间连一条线段，法线就按两段光路的比分这条线段。\n\n**划界：** 两条路在村庄相遇。到两条路距离相等的分界线就是角平分线。\n\n**动手试试：** 在纸上画一个三角形，折叠使 AB 正好落在 AC 上，折痕就是角平分线。量一量 BC 的两段，比较比值。\n\n**思考题：** 边长 3、4、5 的直角三角形中，平分**直角**。斜边的两段各有多长？分点到两条直角边的距离是多少？提示：把面积 6 分开算。',
    en: '**Billiards and light:** a ray of light is reflected so that the perpendicular halves the angle between the way there and the way back. If there is a line between the lamp and the eye, the perpendicular divides it in the ratio of the two light paths.\n\n**Drawing borders:** two roads meet in a village. A border from which both roads are equally far away is the angle bisector.\n\n**Try it out:** draw a triangle on paper and fold it so that AB lies exactly on AC. The crease is the angle bisector. Measure both pieces of BC and compare the ratios.\n\n**A problem to think about:** in a right-angled triangle with the sides 3, 4 and 5 the **right** angle is halved. How long are the two pieces of the hypotenuse? And how far is the dividing point from the short sides? Hint: divide up the area 6.'
  },
  quiz: [
    {
      q: {
        de: 'AB = 9, AC = 6, BC = 10, und AD halbiert den Winkel bei A. Wie lang ist BD?',
        zh: 'AB = 9，AC = 6，BC = 10，AD 平分 A 处的角。BD 多长？',
        en: 'AB = 9, AC = 6, BC = 10, and AD halves the angle at A. How long is BD?'
      },
      options: [{ de: '6', zh: '6', en: '6' }, { de: '4', zh: '4', en: '4' }, { de: '5', zh: '5', en: '5' }],
      answer: 0,
      explain: { de: '10 in 15 Teile, davon 9: 90 : 15 = 6.', zh: '10 分成 15 份，取 9 份：90 ÷ 15 = 6。', en: '10 into 15 parts, 9 of them: 90 : 15 = 6.' }
    },
    {
      q: {
        de: 'Ein Punkt E auf BC erfüllt BE = 4, EC = 6, und es ist AB = 8, AC = 12. Was ist AE?',
        zh: 'BC 上一点 E 满足 BE = 4，EC = 6，且 AB = 8，AC = 12。AE 是什么？',
        en: 'A point E on BC satisfies BE = 4, EC = 6, and AB = 8, AC = 12. What is AE?'
      },
      options: [
        { de: 'die Höhe von A', zh: 'A 出发的高', en: 'the height from A' },
        { de: 'die Seitenhalbierende von A', zh: 'A 出发的中线', en: 'the median from A' },
        { de: 'die Winkelhalbierende von A', zh: 'A 的角平分线', en: 'the bisector of the angle at A' }
      ],
      answer: 2,
      explain: { de: '4 : 6 = 8 : 12. Nach der Umkehrung genügt das.', zh: '4 : 6 = 8 : 12。由逆命题就够了。', en: '4 : 6 = 8 : 12. By the converse that is enough.' }
    },
    {
      q: {
        de: 'Warum darf man im Beweis beide Male von **denselben** Dreiecken sprechen?',
        zh: '为什么证明中两次说的是**同样的**三角形？',
        en: 'Why may one speak of **the same** triangles both times in the proof?'
      },
      options: [
        { de: 'weil sie deckungsgleich sind', zh: '因为它们全等', en: 'because they are congruent' },
        {
          de: 'weil eine Fläche nicht davon abhängt, welche Seite man Grundseite nennt',
          zh: '因为面积与选哪条边作底无关',
          en: 'because an area does not depend on which side is called the base'
        },
        { de: 'weil D die Mitte von BC ist', zh: '因为 D 是 BC 的中点', en: 'because D is the midpoint of BC' }
      ],
      answer: 1,
      explain: { de: 'Nur der Blickwinkel wechselt, nicht das Dreieck.', zh: '变的只是看法，不是三角形。', en: 'Only the point of view changes, not the triangle.' }
    }
  ],
  ledger: [
    { v: 16, calc: () => 10 + 6, note: '' },
    { v: 0.5, calc: () => 8 / 16, note: '' },
    { v: 5, calc: () => 10 * 0.5, note: '' },
    { v: 3, calc: () => 6 * 0.5, note: '' },
    { v: 6, calc: () => 9 * 10 / 15, note: '' },
    { v: 15, calc: () => 9 + 6, note: '' },
    { v: 10, calc: () => 6 + 4, note: '' }
  ]
});
