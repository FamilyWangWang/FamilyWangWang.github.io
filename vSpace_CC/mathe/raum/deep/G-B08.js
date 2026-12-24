/* G-B08 · Wissen: Satz des Thales / 泰勒斯定理 / Thales’ theorem */
Lab.deep({
  id: 'G-B08',
  lead: {
    de: 'Verbindest du einen Punkt P auf einem Kreis mit den beiden Enden A und B eines Durchmessers, so ist der Winkel bei P immer ein **rechter Winkel**. Das ist der **Satz des Thales**. (P darf dabei nicht A oder B selbst sein.)',
    zh: '把圆上一点 P 与一条直径的两个端点 A、B 连起来，P 处的角总是**直角**。这就是**泰勒斯定理**。（P 不能是 A 或 B 本身。）',
    en: 'Join a point P on a circle to the two ends A and B of a diameter, and the angle at P is always a **right angle**. This is **Thales’ theorem**. (P must not be A or B itself.)'
  },
  seen: {
    de: `Auf dem Tisch lag ein Kreis mit dem Durchmesser AB und dem Mittelpunkt M. Neben P stand die Größe des Winkels bei P, auf ganze Grad gerundet.

In der Vorhersage lag P ganz nah bei B (Regler „Lage von P auf dem Bogen“ auf 30°). Auch dort sind es **90°**, obwohl das Dreieck sehr schief aussieht. Danach hast du P auf dem Kreis verschoben: überall 90°.

Zum Schluss hast du P nach innen und nach außen gesetzt. Bei zwei Reglerstellungen zeigt das Labor:

<table><tr><th>Regler</th><th>innerhalb</th><th>auf dem Kreis</th><th>außerhalb</th></tr><tr><td>30°</td><td>126°</td><td>90°</td><td>56°</td></tr><tr><td>90°</td><td>110°</td><td>90°</td><td>71°</td></tr></table>

Im Diagramm ist die Linie für „auf dem Kreis“ waagrecht bei 90°. Die Linie für „innerhalb“ liegt darüber, die für „außerhalb“ darunter.`,
    zh: `桌上有一个圆，直径是 AB，圆心是 M。P 旁边标着 P 处角的大小，四舍五入到整数度。

做预测时，P 离 B 很近（滑块“P 在弧上的位置”在 30°）。那里同样是 **90°**，虽然三角形看起来很歪。之后你在圆上移动 P：处处都是 90°。

最后你把 P 放到圆内和圆外。在两个滑块位置上，实验室显示：

<table><tr><th>滑块</th><th>圆内</th><th>圆上</th><th>圆外</th></tr><tr><td>30°</td><td>126°</td><td>90°</td><td>56°</td></tr><tr><td>90°</td><td>110°</td><td>90°</td><td>71°</td></tr></table>

在图表里，“圆上”那条线是 90° 处的水平线。“圆内”的线在它上方，“圆外”的线在它下方。`,
    en: `On the table lay a circle with diameter AB and centre M. Next to P you saw the size of the angle at P, rounded to whole degrees.

In the prediction P was very close to B (slider "Position of P along the arc" at 30°). There, too, it is **90°**, although the triangle looks very lopsided. Then you moved P along the circle: 90° everywhere.

Finally you put P inside and outside. At two slider settings the lab shows:

<table><tr><th>slider</th><th>inside</th><th>on the circle</th><th>outside</th></tr><tr><td>30°</td><td>126°</td><td>90°</td><td>56°</td></tr><tr><td>90°</td><td>110°</td><td>90°</td><td>71°</td></tr></table>

In the diagram the line for "on the circle" is level at 90°. The line for "inside" lies above it, the one for "outside" below it.`
  },
  why: {
    de: `**Der Trick: die Strecke MP einzeichnen.** MA, MB und MP sind Radien, also gleich lang. So zerfällt das Dreieck ABP in zwei gleichschenklige Dreiecke, AMP und BMP.

In einem gleichschenkligen Dreieck sind die Basiswinkel gleich groß. Im Dreieck AMP heißen sie α (bei A und bei P), im Dreieck BMP heißen sie β (bei B und bei P). Der Winkel bei P im großen Dreieck ist also α + β.

Die [[winkelsumme]] im Dreieck ABP ist 180°: α + β + (α + β) = 180°. Links steht also zweimal α + β, und daraus folgt **α + β = 90°**. Wo P auf dem Kreis liegt, kam gar nicht vor.

**Innen** (P nicht auf der Geraden AB): Verlängere AP über P hinaus bis zum Kreis, zum Punkt Q. Bei Q ist ein rechter Winkel. Der Winkel APB ist ein Außenwinkel des Dreiecks PQB, also 90° plus der Winkel dieses Dreiecks bei B: mehr als 90°.

**Außen** (P nicht auf der Geraden AB): Schneidet die Strecke AP den Kreis noch in einem zweiten Punkt Q (sonst vertausche A und B), dann ist der rechte Winkel bei Q ein Außenwinkel des Dreiecks QPB. Er ist größer als der Winkel bei P. Also ist dieser kleiner als 90°.

Daraus folgt die **Umkehrung**: Ist der Winkel bei P genau 90°, kann P weder innen noch außen liegen. P liegt also auf dem Kreis.`,
    zh: `**关键一步：画出线段 MP。**MA、MB、MP 都是半径，长度相等。于是三角形 ABP 被分成两个等腰三角形：AMP 和 BMP。

等腰三角形的两个底角相等。在三角形 AMP 中记作 α（在 A 处和 P 处），在三角形 BMP 中记作 β（在 B 处和 P 处）。所以大三角形在 P 处的角是 α + β。

三角形 ABP 的[[winkelsumme]]是 180°：α + β + (α + β) = 180°。左边正好是两个 α + β，所以 **α + β = 90°**。整个推理完全没用到 P 在圆上的哪个位置。

**圆内**（P 不在直线 AB 上）：把 AP 过 P 延长到圆上，交于点 Q。Q 处是直角。角 APB 是三角形 PQB 的外角，等于 90° 加上这个三角形在 B 处的角：大于 90°。

**圆外**（P 不在直线 AB 上）：设线段 AP 与圆还交于另一点 Q（否则交换 A 和 B）。这时 Q 处的直角是三角形 QPB 的外角，它比 P 处的角大。所以 P 处的角小于 90°。

由此得到**逆定理**：如果 P 处的角正好是 90°，P 就不可能在圆内，也不可能在圆外，所以 P 在圆上。`,
    en: `**The trick: draw the segment MP.** MA, MB and MP are radii, so they are equally long. This splits triangle ABP into two isosceles triangles, AMP and BMP.

In an isosceles triangle the base angles are equal. In triangle AMP call them α (at A and at P), in triangle BMP call them β (at B and at P). So the angle at P in the big triangle is α + β.

The [[winkelsumme]] in triangle ABP is 180°: α + β + (α + β) = 180°. The left side is twice α + β, so **α + β = 90°**. Where P lies on the circle was never used.

**Inside** (P not on the line AB): extend AP beyond P until it meets the circle at Q. There is a right angle at Q. Angle APB is an exterior angle of triangle PQB, so it is 90° plus the angle of that triangle at B: more than 90°.

**Outside** (P not on the line AB): let the segment AP cross the circle at a second point Q (if not, swap A and B). Then the right angle at Q is an exterior angle of triangle QPB. It is greater than the angle at P. So that angle is less than 90°.

This gives the **converse**: if the angle at P is exactly 90°, P can be neither inside nor outside. So P lies on the circle.`
  },
  formula: {
    intro: { de: 'Für P auf dem Kreis über dem Durchmesser AB gilt:', zh: '当 P 在以 AB 为直径的圆上时：', en: 'For P on the circle with diameter AB:' },
    eq: 'γ = α + β = 90°',
    read: { de: 'Der Winkel γ bei P ist die Summe der Winkel α bei A und β bei B, nämlich 90 Grad.', zh: 'P 处的角 γ 等于 A 处的角 α 与 B 处的角 β 之和，即 90 度。', en: 'The angle γ at P is the sum of the angle α at A and the angle β at B, which is 90 degrees.' },
    symbols: [
      ['γ', { de: 'Winkel bei P (in Grad)', zh: 'P 处的角（度）', en: 'angle at P (in degrees)' }],
      ['α', { de: 'Winkel des Dreiecks bei A (in Grad)', zh: '三角形在 A 处的角（度）', en: 'angle of the triangle at A (in degrees)' }],
      ['β', { de: 'Winkel des Dreiecks bei B (in Grad)', zh: '三角形在 B 处的角（度）', en: 'angle of the triangle at B (in degrees)' }]
    ],
    example: {
      de: 'Regler auf 30°: Der Winkel BMP ist 30°. Im Dreieck BMP ist β = (180° − 30°) : 2 = 75°. Der Winkel AMP ist 150°, also α = (180° − 150°) : 2 = 15°. Zusammen: 15° + 75° = 90°.',
      zh: '滑块在 30°：角 BMP 是 30°。在三角形 BMP 中 β = (180° − 30°) ÷ 2 = 75°。角 AMP 是 150°，所以 α = (180° − 150°) ÷ 2 = 15°。合起来：15° + 75° = 90°。',
      en: 'Slider at 30°: angle BMP is 30°. In triangle BMP, β = (180° − 30°) ÷ 2 = 75°. Angle AMP is 150°, so α = (180° − 150°) ÷ 2 = 15°. Together: 15° + 75° = 90°.'
    }
  },
  mistakes: [
    {
      claim: { de: '„90° gibt es nur, wenn P genau oben in der Mitte des Bogens liegt.“', zh: '“只有 P 在弧的正中间时才是 90°。”', en: '"You only get 90° when P is exactly at the top of the arc."' },
      fix: { de: 'In der Mitte sind nur α und β gleich (je 45°). Wandert P, wird der eine Winkel kleiner und der andere um genau so viel größer. Die Summe bleibt 90°.', zh: '在正中间只是 α 和 β 相等（各 45°）。移动 P 时，一个角变小，另一个角恰好增大同样多。和始终是 90°。', en: 'At the top, only α and β are equal (45° each). As P moves, one angle gets smaller and the other grows by just as much. The sum stays 90°.' }
    },
    {
      claim: { de: '„Es reicht, dass der Kreis durch A und B geht.“', zh: '“只要圆经过 A 和 B 就行了。”', en: '"It is enough that the circle passes through A and B."' },
      fix: { de: 'AB muss ein **Durchmesser** sein, also durch M gehen. Sonst liegt M nicht auf AB, der Beweis klappt nicht, und bei P auf dem Kreis entsteht kein rechter Winkel.', zh: 'AB 必须是**直径**，也就是要经过圆心。否则圆心 M 不在 AB 上，上面的证明不成立，圆周上的 P 处也不会是直角。', en: 'AB must be a **diameter**, so it has to go through the centre. Otherwise M is not on AB, the proof fails, and there is no right angle at P on the circle.' }
    },
    {
      claim: { de: '„Unterhalb von AB gilt der Satz nicht.“', zh: '“在 AB 下方定理不成立。”', en: '"Below AB the theorem does not hold."' },
      fix: { de: 'Er gilt auf dem ganzen Kreis, oben wie unten. Nur bei A und B selbst gibt es kein Dreieck.', zh: '整个圆上都成立，上半圆下半圆一样。只有在 A、B 两点本身构不成三角形。', en: 'It holds on the whole circle, above as well as below. Only at A and B themselves is there no triangle.' }
    }
  ],
  life: {
    de: `**Mittelpunkt eines runden Deckels finden:** Lege die rechtwinklige Ecke eines Geodreiecks auf den Rand. Markiere, wo die beiden Schenkel den Rand schneiden, und verbinde die zwei Punkte: Das ist ein Durchmesser. Wiederhole das an einer anderen Stelle. Die zwei Durchmesser kreuzen sich im Mittelpunkt.

**Prüfen in der Werkstatt:** Ist der Querschnitt einer Rille ein genauer Halbkreis? Setzt man einen rechten Winkel hinein, müssen an jeder Stelle beide Schenkel an den zwei Kanten anliegen und die Ecke die Wand der Rille berühren.

In der nächsten Lektion „Der Umfangswinkelsatz: unter welchem Winkel sieht man das Tor?“ erfährst du, was passiert, wenn AB kein Durchmesser ist.`,
    zh: `**找圆形盖子的圆心：**把三角尺的直角顶点放在盖子边缘上。标出两条直角边与边缘的交点，把两点连起来：这就是一条直径。换个位置再做一次。两条直径的交点就是圆心。

**车间里的检验：**一个凹槽的横截面是不是标准的半圆？把一个直角放进去，在任何位置两条直角边都应靠着两个槽口，顶点同时碰到槽壁。

下一课“圆周角定理：从什么角度看球门？”中，你将了解当 AB 不是直径时会怎样。`,
    en: `**Finding the centre of a round lid:** put the right-angled corner of a set square on the rim. Mark where its two legs cross the rim and join the two points: that is a diameter. Do it again at another place. The two diameters cross at the centre.

**Checking in a workshop:** is the cross-section of a groove an exact semicircle? Put a right angle into it: in every position both legs must rest on the two edges while the corner touches the wall of the groove.

In the next lesson "The inscribed angle theorem: at what angle do you see the goal?" you will learn what happens when AB is not a diameter.`
  },
  quiz: [
    {
      q: { de: 'AB ist ein Durchmesser, P liegt auf dem Kreis (nicht in A oder B). Der Winkel bei A ist 35°. Wie groß ist der Winkel bei B?', zh: 'AB 是直径，P 在圆上（不是 A 或 B）。A 处的角是 35°。B 处的角是多少？', en: 'AB is a diameter, P lies on the circle (not at A or B). The angle at A is 35°. How big is the angle at B?' },
      options: [
        { de: '55°', zh: '55°', en: '55°' },
        { de: '35°', zh: '35°', en: '35°' },
        { de: '90°', zh: '90°', en: '90°' },
        { de: '145°', zh: '145°', en: '145°' }
      ],
      answer: 0,
      explain: { de: 'Bei P sind 90°. Für A und B zusammen bleiben 90°, also 90° − 35° = 55°.', zh: 'P 处是 90°。A、B 两角合起来还剩 90°，所以 90° − 35° = 55°。', en: 'There are 90° at P. That leaves 90° for A and B together, so 90° − 35° = 55°.' }
    },
    {
      q: { de: 'AB ist ein Durchmesser. Für einen Punkt P misst du den Winkel APB = 115°. Wo liegt P?', zh: 'AB 是直径。对某个点 P，你量得角 APB = 115°。P 在哪里？', en: 'AB is a diameter. For a point P you measure angle APB = 115°. Where is P?' },
      options: [
        { de: 'innerhalb des Kreises', zh: '圆内', en: 'inside the circle' },
        { de: 'auf dem Kreis', zh: '圆上', en: 'on the circle' },
        { de: 'außerhalb des Kreises', zh: '圆外', en: 'outside the circle' }
      ],
      answer: 0,
      explain: { de: '115° ist größer als 90°. Ein stumpfer Winkel entsteht nur innerhalb des Kreises.', zh: '115° 大于 90°。只有在圆内才会出现钝角。', en: '115° is greater than 90°. An obtuse angle occurs only inside the circle.' }
    },
    {
      q: { de: 'Die Ecke eines rechten Winkels liegt auf einem Kreisrand. Seine Schenkel schneiden den Rand noch in D und E. Was ist die Strecke DE?', zh: '一个直角的顶点在圆周上，两条边与圆周另交于 D 和 E。线段 DE 是什么？', en: 'The corner of a right angle lies on the rim of a circle. Its legs cross the rim again at D and E. What is the segment DE?' },
      options: [
        { de: 'ein Durchmesser', zh: '一条直径', en: 'a diameter' },
        { de: 'ein Radius', zh: '一条半径', en: 'a radius' },
        { de: 'eine kurze Sehne, die nicht durch M geht', zh: '一条不经过圆心的短弦', en: 'a short chord that misses the centre' }
      ],
      answer: 0,
      explain: { de: 'Nach der Umkehrung liegt die Ecke auf dem Kreis mit dem Durchmesser DE. Durch D, E und die Ecke geht nur ein Kreis, nämlich der gegebene. Also ist DE sein Durchmesser.', zh: '由逆定理，直角顶点在以 DE 为直径的圆上。过 D、E 和顶点的圆只有一个，就是原来的圆，所以 DE 是它的直径。', en: 'By the converse, the corner lies on the circle with diameter DE. Only one circle goes through D, E and the corner, namely the given one. So DE is its diameter.' }
    }
  ],
  ledger: [
    { v: 126, calc: () => Math.round(Math.acos(((-1 - 0.7 * Math.cos(Math.PI / 6)) * (1 - 0.7 * Math.cos(Math.PI / 6)) + 0.1225) / Math.hypot(-1 - 0.7 * Math.cos(Math.PI / 6), 0.35) / Math.hypot(1 - 0.7 * Math.cos(Math.PI / 6), 0.35)) * 180 / Math.PI), note: 'inside, phi 30' },
    { v: 56, calc: () => Math.round(Math.acos(((-1 - 1.4 * Math.cos(Math.PI / 6)) * (1 - 1.4 * Math.cos(Math.PI / 6)) + 0.49) / Math.hypot(-1 - 1.4 * Math.cos(Math.PI / 6), 0.7) / Math.hypot(1 - 1.4 * Math.cos(Math.PI / 6), 0.7)) * 180 / Math.PI), note: 'outside, phi 30' },
    { v: 110, calc: () => Math.round(2 * Math.atan(1 / 0.7) * 180 / Math.PI), note: 'inside, phi 90' },
    { v: 71, calc: () => Math.round(2 * Math.atan(1 / 1.4) * 180 / Math.PI), note: 'outside, phi 90' },
    { v: 90, calc: () => 180 / 2, note: 'right angle' },
    { v: 75, calc: () => (180 - 30) / 2, note: 'beta at phi 30' },
    { v: 150, calc: () => 180 - 30, note: 'angle AMP' },
    { v: 15, calc: () => (180 - 150) / 2, note: 'alpha at phi 30' },
    { v: 45, calc: () => 90 / 2, note: 'alpha = beta at top' },
    { v: 55, calc: () => 90 - 35, note: 'quiz 1' }
  ]
});
