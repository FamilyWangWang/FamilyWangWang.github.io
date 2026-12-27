/* S-C03 · Wissen: Lärm und Lärmschutz / 噪声与防护 / Noise and noise protection */
Lab.deep({
  id: 'S-C03',
  lead: {
    de: 'Der [[schallpegel]] L wird in [[dezibel]] angegeben und ist eine **logarithmische** Skala: Gleiche Verhältnisse der Schallleistung ergeben gleiche dB-Schritte. Jede Verdopplung des Abstands kostet im Freien (bei einer kleinen Schallquelle) 6 dB, jede Verdopplung der Schallleistung bringt 3 dB. Gegen [[laerm]] hilft man an der Quelle, auf dem Weg und am Ohr.',
    zh: '[[schallpegel]] L 的单位是[[dezibel]]，它是一个**对数**刻度：声功率的比值相同，dB 的差值就相同。在室外（声源很小）距离每加倍一次，声级降低 6 dB；声功率每加倍一次，声级增加 3 dB。对付[[laerm]]，可以在声源处、传播途中和人耳处下手。',
    en: 'The [[schallpegel]] L is given in [[dezibel]] and is a **logarithmic** scale: equal ratios of sound power give equal steps in dB. Outdoors (for a small sound source), every doubling of the distance costs 6 dB, and every doubling of the sound power adds 3 dB. Against [[laerm]] you can act at the source, on the way and at the ear.'
  },
  seen: {
    de: `Der Versuch fand auf einer großen Wiese statt, ohne Wände, die den Schall zurückwerfen. Ein Lautsprecher erzeugte in 1 m Abstand 90 dB. Der [[schallpegelmesser]] im Ohr des Kunstkopfs zeigte beim Verschieben:

<table><tr><th>Abstand r</th><th>Pegel L</th></tr><tr><td>1 m</td><td>90,0 dB</td></tr><tr><td>2 m</td><td>84,0 dB</td></tr><tr><td>4 m</td><td>78,0 dB</td></tr><tr><td>8 m</td><td>71,9 dB</td></tr></table>

Von Zeile zu Zeile wurde der Abstand verdoppelt, und jedes Mal sank der Pegel um 6 dB. Dreimal verdoppelt (1 m → 8 m) macht 3 · 6 dB = 18 dB weniger: 90 dB − 18 dB ≈ 72 dB. Der Pegel hat sich also **nicht** halbiert, und er ist auch nicht „90 dB geteilt durch 8“.

Danach standen **zwei** gleiche Lautsprecher nebeneinander, unabhängig voneinander. In 1 m Abstand zeigte der Messer 93,0 dB, nicht 180 dB. Zuletzt hast du mit zwei Lautsprechern in 2 m Abstand (ohne Schutz 87,0 dB) die Schutzmaßnahmen getestet: Mit der Lärmschutzwand (−15 dB) waren es 72,0 dB, mit Gehörschutz (−25 dB) 62,0 dB. Beide Werte liegen unter 85 dB. Als Faustregel schädigt Lärm ab etwa 85 dB das Gehör, wenn man ihm über Jahre täglich viele Stunden ausgesetzt ist. Im Alltag misst man meist in dB(A): Diese Messung gewichtet die Töne so, wie das Ohr sie empfindet. Das Labor rechnet vereinfacht in dB.`,
    zh: `实验在一大片草地上进行，附近没有会把声音反射回来的墙。一个扬声器在 1 m 处产生 90 dB。移动人头模型时，耳朵里的[[schallpegelmesser]]显示：

<table><tr><th>距离 r</th><th>声级 L</th></tr><tr><td>1 m</td><td>90.0 dB</td></tr><tr><td>2 m</td><td>84.0 dB</td></tr><tr><td>4 m</td><td>78.0 dB</td></tr><tr><td>8 m</td><td>71.9 dB</td></tr></table>

每往下一行，距离就加倍一次，声级每次都降低 6 dB。加倍三次（1 m → 8 m）就是 3 · 6 dB = 18 dB：90 dB − 18 dB ≈ 72 dB。声级**没有**减半，也不是“90 dB 除以 8”。

然后把**两个**相同的扬声器并排放置，它们彼此独立。在 1 m 处，测量仪显示 93.0 dB，而不是 180 dB。最后你用两个扬声器在 2 m 处（无防护时 87.0 dB）试验了防护措施：有隔音墙（−15 dB）时是 72.0 dB，戴护耳器（−25 dB）时是 62.0 dB。两个值都低于 85 dB。经验规则是：如果多年每天长时间处在约 85 dB 以上的噪声中，听力就会受损。日常生活中人们多用 dB(A) 来测量，它按耳朵的感受方式给不同音调加权。实验室为简化起见只用 dB 计算。`,
    en: `The experiment took place on a large meadow, without walls that throw the sound back. A loudspeaker produced 90 dB at 1 m. The [[schallpegelmesser]] in the ear of the dummy head showed, as you moved it:

<table><tr><th>distance r</th><th>level L</th></tr><tr><td>1 m</td><td>90.0 dB</td></tr><tr><td>2 m</td><td>84.0 dB</td></tr><tr><td>4 m</td><td>78.0 dB</td></tr><tr><td>8 m</td><td>71.9 dB</td></tr></table>

From row to row the distance was doubled, and each time the level dropped by 6 dB. Doubled three times (1 m → 8 m) gives 3 · 6 dB = 18 dB less: 90 dB − 18 dB ≈ 72 dB. So the level did **not** halve, and it is not "90 dB divided by 8" either.

Then **two** identical loudspeakers stood side by side, independent of each other. At 1 m the meter showed 93.0 dB, not 180 dB. Finally you tested the protective measures with two loudspeakers at 2 m (87.0 dB without protection): with the noise barrier (−15 dB) it was 72.0 dB, with ear defenders (−25 dB) 62.0 dB. Both values are below 85 dB. As a rule of thumb, noise damages hearing from about 85 dB if you are exposed to it for many hours a day over years. In everyday life the level is usually measured in dB(A): this weights the tones the way the ear senses them. The lab calculates in plain dB for simplicity.`
  },
  why: {
    de: `**Warum sinkt der Pegel mit dem Abstand?** Der Lautsprecher strahlt seine Schallleistung in alle Richtungen ab. Im Abstand r verteilt sie sich auf eine Kugelfläche, und die wächst mit r². Bei doppeltem Abstand ist die Fläche 4-mal so groß, jeder Quadratzentimeter bekommt nur noch ein Viertel der Leistung. Ein Viertel entspricht 6 dB weniger (genauer 6,02 dB). Das gilt im freien Feld für eine kleine Schallquelle, also ohne Wände und Echos vom Boden.

**Warum eine logarithmische Skala?** Das Ohr hört riesige Unterschiede: Ein Schall an der Schmerzgrenze (120 dB) hat etwa 10¹²-mal so viel Leistung wie der leiseste hörbare (0 dB). Mit gewöhnlichen Zahlen wäre das unhandlich. Die dB-Skala vergleicht darum **Verhältnisse**: 10 dB mehr bedeutet 10-mal so viel Schallleistung, 3 dB mehr ungefähr doppelt so viel, 6 dB mehr ungefähr 4-mal so viel. Deshalb addiert man Pegel nicht: Zwei gleiche, unabhängige Quellen zu je 90 dB geben doppelte Leistung, also 93 dB.

Das Empfinden folgt noch einer anderen Faustregel: Bei mittleren Pegeln klingt ein Schall, der 10 dB höher liegt, ungefähr doppelt so laut. Dafür braucht es aber 10-mal so viel Schallleistung. Das ist eine Näherung für das Hören, keine Rechnung wie die Pegelformel.

**Und Lärmschutz?** Dieselbe Rechnung zeigt dir die drei Wege. **An der Quelle:** leisere Maschine, weniger Schallleistung, zum Beispiel nur die Hälfte (−3 dB). **Auf dem Weg:** mehr Abstand oder eine Wand, die Schall abschirmt oder zurückhält. **Am Ohr:** Gehörschutz. Im Versuch haben Wand und Gehörschutz fest eingestellte Werte (15 dB und 25 dB). Wie viel eine echte Wand schafft, hängt von Höhe, Lage und Material ab.`,
    zh: `**为什么声级随距离降低？** 扬声器把声功率向各个方向辐射。在距离 r 处，它分布在一个球面上，球面积与 r² 成正比。距离加倍，面积变成 4 倍，每平方厘米只得到四分之一的功率。四分之一对应 6 dB 的降低（更精确是 6.02 dB）。这在自由声场中对小声源成立，即没有墙和地面的回声。

**为什么用对数刻度？** 耳朵能听到的范围极大：痛阈处（120 dB）的声音，功率约是刚能听到的最弱声音（0 dB）的 10¹² 倍。用普通数字很不方便。所以 dB 刻度比较的是**比值**：多 10 dB 表示功率是 10 倍，多 3 dB 约是两倍，多 6 dB 约是 4 倍。因此声级不能直接相加：两个相同、相互独立、各 90 dB 的声源，功率加倍，是 93 dB。

听觉感受还有另一条经验规则：在中等声级下，高出 10 dB 的声音听起来大约响一倍。但这需要 10 倍的声功率。这是对听觉的近似，不像声级公式那样是精确计算。

**防噪声呢？** 同样的计算也给出了三条途径。**在声源处：** 用更安静的机器，减小声功率，例如只有一半（−3 dB）。**在传播途中：** 拉开距离，或用墙来阻挡声音。**在人耳处：** 戴护耳器。实验中，隔音墙和护耳器的数值是固定设定的（15 dB 和 25 dB）。真实的墙能起多大作用，取决于高度、位置和材料。`,
    en: `**Why does the level fall with distance?** The loudspeaker sends its sound power out in all directions. At distance r it is spread over a spherical surface, which grows with r². At double the distance the area is 4 times as big, so every square centimetre gets only a quarter of the power. A quarter corresponds to 6 dB less (more precisely 6.02 dB). This holds in the open for a small sound source, with no walls and no echoes from the ground.

**Why a logarithmic scale?** The ear copes with huge differences: a sound at the pain threshold (120 dB) has about 10¹² times the power of the quietest audible one (0 dB). Ordinary numbers would be clumsy. So the dB scale compares **ratios**: 10 dB more means 10 times the sound power, 3 dB more about twice, 6 dB more about 4 times. That is why you do not add levels: two identical, independent sources of 90 dB each give double the power, so 93 dB.

Perception follows another rule of thumb: at medium levels a sound 10 dB higher seems about twice as loud. But that takes 10 times the sound power. This is an approximation for hearing, not an exact calculation like the level formula.

**And noise protection?** The same calculation shows the three ways. **At the source:** a quieter machine, less sound power, for example only half (−3 dB). **On the way:** more distance, or a wall that screens the sound or holds it back. **At the ear:** ear defenders. In the experiment the wall and the ear defenders have fixed values (15 dB and 25 dB). How much a real wall achieves depends on its height, position and material.`
  },
  formula: {
    intro: {
      de: 'Der Versuch folgt einer einzigen Gleichung. Sie fasst drei Dinge zusammen: die Anzahl gleicher Quellen, den Abstand und die Dämpfung. Der Zehnerlogarithmus lg(x) fragt: „10 hoch wie viel ergibt x?“ Zum Beispiel ist lg(100) = 2, weil 10² = 100 ist. Dein Taschenrechner hat dafür die Taste „log“.',
      zh: '实验遵循同一个公式。它把三件事合在一起：相同声源的个数、距离和衰减。常用对数 lg(x) 问的是：“10 的多少次方等于 x？”例如 lg(100) = 2，因为 10² = 100。计算器上有“log”键。',
      en: 'The experiment follows a single equation. It combines three things: the number of identical sources, the distance and the damping. The base-10 logarithm lg(x) asks: "10 to the power of what gives x?" For example lg(100) = 2, because 10² = 100. Your calculator has a "log" key for it.'
    },
    eq: 'L = 90 dB + 10 · lg(n) − 20 · lg(r / 1 m) − D',
    read: {
      de: 'Pegel gleich 90 dB plus 10 mal Zehnerlogarithmus von n minus 20 mal Zehnerlogarithmus von r durch 1 m minus D.',
      zh: '声级等于 90 dB 加 10 乘 n 的常用对数，减 20 乘 r 除以 1 m 的常用对数，再减 D。',
      en: 'level equals 90 dB plus 10 times the base-10 logarithm of n, minus 20 times the base-10 logarithm of r over 1 m, minus D.'
    },
    symbols: [
      ['L', { de: 'Schallpegel in Dezibel (dB)', zh: '声级，单位分贝（dB）', en: 'sound level in decibels (dB)' }],
      ['n', { de: 'Anzahl gleicher, unabhängiger Lautsprecher (1 oder 2)', zh: '相同、相互独立的扬声器个数（1 或 2）', en: 'number of identical, independent loudspeakers (1 or 2)' }],
      ['r', { de: 'Abstand in Metern (m), im freien Feld, kleine Schallquelle', zh: '距离，单位米（m），自由声场、小声源', en: 'distance in metres (m), in the open, small sound source' }],
      ['D', { de: 'Dämpfung durch Schutz in dB: 0 (kein Schutz), 15 (Wand), 25 (Gehörschutz)', zh: '防护带来的衰减，单位 dB：0（无防护）、15（墙）、25（护耳器）', en: 'damping by protection in dB: 0 (none), 15 (wall), 25 (ear defenders)' }]
    ],
    example: {
      de: `**8 m, ein Lautsprecher:** lg(8) ≈ 0,903, also 20 · 0,903 ≈ 18,06 dB. L = 90 dB − 18,06 dB = **71,9 dB**, wie am Messer.

**Zwei Lautsprecher, 1 m:** lg(2) ≈ 0,301, also 10 · 0,301 ≈ 3,01 dB. Mit lg(1) = 0 folgt L = 90 dB + 3,01 dB = **93,0 dB**.

**Zwei Lautsprecher, 2 m, Wand:** Ohne Schutz sind es 93,01 dB − 6,02 dB = 86,99 dB. Mit Wand: 86,99 dB − 15 dB = **72,0 dB**. Mit Gehörschutz: 86,99 dB − 25 dB = **62,0 dB**.`,
      zh: `**8 m，一个扬声器：** lg(8) ≈ 0.903，所以 20 · 0.903 ≈ 18.06 dB。L = 90 dB − 18.06 dB = **71.9 dB**，与测量仪一致。

**两个扬声器，1 m：** lg(2) ≈ 0.301，所以 10 · 0.301 ≈ 3.01 dB。因为 lg(1) = 0，得 L = 90 dB + 3.01 dB = **93.0 dB**。

**两个扬声器，2 m，有墙：** 无防护时是 93.01 dB − 6.02 dB = 86.99 dB。有墙：86.99 dB − 15 dB = **72.0 dB**。戴护耳器：86.99 dB − 25 dB = **62.0 dB**。`,
      en: `**8 m, one loudspeaker:** lg(8) ≈ 0.903, so 20 · 0.903 ≈ 18.06 dB. L = 90 dB − 18.06 dB = **71.9 dB**, as on the meter.

**Two loudspeakers, 1 m:** lg(2) ≈ 0.301, so 10 · 0.301 ≈ 3.01 dB. With lg(1) = 0 this gives L = 90 dB + 3.01 dB = **93.0 dB**.

**Two loudspeakers, 2 m, wall:** without protection it is 93.01 dB − 6.02 dB = 86.99 dB. With the wall: 86.99 dB − 15 dB = **72.0 dB**. With ear defenders: 86.99 dB − 25 dB = **62.0 dB**.`
    },
    deeper: {
      de: 'Woher kommen 6 dB und 3 dB? Ein Pegelunterschied ist ΔL = 10 · lg(P₂ / P₁), mit dem Verhältnis P₂ / P₁ der Schallleistungen oder Intensitäten. Verdoppelung der Leistung: 10 · lg 2 ≈ 3,01 dB. Verdoppelung des Abstands: Die Intensität sinkt auf ein Viertel, also −10 · lg 4 = −20 · lg 2 ≈ −6,02 dB. Deshalb steht vor dem Abstand der Faktor 20, vor n der Faktor 10.',
      zh: '6 dB 和 3 dB 是怎么来的？声级差是 ΔL = 10 · lg(P₂ / P₁)，其中 P₂ / P₁ 是声功率或声强的比值。功率加倍：10 · lg 2 ≈ 3.01 dB。距离加倍：声强降为四分之一，即 −10 · lg 4 = −20 · lg 2 ≈ −6.02 dB。所以距离前面的系数是 20，n 前面的系数是 10。',
      en: 'Where do 6 dB and 3 dB come from? A level difference is ΔL = 10 · lg(P₂ / P₁), with the ratio P₂ / P₁ of sound powers or intensities. Doubling the power: 10 · lg 2 ≈ 3.01 dB. Doubling the distance: the intensity falls to a quarter, so −10 · lg 4 = −20 · lg 2 ≈ −6.02 dB. That is why the distance has the factor 20 and n the factor 10.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Bei doppeltem Abstand ist der Pegel nur noch halb so groß.“', zh: '“距离加倍，声级就减半。”', en: '"At double the distance the level is only half as big."' },
      fix: {
        de: 'Im Freien sinkt der Pegel bei jeder Verdopplung des Abstands um 6 dB. Aus 90 dB werden 84 dB, nicht 45 dB. Die dB-Skala ist logarithmisch; man darf sie nicht wie eine gewöhnliche Zahlenskala teilen.',
        zh: '在室外，距离每加倍一次，声级降低 6 dB。90 dB 变成 84 dB，而不是 45 dB。dB 刻度是对数刻度，不能像普通数字那样去除。',
        en: 'Outdoors the level falls by 6 dB at every doubling of the distance. 90 dB becomes 84 dB, not 45 dB. The dB scale is logarithmic; you cannot halve it like an ordinary number scale.'
      }
    },
    {
      claim: { de: '„Zwei Maschinen mit je 90 dB machen zusammen 180 dB.“', zh: '“两台各 90 dB 的机器合起来是 180 dB。”', en: '"Two machines of 90 dB each make 180 dB together."' },
      fix: {
        de: 'Dezibel addiert man nicht. Zwei gleiche, unabhängige Quellen geben die doppelte Schallleistung, und das sind nur 3 dB mehr: 93 dB. Erst 10 gleiche Quellen bringen 10 dB mehr.',
        zh: '分贝不能直接相加。两个相同、相互独立的声源给出两倍的声功率，只增加 3 dB：93 dB。要 10 个相同声源才增加 10 dB。',
        en: 'You do not add decibels. Two identical, independent sources give double the sound power, which is only 3 dB more: 93 dB. It takes 10 identical sources to add 10 dB.'
      }
    },
    {
      claim: { de: '„3 dB weniger – das merkt man doch kaum, das lohnt sich nicht.“', zh: '“少 3 dB 几乎听不出来，没什么意义。”', en: '"3 dB less – you hardly notice it, so it is not worth it."' },
      fix: {
        de: 'Das Ohr empfindet 3 dB als geringen Unterschied, aber die Schallleistung ist dabei schon halbiert. Auf das Ohr trifft also nur halb so viel Schallenergie. Bei 85 dB zählt jeder dB.',
        zh: '耳朵感到 3 dB 只是很小的差别，但声功率已经减半了。到达耳朵的声能确实只有原来的一半。在 85 dB 附近，每一个 dB 都有意义。',
        en: 'The ear senses 3 dB as a small difference, but the sound power is already halved. So only half as much sound energy reaches the ear. Near 85 dB every dB counts.'
      }
    },
    {
      claim: { de: '„Solange es nicht wehtut, schadet der Lärm nicht.“', zh: '“只要不觉得疼，噪声就没有害处。”', en: '"As long as it does not hurt, the noise does no harm."' },
      fix: {
        de: 'Die Schmerzgrenze liegt bei etwa 120 dB. Das Gehör wird aber schon ab etwa 85 dB(A) geschädigt, wenn man dem Lärm über Jahre täglich viele Stunden ausgesetzt ist – ohne dass es wehtut. Ein sehr lauter Knall kann das Ohr sogar auf einen Schlag schädigen.',
        zh: '痛阈大约在 120 dB。但如果多年每天长时间处在噪声中，大约 85 dB(A) 起听力就会受损——而且并不会觉得疼。一声特别响的爆响甚至会一下子损伤耳朵。',
        en: 'The pain threshold is at about 120 dB. But hearing is already damaged from about 85 dB(A) if you are exposed to the noise for many hours a day over years – without any pain. A very loud bang can even damage the ear in one go.'
      }
    }
  ],
  life: {
    de: `**Straßen und Bahnen:** Neben Autobahnen und Bahnstrecken stehen Lärmschutzwände. Sie schirmen den Schall auf dem Weg zu den Häusern ab. Dahinter wird es leiser, ganz still wird es aber nicht.

**Arbeit und Freizeit:** Wo es laut ist, zum Beispiel an Baumaschinen, tragen Menschen Gehörschutz. Auch für laute Konzerte gibt es Gehörschutz. Er setzt den Pegel am Ohr herab, das Konzert bleibt trotzdem gut hörbar.

**Leise Geräte:** Wer ein leiseres Gerät kauft, spart Lärm an der Quelle. Das ist meist der beste Weg, weil niemand den Lärm dann erst abschirmen muss.

**Abstand:** Wenn dich ein lauter Lautsprecher stört, hilft es, ein paar Schritte wegzugehen. Im Freien ist der Pegel in 2 m Abstand schon 6 dB niedriger als in 1 m.

Im nächsten Schritt geht es um Schall, den wir gar nicht hören: In **Ultraschall** (Lektion C04) siehst du, was oberhalb des Hörbereichs passiert.`,
    zh: `**道路和铁路：** 高速公路和铁路旁立着隔音墙。它们在声音传向房屋的途中把声音挡住。墙后面会安静一些，但不会完全安静。

**工作和休闲：** 在很吵的地方，例如建筑机械旁，人们戴护耳器。吵闹的音乐会也有护耳器。它降低到达耳朵的声级，音乐会仍然听得清楚。

**安静的设备：** 买更安静的设备，就是在声源处减少噪声。这通常是最好的办法，因为之后不必再去遮挡噪声。

**距离：** 如果一个很响的扬声器让你烦，走开几步就有帮助。在室外，2 m 处的声级已经比 1 m 处低 6 dB。

下一课讲的是我们根本听不到的声音：在**超声波**（C04 课）里，你会看到听觉范围之外发生了什么。`,
    en: `**Roads and railways:** noise barriers stand beside motorways and railway lines. They screen the sound on its way to the houses. It gets quieter behind them, but not completely silent.

**Work and leisure:** where it is loud, for example at construction machines, people wear ear defenders. There are also ear defenders for loud concerts. They lower the level at the ear, and the concert is still clearly audible.

**Quiet machines:** buying a quieter device saves noise at the source. This is usually the best way, because nobody has to screen the noise afterwards.

**Distance:** if a loud loudspeaker bothers you, a few steps away help. Outdoors, the level at 2 m is already 6 dB lower than at 1 m.

The next lesson is about sound we cannot hear at all: in **ultrasound** (lesson C04) you see what happens above the range of hearing.`
  },
  quiz: [
    {
      q: { de: 'Im Freien (keine Wände) misst du in 5 m Abstand von einer kleinen Maschine 76 dB. Was misst du in 10 m Abstand?', zh: '在室外（没有墙），你在离一台小机器 5 m 处测得 76 dB。在 10 m 处测得多少？', en: 'Outdoors (no walls) you measure 76 dB at 5 m from a small machine. What do you measure at 10 m?' },
      options: [
        { de: 'etwa 70 dB', zh: '约 70 dB', en: 'about 70 dB' },
        { de: '38 dB', zh: '38 dB', en: '38 dB' },
        { de: 'etwa 73 dB', zh: '约 73 dB', en: 'about 73 dB' },
        { de: '82 dB', zh: '82 dB', en: '82 dB' }
      ],
      answer: 0,
      explain: { de: 'Von 5 m auf 10 m wird der Abstand verdoppelt: 76 dB − 6 dB = 70 dB. 38 dB käme von der Halbierung der Zahl, 82 dB wäre ein Anstieg.', zh: '从 5 m 到 10 m，距离加倍：76 dB − 6 dB = 70 dB。38 dB 是把数字减半得到的，82 dB 则是声级增加了。', en: 'From 5 m to 10 m the distance is doubled: 76 dB − 6 dB = 70 dB. 38 dB would come from halving the number, 82 dB would be an increase.' }
    },
    {
      q: { de: 'Vier gleiche, voneinander unabhängige Maschinen erzeugen am selben Ort jede für sich 80 dB. Wie laut sind alle vier dort zusammen?', zh: '四台相同、相互独立的机器在同一地点各自产生 80 dB。四台一起工作时那里的声级是多少？', en: 'Four identical, independent machines each produce 80 dB at the same place on their own. How loud are all four together there?' },
      options: [
        { de: 'etwa 86 dB', zh: '约 86 dB', en: 'about 86 dB' },
        { de: '320 dB', zh: '320 dB', en: '320 dB' },
        { de: '84 dB', zh: '84 dB', en: '84 dB' },
        { de: '80 dB', zh: '80 dB', en: '80 dB' }
      ],
      answer: 0,
      explain: { de: 'Vier Quellen geben die vierfache Schallleistung, das sind zwei Verdopplungen zu je 3 dB: 80 dB + 6 dB = 86 dB. Dezibel addiert man nicht.', zh: '四个声源给出四倍的声功率，即两次加倍，每次 3 dB：80 dB + 6 dB = 86 dB。分贝不能直接相加。', en: 'Four sources give four times the sound power, which is two doublings of 3 dB each: 80 dB + 6 dB = 86 dB. Decibels are not simply added.' }
    },
    {
      q: { de: 'Eine einzelne Maschine gibt bei 90 dB an einem Ort Schall ab. Durch einen Umbau gibt sie nur noch halb so viel Schallleistung ab, alles andere bleibt gleich. Welcher Pegel gilt dann dort?', zh: '一台机器在某地产生 90 dB。改造后它只发出一半的声功率，其他条件不变。那里的声级变为多少？', en: 'A single machine produces 90 dB at one place. After a modification it gives off only half the sound power, everything else unchanged. What level is there then?' },
      options: [
        { de: 'etwa 87 dB', zh: '约 87 dB', en: 'about 87 dB' },
        { de: '45 dB', zh: '45 dB', en: '45 dB' },
        { de: '84 dB', zh: '84 dB', en: '84 dB' },
        { de: '90 dB', zh: '90 dB', en: '90 dB' }
      ],
      answer: 0,
      explain: { de: 'Halbe Schallleistung bedeutet 3 dB weniger: 90 dB − 3 dB = 87 dB. 84 dB wären ein Viertel der Leistung, 45 dB eine falsche Halbierung der Zahl.', zh: '声功率减半就是少 3 dB：90 dB − 3 dB = 87 dB。84 dB 对应四分之一的功率，45 dB 是把数字错误地减半了。', en: 'Half the sound power means 3 dB less: 90 dB − 3 dB = 87 dB. 84 dB would be a quarter of the power, 45 dB wrongly halves the number.' }
    }
  ],
  ledger: [
    { v: 84.0, calc: () => Math.round((90 - 20 * Math.log10(2)) * 10) / 10, note: 'L at 2 m' },
    { v: 78.0, calc: () => Math.round((90 - 20 * Math.log10(4)) * 10) / 10, note: 'L at 4 m' },
    { v: 71.9, calc: () => Math.round((90 - 20 * Math.log10(8)) * 10) / 10, note: 'L at 8 m' },
    { v: 93.0, calc: () => Math.round((90 + 10 * Math.log10(2)) * 10) / 10, note: 'L two speakers 1 m' },
    { v: 72.0, calc: () => Math.round((90 + 10 * Math.log10(2) - 20 * Math.log10(2) - 15) * 10) / 10, note: 'L wall at 2 m' },
    { v: 86.99, calc: () => 90 + 10 * Math.log10(2) - 20 * Math.log10(2), note: 'L two speakers 2 m' },
    { v: 6.02, calc: () => 20 * Math.log10(2), note: 'doubling of the distance' },
    { v: 62.0, calc: () => Math.round((90 + 10 * Math.log10(2) - 20 * Math.log10(2) - 25) * 10) / 10, note: 'L ear defenders at 2 m' },
    { v: 18, calc: () => 3 * 6, note: 'three doublings of distance' },
    { v: 72, calc: () => 90 - 18, note: 'rounded level at 8 m', approx: true },
    { v: 18.06, calc: () => 20 * Math.log10(8), note: '20 lg 8' },
    { v: 0.903, calc: () => Math.log10(8), note: 'lg 8' },
    { v: 0.301, calc: () => Math.log10(2), note: 'lg 2' },
    { v: 3.01, calc: () => 10 * Math.log10(2), note: '10 lg 2' },
    { v: 93.01, calc: () => 90 + 10 * Math.log10(2), note: 'L two speakers exact' },
    { v: 6.02, calc: () => 20 * Math.log10(2), note: '20 lg 2' },
    { v: 70, calc: () => 76 - 6, note: 'quiz 1' },
    { v: 38, calc: () => 76 / 2, note: 'quiz 1 wrong' },
    { v: 82, calc: () => 76 + 6, note: 'quiz 1 wrong' },
    { v: 86, calc: () => 80 + 10 * Math.log10(4), approx: true, note: 'quiz 2' },
    { v: 320, calc: () => 4 * 80, note: 'quiz 2 wrong' },
    { v: 84, calc: () => 80 + 4, note: 'quiz 2 wrong' },
    { v: 87, calc: () => 90 - 10 * Math.log10(2), approx: true, note: 'quiz 3' },
    { v: 45, calc: () => 90 / 2, note: 'quiz 3 wrong' },
    { v: 73, calc: () => 76 - 3, note: 'quiz 1 wrong' },
    { v: 6, calc: () => 10 * Math.log10(4), approx: true, note: 'four sources = two doublings' },
    { v: 70, calc: () => Math.round((76 - 20 * Math.log10(2)) * 10) / 10, approx: true, note: 'quiz 1 exact' }
  ]
});
