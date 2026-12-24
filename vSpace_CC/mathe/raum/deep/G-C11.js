/* G-C11 · Wissen: Pyramidenstumpf und Kegelstumpf / 棱台与圆台 / Frustums of pyramids and cones */
Lab.deep({
  id: 'G-C11',
  lead: {
    de: 'Schneidest du von einer Pyramide oder einem Kegel parallel zur Grundfläche die Spitze ab, bleibt ein [[stumpf|Stumpf]] übrig. Sein [[volumen|Volumen]] ist das Volumen des ganzen Körpers minus das Volumen der Spitze. Die Spitze ist eine verkleinerte Kopie des Ganzen: Sind ihre Längen k-mal so groß, ist ihr Volumen **k³**-mal so groß.',
    zh: '把一个棱锥或圆锥沿平行于底面的方向切去顶部，剩下的就是[[stumpf|台体]]。它的[[volumen|体积]]等于整个立体的体积减去顶部的体积。顶部是整体的缩小版：如果它的长度是原来的 k 倍，它的体积就是原来的 **k³** 倍。',
    en: 'If you cut the tip off a pyramid or a cone parallel to the base, a [[stumpf|frustum]] remains. Its [[volumen|volume]] is the volume of the whole solid minus the volume of the top. The top is a reduced copy of the whole: if its lengths are k times as large, its volume is **k³** times as large.'
  },
  seen: {
    de: `Am Anfang stand eine quadratische [[pyramide|Pyramide]] mit der Grundkante 6 cm und der Höhe 8 cm vor dir. Ihr Volumen ist V = ⅓ · 36 · 8 = 96 cm³. Ein Schnitt parallel zur Grundfläche teilt sie in einen blauen Stumpf unten und eine orange Spitze oben.

Du hast vorhergesagt, welcher Anteil im Stumpf steckt, wenn der Schnitt auf halber Höhe liegt. Dann hast du den Regler „Höhe des Stumpfs (cm)“ auf 4 gestellt und die Spitze abgehoben. Das Labor zeigt: Der Stumpf hat V = 84 cm³, das sind **87,5 %**. Für die Spitze bleiben nur 12 cm³.

Danach hast du die kleinste Stumpfhöhe in ganzen Zentimetern gesucht, bei der der Stumpf mehr als die Hälfte enthält:

<table><tr><th>Höhe des Stumpfs</th><th>Stumpf</th><th>Spitze</th><th>Anteil des Stumpfs</th></tr><tr><td>1 cm</td><td>31,69 cm³</td><td>64,31 cm³</td><td>33,0 %</td></tr><tr><td>2 cm</td><td>55,5 cm³</td><td>40,5 cm³</td><td>57,8 %</td></tr><tr><td>4 cm</td><td>84 cm³</td><td>12 cm³</td><td>87,5 %</td></tr></table>

Schon 2 cm, also ein Viertel der Höhe, reichen. Zum Schluss hast du zu einem [[kegel|Kegel]] mit Radius 3 cm und Höhe 8 cm gewechselt. Bei 4 cm Stumpfhöhe hat der Kegelstumpf V ≈ 65,97 cm³ und die Spitze 9,42 cm³. Die Zahlen in cm³ sind andere als bei der Pyramide, der Anteil ist aber wieder 87,5 %.`,
    zh: `一开始你面前是一个正四[[pyramide|棱锥]]，底边长 6 cm，高 8 cm。它的体积是 V = ⅓ · 36 · 8 = 96 cm³。一个平行于底面的切口把它分成下面蓝色的台体和上面橙色的顶部。

你先预测：当切口在一半高度时，台体占多少。然后把滑块“台体的高（cm）”调到 4，并把顶部拿开。实验室显示：台体 V = 84 cm³，占 **87.5 %**。顶部只剩 12 cm³。

接着你寻找台体包含一半以上体积时的最小高度（整厘米）：

<table><tr><th>台体的高</th><th>台体</th><th>顶部</th><th>台体所占比例</th></tr><tr><td>1 cm</td><td>31.69 cm³</td><td>64.31 cm³</td><td>33.0 %</td></tr><tr><td>2 cm</td><td>55.5 cm³</td><td>40.5 cm³</td><td>57.8 %</td></tr><tr><td>4 cm</td><td>84 cm³</td><td>12 cm³</td><td>87.5 %</td></tr></table>

2 cm，也就是高的四分之一，就已经够了。最后你换成了半径 3 cm、高 8 cm 的[[kegel|圆锥]]。台体高 4 cm 时，圆台 V ≈ 65.97 cm³，顶部 9.42 cm³。以 cm³ 为单位的数值和棱锥的不同，但比例又是 87.5 %。`,
    en: `At the start a square [[pyramide|pyramid]] with a base edge of 6 cm and a height of 8 cm stood in front of you. Its volume is V = ⅓ · 36 · 8 = 96 cm³. A cut parallel to the base divides it into a blue frustum below and an orange top above.

You predicted what share is in the frustum when the cut is at half the height. Then you set the slider "Height of the frustum (cm)" to 4 and lifted off the top. The lab shows: the frustum has V = 84 cm³, that is **87.5 %**. Only 12 cm³ are left for the top.

Next you looked for the smallest frustum height in whole centimetres at which the frustum contains more than half:

<table><tr><th>height of frustum</th><th>frustum</th><th>top</th><th>share of frustum</th></tr><tr><td>1 cm</td><td>31.69 cm³</td><td>64.31 cm³</td><td>33.0 %</td></tr><tr><td>2 cm</td><td>55.5 cm³</td><td>40.5 cm³</td><td>57.8 %</td></tr><tr><td>4 cm</td><td>84 cm³</td><td>12 cm³</td><td>87.5 %</td></tr></table>

Just 2 cm, a quarter of the height, is enough. Finally you switched to a [[kegel|cone]] with radius 3 cm and height 8 cm. At a frustum height of 4 cm the frustum of the cone has V ≈ 65.97 cm³ and the top 9.42 cm³. The numbers in cm³ differ from those of the pyramid, but the share is again 87.5 %.`
  },
  why: {
    de: `**Warum ist die Spitze eine verkleinerte Kopie?** Stell dir vom obersten Punkt des Körpers gerade Strecken zu allen Punkten am Rand der Grundfläche vor. Der Schnitt liegt parallel zur Grundfläche. Nach den [[strahlensatz|Strahlensätzen]] teilt er jede dieser Strecken im selben Verhältnis. Liegt er auf dem halben Weg von der Spitze zum Boden, ist jede Strecke in der Schnittfläche halb so lang wie die entsprechende Strecke unten. Die Spitze ist also zum ganzen Körper [[aehnlich|ähnlich]]. Ihr Faktor ist

k = Höhe der Spitze : ganze Höhe.

**Warum wird aus k beim Volumen k³?** Denke dir den Körper aus sehr vielen winzigen Würfeln gebaut. Verkleinerst du ihn mit dem Faktor k, wird jede Kante jedes Würfels k-mal so lang. Ein Würfel hat drei Richtungen: Länge, Breite und Höhe. Sein Volumen wird also k · k · k = k³-mal so groß. Das gilt für jeden einzelnen Würfel und damit für den ganzen Körper. Je kleiner die Würfel sind, desto genauer füllen sie auch schräge und runde Formen aus.

Darum ist es egal, ob die Grundfläche ein Quadrat oder ein Kreis ist: Bei k = ½ hat die Spitze immer ⅛ des Volumens, und für den Stumpf bleiben ⅞.

**Warum steckt unten so viel?** Die Pyramide ist unten breit und oben schmal. Die untere Hälfte der Höhe fasst 84 cm³, die obere nur 12 cm³, also ist unten siebenmal so viel. Es ist wie bei einem Sandhaufen: Ganz oben liegt nur wenig Sand, das meiste liegt nahe am Boden.`,
    zh: `**为什么顶部是缩小版？** 想象从立体的最高点向底面边缘的所有点连线段。切口与底面平行。根据[[strahlensatz]]，它把每一条这样的线段都按同一比例分开。如果切口在从顶点到底面的正中间，切面里的每一条线段都是下面对应线段的一半长。所以顶部与整个立体[[aehnlich]]。它的比例是

k = 顶部的高 : 整体的高。

**为什么长度是 k 倍，体积就是 k³ 倍？** 设想这个立体由非常多的小正方体搭成。用比例 k 把它缩小，每个小正方体的每条棱都变成原来的 k 倍。正方体有三个方向：长、宽、高。所以它的体积变成原来的 k · k · k = k³ 倍。这对每一个小正方体都成立，因而对整个立体也成立。小正方体越小，填充斜面和曲面就越精确。

因此底面是正方形还是圆并不重要：k = ½ 时，顶部总是占体积的 ⅛，台体占 ⅞。

**为什么下面装得这么多？** 棱锥下面宽、上面窄。下半段高度装 84 cm³，上半段只有 12 cm³，下面是上面的七倍。就像一堆沙子：最顶上只有很少的沙，大部分都靠近地面。`,
    en: `**Why is the top a reduced copy?** Imagine straight segments from the apex to all points on the edge of the base. The cut is parallel to the base. By the [[strahlensatz|intercept theorems]] it divides each of these segments in the same ratio. If it lies halfway from the apex to the bottom, every segment in the cut face is half as long as the corresponding segment below. So the top is [[aehnlich|similar]] to the whole solid. Its factor is

k = height of the top : whole height.

**Why does k become k³ for the volume?** Think of the solid as built from very many tiny cubes. If you shrink it by the factor k, every edge of every cube becomes k times as long. A cube has three directions: length, width and height. So its volume becomes k · k · k = k³ times as large. This holds for every single cube and therefore for the whole solid. The smaller the cubes, the more exactly they also fill slanted and round shapes.

That is why it does not matter whether the base is a square or a circle: with k = ½ the top always has ⅛ of the volume, and ⅞ are left for the frustum.

**Why is so much at the bottom?** The pyramid is wide at the bottom and narrow at the top. The lower half of the height holds 84 cm³, the upper half only 12 cm³, so there is seven times as much below. It is like a pile of sand: only a little sand lies at the very top, most of it lies near the ground.`
  },
  formula: {
    intro: {
      de: 'Du berechnest zuerst den ganzen Körper, dann die Spitze und ziehst ab.',
      zh: '先算整个立体，再算顶部，然后相减。',
      en: 'First calculate the whole solid, then the top, and subtract.'
    },
    eq: { de: 'V(Stumpf) = V − V(Spitze)    V(Spitze) = k³ · V', zh: 'V（台体）= V − V（顶部）    V（顶部）= k³ · V', en: 'V(frustum) = V − V(top)    V(top) = k³ · V' },
    read: {
      de: 'Volumen des Stumpfs gleich ganzes Volumen minus Volumen der Spitze. Das Volumen der Spitze ist k hoch drei mal das ganze Volumen.',
      zh: '台体体积等于整体体积减去顶部体积。顶部体积等于 k 的三次方乘整体体积。',
      en: 'The volume of the frustum equals the whole volume minus the volume of the top. The volume of the top is k cubed times the whole volume.'
    },
    symbols: [
      ['V', { de: 'Volumen des ganzen Körpers, V = ⅓ · Grundfläche · Höhe (in cm³)', zh: '整个立体的体积，V = ⅓ · 底面积 · 高（单位 cm³）', en: 'volume of the whole solid, V = ⅓ · base area · height (in cm³)' }],
      ['k', { de: 'Höhe der Spitze geteilt durch die ganze Höhe (ohne Einheit)', zh: '顶部的高除以整体的高（没有单位）', en: 'height of the top divided by the whole height (no unit)' }]
    ],
    example: {
      de: `**Pyramide, Stumpfhöhe 2 cm:** Die Spitze ist 8 cm − 2 cm = 6 cm hoch, also k = 6 : 8 = ¾. V(Spitze) = (¾)³ · 96 cm³ = 40,5 cm³. V(Stumpf) = 96 cm³ − 40,5 cm³ = **55,5 cm³**.

**Kegel, Stumpfhöhe 4 cm:** Zuerst V = ⅓ · π · 3² · 8 cm³ = 24π cm³. Mit k = ½ ist V(Stumpf) = ⅞ · 24π cm³ = 21π cm³ ≈ **65,97 cm³**.`,
      zh: `**棱锥，台体高 2 cm：** 顶部高 8 cm − 2 cm = 6 cm，所以 k = 6 : 8 = ¾。V（顶部）= (¾)³ · 96 cm³ = 40.5 cm³。V（台体）= 96 cm³ − 40.5 cm³ = **55.5 cm³**。

**圆锥，台体高 4 cm：** 先算 V = ⅓ · π · 3² · 8 cm³ = 24π cm³。k = ½，所以 V（台体）= ⅞ · 24π cm³ = 21π cm³ ≈ **65.97 cm³**。`,
      en: `**Pyramid, frustum height 2 cm:** the top is 8 cm − 2 cm = 6 cm high, so k = 6 : 8 = ¾. V(top) = (¾)³ · 96 cm³ = 40.5 cm³. V(frustum) = 96 cm³ − 40.5 cm³ = **55.5 cm³**.

**Cone, frustum height 4 cm:** first V = ⅓ · π · 3² · 8 cm³ = 24π cm³. With k = ½, V(frustum) = ⅞ · 24π cm³ = 21π cm³ ≈ **65.97 cm³**.`
    },
    deeper: {
      de: 'Kennst du nur die Höhe h des Stumpfs, die Grundfläche G und die Deckfläche D, hilft die Formel V = h/3 · (G + √(G · D) + D). Sie folgt aus derselben Differenz, wenn man die ganze Höhe mithilfe von h, G und D ausdrückt. Probe an der Pyramide mit h = 4 cm: G = 36 cm², D = 9 cm², √(G · D) = 18 cm², also V = 4/3 · 63 cm³ = 84 cm³.',
      zh: '如果只知道台体的高 h、下底面积 G 和上底面积 D，可以用公式 V = h/3 · (G + √(G · D) + D)。把整体的高用 h、G、D 表示出来，由同样的相减就能得到它。用棱锥验算，h = 4 cm：G = 36 cm²，D = 9 cm²，√(G · D) = 18 cm²，所以 V = 4/3 · 63 cm³ = 84 cm³。',
      en: 'If you only know the height h of the frustum, the bottom area G and the top area D, the formula V = h/3 · (G + √(G · D) + D) helps. It follows from the same difference when the whole height is expressed using h, G and D. Check with the pyramid and h = 4 cm: G = 36 cm², D = 9 cm², √(G · D) = 18 cm², so V = 4/3 · 63 cm³ = 84 cm³.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein Schnitt auf halber Höhe halbiert das Volumen.“', zh: '“在一半高度切开，体积也就对半分。”', en: '"A cut at half the height halves the volume."' },
      fix: {
        de: 'Die obere Hälfte ist viel schmaler als die untere. Die Spitze hat nur (½)³ = ⅛ des Volumens, also 12 cm³ von 96 cm³.',
        zh: '上半部分比下半部分窄得多。顶部只占体积的 (½)³ = ⅛，即 96 cm³ 中的 12 cm³。',
        en: 'The upper half is much narrower than the lower one. The top has only (½)³ = ⅛ of the volume, that is 12 cm³ of 96 cm³.'
      }
    },
    {
      claim: { de: '„k ist die Höhe des Stumpfs geteilt durch die ganze Höhe.“', zh: '“k 是台体的高除以整体的高。”', en: '"k is the height of the frustum divided by the whole height."' },
      fix: {
        de: 'k gehört zur **Spitze**, denn nur sie ist eine verkleinerte Kopie. Bei 2 cm Stumpfhöhe ist k = 6 : 8 = ¾ und nicht 2 : 8.',
        zh: 'k 属于**顶部**，因为只有顶部是整体的缩小版。台体高 2 cm 时，k = 6 : 8 = ¾，而不是 2 : 8。',
        en: 'k belongs to the **top**, because only the top is a reduced copy. At a frustum height of 2 cm, k = 6 : 8 = ¾, not 2 : 8.'
      }
    },
    {
      claim: { de: '„Das Volumen des Stumpfs ist Grundfläche mal Stumpfhöhe.“', zh: '“台体体积等于底面积乘台体的高。”', en: '"The volume of the frustum is base area times frustum height."' },
      fix: {
        de: 'So rechnet man ein Prisma oder einen Zylinder, die oben so breit sind wie unten. Bei 4 cm käme 36 cm² · 4 cm = 144 cm³ heraus, mehr als die ganze Pyramide mit 96 cm³.',
        zh: '这是棱柱或圆柱的算法，它们上下一样宽。高 4 cm 时会得到 36 cm² · 4 cm = 144 cm³，比整个棱锥的 96 cm³ 还大。',
        en: 'That is how you calculate a prism or a cylinder, which are as wide at the top as at the bottom. At 4 cm you would get 36 cm² · 4 cm = 144 cm³, more than the whole pyramid with 96 cm³.'
      }
    },
    {
      claim: { de: '„Beim Kegel ist der Anteil des Stumpfs ein anderer als bei der Pyramide, weil die Grundfläche rund ist.“', zh: '“圆锥的底面是圆的，所以台体所占的比例和棱锥不一样。”', en: '"For a cone the share of the frustum differs from that of a pyramid, because the base is round."' },
      fix: {
        de: 'Der Anteil hängt nur von k ab, also davon, wo du schneidest. Bei halber Höhe sind es bei beiden Körpern 87,5 %. Verschieden sind nur die Volumen in cm³, weil die ganzen Körper verschieden groß sind: Die Pyramide hat 96 cm³, der Kegel 24π cm³.',
        zh: '比例只取决于 k，也就是在哪里切。在一半高度切时，两种立体都是 87.5 %。不同的只是以 cm³ 为单位的体积，因为整个立体的大小不同：棱锥是 96 cm³，圆锥是 24π cm³。',
        en: 'The share depends only on k, that is on where you cut. At half the height it is 87.5 % for both solids. Only the volumes in cm³ differ, because the whole solids differ in size: the pyramid has 96 cm³, the cone 24π cm³.'
      }
    }
  ],
  life: {
    de: `**Eimer, Becher und Blumentöpfe** sind oft unten schmaler als oben und haben dann ungefähr die Form eines Kegelstumpfs. Ist so ein Becher bis zur halben Höhe gefüllt, enthält er weniger als die Hälfte dessen, was hineinpasst.

**Messbecher:** Bei einem Messbecher, der nach oben breiter wird, liegen die Striche für gleiche Mengen oben enger beieinander als unten. Weiter oben braucht dieselbe Menge weniger Höhe.

In der nächsten Lektion **„Die Kugel“** geht es um einen Körper, der überhaupt keine ebene Grundfläche hat.`,
    zh: `**水桶、纸杯和花盆**常常下面比上面窄，这时它们的形状近似于圆台。这样的杯子装到一半高度时，装的东西少于总容量的一半。

**量杯：** 在向上逐渐变宽的量杯上，表示相等分量的刻度线在上面比在下面挨得更近。越往上，同样的分量需要的高度越小。

下一课**“球”**要研究一个完全没有平底面的立体。`,
    en: `**Buckets, cups and flowerpots** are often narrower at the bottom than at the top and then have roughly the shape of a frustum of a cone. When such a cup is filled to half its height, it contains less than half of what fits into it.

**Measuring jugs:** on a jug that gets wider towards the top, the marks for equal amounts are closer together at the top than at the bottom. Higher up, the same amount needs less height.

The next lesson, **"The sphere"**, is about a solid that has no flat base at all.`
  },
  quiz: [
    {
      q: { de: 'Eine Pyramide hat 540 cm³. Parallel zur Grundfläche wird eine Spitze abgeschnitten, deren Höhe ein Drittel der ganzen Höhe ist. Wie groß ist das Volumen des Stumpfs?', zh: '一个棱锥体积 540 cm³。平行于底面切下一个顶部，顶部的高是整体高的三分之一。台体的体积是多少？', en: 'A pyramid has 540 cm³. A top whose height is one third of the whole height is cut off parallel to the base. What is the volume of the frustum?' },
      options: [
        { de: '520 cm³', zh: '520 cm³', en: '520 cm³' },
        { de: '360 cm³', zh: '360 cm³', en: '360 cm³' },
        { de: '180 cm³', zh: '180 cm³', en: '180 cm³' }
      ],
      answer: 0,
      explain: { de: 'k = ⅓, also hat die Spitze (⅓)³ = 1/27 des Volumens: 540 : 27 = 20 cm³. Der Stumpf hat 540 − 20 = 520 cm³.', zh: 'k = ⅓，所以顶部占 (⅓)³ = 1/27：540 : 27 = 20 cm³。台体是 540 − 20 = 520 cm³。', en: 'k = ⅓, so the top has (⅓)³ = 1/27 of the volume: 540 : 27 = 20 cm³. The frustum has 540 − 20 = 520 cm³.' }
    },
    {
      q: { de: 'Ein Kegel ist 12 cm hoch. Der Stumpf ist 9 cm hoch. Welchen Bruchteil des Kegelvolumens hat die abgeschnittene Spitze?', zh: '一个圆锥高 12 cm，台体高 9 cm。截下的顶部占圆锥体积的几分之几？', en: 'A cone is 12 cm high. The frustum is 9 cm high. What fraction of the cone’s volume does the cut-off top have?' },
      options: [
        { de: '1/64', zh: '1/64', en: '1/64' },
        { de: '1/4', zh: '1/4', en: '1/4' },
        { de: '27/64', zh: '27/64', en: '27/64' }
      ],
      answer: 0,
      explain: { de: 'Die Spitze ist 12 − 9 = 3 cm hoch, also k = 3 : 12 = ¼. Ihr Anteil ist (¼)³ = 1/64. 27/64 erhält man, wenn man fälschlich k = ¾ nimmt.', zh: '顶部高 12 − 9 = 3 cm，所以 k = 3 : 12 = ¼。它占 (¼)³ = 1/64。如果错把 k 当作 ¾，就会得到 27/64。', en: 'The top is 12 − 9 = 3 cm high, so k = 3 : 12 = ¼. Its share is (¼)³ = 1/64. You get 27/64 if you wrongly take k = ¾.' }
    },
    {
      q: { de: 'Eine quadratische Pyramide hat die Grundkante 10 cm. Sie wird auf halber Höhe parallel zur Grundfläche geschnitten. Wie groß ist die Schnittfläche?', zh: '一个正四棱锥底边长 10 cm，在一半高度平行于底面切开。切面面积是多少？', en: 'A square pyramid has a base edge of 10 cm. It is cut parallel to the base at half its height. How large is the cut face?' },
      options: [
        { de: '25 cm²', zh: '25 cm²', en: '25 cm²' },
        { de: '50 cm²', zh: '50 cm²', en: '50 cm²' },
        { de: '12,5 cm²', zh: '12.5 cm²', en: '12.5 cm²' }
      ],
      answer: 0,
      explain: { de: 'Mit k = ½ ist die Kante der Schnittfläche 5 cm lang. Ihr Flächeninhalt ist 5 · 5 = 25 cm², also k² = ¼ der Grundfläche.', zh: 'k = ½，切面的边长是 5 cm。面积是 5 · 5 = 25 cm²，即底面积的 k² = ¼。', en: 'With k = ½ the edge of the cut face is 5 cm long. Its area is 5 · 5 = 25 cm², that is k² = ¼ of the base area.' }
    }
  ],
  ledger: [
    { v: 96, calc: () => 36 * 8 / 3, note: 'whole pyramid' },
    { v: 84, calc: () => 96 * (1 - Math.pow(4 / 8, 3)), note: 'frustum t = 4' },
    { v: 87.5, calc: () => 100 * (1 - 1 / 8), note: 'share t = 4' },
    { v: 12, calc: () => 96 / 8, note: 'top t = 4' },
    { v: 31.69, calc: () => 96 * (1 - Math.pow(7 / 8, 3)), approx: true, note: 'frustum t = 1' },
    { v: 64.31, calc: () => 96 * Math.pow(7 / 8, 3), approx: true, note: 'top t = 1' },
    { v: 33.0, calc: () => 100 * (1 - Math.pow(7 / 8, 3)), approx: true, note: 'share t = 1' },
    { v: 55.5, calc: () => 96 * (1 - Math.pow(6 / 8, 3)), note: 'frustum t = 2' },
    { v: 40.5, calc: () => 96 * Math.pow(6 / 8, 3), note: 'top t = 2' },
    { v: 57.8, calc: () => 100 * (1 - Math.pow(6 / 8, 3)), approx: true, note: 'share t = 2' },
    { v: 65.97, calc: () => 24 * Math.PI * 7 / 8, approx: true, note: 'cone frustum t = 4' },
    { v: 9.42, calc: () => 24 * Math.PI / 8, approx: true, note: 'cone top t = 4' },
    { v: 36, calc: () => 6 * 6, note: 'base area' },
    { v: 9, calc: () => 3 * 3, note: 'top area at half height' },
    { v: 18, calc: () => Math.sqrt(36 * 9), note: 'sqrt(G*D)' },
    { v: 63, calc: () => 36 + 18 + 9, note: 'bracket sum' },
    { v: 144, calc: () => 36 * 4, note: 'wrong prism calculation' },
    { v: 20, calc: () => 540 / 27, note: 'quiz 1 top' },
    { v: 520, calc: () => 540 - 540 / 27, note: 'quiz 1 frustum' },
    { v: 25, calc: () => 5 * 5, note: 'quiz 3' },
    { v: 24, calc: () => 9 * 8 / 3, note: 'cone volume / pi' },
    { v: 21, calc: () => 24 * 7 / 8, note: 'cone frustum / pi' },
    { v: 540, calc: () => 20 * 27, note: 'quiz 1 given' },
    { v: 27, calc: () => 3 ** 3, note: '3 cubed' },
    { v: 360, calc: () => 540 * 2 / 3, note: 'quiz 1 wrong option' },
    { v: 180, calc: () => 540 / 3, note: 'quiz 1 wrong option' },
    { v: 64, calc: () => 4 ** 3, note: '4 cubed' },
    { v: 50, calc: () => 100 / 2, note: 'quiz 3 wrong option' },
    { v: 12.5, calc: () => 100 / 8, note: 'quiz 3 wrong option' }
  ]
});
