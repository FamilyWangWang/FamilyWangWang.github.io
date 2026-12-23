/* Q-D08 · Wissen: Das Elektron im Kasten / 势阱中的电子 / The electron in a box */
Lab.deep({
  id: 'Q-D08',
  lead: {
    de: 'Ein zwischen zwei unendlich hohen Wänden eingesperrtes Elektron kann nicht jede beliebige Energie haben. In den Kasten passen nur bestimmte [[stehende_welle|stehende Wellen]], und zu jeder gehört genau eine Energie. Je enger der Kasten ist, desto höher liegen diese Energien.',
    zh: '被关在两堵无限高的墙之间的电子，不能具有任意的能量。势阱中只放得下某些[[stehende_welle]]，每一种驻波对应一个确定的能量。势阱越窄，这些能量就越高。',
    en: 'An electron trapped between two infinitely high walls cannot have just any energy. Only certain [[stehende_welle|standing waves]] fit into the box, and each of them has exactly one energy. The narrower the box, the higher these energies lie.'
  },
  seen: {
    de: `Am Anfang stand der Kasten mit der Breite L = 0,6 nm und dem Zustand n = 1. Oben war die [[wellenfunktion]] ψ als Linie zu sehen: ein einziger Bogen, der an beiden Wänden auf null geht. Darunter zeigte die gefüllte Fläche |ψ|², und ganz unten lagen 60 Punkte: die Orte aus 60 Messungen. Sie häufen sich in der Mitte.

Danach hast du mit n die angeregten Zustände 2 und 3 eingestellt. Bei n = 2 wechselt ψ in der Mitte das Vorzeichen (blau und rot), und um die Mitte herum liegt fast kein Punkt. Im Diagramm der Energieniveaus rückt die rote Linie nach oben:

<table><tr><th>n</th><th>Knoten im Innern</th><th>E bei L = 0,6 nm</th></tr><tr><td>1</td><td>0</td><td>1,04 eV</td></tr><tr><td>2</td><td>1</td><td>4,18 eV</td></tr><tr><td>3</td><td>2</td><td>9,40 eV</td></tr></table>

Dann solltest du vorhersagen, was beim Halbieren des Kastens passiert, und hast L auf 0,3 nm gestellt. Statt 1,04 eV zeigte die Anzeige für den [[grundzustand]] nun 4,18 eV, also das Vierfache.`,
    zh: `开始时势阱宽 L = 0.6 nm，处于 n = 1 的状态。上方的曲线是[[wellenfunktion]] ψ：只有一个拱形，在两堵墙处降为零。下面的填充面积表示 |ψ|²，最下面有 60 个点，即 60 次测量得到的位置。它们集中在中间。

接着你用 n 调出了激发态 2 和 3。n = 2 时，ψ 在中间变号（蓝色和红色），中间附近几乎没有点。在能级图中，红线向上移动：

<table><tr><th>n</th><th>内部节点数</th><th>L = 0.6 nm 时的 E</th></tr><tr><td>1</td><td>0</td><td>1.04 eV</td></tr><tr><td>2</td><td>1</td><td>4.18 eV</td></tr><tr><td>3</td><td>2</td><td>9.40 eV</td></tr></table>

然后你要预测势阱减半会发生什么，并把 L 调到 0.3 nm。[[grundzustand]]的读数由 1.04 eV 变为 4.18 eV，即四倍。`,
    en: `At the start the box had the width L = 0.6 nm and was in the state n = 1. At the top the [[wellenfunktion]] ψ was drawn as a line: a single arch that drops to zero at both walls. Below it the filled area showed |ψ|², and at the very bottom lay 60 dots: the places from 60 measurements. They crowd towards the middle.

Then you used n to set the excited states 2 and 3. For n = 2, ψ changes sign in the middle (blue and red), and there is hardly any dot around the middle. In the diagram of energy levels the red line moves up:

<table><tr><th>n</th><th>nodes inside</th><th>E at L = 0.6 nm</th></tr><tr><td>1</td><td>0</td><td>1.04 eV</td></tr><tr><td>2</td><td>1</td><td>4.18 eV</td></tr><tr><td>3</td><td>2</td><td>9.40 eV</td></tr></table>

After that you had to predict what happens when the box is halved, and you set L to 0.3 nm. Instead of 1.04 eV the readout now showed 4.18 eV for the [[grundzustand]], that is four times as much.`
  },
  why: {
    de: `Zu jedem Elektron gehört eine Welle. Ihr Betragsquadrat |ψ|² sagt, wie wahrscheinlich man das Elektron an welcher Stelle findet. Hinter unendlich hohen Wänden kann es nie sein, dort ist ψ = 0. Weil ψ keine Sprünge macht, muss die Welle auch **an** den Wänden null sein.

Vergleiche das mit einer Gitarrensaite, die an beiden Enden festgeklemmt ist. Sie kann nur so schwingen, dass an den Enden Ruhe herrscht: mit einem Bauch, mit zwei Bäuchen, mit drei und so weiter. Ein „anderthalbfacher“ Bauch passt nicht. Im Kasten ist es genauso: Es müssen genau n halbe [[wellenlaenge|Wellenlängen]] auf die Breite L passen, also n · λ/2 = L.

Nun kommt die [[de_broglie]] ins Spiel: Eine kurze Welle bedeutet einen großen [[impuls|Impuls]], p = h/λ. Ein großer Impuls bedeutet eine große Bewegungsenergie. (Gemeint ist der Betrag des Impulses: Die stehende Welle besteht aus zwei Wellen, die gegeneinander laufen.) Im Inneren des Kastens wirkt keine Kraft. Setzt man die Lageenergie dort gleich null, ist die ganze Energie Bewegungsenergie. Mehr Bäuche heißt kürzere Wellen und deshalb mehr Energie. Weil n nur ganze Zahlen annimmt, gibt es auch nur einzelne [[energieniveau|Energieniveaus]]: Die Energie ist **gequantelt**.

Macht man den Kasten schmaler, wird jede passende Welle zusammengedrückt. Halbe Breite bedeutet halbe Wellenlänge, doppelten Impuls und wegen E = p²/(2m) die vierfache Energie.

Null kann die Energie nicht werden. Dafür müsste die Welle unendlich lang sein, und eine solche passt in keinen Kasten. Das passt zur [[unschaerferelation|Unschärferelation]]: Wer auf einen kleinen Bereich eingesperrt ist, kann keinen genau bestimmten Impuls null haben.

Die unendlich hohen Wände sind eine Idealisierung. Bei Wänden endlicher Höhe reicht die Welle ein Stück in die Wand hinein. Die Energien liegen dann tiefer, und nur endlich viele Zustände bleiben im Kasten gebunden.`,
    zh: `每个电子都对应一个波。它的模方 |ψ|² 表示在各个位置找到电子的可能性有多大。电子绝不会出现在无限高的墙后面，那里 ψ = 0。由于 ψ 不会发生突跳，波在墙**处**也必须为零。

可以和两端固定的吉他弦作比较。它的振动方式必须使两端保持静止：一个波腹、两个波腹、三个波腹，依此类推。“一个半”波腹是放不进去的。势阱中也一样：宽度 L 内必须恰好放下 n 个半[[wellenlaenge]]，即 n · λ/2 = L。

这时用到[[de_broglie]]：波长短意味着[[impuls]]大，p = h/λ。动量大意味着动能大。（这里指的是动量的大小：驻波由两列相向传播的波组成。）势阱内部没有力作用。把那里的势能取为零，全部能量就都是动能。波腹越多，波长越短，能量就越大。由于 n 只能取整数，[[energieniveau]]也只能是一个个分立的值：能量是**量子化**的。

把势阱变窄，每个放得下的波都被压缩。宽度减半意味着波长减半、动量加倍，再由 E = p²/(2m) 可知能量变为四倍。

能量不可能为零。那样波长必须无限长，而这样的波放不进任何势阱。这与[[unschaerferelation]]相符：被限制在很小范围内的粒子，其动量不可能确定地等于零。

无限高的墙是一种理想化。如果墙的高度有限，波会伸进墙里一小段。这时能量较低，而且只有有限个状态能束缚在势阱中。`,
    en: `Every electron has a wave that goes with it. Its squared magnitude |ψ|² says how likely you are to find the electron at which place. It can never be behind infinitely high walls, so ψ = 0 there. Since ψ makes no jumps, the wave must also be zero **at** the walls.

Compare this with a guitar string clamped at both ends. It can only vibrate so that the ends stay at rest: with one antinode, with two, with three and so on. "One and a half" antinodes do not fit. It is the same in the box: exactly n half [[wellenlaenge|wavelengths]] must fit into the width L, so n · λ/2 = L.

Now the [[de_broglie]] comes in: a short wave means a large [[impuls|momentum]], p = h/λ. A large momentum means a large kinetic energy. (What is meant is the magnitude of the momentum: the standing wave consists of two waves running in opposite directions.) No force acts inside the box. If the potential energy there is set to zero, all the energy is kinetic energy. More antinodes means shorter waves and therefore more energy. Because n takes only whole numbers, there are only separate [[energieniveau|energy levels]]: the energy is **quantised**.

If you make the box narrower, every wave that fits is squeezed. Half the width means half the wavelength, twice the momentum and, because of E = p²/(2m), four times the energy.

The energy cannot become zero. For that the wave would have to be infinitely long, and such a wave fits into no box. This agrees with the [[unschaerferelation|uncertainty principle]]: something confined to a small region cannot have a sharply defined momentum of zero.

Infinitely high walls are an idealisation. With walls of finite height the wave reaches a little way into the wall. The energies then lie lower, and only a finite number of states stay bound in the box.`
  },
  formula: {
    intro: {
      de: 'Drei Schritte führen zum Ergebnis: Die Welle muss passen (λ = 2L/n), aus der Wellenlänge folgt der Impuls (p = h/λ = n h/(2L)), und aus dem Impuls folgt die Energie E = p²/(2m).',
      zh: '三步得到结果：波必须放得下（λ = 2L/n）；由波长得动量（p = h/λ = n h/(2L)）；再由动量得能量 E = p²/(2m)。',
      en: 'Three steps lead to the result: the wave must fit (λ = 2L/n), the wavelength gives the momentum (p = h/λ = n h/(2L)), and the momentum gives the energy E = p²/(2m).'
    },
    eq: 'λ = 2 L / n    E_n = n² · h² / (8 m L²)    n = 1, 2, 3, …',
    read: {
      de: 'Lambda gleich zwei L durch n. E n gleich n Quadrat mal h Quadrat durch acht m L Quadrat.',
      zh: 'λ 等于两倍 L 除以 n。E n 等于 n 平方乘 h 平方，除以八 m L 平方。',
      en: 'Lambda equals two L over n. E n equals n squared times h squared over eight m L squared.'
    },
    symbols: [
      ['E_n', { de: 'Energie des Zustands n in J (1 eV = 1,602 · 10⁻¹⁹ J)', zh: '状态 n 的能量，单位 J（1 eV = 1.602 × 10⁻¹⁹ J）', en: 'energy of state n in J (1 eV = 1.602 · 10⁻¹⁹ J)' }],
      ['n', { de: '[[quantenzahl|Quantenzahl]], ganze Zahl ab 1', zh: '[[quantenzahl]]，从 1 开始的整数', en: '[[quantenzahl|quantum number]], a whole number from 1' }],
      ['h', { de: 'Plancksches Wirkungsquantum, 6,626 · 10⁻³⁴ J·s', zh: '普朗克常量，6.626 × 10⁻³⁴ J·s', en: 'Planck constant, 6.626 · 10⁻³⁴ J·s' }],
      ['m', { de: 'Masse des Elektrons, 9,109 · 10⁻³¹ kg', zh: '电子质量，9.109 × 10⁻³¹ kg', en: 'mass of the electron, 9.109 · 10⁻³¹ kg' }],
      ['L', { de: 'Breite des Kastens in m', zh: '势阱宽度，单位 m', en: 'width of the box in m' }],
      ['λ', { de: 'Wellenlänge der stehenden Welle in m', zh: '驻波波长，单位 m', en: 'wavelength of the standing wave in m' }]
    ],
    example: {
      de: `**Grundzustand bei L = 0,6 nm:**

E₁ = (6,626 · 10⁻³⁴ J·s)² / (8 · 9,109 · 10⁻³¹ kg · (0,6 · 10⁻⁹ m)²) = 1,67 · 10⁻¹⁹ J = **1,04 eV**

**Höhere Zustände** gehen ohne neue Rechnung: E₂ = 4 · E₁ = 4,18 eV, E₃ = 9 · E₁ = 9,40 eV (mit ungerundetem E₁ gerechnet).

**Übergang von n = 2 nach n = 1:** Das Elektron gibt 3,13 eV als [[photon|Photon]] ab. Mit λ = h · c / E, wobei h · c ≈ 1240 eV·nm ist, hat das Licht die Wellenlänge 396 nm, am violetten Rand des Sichtbaren.`,
      zh: `**L = 0.6 nm 时的基态：**

E₁ = (6.626 × 10⁻³⁴ J·s)² / (8 × 9.109 × 10⁻³¹ kg × (0.6 × 10⁻⁹ m)²) = 1.67 × 10⁻¹⁹ J = **1.04 eV**

**更高的状态**不必重新计算：E₂ = 4 × E₁ = 4.18 eV，E₃ = 9 × E₁ = 9.40 eV（用未取整的 E₁ 计算）。

**从 n = 2 跃迁到 n = 1：** 电子以一个[[photon]]的形式放出 3.13 eV。由 λ = h · c / E（其中 h · c ≈ 1240 eV·nm），这束光的波长为 396 nm，位于可见光的紫色边缘。`,
      en: `**Ground state at L = 0.6 nm:**

E₁ = (6.626 · 10⁻³⁴ J·s)² / (8 · 9.109 · 10⁻³¹ kg · (0.6 · 10⁻⁹ m)²) = 1.67 · 10⁻¹⁹ J = **1.04 eV**

**Higher states** need no new calculation: E₂ = 4 · E₁ = 4.18 eV, E₃ = 9 · E₁ = 9.40 eV (using the unrounded E₁).

**Transition from n = 2 to n = 1:** the electron gives off 3.13 eV as a [[photon]]. With λ = h · c / E, where h · c ≈ 1240 eV·nm, this light has the wavelength 396 nm, at the violet edge of the visible range.`
    },
    deeper: {
      de: 'Die passenden Wellenfunktionen lauten ψ_n(x) = √(2/L) · sin(n π x / L) für 0 ≤ x ≤ L. Der Faktor √(2/L) sorgt dafür, dass die gesamte Wahrscheinlichkeit, das Elektron irgendwo im Kasten zu finden, gleich 1 ist. ψ_n erfüllt im Kasten die zeitunabhängige Schrödingergleichung −(h²/(8 π² m)) · ψ″ = E · ψ: Zweimaliges Ableiten liefert ψ″ = −(n π / L)² · ψ, und eingesetzt ergibt sich E = n² h² / (8 m L²).',
      zh: '放得下的波函数是 ψ_n(x) = √(2/L) · sin(n π x / L)，0 ≤ x ≤ L。因子 √(2/L) 保证在势阱中某处找到电子的总概率等于 1。在势阱内，ψ_n 满足定态薛定谔方程 −(h²/(8 π² m)) · ψ″ = E · ψ：求两次导数得 ψ″ = −(n π / L)² · ψ，代入即得 E = n² h² / (8 m L²)。',
      en: 'The wave functions that fit are ψ_n(x) = √(2/L) · sin(n π x / L) for 0 ≤ x ≤ L. The factor √(2/L) makes the total probability of finding the electron somewhere in the box equal to 1. Inside the box ψ_n satisfies the time-independent Schrödinger equation −(h²/(8 π² m)) · ψ″ = E · ψ: differentiating twice gives ψ″ = −(n π / L)² · ψ, and inserting this yields E = n² h² / (8 m L²).'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Sinuslinie ist die Bahn, auf der das Elektron durch den Kasten fliegt.“', zh: '“正弦曲线就是电子在势阱中飞行的轨道。”', en: '"The sine curve is the path along which the electron flies through the box."' },
      fix: {
        de: 'Die Höhe der Linie ist keine Position nach oben oder unten, sondern der Wert von ψ an der Stelle x. Der Kasten hat nur eine Richtung. Erst |ψ|² sagt, wo man das Elektron wie wahrscheinlich findet.',
        zh: '曲线的高低并不是上下方向的位置，而是 x 处 ψ 的值。这个势阱只有一个方向。|ψ|² 才说明在哪里找到电子的可能性有多大。',
        en: 'The height of the line is not a position up or down but the value of ψ at the place x. The box has only one direction. It is |ψ|² that says how likely you are to find the electron where.'
      }
    },
    {
      claim: { de: '„Bei n = 2 kommt das Elektron nie von der linken in die rechte Hälfte, weil es die Mitte nicht passieren darf.“', zh: '“n = 2 时电子永远无法从左半边到右半边，因为它不能经过中间。”', en: '"For n = 2 the electron can never get from the left half to the right one, because it may not pass the middle."' },
      fix: {
        de: 'Das setzt voraus, dass es wie eine Kugel auf einer Bahn läuft. In diesem Zustand hat es keine Bahn. Eine einzelne Welle erstreckt sich über beide Hälften, und eine Messung findet das Elektron mit je 50 % links oder rechts.',
        zh: '这种说法假定电子像小球一样沿轨道运动。在这个状态下它并没有轨道。同一个波延伸在两半之中，测量时在左边或右边发现电子的概率各为 50 %。',
        en: 'That assumes it moves like a ball along a path. In this state it has no path. One single wave extends over both halves, and a measurement finds the electron left or right with 50 % each.'
      }
    },
    {
      claim: { de: '„Halb so breiter Kasten, doppelt so große Energie.“', zh: '“势阱宽度减半，能量就加倍。”', en: '"Half as wide a box, twice the energy."' },
      fix: {
        de: 'Doppelt so groß wird nur der Impuls. Die Energie wächst mit p², also auf das Vierfache: von 1,04 eV auf 4,18 eV.',
        zh: '加倍的只是动量。能量随 p² 增长，所以变为四倍：从 1.04 eV 到 4.18 eV。',
        en: 'Only the momentum doubles. The energy grows with p², so it becomes four times as large: from 1.04 eV to 4.18 eV.'
      }
    },
    {
      claim: { de: '„Kühlt man stark genug, bleibt das Elektron mit n = 0 ruhig liegen.“', zh: '“只要冷却得足够低，电子就会以 n = 0 静止不动。”', en: '"If you cool it enough, the electron comes to rest with n = 0."' },
      fix: {
        de: 'Für n = 0 wäre ψ überall null: Dann wäre gar kein Elektron im Kasten. Der tiefste Zustand ist n = 1, und seine Energie lässt sich dem eingesperrten Elektron durch Kühlen nicht entziehen.',
        zh: 'n = 0 时 ψ 处处为零：那就等于势阱里根本没有电子。最低的状态是 n = 1，它的能量无法靠冷却从被关住的电子身上取走。',
        en: 'For n = 0, ψ would be zero everywhere: then there would be no electron in the box at all. The lowest state is n = 1, and cooling cannot take its energy away from the confined electron.'
      }
    }
  ],
  life: {
    de: `**Farbstoffe:** In Molekülen mit langen Ketten aus abwechselnden Einfach- und Doppelbindungen können sich einige Elektronen entlang der Kette ausbreiten. Als grobes Modell dient ein Kasten von der Länge der Kette. Je länger er ist, desto enger liegen die Niveaus und desto längerwelliges Licht wird absorbiert. Der Möhrenfarbstoff β-Carotin verschluckt blaues Licht und erscheint deshalb orange.

**Quantenpunkte:** Das sind winzige Halbleiterkristalle, in denen Elektronen in allen Richtungen eingesperrt sind. Kleinere Punkte derselben Sorte leuchten bläulicher, größere rötlicher. Man nutzt sie zum Beispiel in manchen Bildschirmen.

Im nächsten Thema, **Der zweidimensionale Kasten**, sperrst du das Elektron in zwei Richtungen ein. Dann gibt es zwei Quantenzahlen.`,
    zh: `**染料：** 在含有单键和双键交替长链的分子中，一部分电子可以沿着链扩展。可以用一个与链等长的势阱作为粗略模型。势阱越长，能级越密，吸收光的波长就越长。胡萝卜里的色素 β-胡萝卜素吸收蓝光，因此呈橙色。

**量子点：** 这是一些极小的半导体晶体，电子在各个方向上都受到限制。同一种材料的量子点，越小发光越偏蓝，越大越偏红。例如有些显示屏就用到它们。

在下一个主题**二维势阱**中，你将在两个方向上限制电子。那时会有两个量子数。`,
    en: `**Dyes:** in molecules with long chains of alternating single and double bonds, some electrons can spread along the chain. A box as long as the chain serves as a rough model. The longer it is, the closer the levels lie and the longer the wavelength of the light absorbed. The carrot pigment β-carotene absorbs blue light and therefore looks orange.

**Quantum dots:** these are tiny semiconductor crystals in which electrons are confined in all directions. Smaller dots of the same material glow more bluish, larger ones more reddish. They are used, for example, in some screens.

In the next topic, **The two-dimensional box**, you confine the electron in two directions. Then there are two quantum numbers.`
  },
  quiz: [
    {
      q: { de: 'L = 0,6 nm, E₁ = 1,04 eV (ungerundet 1,044 eV). Welche Energie hat der Zustand n = 4?', zh: 'L = 0.6 nm，E₁ = 1.04 eV（未取整为 1.044 eV）。n = 4 的状态能量是多少？', en: 'L = 0.6 nm, E₁ = 1.04 eV (unrounded 1.044 eV). What is the energy of the state n = 4?' },
      options: [
        { de: '16,7 eV', zh: '16.7 eV', en: '16.7 eV' },
        { de: '4,18 eV', zh: '4.18 eV', en: '4.18 eV' },
        { de: '2,09 eV', zh: '2.09 eV', en: '2.09 eV' }
      ],
      answer: 0,
      explain: { de: 'E_n = n² · E₁ = 16 · 1,044 eV = 16,7 eV.', zh: 'E_n = n² · E₁ = 16 × 1.044 eV = 16.7 eV。', en: 'E_n = n² · E₁ = 16 · 1.044 eV = 16.7 eV.' }
    },
    {
      q: { de: 'Kasten von x = 0 bis x = 0,6 nm, Zustand n = 3. An welchen Stellen im Innern ist |ψ|² = 0?', zh: '势阱从 x = 0 到 x = 0.6 nm，状态 n = 3。内部哪些位置 |ψ|² = 0？', en: 'Box from x = 0 to x = 0.6 nm, state n = 3. At which places inside is |ψ|² = 0?' },
      options: [
        { de: 'bei 0,2 nm und 0,4 nm', zh: '0.2 nm 和 0.4 nm 处', en: 'at 0.2 nm and 0.4 nm' },
        { de: 'nur bei 0,3 nm', zh: '只在 0.3 nm 处', en: 'only at 0.3 nm' },
        { de: 'bei 0,1 nm, 0,3 nm und 0,5 nm', zh: '0.1 nm、0.3 nm 和 0.5 nm 处', en: 'at 0.1 nm, 0.3 nm and 0.5 nm' }
      ],
      answer: 0,
      explain: { de: 'Drei halbe Wellen zu je 0,2 nm passen hinein. Dazwischen liegen 2 Knoten. Bei 0,1 nm, 0,3 nm und 0,5 nm ist |ψ|² dagegen am größten.', zh: '势阱中放得下三个各长 0.2 nm 的半波，其间有 2 个节点。相反，在 0.1 nm、0.3 nm 和 0.5 nm 处 |ψ|² 最大。', en: 'Three half waves of 0.2 nm each fit in. Between them lie 2 nodes. At 0.1 nm, 0.3 nm and 0.5 nm, by contrast, |ψ|² is greatest.' }
    },
    {
      q: { de: 'Welcher Zustand im Kasten mit L = 0,6 nm hat dieselbe Energie wie der Grundzustand im Kasten mit L = 0,3 nm?', zh: 'L = 0.6 nm 的势阱中哪个状态与 L = 0.3 nm 势阱的基态能量相同？', en: 'Which state in the box with L = 0.6 nm has the same energy as the ground state in the box with L = 0.3 nm?' },
      options: [
        { de: 'n = 2', zh: 'n = 2', en: 'n = 2' },
        { de: 'n = 4', zh: 'n = 4', en: 'n = 4' },
        { de: 'n = 1', zh: 'n = 1', en: 'n = 1' }
      ],
      answer: 0,
      explain: { de: 'E hängt nur von n/L ab (E ∝ n²/L²). 2/0,6 nm = 1/0,3 nm; beide Zustände haben 4,18 eV und dieselbe Wellenlänge 0,6 nm.', zh: 'E 只取决于 n/L（E ∝ n²/L²）。2/0.6 nm = 1/0.3 nm；两个状态都是 4.18 eV，波长也同为 0.6 nm。', en: 'E depends only on n/L (E ∝ n²/L²). 2/0.6 nm = 1/0.3 nm; both states have 4.18 eV and the same wavelength of 0.6 nm.' }
    }
  ],
  ledger: [
    { v: 1.04, calc: () => 0.376 / 0.36, note: 'E1 at 0.6 nm' },
    { v: 1.044, calc: () => 0.376 / 0.36, note: 'E1 unrounded' },
    { v: 4.18, calc: () => 0.376 * 4 / 0.36, note: 'E2 at 0.6 nm = E1 at 0.3 nm' },
    { v: 9.40, calc: () => 0.376 * 9 / 0.36, note: 'E3 at 0.6 nm' },
    { v: 16.7, calc: () => 0.376 * 16 / 0.36, note: 'E4 at 0.6 nm' },
    { v: 2.09, calc: () => 2 * 0.376 / 0.36, note: 'distractor 2 E1' },
    { v: 1.67, calc: () => 6.626e-34 ** 2 / (8 * 9.109e-31 * 0.36e-18) * 1e19, note: 'E1 in 1e-19 J' },
    { v: 3.13, calc: () => 0.376 * 3 / 0.36, note: 'photon 2→1' },
    { v: 396, calc: () => 1240 / (0.376 * 3 / 0.36), note: 'photon wavelength in nm' },
    { v: 1240, calc: () => 6.626e-34 * 2.998e8 / 1.602e-19 * 1e9, note: 'h c in eV nm' }
  ]
});
