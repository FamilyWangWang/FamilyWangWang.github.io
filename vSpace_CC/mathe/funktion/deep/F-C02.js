/* F-C02 · Wissen: Wasserstrahl und Parabel / 水柱与抛物线 / Water jet and parabola */
Lab.deep({
  id: 'F-C02',
  lead: {
    de: 'Ohne Luftwiderstand hat ein schräg nach oben gespritzter Wasserstrahl die Form einer [[parabel|Parabel]]. Sie ist der Graph einer **quadratischen Funktion**: Aus ihr liest du ab, wie hoch der Strahl steigt und wie weit er reicht.',
    zh: '不计空气阻力时，斜向上喷出的水柱呈[[parabel]]形。它是一个**二次函数**的图像：从它可以读出水柱能升多高、喷多远。',
    en: 'Without air resistance, a water jet sprayed upwards at an angle has the shape of a [[parabel|parabola]]. It is the graph of a **quadratic function**: from it you can read how high the jet rises and how far it reaches.'
  },
  seen: {
    de: `Eine Düse am Boden spritzt Wasser unter dem Winkel α mit der Geschwindigkeit v. Am Boden liegt ein Maßband. Im Graphen zeigt der rote Punkt den **Scheitel S**, die grün gestrichelte Linie führt durch ihn senkrecht nach unten. Unter dem Graphen stehen die Weite w, der Scheitel und die Gleichung.

Zuerst hast du bei v = 7 m/s die Winkel 30°, 45° und 60° verglichen. Mit 📌 bleiben alte Strahlen gestrichelt sichtbar.

<table><tr><th>α</th><th>Weite w</th><th>Scheitel S in m</th><th>k in 1/m</th></tr><tr><td>30°</td><td>4,3 m</td><td>(2,2 | 0,6)</td><td>0,13</td></tr><tr><td>45°</td><td>5,0 m</td><td>(2,5 | 1,2)</td><td>0,20</td></tr><tr><td>60°</td><td>4,3 m</td><td>(2,2 | 1,9)</td><td>0,40</td></tr></table>

Bei 45° reicht der Strahl am weitesten. 30° und 60° landen an derselben Stelle, der Strahl mit 60° steigt aber viel höher. Je größer k ist, desto stärker ist die Parabel gekrümmt.

Danach hast du den Winkel bei 45° gelassen und die Geschwindigkeit geändert: Bei v = 5 m/s war w = 2,5 m, bei v = 10 m/s war w = 10,2 m. Auch der Scheitel stieg, von 0,6 m auf 2,5 m. Die angezeigten Werte sind gerundet. Ungerundet ist jede Länge bei doppelter Geschwindigkeit genau viermal so groß.`,
    zh: `地面上的喷嘴以角度 α、速度 v 喷水，地上铺着一条卷尺。图像里红点表示**顶点 S**，绿色虚线从顶点竖直向下。图像下面写着射程 w、顶点和方程。

你先在 v = 7 m/s 时比较了 30°、45° 和 60°。按 📌 可以让旧水柱以虚线保留下来。

<table><tr><th>α</th><th>射程 w</th><th>顶点 S（单位 m）</th><th>k（1/m）</th></tr><tr><td>30°</td><td>4.3 m</td><td>(2.2 | 0.6)</td><td>0.13</td></tr><tr><td>45°</td><td>5.0 m</td><td>(2.5 | 1.2)</td><td>0.20</td></tr><tr><td>60°</td><td>4.3 m</td><td>(2.2 | 1.9)</td><td>0.40</td></tr></table>

45° 时水柱喷得最远。30° 和 60° 落在同一个位置，但 60° 的水柱升得高得多。k 越大，抛物线弯得越厉害。

接着你保持 45° 不变，改变速度：v = 5 m/s 时 w = 2.5 m，v = 10 m/s 时 w = 10.2 m。顶点也升高了，从 0.6 m 到 2.5 m。显示的数值是四舍五入过的。不舍入的话，速度加倍后每个长度都正好是原来的四倍。`,
    en: `A nozzle on the ground sprays water at the angle α with the speed v. A measuring tape lies on the ground. In the graph the red dot marks the **vertex S**, and the green dashed line runs vertically down from it. Below the graph you find the distance w, the vertex and the equation.

First you compared the angles 30°, 45° and 60° at v = 7 m/s. With 📌, old jets stay visible as dashed curves.

<table><tr><th>α</th><th>distance w</th><th>vertex S in m</th><th>k in 1/m</th></tr><tr><td>30°</td><td>4.3 m</td><td>(2.2 | 0.6)</td><td>0.13</td></tr><tr><td>45°</td><td>5.0 m</td><td>(2.5 | 1.2)</td><td>0.20</td></tr><tr><td>60°</td><td>4.3 m</td><td>(2.2 | 1.9)</td><td>0.40</td></tr></table>

At 45° the jet reaches farthest. 30° and 60° land at the same spot, but the 60° jet rises much higher. The larger k is, the more strongly the parabola is curved.

Then you kept the angle at 45° and changed the speed: at v = 5 m/s w was 2.5 m, at v = 10 m/s it was 10.2 m. The vertex rose too, from 0.6 m to 2.5 m. The values shown are rounded. Without rounding, every length is exactly four times as large at double the speed.`
  },
  why: {
    de: `**Warum eine Parabel?** Alle Tropfen nehmen nacheinander denselben Weg, der Strahl hat also die Form der Bahn eines Tropfens. Zerlege seine Bewegung in zwei Teile. Waagerecht zieht nichts an ihm: Er kommt in gleichen Zeiten gleich weit voran. Senkrecht bremst ihn die Schwerkraft beim Steigen und beschleunigt ihn beim Fallen.

Ohne Schwerkraft flöge der Tropfen auf einer Geraden y = m · x mit m = tan α. Durch die Schwerkraft fällt er unter diese Gerade, und zwar nach der Zeit t um ½ · g · t² (g = 9,81 m/s²). Weil er waagerecht gleichmäßig vorankommt, ist t proportional zu x. Der Abzug ist also proportional zu x²:

**y = m · x − k · x²**

Das ist eine quadratische Funktion, ihr Graph ist eine nach unten geöffnete Parabel.

**Warum symmetrisch?** Jede solche Funktion lässt sich durch quadratisches Ergänzen in die Form y = −k · (x − x<sub>S</sub>)² + y<sub>S</sub> bringen. Gehst du von x<sub>S</sub> um eine Strecke d nach links oder nach rechts, so ist die Klammer −d oder +d. Das Quadrat ist beide Male d², also ist die Höhe beide Male y<sub>S</sub> − k · d². Je größer d ist, desto tiefer liegt der Punkt. Start und Landung haben beide y = 0, also dasselbe d: Sie liegen waagerecht gleich weit vom Scheitel entfernt.

**Wo landet der Strahl?** Am Boden ist y = 0, also x · (m − k · x) = 0. Ein Produkt ist null, wenn einer der Faktoren null ist. Das ergibt x = 0 (der Start) oder x = m / k (die Landung). Zu dieser Funktion gehört k = g / (2 · v² · cos² α). Mit m = tan α = sin α / cos α wird die Weite w = 2 · v² · sin α · cos α / g.

**Warum ist 45° am besten?** Kürze s = sin α und c = cos α ab. Dann ist w = v² / g · 2 · s · c. Bei fester Geschwindigkeit zählt also nur 2 · s · c. Es gilt s² + c² = 1. Damit ist

2 · s · c = 1 − (s − c)²

Ein Quadrat ist nie negativ, also ist 2sc höchstens 1. Genau 1 wird es nur, wenn s = c ist, und das ist bei 45° der Fall.

**Warum landen 30° und 60° gleich?** Beim Winkel 90° − α tauschen Sinus und Kosinus ihre Werte. Das Produkt sin α · cos α bleibt dabei gleich.`,
    zh: `**为什么是抛物线？** 所有水滴一个接一个走同一条路线，所以水柱的形状就是一滴水的运动轨迹。把这滴水的运动分成两部分。水平方向没有力拉它：相同时间里前进的距离相同。竖直方向上，重力在它上升时让它变慢，下落时让它变快。

假如没有重力，水滴会沿直线 y = m · x 飞行，其中 m = tan α。有了重力，它会落到这条直线下方，经过时间 t 后低了 ½ · g · t²（g = 9.81 m/s²）。因为水平方向匀速前进，t 与 x 成正比。所以要减去的部分与 x² 成正比：

**y = m · x − k · x²**

这是一个二次函数，它的图像是开口向下的抛物线。

**为什么对称？** 每个这样的函数都可以通过配方写成 y = −k · (x − x<sub>S</sub>)² + y<sub>S</sub>。从 x<sub>S</sub> 向左或向右走距离 d，括号里就是 −d 或 +d。两次的平方都是 d²，所以两次的高度都是 y<sub>S</sub> − k · d²。d 越大，点就越低。起点和落点都是 y = 0，所以对应同一个 d：它们到顶点的水平距离相等。

**水柱落在哪里？** 在地面上 y = 0，所以 x · (m − k · x) = 0。乘积为零时，必有一个因数为零。于是 x = 0（起点）或 x = m / k（落点）。这个函数中 k = g / (2 · v² · cos² α)。再代入 m = tan α = sin α / cos α，得到射程 w = 2 · v² · sin α · cos α / g。

**为什么 45° 最好？** 记 s = sin α，c = cos α。于是 w = v² / g · 2 · s · c。速度固定时，射程只取决于 2 · s · c。因为 s² + c² = 1，所以

2 · s · c = 1 − (s − c)²

平方永远不是负数，所以 2sc 最大是 1。只有 s = c 时才正好等于 1，而这发生在 45°。

**为什么 30° 和 60° 落点相同？** 换成角度 90° − α 时，正弦和余弦的值互相交换。乘积 sin α · cos α 保持不变。`,
    en: `**Why a parabola?** All drops take the same path one after another, so the jet has the shape of the path of one drop. Split its motion into two parts. Horizontally nothing pulls on it: in equal times it advances equally far. Vertically, gravity slows it down on the way up and speeds it up on the way down.

Without gravity the drop would fly along a straight line y = m · x with m = tan α. Gravity makes it drop below this line, after the time t by ½ · g · t² (g = 9.81 m/s²). Since it advances steadily in the horizontal direction, t is proportional to x. So the amount taken away is proportional to x²:

**y = m · x − k · x²**

This is a quadratic function, and its graph is a parabola that opens downwards.

**Why symmetric?** By completing the square, every such function can be written as y = −k · (x − x<sub>S</sub>)² + y<sub>S</sub>. If you go a distance d left or right from x<sub>S</sub>, the bracket is −d or +d. Its square is d² both times, so the height is y<sub>S</sub> − k · d² both times. The larger d is, the lower the point. Start and landing both have y = 0, so they belong to the same d: they are equally far from the vertex horizontally.

**Where does the jet land?** On the ground y = 0, so x · (m − k · x) = 0. A product is zero if one of its factors is zero. That gives x = 0 (the start) or x = m / k (the landing). For this function k = g / (2 · v² · cos² α). With m = tan α = sin α / cos α the distance is w = 2 · v² · sin α · cos α / g.

**Why is 45° best?** Write s = sin α and c = cos α. Then w = v² / g · 2 · s · c. At a fixed speed only 2 · s · c matters. We know s² + c² = 1. Therefore

2 · s · c = 1 − (s − c)²

A square is never negative, so 2sc is at most 1. It equals 1 only if s = c, and that happens at 45°.

**Why do 30° and 60° land at the same spot?** At the angle 90° − α, sine and cosine swap their values. The product sin α · cos α stays the same.`
  },
  formula: {
    intro: {
      de: 'Die **Scheitelform** zeigt den höchsten Punkt direkt an. Die Weite bekommst du daraus ohne Messen: Start bei x = 0, Landung doppelt so weit wie der Scheitel.',
      zh: '**顶点式**直接给出最高点。射程也能由它算出来，不用测量：起点在 x = 0，落点的距离是顶点的两倍。',
      en: 'The **vertex form** shows the highest point directly. It also gives the distance without measuring: the start is at x = 0, and the landing is twice as far as the vertex.'
    },
    eq: 'y = −k · (x − x_S)² + y_S    w = 2 · x_S',
    read: {
      de: 'y gleich minus k mal, Klammer auf, x minus x S, Klammer zu, zum Quadrat, plus y S. Die Weite ist zweimal x S.',
      zh: 'y 等于负 k 乘以（x 减 x S）的平方，再加 y S。射程等于两倍的 x S。',
      en: 'y equals minus k times x minus x S, all squared, plus y S. The distance is twice x S.'
    },
    symbols: [
      ['x, y', { de: 'waagerechter Abstand von der Düse und Höhe, in m', zh: '到喷嘴的水平距离和高度，单位 m', en: 'horizontal distance from the nozzle and height, in m' }],
      ['x_S, y_S', { de: 'Koordinaten des Scheitels S, in m', zh: '顶点 S 的坐标，单位 m', en: 'coordinates of the vertex S, in m' }],
      ['k', { de: 'Öffnungsmaß in 1/m: je größer, desto schmaler die Parabel', zh: '决定开口大小的数，单位 1/m：越大，抛物线越窄', en: 'opening factor in 1/m: the larger it is, the narrower the parabola' }],
      ['w', { de: 'Weite des Strahls in m', zh: '水柱的射程，单位 m', en: 'distance reached by the jet, in m' }]
    ],
    example: {
      de: `Bei 45° und v = 7 m/s ist k ≈ 0,20 und x<sub>S</sub> ≈ 2,5 m. Der Strahl startet in (0 | 0). Einsetzen:

0 = −0,20 · (0 − 2,5)² + y<sub>S</sub>

Also y<sub>S</sub> = 0,20 · 6,25 = **1,25 m**. Das Labor zeigt 1,2 m, weil es mit ungerundeten Zahlen rechnet (etwa 1,249 m) und erst am Ende rundet.

Die Weite ist w = 2 · 2,5 m = **5,0 m**, wie im Labor.`,
      zh: `在 45°、v = 7 m/s 时，k ≈ 0.20，x<sub>S</sub> ≈ 2.5 m。水柱从 (0 | 0) 出发，代入得：

0 = −0.20 · (0 − 2.5)² + y<sub>S</sub>

所以 y<sub>S</sub> = 0.20 · 6.25 = **1.25 m**。实验室显示 1.2 m，因为它用没有舍入的数计算（约 1.249 m），最后才舍入。

射程 w = 2 · 2.5 m = **5.0 m**，和实验室一致。`,
      en: `At 45° and v = 7 m/s we have k ≈ 0.20 and x<sub>S</sub> ≈ 2.5 m. The jet starts at (0 | 0). Put this in:

0 = −0.20 · (0 − 2.5)² + y<sub>S</sub>

So y<sub>S</sub> = 0.20 · 6.25 = **1.25 m**. The lab shows 1.2 m, because it calculates with unrounded numbers (about 1.249 m) and only rounds at the end.

The distance is w = 2 · 2.5 m = **5.0 m**, as in the lab.`
    },
    deeper: {
      de: 'Woher kommt k? Waagerecht gilt x = v · cos α · t, also t = x / (v · cos α). Senkrecht gilt y = v · sin α · t − ½ · g · t². Setzt du t ein, erhältst du y = tan α · x − g / (2 · v² · cos² α) · x². Also k = g / (2 · v² · cos² α). Wird v verdoppelt, so wird k ein Viertel so groß. Die zweite Nullstelle x = tan α / k wird viermal so groß: Die Weite wächst mit v².',
      zh: 'k 从哪里来？水平方向 x = v · cos α · t，所以 t = x / (v · cos α)。竖直方向 y = v · sin α · t − ½ · g · t²。代入 t，得到 y = tan α · x − g / (2 · v² · cos² α) · x²。所以 k = g / (2 · v² · cos² α)。v 加倍时，k 变为四分之一。第二个零点 x = tan α / k 变为四倍：射程随 v² 增长。',
      en: 'Where does k come from? Horizontally x = v · cos α · t, so t = x / (v · cos α). Vertically y = v · sin α · t − ½ · g · t². Putting t in gives y = tan α · x − g / (2 · v² · cos² α) · x². So k = g / (2 · v² · cos² α). If v is doubled, k becomes a quarter as large. The second zero x = tan α / k becomes four times as large: the distance grows with v².'
    }
  },
  mistakes: [
    {
      claim: { de: '„Je steiler ich spritze, desto weiter kommt das Wasser, weil es länger in der Luft ist.“', zh: '“喷得越陡，水在空中越久，所以喷得越远。”', en: '"The steeper I spray, the farther the water gets, because it stays in the air longer."' },
      fix: {
        de: 'Bei gleicher Geschwindigkeit heißt steiler tatsächlich länger in der Luft, aber auch langsamer vorwärts. Für die Weite zählen beide Dinge. Über 45° wird die Weite bei steilerem Winkel wieder kleiner.',
        zh: '速度相同时，陡一些的确在空中更久，但向前也更慢。射程取决于这两方面。超过 45° 后，角度越陡，射程反而越小。',
        en: 'At the same speed, steeper does mean longer in the air, but also slower forwards. Both matter for the distance. Beyond 45° a steeper angle gives a shorter distance again.'
      }
    },
    {
      claim: { de: '„Doppelte Geschwindigkeit, doppelte Weite.“', zh: '“速度加倍，射程也加倍。”', en: '"Double the speed, double the distance."' },
      fix: {
        de: 'Bei gleichem Winkel ist der Tropfen doppelt so schnell vorwärts und außerdem doppelt so lange in der Luft. 2 · 2 = 4: Die Weite wird viermal so groß.',
        zh: '角度相同时，水滴向前的速度是两倍，在空中的时间也是两倍。2 · 2 = 4：射程变为四倍。',
        en: 'At the same angle, the drop moves forwards twice as fast and also stays in the air twice as long. 2 · 2 = 4: the distance becomes four times as large.'
      }
    },
    {
      claim: { de: '„y = −0,2 · (x − 2,5)² + 1,25 hat den Scheitel bei x = −2,5.“', zh: '“y = −0.2 · (x − 2.5)² + 1.25 的顶点在 x = −2.5。”', en: '"y = −0.2 · (x − 2.5)² + 1.25 has its vertex at x = −2.5."' },
      fix: {
        de: 'Der Scheitel liegt dort, wo die Klammer null ist: x − 2,5 = 0, also x = +2,5. Das Minus in der Klammer gehört zur Formel und dreht das Vorzeichen um.',
        zh: '顶点在括号等于零的地方：x − 2.5 = 0，所以 x = +2.5。括号里的减号属于公式本身，读顶点时符号要反过来。',
        en: 'The vertex is where the bracket is zero: x − 2.5 = 0, so x = +2.5. The minus in the bracket belongs to the formula and flips the sign.'
      }
    }
  ],
  life: {
    de: `**Springbrunnen und Gartenschlauch:** Ihre schrägen Strahlen sehen wie Parabeln aus. In Wirklichkeit bremst die Luft, vor allem wenn der Strahl in Tropfen zerfällt. Dann reicht er weniger weit als berechnet.

**Sport:** Ein langsam geworfener Ball fliegt fast auf einer Parabel. Beim Kugelstoßen startet die Kugel aber oberhalb des Bodens. Dann liegt der beste Winkel unter 45°.

**Bremsweg:** Er wächst bei gleich starkem Bremsen ebenfalls mit dem Quadrat der Geschwindigkeit.

Dreht man eine Parabel um ihre Symmetrieachse, entsteht eine Schüssel. Darum geht es in der nächsten Lektion: „Die Parabolschüssel: eine gedrehte Parabel“.`,
    zh: `**喷泉和花园水管：** 它们斜向喷出的水柱看起来像抛物线。实际上空气会阻碍水的运动，特别是当水柱散成水滴时。这样射程就比计算值小。

**体育：** 慢慢抛出的球几乎沿抛物线飞行。但推铅球时，铅球出手点高于地面，这时最佳角度小于 45°。

**刹车距离：** 在刹车力度相同时，它同样随速度的平方增长。

把抛物线绕它的对称轴旋转，就得到一个碗状曲面。下一课讲的就是它：“抛物面碟：旋转的抛物线”。`,
    en: `**Fountains and garden hoses:** their slanted jets look like parabolas. In reality the air slows the water, especially when the jet breaks into drops. Then it reaches less far than calculated.

**Sport:** a slowly thrown ball flies almost along a parabola. In the shot put, however, the shot starts above the ground. Then the best angle is below 45°.

**Braking distance:** with equally strong braking it also grows with the square of the speed.

If you rotate a parabola about its axis of symmetry, you get a dish. That is the topic of the next lesson: "The parabolic dish: a rotated parabola".`
  },
  quiz: [
    {
      q: { de: 'Ein Strahl startet bei x = 0 am Boden und folgt y = −0,25 · (x − 3)² + 2,25 (in Metern). Wie weit vom Start landet er auf dem Boden?', zh: '一股水柱从地面 x = 0 处出发，满足 y = −0.25 · (x − 3)² + 2.25（单位米）。它落地处离起点多远？', en: 'A jet starts on the ground at x = 0 and follows y = −0.25 · (x − 3)² + 2.25 (in metres). How far from the start does it land?' },
      options: [
        { de: '6 m', zh: '6 m', en: '6 m' },
        { de: '3 m', zh: '3 m', en: '3 m' },
        { de: '2,25 m', zh: '2.25 m', en: '2.25 m' },
        { de: '9 m', zh: '9 m', en: '9 m' }
      ],
      answer: 0,
      explain: { de: 'Der Scheitel liegt bei x = 3 m. Wegen der Symmetrie landet der Strahl doppelt so weit: 6 m. Probe: −0,25 · 3² + 2,25 = 0.', zh: '顶点在 x = 3 m 处。由对称性，落点距离是它的两倍：6 m。检验：−0.25 · 3² + 2.25 = 0。', en: 'The vertex is at x = 3 m. By symmetry the jet lands twice as far: 6 m. Check: −0.25 · 3² + 2.25 = 0.' }
    },
    {
      q: { de: 'Ohne Luftwiderstand reicht ein Strahl vom Boden aus 3 m weit. Der Winkel bleibt, die Geschwindigkeit wird verdreifacht. Wie weit reicht er dann auf ebenem Boden?', zh: '不计空气阻力，一股从地面喷出的水柱射程为 3 m。角度不变，速度变为三倍。在平地上它能喷多远？', en: 'Without air resistance a jet from the ground reaches 3 m. The angle stays the same and the speed is tripled. How far does it reach on level ground?' },
      options: [
        { de: '27 m', zh: '27 m', en: '27 m' },
        { de: '9 m', zh: '9 m', en: '9 m' },
        { de: '6 m', zh: '6 m', en: '6 m' }
      ],
      answer: 0,
      explain: { de: 'Die Weite wächst mit v². Dreifache Geschwindigkeit bedeutet 3² = 9-fache Weite: 9 · 3 m = 27 m.', zh: '射程随 v² 增长。速度三倍意味着射程是 3² = 9 倍：9 · 3 m = 27 m。', en: 'The distance grows with v². Triple speed means 3² = 9 times the distance: 9 · 3 m = 27 m.' }
    },
    {
      q: { de: 'Gleiche Geschwindigkeit, ebener Boden, kein Luftwiderstand. Welcher dieser Winkel liefert die größte Weite?', zh: '速度相同、地面水平、不计空气阻力。下面哪个角度射程最大？', en: 'Same speed, level ground, no air resistance. Which of these angles gives the greatest distance?' },
      options: [
        { de: '50°', zh: '50°', en: '50°' },
        { de: '35°', zh: '35°', en: '35°' },
        { de: '65°', zh: '65°', en: '65°' },
        { de: '75°', zh: '75°', en: '75°' }
      ],
      answer: 0,
      explain: { de: 'Je weiter der Winkel von 45° entfernt ist, desto kleiner ist die Weite. 50° liegt nur 5° daneben, 35° schon 10°, die anderen noch weiter.', zh: '角度离 45° 越远，射程越小。50° 只差 5°，35° 差 10°，另外两个差得更多。', en: 'The further the angle is from 45°, the shorter the distance. 50° is only 5° away, 35° is already 10° away, the others even further.' }
    }
  ],
  ledger: [
    { v: 4.3, calc: () => 49 * Math.sin(Math.PI / 3) / 9.81, note: 'w at 30°/60°, v 7' },
    { v: 5.0, calc: () => 49 / 9.81, note: 'w at 45°, v 7' },
    { v: 2.2, calc: () => 49 * Math.sin(Math.PI / 3) / 9.81 / 2, note: 'xs at 30°/60°' },
    { v: 2.5, calc: () => 49 / 9.81 / 2, note: 'xs at 45°' },
    { v: 0.6, calc: () => 49 * 0.25 / 19.62, note: 'ys at 30°, v 7' },
    { v: 1.2, calc: () => 49 * 0.5 / 19.62, note: 'ys at 45°, v 7 (shown)' },
    { v: 1.9, calc: () => 49 * 0.75 / 19.62, note: 'ys at 60°' },
    { v: 0.13, calc: () => 9.81 / (2 * 49 * 0.75), note: 'k at 30°' },
    { v: 0.20, calc: () => 9.81 / 49, note: 'k at 45°' },
    { v: 0.40, calc: () => 9.81 / (2 * 49 * 0.25), note: 'k at 60°' },
    { v: 2.5, calc: () => 25 / 9.81, note: 'w at v 5' },
    { v: 10.2, calc: () => 100 / 9.81, note: 'w at v 10' },
    { v: 0.6, calc: () => 25 * 0.5 / 19.62, note: 'ys at v 5' },
    { v: 2.5, calc: () => 100 * 0.5 / 19.62, note: 'ys at v 10' },
    { v: 6.25, calc: () => 2.5 * 2.5, note: 'square' },
    { v: 1.25, calc: () => 0.2 * 6.25, note: 'ys from rounded values' },
    { v: 1.249, calc: () => 49 * 0.5 / 19.62, note: 'ys unrounded' },
    { v: 27, calc: () => 9 * 3, note: 'quiz 2' }
  ]
});
