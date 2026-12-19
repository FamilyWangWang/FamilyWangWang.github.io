/* K-C04 · Wissen: Strahlenschutz / 辐射防护 / Radiation protection */
Lab.deep({
  id: 'K-C04',
  lead: {
    de: 'Wer mit Strahlung umgeht, hält sich an die drei A: **Abstand**, **Abschirmung**, **Aufenthaltsdauer**. Mit Abstand sinkt die Strahlung schnell: doppelter Abstand – nur noch ein Viertel. Eine [[abschirmung|Abschirmung]] aus Blei schwächt γ-Strahlung Schicht für Schicht um die Hälfte. Die Dosis in [[sievert]] wächst außerdem mit der Zeit.',
    zh: '与辐射打交道的人要遵守三条原则：**距离**、**屏蔽**、**停留时间**。距离一大，辐射就迅速减弱：距离加倍，只剩四分之一。铅制[[abschirmung]]每加一层，就把 γ 射线再减掉一半。此外，以[[sievert]]为单位的剂量还会随时间增加。',
    en: 'Anyone who works with radiation follows the three rules: **distance**, **shielding**, **time**. With distance the radiation drops quickly: twice the distance – only a quarter. A lead [[abschirmung|shield]] weakens γ radiation by half, layer after layer. And the dose in [[sievert]] grows with time.'
  },
  seen: {
    de: `Du hattest ein Co-60-Präparat (γ-Strahler) und ein Zählrohr. Der [[nulleffekt]] von etwa 20 Impulsen pro Minute kommt von der natürlichen Umgebungsstrahlung und wird von jeder Messung abgezogen. In der Tabelle steht deshalb nur die Strahlung des Präparats (je 60 s Messzeit, mit etwas zufälliger Streuung):

<table><tr><th>Abstand</th><th>Abschirmung</th><th>Impulse ohne Nulleffekt</th></tr><tr><td>4 cm</td><td>keine</td><td>300</td></tr><tr><td>8 cm</td><td>keine</td><td>75</td></tr><tr><td>12 cm</td><td>keine</td><td>33</td></tr><tr><td>4 cm</td><td>5 mm Blei</td><td>225</td></tr><tr><td>4 cm</td><td>10 mm Blei</td><td>170</td></tr><tr><td>4 cm</td><td>20 mm Blei</td><td>95</td></tr></table>

**Abstand:** Von 4 cm auf 8 cm sank die Zahl von 300 auf 75, also auf ein Viertel. Du hast vorhergesagt, was bei 12 cm passiert: dreifacher Abstand, ein Neuntel, etwa 33 Impulse.

**Abschirmung:** Bei festem Abstand von 4 cm brachten 5 mm Blei die Zählrate von 300 auf 225, 10 mm auf 170 und 20 mm auf 95. Jede etwa 1,2 cm dicke Bleischicht halbiert die Zählrate – von 300 über 150 auf 75 würde man mit 1,2 cm und 2,4 cm kommen.`,
    zh: `你用的是 Co-60 放射源（γ 放射源）和计数管。每分钟约 20 个脉冲的[[nulleffekt]]来自环境中的天然辐射，每次测量都要把它扣除。所以表格里只有放射源本身的辐射（每次测量 60 s，有一些随机涨落）：

<table><tr><th>距离</th><th>屏蔽</th><th>扣除本底后的脉冲数</th></tr><tr><td>4 cm</td><td>无</td><td>300</td></tr><tr><td>8 cm</td><td>无</td><td>75</td></tr><tr><td>12 cm</td><td>无</td><td>33</td></tr><tr><td>4 cm</td><td>5 mm 铅</td><td>225</td></tr><tr><td>4 cm</td><td>10 mm 铅</td><td>170</td></tr><tr><td>4 cm</td><td>20 mm 铅</td><td>95</td></tr></table>

**距离：** 从 4 cm 到 8 cm，数字从 300 降到 75，也就是只剩四分之一。你预测了 12 cm 处的结果：距离变为三倍，只剩九分之一，约 33 个脉冲。

**屏蔽：** 距离固定在 4 cm 时，5 mm 铅使计数率从 300 降到 225，10 mm 降到 170，20 mm 降到 95。每约 1.2 cm 厚的铅层就使计数率减半——用 1.2 cm 和 2.4 cm 的铅，会从 300 降到 150，再降到 75。`,
    en: `You had a Co-60 source (γ emitter) and a counter tube. The [[nulleffekt]] of about 20 counts per minute comes from natural radiation in the surroundings and is subtracted from every measurement. So the table shows only the radiation of the source (60 s per measurement, with some random scatter):

<table><tr><th>Distance</th><th>Shield</th><th>Counts without background</th></tr><tr><td>4 cm</td><td>none</td><td>300</td></tr><tr><td>8 cm</td><td>none</td><td>75</td></tr><tr><td>12 cm</td><td>none</td><td>33</td></tr><tr><td>4 cm</td><td>5 mm lead</td><td>225</td></tr><tr><td>4 cm</td><td>10 mm lead</td><td>170</td></tr><tr><td>4 cm</td><td>20 mm lead</td><td>95</td></tr></table>

**Distance:** From 4 cm to 8 cm the number fell from 300 to 75, a quarter. You predicted what happens at 12 cm: three times the distance, one ninth, about 33 counts.

**Shielding:** At a fixed distance of 4 cm, 5 mm of lead brought the count from 300 to 225, 10 mm to 170 and 20 mm to 95. Every layer of lead about 1.2 cm thick halves the count – 1.2 cm and 2.4 cm of lead would take you from 300 to 150 and then to 75.`
  },
  why: {
    de: `**Warum Abstand so stark wirkt.** Ein kleines Präparat sendet seine γ-Strahlung in alle Richtungen. In 4 cm Abstand verteilt sie sich auf eine Kugelfläche, in 8 cm auf eine Kugelfläche mit vierfacher Fläche – denn die Fläche einer Kugel wächst mit r². Dasselbe Quantum Strahlung verteilt sich auf viermal so viel Fläche, auf jedes Zählrohr-Fenster trifft nur noch ein Viertel. Bei dreifachem Abstand ist es 1/3² = 1/9. Das gilt für eine kleine Quelle, wenn die Luft auf dem kurzen Weg kaum etwas schluckt.

**Warum Blei halbiert.** γ-Strahlung besteht aus einzelnen Photonen. Jedes Photon, das im Blei auf ein Atom trifft, wird mit einer bestimmten Wahrscheinlichkeit verschluckt oder abgelenkt – das gilt für jede Schicht gleich. Darum entfernt jede 1,2 cm dicke Schicht die Hälfte dessen, was bei ihr ankommt. Das ist die [[halbwertsdicke]]. Es bleibt immer ein Rest, auch wenn er klein wird: Mit Blei kommt man nie auf genau null.

**Warum die Zeit zählt.** Die Strahlung trifft den Körper dauernd, und jede Absorption gibt Energie an Zellen ab. Doppelte Zeit am selben Ort bedeutet doppelte Dosis. Strahlenschutz heißt deshalb: nur so lange in der Nähe bleiben, wie nötig. Als Viertes gilt: möglichst schwache Präparate verwenden, denn je kleiner die Aktivität, desto weniger Strahlung kommt überhaupt los.

**Warum der Schutz je nach Strahlung verschieden aussieht.** α-Teilchen verlieren ihre Energie auf wenigen Zentimetern Luft und werden schon von der obersten Hautschicht gestoppt. β-Strahlung stoppen einige Millimeter Aluminium. γ-Strahlung dringt am tiefsten ein und braucht dicke, dichte Schichten wie Blei oder Beton. Gefährlich wird ein α-Strahler erst im Körper, etwa wenn Radon eingeatmet wird: Dann gibt es keine schützende Haut mehr.`,
    zh: `**为什么距离的作用这么大。** 小放射源朝各个方向发出 γ 射线。在 4 cm 处，射线分布在一个球面上；在 8 cm 处，分布在面积为四倍的球面上——因为球面面积随 r² 增大。同样多的辐射分摊到四倍的面积上，落到计数管窗口的只剩四分之一。距离变为三倍，就是 1/3² = 1/9。这适用于小放射源，并且要求空气在这么短的路程上几乎不吸收。

**为什么铅每次减半。** γ 射线由一个个光子组成。光子在铅中遇到原子时，会以一定的概率被吸收或偏转——每一层的概率都一样。所以每 1.2 cm 厚的一层都会去掉到达它的那部分射线的一半。这就是[[halbwertsdicke]]。总会剩下一点，即使很少：用铅永远不可能降到恰好为零。

**为什么时间要紧。** 辐射不断照到身体上，每一次吸收都会把能量交给细胞。在同一地点停留的时间加倍，剂量就加倍。所以辐射防护的意思是：只在附近停留必要的时间。第四点：尽量使用弱放射源，因为活度越小，发出的辐射本来就越少。

**为什么不同射线的防护不一样。** α 粒子在几厘米的空气中就会失去能量，皮肤最外层就能挡住它。β 射线被几毫米厚的铝挡住。γ 射线穿透最深，需要铅或混凝土这样厚而致密的材料。α 放射源只有进入体内才危险，例如吸入氡：那时就没有皮肤保护了。`,
    en: `**Why distance works so strongly.** A small source sends its γ radiation in all directions. At 4 cm it spreads over a spherical surface, at 8 cm over a sphere with four times the area – because the area of a sphere grows with r². The same amount of radiation is spread over four times the area, so only a quarter hits the window of the counter tube. At three times the distance it is 1/3² = 1/9. This holds for a small source when the air absorbs hardly anything over the short path.

**Why lead halves.** γ radiation consists of single photons. Every photon that meets an atom in the lead is absorbed or deflected with a certain probability – the same in every layer. So every 1.2 cm thick layer removes half of what arrives at it. That is the [[halbwertsdicke]]. Something always remains, however little: with lead you never get to exactly zero.

**Why time matters.** The radiation keeps hitting the body, and every absorption hands energy to cells. Twice the time at the same place means twice the dose. Radiation protection therefore means: stay nearby only as long as necessary. A fourth rule: use sources as weak as possible, because the lower the activity, the less radiation is emitted in the first place.

**Why protection looks different for different radiation.** α particles lose their energy within a few centimetres of air and are stopped by the outermost layer of skin. β radiation is stopped by a few millimetres of aluminium. γ radiation penetrates deepest and needs thick, dense layers such as lead or concrete. An α emitter only becomes dangerous inside the body, for instance when radon is breathed in: then there is no protecting skin any more.`
  },
  formula: {
    intro: {
      de: 'Für Abstand und Abschirmung gibt es je eine einfache Regel. Beim Abstand gilt: Zählrate N mal Abstand zum Quadrat bleibt gleich. Bei der Abschirmung zählst du, wie viele Halbwertsdicken d½ in die Schicht passen.',
      zh: '距离和屏蔽各有一条简单的规律。距离方面：计数率 N 乘以距离的平方保持不变。屏蔽方面：数一数屏蔽层里能放下几个半值层 d½。',
      en: 'Distance and shielding each have a simple rule. For distance: the count rate N times the distance squared stays the same. For shielding you count how many half-value thicknesses d½ fit into the layer.'
    },
    eq: 'N(r) = N₀ · (r₀ / r)²     N(d) = N₀ · (1/2)^(d / d½)',
    read: {
      de: 'Zählrate gleich Anfangswert mal Abstandsverhältnis zum Quadrat (oben); Zählrate gleich Anfangswert mal ein halb hoch Schichtdicke durch Halbwertsdicke (unten).',
      zh: '计数率等于初始值乘以距离之比的平方（上式）；计数率等于初始值乘以二分之一的“层厚除以半值层”次方（下式）。',
      en: 'count rate equals initial value times the distance ratio squared (left); count rate equals initial value times one half to the power of layer thickness over half-value thickness (right).'
    },
    symbols: [
      ['N₀', { de: 'Zählrate ohne Nulleffekt am Ausgangspunkt (hier 300 Impulse in 60 s bei r₀ = 4 cm, ohne Schirm)', zh: '起点处扣除本底后的计数（这里在 r₀ = 4 cm、无屏蔽时是 60 s 内 300 个脉冲）', en: 'count without background at the starting point (here 300 counts in 60 s at r₀ = 4 cm, no shield)' }],
      ['r', { de: 'Abstand zur Quelle in cm (r₀: Ausgangsabstand)', zh: '到放射源的距离，单位 cm（r₀：起始距离）', en: 'distance from the source in cm (r₀: starting distance)' }],
      ['d', { de: 'Dicke der Abschirmung in cm', zh: '屏蔽层厚度，单位 cm', en: 'thickness of the shield in cm' }],
      ['d½', { de: 'Halbwertsdicke in cm: Schichtdicke, die die Strahlung halbiert (Co-60-γ in Blei: etwa 1,2 cm)', zh: '半值层，单位 cm：使射线减半的层厚（Co-60 的 γ 射线在铅中约 1.2 cm）', en: 'half-value thickness in cm: layer that halves the radiation (Co-60 γ in lead: about 1.2 cm)' }]
    ],
    example: {
      de: `**Abstand:** Von r₀ = 4 cm auf r = 12 cm: N = 300 · (4 / 12)² = 300 · 1/9 ≈ **33** Impulse – dein Messwert.

**Abschirmung:** 20 mm Blei = 2,0 cm, also d / d½ = 2,0 / 1,2 ≈ 1,67 Halbwertsdicken. N = 300 · (1/2)^1,67 ≈ **95** Impulse. Bei 10 mm sind es 0,83 Halbwertsdicken und N ≈ 168, die Messung zeigte 170 – die kleine Abweichung ist zufällige Streuung.`,
      zh: `**距离：** 从 r₀ = 4 cm 到 r = 12 cm：N = 300 · (4 / 12)² = 300 · 1/9 ≈ **33** 个脉冲——和你的测量值一致。

**屏蔽：** 20 mm 铅 = 2.0 cm，所以 d / d½ = 2.0 / 1.2 ≈ 1.67 个半值层。N = 300 · (1/2)^1.67 ≈ **95** 个脉冲。10 mm 时是 0.83 个半值层，N ≈ 168，测量值为 170——这点小偏差是随机涨落。`,
      en: `**Distance:** From r₀ = 4 cm to r = 12 cm: N = 300 · (4 / 12)² = 300 · 1/9 ≈ **33** counts – your measured value.

**Shielding:** 20 mm of lead = 2.0 cm, so d / d½ = 2.0 / 1.2 ≈ 1.67 half-value thicknesses. N = 300 · (1/2)^1.67 ≈ **95** counts. At 10 mm it is 0.83 half-value thicknesses and N ≈ 168; the measurement showed 170 – the small difference is random scatter.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelter Abstand heißt halbe Strahlung.“', zh: '“距离加倍，辐射减半。”', en: '"Twice the distance means half the radiation."' },
      fix: {
        de: 'Bei einer kleinen Quelle fällt die Strahlung mit dem Quadrat des Abstands: doppelter Abstand – ein Viertel, dreifacher Abstand – ein Neuntel. Dein Messwert von 300 auf 75 Impulse zeigt es.',
        zh: '对于小放射源，辐射随距离的平方减弱：距离加倍——四分之一，距离三倍——九分之一。你的测量值从 300 降到 75 个脉冲就说明了这一点。',
        en: 'For a small source the radiation falls with the square of the distance: twice the distance – a quarter, three times the distance – a ninth. Your measurement from 300 to 75 counts shows it.'
      }
    },
    {
      claim: { de: '„Mit genug Blei ist die γ-Strahlung ganz weg.“', zh: '“铅够厚，γ 射线就完全没有了。”', en: '"With enough lead, the γ radiation is gone completely."' },
      fix: {
        de: 'Jede Halbwertsdicke halbiert nur, was noch ankommt. Es wird beliebig wenig, aber nie genau null. Darum rechnet man im Strahlenschutz mit „weit genug geschwächt“, nicht mit „weg“.',
        zh: '每个半值层只把到达的那部分减掉一半。它可以变得任意小，但永远不会恰好为零。所以辐射防护中说的是“已削弱到足够小”，而不是“没有了”。',
        en: 'Each half-value thickness only halves what still arrives. It becomes as small as you like, but never exactly zero. So radiation protection speaks of "weakened enough", not of "gone".'
      }
    },
    {
      claim: { de: '„Wer bestrahlt wurde, strahlt danach selbst.“', zh: '“被照射过的人，之后自己也会发出辐射。”', en: '"Anyone who was irradiated gives off radiation afterwards."' },
      fix: {
        de: 'Bei einer Bestrahlung von außen, etwa mit γ-Strahlung, gibt der Körper nur Energie auf und wird nicht selbst radioaktiv. Etwas anderes ist Kontamination: Gelangen radioaktive Stoffe auf die Haut oder in den Körper, strahlen sie von dort weiter.',
        zh: '从体外受到照射（例如 γ 射线）时，身体只是吸收了能量，自己不会变成放射性的。污染则是另一回事：放射性物质落到皮肤上或进入体内，就会从那里继续发出辐射。',
        en: 'With irradiation from outside, for example by γ radiation, the body only absorbs energy and does not become radioactive itself. Contamination is different: if radioactive material gets onto the skin or into the body, it keeps radiating from there.'
      }
    },
    {
      claim: { de: '„α-Strahlung ist harmlos, weil sie schon ein Blatt Papier stoppt.“', zh: '“α 射线没有危害，因为一张纸就能挡住它。”', en: '"α radiation is harmless because a sheet of paper already stops it."' },
      fix: {
        de: 'Von außen stimmt das ungefähr – die oberste Hautschicht reicht. Aber wird ein α-Strahler eingeatmet oder verschluckt, sitzt er direkt am Gewebe und gibt seine ganze Energie dort ab. Das macht ihn von innen sehr gefährlich.',
        zh: '从体外来说大致没错——皮肤最外层就够了。但是 α 放射源一旦被吸入或吞下，就直接贴着组织，把全部能量交给组织。这使它从体内看非常危险。',
        en: 'From outside that is roughly right – the outermost layer of skin is enough. But if an α emitter is breathed in or swallowed, it sits right next to the tissue and gives up all its energy there. That makes it very dangerous from inside.'
      }
    }
  ],
  life: {
    de: `**Röntgenpraxis:** Das Personal steht hinter Wänden mit Bleieinlage oder geht aus dem Raum, solange geröntgt wird, und kurze Belichtungszeiten halten die Dosis klein. Bleischürzen schützen Körperteile, die nicht abgebildet werden müssen.

**Dosimeter:** Wer beruflich mit Strahlung arbeitet, trägt ein Dosimeter, das die Dosis über Wochen aufsummiert. So wird kontrolliert, dass die Grenzwerte eingehalten werden.

**Radon im Keller:** In schlecht gelüfteten Räumen kann sich das Edelgas ansammeln. Regelmäßiges Lüften senkt die Konzentration – eine Schutzmaßnahme, die ganz ohne Blei auskommt.

**Zwischenlager:** Radioaktive Abfälle werden in dicken Behältern aus Stahl, Blei oder Beton gelagert – die Abschirmung der drei A, nur im Großen.

Im nächsten Schritt geht es um **Röntgenbilder: warum Knochen hell erscheinen**: Dort siehst du, wie dieselbe Schwächung durch Materie ein Bild vom Körperinneren liefert.`,
    zh: `**X 光诊所：** 拍片时，工作人员站在带铅层的墙后面，或者离开房间，短的曝光时间使剂量保持在很小的范围。铅围裙保护不需要成像的身体部位。

**剂量计：** 职业上接触辐射的人佩戴剂量计，它会把几周内的剂量累加起来，以此检查是否遵守了限值。

**地下室里的氡：** 在通风不好的房间里，这种稀有气体会积聚。经常通风可以降低浓度——这是完全不需要铅的防护措施。

**中间储存库：** 放射性废物存放在钢、铅或混凝土制成的厚容器中——就是三条原则里的屏蔽，只不过规模更大。

下一课是**X 光片：骨头为什么显得明亮**：你会看到，同样的物质对射线的削弱如何给出人体内部的图像。`,
    en: `**X-ray practice:** staff stand behind walls with a lead lining or leave the room while the X-ray is taken, and short exposure times keep the dose small. Lead aprons protect body parts that do not need to be imaged.

**Dosimeters:** people who work with radiation professionally wear a dosimeter that adds up the dose over weeks. This checks that the limits are kept.

**Radon in the cellar:** in badly ventilated rooms the noble gas can build up. Regular airing lowers the concentration – a protective measure that needs no lead at all.

**Interim storage:** radioactive waste is stored in thick containers of steel, lead or concrete – the shielding of the three rules, just on a large scale.

The next lesson is **X-ray images: why bones appear bright**: there you see how the same weakening of radiation by matter gives a picture of the inside of the body.`
  },
  quiz: [
    {
      q: { de: 'Eine kleine γ-Quelle liefert in 1 m Abstand ohne Schirm 400 Impulse pro Minute (ohne Nulleffekt). Wie viele sind es in 4 m Abstand, wenn die Luft nichts absorbiert?', zh: '一个小 γ 放射源在 1 m 处、无屏蔽时每分钟给出 400 个脉冲（已扣除本底）。如果空气不吸收，在 4 m 处是多少？', en: 'A small γ source gives 400 counts per minute (without background) at 1 m with no shield. How many at 4 m if the air absorbs nothing?' },
      options: [
        { de: '25', zh: '25', en: '25' },
        { de: '100', zh: '100', en: '100' },
        { de: '50', zh: '50', en: '50' },
        { de: '200', zh: '200', en: '200' }
      ],
      answer: 0,
      explain: { de: 'Vierfacher Abstand: 1/4² = 1/16, also 400 / 16 = 25. Die 100 Impulse ergäben sich, wenn man einen Viertel statt einem Sechzehntel rechnet.', zh: '距离变为四倍：1/4² = 1/16，所以 400 / 16 = 25。算出 100 是把十六分之一错当成了四分之一。', en: 'Four times the distance: 1/4² = 1/16, so 400 / 16 = 25. 100 would come from using a quarter instead of a sixteenth.' }
    },
    {
      q: { de: 'Die Halbwertsdicke von Blei für eine γ-Strahlung beträgt 1,0 cm. Wie dick muss eine Bleischicht mindestens sein, damit höchstens ein Sechzehntel der Strahlung durchkommt?', zh: '某种 γ 射线在铅中的半值层为 1.0 cm。铅层至少要多厚，才能使最多只有十六分之一的射线通过？', en: 'The half-value thickness of lead for a γ radiation is 1.0 cm. How thick must a lead layer be at least for at most one sixteenth of the radiation to get through?' },
      options: [
        { de: '4,0 cm', zh: '4.0 cm', en: '4.0 cm' },
        { de: '16 cm', zh: '16 cm', en: '16 cm' },
        { de: '8,0 cm', zh: '8.0 cm', en: '8.0 cm' },
        { de: '2,0 cm', zh: '2.0 cm', en: '2.0 cm' }
      ],
      answer: 0,
      explain: { de: '1/16 = (½)⁴, also vier Halbwertsdicken: 4 · 1,0 cm = 4,0 cm. Die Dicke wächst nicht mit dem Nenner, sondern nur mit der Zahl der Halbierungen.', zh: '1/16 = (½)⁴，即四个半值层：4 × 1.0 cm = 4.0 cm。厚度不是随分母增长，而只随减半的次数增长。', en: '1/16 = (½)⁴, so four half-value thicknesses: 4 · 1.0 cm = 4.0 cm. The thickness does not grow with the denominator, only with the number of halvings.' }
    },
    {
      q: { de: 'Jemand bleibt 2 h in 1 m Abstand von einer kleinen γ-Quelle (keine Abschirmung, Absorption in der Luft vernachlässigt). Mit welcher Änderung sinkt die Dosis auf ein Viertel?', zh: '某人在离一个小 γ 放射源 1 m 处停留 2 h（无屏蔽，忽略空气吸收）。做哪一种改变，剂量会降到四分之一？', en: 'Someone stays 2 h at 1 m from a small γ source (no shield, absorption in the air neglected). Which change brings the dose down to a quarter?' },
      options: [
        { de: 'Abstand 2 m, Dauer unverändert 2 h', zh: '距离 2 m，时间仍是 2 h', en: 'Distance 2 m, time unchanged at 2 h' },
        { de: 'Abstand 1,5 m, Dauer unverändert 2 h', zh: '距离 1.5 m，时间仍是 2 h', en: 'Distance 1.5 m, time unchanged at 2 h' },
        { de: 'Abstand unverändert 1 m, Dauer 1 h', zh: '距离仍是 1 m，时间 1 h', en: 'Distance unchanged at 1 m, time 1 h' },
        { de: 'Abstand 1 m, Dauer 1,5 h', zh: '距离仍是 1 m，时间 1.5 h', en: 'Distance 1 m, time 1.5 h' }
      ],
      answer: 0,
      explain: { de: 'Doppelter Abstand gibt ein Viertel der Strahlung, bei gleicher Zeit also ein Viertel der Dosis. 1,5 m gibt nur 1/2,25, und halbe Zeit halbiert die Dosis nur.', zh: '距离加倍使辐射降到四分之一，时间相同，所以剂量也降到四分之一。1.5 m 只给出 1/2.25，时间减半则只使剂量减半。', en: 'Twice the distance gives a quarter of the radiation, so with the same time a quarter of the dose. 1.5 m gives only 1/2.25, and half the time only halves the dose.' }
    }
  ],
  ledger: [
    { v: 300, calc: () => 300, note: 'net counts at 4 cm, no shield (sim)' },
    { v: 75, calc: () => 300 / 4, note: 'net counts at 8 cm' },
    { v: 33, calc: () => 300 / 9, approx: true, note: 'net counts at 12 cm (33.3)' },
    { v: 225, calc: () => 300 * Math.pow(0.5, 0.5 / 1.2), approx: true, note: '5 mm lead (224.7)' },
    { v: 170, calc: () => 300 * Math.pow(0.5, 1 / 1.2), approx: true, note: '10 mm lead (168)' },
    { v: 168, calc: () => 300 * Math.pow(0.5, 1 / 1.2), approx: true, note: '10 mm lead calculated' },
    { v: 95, calc: () => 300 * Math.pow(0.5, 2 / 1.2), approx: true, note: '20 mm lead (94.5)' },
    { v: 150, calc: () => 300 / 2, note: 'one half-value layer' },
    { v: 2.4, calc: () => 2 * 1.2, note: 'two half-value layers in cm' },
    { v: 1.67, calc: () => 2.0 / 1.2, approx: true, note: 'd / d½ at 2.0 cm' },
    { v: 0.83, calc: () => 1.0 / 1.2, approx: true, note: 'd / d½ at 1.0 cm' },
    { v: 25, calc: () => 400 / 16, note: 'quiz 1' },
    { v: 4.0, calc: () => 4 * 1.0, note: 'quiz 2' },
    { v: 2.25, calc: () => 1.5 * 1.5, note: 'quiz 3: 1.5 squared' }
  ]
});
