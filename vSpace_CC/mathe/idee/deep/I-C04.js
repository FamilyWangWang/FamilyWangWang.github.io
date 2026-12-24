/* I-C04 · Wissen: Möbiusband und Torus / 莫比乌斯带与环面 / The Möbius band and the torus */
Lab.deep({
  id: 'I-C04',
  lead: {
    de: 'Manche Eigenschaften einer Fläche bleiben erhalten, wenn man sie verbiegt oder dehnt: die Zahl der Seiten, der Ränder und der Löcher. Mit ihnen beschäftigt sich die [[topologie]]. Das [[moebiusband]] zeigt, dass eine Fläche **nur eine Seite** haben kann, und die [[eulercharakteristik]] verrät Löcher allein durch Zählen.',
    zh: '曲面的有些性质，在弯曲或拉伸时保持不变：面的个数、边的条数和洞的个数。研究这些性质的是[[topologie]]。[[moebiusband]]说明一个曲面可以**只有一个面**，而[[eulercharakteristik]]只靠数数就能查出洞。',
    en: 'Some properties of a surface stay the same when you bend or stretch it: the number of sides, edges and holes. [[topologie]] studies them. The [[moebiusband|Möbius band]] shows that a surface can have **only one side**, and the [[eulercharakteristik]] reveals holes just by counting.'
  },
  seen: {
    de: `Zuerst lag ein **Ring (ohne Drehung)** aus Papier vor dir. Mit **▶ Ameise laufen lassen** ist die Ameise einmal die Mittellinie entlanggelaufen und hat dabei gemalt. Die Anzeige meldete „Runden der Ameise: 1“, angemalt war nur eine Seite, die andere blieb weiß.

Dann kam das **Möbiusband (halbe Drehung)**. Nach Runde 1 stand die Ameise am Startpunkt, aber auf der anderen Seite des Papiers. Erst nach 2 Runden war sie wieder genau am Start, und die ganze Fläche war angemalt.

Mit **✂ Längs durchschneiden** hast du das Möbiusband entlang der Mittellinie zerschnitten. Es blieb **ein einziges Band**, doppelt so lang, mit zwei ganzen Drehungen. Seine Farbe ging entlang des Weges allmählich von Blau nach Gelb über.

Im zweiten Versuch **Ecken, Kanten, Flächen** war ein Netz auf eine Kugel und dann auf einen Torus gezeichnet. Mit **Teilung rundherum** und **Teilung quer** hast du es feiner oder gröber gemacht. So könnten deine Werte aussehen:

<table><tr><th>Fläche</th><th>Teilung</th><th>Ecken</th><th>Kanten</th><th>Flächen</th><th>Ergebnis</th></tr><tr><td>Kugel</td><td>8 und 4</td><td>26</td><td>56</td><td>32</td><td>2</td></tr><tr><td>Kugel</td><td>12 und 4</td><td>38</td><td>84</td><td>48</td><td>2</td></tr><tr><td>Torus</td><td>8 und 4</td><td>32</td><td>64</td><td>32</td><td>0</td></tr><tr><td>Torus</td><td>12 und 4</td><td>48</td><td>96</td><td>48</td><td>0</td></tr></table>

Die einzelnen Zahlen ändern sich, das Ergebnis bleibt.`,
    zh: `你面前先是一个纸做的**圆环（不扭）**。按下 **▶ 让蚂蚁爬**，蚂蚁沿中线爬了一圈，边爬边涂色。读数显示“蚂蚁爬了 1 圈”，只有一面涂上了颜色，另一面还是白的。

接着是**莫比乌斯带（扭半圈）**。爬完第 1 圈，蚂蚁到了起点处，却在纸的另一面。爬满 2 圈后它才正好回到起点，整个面也都涂上了。

用 **✂ 沿中线剪开**，你沿着中线剪开了莫比乌斯带。结果仍是**一条带子**，长度是原来的两倍，扭了两整圈。带子的颜色沿着走向从蓝色逐渐变成黄色。

在第二个实验**顶点、棱、面**里，网先画在球面上，再画在环面上。你用**环向分段**和**横向分段**把网变密或变疏。你得到的数值可能是这样的：

<table><tr><th>曲面</th><th>分段</th><th>顶点</th><th>棱</th><th>面</th><th>结果</th></tr><tr><td>球面</td><td>8 和 4</td><td>26</td><td>56</td><td>32</td><td>2</td></tr><tr><td>球面</td><td>12 和 4</td><td>38</td><td>84</td><td>48</td><td>2</td></tr><tr><td>环面</td><td>8 和 4</td><td>32</td><td>64</td><td>32</td><td>0</td></tr><tr><td>环面</td><td>12 和 4</td><td>48</td><td>96</td><td>48</td><td>0</td></tr></table>

单个的数在变，结果却不变。`,
    en: `First you had a paper **Ring (no twist)** in front of you. With **▶ Let the ant walk** the ant walked once along the middle line, painting as it went. The display said “Laps of the ant: 1”; only one side was painted, the other stayed white.

Then came the **Möbius band (half twist)**. After lap 1 the ant was at the starting point, but on the other side of the paper. Only after 2 laps was it exactly back at the start, and the whole surface was painted.

With **✂ Cut along the middle** you cut the Möbius band along its middle line. It stayed **one single band**, twice as long, with two full twists. Along the way its colour changed gradually from blue to yellow.

In the second experiment, **Vertices, edges, faces**, a net was drawn on a sphere and then on a torus. With **Divisions around** and **Divisions across** you made it finer or coarser. Your values could look like this:

<table><tr><th>Surface</th><th>Divisions</th><th>Vertices</th><th>Edges</th><th>Faces</th><th>Result</th></tr><tr><td>Sphere</td><td>8 and 4</td><td>26</td><td>56</td><td>32</td><td>2</td></tr><tr><td>Sphere</td><td>12 and 4</td><td>38</td><td>84</td><td>48</td><td>2</td></tr><tr><td>Torus</td><td>8 and 4</td><td>32</td><td>64</td><td>32</td><td>0</td></tr><tr><td>Torus</td><td>12 and 4</td><td>48</td><td>96</td><td>48</td><td>0</td></tr></table>

The single numbers change, the result stays.`
  },
  why: {
    de: `**Warum hat das Möbiusband nur eine Seite?** Stell dir einen kleinen Pfeil vor, der senkrecht auf dem Papier steht und mit der Ameise mitwandert. Am Start zeigt er nach außen. Beim Ring zeigt er nach einer Runde wieder nach außen. Beim Möbiusband dreht sich das Papier unterwegs um eine halbe Drehung, also um 180°. Der Pfeil zeigt am Ende in die Gegenrichtung: Die Ameise ist auf der „Rückseite“ angekommen, ohne einen Rand zu überqueren. Vorder- und Rückseite hängen zusammen und sind deshalb **eine** Seite.

**Warum nur ein Rand?** Die halbe Drehung vertauscht auch oben und unten. Wer am oberen Rand startet, kommt nach einer Runde am unteren an und erst nach der zweiten wieder oben. Beide „Ränder“ sind eine einzige geschlossene Linie.

Entscheidend ist, ob die Zahl der halben Drehungen gerade oder ungerade ist. Ungerade: Die Enden passen vertauscht zusammen, also eine Seite und ein Rand. Gerade: oben bleibt oben, also zwei Seiten und zwei Ränder.

**Warum zerfällt das Möbiusband beim Schneiden nicht?** Denk dir den Streifen noch ungeklebt: Der Schnitt teilt ihn in eine obere und eine untere Hälfte. An der Klebestelle wird aber die obere Hälfte an die untere geklebt und umgekehrt. Du läufst also durch die eine Hälfte, dann durch die andere und bist erst danach wieder am Anfang. Das ist ein einziges Band aus zwei Streifenlängen. Beim Ring klebt jede Hälfte nur an sich selbst: zwei Ringe.

**Warum hängt Ecken − Kanten + Flächen nicht vom Netz ab?** Verändere ein Netz in kleinen Schritten:

<ul><li>Eine neue Ecke mitten auf einer Kante: eine Ecke mehr, aber auch eine Kante mehr.</li><li>Eine neue Kante quer durch eine Fläche, von Ecke zu Ecke: eine Kante mehr, aber auch eine Fläche mehr.</li></ul>

Jedes Mal heben sich die Änderungen auf. Die Beweisidee: Zwei Netze auf derselben Fläche lassen sich durch solche Schritte (vorwärts und rückwärts) ineinander umbauen. Das ist wie Geldwechseln: Die Münzen ändern sich, der Betrag bleibt. Wichtig ist, dass jede Fläche des Netzes ein Stück ohne Loch ist.

**Warum 0 beim Torus?** Im Netz des Versuchs stoßen an jeder Ecke 4 Kanten zusammen. Jede Kante hat 2 Enden, also gibt es doppelt so viele Kanten wie Ecken. Jede Fläche ist ein Viereck, und jede Kante gehört zu 2 Flächen. Deshalb ist 4 · Flächen = 2 · Kanten: Es gibt halb so viele Flächen wie Kanten, also genauso viele wie Ecken. Mit n Ecken gilt: n − 2n + n = 0, egal wie groß n ist.`,
    zh: `**莫比乌斯带为什么只有一个面？** 想象一支垂直立在纸上的小箭头，跟着蚂蚁一起走。出发时它指向外面。在圆环上，走完一圈后它仍指向外面。在莫比乌斯带上，纸在途中扭了半圈，也就是 180°。最后箭头指向相反的方向：蚂蚁没有越过任何一条边，却到了“背面”。正面和背面连在一起，所以是**一个**面。

**为什么只有一条边？** 扭半圈也把上和下对调了。从上边出发，走一圈到达下边，走完第二圈才回到上边。两条“边”其实是同一条封闭的线。

关键在于扭的半圈数是偶数还是奇数。奇数：两端上下对调着接上，于是一个面、一条边。偶数：上仍接上，于是两个面、两条边。

**剪开后莫比乌斯带为什么不分家？** 先想象纸条还没粘起来：这一剪把它分成上半条和下半条。但在粘接处，上半条接到了下半条上，反过来也一样。所以你沿一半走完，接着走另一半，然后才回到起点。这是由两段纸条长度连成的一条带子。圆环的每一半只接到自己：两个圆环。

**为什么 顶点数 − 棱数 + 面数 与网无关？** 一小步一小步地改网：

<ul><li>在一条棱的中间加一个顶点：多一个顶点，同时也多一条棱。</li><li>从顶点到顶点、横穿一个面加一条棱：多一条棱，同时也多一个面。</li></ul>

每一步的变化都互相抵消。证明的思路是：同一曲面上的两张网，可以用这样的步骤（正着做和倒着做）从一张改成另一张。这就像换零钱：硬币变了，总数不变。重要的是网的每个面都是一块没有洞的区域。

**环面为什么是 0？** 在实验的网上，每个顶点处有 4 条棱相交。每条棱有 2 个端点，所以棱数是顶点数的两倍。每个面都是四边形，每条棱属于 2 个面。因此 4 · 面数 = 2 · 棱数：面数是棱数的一半，也就和顶点数相等。设顶点有 n 个：n − 2n + n = 0，与 n 多大无关。`,
    en: `**Why does the Möbius band have only one side?** Picture a small arrow standing straight up from the paper and travelling with the ant. At the start it points outwards. On the ring it points outwards again after one lap. On the Möbius band the paper turns by a half twist on the way, that is by 180°. At the end the arrow points the opposite way: the ant has reached the “back” without crossing an edge. Front and back are connected, so they are **one** side.

**Why only one edge?** The half twist also swaps top and bottom. Start on the top edge and after one lap you are on the bottom one; only after the second lap are you on top again. Both “edges” are one single closed line.

What matters is whether the number of half twists is even or odd. Odd: the ends join swapped, so one side and one edge. Even: top stays top, so two sides and two edges.

**Why does the Möbius band not fall apart when cut?** Picture the strip not yet glued: the cut divides it into an upper and a lower half. But at the join the upper half is glued to the lower one and the other way round. So you go through one half, then through the other, and only then are you back at the start. That is one band made of two strip lengths. On the ring each half is glued only to itself: two rings.

**Why does vertices − edges + faces not depend on the net?** Change a net in small steps:

<ul><li>A new vertex in the middle of an edge: one more vertex, but also one more edge.</li><li>A new edge across a face, from vertex to vertex: one more edge, but also one more face.</li></ul>

Each time the changes cancel. The idea of the proof: two nets on the same surface can be turned into each other by such steps (forwards and backwards). It is like changing money: the coins change, the amount stays. It is important that every face of the net is a piece without a hole.

**Why 0 on the torus?** In the experiment's net 4 edges meet at every vertex. Each edge has 2 ends, so there are twice as many edges as vertices. Every face has four sides, and each edge belongs to 2 faces. So 4 · faces = 2 · edges: there are half as many faces as edges, that is as many as vertices. With n vertices: n − 2n + n = 0, however large n is.`
  },
  formula: {
    intro: {
      de: 'Die Zahl, die du durch Zählen findest, heißt Euler-Charakteristik χ (sprich „chi“).',
      zh: '靠数数得到的那个数叫欧拉示性数 χ（读作“chi”）。',
      en: 'The number you find by counting is called the Euler characteristic χ (say “kai”).'
    },
    eq: { de: 'χ = E − K + F', zh: 'χ = V − E + F', en: 'χ = V − E + F' },
    read: {
      de: 'Chi ist gleich Ecken minus Kanten plus Flächen.',
      zh: 'chi 等于顶点数减棱数加面数。',
      en: 'Chi equals vertices minus edges plus faces.'
    },
    symbols: [
      [{ de: 'E', zh: 'V', en: 'V' }, { de: 'Zahl der Ecken', zh: '顶点数', en: 'number of vertices' }],
      [{ de: 'K', zh: 'E', en: 'E' }, { de: 'Zahl der Kanten', zh: '棱数', en: 'number of edges' }],
      ['F', { de: 'Zahl der Flächenstücke', zh: '面数', en: 'number of faces' }],
      ['χ', { de: 'Euler-Charakteristik (reine Zahl ohne Einheit)', zh: '欧拉示性数（没有单位的纯数）', en: 'Euler characteristic (a pure number without unit)' }]
    ],
    example: {
      de: 'Kugel mit Teilung 8 und 4: χ = 26 − 56 + 32 = 2. Torus mit derselben Teilung: χ = 32 − 64 + 32 = 0.',
      zh: '分段为 8 和 4 的球面：χ = 26 − 56 + 32 = 2。同样分段的环面：χ = 32 − 64 + 32 = 0。',
      en: 'Sphere with divisions 8 and 4: χ = 26 − 56 + 32 = 2. Torus with the same divisions: χ = 32 − 64 + 32 = 0.'
    },
    deeper: {
      de: 'Warum senkt jedes Loch χ um 2? Nimm zwei Tori mit Netz, entferne von jedem ein Viereck und klebe die beiden an den Öffnungen zusammen. Dabei verschwinden 2 Flächen. Von den Rändern der Öffnungen verschmelzen je 4 Ecken und 4 Kanten, was sich aufhebt. Also χ = 0 + 0 − 2 = −2. Für eine geschlossene Fläche aus einem Stück mit zwei Seiten und g Löchern gilt χ = 2 − 2g.',
      zh: '为什么每个洞使 χ 减少 2？取两个画了网的环面，各去掉一个四边形，再沿开口把它们粘起来。这样少了 2 个面。两个开口边缘上的 4 个顶点和 4 条棱分别合并，这部分变化互相抵消。所以 χ = 0 + 0 − 2 = −2。对连成一体、有两个面、g 个洞的封闭曲面：χ = 2 − 2g。',
      en: 'Why does every hole lower χ by 2? Take two tori with nets, remove one four-sided face from each and glue them together at the openings. This loses 2 faces. The 4 vertices and 4 edges on the rims merge in pairs, and these changes cancel. So χ = 0 + 0 − 2 = −2. For a closed two-sided surface in one piece with g holes, χ = 2 − 2g.'
    }
  },
  mistakes: [
    {
      claim: {
        de: '„An jeder Stelle sehe ich zwei Seiten, also hat das Möbiusband zwei Seiten.“',
        zh: '“每个地方我都看到两个面，所以莫比乌斯带有两个面。”',
        en: '"At every spot I see two sides, so the Möbius band has two sides."'
      },
      fix: {
        de: 'An einem kleinen Stück gibt es tatsächlich vorn und hinten. Die Frage ist, ob man **auf der Fläche** von der einen zur anderen Seite laufen kann, ohne über den Rand zu steigen. Beim Möbiusband geht das.',
        zh: '一小块纸确实有正反两面。问题是能不能**沿着曲面**从一面走到另一面，而不翻过边。在莫比乌斯带上可以做到。',
        en: 'A small piece does have a front and a back. The question is whether you can walk **along the surface** from one to the other without climbing over the edge. On the Möbius band you can.'
      }
    },
    {
      claim: {
        de: '„Was man durchschneidet, zerfällt in zwei Teile.“',
        zh: '“剪开的东西一定会变成两块。”',
        en: '"Whatever you cut through falls into two parts."'
      },
      fix: {
        de: 'Das stimmt beim Ring, aber nicht beim Möbiusband: Dort hängen die beiden Hälften an der Klebestelle über Kreuz zusammen. Es entsteht ein einziges, doppelt so langes Band.',
        zh: '圆环是这样，莫比乌斯带却不是：它的两半在粘接处交叉相连。结果是一条两倍长的带子。',
        en: 'That is true for the ring, not for the Möbius band: there the two halves are joined crosswise at the glued spot. You get one band, twice as long.'
      }
    },
    {
      claim: {
        de: '„Ein feineres Netz liefert ein größeres Ergebnis von Ecken − Kanten + Flächen.“',
        zh: '“网越细，顶点数 − 棱数 + 面数就越大。”',
        en: '"A finer net gives a larger result for vertices − edges + faces."'
      },
      fix: {
        de: 'Ecken, Kanten und Flächen werden alle mehr, aber ihre Änderungen heben sich auf. Auf der Kugel bleibt es 2, auf dem Torus 0.',
        zh: '顶点、棱、面都变多了，但它们的变化互相抵消。球面上一直是 2，环面上一直是 0。',
        en: 'Vertices, edges and faces all increase, but the changes cancel. On the sphere it stays 2, on the torus 0.'
      }
    },
    {
      claim: {
        de: '„Ein Band mit zwei ganzen Drehungen ist auch ein Möbiusband, nur stärker verdreht.“',
        zh: '“扭了两整圈的带子也是莫比乌斯带，只是扭得更厉害。”',
        en: '"A band with two full twists is also a Möbius band, just twisted more."'
      },
      fix: {
        de: 'Zwei ganze Drehungen sind 4 halbe, also eine gerade Zahl. Das Band hat zwei Seiten und zwei Ränder und ist damit kein Möbiusband.',
        zh: '两整圈就是 4 个半圈，是偶数。这条带子有两个面、两条边，所以不是莫比乌斯带。',
        en: 'Two full twists are 4 half twists, an even number. The band has two sides and two edges, so it is not a Möbius band.'
      }
    }
  ],
  life: {
    de: `Ein Förderband oder Treibriemen mit halber Drehung nutzt sich auf seiner ganzen Fläche, also „innen“ und „außen“, gleichmäßig ab. Für solche Bänder wurden Patente erteilt. Auch das bekannte Recycling-Zeichen mit den drei Pfeilen ist dem Möbiusband nachempfunden.

Die Topologie erlaubt Biegen und Dehnen, aber kein Zerreißen und kein Zusammenkleben. Darum sind für sie eine Tasse mit einem Henkel und ein Rettungsring die gleiche Form: beide haben genau ein Loch.

Und beim klassischen Fußball kannst du nachzählen: 12 Fünfecke und 20 Sechsecke, 60 Ecken, 90 Kanten, 32 Flächen. Es ergibt sich 60 − 90 + 32 = 2, wie bei jeder kugelartigen Fläche.

In der nächsten Lektion „Die vierte Dimension“ geht es um Formen, die noch eine Richtung mehr brauchen als unser Raum.`,
    zh: `扭了半圈的传送带或传动带，整个表面，也就是“里面”和“外面”，磨损得一样均匀。这样的带子曾获得过专利。常见的三箭头回收标志，也是仿照莫比乌斯带设计的。

拓扑学允许弯曲和拉伸，但不允许撕开和粘合。所以在它看来，一个带单个把手的杯子和一个救生圈是同一种形状：两者都正好有一个洞。

经典足球上你可以自己数一数：12 个五边形和 20 个六边形，60 个顶点，90 条棱，32 个面。算出来是 60 − 90 + 32 = 2，和任何像球的曲面一样。

下一课“第四维”讲的是需要比我们的空间再多一个方向的形状。`,
    en: `A conveyor belt or drive belt with a half twist wears evenly over its whole surface, “inside” and “outside” alike. Patents have been granted for such belts. The familiar recycling sign with three arrows is also modelled on the Möbius band.

Topology allows bending and stretching, but no tearing and no gluing. So for it a mug with one handle and a rubber ring are the same shape: both have exactly one hole.

And on a classic football you can count for yourself: 12 pentagons and 20 hexagons, 60 vertices, 90 edges, 32 faces. That gives 60 − 90 + 32 = 2, as for every sphere-like surface.

The next lesson, "The fourth dimension", is about shapes that need one more direction than our space has.`
  },
  quiz: [
    {
      q: { de: 'Ein Papierstreifen wird vor dem Zusammenkleben der Enden um 3 halbe Drehungen verdreht. Wie viele Seiten hat das Band?', zh: '一张纸条在两端粘合之前扭了 3 个半圈。这条带子有几个面？', en: 'A paper strip is given 3 half twists before its ends are glued. How many sides does the band have?' },
      options: [{ de: 'eine', zh: '一个', en: 'one' }, { de: 'zwei', zh: '两个', en: 'two' }, { de: 'drei', zh: '三个', en: 'three' }],
      answer: 0,
      explain: { de: '3 ist ungerade, also werden die Enden vertauscht zusammengeklebt. Vorder- und Rückseite hängen zusammen.', zh: '3 是奇数，所以两端是上下对调着粘的。正面和背面连在一起。', en: '3 is odd, so the ends are glued swapped. Front and back are connected.' }
    },
    {
      q: { de: 'Ein Netz auf einer kugelartigen Fläche hat 12 Ecken und 30 Kanten; jedes Flächenstück ist ohne Loch. Wie viele Flächen hat es?', zh: '一个像球的曲面上的网有 12 个顶点、30 条棱，每个面都没有洞。它有几个面？', en: 'A net on a sphere-like surface has 12 vertices and 30 edges; every face is without a hole. How many faces does it have?' },
      options: [{ de: '20', zh: '20', en: '20' }, { de: '18', zh: '18', en: '18' }, { de: '16', zh: '16', en: '16' }],
      answer: 0,
      explain: { de: 'Aus 12 − 30 + F = 2 folgt F = 20. (18 käme beim Torus heraus.)', zh: '由 12 − 30 + F = 2 得 F = 20。（18 是环面的结果。）', en: 'From 12 − 30 + F = 2 we get F = 20. (18 would be the result on a torus.)' }
    },
    {
      q: { de: 'Auf einer geschlossenen Fläche mit zwei Seiten ergibt Ecken − Kanten + Flächen den Wert −2. Jedes Flächenstück ist ohne Loch. Welche Form kann das sein?', zh: '在一个有两个面的封闭曲面上，顶点数 − 棱数 + 面数 = −2，每个面都没有洞。它可能是什么形状？', en: 'On a closed two-sided surface, vertices − edges + faces equals −2. Every face is without a hole. Which shape can it be?' },
      options: [{ de: 'eine Fläche mit zwei Löchern', zh: '有两个洞的曲面', en: 'a surface with two holes' }, { de: 'eine Kugel', zh: '球面', en: 'a sphere' }, { de: 'ein Torus', zh: '环面', en: 'a torus' }],
      answer: 0,
      explain: { de: 'Die Kugel hat 2, der Torus 0, und jedes weitere Loch senkt die Zahl um 2.', zh: '球面是 2，环面是 0，每多一个洞再减 2。', en: 'The sphere gives 2, the torus 0, and each further hole lowers the number by 2.' }
    }
  ],
  ledger: [
    { v: 180, calc: () => 360 / 2, note: 'half twist in degrees' },
    { v: 26, calc: () => 2 + 8 * 3, note: 'sphere 8×4 vertices' },
    { v: 56, calc: () => 8 * (2 * 4 - 1), note: 'sphere 8×4 edges' },
    { v: 32, calc: () => 8 * 4, note: 'sphere 8×4 faces; also torus 8×4 vertices and faces, football faces 12+20' },
    { v: 38, calc: () => 2 + 12 * 3, note: 'sphere 12×4 vertices' },
    { v: 84, calc: () => 12 * (2 * 4 - 1), note: 'sphere 12×4 edges' },
    { v: 48, calc: () => 12 * 4, note: 'sphere 12×4 faces; torus 12×4 vertices and faces' },
    { v: 64, calc: () => 2 * 8 * 4, note: 'torus 8×4 edges' },
    { v: 96, calc: () => 2 * 12 * 4, note: 'torus 12×4 edges' },
    { v: 2, calc: () => 26 - 56 + 32, note: 'sphere result' },
    { v: 0, calc: () => 32 - 64 + 32, note: 'torus result' },
    { v: -2, calc: () => 0 + 0 - 2, note: 'two holes' },
    { v: 4, calc: () => 2 * 2, note: 'half twists in two full twists' },
    { v: 60, calc: () => (12 * 5 + 20 * 6) / 3, note: 'football vertices' },
    { v: 90, calc: () => (12 * 5 + 20 * 6) / 2, note: 'football edges' },
    { v: 20, calc: () => 2 - 12 + 30, note: 'quiz 2 faces' },
    { v: 18, calc: () => 0 - 12 + 30, note: 'quiz 2 torus distractor' },
    { v: 30, calc: () => 30, note: 'quiz 2 given: edges' },
    { v: 16, calc: () => 16, note: 'quiz 2 distractor' }
  ]
});
