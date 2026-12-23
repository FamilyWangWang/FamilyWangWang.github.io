/* Q-D03 · Wissen: Wellenfunktion und Wahrscheinlichkeit / 波函数与概率 / Wave function and probability */
Lab.deep({
  id: 'Q-D03',
  lead: {
    de: 'Ein Elektron kommt am Schirm immer als Ganzes an einem Ort an. Wo, lässt sich nicht vorhersagen. Die [[wellenfunktion]] ψ liefert aber die [[wahrscheinlichkeit|Wahrscheinlichkeit]] dafür: **|ψ|²** ist groß, wo viele Elektronen landen, und null, wo keines ankommt.',
    zh: '电子到达屏幕时总是完整地落在一个位置。落在哪里无法预言，但[[wellenfunktion]] ψ 给出了相应的[[wahrscheinlichkeit]]：**|ψ|²** 大的地方落下的电子多，|ψ|² 为零的地方一个也不到达。',
    en: 'An electron always arrives at the screen as a whole, at one place. Where, cannot be predicted. But the [[wellenfunktion]] ψ gives the [[wahrscheinlichkeit]] for it: **|ψ|²** is large where many electrons land, and zero where none arrives.'
  },
  seen: {
    de: `Du hast einen Doppelspalt mit einer sehr schwachen Elektronenquelle gesehen. Der Schirm reicht von −12 mm bis +12 mm (stark vergrößert); darunter zählt ein Balkendiagramm, wie viele Elektronen in jedem Streifen gelandet sind.

Mit „▶ Elektronenquelle an“ und „wenige (4/s)“ kamen die ersten 20 Elektronen in etwa 5 s an. Jedes war ein einzelner Punkt, und die Punkte schienen wahllos verstreut.

Dann solltest du vermuten, was nach sehr vielen Elektronen zu sehen ist. Nach 2000 Elektronen (mit „viele (400/s)“ dauert das etwa 5 s) standen helle und dunkle **Streifen** da: helle Mitte bei 0 mm, weitere helle Streifen bei ±2 mm und ±4 mm (schwächer auch bei ±6 mm), dunkle bei ±1 mm, ±3 mm und ±5 mm.

Zum Schluss hast du den Detektor „durch welchen Spalt?“ eingeschaltet. Der Schirm wurde gelöscht, und aus wieder 2000 Elektronen entstand nur ein **breiter Buckel** ohne Streifen.

Die folgenden Zahlen **zeigt das Labor nicht an**. Sie sind aus dem Modell berechnete Erwartungswerte: So viele von 2000 Elektronen sind im Mittel in einem 0,5 mm breiten Abschnitt zu erwarten. In einem einzelnen Lauf weichen die Anzahlen zufällig davon ab.

<table><tr><th>Abschnitt um</th><th>ohne Detektor (erwartet)</th><th>mit Detektor (erwartet)</th></tr><tr><td>x = 0 mm</td><td>250</td><td>130</td></tr><tr><td>x = 1 mm</td><td>13</td><td>130</td></tr><tr><td>x = 2 mm</td><td>210</td><td>110</td></tr></table>

Die Höhe eines Punktes auf dem Schirm hat in diesem Modell keine Bedeutung. Es zählt nur die Stelle x.`,
    zh: `你看到了一个双缝装置，电子源非常弱。屏幕从 −12 mm 到 +12 mm（经过大幅放大）；下方的柱状图统计每一小条里落下了多少电子。

按下“▶ 打开电子源”并选“很少（4/s）”，最初的 20 个电子大约 5 s 内到达。每个电子都是一个单独的点，这些点看起来毫无规律地分散着。

接着你要猜一猜电子非常多时会看到什么。到了 2000 个电子（选“很多（400/s）”约需 5 s），出现了明暗**条纹**：0 mm 处是中央亮纹，±2 mm 和 ±4 mm 处还有亮纹（±6 mm 处也有较弱的亮纹），±1 mm、±3 mm 和 ±5 mm 处是暗纹。

最后你打开了“探测器：电子通过哪条缝？”开关。屏幕被清除，再来 2000 个电子，只形成一个没有条纹的**宽鼓包**。

下面这些数字**实验室并不显示**。它们是根据模型计算出的期望值：2000 个电子中，平均有这么多落在 0.5 mm 宽的一小段里。每一次运行的实际个数都会随机偏离这些值。

<table><tr><th>这一段的中心</th><th>无探测器（期望值）</th><th>有探测器（期望值）</th></tr><tr><td>x = 0 mm</td><td>250</td><td>130</td></tr><tr><td>x = 1 mm</td><td>13</td><td>130</td></tr><tr><td>x = 2 mm</td><td>210</td><td>110</td></tr></table>

在这个模型里，点在屏幕上的高低没有任何意义，只有位置 x 才重要。`,
    en: `You saw a double slit with a very weak electron source. The screen reaches from −12 mm to +12 mm (strongly magnified); below it a bar chart counts how many electrons have landed in each strip.

With "▶ Electron source on" and "few (4/s)" the first 20 electrons arrived in about 5 s. Each one was a single dot, and the dots seemed scattered at random.

Then you had to guess what would be seen after very many electrons. After 2000 electrons (with "many (400/s)" this takes about 5 s) there were bright and dark **stripes**: a bright centre at 0 mm, further bright stripes at ±2 mm and ±4 mm (fainter ones at ±6 mm too), dark ones at ±1 mm, ±3 mm and ±5 mm.

Finally you switched on "Detector: which slit?". The screen was cleared, and from another 2000 electrons only a **broad hump** without stripes arose.

The lab **does not display** the following numbers. They are expected values calculated from the model: this is how many of 2000 electrons are to be expected on average in a section 0.5 mm wide. In a single run the counts differ from them at random.

<table><tr><th>section around</th><th>without detector (expected)</th><th>with detector (expected)</th></tr><tr><td>x = 0 mm</td><td>250</td><td>130</td></tr><tr><td>x = 1 mm</td><td>13</td><td>130</td></tr><tr><td>x = 2 mm</td><td>210</td><td>110</td></tr></table>

The height of a dot on the screen has no meaning in this model. Only the position x counts.`
  },
  why: {
    de: `Ein Elektron ist eine [[materiewelle|Materiewelle]] und wird doch immer als Ganzes nachgewiesen. Die Quantenphysik verbindet beides so: Solange nichts gemessen wird, beschreibt man das Elektron durch die Wellenfunktion ψ. Man kann ψ berechnen wie eine Welle, aber nicht direkt messen. Messbar ist nur, wo Elektronen ankommen. Max Born erkannte 1926: **|ψ|²** gibt an, wie wahrscheinlich jeder Ort ist.

Am Doppelspalt gibt es zwei Möglichkeiten zum Schirm, durch Spalt 1 oder durch Spalt 2. Zu jeder gehört eine Teilwelle, ψ₁ und ψ₂. Ohne Detektor addiert man **zuerst die Wellen** und quadriert dann. Wo Wellenberg auf Wellenberg trifft, ist die Summe groß: heller Streifen. Wo Wellenberg auf Wellental trifft, heben sich beide auf: dunkler Streifen. Das ist [[interferenz]], wie bei Wasserwellen hinter zwei Öffnungen.

Erstaunlich ist: Dort kommt fast nichts an, **weil** beide Spalte offen sind. Und das gilt, obwohl immer nur ein Elektron unterwegs ist. Jedes folgt derselben Verteilung |ψ|². Es ist wie beim Würfeln: Ein einzelner Wurf verrät nichts, tausende Würfe zeigen klar, wie die Chancen verteilt sind. Anders als Würfelergebnisse können sich Wellen aber auslöschen.

Mit einem zuverlässigen Detektor wird irgendwo festgehalten, durch welchen Spalt das Elektron ging. Dann addiert man **nicht mehr die Wellen, sondern die Wahrscheinlichkeiten**: |ψ₁|² + |ψ₂|². Beide Anteile sind nie negativ und können sich nicht aufheben. Die Streifen verschwinden. Dafür muss kein Mensch hinschauen: Es genügt, dass die Information über den Weg vorhanden ist.

Warum sieht man dann nicht zwei helle Flecken? Die Spalte sind so fein, dass sich die Welle hinter jedem weit ausbreitet. Die beiden Verteilungen liegen fast genau aufeinander und bilden einen einzigen Buckel.`,
    zh: `电子是[[materiewelle]]，却总是完整地被探测到。量子物理这样把两者联系起来：只要没有测量，就用波函数 ψ 描述电子。ψ 可以像波一样计算，却不能直接测量。能测量的只是电子到达哪里。马克斯·玻恩在 1926 年认识到：**|ψ|²** 表示每个位置的可能性有多大。

在双缝处，到达屏幕有两种可能：通过缝 1 或通过缝 2。每种可能对应一个分波 ψ₁ 和 ψ₂。没有探测器时，要**先把波相加**，再取平方。波峰遇上波峰的地方，和很大：亮纹。波峰遇上波谷的地方，两者抵消：暗纹。这就是[[interferenz]]，如同水波通过两个开口之后那样。

令人惊讶的是：那里几乎什么也到不了，**正是因为**两条缝都开着。而且每次只有一个电子在飞行时也是如此。每个电子都服从同一个分布 |ψ|²。这就像掷骰子：掷一次看不出什么，掷几千次就清楚地显示出机会是怎样分配的。不过波可以相互抵消，掷骰子的结果却不会。

如果有可靠的探测器，电子通过哪条缝在某处被记录下来。这时**不再把波相加，而是把概率相加**：|ψ₁|² + |ψ₂|²。两部分都不会是负数，无法抵消。条纹消失了。这并不需要有人去看：只要关于路径的信息存在就够了。

那为什么看不到两个亮斑呢？缝非常细，每条缝后面的波都散得很开。两个分布几乎完全重叠，合成一个鼓包。`,
    en: `An electron is a [[materiewelle]] and yet is always detected as a whole. Quantum physics joins the two like this: as long as nothing is measured, the electron is described by the wave function ψ. ψ can be calculated like a wave, but not measured directly. All that can be measured is where electrons arrive. Max Born realised in 1926: **|ψ|²** tells how likely each place is.

At the double slit there are two possible ways to the screen, through slit 1 or through slit 2. Each has a partial wave, ψ₁ and ψ₂. Without a detector you **add the waves first** and then square. Where crest meets crest the sum is large: a bright stripe. Where crest meets trough the two cancel: a dark stripe. This is [[interferenz]], as with water waves behind two openings.

The astonishing thing: almost nothing arrives there **because** both slits are open. And this holds although only one electron is on its way at a time. Each follows the same distribution |ψ|². It is like rolling dice: a single throw tells you nothing, thousands of throws show clearly how the chances are shared out. Unlike results of dice, however, waves can cancel.

With a reliable detector it is recorded somewhere which slit the electron went through. Then you **no longer add the waves but the probabilities**: |ψ₁|² + |ψ₂|². Neither part is ever negative, so they cannot cancel. The stripes vanish. No person has to look for this: it is enough that the information about the path exists.

Why then do you not see two bright spots? The slits are so fine that behind each the wave spreads out widely. The two distributions lie almost exactly on top of each other and form a single hump.`
  },
  formula: {
    intro: {
      de: 'Die Wahrscheinlichkeit, ein Elektron in einem schmalen Abschnitt der Breite w bei x zu finden, ist ungefähr |ψ(x)|² · w. Im Modell dieses Labors hat die Verteilung eine einfache Form.',
      zh: '在 x 处宽度为 w 的一小段里找到电子的概率约为 |ψ(x)|² · w。在本实验的模型中，分布有简单的形式。',
      en: 'The probability of finding an electron in a narrow section of width w at x is about |ψ(x)|² · w. In the model of this lab the distribution has a simple form.'
    },
    eq: 'P = |ψ₁ + ψ₂|²    P_D = |ψ₁|² + |ψ₂|²    P(x) ∝ cos²(π x / s) · E(x)    P_D(x) ∝ E(x)',
    read: {
      de: 'Ohne Detektor: erst die Wellenfunktionen addieren, dann das Betragsquadrat bilden. Mit Detektor: erst die Betragsquadrate bilden, dann addieren.',
      zh: '无探测器：先把波函数相加，再取模的平方。有探测器：先取模的平方，再相加。',
      en: 'Without detector: add the wave functions first, then take the squared magnitude. With detector: take the squared magnitudes first, then add.'
    },
    symbols: [
      ['ψ₁, ψ₂', { de: 'Teilwellen über Spalt 1 und Spalt 2', zh: '经缝 1 和缝 2 的分波', en: 'partial waves via slit 1 and slit 2' }],
      ['P, P_D', { de: 'Wahrscheinlichkeitsdichte ohne bzw. mit Detektor', zh: '无探测器和有探测器时的概率密度', en: 'probability density without and with detector' }],
      ['x', { de: 'Stelle auf dem Schirm in mm', zh: '屏上的位置，单位 mm', en: 'position on the screen in mm' }],
      ['s', { de: 'Streifenabstand, hier 2 mm', zh: '条纹间距，这里是 2 mm', en: 'stripe spacing, here 2 mm' }],
      ['E(x)', { de: 'breiter Buckel des einzelnen Spalts: [sin(π x / 8 mm) / (π x / 8 mm)]², in der Mitte 1', zh: '单缝的宽鼓包：[sin(π x / 8 mm) / (π x / 8 mm)]²，中央为 1', en: 'broad hump of a single slit: [sin(π x / 8 mm) / (π x / 8 mm)]², equal to 1 in the centre' }]
    ],
    example: {
      de: `Jeweils im Vergleich zur Mitte derselben Verteilung (Winkel im Bogenmaß):

**x = 1 mm:** E = (sin(π/8) / (π/8))² = 0,95. Ohne Detektor: cos²(π/2) · 0,95 = **0**. Mit Detektor: **0,95**.

**x = 2 mm:** E = (sin(π/4) / (π/4))² = 0,81. Ohne Detektor: cos²(π) · 0,81 = **0,81**. Mit Detektor: ebenfalls **0,81**.

In der Mitte selbst ist P bei gleich vielen Elektronen etwa doppelt so groß wie P_D. Die Interferenz schafft keine Elektronen, sie verteilt sie nur um.`,
      zh: `各自与同一分布的中央相比（角度用弧度）：

**x = 1 mm：** E = (sin(π/8) / (π/8))² = 0.95。无探测器：cos²(π/2) × 0.95 = **0**。有探测器：**0.95**。

**x = 2 mm：** E = (sin(π/4) / (π/4))² = 0.81。无探测器：cos²(π) × 0.81 = **0.81**。有探测器：同样是 **0.81**。

就中央本身而言，电子总数相同时 P 约为 P_D 的两倍。干涉并不产生电子，只是把它们重新分配。`,
      en: `Each compared with the centre of the same distribution (angles in radians):

**x = 1 mm:** E = (sin(π/8) / (π/8))² = 0.95. Without detector: cos²(π/2) · 0.95 = **0**. With detector: **0.95**.

**x = 2 mm:** E = (sin(π/4) / (π/4))² = 0.81. Without detector: cos²(π) · 0.81 = **0.81**. With detector: **0.81** as well.

In the centre itself, for the same number of electrons P is about twice as large as P_D. Interference creates no electrons, it only redistributes them.`
    },
    deeper: {
      de: 'ψ ist im Allgemeinen eine komplexe Zahl; |ψ|² ist ihr Betragsquadrat. Ausmultipliziert gilt |ψ₁ + ψ₂|² = |ψ₁|² + |ψ₂|² + 2 |ψ₁| |ψ₂| cos Δφ. Der letzte Summand heißt Interferenzterm, Δφ ist der Phasenunterschied der Teilwellen. Er ändert sich längs des Schirms, weil sich der Wegunterschied ändert. Mit |ψ₁| = |ψ₂| schwankt P zwischen null und 4 |ψ₁|², im Mittel 2 |ψ₁|².',
      zh: 'ψ 一般是复数；|ψ|² 是它的模的平方。展开后有 |ψ₁ + ψ₂|² = |ψ₁|² + |ψ₂|² + 2 |ψ₁| |ψ₂| cos Δφ。最后一项叫做干涉项，Δφ 是两个分波的相位差。它沿屏幕变化，因为路程差在变化。当 |ψ₁| = |ψ₂| 时，P 在零和 4 |ψ₁|² 之间起伏，平均为 2 |ψ₁|²。',
      en: 'In general ψ is a complex number; |ψ|² is its squared magnitude. Multiplied out, |ψ₁ + ψ₂|² = |ψ₁|² + |ψ₂|² + 2 |ψ₁| |ψ₂| cos Δφ. The last summand is called the interference term, Δφ is the phase difference of the partial waves. It changes along the screen because the path difference changes. With |ψ₁| = |ψ₂|, P varies between zero and 4 |ψ₁|², on average 2 |ψ₁|².'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Elektron ist über den Schirm verschmiert, |ψ|² zeigt, wie viel von ihm wo ankommt.“', zh: '“电子弥散在屏幕上，|ψ|² 表示它有多少落在哪里。”', en: '"The electron is smeared over the screen, |ψ|² shows how much of it arrives where."' },
      fix: {
        de: 'Am Schirm findet man nie ein Stück Elektron, sondern immer ein ganzes an einer Stelle. |ψ|² beschreibt die Wahrscheinlichkeit, nicht die Verteilung der Ladung eines Treffers.',
        zh: '在屏上从来找不到电子的一小块，总是在某一处找到整个电子。|ψ|² 描述的是概率，而不是一次撞击中电荷的分布。',
        en: 'On the screen you never find a piece of an electron, always a whole one at one place. |ψ|² describes the probability, not how the charge of one hit is spread.'
      }
    },
    {
      claim: { de: '„Die Streifen entstehen, weil sich die Elektronen gegenseitig stoßen.“', zh: '“条纹是因为电子互相碰撞而形成的。”', en: '"The stripes arise because the electrons push one another."' },
      fix: {
        de: 'In diesem Versuch ist immer nur ein Elektron unterwegs, und die Streifen entstehen trotzdem. Das Muster steckt in der Wellenfunktion jedes einzelnen und wird durch viele Treffer sichtbar.',
        zh: '在这个实验中，任何时候都只有一个电子在飞行，条纹照样出现。图样藏在每个电子各自的波函数中，通过大量撞击点才显现出来。',
        en: 'In this experiment only one electron is on its way at any time, and the stripes still arise. The pattern is contained in the wave function of each one and becomes visible through many hits.'
      }
    },
    {
      claim: { de: '„In Wahrheit geht jedes Elektron durch genau einen Spalt, wir wissen nur nicht, durch welchen.“', zh: '“其实每个电子只通过一条缝，只是我们不知道是哪一条。”', en: '"In truth each electron goes through exactly one slit, we just do not know which."' },
      fix: {
        de: 'Dann müsste ohne Detektor |ψ₁|² + |ψ₂|² herauskommen, also der Buckel ohne Streifen. Beobachtet werden aber Streifen. Die einfache Vorstellung „durch einen Spalt, und der andere spielt keine Rolle“ ist also falsch. Die Standard-Quantenphysik schreibt dem Elektron ohne Messung keinen bestimmten Spalt zu.',
        zh: '若是如此，没有探测器时也应得到 |ψ₁|² + |ψ₂|²，即没有条纹的鼓包。但实际观察到的是条纹。所以“只通过一条缝，另一条缝无关紧要”这种简单想法是错的。标准量子物理认为，没有测量时不能说电子通过了某一条确定的缝。',
        en: 'Then without a detector you should get |ψ₁|² + |ψ₂|², the hump without stripes. But stripes are observed. So the simple picture "through one slit, and the other plays no part" is wrong. Standard quantum physics assigns no particular slit to the electron without a measurement.'
      }
    },
    {
      claim: { de: '„Nach vielen Treffern im Dunkeln muss das nächste Elektron bald hell treffen.“', zh: '“暗处落了好几个电子之后，下一个就该落在亮处了。”', en: '"After several hits in the dark, the next electron is due to hit a bright place."' },
      fix: {
        de: 'Kein Elektron weiß etwas von den früheren. Für jedes gelten dieselben Wahrscheinlichkeiten. Die Verteilung wird nur deshalb glatt, weil Zufallsschwankungen bei großen Zahlen im Verhältnis klein werden.',
        zh: '没有哪个电子知道前面发生过什么。每个电子的概率都相同。分布变得平滑，只是因为数目很大时随机起伏相对变小。',
        en: 'No electron knows anything about the earlier ones. The same probabilities hold for each. The distribution becomes smooth only because random fluctuations become small in proportion for large numbers.'
      }
    }
  ],
  life: {
    de: `**Einzelne Elektronen im Labor:** Eine Gruppe um Akira Tonomura nahm 1989 auf, wie sich ein Streifenmuster Punkt für Punkt aus einzelnen Elektronen aufbaut. Statt zweier Spalte teilte dort ein geladener Draht die Elektronenwelle in zwei Wege.

**Elektronenholografie:** Dieselbe Art von Interferenz macht in Elektronenmikroskopen elektrische und magnetische Felder in winzigen Proben sichtbar.

**Zufallszahlen:** Es gibt Geräte, die aus dem unvorhersagbaren Verhalten einzelner [[photon|Photonen]], etwa an einem halbdurchlässigen Spiegel, Zufallszahlen für die Verschlüsselung erzeugen.

Im nächsten Thema, **Die Unschärferelation**, geht es darum, warum man Ort und Impuls eines Teilchens nicht gleichzeitig beliebig genau festlegen kann.`,
    zh: `**实验室里的单个电子：** 1989 年，外村彰的研究组记录下了条纹图样由单个电子一点一点形成的过程。那里不是用两条缝，而是用一根带电细丝把电子波分成两条路径。

**电子全息术：** 同类的干涉使电子显微镜能够显示微小样品中的电场和磁场。

**随机数：** 有一些装置利用单个[[photon]]不可预言的行为（例如在半透半反镜上）产生用于加密的随机数。

下一个主题是**不确定性原理**，讨论为什么不能同时任意精确地确定粒子的位置和动量。`,
    en: `**Single electrons in the laboratory:** in 1989 a group around Akira Tonomura recorded how a stripe pattern builds up dot by dot from single electrons. Instead of two slits, a charged wire there split the electron wave into two paths.

**Electron holography:** the same kind of interference lets electron microscopes make electric and magnetic fields in tiny samples visible.

**Random numbers:** there are devices that use the unpredictable behaviour of single [[photon|photons]], for instance at a half-silvered mirror, to produce random numbers for encryption.

The next topic, **The uncertainty principle**, is about why the position and momentum of a particle cannot both be fixed as precisely as you like.`
  },
  quiz: [
    {
      q: { de: 'An einer Stelle ist |ψ|² dreimal so groß wie an einer anderen. Zwei gleich schmale Abschnitte liegen dort. Was ist nach sehr vielen Elektronen zu erwarten?', zh: '某处的 |ψ|² 是另一处的三倍。在这两处各取一个同样窄的小段。电子非常多时可以预期什么？', en: 'At one place |ψ|² is three times as large as at another. Two equally narrow sections lie there. What is to be expected after very many electrons?' },
      options: [
        { de: 'Im ersten Abschnitt liegen ungefähr dreimal so viele Treffer.', zh: '第一段的撞击点大约是另一段的三倍。', en: 'The first section has about three times as many hits.' },
        { de: 'Im ersten Abschnitt liegen ungefähr neunmal so viele Treffer.', zh: '第一段的撞击点大约是另一段的九倍。', en: 'The first section has about nine times as many hits.' },
        { de: 'Jeder Treffer im ersten Abschnitt trägt die dreifache Ladung.', zh: '落在第一段的每个电子带三倍的电荷。', en: 'Each hit in the first section carries three times the charge.' }
      ],
      answer: 0,
      explain: { de: '|ψ|² ist schon das Quadrat und gibt direkt die Wahrscheinlichkeitsdichte an. Jedes Elektron trägt dieselbe Elementarladung.', zh: '|ψ|² 已经是平方，直接给出概率密度。每个电子都带同样的元电荷。', en: '|ψ|² is already the square and gives the probability density directly. Every electron carries the same elementary charge.' }
    },
    {
      q: { de: 'An einer Stelle haben ψ₁ und ψ₂ gleichen Betrag und entgegengesetztes Vorzeichen. Wie groß ist die Wahrscheinlichkeitsdichte dort ohne Weg-Messung?', zh: '在某处，ψ₁ 和 ψ₂ 大小相等、符号相反。不测量路径时，那里的概率密度是多少？', en: 'At some place ψ₁ and ψ₂ have the same magnitude and opposite sign. How large is the probability density there without a path measurement?' },
      options: [
        { de: 'null', zh: '零', en: 'zero' },
        { de: '2 |ψ₁|²', zh: '2 |ψ₁|²', en: '2 |ψ₁|²' },
        { de: '4 |ψ₁|²', zh: '4 |ψ₁|²', en: '4 |ψ₁|²' }
      ],
      answer: 0,
      explain: { de: 'Zuerst addieren: ψ₁ + ψ₂ = 0, also auch |ψ₁ + ψ₂|² = 0. 2 |ψ₁|² ergäbe sich mit Weg-Messung, 4 |ψ₁|² bei gleichem Vorzeichen.', zh: '先相加：ψ₁ + ψ₂ = 0，所以 |ψ₁ + ψ₂|² = 0。2 |ψ₁|² 是测量路径时的结果，4 |ψ₁|² 是符号相同时的结果。', en: 'Add first: ψ₁ + ψ₂ = 0, so |ψ₁ + ψ₂|² = 0. 2 |ψ₁|² would result with a path measurement, 4 |ψ₁|² for equal signs.' }
    },
    {
      q: { de: 'Der Detektor zeichnet für jedes Elektron den Spalt zuverlässig auf, aber niemand liest die Daten. Was zeigt der Schirm?', zh: '探测器可靠地记录了每个电子通过的缝，但没有人去读这些数据。屏幕显示什么？', en: 'The detector reliably records the slit for every electron, but nobody reads the data. What does the screen show?' },
      options: [
        { de: 'den breiten Buckel ohne Streifen', zh: '没有条纹的宽鼓包', en: 'the broad hump without stripes' },
        { de: 'die Streifen wie ohne Detektor', zh: '与没有探测器时一样的条纹', en: 'the stripes as without a detector' },
        { de: 'zuerst Streifen, die beim Lesen der Daten verschwinden', zh: '先是条纹，读数据时条纹消失', en: 'at first stripes, which vanish when the data are read' }
      ],
      answer: 0,
      explain: { de: 'Entscheidend ist, dass die Weg-Information physikalisch vorhanden ist. Ob ein Mensch sie ansieht, spielt keine Rolle, und bereits gelandete Treffer ändern sich nicht mehr.', zh: '关键在于路径信息在物理上已经存在。有没有人看它无关紧要，已经落下的点也不会再改变。', en: 'What matters is that the path information physically exists. Whether a person looks at it plays no role, and hits already on the screen do not change.' }
    }
  ],
  ledger: [
    { v: 12, calc: () => 12, note: 'screen half width in mm' },
    { v: 5, calc: () => 20 / 4, note: '20 electrons at 4/s; also 2000/400' },
    { v: 2000, calc: () => 400 * 5, note: 'electrons collected (lesson goal)' },
    { v: 0.5, calc: () => 2 * 0.25, note: 'section width in mm' },
    { v: 250, calc: () => { const s = u => u ? (Math.sin(u) / u) ** 2 : 1, I = (a, b, w) => { let t = 0; const n = 4000, h = (b - a) / n; for (let i = 0; i < n; i++) { const x = a + (i + .5) * h; t += (w ? 1 : Math.cos(Math.PI * x / 2) ** 2) * s(Math.PI * x / 8) * h; } return t; }; return Math.round(2000 * I(-.25, .25, false) / I(-12, 12, false) / 10) * 10; }, note: 'hits |x|<0.25 mm, no detector' },
    { v: 130, calc: () => { const s = u => u ? (Math.sin(u) / u) ** 2 : 1, I = (a, b) => { let t = 0; const n = 4000, h = (b - a) / n; for (let i = 0; i < n; i++) t += s(Math.PI * (a + (i + .5) * h) / 8) * h; return t; }; return Math.round(2000 * I(-.25, .25) / I(-12, 12) / 10) * 10; }, note: 'same with detector' },
    { v: 130, calc: () => { const s = u => u ? (Math.sin(u) / u) ** 2 : 1, I = (a, b) => { let t = 0; const n = 4000, h = (b - a) / n; for (let i = 0; i < n; i++) t += s(Math.PI * (a + (i + .5) * h) / 8) * h; return t; }; return Math.round(2000 * I(.75, 1.25) / I(-12, 12) / 10) * 10; }, note: 'hits around 1 mm, with detector' },
    { v: 13, calc: () => { const s = u => u ? (Math.sin(u) / u) ** 2 : 1, I = (a, b) => { let t = 0; const n = 4000, h = (b - a) / n; for (let i = 0; i < n; i++) { const x = a + (i + .5) * h; t += Math.cos(Math.PI * x / 2) ** 2 * s(Math.PI * x / 8) * h; } return t; }; return Math.round(2000 * I(.75, 1.25) / I(-12, 12)); }, note: 'hits around 1 mm, no detector' },
    { v: 210, calc: () => { const s = u => u ? (Math.sin(u) / u) ** 2 : 1, I = (a, b) => { let t = 0; const n = 4000, h = (b - a) / n; for (let i = 0; i < n; i++) { const x = a + (i + .5) * h; t += Math.cos(Math.PI * x / 2) ** 2 * s(Math.PI * x / 8) * h; } return t; }; return Math.round(2000 * I(1.75, 2.25) / I(-12, 12) / 10) * 10; }, note: 'hits around 2 mm, no detector' },
    { v: 110, calc: () => { const s = u => u ? (Math.sin(u) / u) ** 2 : 1, I = (a, b) => { let t = 0; const n = 4000, h = (b - a) / n; for (let i = 0; i < n; i++) t += s(Math.PI * (a + (i + .5) * h) / 8) * h; return t; }; return Math.round(2000 * I(1.75, 2.25) / I(-12, 12) / 10) * 10; }, note: 'hits around 2 mm, with detector' },
    { v: 0.95, calc: () => (Math.sin(Math.PI / 8) / (Math.PI / 8)) ** 2, note: 'E(1 mm)' },
    { v: 0.81, calc: () => (Math.sin(Math.PI / 4) / (Math.PI / 4)) ** 2, note: 'E(2 mm)' }
  ]
});
