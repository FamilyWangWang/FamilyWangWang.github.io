/* A-D22 · Wissen: Die Zykloide / 摆线 / The cycloid */
Lab.deep({
  id: 'A-D22',
  lead: {
    de: 'Ein Punkt am Rand eines rollenden Rads beschreibt eine [[zykloide|Zykloide]]. Diese Kurve hat drei erstaunliche Eigenschaften: Ein Bogen ist genau **8 R** lang; umgedreht ist sie ohne Reibung die Bahn der **kürzesten Gleitzeit** ([[brachistochrone|Brachistochrone]]); und als Schale führt sie eine Perle von **jeder** Starthöhe in derselben Zeit zum Tiefpunkt ([[tautochrone|Tautochrone]]).',
    zh: '滚动轮子轮缘上的一点画出[[zykloide]]。这条曲线有三个惊人的性质：一段弧长正好是 **8 R**；把它倒过来，在没有摩擦时它是**下滑时间最短**的轨道（[[brachistochrone]]）；做成碗形时，珠子从**任何**高度出发都用相同的时间到达最低点（[[tautochrone]]）。',
    en: 'A point on the rim of a rolling wheel traces a [[zykloide|cycloid]]. This curve has three astonishing properties: one arch is exactly **8 R** long; turned upside down it is, without friction, the track of **shortest sliding time** (the [[brachistochrone|brachistochrone]]); and as a bowl it brings a bead to the bottom from **every** starting height in the same time (the [[tautochrone|tautochrone]]).'
  },
  seen: {
    de: `**Das rollende Rad.** Das Rad hat den Radius 1 m. Beim Drehwinkel 120° war es 2,09 m weit gerollt, der rote Punkt lag 1,50 m über dem Tisch und hatte 2,00 m Bahn hinter sich. Nach einer vollen Umdrehung (360°) zeigte das Labor: 6,28 m weit gerollt, Punkt 0,00 m über dem Tisch, Bahnlänge **8,00 m**.

**Das Wettrennen.** Drei Perlen gleiten ohne Reibung von A (0 | 0) nach B (π m | −2 m). Das Labor zeigte die Ankunftszeiten; die Bahnlängen sind hier zusätzlich berechnet:

<table><tr><th>Bahn</th><th>Länge</th><th>Zeit</th></tr><tr><td>Gerade</td><td>3,72 m</td><td>1,19 s</td></tr><tr><td>Kreisbogen</td><td>4,43 m</td><td>1,03 s</td></tr><tr><td>Zykloide</td><td>4,00 m</td><td>1,00 s</td></tr></table>

Die kürzeste Bahn kam als letzte an.

**Zwei Startpunkte.** In der Zykloidenschale startete Perle A ganz oben (2 m über dem Tiefpunkt, 4,00 m Weg), Perle B nur 0,4 m über dem Tiefpunkt (1,79 m Weg). Beide waren nach **1,00 s** unten. Auch mit anderen Starthöhen für B kamen beide gleichzeitig an.`,
    zh: `**滚动的轮子。** 轮子半径 1 m。转过 120° 时，它滚过了 2.09 m，红点离桌面 1.50 m，已经走了 2.00 m 的路程。转满一圈（360°）后，实验室显示：滚过 6.28 m，点离桌面 0.00 m，路程 **8.00 m**。

**比赛。** 三颗珠子无摩擦地从 A (0 | 0) 滑到 B (π m | −2 m)。实验室给出了到达时间；轨道长度是这里另外算出的：

<table><tr><th>轨道</th><th>长度</th><th>时间</th></tr><tr><td>直线</td><td>3.72 m</td><td>1.19 s</td></tr><tr><td>圆弧</td><td>4.43 m</td><td>1.03 s</td></tr><tr><td>摆线</td><td>4.00 m</td><td>1.00 s</td></tr></table>

最短的轨道反而最后到达。

**两个起点。** 在摆线形的碗里，珠子 A 从最高处出发（最低点上方 2 m，路程 4.00 m），珠子 B 只在最低点上方 0.4 m（路程 1.79 m）。两颗都在 **1.00 s** 后到达最低点。换别的 B 起始高度，两颗仍然同时到达。`,
    en: `**The rolling wheel.** The wheel has radius 1 m. At a turning angle of 120° it had rolled 2.09 m, the red point was 1.50 m above the table and had covered a path of 2.00 m. After one full turn (360°) the lab showed: rolled 6.28 m, point 0.00 m above the table, path length **8.00 m**.

**The race.** Three beads slide without friction from A (0 | 0) to B (π m | −2 m). The lab showed the arrival times; the track lengths are calculated here in addition:

<table><tr><th>track</th><th>length</th><th>time</th></tr><tr><td>straight line</td><td>3.72 m</td><td>1.19 s</td></tr><tr><td>circular arc</td><td>4.43 m</td><td>1.03 s</td></tr><tr><td>cycloid</td><td>4.00 m</td><td>1.00 s</td></tr></table>

The shortest track arrived last.

**Two starting points.** In the cycloid bowl bead A started right at the top (2 m above the lowest point, 4.00 m to go), bead B only 0.4 m above the lowest point (1.79 m to go). Both were at the bottom after **1.00 s**. With other starting heights for B, both still arrived together.`
  },
  why: {
    de: `**Woher die Gleichung kommt.** Das Rad rutscht nicht. Dreht es sich um den Winkel θ (im Bogenmaß), so ist die Achse genau um den abgerollten Bogen R·θ weitergekommen; sie liegt bei (Rθ | R). Von der Achse aus zeigt der rote Punkt zuerst nach unten und dreht sich dann: Er liegt um R·sin θ hinter und um R·cos θ unter der Achse (ein negativer Wert bedeutet: davor bzw. darüber). Zusammen ergibt das x = R(θ − sin θ), y = R(1 − cos θ).

**Warum 8 R?** Die Ableitungen sind x′ = R(1 − cos θ) und y′ = R·sin θ. Für das Quadrat der Länge des „Tempo-Pfeils“ gilt x′² + y′² = R²(2 − 2 cos θ) = 4R²·sin²(θ/2). Die Bogenlänge ist also das Integral von 2R·sin(θ/2) von 0 bis 2π, und das ist 8R. Bei θ = 0 ist dieser Betrag null: Am Boden steht der Punkt einen Moment still, die Kurve hat dort eine Spitze.

**Warum gewinnt der Umweg?** Ohne Reibung hängt das Tempo nur von der verlorenen Höhe h ab: v = √(2gh) ([[energieerhaltung|Energieerhaltung]]). Wer früh tief kommt, ist früh schnell. Die Gerade verliert nur gleichmäßig an Höhe. Steil starten allein genügt aber nicht: Auch der Kreisbogen beginnt senkrecht. Die Zykloide trifft den besten Kompromiss zwischen Weg und Tempo. Vergleich: Ein Umweg über die Autobahn kann schneller sein als die kurze Straße durchs Dorf.

**Warum ist die Zeit immer gleich?** Die Zykloidenschale ist der umgedrehte Bogen. Sei s der Weg entlang der Bahn vom Tiefpunkt aus und h die Höhe darüber. Für die Zykloide gilt exakt **s² = 8Rh** (im Labor: R = 1 m, h = 0,4 m, s = √3,2 m ≈ 1,79 m). Damit ist h = s²/(8R). Die Beschleunigung längs der Bahn ist −g·dh/ds = −(g/(4R))·s. Sie ist proportional zum Abstand vom Tiefpunkt, also eine [[harmonische_schwingung|harmonische Schwingung]]: s(t) = s₀·cos(t·√(g/(4R))). Der Tiefpunkt s = 0 ist erreicht, wenn der Winkel im Kosinus π/2 ist, also bei t = π·√(R/g). Der Startweg s₀ kommt in dieser Zeit nicht vor. Wer weiter oben startet, hat mehr Weg, aber im selben Verhältnis mehr Antrieb.`,
    zh: `**方程从哪里来。** 轮子不打滑。当它转过角 θ（弧度）时，轮轴前进的距离正好等于滚过的弧长 R·θ，位于 (Rθ | R)。从轮轴看，红点起初指向正下方，然后随轮转动：它在轮轴后方 R·sin θ、下方 R·cos θ 处（负值表示在前方或上方）。合起来就是 x = R(θ − sin θ)，y = R(1 − cos θ)。

**为什么是 8 R？** 导数是 x′ = R(1 − cos θ)，y′ = R·sin θ。“速度箭头”长度的平方是 x′² + y′² = R²(2 − 2 cos θ) = 4R²·sin²(θ/2)。因此弧长是 2R·sin(θ/2) 从 0 到 2π 的积分，结果为 8R。当 θ = 0 时这个值为零：点在地面处瞬间静止，曲线在那里有一个尖点。

**为什么绕远反而赢？** 没有摩擦时，速度只取决于下降的高度 h：v = √(2gh)（[[energieerhaltung]]）。早下到低处，就早获得高速。直线只是均匀地下降。但单靠起步陡还不够：圆弧一开始也是竖直的。摆线在路程和速度之间做了最好的折中。打个比方：绕道走高速公路，可能比穿过村子的近路更快。

**为什么时间总相同？** 摆线碗就是倒过来的摆线弧。设 s 是从最低点起沿轨道量的路程，h 是高出最低点的高度。对摆线，严格地有 **s² = 8Rh**（实验中 R = 1 m，h = 0.4 m，s = √3.2 m ≈ 1.79 m）。所以 h = s²/(8R)。沿轨道的加速度是 −g·dh/ds = −(g/(4R))·s。它与到最低点的距离成正比，所以是[[harmonische_schwingung]]：s(t) = s₀·cos(t·√(g/(4R)))。当余弦里的角等于 π/2 时到达最低点 s = 0，即 t = π·√(R/g)。这个时间里不含起始路程 s₀。从更高处出发，路程更长，但推动力也按同样比例变大。`,
    en: `**Where the equation comes from.** The wheel does not slip. When it turns by the angle θ (in radians), the axle has moved on by exactly the rolled-off arc R·θ; it is at (Rθ | R). Seen from the axle, the red point first points straight down and then turns with the wheel: it is R·sin θ behind and R·cos θ below the axle (a negative value means ahead or above). Together this gives x = R(θ − sin θ), y = R(1 − cos θ).

**Why 8 R?** The derivatives are x′ = R(1 − cos θ) and y′ = R·sin θ. For the squared length of the "velocity arrow" we get x′² + y′² = R²(2 − 2 cos θ) = 4R²·sin²(θ/2). So the arc length is the integral of 2R·sin(θ/2) from 0 to 2π, which is 8R. At θ = 0 this value is zero: at the ground the point stands still for a moment, and the curve has a cusp there.

**Why does the detour win?** Without friction the speed depends only on the height h lost: v = √(2gh) ([[energieerhaltung|conservation of energy]]). Whoever gets low early is fast early. The straight line only loses height steadily. But a steep start alone is not enough: the circular arc also begins vertically. The cycloid strikes the best compromise between distance and speed. Comparison: a detour along the motorway can be quicker than the short road through the village.

**Why is the time always the same?** The cycloid bowl is the arch turned upside down. Let s be the distance along the track from the lowest point and h the height above it. For the cycloid exactly **s² = 8Rh** holds (in the lab: R = 1 m, h = 0.4 m, s = √3.2 m ≈ 1.79 m). So h = s²/(8R). The acceleration along the track is −g·dh/ds = −(g/(4R))·s. It is proportional to the distance from the lowest point, so this is a [[harmonische_schwingung|harmonic oscillation]]: s(t) = s₀·cos(t·√(g/(4R))). The lowest point s = 0 is reached when the angle inside the cosine is π/2, that is at t = π·√(R/g). The starting distance s₀ does not appear in this time. Starting higher means a longer way but, in the same proportion, more drive.`
  },
  formula: {
    intro: {
      de: 'Alle Eigenschaften hängen nur vom Radius R des Rads (und bei den Zeiten von g) ab.',
      zh: '所有性质只取决于轮子半径 R（时间还取决于 g）。',
      en: 'All properties depend only on the wheel radius R (and, for the times, on g).'
    },
    eq: { de: 'x = R(θ − sin θ)    y = R(1 − cos θ)    L = 8R    t = π · √(R/g)', zh: 'x = R(θ − sin θ)    y = R(1 − cos θ)    L = 8R    t = π · √(R/g)', en: 'x = R(θ − sin θ)    y = R(1 − cos θ)    L = 8R    t = π · √(R/g)' },
    read: {
      de: 'x gleich R mal (Theta minus Sinus Theta), y gleich R mal (eins minus Kosinus Theta). Bogenlänge gleich acht R. Gleitzeit zum Tiefpunkt gleich Pi mal Wurzel aus R durch g.',
      zh: 'x 等于 R 乘（θ 减 sin θ），y 等于 R 乘（一减 cos θ）。弧长等于八 R。滑到最低点的时间等于 π 乘以根号下 R 除以 g。',
      en: 'x equals R times (theta minus sine theta), y equals R times (one minus cosine theta). Arc length equals eight R. Sliding time to the lowest point equals pi times the square root of R over g.'
    },
    symbols: [
      ['θ', { de: 'Drehwinkel des Rads im Bogenmaß', zh: '轮子转过的角度（弧度）', en: 'angle the wheel has turned, in radians' }],
      ['R', { de: 'Radius des Rads in m', zh: '轮子半径（m）', en: 'radius of the wheel in m' }],
      ['L', { de: 'Länge eines ganzen Bogens in m', zh: '一整段弧的长度（m）', en: 'length of one whole arch in m' }],
      ['t', { de: 'Gleitzeit ohne Reibung bis zum Tiefpunkt der Schale in s', zh: '无摩擦滑到碗最低点的时间（s）', en: 'sliding time without friction to the lowest point of the bowl in s' }],
      ['g', { de: 'Fallbeschleunigung, 9,81 m/s²', zh: '重力加速度，9.81 m/s²', en: 'gravitational acceleration, 9.81 m/s²' }]
    ],
    example: {
      de: `Mit R = 1 m: L = 8 · 1 m = **8 m**. Und t = π · √(1 m / 9,81 m/s²) ≈ **1,00 s** – genau die Zeit beider Perlen in der Schale.

Auch im Wettrennen liegt B im Tiefpunkt des umgedrehten Bogens (θ = π). Darum braucht die Zykloidenperle dort ebenfalls 1,00 s.

Zum Vergleich die Gerade: Länge 3,72 m, Gefälle 2 m, also Beschleunigung a = 9,81 m/s² · 2 / 3,72 ≈ 5,27 m/s². Aus s = ½ a t² folgt t = √(2 · 3,72 / 5,27) s ≈ **1,19 s**.`,
      zh: `取 R = 1 m：L = 8 × 1 m = **8 m**。而 t = π · √(1 m / 9.81 m/s²) ≈ **1.00 s**——正是碗里两颗珠子所用的时间。

比赛中的 B 点也正是倒置摆线弧的最低点（θ = π）。所以摆线上的珠子在那里同样用 1.00 s。

对比直线：长 3.72 m，下降 2 m，所以加速度 a = 9.81 m/s² × 2 / 3.72 ≈ 5.27 m/s²。由 s = ½ a t² 得 t = √(2 × 3.72 / 5.27) s ≈ **1.19 s**。`,
      en: `With R = 1 m: L = 8 · 1 m = **8 m**. And t = π · √(1 m / 9.81 m/s²) ≈ **1.00 s** – exactly the time of both beads in the bowl.

In the race, too, B is the lowest point of the upside-down arch (θ = π). That is why the cycloid bead also needs 1.00 s there.

For comparison the straight line: length 3.72 m, drop 2 m, so the acceleration is a = 9.81 m/s² · 2 / 3.72 ≈ 5.27 m/s². From s = ½ a t² follows t = √(2 · 3.72 / 5.27) s ≈ **1.19 s**.`
    },
    deeper: {
      de: `**Beweisidee zur Brachistochrone (Johann Bernoulli).** Licht wählt nach dem Prinzip von Fermat den zeitlich günstigsten Weg. Ändert sich seine Geschwindigkeit v schichtweise, so bleibt nach dem Brechungsgesetz sin α / v konstant (α: Winkel zur Senkrechten). Die Perle hat in der Tiefe h das Tempo v = √(2gh), also suchen wir eine Kurve mit sin α / v = const. Für die umgedrehte Zykloide ist sin α = sin(θ/2) und v = 2·√(gR)·sin(θ/2). Der Quotient ist tatsächlich konstant. Das zeigt die entscheidende Eigenschaft; der strenge Beweis, dass keine Bahn schneller ist, gehört zur Variationsrechnung.`,
      zh: `**最速降线的证明思路（约翰·伯努利）。** 按费马原理，光走的是用时最有利的路径。如果光速 v 一层层地改变，由折射定律 sin α / v 保持不变（α：与竖直方向的夹角）。珠子在深度 h 处的速率是 v = √(2gh)，所以我们要找一条满足 sin α / v = 常数的曲线。对倒置摆线，sin α = sin(θ/2)，v = 2·√(gR)·sin(θ/2)，两者之比确实是常数。这说明了关键性质；要严格证明没有更快的轨道，需要变分法。`,
      en: `**Proof idea for the brachistochrone (Johann Bernoulli).** By Fermat's principle light takes the path that is best in time. If its speed v changes layer by layer, the law of refraction keeps sin α / v constant (α: angle to the vertical). The bead has the speed v = √(2gh) at depth h, so we look for a curve with sin α / v = const. For the upside-down cycloid sin α = sin(θ/2) and v = 2·√(gR)·sin(θ/2). The quotient is indeed constant. This shows the decisive property; the strict proof that no track is faster belongs to the calculus of variations.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Randpunkt legt bei einer Umdrehung 6,28 m zurück, so wie das Rad.“', zh: '“轮缘点转一圈走的路程是 6.28 m，和轮子一样。”', en: '"In one turn the rim point covers 6.28 m, just like the wheel."' },
      fix: {
        de: '6,28 m weit kommt die Achse. Der Randpunkt läuft zusätzlich 2 m hinauf und wieder hinunter, sein Weg ist 8 m lang.',
        zh: '前进 6.28 m 的是轮轴。轮缘点还要向上走 2 m 再下来，它的路程是 8 m。',
        en: 'It is the axle that advances 6.28 m. The rim point also goes 2 m up and down again; its path is 8 m long.'
      }
    },
    {
      claim: { de: '„Der kürzeste Weg ist auch der schnellste.“', zh: '“最短的路径也最快。”', en: '"The shortest way is also the fastest."' },
      fix: {
        de: 'Das gilt nur bei überall gleichem Tempo. Hier hängt das Tempo von der Höhe ab: Die Gerade (3,72 m, 1,19 s) verliert gegen die längere Zykloide (4,00 m, 1,00 s).',
        zh: '只有各处速度相同时才成立。这里速度取决于高度：直线（3.72 m，1.19 s）输给了更长的摆线（4.00 m，1.00 s）。',
        en: 'That holds only if the speed is the same everywhere. Here the speed depends on height: the straight line (3.72 m, 1.19 s) loses against the longer cycloid (4.00 m, 1.00 s).'
      }
    },
    {
      claim: { de: '„Wer tiefer startet, ist früher unten.“', zh: '“起点越低，越早到底。”', en: '"Whoever starts lower is at the bottom sooner."' },
      fix: {
        de: 'Auf der Zykloidenschale ohne Reibung nicht: Der kürzere Weg wird durch den flacheren Start genau ausgeglichen. In anderen Schalen, zum Beispiel in einer halbkreisförmigen, hängt die Zeit dagegen von der Starthöhe ab.',
        zh: '在无摩擦的摆线碗里并非如此：路程短的好处正好被起点处坡度较缓抵消。而在别的碗里，例如半圆形的碗，时间就与起始高度有关。',
        en: 'Not in the cycloid bowl without friction: the shorter way is exactly balanced by the flatter start. In other bowls, for example a semicircular one, the time does depend on the starting height.'
      }
    },
    {
      claim: { de: '„Ein Zykloidenbogen ist ein Halbkreis.“', zh: '“摆线的一段弧就是半圆。”', en: '"An arch of a cycloid is a semicircle."' },
      fix: {
        de: 'Ein Halbkreis ist doppelt so breit wie hoch. Der Zykloidenbogen ist 2πR breit und 2R hoch, also π-mal so breit wie hoch.',
        zh: '半圆的宽是高的两倍。摆线弧宽 2πR、高 2R，宽是高的 π 倍。',
        en: 'A semicircle is twice as wide as it is high. The cycloid arch is 2πR wide and 2R high, so π times as wide as high.'
      }
    }
  ],
  life: {
    de: `**Im Straßenverkehr:** Ein Steinchen, das außen im Reifenprofil klemmt, beschreibt beim Rollen ohne Rutschen nahezu eine Zykloide. Ein Reflektor in den Speichen liegt weiter innen, seine Kurve ist flacher und hat keine Spitzen.

**In Uhren:** Christiaan Huygens ließ Pendel zwischen zykloidenförmigen Backen schwingen, damit die Schwingungsdauer nicht vom Ausschlag abhängt.

**In der Mathematik:** Bernoullis Preisfrage gilt als Start der Variationsrechnung, die nicht nach einer besten Zahl, sondern nach einer besten Funktion sucht.

In der nächsten Lektion **„Kettenlinie und Katenoid“** geht es um eine weitere berühmte Kurve: die Form einer hängenden Kette.`,
    zh: `**在路上：** 卡在轮胎花纹外缘的小石子，在车轮无滑动滚动时画出的曲线非常接近摆线。辐条上的反光片位置靠内，它的曲线比较平缓，没有尖点。

**在钟表里：** 克里斯蒂安·惠更斯让钟摆在摆线形的夹板之间摆动，使周期与摆幅无关。

**在数学里：** 伯努利的有奖问题被看作变分法的开端——变分法寻找的不是一个最好的数，而是一个最好的函数。

下一课**“悬链线与悬链面”**研究另一条著名的曲线：悬挂链条的形状。`,
    en: `**On the road:** a pebble stuck on the outside of the tyre tread traces almost a cycloid while the wheel rolls without slipping. A reflector in the spokes sits further in; its curve is flatter and has no cusps.

**In clocks:** Christiaan Huygens let pendulums swing between cycloid-shaped cheeks so that the period does not depend on the size of the swing.

**In mathematics:** Bernoulli's prize problem is regarded as the start of the calculus of variations, which looks not for a best number but for a best function.

The next lesson, **"Catenary and catenoid"**, deals with another famous curve: the shape of a hanging chain.`
  },
  quiz: [
    {
      q: { de: 'Ein Rad mit Radius 0,25 m rollt ohne zu rutschen eine volle Umdrehung. Welchen Weg legt ein Punkt am Rand zurück?', zh: '一个半径 0.25 m 的轮子无滑动地滚动一整圈。轮缘上一点走过的路程是多少？', en: 'A wheel of radius 0.25 m rolls one full turn without slipping. What path does a point on the rim cover?' },
      options: [
        { de: '2 m', zh: '2 m', en: '2 m' },
        { de: 'etwa 1,57 m', zh: '约 1.57 m', en: 'about 1.57 m' },
        { de: '1 m', zh: '1 m', en: '1 m' },
        { de: '8 m', zh: '8 m', en: '8 m' }
      ],
      answer: 0,
      explain: { de: 'L = 8R = 8 · 0,25 m = 2 m. 1,57 m ist nur der Weg der Achse (2πR).', zh: 'L = 8R = 8 × 0.25 m = 2 m。1.57 m 只是轮轴走过的距离（2πR）。', en: 'L = 8R = 8 · 0.25 m = 2 m. 1.57 m is only the distance of the axle (2πR).' }
    },
    {
      q: { de: 'In der Zykloidenschale (ohne Reibung) braucht eine Perle 1 s bis zum Tiefpunkt. Die Schale wird in allen Richtungen viermal so groß gebaut (R wird viermal so groß). Wie lange dauert es jetzt?', zh: '在无摩擦的摆线碗里，珠子用 1 s 到达最低点。把碗在各个方向都放大到四倍（R 变为四倍）。现在需要多久？', en: 'In the cycloid bowl (without friction) a bead needs 1 s to reach the lowest point. The bowl is built four times as large in every direction (R becomes four times as large). How long does it take now?' },
      options: [
        { de: '2 s', zh: '2 s', en: '2 s' },
        { de: '4 s', zh: '4 s', en: '4 s' },
        { de: '1 s', zh: '1 s', en: '1 s' },
        { de: '0,5 s', zh: '0.5 s', en: '0.5 s' }
      ],
      answer: 0,
      explain: { de: 't = π·√(R/g) wächst mit der Wurzel aus R: √4 = 2. Unabhängig ist die Zeit nur von der Starthöhe, nicht von der Größe der Schale.', zh: 't = π·√(R/g) 随 R 的平方根增大：√4 = 2。时间只是与起始高度无关，并非与碗的大小无关。', en: 't = π·√(R/g) grows with the square root of R: √4 = 2. The time is independent of the starting height only, not of the size of the bowl.' }
    },
    {
      q: { de: 'Wo steht ein Punkt am Rand eines ohne Rutschen rollenden Rads für einen Moment still (gegenüber der Straße)?', zh: '无滑动滚动的轮子，轮缘上的点在什么位置相对于路面瞬间静止？', en: 'Where does a point on the rim of a wheel rolling without slipping stand still for a moment (relative to the road)?' },
      options: [
        { de: 'ganz unten, wo er den Boden berührt', zh: '最低处，接触地面时', en: 'at the very bottom, where it touches the ground' },
        { de: 'ganz oben', zh: '最高处', en: 'at the very top' },
        { de: 'auf Höhe der Achse', zh: '与轮轴同高处', en: 'level with the axle' },
        { de: 'nirgends', zh: '没有这样的位置', en: 'nowhere' }
      ],
      answer: 0,
      explain: { de: 'Das Tempo ist proportional zu |sin(θ/2)| und bei θ = 0, 2π, … null: in den Spitzen der Zykloide. Ganz oben ist es am größten.', zh: '速率正比于 |sin(θ/2)|，在 θ = 0、2π……时为零：即摆线的尖点处。最高处速率最大。', en: 'The speed is proportional to |sin(θ/2)| and is zero at θ = 0, 2π, …: at the cusps of the cycloid. At the very top it is greatest.' }
    }
  ],
  ledger: [
    { v: 2.09, calc: () => 120 * Math.PI / 180, note: 'rolled distance at 120°' },
    { v: 1.5, calc: () => 1 - Math.cos(120 * Math.PI / 180), note: 'point height at 120°' },
    { v: 2, calc: () => 4 * (1 - Math.cos(Math.PI / 3)), note: 'path length at 120°' },
    { v: 6.28, calc: () => 2 * Math.PI, note: 'one turn' },
    { v: 8, calc: () => 8 * 1, note: 'arch length R = 1' },
    { v: 3.72, calc: () => Math.hypot(Math.PI, 2), note: 'straight track length' },
    { v: 4.43, calc: () => { const C = (Math.PI ** 2 + 4) / (2 * Math.PI); return C * (Math.PI - Math.asin(2 / C)); }, note: 'arc track length' },
    { v: 4, calc: () => 4 * (1 - Math.cos(Math.PI / 2)), note: 'cycloid track length to B / from the cusp' },
    { v: 1.19, calc: () => Math.sqrt(2 * (Math.PI ** 2 + 4) / (9.81 * 2)), note: 'time straight line' },
    { v: 1.03, calc: () => { const C = (Math.PI ** 2 + 4) / (2 * Math.PI), P = Math.PI - Math.asin(2 / C), n = 4000; let t = 0; for (let i = 1; i <= n; i++) { const a = P * ((i - 1) / n) ** 2, b = P * (i / n) ** 2; t += C * (b - a) / Math.sqrt(2 * 9.81 * C * Math.sin((a + b) / 2)); } return t; }, note: 'time circular arc (numeric)' },
    { v: 1, calc: () => Math.PI * Math.sqrt(1 / 9.81), note: 'time cycloid / tautochrone' },
    { v: 1.79, calc: () => Math.sqrt(8 * 0.4), note: 'distance of B at h = 0.4' },
    { v: 3.2, calc: () => 8 * 1 * 0.4, note: 's² for h = 0.4' },
    { v: 5.27, calc: () => 9.81 * 2 / Math.hypot(Math.PI, 2), note: 'acceleration on the line' },
    { v: 2, calc: () => 8 * 0.25, note: 'quiz 1' },
    { v: 1.57, calc: () => 2 * Math.PI * 0.25, note: 'quiz 1 axle distance' },
    { v: 2, calc: () => Math.sqrt(4), note: 'quiz 2 time factor' }
  ]
});
