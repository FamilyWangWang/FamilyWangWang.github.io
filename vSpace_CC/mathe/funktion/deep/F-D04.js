/* F-D04 · Wissen: Polarkurven: Herz, Spirale und Rosen / 极坐标曲线：心形线、螺线与玫瑰线 / Polar curves: heart, spiral and roses */
Lab.deep({
  id: 'F-D04',
  lead: {
    de: 'In [[polarkoordinaten|Polarkoordinaten]] gibst du einen Punkt durch eine **Richtung θ** und einen **Abstand r** an. Lässt du r von θ abhängen, so zeichnet die Spitze eines sich drehenden Zeigers eine Kurve: ein Herz, eine Spirale oder eine Rose.',
    zh: '在[[polarkoordinaten]]中，你用**方向 θ** 和**距离 r** 来给出一个点。让 r 随 θ 变化，一根旋转指针的尖端就画出一条曲线：心形、螺线或玫瑰。',
    en: 'In [[polarkoordinaten|polar coordinates]] you give a point by a **direction θ** and a **distance r**. If r depends on θ, the tip of a turning pointer draws a curve: a heart, a spiral or a rose.'
  },
  seen: {
    de: `Zuerst hast du die Kardioide gesehen, fertig gezeichnet bis θ = 360°. Das Labor zeichnet sie halb so groß, als r = (1 + cos θ)/2, während die Anzeige die Grundform r = 1 + cos θ nennt. Die Form ist dieselbe. Beim gezeichneten Herz ist r = 1 bei θ = 0°, r = 0,5 bei θ = 90° und r = 0 bei θ = 180°: Dort liegt die spitze Einbuchtung des Herzens, das auf der Seite liegt.

Dann hast du den Regler „θ läuft bis (Grad)“ bis 720° geschoben. Die archimedische Spirale machte zwei volle Umdrehungen. In der Einheit der Zeichnung ist r = 0,5 nach der ersten und r = 1 nach der zweiten Umdrehung.

Danach kam die Rose mit k = 3: drei Blätter. Für r = cos(2θ) solltest du die Zahl der Blätter schätzen und hast dann θ von 0° bis 360° laufen lassen. Es sind 4. Die Anzeige nennt das momentane r, auf zwei Stellen gerundet. Bei negativem r färbt sich der Zeiger rot.

<table><tr><th>θ</th><th>r = cos(2θ)</th><th>Lage der Zeigerspitze</th></tr><tr><td>0°</td><td>1,00</td><td>rechts</td></tr><tr><td>45°</td><td>0,00</td><td>im Ursprung</td></tr><tr><td>60°</td><td>−0,50</td><td>gegenüber der Richtung 60°</td></tr><tr><td>90°</td><td>−1,00</td><td>unten</td></tr><tr><td>180°</td><td>1,00</td><td>links</td></tr></table>

Zum Schluss hast du mit dem Regler „k in r = cos(kθ)“ eine Rose mit genau 5 Blättern gesucht und sie bei k = 5 gefunden.`,
    zh: `你先看到了心形线，已经画到 θ = 360°。实验室把它画成一半大小，即 r = (1 + cos θ)/2，而读数写的是基本形式 r = 1 + cos θ。形状是一样的。画出的心形在 θ = 0° 处 r = 1，θ = 90° 处 r = 0.5，θ = 180° 处 r = 0：那里是这颗横躺着的心的尖形凹口。

接着你把滑块“θ 走到（度）”推到 720°。阿基米德螺线转了整整两圈。以图中的单位，第一圈后 r = 0.5，第二圈后 r = 1。

然后是 k = 3 的玫瑰线：三片花瓣。对 r = cos(2θ)，你先猜花瓣数，再让 θ 从 0° 走到 360°。结果是 4 片。读数给出此刻的 r，保留两位小数。r 为负时指针变红。

<table><tr><th>θ</th><th>r = cos(2θ)</th><th>指针尖端的位置</th></tr><tr><td>0°</td><td>1.00</td><td>右方</td></tr><tr><td>45°</td><td>0.00</td><td>原点</td></tr><tr><td>60°</td><td>−0.50</td><td>60° 方向的反向</td></tr><tr><td>90°</td><td>−1.00</td><td>下方</td></tr><tr><td>180°</td><td>1.00</td><td>左方</td></tr></table>

最后你用滑块“r = cos(kθ) 中的 k”寻找恰好有 5 片花瓣的玫瑰线，在 k = 5 时找到了。`,
    en: `First you saw the cardioid, drawn up to θ = 360°. The lab draws it at half size, as r = (1 + cos θ)/2, while the readout names the basic form r = 1 + cos θ. The shape is the same. For the drawn heart, r = 1 at θ = 0°, r = 0.5 at θ = 90° and r = 0 at θ = 180°: that is where this heart, which lies on its side, has its sharp notch.

Then you pushed the slider "θ runs up to (degrees)" to 720°. The Archimedean spiral made two full turns. In the units of the drawing, r = 0.5 after the first turn and r = 1 after the second.

Next came the rose with k = 3: three petals. For r = cos(2θ) you guessed the number of petals and then let θ run from 0° to 360°. There are 4. The readout gives the current r, rounded to two places. When r is negative, the pointer turns red.

<table><tr><th>θ</th><th>r = cos(2θ)</th><th>position of the pointer tip</th></tr><tr><td>0°</td><td>1.00</td><td>to the right</td></tr><tr><td>45°</td><td>0.00</td><td>at the origin</td></tr><tr><td>60°</td><td>−0.50</td><td>opposite to the direction 60°</td></tr><tr><td>90°</td><td>−1.00</td><td>at the bottom</td></tr><tr><td>180°</td><td>1.00</td><td>to the left</td></tr></table>

Finally you used the slider "k in r = cos(kθ)" to look for a rose with exactly 5 petals, and found it at k = 5.`
  },
  why: {
    de: `**Von (r; θ) zu (x | y).** Der Zeiger ist die Hypotenuse eines rechtwinkligen Dreiecks mit den Katheten in x- und y-Richtung. Daher ist x = r · cos θ und y = r · sin θ. Am Einheitskreis gelten die Formeln für jeden Winkel. Es ist wie bei einer Wegbeschreibung: „Dreh dich um θ und geh r Schritte.“

**Warum sieht die Kardioide wie ein Herz aus?** Wegen cos(−θ) = cos θ gehört zu den Winkeln θ und −θ derselbe Abstand: Die Kurve ist spiegelsymmetrisch zur x-Achse. Von θ = 0° bis 180° schrumpft r beim gezeichneten Herz von 1 auf 0, die obere Hälfte läuft also in den Ursprung. Kurz vor 180° zeigt der Zeiger fast genau nach links. Deshalb kommt die obere Hälfte entlang der x-Achse an, ebenso ihr Spiegelbild von unten. Beide berühren dort dieselbe Gerade und laufen nicht glatt ineinander über, sondern kehren um: Es entsteht eine Spitze.

**Negatives r** heißt: r Schritte rückwärts. Setzt du −r ein, wechseln x und y beide das Vorzeichen. Das ist der Punkt, den man auch mit +r in der Richtung θ + 180° erreicht.

**Gleicher Windungsabstand.** Bei der Spirale ist r = c · θ, mit θ im Bogenmaß und c = 1/(4π). Eine volle Umdrehung vergrößert θ um 2π, also r um c · 2π = 0,5, egal wo du startest. Bei der [[logarithmische_spirale|logarithmischen Spirale]] wird r dagegen mit einem festen Faktor malgenommen, deshalb wachsen dort die Abstände.

**Ein Blatt der Rose** beginnt bei r = 0, erreicht |r| = 1 und kehrt zu r = 0 zurück. Zwischen zwei Nullstellen von cos(kθ) liegen 180°/k. In einer vollen Umdrehung wird also 2k-mal ein Blatt gezeichnet. Die Frage ist nur, ob dabei **neue** Blätter entstehen.

**Ungerades k:** Erhöhe θ um 180°. Dann wächst kθ um k · 180°, eine ungerade Zahl von halben Drehungen, und der [[kosinus|Kosinus]] wechselt sein Vorzeichen: Aus r wird −r. Gleichzeitig hat sich die Richtung um 180° gedreht. Beides hebt sich auf, du bist wieder im selben Punkt. Die zweite Hälfte zeichnet alles noch einmal: **k Blätter**.

**Gerades k:** Jetzt wächst kθ um ganze Drehungen, r bleibt gleich. Die Richtung ist aber um 180° gedreht, also entsteht der am Ursprung gegenüberliegende Punkt. Nach 180° ist die Kurve noch nicht geschlossen. Dass sich keine zwei der 2k Blätter decken, zeigt die Vertiefung unter der Formel.`,
    zh: `**从 (r; θ) 到 (x | y)。** 指针是一个直角三角形的斜边，两条直角边沿 x 和 y 方向。因此 x = r · cos θ，y = r · sin θ。借助单位圆，这两个公式对任意角都成立。这就像问路：“转过 θ，再走 r 步。”

**心形线为什么像心？** 由于 cos(−θ) = cos θ，角 θ 和 −θ 对应同样的距离：曲线关于 x 轴对称。在画出的心形上，θ 从 0° 到 180° 时 r 从 1 缩小到 0，所以上半部分走进原点。快到 180° 时指针几乎正指向左方。因此上半部分沿着 x 轴到达原点，它在下方的镜像也是如此。两者在那里与同一条直线相切，不是平滑地连过去，而是折返：于是形成尖点。

**负的 r** 表示：倒退 r 步。代入 −r，x 和 y 都变号。这正是在方向 θ + 180° 上用 +r 到达的点。

**圈距相等。** 螺线中 r = c · θ，θ 用弧度，c = 1/(4π)。转一整圈 θ 增加 2π，所以 r 增加 c · 2π = 0.5，从哪里开始都一样。[[logarithmische_spirale]]则不同：r 每圈乘以一个固定倍数，所以圈距越来越大。

**玫瑰线的一片花瓣**从 r = 0 出发，达到 |r| = 1，再回到 r = 0。cos(kθ) 的两个相邻零点相隔 180°/k。所以转一整圈会画 2k 次花瓣。问题只是画出的是不是**新**花瓣。

**k 为奇数：** 把 θ 增加 180°。kθ 增加 k · 180°，即奇数个半圈，[[kosinus]]变号：r 变成 −r。同时方向也转了 180°。两者抵消，你回到同一个点。后半段只是重画一遍：**k 片花瓣**。

**k 为偶数：** 这时 kθ 增加整数圈，r 不变。但方向转了 180°，得到的是关于原点对称的点。所以 180° 时曲线还没有闭合。2k 片花瓣中没有两片重合，见公式下面的深入内容。`,
    en: `**From (r; θ) to (x | y).** The pointer is the hypotenuse of a right triangle whose legs run in the x- and y-directions. Hence x = r · cos θ and y = r · sin θ. With the unit circle the formulas hold for every angle. It is like giving directions: "Turn by θ and walk r steps."

**Why does the cardioid look like a heart?** Since cos(−θ) = cos θ, the angles θ and −θ give the same distance: the curve is mirror-symmetric about the x-axis. From θ = 0° to 180°, r shrinks from 1 to 0 on the drawn heart, so the upper half runs into the origin. Just before 180° the pointer points almost exactly to the left. So the upper half arrives along the x-axis, and so does its mirror image from below. Both touch the same line there and do not pass smoothly into each other but turn back: this makes a sharp point.

**Negative r** means: r steps backwards. If you insert −r, x and y both change sign. That is the point you also reach with +r in the direction θ + 180°.

**Equal spacing.** For the spiral r = c · θ, with θ in radians and c = 1/(4π). A full turn increases θ by 2π, so r grows by c · 2π = 0.5, wherever you start. In the [[logarithmische_spirale|logarithmic spiral]], by contrast, r is multiplied by a fixed factor, so the gaps grow there.

**A petal of the rose** starts at r = 0, reaches |r| = 1 and returns to r = 0. Neighbouring zeros of cos(kθ) are 180°/k apart. So in one full turn a petal is drawn 2k times. The only question is whether these are **new** petals.

**Odd k:** increase θ by 180°. Then kθ grows by k · 180°, an odd number of half turns, and the [[kosinus|cosine]] changes its sign: r becomes −r. At the same time the direction has turned by 180°. The two cancel, and you are at the same point again. The second half draws everything once more: **k petals**.

**Even k:** now kθ grows by whole turns and r stays the same. But the direction has turned by 180°, so you get the point opposite through the origin. After 180° the curve is not yet closed. That no two of the 2k petals coincide is shown in the extra part below the formula.`
  },
  formula: {
    intro: {
      de: 'Eine Polarkurve ist eine Vorschrift r(θ). Die ersten beiden Formeln rechnen jeden ihrer Punkte in kartesische Koordinaten um, die dritte ist die Rose.',
      zh: '极坐标曲线就是一个规则 r(θ)。前两个公式把它的每个点换算成直角坐标，第三个是玫瑰线。',
      en: 'A polar curve is a rule r(θ). The first two formulas turn each of its points into Cartesian coordinates, the third is the rose.'
    },
    eq: 'x = r · cos θ    y = r · sin θ    r = cos(kθ)',
    read: {
      de: 'x ist r mal Kosinus Theta, y ist r mal Sinus Theta; bei der Rose ist r der Kosinus von k mal Theta.',
      zh: 'x 等于 r 乘余弦 θ，y 等于 r 乘正弦 θ；玫瑰线中 r 等于 k 倍 θ 的余弦。',
      en: 'x equals r times cosine theta, y equals r times sine theta; for the rose, r is the cosine of k times theta.'
    },
    symbols: [
      ['r', { de: 'Abstand vom Ursprung entlang der Richtung θ; negativ heißt Gegenrichtung', zh: '沿方向 θ 到原点的距离；负值表示反方向', en: 'distance from the origin along the direction θ; negative means the opposite way' }],
      ['θ', { de: 'Winkel zur positiven x-Achse, gegen den Uhrzeigersinn', zh: '与 x 轴正方向的夹角，逆时针为正', en: 'angle to the positive x-axis, anticlockwise' }],
      ['k', { de: 'natürliche Zahl, bestimmt die Zahl der Blätter', zh: '正整数，决定花瓣数', en: 'positive whole number, sets the number of petals' }],
      ['x, y', { de: 'kartesische Koordinaten des Punktes', zh: '该点的直角坐标', en: 'Cartesian coordinates of the point' }]
    ],
    example: {
      de: `Ein Punkt der Rose mit k = 2 bei θ = 60°:

r = cos 120° = −0,5
x = −0,5 · cos 60° = −0,25
y = −0,5 · sin 60° ≈ −0,43

Der Punkt **(−0,25 | −0,43)** liegt links unten, obwohl der Winkel 60° nach rechts oben zeigt.`,
      zh: `k = 2 的玫瑰线上 θ = 60° 的点：

r = cos 120° = −0.5
x = −0.5 · cos 60° = −0.25
y = −0.5 · sin 60° ≈ −0.43

点 **(−0.25 | −0.43)** 在左下方，虽然 60° 指向右上方。`,
      en: `A point of the rose with k = 2 at θ = 60°:

r = cos 120° = −0.5
x = −0.5 · cos 60° = −0.25
y = −0.5 · sin 60° ≈ −0.43

The point **(−0.25 | −0.43)** lies at the lower left, although the angle 60° points to the upper right.`
    },
    deeper: {
      de: `**Warum hat ein gerades k wirklich 2k Blätter?** Die Blattspitzen liegen bei θ = m · 180°/k mit r = cos(m · 180°), also abwechselnd 1 und −1 (m = 0 … 2k − 1). Bei ungeradem m dreht sich die Richtung deshalb um 180°. Die Spitze zeigt also in die Richtung m · (k + 1) · 180°/k. Ist k gerade, so haben k + 1 und 2k keinen gemeinsamen Teiler außer 1. Darum liefern die 2k Werte von m lauter verschiedene Richtungen.

**Kartesisch:** Für das gezeichnete Herz gilt 2r = 1 + cos θ. Mal r ergibt 2r² = r + x. Mit r² = x² + y² folgt (2x² + 2y² − x)² = x² + y².

**k = 1:** r = cos θ gibt r² = x, also x² + y² = x. Das ist ein Kreis um (0,5 | 0) mit Radius 0,5: ein einziges „Blatt“.`,
      zh: `**为什么偶数 k 确实有 2k 片花瓣？** 花瓣尖位于 θ = m · 180°/k，此时 r = cos(m · 180°)，即交替为 1 和 −1（m = 0 … 2k − 1）。所以 m 为奇数时方向要转 180°。花瓣尖指向的方向是 m · (k + 1) · 180°/k。若 k 为偶数，则 k + 1 与 2k 除 1 外没有公因数。因此 m 的 2k 个值给出的方向各不相同。

**直角坐标形式：** 画出的心形满足 2r = 1 + cos θ。两边乘 r 得 2r² = r + x。利用 r² = x² + y² 得 (2x² + 2y² − x)² = x² + y²。

**k = 1：** r = cos θ 给出 r² = x，即 x² + y² = x。这是圆心 (0.5 | 0)、半径 0.5 的圆：只有一片“花瓣”。`,
      en: `**Why does an even k really give 2k petals?** The petal tips are at θ = m · 180°/k with r = cos(m · 180°), that is, alternately 1 and −1 (m = 0 … 2k − 1). So for odd m the direction turns by 180°. The tip therefore points in the direction m · (k + 1) · 180°/k. If k is even, k + 1 and 2k have no common divisor other than 1. So the 2k values of m give 2k different directions.

**Cartesian form:** the drawn heart satisfies 2r = 1 + cos θ. Multiplying by r gives 2r² = r + x. With r² = x² + y² it follows that (2x² + 2y² − x)² = x² + y².

**k = 1:** r = cos θ gives r² = x, so x² + y² = x. This is a circle about (0.5 | 0) with radius 0.5: a single "petal".`
    }
  },
  mistakes: [
    {
      claim: { de: '„Ein negatives r gibt es nicht, ein Abstand ist nie negativ.“', zh: '“负的 r 不存在，距离不可能是负的。”', en: '"There is no negative r, a distance is never negative."' },
      fix: {
        de: 'Als Koordinate darf r negativ sein. Es sagt dann: Geh |r| weit **entgegen** der Richtung θ. Der Abstand vom Ursprung ist |r|. Ließe man die Stücke mit negativem r weg, hätte die Rose mit k = 2 nur 2 Blätter.',
        zh: '作为坐标，r 可以为负。它表示：**沿与** θ **相反**的方向走 |r|。到原点的距离是 |r|。如果去掉 r 为负的部分，k = 2 的玫瑰线就只有 2 片花瓣。',
        en: 'As a coordinate, r may be negative. It then says: go a length |r| **against** the direction θ. The distance from the origin is |r|. If you left out the parts with negative r, the rose with k = 2 would have only 2 petals.'
      }
    },
    {
      claim: { de: '„r = cos(kθ) hat immer k Blätter.“', zh: '“r = cos(kθ) 总是有 k 片花瓣。”', en: '"r = cos(kθ) always has k petals."' },
      fix: {
        de: 'Nur für ungerades k. Für gerades k sind es 2k. Deshalb gibt es bei dieser Rosenform zum Beispiel keine mit 2 oder 6 Blättern.',
        zh: '只有 k 为奇数时如此。k 为偶数时是 2k 片。因此这种玫瑰线里没有 2 片或 6 片花瓣的。',
        en: 'Only for odd k. For even k there are 2k. So among roses of this form there is, for example, none with 2 or 6 petals.'
      }
    },
    {
      claim: { de: '„Zu jedem Punkt gehört genau ein Paar aus r und θ.“', zh: '“每个点只对应唯一的一对 r 和 θ。”', en: '"Every point has exactly one pair r and θ."' },
      fix: {
        de: 'Der Punkt (1 | 0) lässt sich als r = 1, θ = 0° schreiben, aber auch als r = 1, θ = 360° oder r = −1, θ = 180°. Im Ursprung ist sogar jeder Winkel möglich.',
        zh: '点 (1 | 0) 可以写成 r = 1、θ = 0°，也可以写成 r = 1、θ = 360° 或 r = −1、θ = 180°。原点甚至可以取任意角。',
        en: 'The point (1 | 0) can be written as r = 1, θ = 0°, but also as r = 1, θ = 360° or r = −1, θ = 180°. At the origin every angle is possible.'
      }
    },
    {
      claim: { de: '„Für die Spirale r = θ/(4π) kann ich θ in Grad einsetzen.“', zh: '“螺线 r = θ/(4π) 中可以直接代入角度数。”', en: '"In the spiral r = θ/(4π) I can insert θ in degrees."' },
      fix: {
        de: 'Hier muss θ im Bogenmaß stehen. Eine Umdrehung ist 2π, also r = 2π/(4π) = 0,5. Mit 360 käme ein viel zu großer Wert heraus.',
        zh: '这里 θ 必须用弧度。一圈是 2π，所以 r = 2π/(4π) = 0.5。代入 360 会得到大得多的值。',
        en: 'Here θ must be in radians. One turn is 2π, so r = 2π/(4π) = 0.5. Inserting 360 would give a far too large value.'
      }
    }
  ],
  life: {
    de: `„Richtung und Abstand“ ist oft die natürlichste Beschreibung. Ein Rundsicht-Radar misst, in welcher Richtung und wie weit entfernt ein Schiff ist, und trägt es so auf dem Schirm ein.

Die Kardioide begegnet dir in der Tontechnik: Ein ideales **Nierenmikrofon** hat eine Empfindlichkeit proportional zu 1 + cos θ. Von vorn (θ = 0°) ist sie am größten, von hinten (θ = 180°) null. „Niere“ ist dort der Name für diese Kurve.

Die archimedische Spirale findest du näherungsweise bei einem aufgerollten Band: Jede Lage trägt ungefähr dieselbe Dicke zum Radius bei.

Dieselbe Denkweise hilft überall, wo sich etwas um einen Mittelpunkt dreht.

In der nächsten Lektion **Nullstellen und Vielfachheit: Land und Wasser** kehrst du zu x und y zurück und liest am Funktionsterm ab, wo ein Graph die Achse trifft.`,
    zh: `“方向加距离”常常是最自然的描述方式。环视雷达测出一艘船在什么方向、有多远，并照此标在屏幕上。

心形线出现在音响技术中：理想的**心形指向话筒**，灵敏度与 1 + cos θ 成正比。正前方（θ = 0°）最大，正后方（θ = 180°）为零。话筒的“心形指向”说的就是这条曲线。

卷起来的带子近似是阿基米德螺线：每一层给半径增加大致相同的厚度。

凡是有东西绕中心转动的地方，这种思路都很有用。

在下一课**零点与重数：陆地与海水**中，你会回到 x 和 y，从函数式读出图像在哪里碰到坐标轴。`,
    en: `"Direction and distance" is often the most natural description. An all-round radar measures in which direction and how far away a ship is, and plots it on the screen in this way.

You meet the cardioid in sound engineering: an ideal **cardioid microphone** has a sensitivity proportional to 1 + cos θ. It is greatest from the front (θ = 0°) and zero from behind (θ = 180°). The microphone is named after this curve.

You find the Archimedean spiral approximately in a rolled-up tape: each layer adds roughly the same thickness to the radius.

The same way of thinking helps wherever something turns about a centre.

In the next lesson, **Zeros and multiplicity: land and water**, you return to x and y and read off from the term where a graph meets the axis.`
  },
  quiz: [
    {
      q: { de: 'Wo liegt der Punkt der Kurve r = cos(2θ) bei θ = 90°?', zh: '曲线 r = cos(2θ) 上 θ = 90° 的点在哪里？', en: 'Where is the point of the curve r = cos(2θ) at θ = 90°?' },
      options: [
        { de: 'bei (0 | −1)', zh: '(0 | −1)', en: 'at (0 | −1)' },
        { de: 'bei (0 | 1)', zh: '(0 | 1)', en: 'at (0 | 1)' },
        { de: 'bei (−1 | 0)', zh: '(−1 | 0)', en: 'at (−1 | 0)' }
      ],
      answer: 0,
      explain: { de: 'r = cos 180° = −1. Also geht man 1 weit entgegen der Richtung 90°, das heißt nach unten.', zh: 'r = cos 180° = −1。所以沿 90° 的反方向走 1，即向下。', en: 'r = cos 180° = −1. So you go 1 against the direction 90°, that is, downwards.' }
    },
    {
      q: { de: 'Für die Spirale r = θ/(4π) (θ im Bogenmaß, θ ≥ 0): Welchen Abstand haben zwei benachbarte Windungen, gemessen auf einem Strahl vom Ursprung?', zh: '对螺线 r = θ/(4π)（θ 用弧度，θ ≥ 0）：沿从原点出发的一条射线量，相邻两圈相距多少？', en: 'For the spiral r = θ/(4π) (θ in radians, θ ≥ 0): how far apart are two neighbouring turns, measured along a ray from the origin?' },
      options: [
        { de: '0,5', zh: '0.5', en: '0.5' },
        { de: '1', zh: '1', en: '1' },
        { de: 'Der Abstand wird nach außen immer größer.', zh: '越向外间距越大。', en: 'The gap keeps growing outwards.' }
      ],
      answer: 0,
      explain: { de: 'Eine Umdrehung vergrößert θ um 2π, also r um 2π/(4π) = 0,5, unabhängig von θ.', zh: '转一圈 θ 增加 2π，r 增加 2π/(4π) = 0.5，与 θ 无关。', en: 'One turn increases θ by 2π, so r by 2π/(4π) = 0.5, independently of θ.' }
    },
    {
      q: { de: 'Wie viele Blätter hat r = cos(7θ)?', zh: 'r = cos(7θ) 有几片花瓣？', en: 'How many petals does r = cos(7θ) have?' },
      options: [
        { de: '7', zh: '7', en: '7' },
        { de: '14', zh: '14', en: '14' },
        { de: '3', zh: '3', en: '3' }
      ],
      answer: 0,
      explain: { de: '7 ist ungerade. Die Blätter mit negativem r decken sich mit den anderen, es bleiben 7.', zh: '7 是奇数。负 r 画出的花瓣与其他花瓣重合，剩下 7 片。', en: '7 is odd. The petals with negative r coincide with the others, so 7 remain.' }
    }
  ],
  ledger: [
    { v: 1, calc: () => (1 + Math.cos(0)) / 2, note: 'drawn cardioid at 0°' },
    { v: 0.5, calc: () => (1 + Math.cos(Math.PI / 2)) / 2, note: 'drawn cardioid at 90°' },
    { v: 0, calc: () => (1 + Math.cos(Math.PI)) / 2, note: 'drawn cardioid at 180°' },
    { v: 0.5, calc: () => 2 * Math.PI / (4 * Math.PI), note: 'spiral after one turn / spacing' },
    { v: 1, calc: () => 4 * Math.PI / (4 * Math.PI), note: 'spiral after two turns' },
    { v: -0.5, calc: () => Math.round(Math.cos(2 * Math.PI / 3) * 100) / 100, note: 'r at 60°, k=2' },
    { v: -1, calc: () => Math.cos(Math.PI), note: 'r at 90°, k=2' },
    { v: 4, calc: () => 2 * 2, note: 'petals k=2' },
    { v: -0.25, calc: () => -0.5 * Math.cos(Math.PI / 3), note: 'example x' },
    { v: -0.43, calc: () => Math.round(-0.5 * Math.sin(Math.PI / 3) * 100) / 100, note: 'example y' }
  ]
});
