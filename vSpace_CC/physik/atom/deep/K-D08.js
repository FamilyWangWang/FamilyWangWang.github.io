/* K-D08 · Wissen: PET – Bilder aus Antimaterie / PET：来自反物质的图像 / PET: images from antimatter */
Lab.deep({
  id: 'K-D08',
  lead: {
    de: 'Die PET zeigt, wo im Körper eine schwach radioaktive Substanz hingewandert ist. Jedes [[positron]] aus ihrem Zerfall vernichtet sich mit einem Elektron zu zwei γ-Quanten, die entgegengesetzt davonfliegen. Aus vielen solchen Paaren berechnet ein Computer ein Bild.',
    zh: 'PET 显示一种弱放射性物质在体内跑到了哪里。它衰变放出的每个[[positron]]都会和一个电子湮灭，变成两个朝相反方向飞出的 γ 光子。计算机由大量这样的光子对算出图像。',
    en: 'PET shows where in the body a weakly radioactive substance has gone. Each [[positron]] from its decay annihilates with an electron into two γ quanta that fly off in opposite directions. A computer calculates an image from many such pairs.'
  },
  seen: {
    de: `Im Labor steht ein Detektorring mit 0,4 m Radius, darin ein Körper und als roter Punkt der Tracer. Zuerst hast du vermutet, wohin die beiden γ-Quanten fliegen. Dann hast du mit dem Regler **registrierte Paare** das erste Paar aufgenommen: Zwei Detektoren an den beiden Enden einer geraden Linie leuchten gelb, und die Anzeige nennt **511 keV** für jedes Quant.

Danach ging es um den Ort. Ein Paar liefert nur eine Linie. Ab zwei Linien verschiedener Richtung gibt es einen Schnittpunkt: Bei deinem Tracer lag er bei x = 0,10 m. Mit mindestens 10 Paaren fällt er deutlich ins Auge.

Zuletzt war **Laufzeit messen** eingeschaltet. Bei x = 0 zeigte jedes Paar 0,00 ns. Dann hast du den Tracer nach x = 0,2 m verschoben, und der Wert änderte sich von Paar zu Paar:

<table><tr><th>Paar Nr.</th><th>Laufzeitunterschied Δt</th><th>Abstand s von der Linienmitte</th></tr><tr><td>1</td><td>0,57 ns</td><td>8,5 cm</td></tr><tr><td>2</td><td>0,88 ns</td><td>13,2 cm</td></tr><tr><td>9</td><td>0,27 ns</td><td>4,1 cm</td></tr><tr><td>11</td><td>1,32 ns</td><td>19,7 cm</td></tr></table>

Die Anzeige nennt immer das **letzte** Paar. Der Tracer bewegt sich dabei nicht. Nur die Richtung der Linie ist jedes Mal eine andere.`,
    zh: `实验室里有一个半径 0.4 m 的探测器环，环内是一个身体，红点代表示踪剂。首先你猜了两个 γ 光子飞向哪里。然后你用滑块**记录到的光子对**记录了第一对：位于同一条直线两端的两个探测器亮起黄色，读数显示每个光子是 **511 keV**。

接着的问题是位置。一对光子只给出一条线。有了两条方向不同的线就出现交点：你的示踪剂对应的交点在 x = 0.10 m。记录至少 10 对后，交点就非常醒目。

最后**测量飞行时间**是打开的。在 x = 0 时，每一对都显示 0.00 ns。然后你把示踪剂移到 x = 0.2 m，这个数值就每对各不相同了：

<table><tr><th>第几对</th><th>飞行时间差 Δt</th><th>到连线中点的距离 s</th></tr><tr><td>1</td><td>0.57 ns</td><td>8.5 cm</td></tr><tr><td>2</td><td>0.88 ns</td><td>13.2 cm</td></tr><tr><td>9</td><td>0.27 ns</td><td>4.1 cm</td></tr><tr><td>11</td><td>1.32 ns</td><td>19.7 cm</td></tr></table>

读数总是指**最后**一对。示踪剂并没有移动，只是每次连线的方向不同。`,
    en: `In the lab there is a detector ring with a radius of 0.4 m, inside it a body and, as a red dot, the tracer. First you guessed where the two γ quanta fly. Then you recorded the first pair with the slider **Recorded pairs**: two detectors at the two ends of one straight line light up yellow, and the readout gives **511 keV** for each quantum.

Next came the question of position. One pair only gives a line. As soon as there are two lines with different directions, there is a crossing point: for your tracer it was at x = 0.10 m. With at least 10 pairs it clearly catches the eye.

Finally **Measure the time of flight** was switched on. At x = 0 every pair showed 0.00 ns. Then you moved the tracer to x = 0.2 m, and the value changed from pair to pair:

<table><tr><th>Pair no.</th><th>Time difference Δt</th><th>Distance s from the middle of the line</th></tr><tr><td>1</td><td>0.57 ns</td><td>8.5 cm</td></tr><tr><td>2</td><td>0.88 ns</td><td>13.2 cm</td></tr><tr><td>9</td><td>0.27 ns</td><td>4.1 cm</td></tr><tr><td>11</td><td>1.32 ns</td><td>19.7 cm</td></tr></table>

The readout always refers to the **last** pair. The tracer does not move here. Only the direction of the line is different each time.`
  },
  why: {
    de: `**Woher kommen die Positronen?** Der Tracer ist meist ein dem Traubenzucker sehr ähnlicher Zucker, in dem an einer Stelle das radioaktive Fluor-18 eingebaut ist. Zellen nehmen ihn auf wie Zucker, können ihn aber nicht vollständig verarbeiten, deshalb sammelt er sich in ihnen an. Im F-18-Kern wird beim [[betazerfall|β⁺-Zerfall]] ein Proton zu einem Neutron. Dabei entstehen ein Positron und ein Neutrino. Das Positron wird im Gewebe abgebremst, meist auf weniger als 1 mm Weg, und trifft dann auf ein Elektron.

**Warum zwei Quanten in Gegenrichtung?** Hier gelten zwei Erhaltungssätze. **Energie:** Die ganze Masse der beiden Teilchen wird zu Strahlungsenergie. **Impuls:** Vorher sind beide fast in Ruhe, der Gesamtimpuls ist also praktisch null. Ein einzelnes Quant trägt immer Impuls, es kann deshalb nicht allein entstehen. Zwei Quanten mit gleicher Energie heben ihre Impulse genau dann auf, wenn sie entgegengesetzt fliegen. Stell dir zwei Schlittschuhläufer vor, die sich aus dem Stand voneinander abstoßen: Auch sie gleiten in entgegengesetzte Richtungen.

**Wie wird daraus ein Bild?** Sprechen zwei Detektoren praktisch gleichzeitig an, zählt das Gerät eine **Koinzidenz**: Die Vernichtung geschah irgendwo auf der Verbindungslinie. Ein einzelner Treffer wird verworfen. Wo sich viele Linien häufen, ist viel Tracer. Das Berechnen dieser Verteilung heißt Bildrekonstruktion.

**Was bringt die Laufzeit?** Beide Quanten starten gleichzeitig und sind gleich schnell. Liegt der Startpunkt um s neben der Mitte der Linie, ist ein Weg um s kürzer und der andere um s länger. Der Wegunterschied ist also **2s**. Welcher Detektor zuerst anspricht, verrät die Seite.`,
    zh: `**正电子从哪里来？** 示踪剂通常是一种与葡萄糖非常相似的糖，其中一个位置换上了放射性的氟-18。细胞像吸收糖一样吸收它，却无法把它完全代谢掉，所以它在细胞里越积越多。在 F-18 原子核里，[[betazerfall|β⁺ 衰变]]使一个质子变成中子，同时产生一个正电子和一个中微子。正电子在组织中减速，通常走不到 1 mm，然后遇到一个电子。

**为什么是两个方向相反的光子？** 这里有两条守恒定律起作用。**能量：**两个粒子的全部质量变成辐射能。**动量：**之前两者几乎静止，总动量实际上为零。单个光子总是带有动量，所以不可能只产生一个。两个能量相同的光子，只有朝相反方向飞，动量才恰好抵消。想象两个滑冰的人原地互相推开：他们也会朝相反方向滑去。

**怎样由此得到图像？** 两个探测器几乎同时响应时，设备记为一次**符合**：湮灭就发生在两者连线上的某处。单独的一次命中会被丢弃。许多线密集的地方，示踪剂就多。算出这种分布叫做图像重建。

**飞行时间有什么用？** 两个光子同时出发，速度相同。如果出发点偏离连线中点 s，一条路程就短 s，另一条长 s。所以路程差是 **2s**。哪个探测器先响应，就说明偏向哪一侧。`,
    en: `**Where do the positrons come from?** The tracer is usually a sugar very similar to glucose, with radioactive fluorine-18 built in at one place. Cells take it up like sugar but cannot process it completely, so it builds up inside them. In the F-18 nucleus, [[betazerfall|β⁺ decay]] turns a proton into a neutron. This creates a positron and a neutrino. The positron is slowed down in the tissue, mostly over less than 1 mm, and then meets an electron.

**Why two quanta in opposite directions?** Two conservation laws apply here. **Energy:** the whole mass of both particles becomes radiant energy. **Momentum:** beforehand both are almost at rest, so the total momentum is practically zero. A single quantum always carries momentum, so it cannot be created alone. Two quanta of equal energy cancel their momenta exactly when they fly in opposite directions. Picture two ice skaters who push off from each other from a standstill: they, too, glide in opposite directions.

**How does this become an image?** If two detectors respond practically at the same time, the machine counts a **coincidence**: the annihilation happened somewhere on the connecting line. A single hit is discarded. Where many lines pile up there is a lot of tracer. Calculating this distribution is called image reconstruction.

**What does the time of flight add?** Both quanta start at the same time and are equally fast. If the starting point is s away from the middle of the line, one path is shorter by s and the other longer by s. So the path difference is **2s**. Which detector responds first tells you the side.`
  },
  formula: {
    intro: {
      de: 'Zwei kurze Gleichungen beschreiben die PET: eine für die Energie jedes Quants, eine für den Ort auf der Linie.',
      zh: '两个简短的公式就能描述 PET：一个给出每个光子的能量，另一个给出放射源在线上的位置。',
      en: 'Two short equations describe PET: one for the energy of each quantum, one for the position on the line.'
    },
    eq: 'E_γ = m_e · c²    Δt = 2 · s / c',
    read: {
      de: 'Die Energie eines Quants ist gleich der Elektronenmasse mal c Quadrat. Der Laufzeitunterschied ist gleich zwei mal s durch c.',
      zh: '一个光子的能量等于电子质量乘以 c 的平方。飞行时间差等于两倍的 s 除以 c。',
      en: 'The energy of one quantum equals the electron mass times c squared. The time difference equals two times s divided by c.'
    },
    symbols: [
      ['E_γ', { de: 'Energie eines γ-Quants in keV (Kiloelektronenvolt)', zh: '一个 γ 光子的能量，单位 keV（千电子伏）', en: 'energy of one γ quantum in keV (kiloelectronvolts)' }],
      ['m_e', { de: 'Masse des Elektrons; das Positron hat dieselbe Masse', zh: '电子质量；正电子质量相同', en: 'mass of the electron; the positron has the same mass' }],
      ['c', { de: 'Lichtgeschwindigkeit, rund 3 · 10⁸ m/s, das sind 30 cm je ns', zh: '光速，约 3 × 10⁸ m/s，即每 ns 30 cm', en: 'speed of light, about 3 · 10⁸ m/s, that is 30 cm per ns' }],
      ['s', { de: 'Abstand der Quelle von der Mitte der Linie', zh: '放射源到连线中点的距离', en: 'distance of the source from the middle of the line' }],
      ['Δt', { de: 'Laufzeitunterschied der beiden Quanten in ns (Nanosekunden)', zh: '两个光子的飞行时间差，单位 ns（纳秒）', en: 'difference in flight time of the two quanta in ns (nanoseconds)' }]
    ],
    example: {
      de: `**Energie:** Es verschwinden zwei Teilchen und es entstehen zwei gleiche Quanten. Jedes Quant bekommt also die Ruheenergie eines Teilchens: E_γ = 511 keV, zusammen 1022 keV.

**Laufzeit, Paar Nr. 2:** s = 13,2 cm

Δt = 2 · 13,2 cm / (30 cm/ns) = **0,88 ns**

**Umgekehrt:** Ein Gerät misst Δt auf etwa 0,2 ns genau. Dann ist s = c · Δt / 2 = 30 cm/ns · 0,2 ns / 2 = **3 cm** unsicher.`,
      zh: `**能量：**两个粒子消失，产生两个相同的光子。所以每个光子得到一个粒子的静能：E_γ = 511 keV，合计 1022 keV。

**飞行时间，第 2 对：**s = 13.2 cm

Δt = 2 × 13.2 cm / (30 cm/ns) = **0.88 ns**

**反过来：**设备测量 Δt 的精度约为 0.2 ns。那么 s 的不确定度是 c · Δt / 2 = 30 cm/ns × 0.2 ns / 2 = **3 cm**。`,
      en: `**Energy:** two particles disappear and two equal quanta are created. So each quantum gets the rest energy of one particle: E_γ = 511 keV, together 1022 keV.

**Time of flight, pair no. 2:** s = 13.2 cm

Δt = 2 · 13.2 cm / (30 cm/ns) = **0.88 ns**

**The other way round:** a machine measures Δt to about 0.2 ns. Then s is uncertain by c · Δt / 2 = 30 cm/ns · 0.2 ns / 2 = **3 cm**.`
    },
    deeper: {
      de: 'Ganz genau 180° ist der Winkel in Wirklichkeit nicht: Das Elektron im Gewebe bewegt sich ein wenig, sein Impuls geht auf die beiden Quanten über. Die Abweichung beträgt typisch nur etwa ein halbes Grad. Zusammen mit dem kurzen Weg des Positrons und der Größe der Detektoren begrenzt das die Bildschärfe.',
      zh: '实际上夹角并不是精确的 180°：组织中的电子有一点运动，它的动量会传给两个光子。偏差通常只有约半度。它与正电子走过的那一小段路以及探测器的尺寸一起，限制了图像的清晰度。',
      en: 'In reality the angle is not exactly 180°: the electron in the tissue is moving a little, and its momentum passes to the two quanta. The deviation is typically only about half a degree. Together with the short path of the positron and the size of the detectors, this limits the sharpness of the image.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die beiden 511-keV-Quanten kommen direkt aus dem Fluorkern.“', zh: '“两个 511 keV 光子是直接从氟原子核里发出来的。”', en: '"The two 511 keV quanta come straight out of the fluorine nucleus."' },
      fix: {
        de: 'Aus dem Kern kommen ein Positron und ein Neutrino. Die beiden Quanten entstehen erst danach und außerhalb des Kerns, wenn das Positron auf ein Elektron trifft.',
        zh: '从原子核里出来的是一个正电子和一个中微子。两个光子是之后在原子核外、正电子遇到电子时才产生的。',
        en: 'What comes out of the nucleus is a positron and a neutrino. The two quanta are created only afterwards, outside the nucleus, when the positron meets an electron.'
      }
    },
    {
      claim: { de: '„Mit Laufzeitmessung genügt ein einziges Paar für das fertige Bild.“', zh: '“有了飞行时间测量，一对光子就足以得到完整图像。”', en: '"With time of flight a single pair is enough for the finished image."' },
      fix: {
        de: 'Bei etwa 0,2 ns Messgenauigkeit bleibt der Ort auf der Linie auf rund 3 cm unscharf. Außerdem zeigt ein Paar nur eine einzige Vernichtung, nicht die Verteilung des Tracers. Dafür braucht man sehr viele Paare.',
        zh: '当测量精度约为 0.2 ns 时，线上的位置仍有约 3 cm 的模糊。而且一对光子只代表一次湮灭，并不能说明示踪剂的分布。要知道分布，需要非常多的光子对。',
        en: 'With a timing precision of about 0.2 ns the position on the line stays blurred by about 3 cm. Besides, one pair shows only a single annihilation, not the distribution of the tracer. For that you need very many pairs.'
      }
    },
    {
      claim: { de: '„Alles, was im PET-Bild hell leuchtet, ist ein Tumor.“', zh: '“PET 图像里发亮的地方都是肿瘤。”', en: '"Everything that lights up in a PET image is a tumour."' },
      fix: {
        de: 'Hell ist, wo sich viel Tracer befindet. Bei Zucker mit F-18 gilt das auch für das gesunde Gehirn, für Entzündungen und für die Harnblase, über die ein Teil ausgeschieden wird. Ärztinnen und Ärzte müssen das Bild deuten.',
        zh: '发亮说明那里示踪剂多。用含 F-18 的糖时，健康的大脑、发炎的部位以及膀胱（一部分示踪剂经它排出）也会很亮。图像需要由医生来解读。',
        en: 'Bright means there is a lot of tracer. With F-18 sugar this is also true of the healthy brain, of inflammations and of the bladder, through which part of it is excreted. Doctors have to interpret the image.'
      }
    },
    {
      claim: { de: '„Nach der Untersuchung bleibt man wochenlang radioaktiv.“', zh: '“检查之后人体会带放射性好几个星期。”', en: '"After the examination you stay radioactive for weeks."' },
      fix: {
        de: 'F-18 hat eine [[halbwertszeit]] von rund 110 Minuten. Nach einem Tag sind das etwa 13 Halbwertszeiten: Weniger als ein Fünftausendstel ist noch nicht zerfallen. Ein Teil wird zudem ausgeschieden.',
        zh: 'F-18 的[[halbwertszeit]]约为 110 分钟。一天相当于约 13 个半衰期：尚未衰变的不到五千分之一。何况还有一部分被排出体外。',
        en: 'F-18 has a [[halbwertszeit]] of about 110 minutes. One day is about 13 half-lives: less than one five-thousandth has not yet decayed. Part of it is also excreted.'
      }
    }
  ],
  life: {
    de: `**Krebsmedizin:** Mit PET lassen sich Tumoren und Tochtergeschwülste suchen und prüfen, ob eine Therapie wirkt. Oft ist das Gerät mit einem Computertomografen kombiniert: Das CT zeigt den Körperbau, die PET den Stoffwechsel.

**Gehirn:** Ärzte nutzen PET auch, um bestimmte Formen von Demenz zu erkennen, und die Forschung schaut damit dem arbeitenden Gehirn zu.

**Herstellung:** F-18 wird in Teilchenbeschleunigern erzeugt, meist in einem Zyklotron. Wegen der kurzen Halbwertszeit muss der Tracer rasch zur Klinik.

Im nächsten Thema, **Der Bragg-Peak: Protonen gegen Tumoren**, geht es nicht mehr darum, Tumoren zu finden, sondern sie gezielt zu bestrahlen.`,
    zh: `**肿瘤医学：**PET 可以用来寻找肿瘤和转移灶，检查治疗是否有效。它常常和 CT 组合在一台设备里：CT 显示身体结构，PET 显示新陈代谢。

**大脑：**医生也用 PET 来识别某些类型的痴呆症，研究人员则用它观察工作中的大脑。

**制备：**F-18 在粒子加速器中产生，通常用回旋加速器。由于半衰期短，示踪剂必须尽快送到医院。

下一个主题**布拉格峰：用质子对付肿瘤**不再是寻找肿瘤，而是有针对性地照射它们。`,
    en: `**Cancer medicine:** PET can be used to search for tumours and secondary growths and to check whether a treatment is working. The machine is often combined with a CT scanner: CT shows the structure of the body, PET shows metabolism.

**Brain:** doctors also use PET to recognise certain forms of dementia, and researchers use it to watch the brain at work.

**Production:** F-18 is made in particle accelerators, usually in a cyclotron. Because of the short half-life the tracer has to reach the hospital quickly.

The next topic, **The Bragg peak: protons against tumours**, is no longer about finding tumours but about irradiating them precisely.`
  },
  quiz: [
    {
      q: { de: 'Die Quelle ist 6 cm von der Mitte einer Linie entfernt (c = 30 cm/ns). Wie groß ist der Laufzeitunterschied?', zh: '放射源距某条连线的中点 6 cm（c = 30 cm/ns）。飞行时间差是多少？', en: 'The source is 6 cm from the middle of a line (c = 30 cm/ns). How big is the time difference?' },
      options: [
        { de: '0,4 ns', zh: '0.4 ns', en: '0.4 ns' },
        { de: '0,2 ns', zh: '0.2 ns', en: '0.2 ns' },
        { de: '4 ns', zh: '4 ns', en: '4 ns' }
      ],
      answer: 0,
      explain: { de: 'Der Wegunterschied ist 2 · 6 cm = 12 cm, also Δt = 12 cm / (30 cm/ns) = 0,4 ns. Wer nur mit 6 cm rechnet, erhält 0,2 ns.', zh: '路程差是 2 × 6 cm = 12 cm，所以 Δt = 12 cm / (30 cm/ns) = 0.4 ns。只用 6 cm 计算就会得到 0.2 ns。', en: 'The path difference is 2 · 6 cm = 12 cm, so Δt = 12 cm / (30 cm/ns) = 0.4 ns. Using only 6 cm gives 0.2 ns.' }
    },
    {
      q: { de: 'Ein Positron und ein Elektron vernichten sich in Ruhe. Warum kann dabei nicht nur ein einziges γ-Quant mit 1022 keV entstehen (ohne weitere Teilchen oder Kerne als Partner)?', zh: '一个正电子和一个电子在静止时湮灭。为什么不能只产生一个 1022 keV 的 γ 光子（没有其他粒子或原子核参与）？', en: 'A positron and an electron annihilate at rest. Why can this not produce just a single γ quantum of 1022 keV (with no other particle or nucleus taking part)?' },
      options: [
        { de: 'Der Impuls wäre nicht erhalten: Vorher ist er null, ein einzelnes Quant hat aber Impuls.', zh: '动量会不守恒：之前动量为零，而单个光子带有动量。', en: 'Momentum would not be conserved: before it is zero, but a single quantum has momentum.' },
        { de: 'Die Energie wäre nicht erhalten: 1022 keV sind zu viel.', zh: '能量会不守恒：1022 keV 太多了。', en: 'Energy would not be conserved: 1022 keV is too much.' },
        { de: 'Die Ladung wäre nicht erhalten: Vorher ist sie positiv.', zh: '电荷会不守恒：之前总电荷为正。', en: 'Charge would not be conserved: before it is positive.' }
      ],
      answer: 0,
      explain: { de: 'Die Energie würde stimmen (2 · 511 keV) und die Ladung auch (+1 und −1 ergeben 0). Nur der Impuls passt nicht.', zh: '能量是对得上的（2 × 511 keV），电荷也对得上（+1 和 −1 之和为 0）。只有动量不符。', en: 'The energy would fit (2 · 511 keV) and so would the charge (+1 and −1 give 0). Only the momentum does not.' }
    },
    {
      q: { de: 'F-18 hat eine Halbwertszeit von 110 Minuten. Welcher Anteil einer Probe ist nach 220 Minuten noch nicht zerfallen?', zh: 'F-18 的半衰期是 110 分钟。220 分钟后，样品中还有多大比例没有衰变？', en: 'F-18 has a half-life of 110 minutes. What fraction of a sample has not yet decayed after 220 minutes?' },
      options: [
        { de: 'ein Viertel', zh: '四分之一', en: 'one quarter' },
        { de: 'nichts mehr', zh: '一点不剩', en: 'nothing at all' },
        { de: 'die Hälfte', zh: '一半', en: 'one half' }
      ],
      answer: 0,
      explain: { de: '220 Minuten sind zwei Halbwertszeiten: erst die Hälfte, dann die Hälfte davon, also ein Viertel.', zh: '220 分钟是两个半衰期：先剩一半，再剩这一半的一半，即四分之一。', en: '220 minutes are two half-lives: first one half, then half of that, so one quarter.' }
    }
  ],
  ledger: [
    { v: 0.4, calc: () => 0.4, note: 'ring radius in m; also quiz Δt = 2·6/30' },
    { v: 511, calc: () => 9.1093837e-31 * 299792458 ** 2 / 1.602176634e-19 / 1000, note: 'electron rest energy keV' },
    { v: 0.10, calc: () => 0.1, note: 'tracer position in tasks 1 and 2' },
    { v: 0.57, calc: () => { const p = (x => x - Math.floor(x))(Math.sin(12.3) * 43758.5453) * Math.PI; return 2 * 0.2 * Math.abs(Math.cos(p)) / 3e8 * 1e9; }, note: 'pair 1 Δt at x=0.2' },
    { v: 8.5, calc: () => 20 * Math.abs(Math.cos((x => x - Math.floor(x))(Math.sin(12.3) * 43758.5453) * Math.PI)), note: 'pair 1 s cm' },
    { v: 0.88, calc: () => 2 * 0.2 * Math.abs(Math.cos((x => x - Math.floor(x))(Math.sin(91.7 + 12.3) * 43758.5453) * Math.PI)) / 3e8 * 1e9, note: 'pair 2 Δt' },
    { v: 13.2, calc: () => 20 * Math.abs(Math.cos((x => x - Math.floor(x))(Math.sin(91.7 + 12.3) * 43758.5453) * Math.PI)), note: 'pair 2 s cm' },
    { v: 0.27, calc: () => 2 * 0.2 * Math.abs(Math.cos((x => x - Math.floor(x))(Math.sin(8 * 91.7 + 12.3) * 43758.5453) * Math.PI)) / 3e8 * 1e9, note: 'pair 9 Δt' },
    { v: 4.1, calc: () => 20 * Math.abs(Math.cos((x => x - Math.floor(x))(Math.sin(8 * 91.7 + 12.3) * 43758.5453) * Math.PI)), note: 'pair 9 s cm' },
    { v: 1.32, calc: () => 2 * 0.2 * Math.abs(Math.cos((x => x - Math.floor(x))(Math.sin(10 * 91.7 + 12.3) * 43758.5453) * Math.PI)) / 3e8 * 1e9, note: 'pair 11 Δt' },
    { v: 19.7, calc: () => 20 * Math.abs(Math.cos((x => x - Math.floor(x))(Math.sin(10 * 91.7 + 12.3) * 43758.5453) * Math.PI)), note: 'pair 11 s cm' },
    { v: 1022, calc: () => 2 * 511, note: 'two quanta' },
    { v: 3, calc: () => 30 * 0.2 / 2, note: 's uncertainty cm' },
    { v: 110, calc: () => 109.8, approx: true, note: 'F-18 half-life min' },
    { v: 13, calc: () => Math.round(24 * 60 / 110), note: 'half-lives per day' },
    { v: 220, calc: () => 2 * 110, note: 'quiz two half-lives' }
  ]
});
