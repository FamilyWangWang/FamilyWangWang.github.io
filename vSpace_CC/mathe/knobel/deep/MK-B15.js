/* MK-B15 · Wissen: Warum fünf Spitzen zusammen 180° ergeben */
Lab.deep({
  id: 'MK-B15',
  lead: {
    de: 'Winkel findet man im Wettbewerb nicht mit dem Geodreieck, sondern mit wenigen sicheren Sätzen. Der Stern zeigt, wie weit man damit kommt.',
    zh: '竞赛中求角不靠量角器，而是靠几条可靠的定理。五角星展示了这样能走多远。',
    en: 'In competitions you do not find angles with a protractor but with a few safe theorems. The star shows how far you can get with them.'
  },
  seen: {
    de: '<table><tr><th>Figur</th><th>Winkelsumme</th><th>Grund</th></tr><tr><td>Dreieck</td><td>180°</td><td>drei Ecken bilden eine Gerade</td></tr><tr><td>Fünfeck</td><td>540°</td><td>3 Dreiecke</td></tr><tr><td>Achteck</td><td>1080°</td><td>6 Dreiecke</td></tr><tr><td>fünf Sternspitzen</td><td>180°</td><td>alle passen in ein Dreieck</td></tr></table>',
    zh: '<table><tr><th>图形</th><th>角的和</th><th>理由</th></tr><tr><td>三角形</td><td>180°</td><td>三个角拼成直线</td></tr><tr><td>五边形</td><td>540°</td><td>3 个三角形</td></tr><tr><td>八边形</td><td>1080°</td><td>6 个三角形</td></tr><tr><td>五角星的尖角</td><td>180°</td><td>全都在一个三角形里</td></tr></table>',
    en: '<table><tr><th>figure</th><th>sum of angles</th><th>reason</th></tr><tr><td>triangle</td><td>180°</td><td>three corners make a line</td></tr><tr><td>pentagon</td><td>540°</td><td>3 triangles</td></tr><tr><td>octagon</td><td>1080°</td><td>6 triangles</td></tr><tr><td>five tips of a star</td><td>180°</td><td>all fit into one triangle</td></tr></table>'
  },
  why: {
    de: '**Warum hat jedes Dreieck 180°?** Zeichne durch eine Ecke die Parallele zur gegenüberliegenden Seite. An dieser Ecke liegen dann drei Winkel nebeneinander auf einer Geraden. Der mittlere ist der Winkel des Dreiecks. Die beiden äußeren sind Wechselwinkel zu den zwei anderen Dreieckswinkeln und genauso groß wie sie. Zusammen sind es 180°.\n\n**Warum ist ein Außenwinkel die Summe der beiden fernen Innenwinkel?** Außenwinkel und Innenwinkel an derselben Ecke ergeben 180°. Die drei Innenwinkel ergeben auch 180°. Zieht man beide Male denselben Innenwinkel ab, muss das Gleiche übrig bleiben.\n\n**Warum hat ein n-Eck (n − 2) · 180°?** Von einer Ecke aus lassen sich zu n − 3 Ecken Diagonalen ziehen. Sie zerlegen ein Vieleck ohne einspringende Ecken in n − 2 Dreiecke. Die Dreieckswinkel füllen genau die Winkel des Vielecks aus.\n\n**Der Beweis für den Stern in Ruhe.** Nenne die Spitzen der Reihe nach A, B, C, D und E. Der Stern besteht aus den Linien AC, CE, EB, BD und DA. Betrachte die Spitze A. Die Linien AC und AD werden von der Linie BE geschnitten, und so entsteht an A ein kleines Dreieck. Seine zwei anderen Winkel sind Außenwinkel von größeren Dreiecken: Der eine ist so groß wie die Spitzen C und E zusammen, der andere so groß wie B und D zusammen. Im kleinen Dreieck gilt also A + (C + E) + (B + D) = 180°.\n\n**Warum gilt das auch für schiefe Sterne?** Im Beweis kommt keine Länge und kein besonderer Winkel vor. Wir haben nur benutzt, welche Linien sich schneiden. Deshalb darf man den Stern verzerren, solange diese Schnittpunkte bleiben.\n\n**Wie beginnt man eine Winkelaufgabe?** Zeichne groß, aber absichtlich nicht besonders regelmäßig. Trage bekannte Winkel ein. Suche gleichschenklige Dreiecke, denn sie liefern zwei gleiche Winkel. Nenne einen unbekannten Winkel x und drücke andere durch x aus. Oft ergibt am Ende eine Winkelsumme eine Gleichung für x.\n\n**Musterlösung: die Winkelhalbierenden.** „Im Dreieck ABC ist der Winkel bei A gleich 50°. Die Winkelhalbierenden bei B und C schneiden sich in I. Behauptung: Der Winkel BIC ist 115°. Die Winkel bei B und C haben zusammen 180° − 50° = 130°. Ihre Hälften haben zusammen 65°. Im Dreieck BCI bleibt für den dritten Winkel 180° − 65° = 115°.“\n\nBemerkenswert ist, dass die einzelnen Winkel bei B und C **gar nicht** bekannt sein müssen. Nur ihre Summe zählt.',
    zh: '**为什么每个三角形都是 180°？** 过一个顶点作对边的平行线。这时在这个顶点处，三个角并排在一条直线上。中间的是三角形的角，两旁的是另外两个角的内错角，与它们一样大。合起来就是 180°。\n\n**为什么外角等于不相邻的两个内角之和？** 同一顶点处的外角与内角之和为 180°，三个内角之和也是 180°。两边都减去同一个内角，剩下的必定相等。\n\n**为什么 n 边形是 (n − 2) × 180°？** 从一个顶点可以向 n − 3 个顶点引对角线，把凸多边形分成 n − 2 个三角形。这些三角形的角正好填满多边形的各个角。\n\n**慢慢看五角星的证明。** 依次把尖角叫做 A、B、C、D、E。星形由线段 AC、CE、EB、BD、DA 组成。看尖角 A：线 AC 和 AD 被线 BE 截断，在 A 处形成一个小三角形。它的另外两个角是较大三角形的外角：一个等于 C 与 E 之和，另一个等于 B 与 D 之和。所以在小三角形里有 A + (C + E) + (B + D) = 180°。\n\n**为什么对歪的星形也成立？** 证明中没有用到任何长度或特殊的角，只用到哪些线相交。所以只要这些交点还在，星形可以任意变形。\n\n**怎样开始一道求角题？** 图要画大，但故意不要画得太规则。标出已知角。寻找等腰三角形，因为它们给出两个相等的角。设一个未知角为 x，用 x 表示其他角。最后往往由某个角的和得到关于 x 的方程。\n\n**标准解答：角平分线。** “三角形 ABC 中，A 处的角是 50°。B、C 处的角平分线交于 I。命题：角 BIC 为 115°。B、C 两角之和为 180° − 50° = 130°，它们的一半之和为 65°。在三角形 BCI 中，第三个角为 180° − 65° = 115°。”\n\n值得注意的是，B 和 C 处各自的角**根本不必**知道，只有它们的和起作用。',
    en: '**Why does every triangle have 180°?** Draw the parallel to the opposite side through one corner. At this corner three angles then lie side by side on a straight line. The middle one is the angle of the triangle. The two outer ones are alternate angles to the other two angles of the triangle and just as large. Together they are 180°.\n\n**Why is an exterior angle the sum of the two remote interior angles?** The exterior and the interior angle at the same corner make 180°. The three interior angles also make 180°. If you take away the same interior angle both times, the same must be left.\n\n**Why does an n-gon have (n − 2) · 180°?** From one corner diagonals can be drawn to n − 3 corners. They cut a polygon without re-entrant corners into n − 2 triangles. The angles of the triangles exactly fill the angles of the polygon.\n\n**The proof for the star at leisure.** Call the tips A, B, C, D and E in order. The star consists of the lines AC, CE, EB, BD and DA. Look at the tip A. The lines AC and AD are cut by the line BE, and so a small triangle arises at A. Its two other angles are exterior angles of larger triangles: one is as large as the tips C and E together, the other as large as B and D together. So in the small triangle A + (C + E) + (B + D) = 180°.\n\n**Why does this also hold for lopsided stars?** No length and no special angle occurs in the proof. We used only which lines cross. So the star may be distorted as long as these crossings remain.\n\n**How do you start an angle problem?** Draw large, but deliberately not very regularly. Enter the known angles. Look for isosceles triangles, because they give two equal angles. Call an unknown angle x and express others by x. Often in the end a sum of angles gives an equation for x.\n\n**Model solution: the angle bisectors.** “In the triangle ABC the angle at A is 50°. The bisectors at B and C meet in I. Claim: the angle BIC is 115°. The angles at B and C together have 180° − 50° = 130°. Their halves together have 65°. In the triangle BCI, 180° − 65° = 115° is left for the third angle.”\n\nIt is remarkable that the single angles at B and C need **not** be known at all. Only their sum counts.'
  },
  formula: {
    intro: { de: 'Für jedes Vieleck ohne einspringende Ecken gilt:', zh: '对任何凸多边形：', en: 'For every polygon without re-entrant corners:' },
    eq: { de: 'S = (n − 2) · 180°', zh: 'S = (n − 2) × 180°', en: 'S = (n − 2) · 180°' },
    read: {
      de: 'Die Summe der Innenwinkel ist die Zahl der Dreiecke mal 180°.',
      zh: '内角和等于三角形的个数乘以 180°。',
      en: 'The sum of the interior angles is the number of triangles times 180°.'
    },
    symbols: [['S', { de: 'Summe aller Innenwinkel', zh: '所有内角的和', en: 'sum of all interior angles' }], ['n', { de: 'Anzahl der Ecken', zh: '顶点个数', en: 'number of corners' }]],
    example: {
      de: 'Zehneck: 8 · 180° = 1440°, im regelmäßigen Zehneck also 144° an jeder Ecke.',
      zh: '十边形：8 × 180° = 1440°，正十边形每个角 144°。',
      en: 'Decagon: 8 · 180° = 1440°, so 144° at every corner of a regular decagon.'
    },
    deeper: {
      de: 'Ein zweiter Beweis für den Stern: Laufe seine Linien entlang. An jeder Spitze drehst du dich um 180° minus Spitzenwinkel. Bis du wieder am Start bist, hast du dich **zweimal** ganz gedreht, also um 720°. Daher ist 5 · 180° − Summe = 720°, und die Summe ist 180°.',
      zh: '五角星的另一个证明：沿着它的线走一圈。在每个尖角处，你转过 180° 减去尖角。回到起点时，你一共转了整整**两圈**，即 720°。所以 5 × 180° − 和 = 720°，和为 180°。',
      en: 'A second proof for the star: walk along its lines. At every tip you turn by 180° minus the angle of the tip. By the time you are back at the start you have turned round **twice** completely, by 720°. So 5 · 180° − sum = 720°, and the sum is 180°.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das sieht wie 90° aus, also rechne ich mit 90°.“', zh: '“看起来是 90°，就按 90° 算。”', en: '“This looks like 90°, so I use 90°.”' },
      fix: {
        de: 'Nur was in der Aufgabe steht oder begründet ist, darf benutzt werden.',
        zh: '只能用题目给出的或已经说明理由的。',
        en: 'Only what the problem states or what has been justified may be used.'
      }
    },
    {
      claim: {
        de: '„Außenwinkel ist alles, was außen liegt, also 360° minus Innenwinkel.“',
        zh: '“外角就是外面的全部，即 360° 减内角。”',
        en: '“The exterior angle is everything outside, so 360° minus the interior angle.”'
      },
      fix: {
        de: 'Gemeint ist der Winkel zwischen einer Seite und der Verlängerung der anderen: 180° minus Innenwinkel.',
        zh: '指的是一条边与另一条边的延长线之间的角：180° 减内角。',
        en: 'What is meant is the angle between one side and the extension of the other: 180° minus the interior angle.'
      }
    },
    {
      claim: { de: '„In jedem Fünfeck ist jeder Winkel 108°.“', zh: '“任何五边形的每个角都是 108°。”', en: '“In every pentagon each angle is 108°.”' },
      fix: {
        de: 'Das gilt nur im regelmäßigen Fünfeck. Allgemein ist nur die Summe 540° sicher.',
        zh: '只有正五边形才这样。一般情况下只能确定和是 540°。',
        en: 'That holds only in a regular pentagon. In general only the sum 540° is certain.'
      }
    }
  ],
  life: {
    de: '**Vermessung:** Wer ein Grundstück mit vielen Ecken vermisst, addiert zur Kontrolle alle Innenwinkel. Weicht die Summe von (n − 2) · 180° ab, steckt ein Messfehler darin.\n\n**Dächer und Regale:** Beim Zuschneiden einer schrägen Leiste reicht ein gemessener Winkel. Den zweiten liefert die Winkelsumme.\n\n**Zum Ausprobieren:** Zeichne einen schiefen Fünfzackstern, schneide die Spitzen ab und lege sie aneinander.\n\n**Aufgabe zum Weiterdenken:** Sieben Punkte liegen auf einem Kreis. Verbinde jeden mit dem **drittnächsten** zu einem Stern mit sieben sehr schmalen Spitzen. Wie groß ist die Summe der Spitzenwinkel? (Tipp: Wie oft drehst du dich beim Ablaufen ganz herum?)',
    zh: '**测量：** 测量有很多角的地块时，把所有内角加起来检验。如果和不等于 (n − 2) × 180°，就有测量误差。\n\n**屋顶和架子：** 锯一根斜木条时，只要量一个角，另一个由角的和得出。\n\n**动手试试：** 画一个歪的五角星，剪下尖角拼在一起。\n\n**思考题：** 圆上有七个点。把每个点与它后面**第三个**点相连，得到一个有七个很尖的角的星形。尖角的和是多少？（提示：沿线走一圈，你一共转了几整圈？）',
    en: '**Surveying:** whoever surveys a plot of land with many corners adds all interior angles as a check. If the sum differs from (n − 2) · 180°, there is an error of measurement.\n\n**Roofs and shelves:** when cutting a slanted strip, one measured angle is enough. The sum of angles gives the second.\n\n**Try it out:** draw a lopsided five-pointed star, cut off the tips and lay them side by side.\n\n**A problem to think about:** seven points lie on a circle. Join each to the **third** one after it to make a star with seven very narrow tips. What is the sum of the angles at the tips? (Hint: how often do you turn round completely when walking along it?)'
  },
  quiz: [
    {
      q: {
        de: 'Die Innenwinkel eines Vielecks (ohne einspringende Ecken) ergeben 1800°. Wie viele Ecken hat es?',
        zh: '一个凸多边形的内角和是 1800°。它有几个顶点？',
        en: 'The interior angles of a polygon (without re-entrant corners) add to 1800°. How many corners does it have?'
      },
      options: [{ de: '10', zh: '10', en: '10' }, { de: '12', zh: '12', en: '12' }, { de: '14', zh: '14', en: '14' }],
      answer: 1,
      explain: { de: '1800° : 180° = 10 Dreiecke, also 12 Ecken.', zh: '1800° ÷ 180° = 10 个三角形，所以 12 个顶点。', en: '1800° : 180° = 10 triangles, so 12 corners.' }
    },
    {
      q: {
        de: 'Im Dreieck ABC ist der Winkel bei A 80°. Die Winkelhalbierenden bei B und C treffen sich in I. Wie groß ist der Winkel BIC?',
        zh: '三角形 ABC 中 A 处的角是 80°。B、C 处的角平分线交于 I。角 BIC 是多少？',
        en: 'In the triangle ABC the angle at A is 80°. The bisectors at B and C meet in I. How large is the angle BIC?'
      },
      options: [{ de: '100°', zh: '100°', en: '100°' }, { de: '140°', zh: '140°', en: '140°' }, { de: '130°', zh: '130°', en: '130°' }],
      answer: 2,
      explain: { de: 'Die halben Winkel ergeben 50°, und 180° − 50° = 130°.', zh: '两个半角之和 50°，180° − 50° = 130°。', en: 'The half angles add to 50°, and 180° − 50° = 130°.' }
    },
    {
      q: {
        de: 'Ein Außenwinkel eines Dreiecks ist 110°, ein ferner Innenwinkel 45°. Wie groß ist der andere ferne Innenwinkel?',
        zh: '三角形的一个外角是 110°，一个不相邻的内角是 45°。另一个不相邻的内角是多少？',
        en: 'An exterior angle of a triangle is 110°, one remote interior angle is 45°. How large is the other remote interior angle?'
      },
      options: [{ de: '65°', zh: '65°', en: '65°' }, { de: '70°', zh: '70°', en: '70°' }, { de: '25°', zh: '25°', en: '25°' }],
      answer: 0,
      explain: { de: '110° − 45° = 65°.', zh: '110° − 45° = 65°。', en: '110° − 45° = 65°.' }
    }
  ],
  ledger: [
    { v: 115, calc: () => 180 - (180 - 50) / 2, note: '' },
    { v: 1440, calc: () => 8 * 180, note: '' },
    { v: 144, calc: () => 1440 / 10, note: '' },
    { v: 180, calc: () => 5 * 180 - 720, note: '' },
    { v: 130, calc: () => 180 - 100 / 2, note: '' }
  ]
});
