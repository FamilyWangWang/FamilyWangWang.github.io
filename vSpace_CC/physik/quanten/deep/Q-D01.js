/* Q-D01 · Wissen: Photonen / 光子 / Photons */
Lab.deep({
  id: 'Q-D01',
  lead: {
    de: 'Licht gibt seine Energie in Portionen ab, den [[photon|Photonen]]. Jedes Photon trägt die Energie **E = h · f**: Die Farbe bestimmt die Größe der Portion, die Helligkeit einer Farbe bestimmt, wie viele Portionen pro Sekunde ankommen. **Wann** das nächste Photon registriert wird, ist zufällig.',
    zh: '光把能量一份一份地交出去，这一份份就是[[photon]]。每个光子带有能量 **E = h · f**：颜色决定每一份有多大，而同一颜色的光有多亮，决定每秒到达多少份。下一个光子**什么时候**被探测到，是随机的。',
    en: 'Light gives off its energy in portions, the [[photon|photons]]. Each photon carries the energy **E = h · f**: the colour sets the size of the portion, and for one colour the brightness sets how many portions arrive per second. **When** the next photon is detected is random.'
  },
  seen: {
    de: `**Der Aufbau.** In einem lichtdichten Kasten (im Bild offen gezeichnet) fällt sehr schwaches grünes Licht (546 nm) auf einen Photomultiplier. Für jedes registrierte Photon blinkt die LED am Zähler, und im Bild „letzte 2 Sekunden“ erscheint ein Strich.

**Erst hingeschaut.** Die Striche stehen unregelmäßig: mal dicht beieinander, mal mit Lücken.

**Gezählt.** Mit „▶ 10 s zählen“ hast du bei 100 % Lichtintensität ungefähr 400 Photonen erhalten, im Mittel also 40 pro Sekunde. Dann haben graue Filter das Licht auf 10 % und auf 1 % abgeschwächt:

<table><tr><th>Lichtintensität</th><th>Mittel pro Sekunde</th><th>Mittel in 10 s</th><th>übliche Abweichung in 10 s</th></tr><tr><td>100 %</td><td>40</td><td>400</td><td>etwa ± 20</td></tr><tr><td>10 %</td><td>4</td><td>40</td><td>etwa ± 6</td></tr><tr><td>1 %</td><td>0,4</td><td>4</td><td>etwa ± 2</td></tr></table>

Deine eigenen Zahlen weichen davon ab, und jede neue Zählung liefert einen anderen Wert. Bei 1 % ist das Feld mit den Strichen oft ganz leer.

**Was gleich blieb.** Unter dem Bild stand bei jeder Lichtintensität: Energie eines Photons 2,27 eV.

**Gerechnet.** Zum Schluss ging es um einen roten Laserpointer mit 1 mW: Er sendet etwa 3 · 10¹⁵ Photonen pro Sekunde aus. Bei so vielen Photonen könnte man keine einzelnen Striche mehr unterscheiden.`,
    zh: `**装置。** 在一个不透光的箱子里（图中画成打开的样子），非常微弱的绿光（546 nm）照到光电倍增管上。每探测到一个光子，计数器上的 LED 闪一下，“最近 2 秒”的图上出现一条竖线。

**先观察。** 竖线的分布很不规则：有时挤在一起，有时出现空当。

**再计数。** 在 100 % 光强下按“▶ 计数 10 s”，你得到大约 400 个光子，也就是平均每秒 40 个。然后用灰色滤光片把光减弱到 10 % 和 1 %：

<table><tr><th>光强</th><th>每秒平均</th><th>10 s 平均</th><th>10 s 内常见偏差</th></tr><tr><td>100 %</td><td>40</td><td>400</td><td>约 ± 20</td></tr><tr><td>10 %</td><td>4</td><td>40</td><td>约 ± 6</td></tr><tr><td>1 %</td><td>0.4</td><td>4</td><td>约 ± 2</td></tr></table>

你自己得到的数会与此有出入，每次重新计数结果也不同。在 1 % 时，画竖线的区域常常完全是空的。

**不变的量。** 图下方在任何光强下都写着：一个光子的能量 2.27 eV。

**计算。** 最后讨论了一支 1 mW 的红色激光笔：它每秒发出约 3 × 10¹⁵ 个光子。光子这么多，就再也分辨不出一条条单独的竖线了。`,
    en: `**The set-up.** Inside a light-tight box (drawn open in the picture), very weak green light (546 nm) falls on a photomultiplier. For every photon detected, the LED on the counter flashes and a tick appears in the strip "last 2 seconds".

**First you watched.** The ticks are irregular: sometimes close together, sometimes with gaps.

**Then you counted.** With "▶ Count for 10 s" at 100 % light intensity you got about 400 photons, so 40 per second on average. Then grey filters weakened the light to 10 % and to 1 %:

<table><tr><th>Light intensity</th><th>mean per second</th><th>mean in 10 s</th><th>usual deviation in 10 s</th></tr><tr><td>100 %</td><td>40</td><td>400</td><td>about ± 20</td></tr><tr><td>10 %</td><td>4</td><td>40</td><td>about ± 6</td></tr><tr><td>1 %</td><td>0.4</td><td>4</td><td>about ± 2</td></tr></table>

Your own numbers will differ from these, and each new count gives another value. At 1 % the strip with the ticks is often completely empty.

**What stayed the same.** Below the picture it said at every light intensity: energy of one photon 2.27 eV.

**You calculated.** Finally the question was about a red laser pointer with 1 mW: it emits about 3 · 10¹⁵ photons per second. With so many photons you could no longer tell single ticks apart.`
  },
  why: {
    de: `**Portionen.** Der [[photoeffekt]] hat gezeigt: Ein Photon übergibt seine ganze Energie an ein Elektron. Die Portion ist winzig und hängt nur von der [[frequenz]] f ab, also von der Farbe. Ein Filter, der die Lichtintensität auf ein Zehntel senkt, macht die Photonen deshalb nicht schwächer. Er lässt nur im Mittel jedes zehnte durch.

**Zufall.** Die Lampe leuchtet gleichmäßig, und trotzdem kommen die Impulse ungleichmäßig. Das liegt nicht an einem schlechten Gerät: Die Quantenphysik sagt nur, mit welcher [[wahrscheinlichkeit]] in einem Zeitabschnitt ein Photon registriert wird, nicht den genauen Zeitpunkt. Fest ist die mittlere Rate.

Vergleiche das mit Regen auf einem Dachfenster: Bei Nieselregen hörst du einzelne, unregelmäßige Tropfen, bei starkem Regen nur ein gleichmäßiges Rauschen. (Anders als bei Photonen können Regentropfen allerdings verschieden groß sein.)

**Warum helles Licht glatt wirkt.** Bei solchen Zufallszählungen schwankt eine Anzahl mit dem Mittelwert N typischerweise um etwa √N. Bei 4 sind das 2, also die Hälfte; bei 400 sind es 20, nur noch 5 %. Bei Billiarden von Photonen pro Sekunde ist die Schwankung im Verhältnis so klein, dass du nichts davon merkst.

**Welle und Teilchen.** Die [[interferenz]] zeigt, dass Licht sich wie eine Welle ausbreitet. Beim Nachweis wird die Energie dagegen portionsweise an einzelnen Stellen abgegeben. Schickt man sehr schwaches Licht durch einen Doppelspalt, erscheinen auf dem Schirm einzelne, zufällig verteilte Treffer. Erst sehr viele zusammen ergeben die hellen und dunklen Streifen: Die Welle bestimmt, wo Treffer wahrscheinlich sind.`,
    zh: `**一份一份。** [[photoeffekt]]表明：一个光子把全部能量交给一个电子。这一份非常小，只取决于[[frequenz]] f，也就是颜色。所以把光强降到十分之一的滤光片并没有让光子变弱，它只是平均每十个放过一个。

**随机。** 灯发光很稳定，脉冲却来得不均匀。这并不是仪器不好：量子物理只告诉我们在某一段时间内探测到光子的[[wahrscheinlichkeit]]，而不告诉确切的时刻。确定的是平均计数率。

可以和天窗上的雨作比较：下毛毛雨时，你听到一滴一滴不规则的声音；下大雨时，只听到均匀的哗哗声。（不过雨滴的大小可以不同，这一点和光子不一样。）

**为什么强光显得平稳。** 在这类随机计数中，平均值为 N 的个数通常会在大约 √N 的范围内起伏。N = 4 时是 2，占一半；N = 400 时是 20，只占 5 %。当每秒有几千万亿个光子时，起伏的比例小到你完全察觉不到。

**波和粒子。** [[interferenz]]表明光像波一样传播；而在探测时，能量却是一份一份地交在一个个位置上。让非常微弱的光通过双缝，屏上出现的是一个个随机分布的亮点。只有积累得非常多，才显出明暗条纹：波决定了哪些地方更容易出现亮点。`,
    en: `**Portions.** The [[photoeffekt|photoelectric effect]] has shown: one photon hands all its energy to one electron. The portion is tiny and depends only on the [[frequenz|frequency]] f, that is, on the colour. So a filter that lowers the light intensity to one tenth does not make the photons weaker. It only lets through every tenth one on average.

**Chance.** The lamp shines steadily, and yet the pulses come unevenly. This is not a bad instrument: quantum physics only gives the [[wahrscheinlichkeit|probability]] that a photon is detected in a time interval, not the exact moment. What is fixed is the average rate.

Compare it with rain on a skylight: in drizzle you hear single, irregular drops, in heavy rain only a steady hiss. (Unlike photons, though, raindrops can have different sizes.)

**Why bright light seems smooth.** In random counts of this kind, a number with the mean N typically fluctuates by about √N. For 4 that is 2, half of it; for 400 it is 20, only 5 %. With thousands of trillions of photons per second the fluctuation is so small in proportion that you notice nothing of it.

**Wave and particle.** [[interferenz|Interference]] shows that light spreads like a wave. When it is detected, however, the energy is delivered in portions at single spots. If very weak light is sent through a double slit, single hits appear on the screen, scattered at random. Only very many together give the bright and dark fringes: the wave determines where hits are likely.`
  },
  formula: {
    intro: {
      de: 'Zuerst die Energie **eines** Photons. Teilt man dann die Lichtleistung P (Energie pro Sekunde) durch diese Portion, erhält man die Zahl n der Photonen pro Sekunde. Das gilt für Licht einer einzigen Farbe.',
      zh: '先算**一个**光子的能量。再用光功率 P（每秒的能量）除以这一份能量，就得到每秒的光子数 n。这适用于单一颜色的光。',
      en: 'First the energy of **one** photon. Then divide the light power P (energy per second) by this portion to get the number n of photons per second. This holds for light of a single colour.'
    },
    eq: 'E = h · f = h · c / λ    n = P / E',
    read: {
      de: 'E gleich h mal f, gleich h mal c durch Lambda. n gleich P durch E.',
      zh: 'E 等于 h 乘 f，也等于 h 乘 c 除以 λ。n 等于 P 除以 E。',
      en: 'E equals h times f, equals h times c over lambda. n equals P over E.'
    },
    symbols: [
      ['E', { de: 'Energie eines Photons in J oder eV (1 eV = 1,602 · 10⁻¹⁹ J)', zh: '一个光子的能量，单位 J 或 eV（1 eV = 1.602 × 10⁻¹⁹ J）', en: 'energy of one photon in J or eV (1 eV = 1.602 · 10⁻¹⁹ J)' }],
      ['h', { de: '[[plancksches_wirkungsquantum|plancksches Wirkungsquantum]], 6,63 · 10⁻³⁴ J·s', zh: '[[plancksches_wirkungsquantum]]，6.63 × 10⁻³⁴ J·s', en: '[[plancksches_wirkungsquantum|Planck constant]], 6.63 · 10⁻³⁴ J·s' }],
      ['f', { de: 'Frequenz des Lichts in Hz', zh: '光的频率，单位 Hz', en: 'frequency of the light in Hz' }],
      ['c', { de: 'Lichtgeschwindigkeit, 3,00 · 10⁸ m/s', zh: '光速，3.00 × 10⁸ m/s', en: 'speed of light, 3.00 · 10⁸ m/s' }],
      ['λ', { de: '[[wellenlaenge|Wellenlänge]] in m', zh: '[[wellenlaenge]]，单位 m', en: '[[wellenlaenge|wavelength]] in m' }],
      ['P', { de: 'Lichtleistung in W = J/s', zh: '光功率，单位 W = J/s', en: 'light power in W = J/s' }],
      ['n', { de: 'mittlere Zahl der Photonen pro Sekunde', zh: '每秒的平均光子数', en: 'mean number of photons per second' }]
    ],
    example: {
      de: `**Grünes Licht im Kasten:** E = h · c / λ = 6,63 · 10⁻³⁴ J·s · 3,00 · 10⁸ m/s / (546 · 10⁻⁹ m) ≈ 3,6 · 10⁻¹⁹ J. Geteilt durch 1,602 · 10⁻¹⁹ J sind das (ungerundet gerechnet) 2,27 eV.

Die 40 registrierten Photonen pro Sekunde bringen zusammen 40 · 3,6 · 10⁻¹⁹ J ≈ 1,4 · 10⁻¹⁷ J pro Sekunde. So schwach ist das gezählte Licht.

**Roter Laserpointer:** Bei 650 nm ist E ≈ 3,1 · 10⁻¹⁹ J. Mit P = 0,001 W folgt n = 0,001 J/s / 3,1 · 10⁻¹⁹ J ≈ **3 · 10¹⁵ pro Sekunde**.`,
      zh: `**箱子里的绿光：** E = h · c / λ = 6.63 × 10⁻³⁴ J·s × 3.00 × 10⁸ m/s / (546 × 10⁻⁹ m) ≈ 3.6 × 10⁻¹⁹ J。除以 1.602 × 10⁻¹⁹ J（用未舍入的数值计算），就是 2.27 eV。

每秒探测到的 40 个光子合起来是 40 × 3.6 × 10⁻¹⁹ J ≈ 每秒 1.4 × 10⁻¹⁷ J。被计数的光就是这么微弱。

**红色激光笔：** 650 nm 时 E ≈ 3.1 × 10⁻¹⁹ J。由 P = 0.001 W 得 n = 0.001 J/s / 3.1 × 10⁻¹⁹ J ≈ **每秒 3 × 10¹⁵ 个**。`,
      en: `**Green light in the box:** E = h · c / λ = 6.63 · 10⁻³⁴ J·s · 3.00 · 10⁸ m/s / (546 · 10⁻⁹ m) ≈ 3.6 · 10⁻¹⁹ J. Divided by 1.602 · 10⁻¹⁹ J this is (using the unrounded value) 2.27 eV.

The 40 photons detected per second together bring 40 · 3.6 · 10⁻¹⁹ J ≈ 1.4 · 10⁻¹⁷ J per second. That is how weak the counted light is.

**Red laser pointer:** at 650 nm E ≈ 3.1 · 10⁻¹⁹ J. With P = 0.001 W it follows n = 0.001 J/s / 3.1 · 10⁻¹⁹ J ≈ **3 · 10¹⁵ per second**.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Schwächeres Licht besteht aus schwächeren Photonen.“', zh: '“光变弱，就是光子变弱了。”', en: '"Weaker light consists of weaker photons."' },
      fix: {
        de: 'Bei gleicher Farbe ist jedes Photon gleich groß: bei 546 nm immer 2,27 eV. Schwächeres Licht dieser Farbe heißt weniger Photonen pro Sekunde.',
        zh: '颜色相同时，每个光子都一样大：546 nm 总是 2.27 eV。这种颜色的光变弱，意味着每秒的光子变少。',
        en: 'For one colour every photon has the same size: at 546 nm always 2.27 eV. Weaker light of this colour means fewer photons per second.'
      }
    },
    {
      claim: { de: '„40 Photonen pro Sekunde heißt: alle 25 ms genau eines.“', zh: '“每秒 40 个光子，就是每 25 ms 正好来一个。”', en: '"40 photons per second means exactly one every 25 ms."' },
      fix: {
        de: '25 ms ist nur der mittlere Abstand. Die wirklichen Abstände sind zufällig: manche viel kürzer, manche viel länger.',
        zh: '25 ms 只是平均间隔。实际的间隔是随机的：有的短得多，有的长得多。',
        en: '25 ms is only the mean gap. The actual gaps are random: some much shorter, some much longer.'
      }
    },
    {
      claim: { de: '„Nach einer langen Pause muss jetzt bald ein Photon kommen.“', zh: '“空了这么久，下一个光子该马上来了。”', en: '"After a long pause a photon must come soon now."' },
      fix: {
        de: 'Bei dieser gleichmäßig leuchtenden Lampe in der Simulation hängt die Wahrscheinlichkeit für die nächste Sekunde nicht davon ab, was vorher war. Eine Pause wird nicht „nachgeholt“.',
        zh: '对模拟中这盏稳定发光的灯来说，下一秒的概率与之前发生过什么无关。空当不会被“补回来”。',
        en: 'With this steadily shining lamp in the simulation, the probability for the next second does not depend on what happened before. A pause is not "made up for".'
      }
    },
    {
      claim: { de: '„Ein Photon ist ein winziges Kügelchen, das auf einer festen Bahn fliegt.“', zh: '“光子是一个沿确定轨道飞行的小球。”', en: '"A photon is a tiny ball flying along a fixed path."' },
      fix: {
        de: 'Kleine Kugeln, die einfach durch den einen oder den anderen Spalt fliegen, ergäben am Doppelspalt keine solchen Streifen. „Photon“ bedeutet vor allem: Die Energie des Lichts wird in Portionen h · f abgegeben. Die Ausbreitung beschreibt man wie eine Welle.',
        zh: '如果只是一个个小球，各自穿过这条缝或那条缝飞过去，双缝后面就不会出现这样的条纹。“光子”首先是指：光的能量以 h · f 为一份交出去。而光的传播要按波来描述。',
        en: 'Little balls that simply fly through one slit or the other would not produce such fringes behind a double slit. "Photon" means above all: the energy of light is delivered in portions h · f. How it spreads is described like a wave.'
      }
    }
  ],
  life: {
    de: `**Fotos bei wenig Licht:** Sie wirken oft körnig. Ein Grund dafür ist, dass in jedem Bildpunkt nur wenige Photonen ankommen und ihre Zahl zufällig schwankt. Länger belichten sammelt mehr Photonen und glättet das Bild.

**Sonnenbrand:** Photonen des UV-B-Lichts tragen mehr Energie als sichtbare. Sie können das Erbgut in Hautzellen direkt schädigen, sichtbares Licht tut das auf diese Weise nicht.

**Medizin:** Bei der PET erzeugt Gammastrahlung in Kristallen schwache Lichtblitze. Empfindliche Lichtsensoren, etwa Photomultiplier, weisen sie nach.

Nicht nur Licht hat zwei Gesichter: Als Nächstes folgt die Elektronenbeugung, bei der Elektronen Wellenverhalten zeigen.`,
    zh: `**弱光下的照片：** 常常显得有颗粒感。原因之一是每个像素只接收到很少的光子，而且数目随机起伏。延长曝光时间能收集更多光子，画面就更平滑。

**晒伤：** UV-B 的光子比可见光的光子能量大。它们能直接损伤皮肤细胞中的遗传物质，可见光不会以这种方式造成损伤。

**医学：** 在 PET 检查中，γ 射线在晶体里产生微弱的闪光，再由灵敏的光传感器（例如光电倍增管）探测出来。

不只是光有两副面孔：下一课是电子衍射，电子在那里表现出波动性。`,
    en: `**Photos in dim light:** they often look grainy. One reason is that only few photons reach each pixel and their number fluctuates at random. A longer exposure collects more photons and smooths the picture.

**Sunburn:** photons of UV-B light carry more energy than visible ones. They can damage the genetic material in skin cells directly; visible light does not do so in this way.

**Medicine:** in PET, gamma radiation produces faint light flashes in crystals. Sensitive light sensors, such as photomultipliers, detect them.

Light is not the only thing with two faces: next comes electron diffraction, where electrons show wave behaviour.`
  },
  quiz: [
    {
      q: { de: 'Eine gleichmäßig leuchtende Lampe liefert am Detektor bei 100 % im Mittel 40 Photonen pro Sekunde. Ein Filter senkt die Lichtintensität auf 10 %. Wie viele Photonen werden im Mittel in 30 s gezählt?', zh: '一盏稳定发光的灯在 100 % 时使探测器平均每秒数到 40 个光子。滤光片把光强降到 10 %。30 s 内平均数到多少个光子？', en: 'A steadily shining lamp gives the detector 40 photons per second on average at 100 %. A filter lowers the light intensity to 10 %. How many photons are counted in 30 s on average?' },
      options: [
        { de: '120', zh: '120', en: '120' },
        { de: '40', zh: '40', en: '40' },
        { de: '1200', zh: '1200', en: '1200' },
        { de: '12', zh: '12', en: '12' }
      ],
      answer: 0,
      explain: { de: 'Bei 10 % sind es im Mittel 4 pro Sekunde, in 30 s also 4 · 30 = 120.', zh: '10 % 时平均每秒 4 个，30 s 就是 4 × 30 = 120 个。', en: 'At 10 % there are 4 per second on average, so in 30 s 4 · 30 = 120.' }
    },
    {
      q: { de: 'Zwei Laser senden dieselbe Lichtleistung aus, einer rot (650 nm), einer blau (450 nm). Welcher sendet mehr Photonen pro Sekunde aus?', zh: '两台激光器发出的光功率相同，一台红光（650 nm），一台蓝光（450 nm）。哪一台每秒发出的光子更多？', en: 'Two lasers emit the same light power, one red (650 nm), one blue (450 nm). Which one emits more photons per second?' },
      options: [
        { de: 'der rote', zh: '红光激光器', en: 'the red one' },
        { de: 'der blaue', zh: '蓝光激光器', en: 'the blue one' },
        { de: 'beide gleich viele', zh: '两台一样多', en: 'both the same number' }
      ],
      answer: 0,
      explain: { de: 'Ein rotes Photon hat weniger Energie (längere Wellenlänge). Für dieselbe Leistung braucht es deshalb mehr davon.', zh: '红光光子能量较小（波长较长），要达到同样的功率，就需要更多个。', en: 'A red photon has less energy (longer wavelength). So more of them are needed for the same power.' }
    },
    {
      q: { de: 'Die Lampe leuchtet unverändert, und in 10 s werden im Mittel 400 Photonen gezählt. Eine Zählung ergibt 388. Wie ist das zu deuten?', zh: '灯的亮度不变，10 s 内平均数到 400 个光子。某一次数到了 388 个。应该怎样理解？', en: 'The lamp is unchanged, and on average 400 photons are counted in 10 s. One count gives 388. What does this mean?' },
      options: [
        { de: 'Es ist eine gewöhnliche Zufallsschwankung.', zh: '这是正常的随机起伏。', en: 'It is an ordinary random fluctuation.' },
        { de: 'Der Zähler muss defekt sein.', zh: '计数器一定坏了。', en: 'The counter must be broken.' },
        { de: 'Jedes Photon hatte diesmal weniger Energie.', zh: '这一次每个光子的能量变小了。', en: 'This time each photon had less energy.' }
      ],
      answer: 0,
      explain: { de: 'Die Abweichung von 12 ist kleiner als die übliche Schwankung von etwa 20. Die Energie eines Photons hängt nur von der Farbe ab, und die ist unverändert.', zh: '偏差 12 小于通常约 20 的起伏。光子能量只取决于颜色，而颜色并没有变。', en: 'The deviation of 12 is smaller than the usual fluctuation of about 20. The energy of a photon depends only on the colour, and that has not changed.' }
    }
  ],
  ledger: [
    { v: 40, calc: () => 40 * 1, note: 'RATE, mean per second at 100 %' },
    { v: 400, calc: () => 40 * 10, note: 'mean count in 10 s at 100 %' },
    { v: 4, calc: () => 40 * 0.1, note: 'per second at 10 % / count in 10 s at 1 %' },
    { v: 0.4, calc: () => 40 * 0.01, note: 'per second at 1 %' },
    { v: 20, calc: () => Math.sqrt(400), note: 'sqrt N for 400' },
    { v: 6, calc: () => Math.round(Math.sqrt(40)), note: 'sqrt N for 40, rounded' },
    { v: 2, calc: () => Math.sqrt(4), note: 'sqrt N for 4' },
    { v: 5, calc: () => 20 / 400 * 100, note: 'relative fluctuation in %' },
    { v: 2.27, calc: () => 6.62607e-34 * 2.99792e8 / 546e-9 / 1.602177e-19, note: 'photon energy 546 nm in eV (sim)' },
    { v: 3.6, calc: () => 6.63e-34 * 3.0e8 / 546e-9 / 1e-19, note: 'photon energy 546 nm in 1e-19 J' },
    { v: 1.4, calc: () => 40 * 3.6e-19 / 1e-17, note: 'detected energy per second in 1e-17 J' },
    { v: 3.1, calc: () => 6.63e-34 * 3.0e8 / 650e-9 / 1e-19, note: 'photon energy 650 nm in 1e-19 J' },
    { v: 3, calc: () => Math.round(0.001 / 3.1e-19 / 1e15), note: 'photons per second, laser pointer, 1e15' },
    { v: 25, calc: () => 1000 / 40, note: 'mean gap in ms' },
    { v: 120, calc: () => 40 * 0.1 * 30, note: 'quiz 1' },
    { v: 1200, calc: () => 40 * 30, note: 'quiz 1 wrong option' },
    { v: 12, calc: () => 400 - 388, note: 'quiz 1 wrong option / quiz 3 deviation' },
    { v: 388, calc: () => 388, note: 'quiz 3 given' }
  ]
});
