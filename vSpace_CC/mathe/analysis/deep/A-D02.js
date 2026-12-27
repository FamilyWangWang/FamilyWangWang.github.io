/* A-D02 · Wissen: Die größte Schachtel / 容积最大的纸盒 / The biggest box */
Lab.deep({
  id: 'A-D02',
  lead: {
    de: 'Aus einem quadratischen Karton soll eine offene Schachtel mit möglichst großem [[volumen]] werden. Das Volumen hängt vom Ausschnitt x ab, ist also eine Funktion V(x). Am höchsten Punkt ihres Graphen ist die [[steigung]] null: **V′(x) = 0**. So lässt sich der beste Ausschnitt berechnen.',
    zh: '用一块正方形纸板做一个没有盖的盒子，要让它的[[volumen]]尽可能大。体积取决于剪去的边长 x，所以它是一个函数 V(x)。在它图像的最高点，[[steigung]]为零：**V′(x) = 0**。这样就能把最好的剪法算出来。',
    en: 'A square piece of card is to become an open box with the largest possible [[volumen]]. The volume depends on the cut x, so it is a function V(x). At the highest point of its graph the [[steigung]] is zero: **V′(x) = 0**. This lets you calculate the best cut.'
  },
  seen: {
    de: `Zuerst hattest du einen Karton mit 24 cm × 24 cm vor dir. An den vier Ecken waren Quadrate mit der Seite x rot markiert. Schneidet man sie heraus und klappt die vier Laschen hoch, entsteht die Schachtel: Ihr Boden hat die Seite 24 − 2x, weil links **und** rechts je x wegfällt, und ihre Höhe ist x.

Du hast getippt, ob 2 cm, 4 cm oder 6 cm am meisten fasst, und dann mit dem Regler **Ausschnitt x** selbst probiert. Jeder Versuch wurde ein Punkt im Graphen. Unter dem Bild stand die Rechnung zur aktuellen Schachtel. Einige Werte:

<table><tr><th>x</th><th>Bodenseite</th><th>V</th></tr><tr><td>2 cm</td><td>20 cm</td><td>800 cm³</td></tr><tr><td>3 cm</td><td>18 cm</td><td>972 cm³</td></tr><tr><td>4 cm</td><td>16 cm</td><td>1024 cm³</td></tr><tr><td>5 cm</td><td>14 cm</td><td>980 cm³</td></tr><tr><td>6 cm</td><td>12 cm</td><td>864 cm³</td></tr></table>

Danach erschien die Kurve V(x) mit ihrer grünen [[tangente]]. Links vom Gipfel stieg die Tangente, rechts fiel sie, bei x = 4 lag sie waagerecht. Hinter dem Volumen stand jetzt auch V′, zum Beispiel V′(2) = 240 und V′(6) = −144.

Am Ende kam der größere Karton mit 30 cm Seite. Dort lag der beste Ausschnitt nicht mehr bei 4 cm, sondern bei **5 cm** mit **2000 cm³**.`,
    zh: `一开始你面前是一块 24 cm × 24 cm 的纸板，四个角上用红色标出了边长为 x 的正方形。把它们剪掉，再把四条边折起来，就得到盒子：盒底的边长是 24 − 2x，因为左边**和**右边各少了一个 x；盒高是 x。

你先猜 2 cm、4 cm、6 cm 中哪个装得最多，然后用**剪去的边长 x** 滑块亲自试。每试一次，图像里就多一个点。图下面写着当前盒子的算式。部分数值如下：

<table><tr><th>x</th><th>盒底边长</th><th>V</th></tr><tr><td>2 cm</td><td>20 cm</td><td>800 cm³</td></tr><tr><td>3 cm</td><td>18 cm</td><td>972 cm³</td></tr><tr><td>4 cm</td><td>16 cm</td><td>1024 cm³</td></tr><tr><td>5 cm</td><td>14 cm</td><td>980 cm³</td></tr><tr><td>6 cm</td><td>12 cm</td><td>864 cm³</td></tr></table>

接着出现了曲线 V(x) 和它的绿色[[tangente]]。在顶峰左边切线向上走，右边向下走，在 x = 4 处切线是水平的。体积后面这时还显示 V′，例如 V′(2) = 240，V′(6) = −144。

最后换成边长 30 cm 的大纸板。最好的剪法不再是 4 cm，而是 **5 cm**，体积 **2000 cm³**。`,
    en: `First you had a 24 cm × 24 cm card in front of you. At the four corners, squares with side x were marked in red. Cut them out, fold up the four flaps, and you get the box: its base has side 24 − 2x, because x is lost on the left **and** on the right, and its height is x.

You guessed whether 2 cm, 4 cm or 6 cm holds the most, and then tried for yourself with the slider **Cut x**. Every try became a dot in the graph. Below the picture stood the calculation for the current box. Some values:

<table><tr><th>x</th><th>base side</th><th>V</th></tr><tr><td>2 cm</td><td>20 cm</td><td>800 cm³</td></tr><tr><td>3 cm</td><td>18 cm</td><td>972 cm³</td></tr><tr><td>4 cm</td><td>16 cm</td><td>1024 cm³</td></tr><tr><td>5 cm</td><td>14 cm</td><td>980 cm³</td></tr><tr><td>6 cm</td><td>12 cm</td><td>864 cm³</td></tr></table>

Then the curve V(x) appeared with its green [[tangente]]. Left of the peak the tangent rose, right of it it fell, and at x = 4 it was horizontal. After the volume, V′ was now shown too, for example V′(2) = 240 and V′(6) = −144.

At the end came the bigger card with side 30 cm. There the best cut was no longer 4 cm but **5 cm**, with **2000 cm³**.`
  },
  why: {
    de: `Zwei Dinge wirken gegeneinander. Ein größeres x macht die Schachtel höher, aber den Boden kleiner. Bei sehr kleinem x ist sie fast nur ein flaches Blatt, bei x nahe 12 cm bleibt fast kein Boden. An beiden Rändern geht V gegen 0, dazwischen ist V positiv. V ist ein Polynom, die Kurve hat also keine Sprünge. Deshalb muss es dazwischen eine größte Stelle geben.

**Warum ist dort V′ = 0?** Die [[ableitung]] V′ ist die Steigung der Tangente. Wäre sie an einer Stelle positiv, könntest du x ein wenig vergrößern und V würde wachsen. Wäre sie negativ, könntest du x ein wenig verkleinern und V würde ebenfalls wachsen. In beiden Fällen war die Stelle also nicht die größte. Für ein Maximum im Inneren bleibt nur V′ = 0.

**Umgekehrt genügt V′ = 0 allein nicht.** Auch ein tiefster Punkt hat eine waagerechte Tangente. Man prüft das Vorzeichen: Wechselt V′ von plus nach minus, steigt die Kurve erst und fällt dann – ein Hochpunkt. Das ist bei x = 4 so. Bei x = 12 wechselt V′ von minus nach plus: Die Funktion V(x) hat dort einen Tiefpunkt (größere x passen allerdings nicht mehr zur Schachtel).

**Ein anschaulicher Blick auf V′:** Vergrößere x um ein winziges Stück. Die Schachtel wird höher und gewinnt eine dünne Schicht über dem Boden (Gewinn: ungefähr Bodenfläche mal Zuwachs). Gleichzeitig rücken die vier Wände nach innen (Verlust: ungefähr Fläche der vier Wände mal Zuwachs). Solange der Boden größer ist als die Wände zusammen, lohnt sich das. Im besten Fall sind beide gleich: Bei x = 4 cm hat der Boden 256 cm², und die vier Wände haben zusammen ebenfalls 256 cm².

Stell dir eine Bergwanderung vor: Solange der Weg ansteigt, bist du noch nicht oben. Auf der Kuppe ist er für einen Augenblick eben.`,
    zh: `有两种作用互相抵消。x 越大，盒子越高，可是盒底越小。x 很小时，盒子几乎只是一张平纸；x 接近 12 cm 时，几乎没有盒底了。在两端 V 都趋于 0，中间 V 是正的。V 是多项式，曲线没有跳跃，所以中间一定有一个体积最大的位置。

**为什么那里 V′ = 0？** [[ableitung]] V′ 就是切线的斜率。假如某处它是正的，把 x 稍微调大一点，V 就会增加；假如它是负的，把 x 稍微调小一点，V 同样会增加。两种情况下，那个位置都不是最大的。所以区间内部的最大值处只能是 V′ = 0。

**反过来，只有 V′ = 0 还不够。** 最低点的切线也是水平的。要检查符号：V′ 由正变负，曲线先升后降——这是极大值点，x = 4 处就是这样。在 x = 12 处 V′ 由负变正：函数 V(x) 在那里有极小值点（不过更大的 x 已经做不出盒子了）。

**直观地看 V′：** 把 x 增大一点点。盒子变高，在盒底上方多出薄薄一层（增加量：大约是盒底面积乘以增量）。同时四面壁向里移（减少量：大约是四面壁的面积乘以增量）。只要盒底比四面壁加起来大，这样做就划算。最好的时候两者相等：x = 4 cm 时，盒底是 256 cm²，四面壁合起来也是 256 cm²。

可以想象爬山：路还在上升时，你就还没到顶；到了山顶，路有一瞬间是平的。`,
    en: `Two effects work against each other. A larger x makes the box taller but its base smaller. For a very small x it is almost a flat sheet, for x close to 12 cm there is almost no base left. At both ends V tends to 0, in between V is positive. V is a polynomial, so the curve has no jumps. Therefore there must be a largest value somewhere in between.

**Why is V′ = 0 there?** The [[ableitung]] V′ is the slope of the tangent. If it were positive somewhere, you could make x a little larger and V would grow. If it were negative, you could make x a little smaller and V would grow as well. In both cases that place was not the largest. So at a maximum inside the interval only V′ = 0 remains.

**The other way round, V′ = 0 alone is not enough.** A lowest point has a horizontal tangent too. You check the sign: if V′ changes from plus to minus, the curve first rises and then falls – a high point. That is the case at x = 4. At x = 12, V′ changes from minus to plus: the function V(x) has a low point there (although larger x no longer make a box).

**A vivid look at V′:** make x larger by a tiny amount. The box gets taller and gains a thin layer above the base (gain: roughly base area times the increase). At the same time the four walls move inwards (loss: roughly the area of the four walls times the increase). As long as the base is larger than the walls together, this pays off. At the best point both are equal: at x = 4 cm the base has 256 cm², and the four walls together also have 256 cm².

Think of a hike: as long as the path goes uphill, you are not at the top yet. On the summit it is level for a moment.`
  },
  formula: {
    intro: {
      de: 'Volumen eines Quaders: Grundfläche mal Höhe. Die Grundfläche ist (a − 2x)², die Höhe x. Dann wird abgeleitet und V′(x) = 0 gelöst.',
      zh: '长方体的体积等于底面积乘以高。底面积是 (a − 2x)²，高是 x。然后求导，再解方程 V′(x) = 0。',
      en: 'The volume of a cuboid is base area times height. The base area is (a − 2x)², the height x. Then differentiate and solve V′(x) = 0.'
    },
    eq: 'V(x) = x · (a − 2x)²    V′(x) = (a − 2x) · (a − 6x)    x = a / 6',
    read: {
      de: 'V von x gleich x mal (a minus 2 x) zum Quadrat. Der beste Ausschnitt ist ein Sechstel der Kartonseite.',
      zh: 'V(x) 等于 x 乘以 (a − 2x) 的平方。最好的剪法是纸板边长的六分之一。',
      en: 'V of x equals x times (a minus 2 x) squared. The best cut is one sixth of the side of the card.'
    },
    symbols: [
      ['a', { de: 'Seitenlänge des quadratischen Kartons in cm', zh: '正方形纸板的边长，单位 cm', en: 'side length of the square card in cm' }],
      ['x', { de: 'Seite der ausgeschnittenen Quadrate und Höhe der Schachtel in cm, mit 0 < x < a / 2', zh: '剪去的正方形边长，也是盒高，单位 cm，0 < x < a / 2', en: 'side of the cut squares and height of the box in cm, with 0 < x < a / 2' }],
      ['V(x)', { de: 'Volumen der Schachtel in cm³', zh: '盒子的体积，单位 cm³', en: 'volume of the box in cm³' }],
      ['V′(x)', { de: 'Ableitung: Änderung des Volumens je Änderung von x, in cm³ pro cm', zh: '导数：x 每变化一点时体积的变化率，单位 cm³ 每 cm', en: 'derivative: rate of change of the volume with x, in cm³ per cm' }]
    ],
    example: {
      de: `Für a = 24 cm (alle Längen in cm):

1. Ausmultiplizieren: V(x) = x · (576 − 96x + 4x²) = 4x³ − 96x² + 576x.

2. Ableiten: V′(x) = 12x² − 192x + 576.

3. Null setzen und durch 12 teilen: x² − 16x + 48 = 0.

4. Lösen: x = 8 ± √(64 − 48) = 8 ± 4, also x = 4 oder x = 12.

5. Prüfen: x = 12 liegt am Rand, dort ist V = 0. Die zweite Ableitung V″(x) = 24x − 192 ergibt bei x = 4 den Wert −96. Er ist negativ, also ein Hochpunkt.

Ergebnis: x = **4 cm** und V(4) = 4 · 16² = **1024 cm³**.`,
      zh: `取 a = 24 cm（长度单位都是 cm）：

1. 展开：V(x) = x · (576 − 96x + 4x²) = 4x³ − 96x² + 576x。

2. 求导：V′(x) = 12x² − 192x + 576。

3. 令它等于零，再除以 12：x² − 16x + 48 = 0。

4. 解方程：x = 8 ± √(64 − 48) = 8 ± 4，所以 x = 4 或 x = 12。

5. 检验：x = 12 在边界上，那里 V = 0。二阶导数 V″(x) = 24x − 192，在 x = 4 处等于 −96，是负的，所以是极大值点。

结果：x = **4 cm**，V(4) = 4 · 16² = **1024 cm³**。`,
      en: `For a = 24 cm (all lengths in cm):

1. Multiply out: V(x) = x · (576 − 96x + 4x²) = 4x³ − 96x² + 576x.

2. Differentiate: V′(x) = 12x² − 192x + 576.

3. Set to zero and divide by 12: x² − 16x + 48 = 0.

4. Solve: x = 8 ± √(64 − 48) = 8 ± 4, so x = 4 or x = 12.

5. Check: x = 12 lies on the edge, where V = 0. The second derivative V″(x) = 24x − 192 gives −96 at x = 4. It is negative, so this is a high point.

Result: x = **4 cm** and V(4) = 4 · 16² = **1024 cm³**.`
    },
    deeper: {
      de: 'Für jede Seite a geht es ohne Ausmultiplizieren, mit Produkt- und Kettenregel: V′(x) = 1 · (a − 2x)² + x · 2 · (a − 2x) · (−2). Klammert man (a − 2x) aus, bleibt (a − 2x) · (a − 2x − 4x) = (a − 2x) · (a − 6x). Die [[nullstelle|Nullstellen]] von V′ sind x = a / 2 (kein Boden) und x = a / 6. Für 0 < x < a / 6 sind beide Faktoren positiv, für a / 6 < x < a / 2 ist der zweite negativ. Damit ist a / 6 die größte Stelle im ganzen erlaubten Bereich.',
      zh: '对任意边长 a，不用展开，用乘积法则和链式法则即可：V′(x) = 1 · (a − 2x)² + x · 2 · (a − 2x) · (−2)。提出因式 (a − 2x)，得到 (a − 2x) · (a − 2x − 4x) = (a − 2x) · (a − 6x)。V′ 的[[nullstelle]]是 x = a / 2（没有盒底）和 x = a / 6。当 0 < x < a / 6 时两个因式都为正；当 a / 6 < x < a / 2 时第二个因式为负。所以在整个允许范围内，a / 6 处体积最大。',
      en: 'For any side a you can do it without multiplying out, using the product and chain rules: V′(x) = 1 · (a − 2x)² + x · 2 · (a − 2x) · (−2). Factoring out (a − 2x) leaves (a − 2x) · (a − 2x − 4x) = (a − 2x) · (a − 6x). The [[nullstelle|zeros]] of V′ are x = a / 2 (no base) and x = a / 6. For 0 < x < a / 6 both factors are positive, for a / 6 < x < a / 2 the second one is negative. So a / 6 gives the largest value in the whole allowed range.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Je höher die Schachtel, desto mehr passt hinein.“', zh: '“盒子越高，装得越多。”', en: '"The taller the box, the more it holds."' },
      fix: {
        de: 'Die Höhe wird mit dem Boden bezahlt. Von x = 4 cm auf x = 6 cm wird die Schachtel höher, das Volumen sinkt aber von 1024 cm³ auf 864 cm³.',
        zh: '高度是用盒底换来的。x 从 4 cm 增大到 6 cm，盒子变高了，体积却从 1024 cm³ 降到 864 cm³。',
        en: 'Height is paid for with base. Going from x = 4 cm to x = 6 cm the box gets taller, yet the volume drops from 1024 cm³ to 864 cm³.'
      }
    },
    {
      claim: { de: '„Die Bodenseite ist 24 − x.“', zh: '“盒底的边长是 24 − x。”', en: '"The side of the base is 24 − x."' },
      fix: {
        de: 'An jeder Seite des Kartons liegen **zwei** Ecken, an beiden Enden fällt x weg. Die Bodenseite ist 24 − 2x, bei x = 4 cm also 16 cm.',
        zh: '纸板的每条边上有**两个**角，两端各少一个 x。盒底边长是 24 − 2x，x = 4 cm 时是 16 cm。',
        en: 'Every side of the card has **two** corners, and x is lost at both ends. The base side is 24 − 2x, so 16 cm for x = 4 cm.'
      }
    },
    {
      claim: { de: '„Jede Lösung von V′(x) = 0 ist ein Maximum.“', zh: '“V′(x) = 0 的每个解都是最大值。”', en: '"Every solution of V′(x) = 0 is a maximum."' },
      fix: {
        de: 'V′ = 0 liefert nur Kandidaten. Bei x = 12 ist die Tangente auch waagerecht, aber V = 0. Prüfe das Vorzeichen von V′ oder V″ und überlege, welche x in der Aufgabe überhaupt möglich sind.',
        zh: 'V′ = 0 只给出候选点。x = 12 处切线也是水平的，但 V = 0。要检查 V′ 的符号或 V″，并想一想题目里哪些 x 才是可能的。',
        en: 'V′ = 0 only gives candidates. At x = 12 the tangent is horizontal too, but V = 0. Check the sign of V′ or V″, and think about which x are possible in the problem at all.'
      }
    },
    {
      claim: { de: '„Der beste Ausschnitt ist immer 4 cm.“', zh: '“最好的剪法永远是 4 cm。”', en: '"The best cut is always 4 cm."' },
      fix: {
        de: 'Er wächst mit dem Karton: x = a / 6. Für 24 cm sind das 4 cm, für 30 cm schon 5 cm. Die Formel gilt für quadratischen Karton, nicht einfach für rechteckigen.',
        zh: '它随纸板一起变大：x = a / 6。边长 24 cm 时是 4 cm，30 cm 时就是 5 cm。这个公式只适用于正方形纸板，不能直接用于长方形纸板。',
        en: 'It grows with the card: x = a / 6. For 24 cm that is 4 cm, for 30 cm already 5 cm. The formula holds for square card, not simply for rectangular card.'
      }
    }
  ],
  life: {
    de: `Solche **Optimierungsaufgaben** gibt es oft, wenn etwas begrenzt ist: Wie formt man eine Dose mit vorgegebenem Volumen, damit möglichst wenig Blech nötig ist? Wie zäunt man mit einer festen Zaunlänge eine möglichst große Fläche ein? Der Weg ist immer ähnlich: Größe als Funktion aufschreiben, den erlaubten Bereich festlegen, ableiten, V′ = 0 lösen und prüfen.

Echte Verpackungen sehen oft anders aus als die Lösung, weil auch Stabilität, Stapeln oder Abfall zählen. Unser Modell fragt nur nach dem größten Volumen.

In der nächsten Lektion, **Achterbahn: Steigung, Krümmung und Wendepunkt**, leitest du zweimal ab und erkennst, wohin sich ein Graph krümmt.`,
    zh: `当某样东西有限时，常常会遇到这类**最优化问题**：容积一定的罐头做成什么形状，用的铁皮最少？篱笆长度固定，怎样围出尽可能大的地块？步骤总是类似的：把要研究的量写成函数，确定允许的范围，求导，解 V′ = 0，再检验。

真实的包装常常和这个解不一样，因为还要考虑结实、便于堆放和边角料。我们的模型只问体积怎样最大。

下一课**过山车：斜率、弯曲与拐点**中，你会求两次导，看出图像向哪边弯。`,
    en: `Such **optimisation problems** come up often when something is limited: what shape should a can with a given volume have so that it needs as little metal as possible? How do you enclose the largest possible area with a fixed length of fence? The path is always similar: write the quantity as a function, fix the allowed range, differentiate, solve V′ = 0 and check.

Real packaging often looks different from the solution, because strength, stacking and waste matter too. Our model only asks for the largest volume.

In the next lesson, **Roller coaster: slope, curvature and inflection point**, you differentiate twice and see which way a graph bends.`
  },
  quiz: [
    {
      q: { de: 'Ein quadratischer Karton hat 18 cm Seite. Welcher Ausschnitt gibt das größte Volumen?', zh: '一块正方形纸板边长 18 cm。剪去多大的边长，体积最大？', en: 'A square card has side 18 cm. Which cut gives the largest volume?' },
      options: [
        { de: '3 cm', zh: '3 cm', en: '3 cm' },
        { de: '2 cm', zh: '2 cm', en: '2 cm' },
        { de: '4,5 cm', zh: '4.5 cm', en: '4.5 cm' }
      ],
      answer: 0,
      explain: { de: 'x = a / 6 = 3 cm. Dann ist V = 12² · 3 = 432 cm³. Bei 2 cm sind es 392 cm³, bei 4,5 cm nur 364,5 cm³.', zh: 'x = a / 6 = 3 cm，此时 V = 12² · 3 = 432 cm³。2 cm 时是 392 cm³，4.5 cm 时只有 364.5 cm³。', en: 'x = a / 6 = 3 cm. Then V = 12² · 3 = 432 cm³. At 2 cm it is 392 cm³, at 4.5 cm only 364.5 cm³.' }
    },
    {
      q: { de: 'Beim 24-cm-Karton ist V′(2) = 240. Was folgt daraus?', zh: '对 24 cm 的纸板，V′(2) = 240。由此能得出什么？', en: 'For the 24 cm card, V′(2) = 240. What follows?' },
      options: [
        { de: 'Vergrößert man x von 2 cm aus ein wenig, wird das Volumen größer.', zh: '从 2 cm 起把 x 稍微调大，体积会变大。', en: 'If x is made a little larger than 2 cm, the volume grows.' },
        { de: 'Das Volumen bei x = 2 cm beträgt 240 cm³.', zh: 'x = 2 cm 时体积是 240 cm³。', en: 'The volume at x = 2 cm is 240 cm³.' },
        { de: 'Bei x = 2 cm ist das Volumen am größten.', zh: 'x = 2 cm 时体积最大。', en: 'The volume is largest at x = 2 cm.' }
      ],
      answer: 0,
      explain: { de: 'V′ ist die Steigung, nicht das Volumen (das ist 800 cm³). Positive Steigung heißt: Die Kurve steigt dort, man ist noch links vom Gipfel.', zh: 'V′ 是斜率，不是体积（体积是 800 cm³）。斜率为正说明曲线在那里上升，还在顶峰左边。', en: 'V′ is the slope, not the volume (that is 800 cm³). A positive slope means the curve rises there: you are still left of the peak.' }
    },
    {
      q: { de: 'Eine differenzierbare Funktion f hat f′(x₀) = 0. f′ wechselt bei x₀ das Vorzeichen von plus nach minus. Was liegt bei x₀?', zh: '可导函数 f 满足 f′(x₀) = 0，并且 f′ 在 x₀ 处由正变负。x₀ 处是什么？', en: 'A differentiable function f has f′(x₀) = 0, and f′ changes sign from plus to minus at x₀. What is at x₀?' },
      options: [
        { de: 'ein Hochpunkt (lokales Maximum)', zh: '极大值点', en: 'a high point (local maximum)' },
        { de: 'ein Tiefpunkt (lokales Minimum)', zh: '极小值点', en: 'a low point (local minimum)' },
        { de: 'eine Nullstelle von f, auf jeden Fall', zh: '一定是 f 的零点', en: 'a zero of f, in every case' }
      ],
      answer: 0,
      explain: { de: 'Links steigt f, rechts fällt f: Bei x₀ ist ein Hochpunkt. Ob f(x₀) null ist, sagt die Ableitung nicht.', zh: '左边 f 上升，右边 f 下降：x₀ 处是极大值点。至于 f(x₀) 是否为零，导数并不能说明。', en: 'On the left f rises, on the right it falls: x₀ is a high point. The derivative does not tell whether f(x₀) is zero.' }
    }
  ],
  ledger: [
    { v: 20, calc: () => 24 - 2 * 2, note: 'base side at x=2' },
    { v: 800, calc: () => 2 * (24 - 4) ** 2, note: 'V(2)' },
    { v: 18, calc: () => 24 - 2 * 3, note: 'base side at x=3' },
    { v: 972, calc: () => 3 * 18 ** 2, note: 'V(3)' },
    { v: 16, calc: () => 24 - 2 * 4, note: 'base side at x=4' },
    { v: 1024, calc: () => 4 * 16 ** 2, note: 'V(4)' },
    { v: 14, calc: () => 24 - 2 * 5, note: 'base side at x=5' },
    { v: 980, calc: () => 5 * 14 ** 2, note: 'V(5)' },
    { v: 12, calc: () => 24 - 2 * 6, note: 'base side at x=6' },
    { v: 864, calc: () => 6 * 12 ** 2, note: 'V(6)' },
    { v: 240, calc: () => (24 - 4) * (24 - 12), note: "V'(2)" },
    { v: -144, calc: () => (24 - 12) * (24 - 36), note: "V'(6)" },
    { v: 5, calc: () => 30 / 6, note: 'best cut, a=30' },
    { v: 2000, calc: () => 5 * 20 ** 2, note: 'V(5), a=30' },
    { v: 256, calc: () => 16 ** 2, note: 'base area at x=4' },
    { v: 256, calc: () => 4 * 16 * 4, note: 'four walls at x=4' },
    { v: 64, calc: () => (192 / 12 / 2) ** 2, note: 'square under the root' },
    { v: 576, calc: () => 24 ** 2, note: 'expansion' },
    { v: 96, calc: () => 4 * 24, note: 'expansion' },
    { v: 192, calc: () => 2 * 96, note: "V' coefficient" },
    { v: 48, calc: () => 576 / 12, note: 'reduced equation' },
    { v: -96, calc: () => 24 * 4 - 192, note: "V''(4)" },
    { v: 432, calc: () => 3 * 12 ** 2, note: 'quiz a=18' },
    { v: 392, calc: () => 2 * 14 ** 2, note: 'quiz a=18, x=2' },
    { v: 364.5, calc: () => 4.5 * 9 ** 2, note: 'quiz a=18, x=4.5' }
  ]
});
