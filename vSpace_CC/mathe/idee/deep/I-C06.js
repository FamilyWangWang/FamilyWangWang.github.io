/* I-C06 · Wissen: Der Menger-Schwamm / 门格海绵 / The Menger sponge */
Lab.deep({
  id: 'I-C06',
  lead: {
    de: 'Eine einfache Regel, immer wieder angewendet, erzeugt ein seltsames Gebilde: Das [[volumen]] des Menger-Schwamms geht gegen **0**, seine [[oberflaeche]] wächst dagegen **über jede Grenze**. Er ist ein [[fraktal]], und seine Dimension ist keine ganze Zahl.',
    zh: '一条简单的规则反复使用，就造出一个奇特的图形：门格海绵的[[volumen]]趋近于 **0**，[[oberflaeche]]却**超过任何界限**。它是一个[[fraktal]]，它的维数不是整数。',
    en: 'One simple rule, applied again and again, creates a strange object: the [[volumen]] of the Menger sponge tends to **0**, while its [[oberflaeche]] grows **beyond every bound**. It is a [[fraktal]], and its dimension is not a whole number.'
  },
  seen: {
    de: `Am Anfang lag ein voller Würfel mit Kantenlänge 1 auf dem Tisch: Volumen 1, Oberfläche 6. Du hast vermutet, wie viele kleine Würfel nach dem ersten Schritt übrig sind, und dann auf **▶ Nächster Schritt** gedrückt. Die 7 roten Würfel (der innerste und die mittleren der 6 Seitenflächen) schrumpften weg, 20 blieben.

Danach hast du bis **Stufe** 3 weitergemacht und durch die Tunnel geschaut. Mit **Oberfläche anzeigen** wurde auch die letzte Spalte der Tabelle sichtbar:

<table><tr><th>Stufe</th><th>Würfel</th><th>Volumen</th><th>Oberfläche</th></tr><tr><td>0</td><td>1</td><td>1,00</td><td>6,00</td></tr><tr><td>1</td><td>20</td><td>0,74</td><td>8,00</td></tr><tr><td>2</td><td>400</td><td>0,55</td><td>13,04</td></tr><tr><td>3</td><td>8000</td><td>0,41</td><td>24,76</td></tr></table>

Die Zeile „n → ∞“ fasst zusammen, wohin es geht: unendlich viele Würfel, Volumen gegen 0, Oberfläche gegen unendlich. Die Würfel selbst werden dabei immer kleiner: Auf Stufe 3 ist ihre Kante nur noch 1/27 lang.

Weiter als bis Stufe 3 zeichnet das Labor nicht. Was danach passiert, lässt sich nicht mehr ansehen, aber **ausrechnen**. Dafür brauchst du nur die Regel: Was bei einem Schritt mit dem ganzen Würfel geschieht, geschieht beim nächsten mit jedem einzelnen kleinen Würfel.`,
    zh: `开始时桌上是一个棱长为 1 的实心正方体：体积 1，表面积 6。你先猜了第一步之后还剩多少个小正方体，然后按下 **▶ 下一步**。7 个红色小正方体（正中间的一个和 6 个面各自中间的一个）缩小消失了，留下 20 个。

接着你一直做到第 3 **步**，并从隧道里望过去。打开**显示表面积**后，表格的最后一列也出现了：

<table><tr><th>步数</th><th>小正方体</th><th>体积</th><th>表面积</th></tr><tr><td>0</td><td>1</td><td>1.00</td><td>6.00</td></tr><tr><td>1</td><td>20</td><td>0.74</td><td>8.00</td></tr><tr><td>2</td><td>400</td><td>0.55</td><td>13.04</td></tr><tr><td>3</td><td>8000</td><td>0.41</td><td>24.76</td></tr></table>

“n → ∞”这一行概括了发展的方向：小正方体无穷多，体积趋近于 0，表面积趋于无穷大。同时小正方体本身越来越小：第 3 步时棱长只有 1/27。

实验室最多画到第 3 步。之后的情况看不到了，但可以**算出来**。只需要用到规则本身：这一步对整个正方体做的事，下一步会对每一个小正方体做一次。`,
    en: `At the start a solid cube with edge 1 stood on the table: volume 1, surface 6. You guessed how many small cubes would be left after the first step, and then pressed **▶ Next step**. The 7 red cubes (the innermost one and the middle one of each of the 6 faces) shrank away, 20 remained.

Then you carried on up to **Level** 3 and looked through the tunnels. With **Show the surface area** the last column of the table appeared as well:

<table><tr><th>level</th><th>cubes</th><th>volume</th><th>surface</th></tr><tr><td>0</td><td>1</td><td>1.00</td><td>6.00</td></tr><tr><td>1</td><td>20</td><td>0.74</td><td>8.00</td></tr><tr><td>2</td><td>400</td><td>0.55</td><td>13.04</td></tr><tr><td>3</td><td>8000</td><td>0.41</td><td>24.76</td></tr></table>

The row "n → ∞" sums up where this is heading: infinitely many cubes, volume towards 0, surface towards infinity. The cubes themselves keep getting smaller: at level 3 their edge is only 1/27 long.

The lab does not draw beyond level 3. What happens after that can no longer be seen, but it can be **calculated**. All you need is the rule itself: what happens to the whole cube in one step happens to every single small cube in the next.`
  },
  why: {
    de: `**Warum 20?** Ein Würfel wird in 3 · 3 · 3 = 27 gleich große Teile zerlegt. Herausgenommen werden der Würfel ganz innen und die 6 Würfel in der Mitte der Seitenflächen. Übrig bleiben die 8 Eckwürfel und die 12 Kantenwürfel: **20**. Jeder neue Schritt macht aus jedem Würfel wieder 20, also sind es nach n Schritten 20ⁿ.

**Warum geht das Volumen gegen 0?** Von jedem Würfel bleiben 20 von 27 gleichen Teilen, das Volumen wird also jedes Mal mit 20/27 multipliziert. Nach 3 Schritten ist davon schon weniger als die Hälfte übrig (0,41). Nach weiteren 3 Schritten ist es wieder weniger als die Hälfte davon, und so weiter. Durch fortgesetztes Halbieren unterschreitet man jede noch so kleine positive Zahl. Genau das bedeutet: Der [[grenzwert]] ist 0.

**Warum wächst die Oberfläche?** Der Schwamm der nächsten Stufe besteht aus **20 Kopien** des jetzigen Schwamms, jede auf 1/3 verkleinert. Beim Verkleinern auf 1/3 schrumpft eine Fläche auf 1/9. Zusammen haben die 20 Kopien also das 20/9-Fache der alten Oberfläche.

Das ist aber etwas zu viel: Wo zwei Kopien aneinanderkleben, liegt die Fläche innen und zählt nicht. Jeder der 12 Kantenwürfel berührt 2 Eckwürfel, das sind 24 Klebestellen, und an jeder verschwinden zwei Seiten. Eine solche Seite ist selbst durchlöchert: Von 9 Feldern bleiben bei jedem Schritt 8. Deshalb wird der Abzug von Stufe zu Stufe kleiner.

**Wächst sie wirklich über jede Grenze?** Schau dir den ersten Schritt genau an: 20/9 · 6 ≈ 13,33 ist das, was die 20 Kopien zusammen mitbringen. Die Klebestellen kosten etwa 5,33, und es bleiben 8. Von 6 auf 8 kommt also 2 dazu. Danach ist die alte Oberfläche größer, deshalb bringen die Kopien immer mehr Zuwachs, während der Abzug immer kleiner wird. Also wächst die Oberfläche bei **jedem** Schritt um mindestens 2. Nach 1000 Schritten ist sie mindestens 2006, und so lässt sich jede Zahl übertreffen.

Ein Vergleich: Wenn du einen Käse in Stücke schneidest, entstehen an jedem Schnitt neue Flächen. Beim Schwamm ist es ähnlich: Es geht Material weg, aber jedes Loch bringt neue Wände.

**Was ist eine Dimension?** Aus wie vielen Kopien, auf 1/3 verkleinert, besteht eine Figur? Bei einer Strecke sind es 3¹, bei einem Quadrat 3², bei einem Würfel 3³. Der Exponent D ist die Dimension. Der Schwamm hat [[selbstaehnlichkeit]]: Er besteht aus 20 solchen Kopien, also gilt 3ᴰ = 20. Weil 20 zwischen 9 und 27 liegt, liegt D zwischen 2 und 3.`,
    zh: `**为什么是 20？** 一个正方体被切成 3 · 3 · 3 = 27 个一样大的部分。拿掉最里面的那个，以及 6 个面中央的那 6 个。留下 8 个角上的和 12 个棱上的小正方体：共 **20** 个。每做一步，每个小正方体又变成 20 个，所以 n 步之后有 20ⁿ 个。

**为什么体积趋近于 0？** 每个小正方体被分成 27 等份，留下 20 份，所以体积每次乘以 20/27。3 步之后，剩下的已经不到一半（0.41）。再过 3 步，又不到那时的一半，依此类推。不断减半，可以小于任何多么小的正数。这正是说：[[grenzwert]]是 0。

**为什么表面积会增大？** 下一步的海绵由当前海绵的 **20 个副本**组成，每个缩小到 1/3。长度缩小到 1/3，面积就缩小到 1/9。所以 20 个副本的面积合起来是原来表面积的 20/9 倍。

但这样算多了一点：两个副本粘在一起的地方，面藏在内部，不能计入。12 个棱上的小正方体各接触 2 个角上的小正方体，一共 24 处接缝，每处消失两个面。这样的面本身也布满了洞：每一步 9 格中留下 8 格。所以扣除的部分一步比一步小。

**它真的超过任何界限吗？** 仔细看第一步：20 个副本合起来带来 20/9 · 6 ≈ 13.33，接缝要扣掉约 5.33，剩下 8。所以从 6 到 8 增加了 2。此后原来的表面积更大，因此副本带来的增加越来越多，而扣除的部分越来越小。所以表面积**每一步**至少增加 2。1000 步之后至少是 2006，这样任何数都能被超过。

打个比方：把一块奶酪切开，每一刀都露出新的面。海绵也类似：材料被拿走了，但每个洞都带来新的墙面。

**什么是维数？** 一个图形由多少个缩小到 1/3 的副本拼成？线段是 3¹ 个，正方形是 3² 个，正方体是 3³ 个。指数 D 就是维数。海绵具有[[selbstaehnlichkeit]]：它由 20 个这样的副本组成，所以 3ᴰ = 20。因为 20 在 9 和 27 之间，所以 D 在 2 和 3 之间。`,
    en: `**Why 20?** A cube is cut into 3 · 3 · 3 = 27 equal parts. Taken out are the cube right in the middle and the 6 cubes at the centres of the faces. The 8 corner cubes and the 12 edge cubes remain: **20**. Each new step turns every cube into 20 again, so after n steps there are 20ⁿ.

**Why does the volume tend to 0?** Of every cube 20 of 27 equal parts remain, so the volume is multiplied by 20/27 each time. After 3 steps less than half of it is left (0.41). After another 3 steps it is again less than half of that, and so on. By halving again and again you get below any positive number, however small. That is exactly what it means: the [[grenzwert]] is 0.

**Why does the surface grow?** The sponge of the next level consists of **20 copies** of the present sponge, each shrunk to 1/3. Shrinking to 1/3 reduces an area to 1/9. So together the 20 copies have 20/9 times the old surface.

But that is a little too much: where two copies are stuck together, the area lies inside and does not count. Each of the 12 edge cubes touches 2 corner cubes, which makes 24 joints, and at each one two sides disappear. Such a side is full of holes itself: of 9 squares, 8 remain at each step. So the amount to subtract gets smaller from level to level.

**Does it really grow beyond every bound?** Look closely at the first step: 20/9 · 6 ≈ 13.33 is what the 20 copies bring together. The joints cost about 5.33, and 8 remain. So from 6 to 8 it gains 2. After that the old surface is larger, so the copies bring more and more gain, while the amount subtracted gets smaller and smaller. So the surface grows by at least 2 at **every** step. After 1000 steps it is at least 2006, and in this way any number can be exceeded.

A comparison: if you cut a cheese into pieces, every cut creates new faces. The sponge is similar: material goes away, but every hole brings new walls.

**What is a dimension?** How many copies, shrunk to 1/3, make up a shape? For a segment it is 3¹, for a square 3², for a cube 3³. The exponent D is the dimension. The sponge has [[selbstaehnlichkeit]]: it consists of 20 such copies, so 3ᴰ = 20. Since 20 lies between 9 and 27, D lies between 2 and 3.`
  },
  formula: {
    intro: {
      de: 'Für jede Stufe n lassen sich Anzahl, Volumen und Oberfläche direkt ausrechnen, ohne etwas zu zeichnen.',
      zh: '对任意一步 n，个数、体积和表面积都可以直接算出来，不需要画图。',
      en: 'For every level n the number, volume and surface can be calculated directly, without drawing anything.'
    },
    eq: 'Nₙ = 20ⁿ    Vₙ = (20/27)ⁿ    Aₙ = 2 · (20/9)ⁿ + 4 · (8/9)ⁿ',
    read: {
      de: '„N n gleich zwanzig hoch n; V n gleich zwanzig Siebenundzwanzigstel hoch n; A n gleich zweimal zwanzig Neuntel hoch n plus viermal acht Neuntel hoch n.“',
      zh: '“N n 等于二十的 n 次方；V n 等于二十七分之二十的 n 次方；A n 等于两倍九分之二十的 n 次方加四倍九分之八的 n 次方。”',
      en: '"N n equals twenty to the n; V n equals twenty twenty-sevenths to the n; A n equals two times twenty ninths to the n plus four times eight ninths to the n."'
    },
    symbols: [
      ['n', { de: 'Stufe, also Zahl der ausgeführten Schritte', zh: '步数，即做过的次数', en: 'level, i.e. number of steps carried out' }],
      ['Nₙ', { de: 'Anzahl der kleinen Würfel', zh: '小正方体的个数', en: 'number of small cubes' }],
      ['Vₙ', { de: 'Volumen (Ausgangswürfel = 1)', zh: '体积（起始正方体 = 1）', en: 'volume (starting cube = 1)' }],
      ['Aₙ', { de: 'gesamte Oberfläche, auch die Wände der Löcher', zh: '总表面积，包括洞里的墙面', en: 'total surface, including the walls of the holes' }]
    ],
    example: {
      de: 'Stufe 2: N = 20² = **400**, V = 400/729 ≈ **0,55**, A = 2 · 400/81 + 4 · 64/81 = 1056/81 ≈ **13,04**, wie in der Tabelle. Zur Dimension: 3^2,725 ≈ 19,96 ist noch kleiner als 20, 3^2,73 ≈ 20,07 ist schon größer. Also liegt D dazwischen: **D ≈ 2,73**.',
      zh: '第 2 步：N = 20² = **400**，V = 400/729 ≈ **0.55**，A = 2 · 400/81 + 4 · 64/81 = 1056/81 ≈ **13.04**，与表格一致。关于维数：3^2.725 ≈ 19.96 还小于 20，3^2.73 ≈ 20.07 已经大于 20。所以 D 在两者之间：**D ≈ 2.73**。',
      en: 'Level 2: N = 20² = **400**, V = 400/729 ≈ **0.55**, A = 2 · 400/81 + 4 · 64/81 = 1056/81 ≈ **13.04**, as in the table. For the dimension: 3^2.725 ≈ 19.96 is still smaller than 20, 3^2.73 ≈ 20.07 is already larger. So D lies in between: **D ≈ 2.73**.'
    },
    deeper: {
      de: 'Herleitung der Oberfläche: Eine durchlöcherte Seite eines verkleinerten Schwamms hat den Inhalt (1/9) · (8/9)ⁿ. An 24 Klebestellen fallen je zwei weg, zusammen 48 · (1/9) · (8/9)ⁿ = (16/3) · (8/9)ⁿ. Also gilt A_(n+1) = (20/9) · Aₙ − (16/3) · (8/9)ⁿ mit A₀ = 6. Setzt man die Formel für Aₙ ein, ergibt sich genau die Formel für A_(n+1). Der erste Summand 2 · (20/9)ⁿ wächst über jede Grenze, der zweite geht gegen 0.',
      zh: '表面积公式的推导：缩小后的海绵有一个布满洞的侧面，面积是 (1/9) · (8/9)ⁿ。24 处接缝各消失两个这样的面，合计 48 · (1/9) · (8/9)ⁿ = (16/3) · (8/9)ⁿ。所以 A_(n+1) = (20/9) · Aₙ − (16/3) · (8/9)ⁿ，其中 A₀ = 6。把 Aₙ 的公式代入，恰好得到 A_(n+1) 的公式。第一项 2 · (20/9)ⁿ 超过任何界限，第二项趋近于 0。',
      en: 'Deriving the surface: a side full of holes of a shrunken sponge has area (1/9) · (8/9)ⁿ. At each of the 24 joints two such sides are lost, altogether 48 · (1/9) · (8/9)ⁿ = (16/3) · (8/9)ⁿ. So A_(n+1) = (20/9) · Aₙ − (16/3) · (8/9)ⁿ with A₀ = 6. Putting in the formula for Aₙ gives exactly the formula for A_(n+1). The first term 2 · (20/9)ⁿ grows beyond every bound, the second tends to 0.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Wenn das Volumen kleiner wird, wird auch die Oberfläche kleiner.“', zh: '“体积变小，表面积也一定变小。”', en: '"If the volume gets smaller, the surface gets smaller too."' },
      fix: {
        de: 'Volumen und Oberfläche sind verschiedene Größen. Wer aus einem Körper innen etwas herausnimmt, kann neue Wände freilegen. Beim Schwamm sinkt das Volumen von 1,00 auf 0,41, während die Oberfläche von 6,00 auf 24,76 steigt.',
        zh: '体积和表面积是两个不同的量。从物体内部挖掉一部分，可能露出新的墙面。在海绵中，体积从 1.00 降到 0.41，表面积却从 6.00 升到 24.76。',
        en: 'Volume and surface are different quantities. Taking something out of the inside of a solid can lay bare new walls. In the sponge the volume falls from 1.00 to 0.41 while the surface rises from 6.00 to 24.76.'
      }
    },
    {
      claim: { de: '„Die Oberfläche wird bei jedem Schritt genau mit 20/9 multipliziert.“', zh: '“表面积每一步正好乘以 20/9。”', en: '"The surface is multiplied by exactly 20/9 at every step."' },
      fix: {
        de: 'Wegen der Klebestellen ist der Faktor kleiner: erst etwa 1,33 (von 6 auf 8), dann 1,63, dann 1,90. Er nähert sich 20/9 ≈ 2,22 erst bei großen Stufen.',
        zh: '由于有接缝，实际倍数更小：先约 1.33（从 6 到 8），然后 1.63，再是 1.90。步数很大时它才接近 20/9 ≈ 2.22。',
        en: 'Because of the joints the factor is smaller: first about 1.33 (from 6 to 8), then 1.63, then 1.90. It approaches 20/9 ≈ 2.22 only at high levels.'
      }
    },
    {
      claim: { de: '„Am Ende ist vom Schwamm gar nichts mehr da.“', zh: '“到最后海绵什么都不剩了。”', en: '"In the end nothing at all is left of the sponge."' },
      fix: {
        de: 'Das Volumen ist 0, aber es bleiben unendlich viele Punkte. Zum Beispiel werden die 12 Kanten des Ausgangswürfels nie entfernt. Auch eine Fläche hat ja das Volumen 0 und ist trotzdem da.',
        zh: '体积是 0，但仍留下无穷多个点。例如，起始正方体的 12 条棱永远不会被挖掉。一个平面的体积也是 0，却照样存在。',
        en: 'The volume is 0, but infinitely many points remain. For example, the 12 edges of the starting cube are never removed. A surface also has volume 0 and is still there.'
      }
    },
    {
      claim: { de: '„Eine Dimension muss 1, 2 oder 3 sein.“', zh: '“维数一定是 1、2 或 3。”', en: '"A dimension must be 1, 2 or 3."' },
      fix: {
        de: 'Für Strecke, Quadrat und Würfel stimmt das. Die Regel „Anzahl der Kopien = 3ᴰ“ liefert aber auch Werte dazwischen. Beim Schwamm ist D ≈ 2,73.',
        zh: '对线段、正方形和正方体确实如此。但“副本个数 = 3ᴰ”这条规则也会给出中间的值。海绵的 D ≈ 2.73。',
        en: 'For a segment, a square and a cube that is true. But the rule "number of copies = 3ᴰ" also gives values in between. For the sponge D ≈ 2.73.'
      }
    }
  ],
  life: {
    de: `**Viel Oberfläche auf wenig Raum** ist in Natur und Technik sehr nützlich. In der Lunge verzweigen sich die Luftwege immer feiner und enden in sehr vielen Lungenbläschen. So entsteht eine große Fläche für den Austausch von Sauerstoff. Aktivkohle ist von feinsten Poren durchzogen und hat deshalb eine riesige innere Oberfläche, an der sich Stoffe festsetzen können.

Echte Dinge sind keine vollkommenen Fraktale: Die Verzweigungen und Poren wiederholen sich nur einige Stufen lang, spätestens bei den Atomen ist Schluss. Der Menger-Schwamm mit unendlich vielen Stufen ist ein **mathematisches Modell**.

**Weiter geht es** mit der Lektion „Geometrie auf der Kugel“: Dort lernst du, was aus Geraden und Dreiecken wird, wenn die Fläche gekrümmt ist.`,
    zh: `**在很小的空间里拥有很大的表面积**，在自然界和技术中非常有用。肺里的气道越分越细，末端是数量极多的肺泡，这样就形成了很大的面积来交换氧气。活性炭布满极细的孔，因此内表面积巨大，物质可以附着在上面。

真实的物体并不是完美的分形：分支和孔隙只重复有限的几层，最迟到原子这一级就结束了。有无穷多步的门格海绵是一个**数学模型**。

**接下来**是“球面上的几何”这一课：在那里你会看到，当面是弯曲的，直线和三角形会变成什么样。`,
    en: `**A large surface in a small space** is very useful in nature and technology. In the lungs the airways branch ever more finely and end in a great many air sacs. This creates a large area for exchanging oxygen. Activated charcoal is riddled with very fine pores and therefore has a huge inner surface on which substances can stick.

Real things are not perfect fractals: the branches and pores repeat only for a few levels, and at atoms at the latest it stops. The Menger sponge with infinitely many levels is a **mathematical model**.

**Next** comes the lesson "Geometry on the sphere": there you find out what becomes of straight lines and triangles when the surface is curved.`
  },
  quiz: [
    {
      q: { de: 'Wie lang ist die Kante eines kleinen Würfels auf Stufe 2, wenn der Ausgangswürfel die Kante 1 hat?', zh: '起始正方体棱长为 1。第 2 步时，每个小正方体的棱长是多少？', en: 'The starting cube has edge 1. How long is the edge of a small cube at level 2?' },
      options: [{ de: '1/9', zh: '1/9', en: '1/9' }, { de: '1/6', zh: '1/6', en: '1/6' }, { de: '1/27', zh: '1/27', en: '1/27' }],
      answer: 0,
      explain: { de: 'Jeder Schritt teilt die Kante durch 3: 1, 1/3, 1/9.', zh: '每一步棱长除以 3：1、1/3、1/9。', en: 'Each step divides the edge by 3: 1, 1/3, 1/9.' }
    },
    {
      q: { de: 'Wie viele kleine Würfel werden beim Schritt von Stufe 1 zu Stufe 2 herausgenommen?', zh: '从第 1 步到第 2 步，一共拿掉多少个小正方体？', en: 'How many small cubes are taken out in the step from level 1 to level 2?' },
      options: [{ de: '140', zh: '140', en: '140' }, { de: '7', zh: '7', en: '7' }, { de: '400', zh: '400', en: '400' }],
      answer: 0,
      explain: { de: 'Auf Stufe 1 gibt es 20 Würfel, aus jedem werden 7 Teile entfernt: 20 · 7 = 140.', zh: '第 1 步有 20 个小正方体，每个挖掉 7 份：20 · 7 = 140。', en: 'At level 1 there are 20 cubes, and 7 parts are removed from each: 20 · 7 = 140.' }
    },
    {
      q: { de: 'Ein Quadrat mit Flächeninhalt 1 wird in 9 gleiche Quadrate zerlegt, das mittlere wird entfernt. Mit jedem Rest macht man dasselbe noch einmal. Welche Fläche bleibt nach diesen 2 Schritten?', zh: '面积为 1 的正方形分成 9 个相同的小正方形，去掉中间的一个。对剩下的每一个再做一次。这 2 步之后剩下的面积是多少？', en: 'A square of area 1 is cut into 9 equal squares and the middle one is removed. The same is done once more with every remaining one. What area is left after these 2 steps?' },
      options: [{ de: '64/81', zh: '64/81', en: '64/81' }, { de: '7/9', zh: '7/9', en: '7/9' }, { de: '8/9', zh: '8/9', en: '8/9' }],
      answer: 0,
      explain: { de: 'Bei jedem Schritt bleiben 8/9 der Fläche: (8/9)² = 64/81.', zh: '每一步留下面积的 8/9：(8/9)² = 64/81。', en: 'At each step 8/9 of the area remains: (8/9)² = 64/81.' }
    }
  ],
  ledger: [
    { v: 27, calc: () => 3 ** 3, note: 'parts of one cube' },
    { v: 20, calc: () => 27 - 7, note: 'cubes level 1' },
    { v: 400, calc: () => 20 ** 2, note: 'cubes level 2' },
    { v: 8000, calc: () => 20 ** 3, note: 'cubes level 3' },
    { v: 0.74, calc: () => +(20 / 27).toFixed(2), note: 'volume level 1' },
    { v: 0.55, calc: () => +((20 / 27) ** 2).toFixed(2), note: 'volume level 2' },
    { v: 0.41, calc: () => +((20 / 27) ** 3).toFixed(2), note: 'volume level 3' },
    { v: 8, calc: () => +(2 * (20 / 9) + 4 * (8 / 9)).toFixed(2), note: 'surface level 1' },
    { v: 13.04, calc: () => +(2 * (20 / 9) ** 2 + 4 * (8 / 9) ** 2).toFixed(2), note: 'surface level 2' },
    { v: 24.76, calc: () => +(2 * (20 / 9) ** 3 + 4 * (8 / 9) ** 3).toFixed(2), note: 'surface level 3' },
    { v: 2006, calc: () => 6 + 2 * 1000, note: 'lower bound after 1000 steps' },
    { v: 729, calc: () => 27 ** 2, note: '27^2' },
    { v: 1056, calc: () => 2 * 400 + 4 * 64, note: 'numerator of A2' },
    { v: 19.96, calc: () => +(3 ** 2.725).toFixed(2), note: '3^2.725' },
    { v: 20.07, calc: () => +(3 ** 2.73).toFixed(2), note: '3^2.73' },
    { v: 2.73, calc: () => +(Math.log(20) / Math.log(3)).toFixed(2), note: 'dimension' },
    { v: 1.33, calc: () => +(8 / 6).toFixed(2), note: 'factor 0 to 1' },
    { v: 1.63, calc: () => +((1056 / 81) / 8).toFixed(2), note: 'factor 1 to 2' },
    { v: 1.9, calc: () => +((18048 / 729) / (1056 / 81)).toFixed(2), note: 'factor 2 to 3' },
    { v: 2.22, calc: () => +(20 / 9).toFixed(2), note: '20/9' },
    { v: 140, calc: () => 20 * 7, note: 'removed 1 to 2' },
    { v: 24, calc: () => 12 * 2, note: 'joints between edge and corner copies' },
    { v: 81, calc: () => 9 ** 2, note: '9^2' },
    { v: 64, calc: () => 8 ** 2, note: '8^2' },
    { v: 1000, calc: () => 1000, note: 'example step count' },
    { v: 2.725, calc: () => 2.725, note: 'trial exponent' },
    { v: 13.33, calc: () => +(20 / 9 * 6).toFixed(2), note: '20 copies, first step' },
    { v: 5.33, calc: () => +(16 / 3).toFixed(2), note: 'joint loss, first step' }
  ]
});
