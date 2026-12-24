/* I-C09 · Wissen: Seifenhäute rechnen mit / 肥皂膜会算数 / Soap films do the maths */
Lab.deep({
  id: 'I-C09',
  lead: {
    de: 'Eine Seifenhaut zieht sich zusammen, so weit es ihr Rand erlaubt. So findet sie von selbst Formen mit **möglichst kleiner Fläche** – und löst damit Aufgaben wie „Was ist das kürzeste Netz zwischen vier Punkten?“.',
    zh: '肥皂膜会在边界允许的范围内尽量收缩。于是它自己就能找到**面积尽可能小**的形状，从而解决这样的问题：“连接四个点的最短的网是什么？”',
    en: 'A soap film pulls together as far as its edge allows. In this way it finds shapes with **as small an area as possible** by itself – and solves problems such as "What is the shortest network joining four points?".'
  },
  seen: {
    de: `**Versuch 1: Stifte zwischen Platten.** Vier Stifte stehen an den Ecken eines Quadrats mit 10 cm Seitenlänge. Du hast zuerst zwei Netze verglichen, die alle Stifte verbinden: Die **Diagonalen** sind zusammen 28,3 cm lang, **drei Seiten** 30 cm. Dann hast du **Seifenhaut** gewählt. Die Kreuzung in der Mitte teilte sich in zwei Verzweigungspunkte mit einem Steg dazwischen. Jetzt war das Netz nur noch 27,3 cm lang, und an beiden Punkten trafen sich drei Wände unter 120°.

Danach hast du die Breite des Rechtecks verändert, die Höhe blieb 10 cm. Die Anzeige nennt zum Beispiel diese Längen:

<table><tr><th>Breite</th><th>Seifenhaut</th><th>Diagonalen</th><th>drei Seiten</th></tr><tr><td>7 cm</td><td>22,1 cm</td><td>24,4 cm</td><td>24,0 cm</td></tr><tr><td>10 cm</td><td>27,3 cm</td><td>28,3 cm</td><td>30,0 cm</td></tr><tr><td>15 cm</td><td>32,3 cm</td><td>36,1 cm</td><td>35,0 cm</td></tr><tr><td>20 cm</td><td>37,3 cm</td><td>44,7 cm</td><td>40,0 cm</td></tr></table>

Beim breiten Rechteck lag der Steg waagerecht, beim schmalen senkrecht, also immer entlang der längeren Seite.

**Versuch 2: Zwei Ringe.** Zwischen zwei gleichen Ringen mit dem Radius R spannte sich eine Haut, die in der Mitte eingeschnürt war, ein **Katenoid**. Beim Abstand h = 0,50 R war die Taille (der Radius an der engsten Stelle) noch 0,97 R. Du hast die Ringe auseinandergezogen: Die Taille wurde immer dünner, bei h = 1,32 R war sie 0,59 R. Kurz danach riss die Haut, und in jedem Ring blieb eine flache Scheibe.`,
    zh: `**实验 1：两板之间的小棍。** 四根小棍立在边长 10 cm 的正方形的四个角上。你先比较了两种把所有小棍连起来的网：**对角线**一共长 28.3 cm，**三条边**长 30 cm。然后你选了**肥皂膜**。中间的交叉点分成了两个分叉点，它们之间连着一小段。这时网的总长只有 27.3 cm，两个分叉点处都是三面膜墙以 120° 相交。

接着你改变长方形的宽度，高保持 10 cm。读数显示的长度例如：

<table><tr><th>宽</th><th>肥皂膜</th><th>对角线</th><th>三条边</th></tr><tr><td>7 cm</td><td>22.1 cm</td><td>24.4 cm</td><td>24.0 cm</td></tr><tr><td>10 cm</td><td>27.3 cm</td><td>28.3 cm</td><td>30.0 cm</td></tr><tr><td>15 cm</td><td>32.3 cm</td><td>36.1 cm</td><td>35.0 cm</td></tr><tr><td>20 cm</td><td>37.3 cm</td><td>44.7 cm</td><td>40.0 cm</td></tr></table>

长方形宽的时候，中间那段是横的；窄的时候是竖的，也就是总沿着较长的边。

**实验 2：两个圆环。** 两个半径为 R 的相同圆环之间绷着一层中间收细的膜，叫**悬链面**。两环间距 h = 0.50 R 时，腰半径（最细处的半径）还有 0.97 R。你把两环拉开：腰越来越细，h = 1.32 R 时是 0.59 R。再拉一点，膜就破了，每个环里各留下一张平的圆膜。`,
    en: `**Experiment 1: pins between plates.** Four pins stand at the corners of a square with side 10 cm. First you compared two networks that join all the pins: the **diagonals** are 28.3 cm long altogether, **three sides** 30 cm. Then you chose **Soap film**. The crossing in the middle split into two branch points with a bridge between them. Now the network was only 27.3 cm long, and at both points three walls met at 120°.

After that you changed the width of the rectangle, the height stayed 10 cm. The readout shows these lengths, for example:

<table><tr><th>width</th><th>soap film</th><th>diagonals</th><th>three sides</th></tr><tr><td>7 cm</td><td>22.1 cm</td><td>24.4 cm</td><td>24.0 cm</td></tr><tr><td>10 cm</td><td>27.3 cm</td><td>28.3 cm</td><td>30.0 cm</td></tr><tr><td>15 cm</td><td>32.3 cm</td><td>36.1 cm</td><td>35.0 cm</td></tr><tr><td>20 cm</td><td>37.3 cm</td><td>44.7 cm</td><td>40.0 cm</td></tr></table>

In the wide rectangle the bridge lay horizontally, in the narrow one vertically, so always along the longer side.

**Experiment 2: two rings.** Between two equal rings of radius R a film was stretched that was pinched in the middle, a **catenoid**. At a ring distance h = 0.50 R the waist (the radius at the narrowest point) was still 0.97 R. You pulled the rings apart: the waist got thinner and thinner, at h = 1.32 R it was 0.59 R. Shortly after that the film tore, and a flat disc remained in each ring.`
  },
  why: {
    de: `**Warum wird die Fläche klein?** In einer Flüssigkeit ziehen sich die Teilchen gegenseitig an. Ein Teilchen an der Oberfläche hat weniger Nachbarn als eines im Inneren. Jedes Stück Oberfläche kostet deshalb Energie, und die Flüssigkeit macht ihre Oberfläche so klein wie möglich. Das nennt man [[oberflaechenspannung]]. Eine Seifenhaut hat sogar zwei Oberflächen, vorne und hinten. Sie verhält sich ein wenig wie ein gedehntes Gummituch: Jedes Stück zieht an seinen Nachbarn. Zur Ruhe kommt sie, wenn sie durch keine kleine Verschiebung mehr Fläche loswerden kann.

**Warum ist aus Fläche eine Länge geworden?** Zwischen den Platten stehen alle Wände senkrecht und sind gleich hoch. Ihre Fläche ist also Höhe · Gesamtlänge. Die Höhe ist fest, deshalb ist die Fläche genau dann klein, wenn das Netz kurz ist.

**Warum 120°?** Jede Wand zieht an der gemeinsamen Kante, und alle ziehen gleich stark. Stell dir drei Kinder vor, die mit gleicher Kraft an drei Seilen ziehen, die in einem Knoten zusammenlaufen. Der Knoten bleibt nur dann liegen, wenn sich die drei Kräfte aufheben. Hängt man ihre Pfeile aneinander, muss ein geschlossenes Dreieck entstehen. Weil die Pfeile gleich lang sind, ist es gleichseitig. Daraus folgt: Die drei Zugrichtungen sind gleichmäßig verteilt, je 360° : 3 = 120°.

**Warum keine Kreuzung aus vier Wänden?** Bei der Kreuzung der Diagonalen heben sich zwar die Züge von je zwei gegenüberliegenden Wänden genau auf. Zieht man den Punkt aber zu zwei Punkten mit einem kleinen Steg auseinander, wird das Netz insgesamt kürzer. Die Haut „merkt“ das und tut es: von 28,3 cm auf 27,3 cm.

**Warum die Taille?** Macht sich die Haut in der Mitte enger, wird ihr Umfang dort kleiner, das spart Fläche. Dafür verläuft sie schräg und gekrümmt, und dieser Weg ist länger, das kostet Fläche. Das Katenoid ist der Ausgleich zwischen beidem. Ziehst du die Ringe zu weit auseinander, gibt es keinen Ausgleich mehr: Die Taille schnürt sich ganz zu, und es bleiben die zwei Scheiben.`,
    zh: `**面积为什么会变小？** 液体里的微粒互相吸引。表面上的微粒比内部的微粒邻居少，所以每一块表面都要耗费能量，液体就让自己的表面尽可能小。这就叫[[oberflaechenspannung]]。肥皂膜甚至有前后两个表面。它有点像一块拉伸着的橡皮布：每一小块都在拉它的邻居。当任何微小的移动都不能再减少面积时，它就静止下来了。

**面积怎么变成了长度？** 两板之间的膜墙都是竖直的，而且一样高。所以膜的面积 = 高 · 总长。高是固定的，因此网越短，面积就越小。

**为什么是 120°？** 每面墙都在拉公共的那条棱，而且拉力一样大。想象三个小朋友用同样大的力拉三根系在一个结上的绳子。只有三个力互相抵消，结才不会动。把代表三个力的箭头首尾相接，必须围成一个封闭的三角形。因为箭头一样长，它是等边三角形。由此可知：三个拉力方向均匀分开，每两个之间是 360° : 3 = 120°。

**为什么不会有四面墙交叉？** 在对角线的交叉处，相对的两面墙确实正好互相抵消。可是如果把这一个点拉开成两个点、中间连一小段，整个网反而更短。肥皂膜“发现”了这一点，就这样做了：从 28.3 cm 缩到 27.3 cm。

**为什么会收腰？** 膜在中间收细，那里的周长变小，这省面积。但它因此变得又斜又弯，路程更长，这费面积。悬链面就是两者之间的平衡。如果两环拉得太开，就再也找不到平衡了：腰完全收拢，只剩下两张圆膜。`,
    en: `**Why does the area get small?** In a liquid the particles attract one another. A particle at the surface has fewer neighbours than one inside. So every bit of surface costs energy, and the liquid makes its surface as small as possible. This is called [[oberflaechenspannung]]. A soap film even has two surfaces, front and back. It behaves a little like a stretched rubber sheet: every piece pulls on its neighbours. It comes to rest when no small shift can get rid of any more area.

**Why did area turn into length?** Between the plates all walls are upright and equally high. So their area is height · total length. The height is fixed, therefore the area is small exactly when the network is short.

**Why 120°?** Each wall pulls on the common edge, and all pull equally hard. Imagine three children pulling with equal force on three ropes that meet in a knot. The knot only stays put if the three forces cancel. If you join their arrows end to end, they must form a closed triangle. Since the arrows are equally long, it is equilateral. It follows that the three directions of pull are spread evenly, 360° : 3 = 120° each.

**Why no crossing of four walls?** At the crossing of the diagonals, opposite walls do cancel each other exactly. But if you pull the point apart into two points with a short bridge, the whole network gets shorter. The film "notices" this and does it: from 28.3 cm to 27.3 cm.

**Why the waist?** If the film gets narrower in the middle, its circumference there gets smaller, which saves area. In return it runs slanted and curved, and that path is longer, which costs area. The catenoid is the compromise between the two. Pull the rings too far apart and there is no compromise any more: the waist closes completely, and the two discs remain.`
  },
  formula: {
    intro: {
      de: 'Für das kürzeste Netz im Rechteck kann man die Länge ausrechnen. Die längere Seite heißt a, die kürzere b. An jeder kurzen Seite laufen zwei schräge Wände in einem Verzweigungspunkt zusammen. Zwischen den beiden liegen 120°, also schließt jede mit der Mittellinie 60° ein. Zusammen mit der halben kurzen Seite entsteht ein halbes gleichseitiges Dreieck: Die schräge Wand ist s = b : √3 lang und reicht d = s : 2 weit ins Rechteck. Vier solche Wände und der Steg a − 2d ergeben:',
      zh: '长方形里最短网的长度可以算出来。长边记作 a，短边记作 b。在每条短边处，两面斜墙汇合到一个分叉点。两面斜墙之间是 120°，所以每面与中线成 60°。它和半条短边组成半个等边三角形：斜墙长 s = b : √3，伸进长方形的距离是 d = s : 2。四面这样的斜墙，加上中间长 a − 2d 的一段，得到：',
      en: 'For the shortest network in a rectangle the length can be calculated. Call the longer side a and the shorter side b. At each short side two slanted walls meet in a branch point. The angle between the two is 120°, so each makes 60° with the middle line. Together with half of the short side it forms half of an equilateral triangle: the slanted wall has length s = b : √3 and reaches d = s : 2 into the rectangle. Four such walls and the bridge a − 2d give:'
    },
    eq: 'L = a + √3 · b    (a ≥ b)',
    read: {
      de: 'Länge gleich längere Seite plus Wurzel drei mal kürzere Seite.',
      zh: '总长等于长边加上根号三乘以短边。',
      en: 'length equals the longer side plus root three times the shorter side.'
    },
    symbols: [
      ['L', { de: 'Gesamtlänge des Netzes in cm', zh: '网的总长，单位 cm', en: 'total length of the network in cm' }],
      ['a', { de: 'längere Seite des Rechtecks in cm', zh: '长方形的长边，单位 cm', en: 'longer side of the rectangle in cm' }],
      ['b', { de: 'kürzere Seite des Rechtecks in cm', zh: '长方形的短边，单位 cm', en: 'shorter side of the rectangle in cm' }]
    ],
    example: {
      de: `Breite 15 cm, Höhe 10 cm: a = 15 cm, b = 10 cm.

L = 15 cm + 1,732 · 10 cm ≈ **32,3 cm**

Bei der Breite 7 cm ist die Höhe die längere Seite: L = 10 cm + 1,732 · 7 cm ≈ **22,1 cm**. Beides steht so in der Anzeige.`,
      zh: `宽 15 cm，高 10 cm：a = 15 cm，b = 10 cm。

L = 15 cm + 1.732 · 10 cm ≈ **32.3 cm**

宽 7 cm 时，高才是长边：L = 10 cm + 1.732 · 7 cm ≈ **22.1 cm**。读数显示的正是这两个值。`,
      en: `Width 15 cm, height 10 cm: a = 15 cm, b = 10 cm.

L = 15 cm + 1.732 · 10 cm ≈ **32.3 cm**

At a width of 7 cm the height is the longer side: L = 10 cm + 1.732 · 7 cm ≈ **22.1 cm**. The readout shows exactly these values.`
    },
    deeper: {
      de: `Ist 120° wirklich am kürzesten? Prüfe es am Quadrat mit 10 cm Seite. Die beiden Verzweigungspunkte liegen auf der Mittellinie, jeder im Abstand d von seiner Seite. Jede schräge Wand hat nach Pythagoras die Länge √(d² + 5²), der Steg 10 − 2d:

L(d) = 4 · √(d² + 25) + 10 − 2d (in cm)

<table><tr><th>d</th><th>L</th><th>Bild</th></tr><tr><td>0 cm</td><td>30,0 cm</td><td>wie ein H</td></tr><tr><td>2 cm</td><td>27,5 cm</td><td></td></tr><tr><td>2,9 cm</td><td>27,3 cm</td><td>120°</td></tr><tr><td>4 cm</td><td>27,6 cm</td><td></td></tr><tr><td>5 cm</td><td>28,3 cm</td><td>Diagonalen</td></tr></table>

Die Länge sinkt zuerst und steigt dann wieder. Das Minimum liegt bei d = 5 : √3 cm ≈ 2,9 cm, genau dort, wo die Winkel 120° sind.`,
      zh: `120° 真的最短吗？用边长 10 cm 的正方形检验一下。两个分叉点在中线上，各自离对应的边距离为 d。由勾股定理，每面斜墙长 √(d² + 5²)，中间一段长 10 − 2d：

L(d) = 4 · √(d² + 25) + 10 − 2d （单位 cm）

<table><tr><th>d</th><th>L</th><th>形状</th></tr><tr><td>0 cm</td><td>30.0 cm</td><td>像字母 H</td></tr><tr><td>2 cm</td><td>27.5 cm</td><td></td></tr><tr><td>2.9 cm</td><td>27.3 cm</td><td>120°</td></tr><tr><td>4 cm</td><td>27.6 cm</td><td></td></tr><tr><td>5 cm</td><td>28.3 cm</td><td>对角线</td></tr></table>

长度先减小，后又增大。最小值在 d = 5 : √3 cm ≈ 2.9 cm 处，正好是夹角为 120° 的位置。`,
      en: `Is 120° really the shortest? Check it on the square with side 10 cm. The two branch points lie on the middle line, each at a distance d from its side. By Pythagoras every slanted wall has length √(d² + 5²), the bridge 10 − 2d:

L(d) = 4 · √(d² + 25) + 10 − 2d (in cm)

<table><tr><th>d</th><th>L</th><th>picture</th></tr><tr><td>0 cm</td><td>30.0 cm</td><td>like an H</td></tr><tr><td>2 cm</td><td>27.5 cm</td><td></td></tr><tr><td>2.9 cm</td><td>27.3 cm</td><td>120°</td></tr><tr><td>4 cm</td><td>27.6 cm</td><td></td></tr><tr><td>5 cm</td><td>28.3 cm</td><td>diagonals</td></tr></table>

The length first falls and then rises again. The minimum is at d = 5 : √3 cm ≈ 2.9 cm, exactly where the angles are 120°.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Diagonalen sind das kürzeste Netz, denn die gerade Linie ist der kürzeste Weg.“', zh: '“对角线是最短的网，因为直线是最短的路。”', en: '"The diagonals are the shortest network, because a straight line is the shortest path."' },
      fix: {
        de: 'Eine Strecke ist der kürzeste Weg zwischen **zwei** Punkten. Bei vier Punkten dürfen die Wege ein Stück gemeinsam laufen. Zusätzliche Verzweigungspunkte sparen dann Länge: 27,3 cm statt 28,3 cm.',
        zh: '线段是**两**点之间最短的路。连接四个点时，几条路可以合用一段。这样增加分叉点反而省长度：27.3 cm 而不是 28.3 cm。',
        en: 'A line segment is the shortest path between **two** points. With four points, paths may share a stretch. Extra branch points then save length: 27.3 cm instead of 28.3 cm.'
      }
    },
    {
      claim: { de: '„Eine Seifenhaut findet immer die allerkleinste Fläche, die es gibt.“', zh: '“肥皂膜总能找到所有可能中最小的面积。”', en: '"A soap film always finds the very smallest area there is."' },
      fix: {
        de: 'Sicher ist nur: Jede kleine Verformung würde die Fläche vergrößern. Weiter entfernt kann es eine noch kleinere geben. Bei h = 1,20 R hat das Katenoid 7,00 R², zwei flache Scheiben hätten nur 6,28 R². Die Haut bleibt trotzdem eingeschnürt, weil der Weg dorthin zuerst über größere Flächen führen würde.',
        zh: '能肯定的只是：任何微小的变形都会让面积变大。变化很大的另一种形状，面积可能更小。h = 1.20 R 时悬链面的面积是 7.00 R²，两张平圆膜只有 6.28 R²。可膜仍然保持收腰的样子，因为要变过去，得先经过面积更大的形状。',
        en: 'All that is certain: any small change of shape would make the area bigger. A very different shape may have an even smaller one. At h = 1.20 R the catenoid has 7.00 R², two flat discs would have only 6.28 R². The film stays pinched all the same, because the way there would first lead through larger areas.'
      }
    },
    {
      claim: { de: '„Die Haut zwischen den Ringen ist ohne Einschnürung, also als gerades Rohr, am kleinsten.“', zh: '“两环之间不收腰的直圆筒面积最小。”', en: '"The film between the rings is smallest as a straight tube without a waist."' },
      fix: {
        de: 'Das Rohr hat den kürzesten Weg von Ring zu Ring, ist aber überall weit. Ein wenig einzuschnüren spart mehr, als der schräge Verlauf kostet. Bei h = 0,50 R: 3,11 R² statt 3,14 R².',
        zh: '圆筒从一个环到另一个环的路最短，但处处都很粗。稍微收一点腰，省下的面积比斜着走多花的更多。h = 0.50 R 时：3.11 R² 而不是 3.14 R²。',
        en: 'The tube has the shortest way from ring to ring but is wide everywhere. Pinching in a little saves more than the slanted course costs. At h = 0.50 R: 3.11 R² instead of 3.14 R².'
      }
    },
    {
      claim: { de: '„Nach dem Reißen muss man die Ringe nur wieder zusammenschieben, dann ist die Röhre zurück.“', zh: '“膜破了以后，只要把两环推回去，筒状的膜就回来了。”', en: '"After it tears you only have to push the rings together again and the tube is back."' },
      fix: {
        de: 'Die zwei Scheiben bleiben, auch wenn du die Ringe wieder näherst. Erst **↺ Neu eintauchen** (bei kleinem Abstand) bringt die eingeschnürte Haut zurück.',
        zh: '即使把两环重新靠近，两张平圆膜仍然是两张。只有按 **↺ 重新蘸一次**（间距较小时），收腰的膜才会回来。',
        en: 'The two discs stay, even if you bring the rings closer again. Only **↺ Dip again** (at a small distance) brings back the pinched film.'
      }
    }
  ],
  life: {
    de: `**Schaum und Waben:** Im Badeschaum treffen sich an jeder Kante drei Häute unter 120°. Auch im Querschnitt einer Bienenwabe stoßen drei Wände unter 120° aneinander.

**Planen:** Wer mehrere Orte mit möglichst wenig Leitung verbinden will und dabei unterwegs neue Abzweigungen setzen darf, sucht einen Steiner-Baum. Bei vielen Orten rechnet das ein Computer, und das kann sehr aufwendig werden.

**Bauen:** Der Architekt Frei Otto hat für seine leichten Zeltdächer mit Seifenhaut-Modellen experimentiert.

In der nächsten Lektion „Löcher zählen: V − E + F = 2 − 2g“ geht es um eine andere Eigenschaft von Flächen: wie viele Löcher sie haben.`,
    zh: `**泡沫和蜂房：** 在泡泡浴的泡沫里，每条棱处都是三层膜以 120° 相交。蜂巢的横截面上，也是三面蜡壁以 120° 相接。

**规划：** 要用尽量短的管线连接几个地方，而且允许在途中新设分叉点，就要找一棵斯坦纳树。地点很多时由计算机来算，计算量可能非常大。

**建筑：** 建筑师弗雷·奥托（Frei Otto）为设计轻巧的帐篷式屋顶，用肥皂膜模型做过实验。

下一课“数洞：V − E + F = 2 − 2g”研究曲面的另一种性质：它上面有几个洞。`,
    en: `**Foam and honeycombs:** in bath foam three films meet at 120° along every edge. In the cross-section of a honeycomb, too, three walls join at 120°.

**Planning:** anyone who wants to join several places with as little pipe or cable as possible, and may add new branch points on the way, looks for a Steiner tree. With many places a computer does the work, and it can take a great deal of computing.

**Building:** the architect Frei Otto experimented with soap-film models for his lightweight tent roofs.

The next lesson, "Counting holes: V − E + F = 2 − 2g", looks at another property of surfaces: how many holes they have.`
  },
  quiz: [
    {
      q: { de: 'Wie lang ist das kürzeste Netz zwischen den Ecken eines Rechtecks 30 cm × 10 cm?', zh: '连接 30 cm × 10 cm 长方形四个角的最短网有多长？', en: 'How long is the shortest network joining the corners of a 30 cm × 10 cm rectangle?' },
      options: [
        { de: 'etwa 47,3 cm', zh: '约 47.3 cm', en: 'about 47.3 cm' },
        { de: 'etwa 62,0 cm', zh: '约 62.0 cm', en: 'about 62.0 cm' },
        { de: '50 cm', zh: '50 cm', en: '50 cm' },
        { de: 'etwa 63,2 cm', zh: '约 63.2 cm', en: 'about 63.2 cm' }
      ],
      answer: 0,
      explain: { de: 'Längere Seite + √3 · kürzere Seite = 30 cm + 17,3 cm = 47,3 cm. Bei 62,0 cm sind a und b vertauscht, 50 cm sind drei Seiten, 63,2 cm die Diagonalen.', zh: '长边 + √3 · 短边 = 30 cm + 17.3 cm = 47.3 cm。62.0 cm 是把 a 和 b 弄反了，50 cm 是三条边，63.2 cm 是两条对角线。', en: 'Longer side + √3 · shorter side = 30 cm + 17.3 cm = 47.3 cm. 62.0 cm has a and b swapped, 50 cm is three sides, 63.2 cm the diagonals.' }
    },
    {
      q: { de: 'Warum darf man im Versuch mit den Platten „kleinste Fläche“ durch „kürzeste Länge“ ersetzen?', zh: '在两板实验中，为什么可以把“面积最小”换成“长度最短”？', en: 'In the plate experiment, why may "smallest area" be replaced by "shortest length"?' },
      options: [
        { de: 'Weil alle Wände senkrecht und gleich hoch sind.', zh: '因为所有膜墙都竖直且一样高。', en: 'Because all walls are upright and equally high.' },
        { de: 'Weil Fläche und Länge immer dasselbe sind.', zh: '因为面积和长度本来就是一回事。', en: 'Because area and length are always the same thing.' },
        { de: 'Weil die Stifte ein Quadrat bilden.', zh: '因为小棍组成正方形。', en: 'Because the pins form a square.' }
      ],
      answer: 0,
      explain: { de: 'Die Fläche ist Höhe · Gesamtlänge. Bei fester Höhe wird sie genau mit der Länge kleiner, auch im Rechteck.', zh: '面积 = 高 · 总长。高固定时，长度越短面积越小，长方形时也一样。', en: 'The area is height · total length. With a fixed height it gets smaller exactly as the length does, in a rectangle too.' }
    },
    {
      q: { de: 'Du ziehst die Ringe (Radius R) vom Abstand 0,5 R auf 1,4 R. Was siehst du am Ende?', zh: '把两个圆环（半径 R）从间距 0.5 R 拉到 1.4 R。最后看到什么？', en: 'You pull the rings (radius R) from a distance of 0.5 R to 1.4 R. What do you see at the end?' },
      options: [
        { de: 'In jedem Ring eine flache Scheibe, dazwischen nichts.', zh: '每个环里一张平圆膜，中间什么都没有。', en: 'A flat disc in each ring, nothing in between.' },
        { de: 'Ein Katenoid mit sehr dünner Taille.', zh: '一个腰非常细的悬链面。', en: 'A catenoid with a very thin waist.' },
        { de: 'Ein gerades Rohr.', zh: '一个直圆筒。', en: 'A straight tube.' }
      ],
      answer: 0,
      explain: { de: 'Ab etwa 1,33 R gibt es kein Katenoid mehr. Die Taille wird nicht beliebig dünn: Schon bei etwa 0,55 R reißt die Haut.', zh: '超过约 1.33 R 就不存在悬链面了。腰并不能细到任意程度：大约在 0.55 R 时膜就破了。', en: 'Beyond about 1.33 R there is no catenoid any more. The waist does not get arbitrarily thin: the film already tears at about 0.55 R.' }
    }
  ],
  ledger: [
    { v: 28.3, calc: () => 10 * 2 * Math.sqrt(2), note: 'diagonals, square, cm' },
    { v: 30, calc: () => 3 * 10, note: 'three sides, square' },
    { v: 27.3, calc: () => 10 * (1 + Math.sqrt(3)), note: 'soap, square' },
    { v: 22.1, calc: () => 10 * (1 + Math.sqrt(3) * 0.7), note: 'soap, w = 7 cm' },
    { v: 24.4, calc: () => 10 * 2 * Math.sqrt(0.49 + 1), note: 'diagonals, w = 7' },
    { v: 24, calc: () => 10 * (1 + 2 * 0.7), note: 'three sides, w = 7' },
    { v: 32.3, calc: () => 10 * (1.5 + Math.sqrt(3)), note: 'soap, w = 15' },
    { v: 36.1, calc: () => 10 * 2 * Math.sqrt(3.25), note: 'diagonals, w = 15' },
    { v: 35, calc: () => 10 * (1.5 + 2), note: 'three sides, w = 15' },
    { v: 37.3, calc: () => 10 * (2 + Math.sqrt(3)), note: 'soap, w = 20' },
    { v: 44.7, calc: () => 10 * 2 * Math.sqrt(5), note: 'diagonals, w = 20' },
    { v: 40, calc: () => 10 * (2 + 2), note: 'three sides, w = 20' },
    { v: 0.97, calc: () => { let lo = 0.25, hi = 1; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (m * Math.cosh(0.25 / m) > 1) hi = m; else lo = m; } return lo; }, note: 'waist at h = 0.5 R' },
    { v: 0.59, calc: () => { let lo = 0.66 / 1.19967864, hi = 1; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (m * Math.cosh(0.66 / m) > 1) hi = m; else lo = m; } return lo; }, note: 'waist at h = 1.32 R' },
    { v: 1.732, calc: () => Math.sqrt(3), note: 'root 3' },
    { v: 27.5, calc: () => 4 * Math.sqrt(4 + 25) + 10 - 4, note: 'L(2)' },
    { v: 2.9, calc: () => 5 / Math.sqrt(3), note: 'optimal d' },
    { v: 27.6, calc: () => 4 * Math.sqrt(16 + 25) + 10 - 8, note: 'L(4)' },
    { v: 7.00, calc: () => { let lo = 0.6 / 1.19967864, hi = 1; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (m * Math.cosh(0.6 / m) > 1) hi = m; else lo = m; } return Math.PI * lo * (1.2 + lo * Math.sinh(1.2 / lo)); }, note: 'catenoid area at h = 1.2 R' },
    { v: 6.28, calc: () => 2 * Math.PI, note: 'two discs' },
    { v: 3.11, calc: () => { let lo = 0.25, hi = 1; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (m * Math.cosh(0.25 / m) > 1) hi = m; else lo = m; } return Math.PI * lo * (0.5 + lo * Math.sinh(0.5 / lo)); }, note: 'catenoid area at h = 0.5 R' },
    { v: 3.14, calc: () => 2 * Math.PI * 0.5, note: 'tube area at h = 0.5 R' },
    { v: 17.3, calc: () => 10 * Math.sqrt(3), note: 'root 3 times 10' },
    { v: 1.33, calc: () => 1.3255, approx: true, note: 'tear distance (HCRIT)' },
    { v: 0.55, calc: () => 0.552, approx: true, note: 'waist at tear' },
    { v: 120, calc: () => 360 / 3, note: 'angle' },
    { v: 47.3, calc: () => 30 + Math.sqrt(3) * 10, note: 'quiz 1' },
    { v: 62.0, calc: () => 10 + Math.sqrt(3) * 30, note: 'quiz 1 swapped' },
    { v: 63.2, calc: () => 2 * Math.sqrt(900 + 100), note: 'quiz 1 diagonals' }
  ]
});
