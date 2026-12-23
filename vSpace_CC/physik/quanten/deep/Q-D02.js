/* Q-D02 · Wissen: Elektronenbeugung / 电子衍射 / Electron diffraction */
Lab.deep({
  id: 'Q-D02',
  lead: {
    de: 'Elektronen, die man sonst als kleine Teilchen kennt, lassen sich wie eine Welle beugen. Zu jedem Teilchen mit dem [[impuls|Impuls]] p gehört die [[de_broglie]] **λ = h / p**: je größer der Impuls, desto kürzer die [[wellenlaenge|Wellenlänge]].',
    zh: '电子通常被看作小粒子，却能像波一样发生衍射。每个[[impuls]]为 p 的粒子都有一个[[de_broglie]] **λ = h / p**：动量越大，[[wellenlaenge]]越短。',
    en: 'Electrons, which we usually think of as small particles, can be diffracted like a wave. Every particle with the [[impuls]] p has a [[de_broglie]] **λ = h / p**: the larger the momentum, the shorter the [[wellenlaenge]].'
  },
  seen: {
    de: `Du hast eine Elektronenbeugungsröhre gesehen: Elektronen werden mit der Spannung U beschleunigt, durchqueren eine dünne Graphitfolie und treffen auf den Leuchtschirm im Abstand L = 13,5 cm. Schon bei U = 4,0 kV zeigt der Schirm in der Mitte einen Fleck und darum zwei leuchtende Ringe, der äußere ist schwächer. Zuerst solltest du vermuten, wie solche Ringe entstehen.

Dann hast du den gelben, gestrichelten Messkreis genau auf den **inneren Ring** gelegt und den Durchmesser D mit „Messwert eintragen“ in die Messtabelle übernommen, einmal bei 3,0 kV und einmal bei 6,0 kV. Liegt der Kreis genau, steht dort:

<table><tr><th>U</th><th>D</th><th>λ aus dem Ring</th><th>λ = h / √(2 m e U)</th></tr><tr><td>3,0 kV</td><td>28,5 mm</td><td>22,4 pm</td><td>22,4 pm</td></tr><tr><td>6,0 kV</td><td>20,1 mm</td><td>15,8 pm</td><td>15,8 pm</td></tr></table>

Bei doppelter Spannung ist der Ring also **kleiner**, aber nicht halb so groß. Die dritte Spalte stammt allein aus der Geometrie des Rings, die vierte allein aus der Spannung. Dass beide übereinstimmen, ist der eigentliche Befund. (1 pm = 10⁻¹² m.)

Zuletzt hast du überlegt, was Protonen mit derselben Geschwindigkeit ergeben würden: eine etwa 1836-mal kleinere Wellenlänge.`,
    zh: `你看到了一支电子衍射管：电子被电压 U 加速，穿过一片薄石墨膜，打在距离 L = 13.5 cm 的荧光屏上。在 U = 4.0 kV 时，屏上中央就有一个亮斑，周围是两个发光的圆环，外环较暗。你首先要猜一猜这样的圆环是怎样形成的。

然后你把黄色的虚线测量圆准确地放到**内环**上，用“记录测量值”把直径 D 记进测量记录，3.0 kV 和 6.0 kV 各一次。如果圆放得准，表中显示：

<table><tr><th>U</th><th>D</th><th>由圆环得到的 λ</th><th>λ = h / √(2 m e U)</th></tr><tr><td>3.0 kV</td><td>28.5 mm</td><td>22.4 pm</td><td>22.4 pm</td></tr><tr><td>6.0 kV</td><td>20.1 mm</td><td>15.8 pm</td><td>15.8 pm</td></tr></table>

可见电压加倍后圆环变**小**了，但并没有小到一半。第三列只来自圆环的几何尺寸，第四列只来自电压。两者一致，这才是真正的发现。（1 pm = 10⁻¹² m。）

最后你考虑了速度相同的质子会怎样：波长大约小到 1/1836。`,
    en: `You saw an electron diffraction tube: electrons are accelerated by the voltage U, pass through a thin graphite foil and hit the fluorescent screen at a distance L = 13.5 cm. Already at U = 4.0 kV the screen shows a spot in the middle and around it two glowing rings, the outer one fainter. First you had to guess how such rings arise.

Then you laid the yellow dashed measuring circle exactly on the **inner ring** and used "Record the reading" to put the diameter D into the table of readings, once at 3.0 kV and once at 6.0 kV. If the circle sits exactly, the table shows:

<table><tr><th>U</th><th>D</th><th>λ from the ring</th><th>λ = h / √(2 m e U)</th></tr><tr><td>3.0 kV</td><td>28.5 mm</td><td>22.4 pm</td><td>22.4 pm</td></tr><tr><td>6.0 kV</td><td>20.1 mm</td><td>15.8 pm</td><td>15.8 pm</td></tr></table>

So at twice the voltage the ring is **smaller**, but not half as large. The third column comes only from the geometry of the ring, the fourth only from the voltage. That the two agree is the real finding. (1 pm = 10⁻¹² m.)

Finally you considered what protons with the same speed would give: a wavelength about 1836 times smaller.`
  },
  why: {
    de: `Louis de Broglie schlug 1924 vor: Nicht nur Licht hat Wellen- und Teilcheneigenschaften, sondern auch Materie. Man spricht von einer [[materiewelle]].

Die Atome im Graphit sitzen in regelmäßigen Reihen. An benachbarten Reihen wird die Elektronenwelle gestreut. Die Teilwellen überlagern sich ([[interferenz]]). Stell dir die Reihen wie schwache Spiegel vor: Die Welle von der tieferen Reihe läuft einen Umweg. Ist dieser Umweg genau eine Wellenlänge, treffen Wellenberg auf Wellenberg, und die Wellen verstärken sich. Das ist die [[bragg_bedingung]]. In anderen Richtungen löschen sich die vielen Teilwellen fast vollständig aus.

Warum **Ringe** und nicht einzelne Punkte? Die Folie besteht aus sehr vielen winzigen Kristallen, die ganz verschieden gedreht sind. Verstärkung gibt es bei denen, deren Reihen gerade im passenden Winkel θ zum Strahl liegen. Sie lenken alle um denselben Winkel 2θ ab, aber jeder in eine andere Richtung rund um den Strahl. Zusammen ergibt das einen Kegel, und der trifft den Schirm in einem Kreis. Ähnlich ist es beim Regenbogen: Viele Tropfen senden Licht unter demselben Winkel zu dir, und du siehst einen Kreisbogen.

Graphit hat verschiedene Reihenabstände. Der größere, d₁ = 213 pm, gehört zum inneren Ring, der kleinere, d₂ = 123 pm, zum äußeren: Engere Reihen verlangen einen größeren Winkel.

Und warum schrumpfen die Ringe bei höherer Spannung? Die Elektronen werden schneller, ihr Impuls wächst, die Wellenlänge sinkt. Eine kürzere Welle erreicht den Umweg von einer Wellenlänge schon bei einem kleineren Winkel.`,
    zh: `1924 年路易·德布罗意提出：不只是光，物质也同时具有波动性和粒子性。这种波叫做[[materiewelle]]。

石墨里的原子排成整齐的行。电子波在相邻的原子行上发生散射，各部分波互相叠加（[[interferenz]]）。可以把原子行想象成很弱的镜子：来自更深一行的波要多走一段路。当这段路程差正好等于一个波长时，波峰遇上波峰，波就加强。这就是[[bragg_bedingung]]。在其他方向上，大量的部分波几乎完全抵消。

为什么是**圆环**而不是一个个亮点？石墨膜由极多的微小晶体组成，它们的取向各不相同。只有原子行与电子束恰好成合适角度 θ 的晶体才给出加强。它们都把电子偏转同样的角度 2θ，但各自偏向电子束周围的不同方向。合起来就形成一个圆锥面，它与屏相交成一个圆。彩虹与此类似：许多水滴以同一个角度把光送到你眼中，你就看到一段圆弧。

石墨有不同的行间距。较大的 d₁ = 213 pm 对应内环，较小的 d₂ = 123 pm 对应外环：行距越小，需要的角度越大。

为什么电压越高圆环越小？电子更快，动量更大，波长更短。较短的波在较小的角度下就能达到一个波长的路程差。`,
    en: `In 1924 Louis de Broglie proposed that not only light has wave and particle properties, but matter does too. We speak of a [[materiewelle]].

The atoms in graphite sit in regular rows. The electron wave is scattered at neighbouring rows, and the partial waves overlap ([[interferenz]]). Think of the rows as weak mirrors: the wave from the deeper row takes a detour. If this detour is exactly one wavelength, crest meets crest and the waves reinforce each other. This is the [[bragg_bedingung]]. In other directions the many partial waves cancel almost completely.

Why **rings** and not single dots? The foil consists of a great many tiny crystals turned in all sorts of ways. Reinforcement comes from those whose rows lie at just the right angle θ to the beam. They all deflect by the same angle 2θ, but each into a different direction around the beam. Together this gives a cone, and it meets the screen in a circle. The rainbow is similar: many drops send light to you at the same angle, and you see an arc of a circle.

Graphite has different row spacings. The larger one, d₁ = 213 pm, belongs to the inner ring, the smaller one, d₂ = 123 pm, to the outer ring: closer rows demand a larger angle.

And why do the rings shrink at a higher voltage? The electrons get faster, their momentum grows, the wavelength falls. A shorter wave reaches a detour of one wavelength already at a smaller angle.`
  },
  formula: {
    intro: {
      de: 'Die Spannung U gibt jedem Elektron die kinetische Energie e · U. Mit E = p² / (2 m) folgt p = √(2 m e U), also die Wellenlänge. Das gilt klassisch, bei einigen kV ist der relativistische Fehler sehr klein. Unabhängig davon liefert der Ring die Wellenlänge über den Beugungswinkel.',
      zh: '电压 U 使每个电子得到动能 e · U。由 E = p² / (2 m) 得到 p = √(2 m e U)，从而得到波长。这是经典计算，在几 kV 时相对论误差很小。另一方面，不依赖这一点，由圆环的衍射角也能得到波长。',
      en: 'The voltage U gives every electron the kinetic energy e · U. From E = p² / (2 m) follows p = √(2 m e U), and hence the wavelength. This is the classical calculation; at a few kV the relativistic error is very small. Independently of this, the ring gives the wavelength through the diffraction angle.'
    },
    eq: 'λ = h / p = h / √(2 m e U)    2 d sin θ = λ    D = 2 L tan 2θ',
    read: {
      de: 'Lambda gleich h durch p. Zwei d Sinus Theta gleich Lambda. Ringdurchmesser gleich zwei L Tangens zwei Theta.',
      zh: 'λ 等于 h 除以 p。两倍 d 乘以 sin θ 等于 λ。圆环直径等于两倍 L 乘以两倍 θ 的正切。',
      en: 'Lambda equals h over p. Two d sine theta equals lambda. Ring diameter equals two L tangent two theta.'
    },
    symbols: [
      ['λ', { de: 'De-Broglie-Wellenlänge in m', zh: '德布罗意波长，单位 m', en: 'de Broglie wavelength in m' }],
      ['h', { de: 'Plancksches Wirkungsquantum, 6,626 · 10⁻³⁴ J·s', zh: '普朗克常量，6.626 × 10⁻³⁴ J·s', en: 'Planck constant, 6.626 · 10⁻³⁴ J·s' }],
      ['p', { de: 'Impuls des Elektrons in kg·m/s', zh: '电子的动量，单位 kg·m/s', en: 'momentum of the electron in kg·m/s' }],
      ['m, e', { de: 'Masse (9,109 · 10⁻³¹ kg) und Ladungsbetrag (1,602 · 10⁻¹⁹ C) des Elektrons', zh: '电子的质量（9.109 × 10⁻³¹ kg）和电荷量（1.602 × 10⁻¹⁹ C）', en: 'mass (9.109 · 10⁻³¹ kg) and size of the charge (1.602 · 10⁻¹⁹ C) of the electron' }],
      ['U', { de: 'Beschleunigungsspannung in V', zh: '加速电压，单位 V', en: 'accelerating voltage in V' }],
      ['d', { de: 'Abstand der Atomreihen in m', zh: '原子行的间距，单位 m', en: 'spacing of the rows of atoms in m' }],
      ['θ', { de: 'Winkel zwischen Strahl und Atomreihen; abgelenkt wird um 2θ', zh: '电子束与原子行之间的夹角；偏转角是 2θ', en: 'angle between beam and rows of atoms; the deflection is 2θ' }],
      ['D, L', { de: 'Ringdurchmesser und Abstand Folie–Schirm in m', zh: '圆环直径和石墨膜到屏的距离，单位 m', en: 'ring diameter and distance from foil to screen in m' }]
    ],
    example: {
      de: `**Aus der Spannung** (U = 3000 V):

p = √(2 · 9,109 · 10⁻³¹ kg · 1,602 · 10⁻¹⁹ C · 3000 V) = 2,96 · 10⁻²³ kg·m/s

λ = 6,626 · 10⁻³⁴ J·s / p = 2,24 · 10⁻¹¹ m = **22,4 pm**

**Aus dem Ring** (D = 28,5 mm, L = 135 mm, d₁ = 213 pm):

tan 2θ = D / (2 L) = 28,5 / 270 = 0,1056, also θ = 3,01°

λ = 2 · 213 pm · sin 3,01° = **22,4 pm**

Beide Wege treffen sich. Grünes Licht (550 nm) hat eine rund 25 000-mal so große Wellenlänge.`,
      zh: `**由电压计算**（U = 3000 V）：

p = √(2 × 9.109 × 10⁻³¹ kg × 1.602 × 10⁻¹⁹ C × 3000 V) = 2.96 × 10⁻²³ kg·m/s

λ = 6.626 × 10⁻³⁴ J·s / p = 2.24 × 10⁻¹¹ m = **22.4 pm**

**由圆环计算**（D = 28.5 mm，L = 135 mm，d₁ = 213 pm）：

tan 2θ = D / (2 L) = 28.5 / 270 = 0.1056，所以 θ = 3.01°

λ = 2 × 213 pm × sin 3.01° = **22.4 pm**

两条途径结果相同。绿光（550 nm）的波长大约是它的 25 000 倍。`,
      en: `**From the voltage** (U = 3000 V):

p = √(2 · 9.109 · 10⁻³¹ kg · 1.602 · 10⁻¹⁹ C · 3000 V) = 2.96 · 10⁻²³ kg·m/s

λ = 6.626 · 10⁻³⁴ J·s / p = 2.24 · 10⁻¹¹ m = **22.4 pm**

**From the ring** (D = 28.5 mm, L = 135 mm, d₁ = 213 pm):

tan 2θ = D / (2 L) = 28.5 / 270 = 0.1056, so θ = 3.01°

λ = 2 · 213 pm · sin 3.01° = **22.4 pm**

The two routes meet. Green light (550 nm) has a wavelength about 25,000 times as long.`
    },
    deeper: {
      de: 'Für kleine Winkel gilt tan 2θ ≈ 2θ und sin θ ≈ θ. Dann ist D ≈ 4 L θ und λ ≈ 2 d θ, also **D ≈ 2 L λ / d**. Der Durchmesser ist damit proportional zu λ und zu 1/√U. Darum wird aus 28,5 mm bei doppelter Spannung ungefähr 28,5 mm / √2 ≈ 20,2 mm; die genaue Rechnung ergibt 20,1 mm.',
      zh: '角度很小时，tan 2θ ≈ 2θ，sin θ ≈ θ。于是 D ≈ 4 L θ，λ ≈ 2 d θ，即 **D ≈ 2 L λ / d**。所以直径与 λ 成正比，也与 1/√U 成正比。因此电压加倍时，28.5 mm 大约变成 28.5 mm / √2 ≈ 20.2 mm；精确计算得 20.1 mm。',
      en: 'For small angles tan 2θ ≈ 2θ and sin θ ≈ θ. Then D ≈ 4 L θ and λ ≈ 2 d θ, so **D ≈ 2 L λ / d**. The diameter is therefore proportional to λ and to 1/√U. That is why at twice the voltage 28.5 mm becomes roughly 28.5 mm / √2 ≈ 20.2 mm; the exact calculation gives 20.1 mm.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelte Spannung halbiert die Wellenlänge.“', zh: '“电压加倍，波长就减半。”', en: '"Twice the voltage halves the wavelength."' },
      fix: {
        de: 'Doppelte Spannung verdoppelt die Energie, der Impuls wächst aber nur um den Faktor √2. Darum sinkt λ von 22,4 pm (3 kV) auf 15,8 pm (6 kV). Zum Halbieren braucht man die vierfache Spannung.',
        zh: '电压加倍使能量加倍，但动量只增大到 √2 倍。所以 λ 从 22.4 pm（3 kV）降到 15.8 pm（6 kV）。要使波长减半，需要四倍的电压。',
        en: 'Twice the voltage doubles the energy, but the momentum grows only by the factor √2. So λ falls from 22.4 pm (3 kV) to 15.8 pm (6 kV). To halve it you need four times the voltage.'
      }
    },
    {
      claim: { de: '„Das Elektron fliegt auf einer Schlangenlinie, und λ ist der Abstand der Bögen.“', zh: '“电子沿着蛇形路线飞行，λ 就是两个弯之间的距离。”', en: '"The electron flies along a wavy path, and λ is the distance between the bends."' },
      fix: {
        de: 'Die Materiewelle ist keine Bahn. Sie bestimmt, mit welcher Wahrscheinlichkeit man das Elektron an welcher Stelle nachweist. Am Schirm kommt es immer als Ganzes an einem Ort an.',
        zh: '物质波不是一条轨道。它决定电子在什么位置被探测到的概率有多大。在屏上，电子总是完整地到达一个位置。',
        en: 'The matter wave is not a path. It determines how likely the electron is to be detected at which place. On the screen it always arrives as a whole at one spot.'
      }
    },
    {
      claim: { de: '„Die Ringe entstehen nur, weil viele Elektronen sich gegenseitig beeinflussen.“', zh: '“圆环只是因为大量电子互相影响才出现的。”', en: '"The rings only arise because many electrons influence one another."' },
      fix: {
        de: 'Dafür braucht es keine anderen Elektronen. In Versuchen, bei denen immer nur ein Elektron unterwegs ist, etwa mit zwei Wegen wie am Doppelspalt, baut sich das Interferenzmuster Punkt für Punkt trotzdem auf.',
        zh: '这并不需要别的电子。在每次只有一个电子飞行的实验中（例如像双缝那样有两条路径），干涉图样仍然一点一点地形成。',
        en: 'No other electrons are needed. In experiments where only one electron is under way at a time, for example with two paths as at a double slit, the interference pattern still builds up dot by dot.'
      }
    }
  ],
  life: {
    de: `**Elektronenmikroskop:** Ein Lichtmikroskop kann Einzelheiten, die viel kleiner als die Lichtwellenlänge sind, normalerweise nicht trennen. Schnelle Elektronen haben Wellenlängen von wenigen pm. Darum erreichen Elektronenmikroskope eine viel höhere Auflösung. Ihre Grenze setzen in der Praxis weniger die Wellenlänge als die Fehler der Elektronenlinsen und bei empfindlichen Proben die Schäden durch den Strahl.

**Materialforschung:** Aus den Beugungsmustern von Elektronen liest man ab, wie die Atome in einem Kristall angeordnet sind.

**Neutronenbeugung:** Auch Neutronen sind Materiewellen. An Forschungsreaktoren untersucht man damit zum Beispiel, wo in einem Kristall die leichten Wasserstoffatome sitzen.

Im nächsten Thema, **Wellenfunktion und Wahrscheinlichkeit**, geht es darum, was eine Materiewelle eigentlich beschreibt und was sie über einzelne Elektronen aussagt.`,
    zh: `**电子显微镜：** 光学显微镜通常无法分辨比光的波长小得多的细节。高速电子的波长只有几 pm，因此电子显微镜的分辨率高得多。在实际中，限制分辨率的主要不是波长，而是电子透镜的像差，对脆弱的样品还有电子束造成的损伤。

**材料研究：** 从电子的衍射图样可以读出晶体中原子是怎样排列的。

**中子衍射：** 中子也是物质波。在研究用反应堆上，人们用它研究例如轻的氢原子位于晶体中的什么位置。

在下一个主题**波函数与概率**中，你将了解物质波究竟描述的是什么，以及它对单个电子说明了什么。`,
    en: `**Electron microscope:** a light microscope normally cannot separate details much smaller than the wavelength of light. Fast electrons have wavelengths of a few pm. So electron microscopes reach a much higher resolution. In practice it is limited less by the wavelength than by the flaws of the electron lenses and, for delicate samples, by the damage the beam does.

**Materials research:** from electron diffraction patterns one reads how the atoms in a crystal are arranged.

**Neutron diffraction:** neutrons are matter waves too. At research reactors they are used, for example, to find where in a crystal the light hydrogen atoms sit.

The next topic, **Wave function and probability**, is about what a matter wave actually describes and what it says about single electrons.`
  },
  quiz: [
    {
      q: { de: 'Beide Ringe stammen bei derselben Spannung aus der ersten Verstärkung (Umweg = eine Wellenlänge). Warum ist der Ring zu d₂ = 123 pm größer als der zu d₁ = 213 pm?', zh: '在同一电压下，两个圆环都来自第一级加强（路程差 = 一个波长）。为什么对应 d₂ = 123 pm 的圆环比对应 d₁ = 213 pm 的大？', en: 'At the same voltage both rings come from the first reinforcement (detour = one wavelength). Why is the ring for d₂ = 123 pm larger than the one for d₁ = 213 pm?' },
      options: [
        { de: 'Bei kleinerem Reihenabstand braucht man für denselben Umweg λ einen größeren Winkel.', zh: '行距较小时，要得到同样的路程差 λ，需要更大的角度。', en: 'With a smaller row spacing a larger angle is needed for the same detour λ.' },
        { de: 'Die Elektronen für diesen Ring sind langsamer.', zh: '形成这个圆环的电子较慢。', en: 'The electrons for this ring are slower.' },
        { de: 'Dieser Ring stammt von Elektronen mit größerer Wellenlänge.', zh: '这个圆环来自波长较长的电子。', en: 'This ring comes from electrons with a longer wavelength.' }
      ],
      answer: 0,
      explain: { de: 'Aus 2 d sin θ = λ folgt sin θ = λ / (2 d). Kleineres d bedeutet größeres θ. Spannung, Geschwindigkeit und λ sind für beide Ringe gleich.', zh: '由 2 d sin θ = λ 得 sin θ = λ / (2 d)。d 越小，θ 越大。两个圆环对应的电压、速度和 λ 都相同。', en: 'From 2 d sin θ = λ follows sin θ = λ / (2 d). A smaller d means a larger θ. Voltage, speed and λ are the same for both rings.' }
    },
    {
      q: { de: 'Ein Elektron und ein Proton haben denselben **Impuls**. Wie verhalten sich ihre De-Broglie-Wellenlängen?', zh: '一个电子和一个质子的**动量**相同。它们的德布罗意波长关系如何？', en: 'An electron and a proton have the same **momentum**. How do their de Broglie wavelengths compare?' },
      options: [
        { de: 'Sie sind gleich.', zh: '相等。', en: 'They are equal.' },
        { de: 'Die des Elektrons ist etwa 1836-mal größer.', zh: '电子的约为质子的 1836 倍。', en: 'The electron’s is about 1836 times larger.' },
        { de: 'Die des Protons ist etwa 1836-mal größer.', zh: '质子的约为电子的 1836 倍。', en: 'The proton’s is about 1836 times larger.' }
      ],
      answer: 0,
      explain: { de: 'In λ = h / p kommt nur der Impuls vor. Die Masse spielt erst eine Rolle, wenn man wie im Experiment die Geschwindigkeit oder die Spannung vorgibt.', zh: 'λ = h / p 中只出现动量。只有像实验中那样给定速度或电压时，质量才起作用。', en: 'Only the momentum appears in λ = h / p. The mass matters only when the speed or the voltage is given, as in the experiment.' }
    },
    {
      q: { de: 'Warum entstehen auf dem Schirm Ringe und nicht nur einzelne helle Punkte?', zh: '为什么屏上出现的是圆环，而不只是几个孤立的亮点？', en: 'Why do rings appear on the screen and not just single bright dots?' },
      options: [
        { de: 'Die Folie enthält sehr viele kleine Kristalle, die um den Strahl herum in allen Richtungen gedreht sind.', zh: '石墨膜里有大量小晶体，它们绕电子束朝各个方向旋转排列。', en: 'The foil contains a great many small crystals turned in all directions around the beam.' },
        { de: 'Der Leuchtschirm ist rund.', zh: '荧光屏是圆的。', en: 'The fluorescent screen is round.' },
        { de: 'Die Elektronen kreisen nach der Folie um die Strahlachse.', zh: '电子穿过石墨膜后绕束轴做圆周运动。', en: 'After the foil the electrons circle around the beam axis.' }
      ],
      answer: 0,
      explain: { de: 'Alle passend liegenden Kristalle lenken um denselben Winkel ab, aber nach verschiedenen Seiten. So entsteht ein Kegel und auf dem Schirm ein Kreis.', zh: '所有取向合适的晶体都使电子偏转同样的角度，但偏向不同的侧面。于是形成一个圆锥面，在屏上就是一个圆。', en: 'All suitably placed crystals deflect by the same angle, but to different sides. This gives a cone and on the screen a circle.' }
    }
  ],
  ledger: [
    { v: 13.5, calc: () => 135 / 10, note: 'L in cm' },
    { v: 28.5, calc: () => 270 * Math.tan(2 * Math.asin(6.62607e-34 / Math.sqrt(2 * 9.10938e-31 * 1.602177e-19 * 3000) * 1e12 / 426)), note: 'D1 at 3 kV in mm' },
    { v: 20.1, calc: () => 270 * Math.tan(2 * Math.asin(6.62607e-34 / Math.sqrt(2 * 9.10938e-31 * 1.602177e-19 * 6000) * 1e12 / 426)), note: 'D1 at 6 kV in mm' },
    { v: 22.4, calc: () => 6.62607e-34 / Math.sqrt(2 * 9.10938e-31 * 1.602177e-19 * 3000) * 1e12, note: 'λ at 3 kV in pm' },
    { v: 15.8, calc: () => 6.62607e-34 / Math.sqrt(2 * 9.10938e-31 * 1.602177e-19 * 6000) * 1e12, note: 'λ at 6 kV in pm' },
    { v: 1836, calc: () => Math.round(1.67262e-27 / 9.10938e-31), note: 'proton/electron mass' },
    { v: 2.96, calc: () => Math.sqrt(2 * 9.109e-31 * 1.602e-19 * 3000) * 1e23, note: 'p at 3 kV in 1e-23' },
    { v: 2.24, calc: () => 6.626e-34 / Math.sqrt(2 * 9.109e-31 * 1.602e-19 * 3000) * 1e11, note: 'λ in 1e-11 m' },
    { v: 270, calc: () => 2 * 135, note: '2 L in mm' },
    { v: 0.1056, calc: () => 28.5 / 270, note: 'tan 2θ' },
    { v: 3.01, calc: () => Math.atan(28.5 / 270) / 2 * 180 / Math.PI, note: 'θ in degrees' },
    { v: 25000, calc: () => Math.round(550000 / 22.39 / 1000) * 1000, note: '550 nm / 22.4 pm' },
    { v: 20.2, calc: () => 28.5 / Math.SQRT2, note: 'small-angle estimate' }
  ]
});
