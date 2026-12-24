/* G-B15 · Wissen: Der Umfangswinkelsatz / 圆周角定理 / The inscribed angle theorem */
Lab.deep({
  id: 'G-B15',
  lead: {
    de: 'Ein Tor AB ist eine Sehne in einem Kreis mit Mittelpunkt M. Überall auf demselben Kreisbogen siehst du das Tor unter **demselben Winkel**. Auf dem großen Bogen ist er **halb so groß** wie der Mittelpunktswinkel AMB.',
    zh: '球门 AB 是以 M 为圆心的圆中的一条弦。在同一段圆弧上的任何位置，你看球门的角**都一样大**。在优弧上，它是圆心角 AMB 的**一半**。',
    en: 'A goal AB is a chord in a circle with centre M. Everywhere on the same arc you see the goal at **the same angle**. On the major arc it is **half** the central angle AMB.'
  },
  seen: {
    de: `Am Anfang stand der Spieler P in der Mitte des großen Bogens. Der Mittelpunktswinkel war 80°, und P sah das Tor unter 40°. Dann wechselte P von der Position 50 % zur Position 20 %, näher an den Pfosten B. Der Abstand zu B wurde etwa halb so groß, aber der Winkel war wieder **40°**. Das hätte man vielleicht nicht erwartet.

Danach hast du den Mittelpunktswinkel verstellt:

<table><tr><th>Mittelpunktswinkel</th><th>Bogen</th><th>Winkel bei P</th></tr><tr><td>80°</td><td>groß</td><td>40°</td></tr><tr><td>100°</td><td>groß</td><td>50°</td></tr><tr><td>100°</td><td>klein</td><td>130°</td></tr></table>

Auf dem kleinen Bogen, hinter dem Tor, war der Winkel an beiden geprüften Stellen 130°.`,
    zh: `一开始，球员 P 站在优弧的中间。圆心角是 80°，P 看球门的角是 40°。然后 P 从 50 % 的位置移到 20 % 的位置，靠近门柱 B。到 B 的距离大约缩短了一半，角却仍然是 **40°**。这可能出乎你的意料。

接着你改变了圆心角：

<table><tr><th>圆心角</th><th>弧</th><th>P 处的角</th></tr><tr><td>80°</td><td>优弧</td><td>40°</td></tr><tr><td>100°</td><td>优弧</td><td>50°</td></tr><tr><td>100°</td><td>劣弧</td><td>130°</td></tr></table>

在球门后面的劣弧上，你检查过的两个位置，角都是 130°。`,
    en: `At the start player P stood in the middle of the major arc. The central angle was 80°, and P saw the goal at 40°. Then P moved from position 50 % to position 20 %, closer to post B. The distance to B was about halved, but the angle was again **40°**. You might not have expected that.

After that you changed the central angle:

<table><tr><th>central angle</th><th>arc</th><th>angle at P</th></tr><tr><td>80°</td><td>major</td><td>40°</td></tr><tr><td>100°</td><td>major</td><td>50°</td></tr><tr><td>100°</td><td>minor</td><td>130°</td></tr></table>

On the minor arc, behind the goal, the angle was 130° at both places you checked.`
  },
  why: {
    de: `Eine Messung zeigt nur einzelne Stellen. Dass es **immer** so ist, zeigt erst eine Begründung. Der Trick: Zeichne die Strecke MP. Die Strecken MA, MB und MP sind alle Radien, also gleich lang. Darum sind die Dreiecke AMP und BMP **gleichschenklig**: In jedem sind die beiden Winkel an der Grundseite gleich groß. Nenne sie α (bei A und P) und β (bei B und P).

Liegt M innerhalb des Dreiecks ABP, dann ist der Winkel bei P gerade α + β.

Nach der [[winkelsumme|Winkelsumme]] im Dreieck ist der Winkel bei M im Dreieck AMP 180° − 2α, im Dreieck BMP 180° − 2β. Rund um M sind es zusammen 360°. Für den Winkel AMB bleibt:

360° − (180° − 2α) − (180° − 2β) = 2α + 2β

Das ist **doppelt so groß** wie α + β. Wo genau P steht, kommt im Ergebnis gar nicht vor!

Im Versuch mit 80° ist in der Bogenmitte α = β = 20°. An der Position 20 % liegt M außerhalb des Dreiecks. Dort ist β = 62° (bei B und P) und α = 22°, und man muss **subtrahieren**: 62° − 22° = 40°. Auch der Winkel AMB ist dann eine Differenz, nämlich (180° − 2α) − (180° − 2β) = 2β − 2α. Wieder ist er doppelt so groß.

Auf dem kleinen Bogen ist der Winkel bei P wieder α + β. Jetzt liegt aber MP zwischen MA und MB, also ergeben die beiden Winkel bei M zusammen den Winkel AMB: (180° − 2α) + (180° − 2β) = AMB. Daraus folgt 2 · (α + β) = 360° − AMB. Bei 100° sind das 260°, die Hälfte ist 130°.`,
    zh: `测量只能说明个别位置。要说明**总是**如此，需要推理。关键一步：画出线段 MP。MA、MB、MP 都是半径，长度相等。所以三角形 AMP 和 BMP 都是**等腰三角形**：每个三角形的两个底角相等。把它们记作 α（在 A 和 P 处）和 β（在 B 和 P 处）。

如果 M 在三角形 ABP 内部，那么 P 处的角正好是 α + β。

根据三角形的[[winkelsumme|内角和]]，三角形 AMP 中 M 处的角是 180° − 2α，三角形 BMP 中是 180° − 2β。绕 M 一周共 360°。所以角 AMB 是：

360° − (180° − 2α) − (180° − 2β) = 2α + 2β

它是 α + β 的**两倍**。结果里根本没有出现 P 的具体位置！

在圆心角 80° 的实验中，弧的中间处 α = β = 20°。在 20 % 的位置，M 在三角形外面。那里 β = 62°（在 B 和 P 处）、α = 22°，需要**相减**：62° − 22° = 40°。这时角 AMB 也是一个差：(180° − 2α) − (180° − 2β) = 2β − 2α。它仍然是两倍。

在劣弧上，P 处的角仍然是 α + β。但这时 MP 在 MA 和 MB 之间，所以 M 处的两个角合起来就是角 AMB：(180° − 2α) + (180° − 2β) = AMB。由此得 2 · (α + β) = 360° − AMB。圆心角 100° 时它是 260°，一半是 130°。`,
    en: `Measuring only shows single places. That it is **always** so needs a reason. The trick: draw the segment MP. MA, MB and MP are all radii, so they are equally long. So the triangles AMP and BMP are **isosceles**: in each, the two base angles are equal. Call them α (at A and P) and β (at B and P).

If M lies inside triangle ABP, the angle at P is exactly α + β.

By the [[winkelsumme|angle sum]] of a triangle, the angle at M is 180° − 2α in triangle AMP and 180° − 2β in triangle BMP. All the way round M makes 360°. So angle AMB is:

360° − (180° − 2α) − (180° − 2β) = 2α + 2β

That is **twice** α + β. Where exactly P stands does not appear in the result at all!

In the experiment with 80°, in the middle of the arc α = β = 20°. At position 20 % M lies outside the triangle. There β = 62° (at B and P) and α = 22°, and you have to **subtract**: 62° − 22° = 40°. Angle AMB is then a difference too, namely (180° − 2α) − (180° − 2β) = 2β − 2α. Again it is twice as large.

On the minor arc, the angle at P is again α + β. But now MP lies between MA and MB, so the two angles at M together make angle AMB: (180° − 2α) + (180° − 2β) = AMB. It follows that 2 · (α + β) = 360° − AMB. For 100° that is 260°, and half of it is 130°.`
  },
  formula: {
    intro: { de: 'Für eine Sehne AB mit Mittelpunktswinkel μ, kleiner als 180°:', zh: '对于圆心角为 μ（小于 180°）的弦 AB：', en: 'For a chord AB with central angle μ, smaller than 180°:' },
    eq: 'γ = μ : 2    δ = 180° − γ',
    read: { de: 'Gamma ist die Hälfte von My. Delta ist 180 Grad minus Gamma.', zh: '伽马等于缪的一半。德尔塔等于 180 度减伽马。', en: 'Gamma is half of mu. Delta is 180 degrees minus gamma.' },
    symbols: [
      ['μ', { de: 'Mittelpunktswinkel AMB, in Grad', zh: '圆心角 AMB，单位为度', en: 'central angle AMB, in degrees' }],
      ['γ', { de: 'Umfangswinkel auf dem großen Bogen, in Grad', zh: '优弧上的圆周角，单位为度', en: 'inscribed angle on the major arc, in degrees' }],
      ['δ', { de: 'Umfangswinkel auf dem kleinen Bogen, in Grad', zh: '劣弧上的圆周角，单位为度', en: 'inscribed angle on the minor arc, in degrees' }]
    ],
    example: { de: 'Mit μ = 100° ist γ = 100° : 2 = 50° und δ = 180° − 50° = 130°. Ein Viereck mit allen Ecken auf dem Kreis heißt Sehnenviereck: Gegenüberliegende Winkel ergeben zusammen 180°.', zh: '当 μ = 100° 时，γ = 100° ÷ 2 = 50°，δ = 180° − 50° = 130°。四个顶点都在圆上的四边形叫圆内接四边形：它的对角之和为 180°。', en: 'With μ = 100°, γ = 100° ÷ 2 = 50° and δ = 180° − 50° = 130°. A quadrilateral with all corners on a circle is called a cyclic quadrilateral: opposite angles add up to 180°.' }
  },
  mistakes: [
    {
      claim: { de: '„Wer näher am Tor steht, sieht es immer unter einem größeren Winkel.“', zh: '“离球门越近，看它的角就一定越大。”', en: '"Whoever is closer to the goal always sees it at a larger angle."' },
      fix: { de: 'Auf demselben Bogen ist der Winkel gleich, obwohl die Abstände verschieden sind. Erst wer den Kreis verlässt, sieht einen anderen Winkel: auf derselben Seite von AB innerhalb des Kreises einen größeren, außerhalb einen kleineren.', zh: '在同一段弧上，距离虽然不同，角却相同。只有离开这个圆，角才会改变：在 AB 的同一侧，圆内的角更大，圆外的角更小。', en: 'On the same arc the angle is the same although the distances differ. Only if you leave the circle does the angle change: on the same side of AB it is larger inside the circle and smaller outside.' }
    },
    {
      claim: { de: '„Jeder Umfangswinkel ist halb so groß wie der Winkel AMB.“', zh: '“任何圆周角都是角 AMB 的一半。”', en: '"Every inscribed angle is half of angle AMB."' },
      fix: { de: 'Das gilt für den großen Bogen. Auf dem kleinen Bogen waren es bei 100° nicht 50°, sondern 130°, die Hälfte von 260°.', zh: '这只对优弧成立。在劣弧上，圆心角 100° 时得到的不是 50°，而是 130°，即 260° 的一半。', en: 'This holds for the major arc. On the minor arc, with 100°, it was not 50° but 130°, half of 260°.' }
    },
    {
      claim: { de: '„Alle Umfangswinkel in einem Kreis sind gleich groß.“', zh: '“一个圆里所有的圆周角都相等。”', en: '"All inscribed angles in a circle are equal."' },
      fix: { de: 'Nur wenn sie über derselben Sehne und auf demselben Bogen liegen. Eine Sehne mit anderem Mittelpunktswinkel ergibt einen anderen Winkel.', zh: '只有当它们对着同一条弦、顶点在同一段弧上时才相等。圆心角不同的弦，对应的圆周角也不同。', en: 'Only if they stand on the same chord and on the same arc. A chord with a different central angle gives a different angle.' }
    }
  ],
  life: {
    de: `Beim Fußball liegen alle Punkte, von denen aus das Tor unter dem gleichen Winkel erscheint, auf Kreisbögen durch die beiden Pfosten. Beim Gruppenfoto ist es ähnlich: Auf einem Bogen durch die beiden äußersten Personen füllt die Gruppe immer denselben Blickwinkel.

Auch in der Seefahrt hilft der Satz: Misst man von einem Schiff aus den Winkel zwischen zwei Leuchttürmen, weiß man, auf welchem Kreisbogen durch die Türme das Schiff ist.

Thales ist der Sonderfall: Ist AB ein Durchmesser, dann ist μ = 180° und jeder Umfangswinkel 90°.

Als Nächstes folgt „Prismen: Netz, Oberfläche, Volumen“.`,
    zh: `在足球场上，看球门视角相同的点，位于经过两根门柱的圆弧上。拍集体照也类似：在经过最外侧两个人的一段弧上，这群人所占的视角始终相同。

航海中这个定理也有用：从船上测出两座灯塔之间的夹角，就知道船在经过两座灯塔的哪一段圆弧上。

泰勒斯定理是特例：如果 AB 是直径，那么 μ = 180°，每个圆周角都是 90°。

下一课是“棱柱：展开图、表面积、体积”。`,
    en: `In football, all points from which the goal appears at the same angle lie on circular arcs through the two posts. A group photo is similar: on an arc through the two outermost people, the group always fills the same viewing angle.

The theorem also helps at sea: measure from a ship the angle between two lighthouses, and you know on which circular arc through the towers the ship is.

Thales is the special case: if AB is a diameter, μ = 180° and every inscribed angle is 90°.

Next comes "Prisms: net, surface, volume".`
  },
  quiz: [
    {
      q: { de: 'Der Mittelpunktswinkel ist 140°. Unter welchem Winkel sieht ein Punkt auf dem großen Bogen die Sehne?', zh: '圆心角是 140°。优弧上的点看这条弦的角是多少？', en: 'The central angle is 140°. At what angle does a point on the major arc see the chord?' },
      options: [{ de: '70°', zh: '70°', en: '70°' }, { de: '140°', zh: '140°', en: '140°' }, { de: '110°', zh: '110°', en: '110°' }],
      answer: 0,
      explain: { de: 'Die Hälfte: 140° : 2 = 70°.', zh: '取一半：140° ÷ 2 = 70°。', en: 'Take half: 140° ÷ 2 = 70°.' }
    },
    {
      q: { de: 'Ein Punkt auf dem großen Bogen sieht die Sehne unter 35°. Wie groß ist der Mittelpunktswinkel?', zh: '优弧上的一个点看弦的角是 35°。圆心角是多少？', en: 'A point on the major arc sees the chord at 35°. How large is the central angle?' },
      options: [{ de: '70°', zh: '70°', en: '70°' }, { de: '35°', zh: '35°', en: '35°' }, { de: '145°', zh: '145°', en: '145°' }],
      answer: 0,
      explain: { de: 'Der Mittelpunktswinkel ist doppelt so groß: 2 · 35° = 70°.', zh: '圆心角是圆周角的两倍：2 · 35° = 70°。', en: 'The central angle is twice as large: 2 · 35° = 70°.' }
    },
    {
      q: { de: 'Auf dem großen Bogen misst der Umfangswinkel 40°. Wie groß ist er auf dem kleinen Bogen über derselben Sehne?', zh: '优弧上的圆周角是 40°。同一条弦在劣弧上的圆周角是多少？', en: 'On the major arc the inscribed angle is 40°. How large is it on the minor arc over the same chord?' },
      options: [{ de: '140°', zh: '140°', en: '140°' }, { de: '40°', zh: '40°', en: '40°' }, { de: '80°', zh: '80°', en: '80°' }],
      answer: 0,
      explain: { de: 'Beide ergänzen sich zu 180°: 180° − 40° = 140°.', zh: '两者之和为 180°：180° − 40° = 140°。', en: 'The two add up to 180°: 180° − 40° = 140°.' }
    }
  ],
  ledger: [
    { v: 40, calc: () => 80 / 2, note: 'angle at P, central angle 80°' },
    { v: 50, calc: () => 100 / 2, note: 'angle at P, central angle 100°' },
    { v: 130, calc: () => 180 - 100 / 2, note: 'minor arc, central angle 100°' },
    { v: 260, calc: () => 360 - 100, note: 'reflex central angle' },
    { v: 20, calc: () => (180 - (360 - 80) / 2) / 2, note: 'base angle, middle of the arc, 80°' },
    { v: 62, calc: () => (180 - (360 - 80) * 0.2) / 2, note: 'base angle at p = 20 %: central angle PMB = 20 % of the major arc = 56°' },
    { v: 22, calc: () => (180 - (80 + (360 - 80) * 0.2)) / 2, note: 'base angle at p = 20 %: central angle PMA = 80° + 56° = 136°' },
    { v: 70, calc: () => 140 / 2, note: 'quiz 1; also quiz 2: 2 · 35' },
    { v: 140, calc: () => 180 - 40, note: 'quiz 3' },
    { v: 90, calc: () => 180 / 2, note: 'Thales: central angle 180°' },
    { v: 80, calc: () => 2 * 40, note: 'central angle in the first experiment' },
    { v: 40, calc: () => 62 - 22, note: 'difference of base angles, p = 20 %' },
    { v: 100, calc: () => 2 * 50, note: 'central angle of the second experiment' }
  ]
});
