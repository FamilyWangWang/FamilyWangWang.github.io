/* M-D07 · Wissen: Das Trägheitsmoment / 转动惯量 / Moment of inertia */
Lab.deep({
  id: 'M-D07',
  lead: {
    de: 'Auch beim Drehen „wehrt“ sich ein Körper dagegen, in Bewegung zu kommen. Das Maß dafür ist das [[traegheitsmoment]] I. Es hängt nicht nur von der Masse ab, sondern davon, **wie weit außen** die Masse sitzt: **I = Σ m · r²**.',
    zh: '转动时，物体同样会“抵抗”被带动起来。量度这种抵抗的是[[traegheitsmoment]] I。它不仅取决于质量，还取决于质量**离转轴有多远**：**I = Σ m · r²**。',
    en: 'In turning too, a body "resists" being set in motion. The measure of this is the [[traegheitsmoment]] I. It depends not only on the mass but on **how far out** the mass sits: **I = Σ m · r²**.'
  },
  seen: {
    de: `Du hattest einen Stab, der sich um eine senkrechte Achse drehen kann. Auf ihm sitzen zwei Massestücke zu je 200 g im Abstand d von der Achse. Ein Faden läuft von der Trommel (Radius 3 cm) über eine Rolle zu einem Gewicht von 50 g. Du lässt das Gewicht los und misst die Zeit, die es für 50 cm Fallstrecke braucht. Reibung gibt es nicht.

Ohne Stab würde das Gewicht frei fallen und die 50 cm in 0,32 s schaffen. Mit dem Stab dauert es bei d = 5 cm schon 2,63 s. Das Gewicht muss ja nicht nur nach unten fallen, es muss auch den Stab in Drehung versetzen.

Dann hast du die Massestücke nach außen geschoben. Das Gewicht blieb dasselbe, die Massestücke auch – trotzdem wurde die Fallzeit immer länger. Die Anzeige im Labor nennt dir dazu jedes Mal das Trägheitsmoment I:

<table><tr><th>d</th><th>I</th><th>Fallzeit t</th><th>Beschleunigung des Gewichts</th></tr><tr><td>5 cm</td><td>0,0030 kg·m²</td><td>2,63 s</td><td>0,145 m/s²</td></tr><tr><td>10 cm</td><td>0,0060 kg·m²</td><td>3,70 s</td><td>0,073 m/s²</td></tr><tr><td>15 cm</td><td>0,0110 kg·m²</td><td>5,00 s</td><td>0,040 m/s²</td></tr><tr><td>20 cm</td><td>0,0180 kg·m²</td><td>6,39 s</td><td>0,024 m/s²</td></tr></table>

Die Beschleunigung in der letzten Spalte ist aus der Fallzeit berechnet (a = 2 · 0,5 m / t²). Sie sinkt von Zeile zu Zeile. Das Gewicht kommt also nicht deshalb langsamer nach unten, weil es leichter geworden wäre, sondern weil der Stab „träger“ geworden ist.`,
    zh: `你有一根可以绕竖直轴转动的杆，杆上有两个配重块，各 200 g，距转轴 d。一根细线从鼓轮（半径 3 cm）出发，绕过滑轮，连到一个 50 g 的砝码。你松开砝码，测量它下落 50 cm 所用的时间。没有摩擦。

没有杆时，砝码自由下落，50 cm 只需 0.32 s。有杆时，d = 5 cm 就已经要 2.63 s。砝码不只是向下落，它还得让杆转起来。

然后你把配重块向外移。砝码没变，配重块也没变——下落时间却越来越长。实验中的读数每次都会显示相应的转动惯量 I：

<table><tr><th>d</th><th>I</th><th>下落时间 t</th><th>砝码的加速度</th></tr><tr><td>5 cm</td><td>0.0030 kg·m²</td><td>2.63 s</td><td>0.145 m/s²</td></tr><tr><td>10 cm</td><td>0.0060 kg·m²</td><td>3.70 s</td><td>0.073 m/s²</td></tr><tr><td>15 cm</td><td>0.0110 kg·m²</td><td>5.00 s</td><td>0.040 m/s²</td></tr><tr><td>20 cm</td><td>0.0180 kg·m²</td><td>6.39 s</td><td>0.024 m/s²</td></tr></table>

最后一列的加速度由下落时间算出（a = 2 · 0.5 m / t²）。它一行比一行小。砝码下落变慢，并不是因为它变轻了，而是因为杆变得更“笨重”了。`,
    en: `You had a rod that can turn about a vertical axis. On it sit two masses of 200 g each at the distance d from the axis. A thread runs from the drum (radius 3 cm) over a pulley to a weight of 50 g. You released the weight and measured the time for a 50 cm drop. There is no friction.

Without the rod the weight would fall freely and take 0.32 s for the 50 cm. With the rod it already takes 2.63 s at d = 5 cm. The weight does not only have to fall, it also has to set the rod turning.

Then you pushed the masses outwards. The weight stayed the same, the masses too – yet the fall time kept getting longer. Each time the lab display tells you the moment of inertia I:

<table><tr><th>d</th><th>I</th><th>fall time t</th><th>acceleration of the weight</th></tr><tr><td>5 cm</td><td>0.0030 kg·m²</td><td>2.63 s</td><td>0.145 m/s²</td></tr><tr><td>10 cm</td><td>0.0060 kg·m²</td><td>3.70 s</td><td>0.073 m/s²</td></tr><tr><td>15 cm</td><td>0.0110 kg·m²</td><td>5.00 s</td><td>0.040 m/s²</td></tr><tr><td>20 cm</td><td>0.0180 kg·m²</td><td>6.39 s</td><td>0.024 m/s²</td></tr></table>

The acceleration in the last column is calculated from the fall time (a = 2 · 0.5 m / t²). It shrinks from row to row. So the weight does not come down more slowly because it got lighter, but because the rod became more "sluggish".`
  },
  why: {
    de: `Bei der geradlinigen Bewegung gilt F = m · a: Je größer die Masse, desto weniger beschleunigt dieselbe Kraft. Beim Drehen gilt die Entsprechung **M = I · α**. Das [[drehmoment]] M ersetzt die Kraft, die Winkelbeschleunigung α die Beschleunigung, und das Trägheitsmoment I ersetzt die Masse.

Warum zählt der Abstand? Stell dir den Stab als viele kleine Massestücke vor. Wenn sich der Stab einmal in der Sekunde dreht, legt ein Massestück nahe der Achse nur einen kleinen Kreis zurück, ein Massestück weit außen einen großen. Es muss also viel schneller sein: Seine Geschwindigkeit ist v = ω · r. Seine Bewegungsenergie ½ · m · v² = ½ · m · r² · ω² wächst deshalb mit r². Dieses r² steckt im Trägheitsmoment.

Der Beitrag der beiden Massestücke ist 2 · M · d² mit M = 200 g. Bei d = 10 cm sind das 0,004 kg·m², bei d = 20 cm schon 0,016 kg·m² – der doppelte Abstand macht den Beitrag **viermal** so groß. Dazu kommt der feste Anteil I₀ = 0,002 kg·m² von Stab und Achse, der sich nicht ändert. Deshalb steigt I insgesamt von 0,0060 auf 0,0180 kg·m² nur auf das Dreifache.

Ein Vergleich aus dem Alltag: Eine Tür mit schweren Metallbeschlägen am äußeren Rand lässt sich schwerer in Schwung bringen als eine, deren Beschläge nahe an den Angeln sitzen – bei gleicher Gesamtmasse.

Ein Trägheitsmoment gibt es nie „für sich allein“, sondern immer **für eine bestimmte Achse**. Dieselben Massestücke haben bei einer anderen Drehachse ein anderes I.`,
    zh: `直线运动中有 F = m · a：质量越大，同样的力产生的加速度越小。转动中与之对应的是 **M = I · α**。[[drehmoment]] M 代替力，角加速度 α 代替加速度，转动惯量 I 代替质量。

为什么距离会起作用？把杆想象成许多小质点。杆每秒转一圈时，靠近转轴的质点只走一个小圆，远处的质点要走一个大圆，所以必须快得多：它的速度是 v = ω · r。它的动能 ½ · m · v² = ½ · m · r² · ω² 因此与 r² 成正比。这个 r² 就包含在转动惯量里。

两个配重块的贡献是 2 · M · d²，其中 M = 200 g。d = 10 cm 时是 0.004 kg·m²，d = 20 cm 时已经是 0.016 kg·m²——距离加倍，贡献变为**四倍**。此外还有杆和轴固定不变的部分 I₀ = 0.002 kg·m²。所以 I 总共从 0.0060 增大到 0.0180 kg·m²，只是原来的三倍。

生活中的比方：总质量相同时，沉重的金属配件装在外侧边缘的门，比配件靠近合页的门更难被推动转起来。

转动惯量从来不是“单独存在”的，而总是**相对于某一根确定的转轴**。同样的配重块，换一根转轴，I 就不同。`,
    en: `In straight-line motion F = m · a holds: the larger the mass, the less the same force accelerates it. In rotation the counterpart is **M = I · α**. The [[drehmoment]] M replaces the force, the angular acceleration α replaces the acceleration, and the moment of inertia I replaces the mass.

Why does the distance count? Think of the rod as many small pieces of mass. If the rod turns once per second, a piece near the axis traces only a small circle, a piece far out a big one. It must therefore be much faster: its speed is v = ω · r. Its kinetic energy ½ · m · v² = ½ · m · r² · ω² grows with r² for that reason. This r² is built into the moment of inertia.

The contribution of the two masses is 2 · M · d² with M = 200 g. At d = 10 cm that is 0.004 kg·m², at d = 20 cm already 0.016 kg·m² – double the distance makes the contribution **four times** as large. On top comes the fixed part I₀ = 0.002 kg·m² of rod and axle, which does not change. That is why I as a whole rises from 0.0060 to 0.0180 kg·m², only to three times.

An everyday comparison: a door with heavy metal fittings along its outer edge is harder to get swinging than one whose fittings sit near the hinges – for the same total mass.

A moment of inertia never exists "on its own" but always **for a particular axis**. The same masses have a different I about a different axis.`
  },
  formula: {
    intro: {
      de: 'Jedes Teilchen des Körpers trägt zur Trägheit beim Drehen bei – umso mehr, je schwerer es ist und je weiter außen es sitzt. Alle Beiträge werden addiert.',
      zh: '物体的每个质点都对转动时的惯性有贡献——质量越大、离转轴越远，贡献越大。把所有贡献加起来即可。',
      en: 'Every particle of the body contributes to the inertia in turning – the more, the heavier it is and the farther out it sits. All contributions are added up.'
    },
    eq: 'I = Σ m · r²',
    read: {
      de: 'I gleich die Summe über alle Teilchen von Masse mal Abstand zur Achse zum Quadrat. Im Experiment: I = I₀ + 2 · M · d².',
      zh: 'I 等于对所有质点求和：质量乘以到转轴距离的平方。在实验中：I = I₀ + 2 · M · d²。',
      en: 'I equals the sum over all particles of mass times the square of the distance from the axis. In the experiment: I = I₀ + 2 · M · d².'
    },
    symbols: [
      ['I', { de: 'Trägheitsmoment in kg·m²', zh: '转动惯量，单位 kg·m²', en: 'moment of inertia in kg·m²' }],
      ['m', { de: 'Masse eines Teilchens in kg', zh: '一个质点的质量，单位 kg', en: 'mass of one particle in kg' }],
      ['r', { de: 'Abstand dieses Teilchens von der Drehachse in m', zh: '该质点到转轴的距离，单位 m', en: 'distance of this particle from the axis of rotation in m' }],
      ['I₀', { de: 'fester Anteil von Stab und Achse, im Labor 0,002 kg·m²', zh: '杆和轴的固定部分，实验中为 0.002 kg·m²', en: 'fixed part of rod and axle, in the lab 0.002 kg·m²' }]
    ],
    example: {
      de: `Für d = 20 cm = 0,2 m: I = 0,002 kg·m² + 2 · 0,2 kg · (0,2 m)² = 0,002 kg·m² + 0,016 kg·m² = **0,018 kg·m²** – das zeigt auch die Anzeige.

Wichtig: Den Abstand in Meter einsetzen, nicht in Zentimeter, und die Masse in Kilogramm (200 g = 0,2 kg). Sonst stimmt die Einheit kg·m² nicht.

Für d = 5 cm trägt jedes Massestück nur 0,2 kg · (0,05 m)² = 0,0005 kg·m² bei, beide zusammen 0,001 kg·m². Zusammen mit I₀ ergibt das die 0,0030 kg·m² aus der Tabelle.`,
      zh: `d = 20 cm = 0.2 m 时：I = 0.002 kg·m² + 2 · 0.2 kg · (0.2 m)² = 0.002 kg·m² + 0.016 kg·m² = **0.018 kg·m²**——读数里显示的也是这个值。

注意：距离要用米代入，不能用厘米；质量用千克（200 g = 0.2 kg）。否则单位 kg·m² 就不对了。

d = 5 cm 时，每个配重块只贡献 0.2 kg · (0.05 m)² = 0.0005 kg·m²，两个一共 0.001 kg·m²。加上 I₀，就是表格中的 0.0030 kg·m²。`,
      en: `For d = 20 cm = 0.2 m: I = 0.002 kg·m² + 2 · 0.2 kg · (0.2 m)² = 0.002 kg·m² + 0.016 kg·m² = **0.018 kg·m²** – the display shows this too.

Important: put the distance in metres, not centimetres, and the mass in kilograms (200 g = 0.2 kg). Otherwise the unit kg·m² does not fit.

For d = 5 cm each mass contributes only 0.2 kg · (0.05 m)² = 0.0005 kg·m², both together 0.001 kg·m². Together with I₀ this gives the 0.0030 kg·m² of the table.`
    },
    deeper: {
      de: `Woher kommt die Fallzeit? Das Gewicht (m = 50 g) fällt mit der Beschleunigung a. Der Faden zieht mit der Kraft S an der Trommel (Radius r = 3 cm). Für das Gewicht gilt m · g − S = m · a. Für die Trommel gilt S · r = I · α mit α = a / r. Daraus folgt S = I · a / r², und eingesetzt: m · g = (m + I / r²) · a. Das Trägheitsmoment wirkt also wie eine zusätzliche, mitbeschleunigte Masse I / r². Bei d = 20 cm ist sie 0,018 kg·m² / (0,03 m)² = 20 kg – gegenüber den 0,05 kg des Gewichts. Damit a = 0,05 kg · 9,81 m/s² / 20,05 kg ≈ 0,024 m/s² und t = √(2 · 0,5 m / a) ≈ 6,39 s. Gäbe es keinen Stab (I = 0), wäre a = g und t = 0,32 s.`,
      zh: `下落时间是怎么来的？砝码（m = 50 g）以加速度 a 下落。细线以拉力 S 拉鼓轮（半径 r = 3 cm）。对砝码：m · g − S = m · a。对鼓轮：S · r = I · α，其中 α = a / r。由此 S = I · a / r²，代入得 m · g = (m + I / r²) · a。所以转动惯量的作用相当于一个一起被加速的额外质量 I / r²。d = 20 cm 时它等于 0.018 kg·m² / (0.03 m)² = 20 kg，而砝码只有 0.05 kg。于是 a = 0.05 kg · 9.81 m/s² / 20.05 kg ≈ 0.024 m/s²，t = √(2 · 0.5 m / a) ≈ 6.39 s。如果没有杆（I = 0），则 a = g，t = 0.32 s。`,
      en: `Where does the fall time come from? The weight (m = 50 g) falls with acceleration a. The thread pulls the drum (radius r = 3 cm) with force S. For the weight: m · g − S = m · a. For the drum: S · r = I · α with α = a / r. So S = I · a / r², and inserted: m · g = (m + I / r²) · a. The moment of inertia thus acts like an additional mass I / r² that is accelerated along. At d = 20 cm it is 0.018 kg·m² / (0.03 m)² = 20 kg – against the 0.05 kg of the weight. So a = 0.05 kg · 9.81 m/s² / 20.05 kg ≈ 0.024 m/s² and t = √(2 · 0.5 m / a) ≈ 6.39 s. Without the rod (I = 0) a = g and t = 0.32 s.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Dieselbe Masse bedeutet dieselbe Trägheit – auch beim Drehen.“', zh: '“质量相同，惯性就相同——转动时也一样。”', en: '"The same mass means the same inertia – in turning too."' },
      fix: {
        de: 'Für das Drehen zählt nicht nur die Masse, sondern auch ihre Lage. Im Experiment waren die Massestücke immer 200 g schwer, und die Fallzeit stieg trotzdem von 2,63 s auf 6,39 s. Je weiter außen die Masse sitzt, desto größer das Trägheitsmoment.',
        zh: '转动时不仅质量有关，质量的位置也有关。实验中配重块始终是 200 g，下落时间却从 2.63 s 增大到 6.39 s。质量离转轴越远，转动惯量越大。',
        en: 'In turning not only the mass counts but also where it sits. In the experiment the masses always weighed 200 g, and the fall time still rose from 2.63 s to 6.39 s. The farther out the mass, the larger the moment of inertia.'
      }
    },
    {
      claim: { de: '„Doppelter Abstand heißt doppeltes Trägheitsmoment.“', zh: '“距离加倍，转动惯量就加倍。”', en: '"Double the distance means double the moment of inertia."' },
      fix: {
        de: 'Der Abstand geht im Quadrat ein. Doppelter Abstand macht den Beitrag der Massestücke viermal so groß (0,004 → 0,016 kg·m²). Das gesamte I wächst hier wegen des festen Anteils I₀ nur auf das Dreifache, und die Fallzeit steigt noch weniger: von 3,70 s auf 6,39 s.',
        zh: '距离以平方形式出现。距离加倍，配重块的贡献变为四倍（0.004 → 0.016 kg·m²）。因为还有固定部分 I₀，总的 I 在这里只变为三倍，下落时间的增幅更小：从 3.70 s 到 6.39 s。',
        en: 'The distance enters squared. Double the distance makes the contribution of the masses four times as large (0.004 → 0.016 kg·m²). Because of the fixed part I₀ the total I grows here only to three times, and the fall time rises even less: from 3.70 s to 6.39 s.'
      }
    },
    {
      claim: { de: '„Das Gewicht wird beim Hinausschieben der Massestücke leichter, deshalb fällt es langsamer.“', zh: '“把配重块向外移时砝码变轻了，所以下落变慢。”', en: '"The weight gets lighter when the masses are pushed out, so it falls more slowly."' },
      fix: {
        de: 'Das Gewicht hat immer 50 g, die Massestücke immer 200 g. Geändert hat sich nur die Verteilung der Masse. Sie macht den Stab schwerer in Drehung zu versetzen, und das bremst das Gewicht.',
        zh: '砝码始终是 50 g，配重块始终是 200 g。改变的只是质量的分布。它使杆更难被带动转起来，从而拖慢了砝码。',
        en: 'The weight is always 50 g, the masses always 200 g. Only the distribution of the mass has changed. It makes the rod harder to set turning, and that slows the weight.'
      }
    },
    {
      claim: { de: '„Ein Körper hat ein Trägheitsmoment, wie er eine Masse hat.“', zh: '“物体有转动惯量，就像它有质量一样。”', en: '"A body has a moment of inertia the way it has a mass."' },
      fix: {
        de: 'Die Masse ist eine Eigenschaft des Körpers. Das Trägheitsmoment gehört zum Körper **und** zu einer Drehachse. Legt man die Achse an eine andere Stelle, ändern sich die Abstände r und damit I.',
        zh: '质量是物体本身的属性。转动惯量则同时属于物体**和**一根转轴。把转轴换个位置，各个距离 r 都变了，I 也就变了。',
        en: 'Mass is a property of the body. The moment of inertia belongs to the body **and** an axis of rotation. Put the axis somewhere else and the distances r change, and with them I.'
      }
    }
  ],
  life: {
    de: `**Schwungrad:** Wer viel Drehenergie speichern will, legt die Masse an den Rand, denn dort bringt sie das größte Trägheitsmoment. Deshalb sind Schwungräder meist Scheiben oder Ringe mit dickem Rand und nicht massive Kugeln.

**Rollen auf der schiefen Ebene:** Ein dünnwandiges Rohr rollt (ohne zu rutschen) langsamer eine schiefe Ebene hinab als ein Vollzylinder gleicher Masse und gleichen Radius, weil bei ihm I = m · R² statt I = ½ · m · R² gilt. Das ist die Aufgabe aus dem Quiz der Lektion.

**Balancieren:** Ein Seiltänzer hält eine lange Stange. Sie hat viel Masse weit außen und damit ein großes Trägheitsmoment. Kippt er zur Seite, geschieht das langsamer, und er hat mehr Zeit zum Ausgleichen.

**Beine beim Laufen:** Ein Bein, das im Knie angewinkelt wird, ist leichter zu schwingen als ein ausgestrecktes: Die Masse ist näher an der Hüfte, I ist kleiner.

Im nächsten Thema, „Drehimpuls und Drehimpulserhaltung“, nutzt du das Trägheitsmoment, um zu verstehen, warum sich eine Eiskunstläuferin schneller dreht, wenn sie die Arme anlegt.`,
    zh: `**飞轮：** 想储存大量转动能，就把质量放在边缘，因为那里贡献的转动惯量最大。所以飞轮多是边缘厚实的圆盘或圆环，而不是实心球。

**斜面上的滚动：** 薄壁圆管无滑动地沿斜面滚下时，比质量、半径相同的实心圆柱慢，因为圆管的 I = m · R²，而不是 I = ½ · m · R²。这就是本课测验中的题目。

**走钢丝：** 走钢丝的人手持一根长杆。杆的很多质量位于远处，转动惯量很大。他向一侧倾倒时，倾倒得更慢，也就有更多时间来调整。

**跑步时的腿：** 膝盖弯曲的腿比伸直的腿更容易摆动：质量离髋关节更近，I 更小。

在下一个主题“角动量与角动量守恒”中，你将用转动惯量来理解：花样滑冰运动员收拢双臂时为什么转得更快。`,
    en: `**Flywheel:** to store a lot of rotational energy, put the mass at the rim, because there it gives the largest moment of inertia. That is why flywheels are mostly discs or rings with a thick rim rather than solid spheres.

**Rolling down an incline:** a thin-walled tube rolling down an incline without slipping is slower than a solid cylinder of the same mass and radius, because for it I = m · R² instead of I = ½ · m · R². That is the question in the quiz of the lesson.

**Balancing:** a tightrope walker holds a long pole. It has much mass far out and therefore a large moment of inertia. If he tips to one side, it happens more slowly, and he has more time to correct.

**Legs when running:** a leg bent at the knee is easier to swing than a straight one: the mass is nearer the hip, I is smaller.

In the next topic, "Angular momentum and its conservation", you will use the moment of inertia to understand why figure skaters spin faster when they pull in their arms.`
  },
  quiz: [
    {
      q: {
        de: 'Zwei Massestücke von je 0,4 kg sitzen 0,5 m links und rechts der Achse (Stab vernachlässigt). Wie groß ist das Trägheitsmoment um diese Achse?',
        zh: '两个各 0.4 kg 的配重块位于转轴左右各 0.5 m 处（忽略杆）。绕此轴的转动惯量是多少？',
        en: 'Two masses of 0.4 kg each sit 0.5 m left and right of the axis (rod neglected). What is the moment of inertia about this axis?'
      },
      options: [
        { de: '0,2 kg·m²', zh: '0.2 kg·m²', en: '0.2 kg·m²' },
        { de: '0,1 kg·m²', zh: '0.1 kg·m²', en: '0.1 kg·m²' },
        { de: '0,4 kg·m²', zh: '0.4 kg·m²', en: '0.4 kg·m²' }
      ],
      answer: 0,
      explain: {
        de: 'I = 2 · m · r² = 2 · 0,4 kg · (0,5 m)² = 0,2 kg·m². 0,1 kg·m² wäre nur ein Massestück, 0,4 kg·m² käme heraus, wenn man den Abstand nicht quadriert.',
        zh: 'I = 2 · m · r² = 2 · 0.4 kg · (0.5 m)² = 0.2 kg·m²。0.1 kg·m² 只是一个配重块的贡献；若不对距离取平方，就会得到 0.4 kg·m²。',
        en: 'I = 2 · m · r² = 2 · 0.4 kg · (0.5 m)² = 0.2 kg·m². 0.1 kg·m² would be just one mass; 0.4 kg·m² results if the distance is not squared.'
      }
    },
    {
      q: {
        de: 'Ein Rotor wird einmal mit I und einmal mit dem doppelten Trägheitsmoment 2 · I um dieselbe Achse gedreht. Das Drehmoment ist beide Male gleich groß, Reibung gibt es nicht. Wie verhält sich die Winkelbeschleunigung beim zweiten Mal?',
        zh: '一个转子绕同一根轴转动，第一次转动惯量为 I，第二次为 2 · I。两次力矩相同，没有摩擦。第二次的角加速度如何？',
        en: 'A rotor is turned once with I and once with double the moment of inertia, 2 · I, about the same axis. The torque is the same both times, there is no friction. How is the angular acceleration the second time?'
      },
      options: [
        { de: 'Sie ist halb so groß.', zh: '是第一次的一半。', en: 'It is half as large.' },
        { de: 'Sie ist doppelt so groß.', zh: '是第一次的两倍。', en: 'It is twice as large.' },
        { de: 'Sie ist gleich groß.', zh: '与第一次相同。', en: 'It is the same.' }
      ],
      answer: 0,
      explain: {
        de: 'Aus M = I · α folgt α = M / I. Bei gleichem M und doppeltem I halbiert sich α.',
        zh: '由 M = I · α 得 α = M / I。M 相同、I 加倍，则 α 减半。',
        en: 'From M = I · α follows α = M / I. With the same M and double I, α is halved.'
      }
    },
    {
      q: {
        de: 'Eine Kreisscheibe und ein dünner Ring haben gleiche Masse und gleichen Radius. Beide sind um ihre Symmetrieachse drehbar und werden aus der Ruhe vom gleichen Drehmoment angetrieben, ohne Reibung. Welcher dreht sich nach derselben Zeit schneller?',
        zh: '一个圆盘和一个细圆环质量相同、半径相同。两者都可绕自己的对称轴转动，从静止开始受到相同的力矩，没有摩擦。经过相同时间后，哪个转得更快？',
        en: 'A disc and a thin ring have the same mass and the same radius. Both can turn about their axis of symmetry and are driven from rest by the same torque, without friction. Which one turns faster after the same time?'
      },
      options: [
        { de: 'Die Scheibe', zh: '圆盘', en: 'The disc' },
        { de: 'Der Ring', zh: '圆环', en: 'The ring' },
        { de: 'Beide gleich schnell', zh: '一样快', en: 'Both equally fast' }
      ],
      answer: 0,
      explain: {
        de: 'Die Scheibe hat I = ½ · m · R², der Ring I = m · R², also doppelt so viel. Wegen α = M / I hat die Scheibe die doppelte Winkelbeschleunigung und ist nach derselben Zeit doppelt so schnell.',
        zh: '圆盘 I = ½ · m · R²，圆环 I = m · R²，是圆盘的两倍。由 α = M / I，圆盘的角加速度是圆环的两倍，相同时间后的角速度也是两倍。',
        en: 'The disc has I = ½ · m · R², the ring I = m · R², twice as much. Because α = M / I, the disc has double the angular acceleration and is twice as fast after the same time.'
      }
    }
  ],
  ledger: [
    { v: 0.32, calc: () => Math.sqrt(2 * 0.5 / 9.81), note: 'free-fall time for 50 cm in s' },
    { v: 2.63, calc: () => { const I = 0.002 + 0.4 * 0.05 ** 2; return Math.sqrt(1 / (0.05 * 9.81 / (0.05 + I / 0.0009))); }, note: 't at d = 5 cm' },
    { v: 3.70, calc: () => { const I = 0.002 + 0.4 * 0.1 ** 2; return Math.sqrt(1 / (0.05 * 9.81 / (0.05 + I / 0.0009))); }, note: 't at d = 10 cm' },
    { v: 5.00, calc: () => { const I = 0.002 + 0.4 * 0.15 ** 2; return Math.sqrt(1 / (0.05 * 9.81 / (0.05 + I / 0.0009))); }, note: 't at d = 15 cm' },
    { v: 6.39, calc: () => { const I = 0.002 + 0.4 * 0.2 ** 2; return Math.sqrt(1 / (0.05 * 9.81 / (0.05 + I / 0.0009))); }, note: 't at d = 20 cm' },
    { v: 0.003, calc: () => 0.002 + 0.4 * 0.05 ** 2, note: 'I at d = 5 cm' },
    { v: 0.006, calc: () => 0.002 + 0.4 * 0.1 ** 2, note: 'I at d = 10 cm' },
    { v: 0.011, calc: () => 0.002 + 0.4 * 0.15 ** 2, note: 'I at d = 15 cm' },
    { v: 0.018, calc: () => 0.002 + 0.4 * 0.2 ** 2, note: 'I at d = 20 cm' },
    { v: 0.145, calc: () => 1 / 2.63 ** 2 * 2 * 0.5, note: 'a at d = 5 cm from table t (rounded)' },
    { v: 0.073, calc: () => 2 * 0.5 / 3.70 ** 2, note: 'a at d = 10 cm' },
    { v: 0.040, calc: () => 2 * 0.5 / 5.00 ** 2, note: 'a at d = 15 cm' },
    { v: 0.024, calc: () => 2 * 0.5 / 6.39 ** 2, note: 'a at d = 20 cm' },
    { v: 0.004, calc: () => 2 * 0.2 * 0.1 ** 2, note: 'contribution of the masses at d = 10 cm' },
    { v: 0.016, calc: () => 2 * 0.2 * 0.2 ** 2, note: 'contribution of the masses at d = 20 cm' },
    { v: 0.0005, calc: () => 0.2 * 0.05 ** 2, note: 'contribution of one mass at d = 5 cm' },
    { v: 0.001, calc: () => 2 * 0.2 * 0.05 ** 2, note: 'contribution of both masses at d = 5 cm' },
    { v: 20, calc: () => 0.018 / 0.03 ** 2, note: 'I / r² at d = 20 cm in kg' },
    { v: 20.05, calc: () => 0.05 + 0.018 / 0.03 ** 2, note: 'm + I / r² at d = 20 cm in kg' },
    { v: 4, calc: () => (0.2 / 0.1) ** 2, note: 'factor of the contribution when the distance doubles' },
    { v: 3, calc: () => 0.018 / 0.006, note: 'factor of I from d = 10 to 20 cm' },
    { v: 0.2, calc: () => 2 * 0.4 * 0.5 ** 2, note: 'quiz 1 result' },
    { v: 0.1, calc: () => 0.4 * 0.5 ** 2, note: 'quiz 1 one mass' },
    { v: 0.4, calc: () => 2 * 0.4 * 0.5, note: 'quiz 1 distance not squared' }
  ]
});
