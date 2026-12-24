/* G-C07 · Wissen: Das Prinzip von Cavalieri / 祖暅原理 / Cavalieri's principle */
Lab.deep({
  id: 'G-C07',
  lead: {
    de: 'Haben zwei Körper die gleiche Höhe und auf **jeder** Höhe gleich große Schnittflächen, dann haben sie das gleiche [[volumen|Volumen]]. Ihre Formen dürfen dabei ganz verschieden sein.',
    zh: '如果两个立体高度相同，并且在**每一个**高度上的截面积都相等，那么它们的[[volumen]]相等。它们的形状可以完全不同。',
    en: 'If two solids have the same height and cross-sections of equal area at **every** height, then they have the same [[volumen]]. Their shapes may be quite different.'
  },
  seen: {
    de: `**Der Münzstapel.** Zuerst stand ein gerader Stapel aus 20 gleichen Münzen da. Dann wurde er schief geschoben, und du hast vorhergesagt, wie sich sein Volumen dabei verhält. Mit **Form des Stapels** konntest du zwischen **gerade**, **schief** und **gewellt** wechseln. Die Münzen blieben dabei dieselben, sie wurden nur seitlich verschoben. Deshalb blieb auch das Volumen gleich.

**Kegel und Pyramide.** Dann standen ein [[kegel|Kegel]] (Radius r, Höhe 2r) und eine [[pyramide|Pyramide]] mit quadratischer [[grundflaeche|Grundfläche]] π r² und derselben Höhe nebeneinander. Mit dem Regler **Höhe der Schnittebene** hast du eine waagerechte Ebene durch beide geschoben. Die Prozentzahl gibt an, wie weit oben die Ebene liegt. Links entstand ein Kreis, rechts ein Quadrat.

**Halbkugel und Zylinder.** Zuletzt lag links eine Halbkugel (Radius r). Rechts stand ein [[zylinder|Zylinder]] (Radius r, Höhe r), aus dem ein Kegel herausgenommen war, mit der Spitze unten in der Mitte. Rechts war die Schnittfläche ein [[kreisring|Kreisring]]. Die Anzeige nannte zum Beispiel diese Werte:

<table><tr><th>Höhe der Schnittebene</th><th>Kegel und Pyramide (je)</th><th>Halbkugel und Ring (je)</th></tr><tr><td>0 %</td><td>3,14 r²</td><td>3,14 r²</td></tr><tr><td>30 %</td><td>1,54 r²</td><td>2,86 r²</td></tr><tr><td>50 %</td><td>0,79 r²</td><td>2,36 r²</td></tr><tr><td>80 %</td><td>0,13 r²</td><td>1,13 r²</td></tr></table>

In jeder Zeile sind die beiden Flächen eines Paares gleich groß. Zwischen den beiden Paaren ist das anders: Sie stimmen nur bei 0 % überein.`,
    zh: `**硬币堆。** 开始时是一摞直的硬币，共 20 枚相同的硬币。然后它被推斜，你猜了它的体积和直的那摞相比怎样。用**硬币堆的形状**可以在**直的**、**斜的**和**弯弯曲曲**之间切换。硬币还是那些硬币，只是向旁边挪了位置。所以体积也不变。

**圆锥和棱锥。** 接着，一个[[kegel]]（半径 r，高 2r）和一个同样高的[[pyramide]]并排放着，棱锥的底面是正方形，[[grundflaeche]]为 π r²。你用滑块**截面的高度**让一个水平面穿过两者。百分数表示平面的位置有多高。左边的截面是圆，右边是正方形。

**半球和圆柱。** 最后，左边是一个半球（半径 r）。右边是一个[[zylinder]]（半径 r，高 r），里面挖去了一个圆锥，圆锥的尖端在底面中心。右边的截面是一个[[kreisring]]。屏幕上显示的数值例如：

<table><tr><th>截面的高度</th><th>圆锥和棱锥（各）</th><th>半球和圆环（各）</th></tr><tr><td>0 %</td><td>3.14 r²</td><td>3.14 r²</td></tr><tr><td>30 %</td><td>1.54 r²</td><td>2.86 r²</td></tr><tr><td>50 %</td><td>0.79 r²</td><td>2.36 r²</td></tr><tr><td>80 %</td><td>0.13 r²</td><td>1.13 r²</td></tr></table>

每一行里，同一对的两个面积都相等。两对之间则不同：只有在 0 % 处面积才相同。`,
    en: `**The stack of coins.** First there was a straight stack of 20 equal coins. Then it was pushed into a leaning shape, and you predicted how its volume compares. With **Shape of the stack** you could switch between **straight**, **leaning** and **wavy**. The coins stayed the same; they were only moved sideways. So the volume stayed the same too.

**Cone and pyramid.** Next, a [[kegel]] (radius r, height 2r) stood beside a [[pyramide]] of the same height with a square base, its [[grundflaeche]] being π r². With the slider **Height of the cutting plane** you pushed a horizontal plane through both. The percentage says how far up the plane is. On the left you got a circle, on the right a square.

**Hemisphere and cylinder.** Finally there was a hemisphere on the left (radius r). On the right stood a [[zylinder]] (radius r, height r) from which a cone had been taken out, its tip at the bottom centre. On the right the cross-section was an [[kreisring]]. The display showed, for example, these values:

<table><tr><th>height of the cutting plane</th><th>cone and pyramid (each)</th><th>hemisphere and ring (each)</th></tr><tr><td>0 %</td><td>3.14 r²</td><td>3.14 r²</td></tr><tr><td>30 %</td><td>1.54 r²</td><td>2.86 r²</td></tr><tr><td>50 %</td><td>0.79 r²</td><td>2.36 r²</td></tr><tr><td>80 %</td><td>0.13 r²</td><td>1.13 r²</td></tr></table>

In every row the two areas of one pair are equal. Between the two pairs it is different: they agree only at 0 %.`
  },
  why: {
    de: `**Die Idee: in dünne Scheiben schneiden.** Zerlege beide Körper durch parallele Ebenen in gleich viele, sehr dünne Scheiben der Dicke d. Jede Scheibe ist fast ein Prisma oder ein Zylinder mit dem Volumen A · d, wobei A die Schnittfläche auf dieser Höhe ist. Haben die beiden Körper dort die gleiche Fläche A, dann haben auch die zwei Scheiben fast das gleiche Volumen. Das gilt für jedes Scheibenpaar, also auch für die Summen. „Fast“ heißt: Die Ränder der Scheiben sind ein wenig schief oder gekrümmt. Je dünner die Scheiben sind, desto kleiner wird dieser Fehler. Das ist eine Beweisidee. Ein strenger Beweis braucht Grenzwerte, die du erst in der Oberstufe lernst.

Wie bei zwei Bücherstapeln: Liegen auf jeder Höhe gleich große und gleich dicke Blätter, steckt in beiden gleich viel Papier.

**Warum sind Kreis und Quadrat gleich groß?** Liegt die Ebene bei der Höhe y, dann ist bei Kegel und Pyramide der Teil darüber eine kleinere Spitze. Sie ist ein verkleinertes Abbild des ganzen Körpers. Alle Längen sind mit dem Faktor k = 1 − y / h verkleinert, alle Flächen deshalb mit k². Kegel und Pyramide haben die gleiche Grundfläche G und die gleiche Höhe h. Also hat jede der beiden Schnittflächen den Inhalt G · (1 − y / h)². Bei 50 % ist k = 0,5 und die Fläche nur noch ein Viertel.

**Warum passt der Ring zur Halbkugel?** Die Ebene liegt in der Höhe y über dem Boden. In der Halbkugel bilden der Radius ρ des Schnittkreises, die Höhe y und der Kugelradius r ein rechtwinkliges Dreieck. Nach dem [[satz_des_pythagoras|Satz des Pythagoras]] ist ρ² = r² − y². Der Kreis hat also die Fläche π (r² − y²).

Im Zylinder ist der äußere Rand immer ein Kreis mit dem Radius r. Der herausgenommene Kegel ist so hoch wie sein Radius, deshalb hat sein Schnittkreis in der Höhe y genau den Radius y. Der Ring hat die Fläche π r² − π y². Das ist derselbe Term. Die Gleichheit gilt also auf **jeder** Höhe, nicht nur auf den ausprobierten.`,
    zh: `**思路：切成薄片。** 用平行的平面把两个立体切成同样多、很薄的薄片，每片厚 d。每一片几乎是一个棱柱或圆柱，体积为 A · d，其中 A 是该高度上的截面积。如果两个立体在那里的面积 A 相同，那么这两片薄片的体积也几乎相同。每一对薄片都是如此，所以总和也是如此。“几乎”是指：薄片的边缘稍微倾斜或弯曲。薄片越薄，这个误差越小。这是证明的思路。严格的证明需要极限，要到高中高年级才学。

就像两摞书页：如果每个高度上的纸一样大、一样厚，两摞纸就一样多。

**为什么圆和正方形一样大？** 当平面在高度 y 时，圆锥和棱锥在平面以上的部分都是一个小尖顶，它是整个立体的缩小版。所有长度都按因子 k = 1 − y / h 缩小，所以所有面积按 k² 缩小。圆锥和棱锥的底面积 G 相同，高 h 也相同。所以两个截面的面积都是 G · (1 − y / h)²。在 50 % 处，k = 0.5，面积只剩四分之一。

**为什么圆环和半球相配？** 平面在底面上方高度 y 处。在半球中，截面圆的半径 ρ、高度 y 和球的半径 r 组成一个直角三角形。根据[[satz_des_pythagoras]]，ρ² = r² − y²。所以圆的面积是 π (r² − y²)。

在圆柱中，外边缘始终是半径为 r 的圆。挖去的圆锥高度等于它的半径，因此在高度 y 处，它的截面圆半径正好是 y。圆环面积是 π r² − π y²。这是同一个式子。所以相等在**每一个**高度上都成立，而不只是在你试过的那些高度上。`,
    en: `**The idea: cut into thin slices.** Use parallel planes to cut both solids into the same number of very thin slices of thickness d. Each slice is almost a prism or a cylinder with volume A · d, where A is the cross-section at that height. If the two solids have the same area A there, then the two slices also have almost the same volume. This holds for every pair of slices, and so for the sums. "Almost" means: the edges of the slices are slightly slanted or curved. The thinner the slices, the smaller this error. This is the idea of a proof. A strict proof needs limits, which you learn only in the upper school.

It is like two piles of paper: if at every height the sheets are equally large and equally thick, both piles hold the same amount of paper.

**Why are the circle and the square equally large?** With the plane at height y, the part of the cone or pyramid above it is a smaller tip. It is a scaled-down copy of the whole solid. All lengths are reduced by the factor k = 1 − y / h, so all areas by k². Cone and pyramid have the same base area G and the same height h. So each cross-section has the area G · (1 − y / h)². At 50 %, k = 0.5 and only a quarter of the area is left.

**Why does the ring match the hemisphere?** The plane is at height y above the bottom. In the hemisphere, the radius ρ of the circle of intersection, the height y and the radius r of the sphere form a right-angled triangle. By [[satz_des_pythagoras]], ρ² = r² − y². So the disc has area π (r² − y²).

In the cylinder the outer edge is always a circle of radius r. The cone taken out is as high as its radius, so at height y its circle has radius exactly y. The ring has area π r² − π y². That is the same term. So the equality holds at **every** height, not only at the ones you tried.`
  },
  formula: {
    intro: {
      de: 'Weil die Schnittflächen übereinstimmen, hat die Halbkugel dasselbe Volumen wie der Zylinder ohne den Kegel. Beide Volumen kennst du schon:',
      zh: '因为截面积相同，半球的体积就等于圆柱减去圆锥。这两个体积你已经知道：',
      en: 'Because the cross-sections agree, the hemisphere has the same volume as the cylinder without the cone. You already know both volumes:'
    },
    eq: {
      de: 'V_Halbkugel = π · r³ − 1/3 · π · r³ = 2/3 · π · r³    V_Kugel = 4/3 · π · r³',
      zh: 'V_半球 = π · r³ − 1/3 · π · r³ = 2/3 · π · r³    V_球 = 4/3 · π · r³',
      en: 'V_hemisphere = π · r³ − 1/3 · π · r³ = 2/3 · π · r³    V_sphere = 4/3 · π · r³'
    },
    read: {
      de: 'Das Volumen der Halbkugel ist zwei Drittel Pi r hoch drei, das der Kugel vier Drittel Pi r hoch drei.',
      zh: '半球的体积是三分之二 π r 的立方，球的体积是三分之四 π r 的立方。',
      en: 'The volume of the hemisphere is two thirds pi r cubed, that of the sphere four thirds pi r cubed.'
    },
    symbols: [
      ['r', { de: 'Radius (cm)', zh: '半径（cm）', en: 'radius (cm)' }],
      ['V', { de: 'Volumen (cm³)', zh: '体积（cm³）', en: 'volume (cm³)' }],
      ['π', { de: 'Kreiszahl, etwa 3,14', zh: '圆周率，约 3.14', en: 'pi, about 3.14' }]
    ],
    example: {
      de: `Halbkugel mit r = 5 cm.

**Schnitt in 3 cm Höhe:** ρ² = 25 cm² − 9 cm² = 16 cm², also A = 16 π cm² ≈ 50,3 cm². Der Ring: 25 π cm² − 9 π cm² = 16 π cm².

**Volumen:** Zylinder π · 125 cm³ ≈ 392,7 cm³, Kegel ein Drittel davon ≈ 130,9 cm³. Halbkugel: 392,7 cm³ − 130,9 cm³ ≈ 261,8 cm³. Die ganze Kugel hat ≈ 523,6 cm³.`,
      zh: `半径 r = 5 cm 的半球。

**高 3 cm 处的截面：** ρ² = 25 cm² − 9 cm² = 16 cm²，所以 A = 16 π cm² ≈ 50.3 cm²。圆环：25 π cm² − 9 π cm² = 16 π cm²。

**体积：** 圆柱 π · 125 cm³ ≈ 392.7 cm³，圆锥是它的三分之一 ≈ 130.9 cm³。半球：392.7 cm³ − 130.9 cm³ ≈ 261.8 cm³。整个球约为 523.6 cm³。`,
      en: `A hemisphere with r = 5 cm.

**Cut at a height of 3 cm:** ρ² = 25 cm² − 9 cm² = 16 cm², so A = 16 π cm² ≈ 50.3 cm². The ring: 25 π cm² − 9 π cm² = 16 π cm².

**Volume:** cylinder π · 125 cm³ ≈ 392.7 cm³, the cone one third of it ≈ 130.9 cm³. Hemisphere: 392.7 cm³ − 130.9 cm³ ≈ 261.8 cm³. The whole sphere has ≈ 523.6 cm³.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein schiefer Stapel hat weniger Volumen, weil er schief steht.“', zh: '“斜的硬币堆体积更小，因为它是歪的。”', en: '"A leaning stack has less volume because it stands askew."' },
      fix: {
        de: 'Beim Schieben ändern sich weder die Münzen noch die Höhe. Nur die Lage ändert sich.',
        zh: '推的过程中硬币和高度都没有改变，改变的只是位置。',
        en: 'Pushing changes neither the coins nor the height, only their positions.'
      }
    },
    {
      claim: { de: '„Gleiche Grundfläche und gleiche Höhe genügen für gleiches Volumen.“', zh: '“底面积相等、高相等，体积就相等。”', en: '"The same base area and the same height are enough for the same volume."' },
      fix: {
        de: 'Ein Zylinder und ein Kegel können beides gemeinsam haben, der Kegel hat aber nur ein Drittel des Volumens. Die Schnittflächen müssen auf **jeder** Höhe gleich sein.',
        zh: '圆柱和圆锥可以底面积和高都相同，但圆锥的体积只有三分之一。必须在**每一个**高度上截面积都相等。',
        en: 'A cylinder and a cone can share both, yet the cone has only one third of the volume. The cross-sections must be equal at **every** height.'
      }
    },
    {
      claim: { de: '„Die Schnittflächen müssen auch die gleiche Form haben.“', zh: '“截面的形状也必须相同。”', en: '"The cross-sections must also have the same shape."' },
      fix: {
        de: 'Nur der Flächeninhalt zählt. Ein Kreis und ein Quadrat, oder ein Kreis und ein Ring, genügen, wenn sie gleich groß sind.',
        zh: '只看面积。圆和正方形，或者圆和圆环，只要面积相等就可以。',
        en: 'Only the area counts. A circle and a square, or a disc and a ring, will do if they are equally large.'
      }
    },
    {
      claim: { de: '„Bei gleichem Volumen ist auch die Oberfläche gleich.“', zh: '“体积相同，表面积也相同。”', en: '"Equal volume means equal surface area."' },
      fix: {
        de: 'Cavalieri sagt nichts über die Oberfläche. Bei einem schief geschobenen Prisma wird keine Seitenfläche kleiner, aber manche werden größer. Seine Oberfläche ist also größer als beim geraden, obwohl das Volumen gleich bleibt.',
        zh: '祖暅原理与表面积无关。把直棱柱推斜后，没有侧面变小，有些侧面却变大了。所以表面积比原来大，体积却不变。',
        en: 'Cavalieri says nothing about surface area. When a prism is pushed askew, no side face gets smaller, but some get larger. So its surface is larger than that of the straight one, although the volume stays the same.'
      }
    }
  ],
  life: {
    de: `**Papier und Münzen:** Ein verrutschter Papierstapel enthält noch immer gleich viele Blätter, sein Papier hat also noch dasselbe Volumen.

**Formeln für schiefe Körper:** Auch bei einem schiefen Zylinder gilt V = G · h. Dabei ist h der senkrechte Abstand zwischen Boden und Deckel, nicht die Länge der schrägen Seite.

**Geschichte:** Der Italiener Bonaventura Cavalieri veröffentlichte das Prinzip im 17. Jahrhundert. In China hatte Zu Geng, der Sohn des Zu Chongzhi, es schon mehr als tausend Jahre früher für das Kugelvolumen benutzt.

In der nächsten Lektion **Die fünf platonischen Körper** geht es um besonders regelmäßige Körper: Alle ihre Flächen sind gleiche regelmäßige Vielecke, und an jeder Ecke treffen gleich viele zusammen.`,
    zh: `**纸和硬币：** 一摞滑歪了的纸，仍然是同样多张，所以纸的总体积不变。

**斜立体的公式：** 斜圆柱同样满足 V = G · h。这里 h 是底面与顶面之间的垂直距离，而不是斜边的长度。

**历史：** 意大利人卡瓦列里（Cavalieri）在 17 世纪发表了这个原理。在中国，祖冲之的儿子祖暅早在一千多年前就用它求出了球的体积。

下一课**五种正多面体**研究特别规则的立体：它们的各个面是全等的正多边形，并且每个顶点处相交的面一样多。`,
    en: `**Paper and coins:** a pile of paper that has slid out of line still has the same number of sheets, so its paper still has the same volume.

**Formulas for oblique solids:** V = G · h also holds for an oblique cylinder. Here h is the perpendicular distance between bottom and top, not the length of the slanted side.

**History:** the Italian Bonaventura Cavalieri published the principle in the 17th century. In China, Zu Geng, the son of Zu Chongzhi, had already used it for the volume of the sphere more than a thousand years earlier.

The next lesson, **The five Platonic solids**, is about especially regular solids: all their faces are identical regular polygons, and the same number of them meet at every corner.`
  },
  quiz: [
    {
      q: { de: 'Ein schiefer Kreiszylinder hat den Radius 2 cm. Die parallelen Grundflächen haben den senkrechten Abstand 10 cm, die schräge Seitenlinie ist 11 cm lang. Wie groß ist das Volumen?', zh: '一个斜圆柱底面半径 2 cm，两个平行底面的垂直距离是 10 cm，斜的母线长 11 cm。体积是多少？', en: 'An oblique circular cylinder has radius 2 cm. The perpendicular distance between its parallel bases is 10 cm, and its slanted side is 11 cm long. What is its volume?' },
      options: [
        { de: 'etwa 125,7 cm³', zh: '约 125.7 cm³', en: 'about 125.7 cm³' },
        { de: 'etwa 138,2 cm³', zh: '约 138.2 cm³', en: 'about 138.2 cm³' },
        { de: 'etwa 62,8 cm³', zh: '约 62.8 cm³', en: 'about 62.8 cm³' }
      ],
      answer: 0,
      explain: { de: 'Nach Cavalieri wie beim geraden Zylinder mit der Höhe 10 cm: V = π · 4 cm² · 10 cm ≈ 125,7 cm³. Die schräge Länge spielt keine Rolle.', zh: '由祖暅原理，和高 10 cm 的直圆柱相同：V = π · 4 cm² · 10 cm ≈ 125.7 cm³。斜的长度不起作用。', en: 'By Cavalieri it equals a straight cylinder of height 10 cm: V = π · 4 cm² · 10 cm ≈ 125.7 cm³. The slanted length plays no part.' }
    },
    {
      q: { de: 'Eine Halbkugel mit r = 10 cm steht auf ihrer flachen Seite. Man schneidet sie parallel zum Boden in 6 cm Höhe. Wie groß ist die Schnittfläche?', zh: '半径 r = 10 cm 的半球平面朝下放置。在高 6 cm 处平行于底面切开。截面积是多少？', en: 'A hemisphere with r = 10 cm stands on its flat side. It is cut parallel to the bottom at a height of 6 cm. How large is the cross-section?' },
      options: [
        { de: 'etwa 201,1 cm²', zh: '约 201.1 cm²', en: 'about 201.1 cm²' },
        { de: 'etwa 113,1 cm²', zh: '约 113.1 cm²', en: 'about 113.1 cm²' },
        { de: 'etwa 314,2 cm²', zh: '约 314.2 cm²', en: 'about 314.2 cm²' }
      ],
      answer: 0,
      explain: { de: 'π (r² − y²) = π · (100 − 36) cm² = 64 π cm² ≈ 201,1 cm².', zh: 'π (r² − y²) = π · (100 − 36) cm² = 64 π cm² ≈ 201.1 cm²。', en: 'π (r² − y²) = π · (100 − 36) cm² = 64 π cm² ≈ 201.1 cm².' }
    },
    {
      q: { de: 'Bei einer Pyramide verschiebt man die Spitze parallel zur Grundfläche, die Grundfläche bleibt liegen. Was passiert mit dem Volumen?', zh: '把棱锥的顶点平行于底面移动，底面不动。体积会怎样？', en: 'In a pyramid the tip is moved parallel to the base, while the base stays put. What happens to the volume?' },
      options: [
        { de: 'Es bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Es wird größer, weil die Kanten länger werden können.', zh: '变大，因为棱可能变长。', en: 'It grows because the edges may get longer.' },
        { de: 'Es wird kleiner, weil die Pyramide schief wird.', zh: '变小，因为棱锥变斜了。', en: 'It shrinks because the pyramid becomes oblique.' }
      ],
      answer: 0,
      explain: { de: 'Höhe und Grundfläche bleiben gleich, und jede Schnittfläche hat weiter den Inhalt G · (1 − y / h)².', zh: '高和底面积不变，每个截面的面积仍是 G · (1 − y / h)²。', en: 'Height and base area stay the same, and every cross-section still has area G · (1 − y / h)².' }
    }
  ],
  ledger: [
    { v: 3.14, calc: () => +Math.PI.toFixed(2), note: 'sections at 0 %' },
    { v: 1.54, calc: () => +(Math.PI * 0.49).toFixed(2), note: 'cone/pyramid 30 %' },
    { v: 0.79, calc: () => +(Math.PI * 0.25).toFixed(2), note: 'cone/pyramid 50 %' },
    { v: 0.13, calc: () => +(Math.PI * 0.04).toFixed(2), note: 'cone/pyramid 80 %' },
    { v: 2.86, calc: () => +(Math.PI * (1 - 0.09)).toFixed(2), note: 'sphere 30 %' },
    { v: 2.36, calc: () => +(Math.PI * 0.75).toFixed(2), note: 'sphere 50 %' },
    { v: 1.13, calc: () => +(Math.PI * 0.36).toFixed(2), note: 'sphere 80 %' },
    { v: 0.5, calc: () => 1 - 0.5, note: 'k at 50 %' },
    { v: 25, calc: () => 5 * 5, note: 'r² example' },
    { v: 9, calc: () => 3 * 3, note: 'y² example' },
    { v: 16, calc: () => 25 - 9, note: 'rho²' },
    { v: 50.3, calc: () => 16 * Math.PI, note: 'section area' },
    { v: 125, calc: () => 5 ** 3, note: 'r³' },
    { v: 392.7, calc: () => Math.PI * 125, note: 'cylinder' },
    { v: 130.9, calc: () => Math.PI * 125 / 3, note: 'cone' },
    { v: 261.8, calc: () => 2 * Math.PI * 125 / 3, note: 'hemisphere' },
    { v: 523.6, calc: () => 4 * Math.PI * 125 / 3, note: 'sphere' },
    { v: 125.7, calc: () => 40 * Math.PI, note: 'quiz 1' },
    { v: 138.2, calc: () => 44 * Math.PI, note: 'quiz 1 wrong' },
    { v: 62.8, calc: () => 20 * Math.PI, note: 'quiz 1 wrong' },
    { v: 100, calc: () => 10 * 10, note: 'quiz 2' },
    { v: 36, calc: () => 6 * 6, note: 'quiz 2' },
    { v: 64, calc: () => 100 - 36, note: 'quiz 2' },
    { v: 201.1, calc: () => 64 * Math.PI, note: 'quiz 2' },
    { v: 113.1, calc: () => 36 * Math.PI, note: 'quiz 2 wrong' },
    { v: 314.2, calc: () => 100 * Math.PI, note: 'quiz 2 wrong' }
  ]
});
