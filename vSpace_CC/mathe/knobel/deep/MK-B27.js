/* MK-B27 · Wissen: Flächenverhältnisse: teilen statt messen */
Lab.deep({
  id: 'MK-B27',
  lead: {
    de: 'Zwei Dreiecke mit gleicher Höhe verhalten sich wie ihre Grundseiten. Aus diesem einen Satz lassen sich erstaunlich viele Wettbewerbsaufgaben lösen, ganz ohne Lineal.',
    zh: '两个等高三角形的面积之比等于底边之比。仅凭这一句话，就能解决许多竞赛题，根本不用尺子。',
    en: 'Two triangles with equal height are in the ratio of their bases. From this one sentence astonishingly many competition problems can be solved, entirely without a ruler.'
  },
  seen: {
    de: '<table><tr><th>BD : DC</th><th>AE : ED</th><th>ABE</th><th>AEC</th><th>BDE</th><th>DCE</th></tr><tr><td>1 : 1</td><td>1 : 1</td><td>36</td><td>36</td><td>36</td><td>36</td></tr><tr><td>1 : 2</td><td>1 : 1</td><td>24</td><td>48</td><td>24</td><td>48</td></tr><tr><td>1 : 3</td><td>2 : 1</td><td>24</td><td>72</td><td>12</td><td>36</td></tr></table>',
    zh: '<table><tr><th>BD : DC</th><th>AE : ED</th><th>ABE</th><th>AEC</th><th>BDE</th><th>DCE</th></tr><tr><td>1 : 1</td><td>1 : 1</td><td>36</td><td>36</td><td>36</td><td>36</td></tr><tr><td>1 : 2</td><td>1 : 1</td><td>24</td><td>48</td><td>24</td><td>48</td></tr><tr><td>1 : 3</td><td>2 : 1</td><td>24</td><td>72</td><td>12</td><td>36</td></tr></table>',
    en: '<table><tr><th>BD : DC</th><th>AE : ED</th><th>ABE</th><th>AEC</th><th>BDE</th><th>DCE</th></tr><tr><td>1 : 1</td><td>1 : 1</td><td>36</td><td>36</td><td>36</td><td>36</td></tr><tr><td>1 : 2</td><td>1 : 1</td><td>24</td><td>48</td><td>24</td><td>48</td></tr><tr><td>1 : 3</td><td>2 : 1</td><td>24</td><td>72</td><td>12</td><td>36</td></tr></table>'
  },
  why: {
    de: '**Warum kommt es nur auf die Grundseiten an?** Die Fläche eines Dreiecks ist Grundseite mal Höhe durch zwei. Liegen zwei Grundseiten auf derselben Geraden und ist die Spitze dieselbe, so ist auch die Höhe dieselbe. Beim Vergleich kürzt sie sich weg. Man muss sie nie ausrechnen.\n\n**Warum darf die Spitze wandern?** Verschiebt man A parallel zu BC, bleibt der Abstand zur Geraden gleich. Also bleibt jede Fläche gleich. In Wettbewerben ersetzt man deshalb ein unbequemes Dreieck durch ein anderes mit gleicher Grundseite und gleicher Höhe.\n\n**Wie rechnet man in zwei Schritten?** Zuerst AD: Es teilt das Ganze im Verhältnis BD : DC. Dann E auf AD: Für die Dreiecke ABE und BDE liegen die Grundseiten AE und ED auf derselben Geraden, und beide haben die Spitze B. Ihr Verhältnis ist AE : ED. Man **multipliziert** also Anteile: Ein Drittel, davon die Hälfte, ist ein Sechstel.\n\n**Warum stimmt die Regel im Viereck?** Die Diagonalen schneiden sich in S. Von B aus gesehen teilt S die Strecke AC im Verhältnis AS : SC. Also ist ABS : BCS = AS : SC. Von D aus gesehen gilt genauso DAS : CDS = AS : SC. Beide Verhältnisse sind gleich. Über Kreuz multipliziert erhält man ABS · CDS = BCS · DAS: Gegenüberliegende Flächen haben gleiche Produkte.\n\n**Was ist im Trapez besonders?** Ist AB parallel zu CD, so haben ABC und ABD dieselbe Grundseite AB und gleiche Höhe, also gleiche Fläche. Zieht man von beiden das gemeinsame Dreieck ABS ab, bleiben BCS und DAS übrig. Diese beiden sind im Trapez immer **gleich groß**.\n\n**Musterlösung: der Schwerpunkt.** „Im Dreieck ABC ist D die Mitte von BC und E die Mitte von AC. AD und BE schneiden sich in S. Zeige AS : SD = 2 : 1. Die Dreiecke ABD und ABE haben beide die halbe Fläche des Ganzen. Zieht man von beiden ABS ab, folgt: BDS und AES sind gleich groß, beide haben die Fläche f. Weil D die Mitte von BC ist, hat auch DCS die Fläche f. Weil E die Mitte von AC ist, hat auch CES die Fläche f. Das Dreieck ADC ist die Hälfte des Ganzen und besteht aus AES, CES und DCS, also aus 3f. Damit ist ABD ebenfalls 3f groß, und ABS = 3f − f = 2f. Nun haben ABS und BDS dieselbe Spitze B. Also ist AS : SD = 2f : f = 2 : 1.“\n\nKein einziger Winkel und keine Länge kam vor. Gerechnet wurde nur mit Flächen, und erst der letzte Satz übersetzt zurück in Strecken.',
    zh: '**为什么只看底边？** 三角形面积是底乘高除以二。如果两条底边在同一条直线上，顶点又相同，高也就相同。比较时高被约掉，根本不用算。\n\n**为什么顶点可以移动？** A 平行于 BC 移动，到直线的距离不变，所以每块面积都不变。竞赛中常用这个办法，把不方便的三角形换成同底等高的另一个。\n\n**怎样分两步算？** 先看 AD：它按 BD : DC 分整体。再看 AD 上的 E：三角形 ABE 与 BDE 的底 AE、ED 在同一直线上，顶点都是 B，面积之比是 AE : ED。所以要把份额**相乘**：三分之一的一半是六分之一。\n\n**四边形中的规则为什么成立？** 对角线交于 S。从 B 看，S 把 AC 分成 AS : SC，所以 ABS : BCS = AS : SC。从 D 看，同样 DAS : CDS = AS : SC。两个比相等。交叉相乘得 ABS × CDS = BCS × DAS：相对的面积乘积相等。\n\n**梯形有什么特别？** 如果 AB 平行于 CD，那么 ABC 与 ABD 同底 AB 且等高，面积相等。各减去公共的三角形 ABS，剩下 BCS 和 DAS。所以在梯形中，这两块总是**一样大**。\n\n**标准解答：重心。** “在三角形 ABC 中，D 是 BC 的中点，E 是 AC 的中点，AD 与 BE 交于 S。证明 AS : SD = 2 : 1。三角形 ABD 与 ABE 都是整体的一半。各减去 ABS，得 BDS 与 AES 一样大，设面积都是 f。因为 D 是 BC 的中点，DCS 的面积也是 f。因为 E 是 AC 的中点，CES 的面积也是 f。三角形 ADC 是整体的一半，由 AES、CES 和 DCS 组成，即 3f。所以 ABD 也是 3f，ABS = 3f − f = 2f。ABS 与 BDS 有相同的顶点 B，因此 AS : SD = 2f : f = 2 : 1。”\n\n没有用到任何角度或长度，只用面积来计算，最后一句才翻译回线段。',
    en: '**Why do only the bases matter?** The area of a triangle is base times height divided by two. If two bases lie on the same line and the tip is the same, the height is the same too. In the comparison it cancels out. You never have to work it out.\n\n**Why may the tip move?** If A is moved parallel to BC, the distance from the line stays the same. So every area stays the same. In competitions an awkward triangle is therefore replaced by another with the same base and equal height.\n\n**How do you calculate in two steps?** First AD: it divides the whole in the ratio BD : DC. Then E on AD: for the triangles ABE and BDE the bases AE and ED lie on the same line, and both have the tip B. Their ratio is AE : ED. So you **multiply** shares: a third, and half of it, is a sixth.\n\n**Why is the rule in the quadrilateral right?** The diagonals cross at S. Seen from B, S divides the line AC in the ratio AS : SC. So ABS : BCS = AS : SC. Seen from D, likewise DAS : CDS = AS : SC. Both ratios are equal. Multiplied crosswise this gives ABS · CDS = BCS · DAS: opposite areas have equal products.\n\n**What is special in a trapezium?** If AB is parallel to CD, then ABC and ABD have the same base AB and equal height, so equal area. If you subtract the common triangle ABS from both, BCS and DAS are left. In a trapezium these two are always **equally large**.\n\n**Model solution: the centroid.** “In the triangle ABC, D is the midpoint of BC and E the midpoint of AC. AD and BE cross at S. Show AS : SD = 2 : 1. The triangles ABD and ABE both have half the area of the whole. If you subtract ABS from both, it follows: BDS and AES are equally large, both have the area f. Because D is the midpoint of BC, DCS also has the area f. Because E is the midpoint of AC, CES also has the area f. The triangle ADC is half of the whole and consists of AES, CES and DCS, so of 3f. So ABD is also 3f, and ABS = 3f − f = 2f. Now ABS and BDS have the same tip B. So AS : SD = 2f : f = 2 : 1.”\n\nNot a single angle and no length occurred. Only areas were calculated with, and only the last sentence translates back into lines.'
  },
  formula: {
    intro: { de: 'D liegt auf der Seite BC des Dreiecks ABC:', zh: 'D 在三角形 ABC 的边 BC 上：', en: 'D lies on the side BC of the triangle ABC:' },
    eq: { de: 'Fläche ABD : Fläche ADC = BD : DC', zh: '面积 ABD : 面积 ADC = BD : DC', en: 'area ABD : area ADC = BD : DC' },
    read: { de: 'Die beiden Teile verhalten sich wie ihre Grundseiten.', zh: '两部分之比等于底边之比。', en: 'The two parts are in the ratio of their bases.' },
    symbols: [
      ['ABD, ADC', { de: 'die beiden Teildreiecke', zh: '两个小三角形', en: 'the two partial triangles' }],
      ['BD, DC', { de: 'ihre Grundseiten auf BC', zh: '它们在 BC 上的底', en: 'their bases on BC' }]
    ],
    example: {
      de: 'BD = 3, DC = 9, ganze Fläche 144: Die Teile sind 36 und 108.',
      zh: 'BD = 3，DC = 9，总面积 144：两部分是 36 和 108。',
      en: 'BD = 3, DC = 9, whole area 144: the parts are 36 and 108.'
    },
    deeper: {
      de: 'Teilt man jede Seite eines Dreiecks im Verhältnis 1 : 2 und verbindet jede Ecke mit dem Teilpunkt gegenüber, immer im selben Umlaufsinn, so entsteht in der Mitte ein kleines Dreieck. Es ist genau **ein Siebtel** des großen, egal welche Form dieses hat.',
      zh: '把三角形每条边按 1 : 2 分，再按同一绕行方向把每个顶点与对边的分点相连，中间就出现一个小三角形。不管大三角形是什么形状，它正好是大三角形的**七分之一**。',
      en: 'If every side of a triangle is divided in the ratio 1 : 2 and every corner is joined to the dividing point opposite, always in the same sense of rotation, a small triangle arises in the middle. It is exactly **one seventh** of the large one, no matter what shape that has.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Drittel und die Hälfte ergibt zusammen fünf Sechstel.“', zh: '“三分之一加一半等于六分之五。”', en: '“A third and a half make five sixths together.”' },
      fix: {
        de: 'Es geht um die Hälfte **von** einem Drittel. Anteile von Anteilen multipliziert man.',
        zh: '这里是三分之一**的**一半。份额的份额要相乘。',
        en: 'It is about half **of** a third. Shares of shares are multiplied.'
      }
    },
    {
      claim: {
        de: '„BD ist doppelt so lang, also ist die Fläche viermal so groß.“',
        zh: '“BD 是两倍长，所以面积是四倍。”',
        en: '“BD is twice as long, so the area is four times as large.”'
      },
      fix: {
        de: 'Das gilt nur, wenn **alle** Längen doppelt sind. Hier bleibt die Höhe gleich.',
        zh: '那只在**所有**长度都加倍时成立。这里高不变。',
        en: 'That holds only if **all** lengths are doubled. Here the height stays the same.'
      }
    },
    {
      claim: { de: '„Gegenüberliegende Teile im Viereck sind gleich groß.“', zh: '“四边形中相对的部分一样大。”', en: '“Opposite parts in the quadrilateral are equally large.”' },
      fix: {
        de: 'Gleich sind nur ihre **Produkte**. Im Trapez sind allein die beiden seitlichen gleich.',
        zh: '相等的只是**乘积**。在梯形中，只有两侧的两块相等。',
        en: 'Only their **products** are equal. In a trapezium only the two at the sides are equal.'
      }
    }
  ],
  life: {
    de: '**Grundstücke teilen:** Ein dreieckiges Feld soll im Verhältnis 2 : 3 geteilt werden. Man steckt auf einer Seite zwei Fünftel ab und zieht von dort eine gerade Grenze zur Ecke gegenüber.\n\n**Computerspiele:** Jeder Punkt in einem Dreieck wird durch drei Flächenanteile beschrieben. Damit mischt der Rechner die Farben der drei Ecken.\n\n**Zum Ausprobieren:** Zeichne auf Karton ein Dreieck, teile es von einer Ecke aus im Verhältnis 1 : 2 und wiege beide Teile auf der Küchenwaage.\n\n**Aufgabe zum Weiterdenken:** In einem Trapez mit AB parallel zu CD sind die Dreiecke ABS und CDS 9 und 4 groß. Wie groß ist das ganze Trapez? Tipp: Benutze beide Regeln, die für alle Vierecke und die für das Trapez.',
    zh: '**分土地：** 一块三角形田地要按 2 : 3 分。在一条边上量出五分之二，再从那里向对面的顶点拉一条直线作为边界。\n\n**电子游戏：** 三角形中的每一点都用三份面积来描述，计算机据此混合三个顶点的颜色。\n\n**动手试试：** 在硬纸上画一个三角形，从一个顶点出发按 1 : 2 分开，再用厨房秤称两部分。\n\n**思考题：** 梯形中 AB 平行于 CD，三角形 ABS 和 CDS 的面积是 9 和 4。整个梯形有多大？提示：两条规则都要用，一条适用于所有四边形，一条适用于梯形。',
    en: '**Dividing land:** a triangular field is to be divided in the ratio 2 : 3. You mark two fifths on one side and draw a straight border from there to the corner opposite.\n\n**Computer games:** every point in a triangle is described by three shares of area. With them the computer mixes the colours of the three corners.\n\n**Try it out:** draw a triangle on cardboard, divide it from one corner in the ratio 1 : 2 and weigh both parts on kitchen scales.\n\n**A problem to think about:** in a trapezium with AB parallel to CD the triangles ABS and CDS have the areas 9 and 4. How large is the whole trapezium? Hint: use both rules, the one for all quadrilaterals and the one for the trapezium.'
  },
  quiz: [
    {
      q: {
        de: 'D teilt BC im Verhältnis 2 : 3, E teilt AD im Verhältnis AE : ED = 1 : 3. Welcher Anteil ist ABE?',
        zh: 'D 按 2 : 3 分 BC，E 按 AE : ED = 1 : 3 分 AD。ABE 占几分之几？',
        en: 'D divides BC in the ratio 2 : 3, E divides AD in the ratio AE : ED = 1 : 3. What share is ABE?'
      },
      options: [{ de: '1/6', zh: '1/6', en: '1/6' }, { de: '2/15', zh: '2/15', en: '2/15' }, { de: '1/10', zh: '1/10', en: '1/10' }],
      answer: 2,
      explain: { de: '2/5 · 1/4 = 2/20 = 1/10.', zh: '2/5 × 1/4 = 2/20 = 1/10。', en: '2/5 · 1/4 = 2/20 = 1/10.' }
    },
    {
      q: {
        de: 'Die drei Seitenhalbierenden teilen ein Dreieck in sechs Teile. Was weiß man über ihre Flächen?',
        zh: '三条中线把三角形分成六块。关于它们的面积知道什么？',
        en: 'The three medians divide a triangle into six parts. What is known about their areas?'
      },
      options: [
        { de: 'Alle sechs sind gleich groß.', zh: '六块一样大。', en: 'All six are equally large.' },
        { de: 'Das gilt nur im gleichseitigen Dreieck.', zh: '只有等边三角形才一样大。', en: 'That holds only in an equilateral triangle.' },
        { de: 'Immer zwei sind gleich groß, sonst nichts.', zh: '只是两两相等，别的不知道。', en: 'Two at a time are equal, nothing else.' }
      ],
      answer: 0,
      explain: { de: 'In der Musterlösung kam überall dieselbe Fläche f heraus.', zh: '标准解答中处处得到同样的面积 f。', en: 'In the model solution the same area f came out everywhere.' }
    },
    {
      q: {
        de: 'In einem Viereck sind die vier Teile reihum x, 5, 8 und 10 groß. Wie groß ist x?',
        zh: '四边形的四块依次是 x、5、8、10。x 是多少？',
        en: 'In a quadrilateral the four parts going round are x, 5, 8 and 10. How large is x?'
      },
      options: [{ de: '7', zh: '7', en: '7' }, { de: '6,25', zh: '6.25', en: '6.25' }, { de: '4', zh: '4', en: '4' }],
      answer: 1,
      explain: {
        de: 'x liegt der 8 gegenüber: x · 8 = 5 · 10, also x = 6,25.',
        zh: 'x 与 8 相对：x × 8 = 5 × 10，所以 x = 6.25。',
        en: 'x is opposite the 8: x · 8 = 5 · 10, so x = 6.25.'
      }
    }
  ],
  ledger: [
    { v: 36, calc: () => 144 * 3 / 12, note: '' },
    { v: 108, calc: () => 144 * 9 / 12, note: '' },
    { v: 24, calc: () => 4 * 6, note: '' },
    { v: 48, calc: () => 8 * 6, note: '' },
    { v: 72, calc: () => 9 * 8, note: '' },
    { v: 12, calc: () => 3 * 4, note: '' },
    { v: 6.25, calc: () => 50 / 8, note: '' }
  ]
});
