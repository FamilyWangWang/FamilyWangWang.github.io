/* I-D02 · Wissen: Die Kleinsche Flasche / 克莱因瓶 / The Klein bottle */
Lab.deep({
  id: 'I-D02',
  lead: {
    de: 'Die [[kleinsche_flasche|Kleinsche Flasche]] ist eine **geschlossene** Fläche ohne Rand, die trotzdem nur **eine Seite** hat. Innen und Außen lassen sich bei ihr nicht unterscheiden. Man beschreibt sie am besten durch ein Quadrat und eine Vorschrift, welche Ränder wie zusammengeklebt werden.',
    zh: '[[kleinsche_flasche]]是一个没有边的**封闭**曲面，却只有**一个面**。在它身上分不出里面和外面。描述它的最好办法是：一个正方形，再加上哪些边怎样粘在一起的规则。',
    en: 'The [[kleinsche_flasche|Klein bottle]] is a **closed** surface with no edge that nevertheless has only **one side**. You cannot tell its inside from its outside. It is best described by a square together with a rule saying which sides are glued together and how.'
  },
  seen: {
    de: `Zuerst hast du die Flasche als Ganzes gesehen und daneben das Diagramm: ein Quadrat mit zwei Pfeilpaaren. Die roten Pfeile oben und unten zeigen in dieselbe Richtung, die blauen Pfeile links und rechts in entgegengesetzte Richtungen.

Dann hast du mit dem Regler „Hälften auseinanderziehen“ bis **1,00** gezogen. Die orange Hälfte (im Quadrat der untere Streifen) und die blaue Hälfte (der obere Streifen) trennten sich. Jede ist ein [[moebiusband|Möbiusband]]. Im Raum sind die beiden Spiegelbilder voneinander: Das eine ist links herum verdreht, das andere rechts herum.

Danach ging es um die Ameise auf der Mittellinie der orangen Hälfte. Am Start zeigt ihr roter Pfeil senkrecht von der Fläche weg. Mit dem Regler „Weg der Ameise (Runden)“ lief sie los:

<table><tr><th>Runden</th><th>Ort der Ameise</th><th>Pfeil, verglichen mit dem Start</th></tr><tr><td>0,00</td><td>Startpunkt</td><td>Ausgangsrichtung</td></tr><tr><td>1,00</td><td>Startpunkt</td><td>genau entgegengesetzt</td></tr><tr><td>2,00</td><td>Startpunkt</td><td>dieselbe Richtung</td></tr></table>

Im Diagramm lief die violette Spur nach rechts aus dem Quadrat hinaus und kam auf gleicher Höhe links wieder herein.`,
    zh: `一开始你看到的是完整的瓶子，旁边是图：一个带两对箭头的正方形。上下两边的红色箭头方向相同，左右两边的蓝色箭头方向相反。

接着你把“把两半拉开”滑块拉到 **1.00**。橙色那一半（正方形里的下半条）和蓝色那一半（上半条）分开了。每一半都是一条[[moebiusband]]。在空间中，这两半互为镜像：一条向左扭，另一条向右扭。

然后是在橙色那一半中线上的蚂蚁。出发时它的红色箭头垂直于曲面向外指。用“蚂蚁走过的路程（圈）”滑块让它走起来：

<table><tr><th>圈数</th><th>蚂蚁的位置</th><th>箭头与出发时相比</th></tr><tr><td>0.00</td><td>起点</td><td>初始方向</td></tr><tr><td>1.00</td><td>起点</td><td>正好相反</td></tr><tr><td>2.00</td><td>起点</td><td>方向相同</td></tr></table>

在图上，紫色的轨迹从正方形右边走出去，又在同样的高度从左边走了进来。`,
    en: `First you saw the whole bottle and next to it the diagram: a square with two pairs of arrows. The red arrows at the top and bottom point the same way, the blue arrows on the left and right point in opposite directions.

Then you moved the slider "Pull the halves apart" to **1.00**. The orange half (the lower band in the square) and the blue half (the upper band) separated. Each is a [[moebiusband|Möbius strip]]. In space the two are mirror images of each other: one is twisted left-handed, the other right-handed.

Next came the ant on the middle line of the orange half. At the start its red arrow points straight away from the surface. With the slider "Distance walked by the ant (laps)" it set off:

<table><tr><th>laps</th><th>where the ant is</th><th>arrow, compared with the start</th></tr><tr><td>0.00</td><td>starting point</td><td>initial direction</td></tr><tr><td>1.00</td><td>starting point</td><td>exactly opposite</td></tr><tr><td>2.00</td><td>starting point</td><td>the same direction</td></tr></table>

In the diagram the purple trail ran out of the square on the right and came back in on the left at the same height.`
  },
  why: {
    de: `**Warum gibt es keinen Rand?** Jede Seite des Quadrats wird mit ihrer gegenüberliegenden Seite verklebt. Um jeden Punkt, auch um die Punkte an den Klebenähten, schließt sich deshalb ein vollständiges kleines Flächenstück. Nirgends hört die Fläche auf.

**Warum gibt es nur eine Seite?** Stell dir auf der Fläche drei Pfeile vor: einen in u-Richtung (im Quadrat nach rechts), einen in v-Richtung (nach oben) und den [[normalenvektor|Normalenvektor]], der nach der Rechte-Hand-Regel aus den beiden entsteht. Im Modell läuft u von 0 bis π (nach rechts) und v von 0 bis 2π (nach oben); v und v + 2π bedeuten dieselbe Stelle. Am rechten Rand gilt die Klebevorschrift: Der Punkt (π | v) ist derselbe wie (0 | π − v). Wer rechts hinausläuft und v um einen kleinen Schritt vergrößert, verkleinert links das v. Der u-Pfeil bleibt also gleich, der v-Pfeil dreht sich um. Dann muss sich auch der Normalenvektor umdrehen.

Die Mittellinie liegt bei v = π/2, und π − π/2 = π/2. Die Ameise kommt also nach einer Runde genau am Start an, aber mit umgekehrtem Pfeil. Man kann deshalb nicht überall stetig eine „Vorderseite“ festlegen: Die Fläche ist [[nicht_orientierbar|nicht orientierbar]].

**Warum zwei Möbiusbänder?** Die Linien v = 0 und v = π teilen das Quadrat in zwei Streifen. Das Verkleben v ↦ π − v bildet jeden Streifen auf sich selbst ab, und zwar verdreht. Das ist genau die Bauanleitung eines Möbiusbandes.

**Warum muss sie sich im Raum durchdringen?** Eine geschlossene Fläche ohne Selbstdurchdringung teilt den Raum in ein Innen und ein Außen (das ist ein Satz der Topologie, den wir hier ohne Beweis benutzen). Dann könnte man überall den Pfeil nach außen zeigen lassen, und die Fläche hätte zwei Seiten. Eine einseitige geschlossene Fläche kann also nicht ohne Durchdringung in unseren Raum passen.

In vier Dimensionen gibt es eine zusätzliche Richtung zum Ausweichen. Vergleiche eine Straßenkreuzung auf der Landkarte: In der Ebene treffen sich die Linien, mit der Höhe als dritter Richtung wird daraus eine Brücke, und die Straßen berühren sich nicht.

Die Ameise im Modell läuft an der Durchdringungsstelle einfach auf ihrem eigenen Flächenstück weiter: Die Kreuzung entsteht nur durch die Darstellung im Raum.`,
    zh: `**为什么没有边？**正方形的每一条边都和对边粘在一起。因此每个点（包括粘合缝上的点）周围都有一小块完整的曲面。曲面在任何地方都不会到头。

**为什么只有一个面？**想象曲面上有三个箭头：一个沿 u 方向（在正方形里向右），一个沿 v 方向（向上），还有一个是由这两个按右手定则得到的[[normalenvektor]]。在模型中，u 从 0 到 π（向右），v 从 0 到 2π（向上）；v 与 v + 2π 表示同一个位置。在右边缘，粘合规则是：点 (π | v) 与 (0 | π − v) 是同一个点。从右边走出去时，如果 v 增大一小步，在左边 v 就减小。所以 u 箭头保持不变，v 箭头反向。于是法向量也必须反向。

中线位于 v = π/2，而 π − π/2 = π/2。所以蚂蚁走一圈后正好回到起点，箭头却反了过来。因此无法处处连续地规定哪一面是“正面”：这个曲面是[[nicht_orientierbar]]的。

**为什么是两条莫比乌斯带？**直线 v = 0 和 v = π 把正方形分成两条长带。粘合规则 v ↦ π − v 把每条长带翻转着粘到它自己身上。这正是制作莫比乌斯带的方法。

**为什么在三维空间中必须穿过自身？**一个不自交的封闭曲面会把空间分成里面和外面（这是拓扑学的一个定理，这里不加证明地使用）。那样就可以让箭头处处指向外面，曲面就有两个面了。所以单面的封闭曲面不可能不自交地放进我们的空间。

在四维空间里多了一个可以绕开的方向。比如地图上的十字路口：在平面上两条线相交，有了高度这第三个方向，就可以造一座桥，两条路互不接触。

模型中的蚂蚁经过自交处时，只是沿着自己那一层曲面继续走：这个交叉只是在三维空间里画图造成的。`,
    en: `**Why is there no edge?** Every side of the square is glued to the opposite side. So every point, including the points on the seams, is surrounded by a complete little patch of surface. The surface stops nowhere.

**Why is there only one side?** Picture three arrows on the surface: one in the u direction (to the right in the square), one in the v direction (upwards), and the [[normalenvektor|normal vector]] obtained from these two by the right-hand rule. In the model u runs from 0 to π (to the right) and v from 0 to 2π (upwards); v and v + 2π mean the same place. At the right edge the gluing rule applies: the point (π | v) is the same as (0 | π − v). If you walk out on the right and increase v by a small step, on the left v decreases. So the u arrow stays the same, while the v arrow turns round. Then the normal vector has to turn round too.

The middle line is at v = π/2, and π − π/2 = π/2. So after one lap the ant arrives exactly at the start, but with its arrow reversed. It is therefore impossible to choose a "front side" continuously everywhere: the surface is [[nicht_orientierbar|non-orientable]].

**Why two Möbius strips?** The lines v = 0 and v = π cut the square into two bands. The gluing v ↦ π − v maps each band onto itself, with a flip. That is exactly the recipe for a Möbius strip.

**Why must it pass through itself in space?** A closed surface that does not intersect itself divides space into an inside and an outside (this is a theorem of topology that we use here without proof). Then you could make the arrow point outwards everywhere, and the surface would have two sides. So a one-sided closed surface cannot fit into our space without passing through itself.

In four dimensions there is an extra direction for getting out of the way. Compare a crossroads on a map: in the plane the lines meet, but with height as a third direction you can build a bridge, and the roads do not touch.

At the self-intersection the ant in the model simply carries on along its own sheet: the crossing comes only from drawing the surface in space.`
  },
  formula: {
    intro: {
      de: 'Die [[eulercharakteristik|Euler-Charakteristik]] zählt Ecken, Kanten und Flächen einer Zerlegung der Fläche. Beim Verkleben des Quadrats musst du zählen, was danach noch **verschieden** ist.',
      zh: '[[eulercharakteristik]]是对曲面的一种剖分数顶点、棱和面。粘合正方形时，要数粘完以后仍然**不同**的元素。',
      en: 'The [[eulercharakteristik|Euler characteristic]] counts the vertices, edges and faces of a decomposition of the surface. When the square is glued, you count what is still **different** afterwards.'
    },
    eq: 'χ = V − E + F',
    read: { de: 'chi gleich Ecken minus Kanten plus Flächen', zh: '卡方（χ）等于顶点数减棱数加面数', en: 'chi equals vertices minus edges plus faces' },
    symbols: [
      ['χ', { de: 'Euler-Charakteristik (ohne Einheit)', zh: '欧拉示性数（无单位）', en: 'Euler characteristic (no unit)' }],
      ['V', { de: 'Anzahl der Ecken', zh: '顶点数', en: 'number of vertices' }],
      ['E', { de: 'Anzahl der Kanten', zh: '棱数', en: 'number of edges' }],
      ['F', { de: 'Anzahl der Flächenstücke', zh: '面数', en: 'number of faces' }],
    ],
    example: {
      de: 'Nimm das übliche Klebequadrat der Kleinschen Flasche, bei dem Ecke auf Ecke fällt. Die vier Ecken werden ein einziger Punkt (V = 1). Die vier Seiten werden paarweise zu zwei Kanten (E = 2). Dazu kommt das Quadrat selbst (F = 1). Also χ = 1 − 2 + 1 = **0**.',
      zh: '取通常的克莱因瓶粘合正方形，粘合时顶点对着顶点。四个顶点变成同一个点（V = 1）。四条边两两合并成两条棱（E = 2）。再加上正方形本身（F = 1）。所以 χ = 1 − 2 + 1 = **0**。',
      en: 'Take the usual gluing square of the Klein bottle, where corner meets corner. The four corners become a single point (V = 1). The four sides become two edges in pairs (E = 2). Then there is the square itself (F = 1). So χ = 1 − 2 + 1 = **0**.'
    },
    deeper: {
      de: 'Die Formel v ↦ π − v des Modells ist um eine halbe Höhe verschoben: Dort trifft eine Ecke auf die Mitte einer Seite. Dann zählt man V = 2, E = 3 (die linke bzw. rechte Seite ist in zwei Stücke geteilt) und F = 1, also wieder χ = 2 − 3 + 1 = 0.\n\nProbe mit den zwei Möbiusbändern: Jedes hat χ = 0, die gemeinsame Randlinie (eine geschlossene Kurve) hat ebenfalls χ = 0. Beim Zusammenkleben rechnet man χ(Band 1) + χ(Band 2) − χ(Naht) = 0 + 0 − 0 = 0. Auch der [[torus|Torus]] hat χ = 0. Die Euler-Charakteristik allein unterscheidet die beiden also nicht; erst die Frage nach den Seiten tut es.',
      zh: '模型中的公式 v ↦ π − v 错开了半个高度：那里顶点对着边的中点。这时数得 V = 2，E = 3（左右那条边被分成两段），F = 1，仍然是 χ = 2 − 3 + 1 = 0。\n\n用两条莫比乌斯带来验算：每条的 χ = 0，公共边界线（一条闭曲线）的 χ 也是 0。粘合时计算 χ(带 1) + χ(带 2) − χ(接缝) = 0 + 0 − 0 = 0。[[torus]]的 χ 也是 0。所以只凭欧拉示性数区分不了这两者，还要看它有几个面。',
      en: 'The formula v ↦ π − v of the model is shifted by half the height: there a corner meets the middle of a side. Then you count V = 2, E = 3 (the left or right side is split into two pieces) and F = 1, so again χ = 2 − 3 + 1 = 0.\n\nCheck with the two Möbius strips: each has χ = 0, and their common boundary line (a closed curve) also has χ = 0. When gluing them you compute χ(strip 1) + χ(strip 2) − χ(seam) = 0 + 0 − 0 = 0. The [[torus|torus]] also has χ = 0. So the Euler characteristic alone does not tell the two apart; only the question of sides does.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Loch, durch das der Hals in die Flasche geht, gehört zur Kleinschen Flasche.“', zh: '“瓶颈穿进瓶子的那个洞是克莱因瓶本身的一部分。”', en: '"The hole through which the neck enters the bottle is part of the Klein bottle."' },
      fix: { de: 'Die Durchdringung ist nur ein Problem der Darstellung im dreidimensionalen Raum. Als Fläche (das Quadrat mit Klebevorschrift) kreuzt sich nichts: Die Punkte, die im Modell aufeinanderliegen, sind verschiedene Punkte der Fläche.', zh: '自交只是在三维空间里表示它时出现的问题。作为曲面（带粘合规则的正方形），没有任何地方相交：模型中重叠在一起的点，在曲面上是不同的点。', en: 'The self-intersection is only a problem of representing it in three-dimensional space. As a surface (the square with its gluing rule) nothing crosses: points that coincide in the model are different points of the surface.' }
    },
    {
      claim: { de: '„Einseitig heißt, dass jedes kleine Stück nur eine Seite hat.“', zh: '“单面的意思是每一小块曲面都只有一面。”', en: '"One-sided means that every small patch has only one side."' },
      fix: { de: 'Jedes kleine Stück sieht ganz normal aus und hat zwei Seiten. Einseitig ist eine Eigenschaft der **ganzen** Fläche: Auf einem geschlossenen Weg kommt man von der einen Seite auf die andere, ohne einen Rand zu überqueren.', zh: '每一小块看起来都很正常，有两个面。单面是**整个**曲面的性质：沿一条闭合路线走，不用越过任何边，就能从一面走到另一面。', en: 'Every small patch looks perfectly normal and has two sides. One-sidedness is a property of the **whole** surface: along a closed path you get from one side to the other without crossing any edge.' }
    },
    {
      claim: { de: '„Nach einer Runde ist die Ameise auf der Rückseite der Wand, also an einem anderen Punkt.“', zh: '“走一圈后蚂蚁到了瓶壁背面，所以是另一个点。”', en: '"After one lap the ant is on the back of the wall, so it is at a different point."' },
      fix: { de: 'Eine mathematische Fläche hat keine Dicke. „Vorderseite“ und „Rückseite“ sind derselbe Punkt, nur der Pfeil zeigt anders. Bei einer echten Glaswand wäre es wirklich die andere Seite des Glases.', zh: '数学上的曲面没有厚度。“正面”和“背面”是同一个点，只是箭头方向不同。如果是真实的玻璃壁，那确实是玻璃的另一侧。', en: 'A mathematical surface has no thickness. "Front" and "back" are the same point, only the arrow points differently. With a real glass wall it really would be the other face of the glass.' }
    },
    {
      claim: { de: '„Die Kleinsche Flasche hat ein Inneres, das man füllen kann.“', zh: '“克莱因瓶有一个可以装满的内部。”', en: '"The Klein bottle has an inside that you can fill."' },
      fix: { de: 'In ein Glasmodell kann man Wasser bekommen. Aber der Raum, in dem es steht, hängt offen mit der Umgebung zusammen: Man kommt von dort nach draußen, ohne durch Glas zu müssen. Ein abgeschlossenes Inneres gibt es nicht.', zh: '玻璃模型里可以装进一些水。但装水的那部分空间和外界是直接相通的：从那里走到外面不必穿过玻璃。并不存在一个封闭的内部。', en: 'You can get water into a glass model. But the space holding it is openly connected to the surroundings: you can get from there to the outside without passing through glass. There is no closed-off inside.' }
    }
  ],
  life: {
    de: `Glasbläser bauen Kleinsche Flaschen als Anschauungsmodelle. Dort, wo der Hals eintritt, hat die Wand ein Loch, und das Glas ist mit dem Hals verschmolzen.

Die Idee, gegenüberliegende Ränder zu verkleben, kennst du aus manchen Computerspielen: Wer rechts aus dem Bild fliegt, taucht links wieder auf. Geschieht das ohne Spiegelung, und ebenso zwischen oben und unten, lebt das Raumschiff auf einem [[torus|Torus]]. Käme es links oben-unten gespiegelt zurück (und oben-unten weiterhin ganz normal), wäre seine Welt eine Kleinsche Flasche.

In der nächsten Lektion „Die Pseudosphäre: Dreiecke unter 180°“ lernst du eine Fläche kennen, auf der die Winkelsumme eines Dreiecks kleiner als 180° ist.`,
    zh: `玻璃工匠会制作克莱因瓶作为直观模型。瓶颈进入的地方，瓶壁上开了一个洞，玻璃与瓶颈熔接在一起。

把对边粘起来的想法，你在一些电脑游戏里见过：从屏幕右边飞出去，就从左边出现。如果是直接接过去，上下两边也同样相接，飞船就生活在一个[[torus]]上。如果它从左边回来时上下颠倒了（而上下两边仍照常相接），它的世界就是一个克莱因瓶。

下一课“伪球面：内角和小于 180° 的三角形”里，你会认识一种三角形内角和小于 180° 的曲面。`,
    en: `Glassblowers make Klein bottles as demonstration models. Where the neck enters, the wall has a hole, and the glass is fused to the neck.

You know the idea of gluing opposite edges from some computer games: whoever flies out on the right reappears on the left. If this happens straight, and likewise between top and bottom, the spaceship lives on a [[torus|torus]]. If it came back on the left upside down (with top and bottom still joined normally), its world would be a Klein bottle.

In the next lesson, "The pseudosphere: triangles under 180°", you will meet a surface on which the angle sum of a triangle is less than 180°.`
  },
  quiz: [
    {
      q: { de: 'Du schneidest die Kleinsche Flasche im Quadratmodell entlang der Linien v = 0 und v = π auf. Was erhältst du?', zh: '在正方形模型中，沿直线 v = 0 和 v = π 把克莱因瓶剪开。得到什么？', en: 'In the square model you cut the Klein bottle along the lines v = 0 and v = π. What do you get?' },
      options: [
        { de: 'zwei Möbiusbänder', zh: '两条莫比乌斯带', en: 'two Möbius strips' },
        { de: 'zwei Zylinder', zh: '两个圆柱面', en: 'two cylinders' },
        { de: 'ein Möbiusband und eine Kreisscheibe', zh: '一条莫比乌斯带和一个圆盘', en: 'one Möbius strip and one disc' }
      ],
      answer: 0,
      explain: { de: 'Jeder der beiden Streifen wird mit v ↦ π − v auf sich selbst geklebt, also verdreht.', zh: '两条长带都按 v ↦ π − v 粘到自身上，也就是翻转后粘合。', en: 'Each of the two bands is glued to itself by v ↦ π − v, that is, with a flip.' }
    },
    {
      q: { de: 'Die Ameise läuft auf derselben Mittellinie 5 ganze Runden. Wie zeigt ihr Pfeil im Vergleich zum Start?', zh: '蚂蚁沿同一条中线走整整 5 圈。它的箭头与出发时相比如何？', en: 'The ant walks 5 full laps along the same middle line. How does its arrow compare with the start?' },
      options: [
        { de: 'genau entgegengesetzt', zh: '正好相反', en: 'exactly opposite' },
        { de: 'in dieselbe Richtung', zh: '方向相同', en: 'the same direction' },
        { de: 'entlang der Fläche', zh: '沿着曲面', en: 'along the surface' }
      ],
      answer: 0,
      explain: { de: 'Jede Runde kehrt den Pfeil um. Nach einer ungeraden Zahl von Runden ist er umgedreht, nach einer geraden wieder wie am Start.', zh: '每走一圈箭头反向一次。走奇数圈后是反的，走偶数圈后又和出发时一样。', en: 'Each lap reverses the arrow. After an odd number of laps it is reversed, after an even number it is as at the start.' }
    },
    {
      q: { de: 'Warum lässt sich die Kleinsche Flasche nicht ohne Selbstdurchdringung in den dreidimensionalen Raum bauen?', zh: '为什么克莱因瓶无法不自交地做在三维空间中？', en: 'Why can the Klein bottle not be built in three-dimensional space without passing through itself?' },
      options: [
        { de: 'Sie hätte dann ein Innen und ein Außen, also zwei Seiten, obwohl sie nur eine hat.', zh: '否则它就有里面和外面，即两个面，可它只有一个面。', en: 'It would then have an inside and an outside, so two sides, although it has only one.' },
        { de: 'Ihre Euler-Charakteristik ist 0.', zh: '因为它的欧拉示性数是 0。', en: 'Its Euler characteristic is 0.' },
        { de: 'Sie hat keinen Rand.', zh: '因为它没有边。', en: 'It has no edge.' }
      ],
      answer: 0,
      explain: { de: 'Der Torus hat auch χ = 0 und keinen Rand und passt ohne Durchdringung in den Raum. Entscheidend ist die Einseitigkeit.', zh: '环面同样有 χ = 0、没有边，却能不自交地放进空间。关键在于单面性。', en: 'The torus also has χ = 0 and no edge, yet fits into space without self-intersection. What matters is the one-sidedness.' }
    }
  ],
  ledger: [
    { v: 0, calc: () => 1 - 2 + 1, note: 'Euler characteristic V − E + F of the glued square' },
    { v: 0, calc: () => 2 - 3 + 1, note: 'same with the model gluing v -> pi - v (V = 2, E = 3)' },
    { v: 0, calc: () => 0 + 0 - 0, note: 'χ of two Möbius strips glued along a circle' }
  ]
});
