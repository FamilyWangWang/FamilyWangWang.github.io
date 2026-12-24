/* I-C10 · Wissen: Zehnerpotenzen und Volumeneinheiten / 10 的幂与体积单位 / Powers of ten and units of volume */
Lab.deep({
  id: 'I-C10',
  lead: {
    de: 'Wird die Kante eines Würfels 10-mal so lang, so wird sein [[volumen|Volumen]] nicht 10-mal, sondern **1000-mal** so groß. **Zehnerpotenzen** wie 10³ oder 10⁻³ schreiben solche großen und kleinen Faktoren kurz auf und machen das Umrechnen von Einheiten leicht.',
    zh: '正方体的棱长变成 10 倍，它的[[volumen|体积]]不是变成 10 倍，而是变成 **1000 倍**。像 10³ 或 10⁻³ 这样的 **10 的幂**能简短地写出很大和很小的倍数，让单位换算变得容易。',
    en: 'If the edge of a cube becomes 10 times as long, its [[volumen|volume]] does not become 10 times but **1000 times** as large. **Powers of ten** such as 10³ or 10⁻³ write such large and small factors briefly and make converting units easy.'
  },
  seen: {
    de: `Im Labor steht ein großer, durchsichtiger Würfel. Seine Kante und die Kante eines kleinen, orangefarbenen Würfels stellst du mit **großer Würfel: Kante** und **kleiner Würfel: Kante** ein. Die Anzeige sagt, wie viele kleine Würfel in den großen passen.

Unter der 3D-Ansicht steht außerdem ein Diagramm mit den vier Einheiten mm³, cm³, dm³ (= 1 L) und m³ untereinander. Die beiden gewählten Einheiten sind dort fett hervorgehoben, und rechts steht die Anzahl als Zehnerpotenz. Zwischen zwei benachbarten Zeilen liest du „· 1000 = 10³“: Gehst du nach oben zur kleineren Einheit, wird die Zahl 1000-mal so groß.

Am Anfang hatte der große Würfel 1 dm Kantenlänge (er fasst 1 Liter), der kleine 1 cm. Unten lag eine Schicht aus 10 · 10 = 100 Zentimeterwürfeln, und eine Säule an einer Ecke deutete die Höhe an. Weil 10 solche Schichten übereinander passen, sind es 1000 Würfel.

Dann hast du vermutet, wie viele Zentimeterwürfel in einen Kubikmeter passen. Richtig ist 1 000 000.

In der ersten Aufgabe hast du den großen Würfel auf 1 cm und den kleinen auf 1 mm gestellt: wieder 1000 Stück. Jede Kante des großen Würfels ist hier 10-mal so lang wie die des kleinen. In der zweiten Aufgabe hast du die beiden Einheiten mit dem Faktor 10⁹ gefunden: m³ und mm³.

<table><tr><th>großer Würfel</th><th>kleiner Würfel</th><th>Anzahl</th><th>als Potenz</th></tr><tr><td>1 cm³</td><td>1 mm³</td><td>1000</td><td>10³</td></tr><tr><td>1 dm³</td><td>1 cm³</td><td>1000</td><td>10³</td></tr><tr><td>1 m³</td><td>1 cm³</td><td>1 000 000</td><td>10⁶</td></tr><tr><td>1 m³</td><td>1 mm³</td><td>1 000 000 000</td><td>10⁹</td></tr></table>

Liegen die Kanten um mehr als den Faktor 10 auseinander, zeigt die 3D-Ansicht nur noch einen einzigen winzigen Würfel in der Ecke. Er ist dort größer gezeichnet, als er maßstäblich wäre, damit du ihn überhaupt siehst. Die richtige Anzahl liest du in der Anzeige und im Diagramm ab.`,
    zh: `实验室里有一个透明的大正方体。用**大正方体：棱长**和**小正方体：棱长**来设置它和一个橙色小正方体的棱长。读数告诉你大正方体里能放进多少个小正方体。

3D 画面下方还有一个图表，从上到下列着四个单位 mm³、cm³、dm³（= 1 L）和 m³。选中的两个单位在那里加粗显示，右边用 10 的幂写出个数。相邻两行之间写着“· 1000 = 10³”：向上换成更小的单位，数值就变成 1000 倍。

开始时大正方体棱长 1 dm，也就是 1 升，小正方体棱长 1 cm。底部铺了一层 10 · 10 = 100 个 1 cm 的小正方体，角上的一根柱子表示高度方向。因为这样的层可以叠 10 层，所以一共 1000 个。

然后你猜了一立方米能放进多少个 1 cm 的小正方体。正确答案是 1 000 000。

在第一个任务中，你把大正方体设为 1 cm，小正方体设为 1 mm：又是 1000 个。这里大正方体的每条棱都是小正方体棱长的 10 倍。在第二个任务中，你找到了进率为 10⁹ 的两个单位：m³ 和 mm³。

<table><tr><th>大正方体</th><th>小正方体</th><th>个数</th><th>写成幂</th></tr><tr><td>1 cm³</td><td>1 mm³</td><td>1000</td><td>10³</td></tr><tr><td>1 dm³</td><td>1 cm³</td><td>1000</td><td>10³</td></tr><tr><td>1 m³</td><td>1 cm³</td><td>1 000 000</td><td>10⁶</td></tr><tr><td>1 m³</td><td>1 mm³</td><td>1 000 000 000</td><td>10⁹</td></tr></table>

如果两条棱长相差不止 10 倍，3D 画面就只在角上显示一个极小的正方体。为了让你看得见，它画得比按比例应有的大小要大。正确的个数要看读数和图表。`,
    en: `In the lab there is a large transparent cube. You set its edge and the edge of a small orange cube with **Big cube: edge** and **Small cube: edge**. The readout tells you how many small cubes fit into the big one.

Below the 3D view there is also a diagram listing the four units mm³, cm³, dm³ (= 1 L) and m³ one below the other. The two chosen units are shown in bold there, and on the right the number appears as a power of ten. Between two neighbouring rows you read “· 1000 = 10³”: going up to the smaller unit, the number becomes 1000 times as large.

At first the big cube had a 1 dm edge, so it was one litre, and the small one 1 cm. At the bottom lay a layer of 10 · 10 = 100 centimetre cubes, and a column at one corner indicated the height. Since 10 such layers fit on top of each other, there are 1000 cubes.

Then you guessed how many centimetre cubes fit into a cubic metre. The right answer is 1,000,000.

In the first task you set the big cube to 1 cm and the small one to 1 mm: again 1000 of them. Here each edge of the big cube is 10 times as long as that of the small one. In the second task you found the two units with the factor 10⁹: m³ and mm³.

<table><tr><th>big cube</th><th>small cube</th><th>number</th><th>as a power</th></tr><tr><td>1 cm³</td><td>1 mm³</td><td>1000</td><td>10³</td></tr><tr><td>1 dm³</td><td>1 cm³</td><td>1000</td><td>10³</td></tr><tr><td>1 m³</td><td>1 cm³</td><td>1,000,000</td><td>10⁶</td></tr><tr><td>1 m³</td><td>1 mm³</td><td>1,000,000,000</td><td>10⁹</td></tr></table>

If the edges differ by more than a factor of 10, the 3D view shows only a single tiny cube in the corner. It is drawn larger there than it would be to scale, so that you can see it at all. You read the correct number in the readout and the diagram.`
  },
  why: {
    de: `**Warum zählt die Kante dreimal?** Denk an einen Würfel, dessen Kante 10-mal so lang ist wie die des kleinen. Lege zuerst eine Reihe: Es passen 10 Würfel nebeneinander. 10 solche Reihen füllen den Boden, das sind 10 · 10 = 100. Und 10 solche Schichten füllen den ganzen Würfel: 10 · 10 · 10 = 1000. Ein Körper hat Länge, Breite **und** Höhe, und in jeder Richtung kommt der Faktor 10 einmal vor. Bei einer Strecke zählt nur eine Richtung, bei einer Fläche zwei, bei einem Volumen drei. Deshalb kommt immer die Hochzahl 3 vor, wenn man Volumeneinheiten aus Längeneinheiten herleitet: 1 m³ = (10 dm)³. Die Klammer ist wichtig, denn die Hochzahl gilt für die Zahl **und** für die Einheit.

**Was ist eine Zehnerpotenz?** 10³ bedeutet: die 10 dreimal als Faktor. Die Hochzahl zählt die Faktoren und bei 1, 2, 3, … auch die Nullen hinter der 1.

**Warum darf man Hochzahlen addieren und malnehmen?** Weil du nur Zehnen abzählst. In 10² · 10³ stehen erst zwei und dann noch drei Zehnen als Faktoren, zusammen fünf: 10⁵. In (10³)³ steht eine Gruppe aus drei Zehnen dreimal da, also neun Zehnen: 10⁹. Genau das passiert von m³ zu mm³: In jeder der drei Richtungen steckt der Faktor 10³.

**Und negative Hochzahlen?** Schau dir die Reihe an: 1000, 100, 10. Bei jedem Schritt wird durch 10 geteilt, und die Hochzahl sinkt um 1. Setzt man das Muster fort, kommt 10⁰ = 1, dann 10⁻¹ = 0,1, dann 10⁻² = 0,01 und 10⁻³ = 0,001. So ist die Schreibweise festgelegt, damit die Rechenregeln weiter gelten. Zum Beispiel ist 10³ · 10⁻³ = 10⁰, also 1000 · 0,001 = 1.

**So rechnest du Volumeneinheiten um.** Überlege zuerst, ob die neue Einheit kleiner oder größer ist. Zur kleineren Einheit wird die Zahl größer, du nimmst mit 1000 pro Schritt mal. Zur größeren Einheit wird sie kleiner, du teilst durch 1000 pro Schritt. Ein Beispiel: 45 000 cm³ sollen in m³ angegeben werden. Von cm³ über dm³ zu m³ sind es zwei Schritte, du teilst also durch 10⁶: 45 000 : 1 000 000 = 0,045. Es sind 0,045 m³. Die Probe in Litern passt dazu: 45 000 cm³ sind 45 dm³, also 45 L, und 0,045 · 1000 L sind ebenfalls 45 L.

Ein Vergleich aus dem Alltag: In eine Schachtel passen 10 Stifte, in einen Karton 10 Schachteln, in eine Kiste 10 Kartons. Jede Stufe nimmt mal 10, und du musst nur die Stufen zählen.`,
    zh: `**为什么棱长要算三次？**想象一个正方体，它的棱长是小正方体的 10 倍。先摆一排：能并排放 10 个。10 排铺满底面，一共 10 · 10 = 100 个。10 层填满整个正方体：10 · 10 · 10 = 1000 个。立体有长、宽**和**高，每个方向上 10 这个倍数都出现一次。线段只算一个方向，面积算两个，体积算三个。所以从长度推出体积单位时总要取三次方：1 m³ = (10 dm)³。括号很重要，因为指数既管数，**也**管单位。

**什么是 10 的幂？**10³ 表示 3 个 10 相乘。指数数的是因数的个数；当指数是 1、2、3……时，它也是 1 后面零的个数。

**为什么指数可以相加、相乘？**因为你只是在数有几个 10。10² · 10³ 里先有两个 10，再有三个 10 作因数，一共五个：10⁵。(10³)³ 是“三个 10 一组”出现三次，也就是九个 10：10⁹。从 m³ 到 mm³ 正是这样：三个方向上每个方向都有倍数 10³。

**那负指数呢？**看这一列：1000、100、10。每一步都除以 10，指数减 1。把规律继续下去，得到 10⁰ = 1，然后 10⁻¹ = 0.1、10⁻² = 0.01 和 10⁻³ = 0.001。这样规定写法，是为了让运算法则继续成立。例如 10³ · 10⁻³ = 10⁰，也就是 1000 · 0.001 = 1。

**怎样换算体积单位。**先想一想新单位更小还是更大。换成更小的单位，数值变大，每一级乘以 1000。换成更大的单位，数值变小，每一级除以 1000。例子：把 45 000 cm³ 用 m³ 表示。从 cm³ 经过 dm³ 到 m³ 是两级，所以除以 10⁶：45 000 ÷ 1 000 000 = 0.045，即 0.045 m³。用升来验算也吻合：45 000 cm³ 是 45 dm³，也就是 45 L，而 0.045 · 1000 L 同样是 45 L。

生活中的比喻：一个盒子装 10 支笔，一个纸箱装 10 个盒子，一个大箱装 10 个纸箱。每升一级就乘 10，你只需要数有几级。`,
    en: `**Why does the edge count three times?** Think of a cube whose edge is 10 times as long as that of the small one. First lay a row: 10 cubes fit side by side. 10 such rows cover the floor, that is 10 · 10 = 100. And 10 such layers fill the whole cube: 10 · 10 · 10 = 1000. A solid has length, width **and** height, and the factor 10 appears once in each direction. For a length only one direction counts, for an area two, for a volume three. That is why a power of 3 always appears when you derive units of volume from lengths: 1 m³ = (10 dm)³. The brackets matter, because the exponent applies to the number **and** to the unit.

**What is a power of ten?** 10³ means: 10 as a factor three times. The exponent counts the factors and, for 1, 2, 3, …, also the zeros after the 1.

**Why may we add and multiply exponents?** Because you are only counting tens. In 10² · 10³ there are first two and then three more tens as factors, five altogether: 10⁵. In (10³)³ a group of three tens appears three times, so nine tens: 10⁹. Exactly this happens from m³ to mm³: each of the three directions contains the factor 10³.

**And negative exponents?** Look at the sequence 1000, 100, 10. At each step you divide by 10, and the exponent drops by 1. Continuing the pattern gives 10⁰ = 1, then 10⁻¹ = 0.1, then 10⁻² = 0.01 and 10⁻³ = 0.001. The notation is defined this way so that the rules of calculation still hold. For example 10³ · 10⁻³ = 10⁰, that is 1000 · 0.001 = 1.

**How to convert units of volume.** First ask whether the new unit is smaller or larger. Going to a smaller unit, the number gets larger: you multiply by 1000 per step. Going to a larger unit, it gets smaller: you divide by 1000 per step. An example: 45,000 cm³ is to be given in m³. From cm³ via dm³ to m³ there are two steps, so you divide by 10⁶: 45,000 ÷ 1,000,000 = 0.045. That is 0.045 m³. A check in litres agrees: 45,000 cm³ are 45 dm³, so 45 L, and 0.045 · 1000 L is also 45 L.

An everyday comparison: a box holds 10 pens, a carton 10 boxes, a crate 10 cartons. Each level multiplies by 10, and you only need to count the levels.`
  },
  formula: {
    intro: {
      de: 'Ist die Kante des großen Würfels 10ⁿ-mal so lang wie die des kleinen, so passen N kleine Würfel hinein.',
      zh: '如果大正方体的棱长是小正方体的 10ⁿ 倍，就能放进 N 个小正方体。',
      en: 'If the edge of the big cube is 10ⁿ times as long as that of the small one, N small cubes fit inside.'
    },
    eq: 'N = (10ⁿ)³ = 10³ⁿ',
    read: {
      de: '„N gleich zehn hoch n, das Ganze hoch drei, gleich zehn hoch drei n.“',
      zh: '“N 等于十的 n 次方的三次方，等于十的三 n 次方。”',
      en: '“N equals ten to the n, all cubed, equals ten to the three n.”'
    },
    symbols: [
      ['n', { de: 'Anzahl der Zehnerschritte zwischen den Kanten: mm → cm → dm → m (ohne Einheit)', zh: '两条棱长之间相差几级“十倍”：mm → cm → dm → m（无单位）', en: 'number of factor-of-ten steps between the edges: mm → cm → dm → m (no unit)' }],
      ['10ⁿ', { de: 'Faktor zwischen den Kantenlängen', zh: '棱长之间的倍数', en: 'factor between the edge lengths' }],
      ['N', { de: 'Anzahl der kleinen Würfel, also der Umrechnungsfaktor zwischen den Volumeneinheiten', zh: '小正方体的个数，也就是体积单位之间的进率', en: 'number of small cubes, that is, the conversion factor between the units of volume' }]
    ],
    example: {
      de: 'Von m zu mm sind es n = 3 Schritte. N = (10³)³ = 10⁹, also 1 m³ = 1 000 000 000 mm³.',
      zh: '从 m 到 mm 是 n = 3 级。N = (10³)³ = 10⁹，所以 1 m³ = 1 000 000 000 mm³。',
      en: 'From m to mm there are n = 3 steps. N = (10³)³ = 10⁹, so 1 m³ = 1,000,000,000 mm³.'
    },
    deeper: {
      de: 'Bei Flächen zählen nur zwei Richtungen. Dann ist der Faktor (10ⁿ)² = 10²ⁿ, zum Beispiel 1 m² = 10⁴ cm². Umgekehrt ist 1 cm³ = 10⁻⁶ m³, denn ein Zentimeterwürfel ist der millionste Teil eines Kubikmeters.',
      zh: '面积只算两个方向，这时倍数是 (10ⁿ)² = 10²ⁿ，例如 1 m² = 10⁴ cm²。反过来，1 cm³ = 10⁻⁶ m³，因为一个 1 cm 的小正方体是一立方米的百万分之一。',
      en: 'For areas only two directions count. Then the factor is (10ⁿ)² = 10²ⁿ, for example 1 m² = 10⁴ cm². Conversely 1 cm³ = 10⁻⁶ m³, because a centimetre cube is one millionth of a cubic metre.'
    }
  },
  mistakes: [
    {
      claim: { de: '„1 m = 100 cm, also ist 1 m³ = 100 cm³.“', zh: '“1 m = 100 cm，所以 1 m³ = 100 cm³。”', en: '“1 m = 100 cm, so 1 m³ = 100 cm³.”' },
      fix: { de: 'Der Faktor 100 gilt in jeder der drei Richtungen: 100 · 100 · 100 = 10⁶. Also ist 1 m³ = 1 000 000 cm³.', zh: '100 倍在三个方向上都要算：100 · 100 · 100 = 10⁶。所以 1 m³ = 1 000 000 cm³。', en: 'The factor 100 applies in each of the three directions: 100 · 100 · 100 = 10⁶. So 1 m³ = 1,000,000 cm³.' }
    },
    {
      claim: { de: '„(10³)³ = 10⁶, weil 3 + 3 = 6.“', zh: '“(10³)³ = 10⁶，因为 3 + 3 = 6。”', en: '“(10³)³ = 10⁶ because 3 + 3 = 6.”' },
      fix: { de: '(10³)³ heißt 10³ · 10³ · 10³. Die Hochzahl ist 3 · 3 = 9. Addiert wird nur beim Malnehmen zweier Potenzen: 10³ · 10³ = 10⁶.', zh: '(10³)³ 是 10³ · 10³ · 10³，指数是 3 · 3 = 9。只有两个幂相乘时指数才相加：10³ · 10³ = 10⁶。', en: '(10³)³ means 10³ · 10³ · 10³. The exponent is 3 · 3 = 9. Exponents are added only when two powers are multiplied: 10³ · 10³ = 10⁶.' }
    },
    {
      claim: { de: '„10⁻³ ist eine negative Zahl.“', zh: '“10⁻³ 是一个负数。”', en: '“10⁻³ is a negative number.”' },
      fix: { de: 'Das Minus in der Hochzahl bedeutet „teilen“: 10⁻³ = 1 : 10³ = 0,001. Das ist klein, aber positiv.', zh: '指数上的负号表示“除”：10⁻³ = 1 ÷ 10³ = 0.001。它很小，但是正数。', en: 'The minus in the exponent means “divide”: 10⁻³ = 1 ÷ 10³ = 0.001. It is small but positive.' }
    },
    {
      claim: { de: '„In der kleineren Einheit wird auch die Zahl kleiner.“', zh: '“换成更小的单位，数值也变小。”', en: '“In the smaller unit the number gets smaller too.”' },
      fix: { de: 'Umgekehrt: Von kleinen Würfeln braucht man mehr. Das Volumen bleibt gleich, aber 1 dm³ sind 1000 cm³.', zh: '恰好相反：小正方体需要更多个。体积不变，但 1 dm³ 是 1000 cm³。', en: 'The other way round: you need more of the small cubes. The volume stays the same, but 1 dm³ is 1000 cm³.' }
    }
  ],
  life: {
    de: `Ein Milliliter ist genau ein Kubikzentimeter, ein Liter genau ein Kubikdezimeter. Wasseruhren zählen in Kubikmetern, und 1 m³ sind 1000 L. Wenn auf der Wasserrechnung also 3 m³ stehen, waren das 3000 L. Auf einer Flasche mit 0,75 L steht oft 750 ml – das ist dasselbe Volumen wie 750 cm³.

Ein quaderförmiges Aquarium mit den Innenmaßen 80 cm, 40 cm und 50 cm fasst bis zum Rand 80 · 40 · 50 = 160 000 cm³, das sind 160 L.

Auch der Wetterbericht rechnet so: Fällt 1 mm Regen, so sammelt sich auf einem ebenen Quadratmeter, von dem nichts abfließt, versickert oder verdunstet, genau 1 L Wasser.

In der nächsten Lektion „Das DIN-A-Format und die Wurzel aus 2“ geht es wieder um Faktoren zwischen Größen, diesmal bei Papierblättern: Dort wird die Fläche von Stufe zu Stufe halbiert.`,
    zh: `1 毫升正好是 1 立方厘米，1 升正好是 1 立方分米。水表按立方米计量，1 m³ 就是 1000 L。所以水费单上的 3 m³ 就是 3000 L。0.75 L 的瓶子上常写着 750 ml，这和 750 cm³ 是同样大的体积。

一个长方体鱼缸，内部尺寸为 80 cm、40 cm 和 50 cm，装满到缸口是 80 · 40 · 50 = 160 000 cm³，也就是 160 L。

天气预报也这样计算：降雨 1 mm 时，在一平方米的水平面上，如果水不流走、不渗漏、不蒸发，积下的水正好是 1 L。

下一课“DIN A 纸张规格与根号 2”又要研究大小之间的倍数，这次是纸张：那里每一级的面积减半。`,
    en: `A millilitre is exactly one cubic centimetre, a litre exactly one cubic decimetre. Water meters count in cubic metres, and 1 m³ is 1000 L. So 3 m³ on a water bill means 3000 L. A 0.75 L bottle often says 750 ml – that is the same volume as 750 cm³.

A box-shaped aquarium with inside measurements of 80 cm, 40 cm and 50 cm holds 80 · 40 · 50 = 160,000 cm³ when filled to the brim, which is 160 L.

The weather report calculates this way too: if 1 mm of rain falls, exactly 1 L of water collects on one level square metre from which nothing runs off, seeps away or evaporates.

The next lesson, “DIN A paper sizes and the square root of 2”, is again about factors between sizes, this time for sheets of paper: there the area is halved from each size to the next.`
  },
  quiz: [
    {
      q: { de: 'Wie viele Kubikzentimeter sind 3 dm³?', zh: '3 dm³ 是多少立方厘米？', en: 'How many cubic centimetres are 3 dm³?' },
      options: [{ de: '3000 cm³', zh: '3000 cm³', en: '3000 cm³' }, { de: '300 cm³', zh: '300 cm³', en: '300 cm³' }, { de: '30 cm³', zh: '30 cm³', en: '30 cm³' }],
      answer: 0,
      explain: { de: '1 dm³ = 10³ cm³ = 1000 cm³, also sind 3 dm³ = 3000 cm³.', zh: '1 dm³ = 10³ cm³ = 1000 cm³，所以 3 dm³ = 3000 cm³。', en: '1 dm³ = 10³ cm³ = 1000 cm³, so 3 dm³ = 3000 cm³.' }
    },
    {
      q: { de: 'Wie viel ist 10² · 10⁴?', zh: '10² · 10⁴ 等于多少？', en: 'What is 10² · 10⁴?' },
      options: [{ de: '10⁶', zh: '10⁶', en: '10⁶' }, { de: '10⁸', zh: '10⁸', en: '10⁸' }, { de: '100⁶', zh: '100⁶', en: '100⁶' }],
      answer: 0,
      explain: { de: 'Zwei Zehnen und vier Zehnen als Faktoren sind sechs Zehnen: 10⁶.', zh: '两个 10 和四个 10 作因数，一共六个 10：10⁶。', en: 'Two tens and four tens as factors make six tens: 10⁶.' }
    },
    {
      q: { de: 'Wie viel sind 5 mm³ in cm³?', zh: '5 mm³ 是多少 cm³？', en: 'What is 5 mm³ in cm³?' },
      options: [{ de: '5 · 10⁻³ cm³', zh: '5 · 10⁻³ cm³', en: '5 · 10⁻³ cm³' }, { de: '0,5 cm³', zh: '0.5 cm³', en: '0.5 cm³' }, { de: '5 · 10³ cm³', zh: '5 · 10³ cm³', en: '5 · 10³ cm³' }],
      answer: 0,
      explain: { de: '1 mm³ = 10⁻³ cm³, also 5 mm³ = 0,005 cm³.', zh: '1 mm³ = 10⁻³ cm³，所以 5 mm³ = 0.005 cm³。', en: '1 mm³ = 10⁻³ cm³, so 5 mm³ = 0.005 cm³.' }
    }
  ],
  ledger: [
    { v: 100, calc: () => 10 * 10, note: 'cubes in one layer' },
    { v: 1000, calc: () => Math.pow(10, 3), note: 'factor between neighbouring volume units' },
    { v: 1000000, calc: () => Math.pow(10, 6), note: 'cm³ in 1 m³' },
    { v: 1000000000, calc: () => Math.pow(10, 9), note: 'mm³ in 1 m³' },
    { v: 0.001, calc: () => Math.pow(10, -3), note: '10^-3' },
    { v: 0.1, calc: () => Math.pow(10, -1), note: '10^-1' },
    { v: 0.01, calc: () => Math.pow(10, -2), note: '10^-2' },
    { v: 45000, calc: () => 45 * 1000, note: 'conversion example in cm³ (45 L)' },
    { v: 0.045, calc: () => 45000 / 1e6, note: 'conversion example in m³' },
    { v: 45, calc: () => 45000 / 1000, note: 'conversion example in litres' },
    { v: 3000, calc: () => 3 * 1000, note: 'litres in 3 m³' },
    { v: 750, calc: () => 0.75 * 1000, note: 'bottle in ml' },
    { v: 160000, calc: () => 80 * 40 * 50, note: 'aquarium volume in cm³' },
    { v: 160, calc: () => 80 * 40 * 50 / 1000, note: 'aquarium in litres' },
    { v: 3000, calc: () => 3 * 1000, note: 'quiz 3 dm³' },
    { v: 0.005, calc: () => 5 / 1000, note: 'quiz 5 mm³ in cm³' }
  ]
});
