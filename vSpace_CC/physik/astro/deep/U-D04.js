/* U-D04 · Wissen: Das Hertzsprung-Russell-Diagramm / 赫罗图 / The Hertzsprung–Russell diagram */
const simR = (T, L) => Math.sqrt(L) * (5772 / T) ** 2;
const simMS = M => ({ T: 5772 * M ** 0.475, L: M ** 3.5, R: M ** 0.8, life: 10 * M ** -2.5 });
Lab.deep({
  id: 'U-D04',
  lead: {
    de: 'Ein Stern ist für uns nur ein Lichtpunkt. Trägt man aber viele Sterne nach Oberflächentemperatur T und Leuchtkraft L in ein Diagramm ein, bilden sie Gruppen. Aus der Lage eines Sterns lässt sich dann sogar seine Größe berechnen.',
    zh: '在我们看来，恒星只是一个光点。可是如果把许多恒星按表面温度 T 和光度 L 画进一张图，它们就会分成几群。根据一颗恒星在图中的位置，甚至能算出它有多大。',
    en: 'To us a star is just a point of light. But if many stars are plotted by surface temperature T and luminosity L, they fall into groups. From the position of a star you can then even calculate its size.'
  },
  seen: {
    de: `Im Labor siehst du das **Hertzsprung-Russell-Diagramm** (HR-Diagramm). Nach rechts nimmt die Temperatur **ab**, von 40 000 K bis 2500 K. Nach oben wächst die Leuchtkraft in Sonnenleuchtkräften L☉, und zwar logarithmisch: Gleiche Schritte nach oben bedeuten gleiche Faktoren. Das graue Band ist die Hauptreihe. Die Farbe jeder Kugel zeigt die Sternfarbe, größere Sterne sind als größere Kugeln gezeichnet, aber nicht maßstäblich.

Die Anzeige nennt zu jedem gewählten Stern T, L und den Radius R, zum Beispiel:

<table><tr><th>Stern</th><th>T</th><th>L</th><th>R</th></tr><tr><td>Sonne</td><td>5772 K</td><td>1,00 L☉</td><td>1,00 R☉</td></tr><tr><td>Sirius A</td><td>9940 K</td><td>25,4 L☉</td><td>1,70 R☉</td></tr><tr><td>Sirius B</td><td>25 000 K</td><td>0,0250 L☉</td><td>0,0084 R☉</td></tr><tr><td>Beteigeuze</td><td>3600 K</td><td>100 000 L☉</td><td>813 R☉</td></tr><tr><td>Proxima Centauri</td><td>3042 K</td><td>0,0017 L☉</td><td>0,148 R☉</td></tr></table>

Sirius B ist heißer als Sirius A und leuchtet trotzdem viel schwächer. Beteigeuze ist kühler als die Sonne und leuchtet trotzdem 100 000-mal so stark.

Dann hast du „Hauptreihenstern …“ gewählt und die Masse auf 10 Sonnenmassen gestellt. Die Anzeige nennt etwa 17 230 K, 3162 L☉, 6,31 R☉ und eine Lebensdauer von rund 32 Millionen Jahren. Die Kugel wandert auf der Hauptreihe nach links oben.`,
    zh: `在实验室里你看到的是**赫罗图**。向右温度**降低**，从 40 000 K 到 2500 K。向上光度增大，以太阳光度 L☉ 为单位，并且是对数刻度：向上相等的距离表示相同的倍数。灰色的带是主序带。每个小球的颜色表示恒星的颜色，较大的恒星画成较大的球，但不按比例。

对选中的每颗恒星，读数给出 T、L 和半径 R，例如：

<table><tr><th>恒星</th><th>T</th><th>L</th><th>R</th></tr><tr><td>太阳</td><td>5772 K</td><td>1.00 L☉</td><td>1.00 R☉</td></tr><tr><td>天狼星 A</td><td>9940 K</td><td>25.4 L☉</td><td>1.70 R☉</td></tr><tr><td>天狼星 B</td><td>25 000 K</td><td>0.0250 L☉</td><td>0.0084 R☉</td></tr><tr><td>参宿四</td><td>3600 K</td><td>100 000 L☉</td><td>813 R☉</td></tr><tr><td>比邻星</td><td>3042 K</td><td>0.0017 L☉</td><td>0.148 R☉</td></tr></table>

天狼星 B 比天狼星 A 热，发出的光却弱得多。参宿四比太阳冷，光度却是太阳的 100 000 倍。

然后你选择了“主序星……”，把质量设为 10 个太阳质量。读数给出约 17 230 K、3162 L☉、6.31 R☉，寿命约 3200 万年。小球沿主序带移到了左上方。`,
    en: `In the lab you see the **Hertzsprung–Russell diagram** (HR diagram). Towards the right the temperature **falls**, from 40,000 K to 2500 K. Upwards the luminosity grows, in solar luminosities L☉, on a logarithmic scale: equal steps upwards mean equal factors. The grey band is the main sequence. The colour of each ball shows the star's colour, and larger stars are drawn as larger balls, though not to scale.

For each chosen star the readout gives T, L and the radius R, for example:

<table><tr><th>Star</th><th>T</th><th>L</th><th>R</th></tr><tr><td>Sun</td><td>5772 K</td><td>1.00 L☉</td><td>1.00 R☉</td></tr><tr><td>Sirius A</td><td>9940 K</td><td>25.4 L☉</td><td>1.70 R☉</td></tr><tr><td>Sirius B</td><td>25,000 K</td><td>0.0250 L☉</td><td>0.0084 R☉</td></tr><tr><td>Betelgeuse</td><td>3600 K</td><td>100,000 L☉</td><td>813 R☉</td></tr><tr><td>Proxima Centauri</td><td>3042 K</td><td>0.0017 L☉</td><td>0.148 R☉</td></tr></table>

Sirius B is hotter than Sirius A and yet shines far more weakly. Betelgeuse is cooler than the Sun and yet shines 100,000 times as brightly.

Then you chose "Main-sequence star …" and set the mass to 10 solar masses. The readout gives about 17,230 K, 3162 L☉, 6.31 R☉ and a lifetime of roughly 32 million years. The ball moves up and to the left along the main sequence.`
  },
  why: {
    de: `Die **Leuchtkraft** ist die gesamte Strahlungsleistung eines Sterns. Sie hängt nicht davon ab, wie weit wir entfernt sind. Wie hell er uns am Himmel erscheint, ist etwas anderes: Ein schwacher, naher Stern kann heller wirken als ein starker, ferner.

Zwei Dinge bestimmen die Leuchtkraft. Erstens die Temperatur: Nach dem [[stefan_boltzmann|Stefan-Boltzmann-Gesetz]] strahlt jeder Quadratmeter einer idealen heißen Oberfläche proportional zu T⁴. Doppelte Temperatur heißt 16-fache Leistung je Quadratmeter. Zweitens die Größe der Oberfläche: Sie wächst mit R². Vergleiche zwei Herdplatten: Eine große, mäßig heiße Platte kann insgesamt mehr abgeben als eine kleine, viel heißere.

So erklären sich die Gruppen. Bei Beteigeuze liefert jeder Quadratmeter nur etwa 15 % der Leistung eines Quadratmeters der Sonne. Die Oberfläche ist aber rund 660 000-mal so groß. Sie ist ein **Roter Überriese**. In unserem Sonnensystem würde sie etwa 3,8 [[astronomische_einheit|AE]] weit reichen, also weit über die Marsbahn (1,52 AE) hinaus. Sirius B ist ein **Weißer Zwerg**: Je Quadratmeter strahlt er rund 350-mal so stark wie die Sonne, doch sein Radius beträgt nur etwa 5900 km, weniger als der der Erde.

Die Farbe verrät die Temperatur: Nach dem [[wiensches_verschiebungsgesetz|wienschen Verschiebungsgesetz]] liegt das Strahlungsmaximum bei heißen Körpern bei kürzeren Wellenlängen. Heiße Sterne wirken bläulich, kühle rötlich.

Auf der **Hauptreihe** liegen Sterne, die in ihrem Kern durch [[kernfusion|Kernfusion]] Wasserstoff zu Helium verschmelzen. Die Masse legt fest, wo ein Stern dort steht. Mehr Masse bedeutet mehr Druck und höhere Temperatur im Kern, und die Fusion läuft viel schneller ab. Ein Stern mit 10 Sonnenmassen hat zwar mehr Brennstoff, verbraucht ihn aber viel verschwenderischer und lebt deshalb viel kürzer. Riesen und Weiße Zwerge sind spätere Entwicklungsstadien.`,
    zh: `**光度**是一颗恒星总的辐射功率。它与我们离得多远无关。恒星在天上看起来有多亮则是另一回事：一颗近处的暗弱恒星，可能比远处的强光恒星显得更亮。

光度由两个因素决定。一是温度：按照[[stefan_boltzmann|斯特藩-玻尔兹曼定律]]，理想的炽热表面每平方米的辐射功率与 T⁴ 成正比。温度加倍，每平方米的功率变为 16 倍。二是表面积：它按 R² 增大。可以比较两块电炉板：一块大而温度适中的炉板，总共放出的能量可能多于一块小而热得多的炉板。

这样就能解释那几群恒星。参宿四每平方米的功率只有太阳表面每平方米的约 15%，但表面积约是太阳的 66 万倍。它是一颗**红超巨星**。放在我们的太阳系里，它会延伸到约 3.8 [[astronomische_einheit|AU]]，远远超出火星轨道（1.52 AU）。天狼星 B 是一颗**白矮星**：每平方米的辐射约为太阳的 350 倍，可是半径只有约 5900 km，比地球半径还小。

颜色透露了温度：按照[[wiensches_verschiebungsgesetz|维恩位移定律]]，物体越热，辐射最强处的波长越短。热的恒星看起来偏蓝，冷的偏红。

**主序带**上的恒星在核心通过[[kernfusion|核聚变]]把氢聚合成氦。质量决定了一颗恒星在带上的位置。质量越大，核心的压强和温度越高，聚变进行得快得多。10 个太阳质量的恒星燃料虽然多，消耗却奢侈得多，所以寿命短得多。巨星和白矮星则是演化的后期阶段。`,
    en: `The **luminosity** is the total radiated power of a star. It does not depend on how far away we are. How bright the star looks in the sky is something else: a weak, nearby star can seem brighter than a powerful, distant one.

Two things set the luminosity. First the temperature: by the [[stefan_boltzmann|Stefan–Boltzmann law]], each square metre of an ideal hot surface radiates in proportion to T⁴. Twice the temperature means 16 times the power per square metre. Second the surface area: it grows with R². Compare two hotplates: a large, moderately hot one can give off more in total than a small, much hotter one.

This explains the groups. On Betelgeuse each square metre delivers only about 15% of the power of a square metre of the Sun. But the surface is about 660,000 times as large. It is a **red supergiant**. In our solar system it would reach about 3.8 [[astronomische_einheit|AU]], far beyond the orbit of Mars (1.52 AU). Sirius B is a **white dwarf**: per square metre it radiates about 350 times as strongly as the Sun, yet its radius is only about 5900 km, less than the Earth's.

The colour reveals the temperature: by [[wiensches_verschiebungsgesetz|Wien’s displacement law]], the hotter a body, the shorter the wavelength of its strongest radiation. Hot stars look bluish, cool ones reddish.

On the **main sequence** lie stars that fuse hydrogen into helium in their cores by [[kernfusion|nuclear fusion]]. The mass fixes where a star sits there. More mass means more pressure and a higher temperature in the core, and fusion runs much faster. A star of 10 solar masses does have more fuel, but it uses it far more lavishly and therefore lives much shorter. Giants and white dwarfs are later stages of evolution.`
  },
  formula: {
    intro: {
      de: 'Vergleicht man einen Stern mit der Sonne, kürzen sich alle Konstanten des Stefan-Boltzmann-Gesetzes heraus:',
      zh: '把一颗恒星与太阳相比，斯特藩-玻尔兹曼定律中的常数全部约掉：',
      en: 'When a star is compared with the Sun, all constants of the Stefan–Boltzmann law cancel:'
    },
    eq: 'L/L☉ = (R/R☉)² · (T/T☉)⁴    R/R☉ = √(L/L☉) · (T☉/T)²',
    read: {
      de: 'Der Radius in Sonnenradien ist die Wurzel aus der Leuchtkraft mal das Quadrat von Sonnentemperatur durch Sterntemperatur.',
      zh: '以太阳半径为单位的半径，等于光度的平方根乘以太阳温度与恒星温度之比的平方。',
      en: 'The radius in solar radii is the square root of the luminosity times the square of the Sun’s temperature divided by the star’s temperature.'
    },
    symbols: [
      ['L', { de: 'Leuchtkraft in Watt oder in L☉', zh: '光度，单位 W 或 L☉', en: 'luminosity in watts or in L☉' }],
      ['R', { de: 'Radius in m oder in R☉', zh: '半径，单位 m 或 R☉', en: 'radius in m or in R☉' }],
      ['T', { de: 'Oberflächentemperatur in K', zh: '表面温度，单位 K', en: 'surface temperature in K' }],
      ['☉', { de: 'Wert der Sonne (T☉ = 5772 K)', zh: '太阳的数值（T☉ = 5772 K）', en: 'value for the Sun (T☉ = 5772 K)' }]
    ],
    example: {
      de: `Beteigeuze: L = 100 000 L☉, T = 3600 K.

√100 000 ≈ 316,2 und (5772 / 3600)² ≈ 2,571.

R ≈ 316,2 · 2,571 · R☉ ≈ 813 R☉.

Sirius B: √0,025 ≈ 0,158 und (5772 / 25 000)² ≈ 0,0533, also R ≈ 0,0084 R☉.`,
      zh: `参宿四：L = 100 000 L☉，T = 3600 K。

√100 000 ≈ 316.2，(5772 / 3600)² ≈ 2.571。

R ≈ 316.2 × 2.571 × R☉ ≈ 813 R☉。

天狼星 B：√0.025 ≈ 0.158，(5772 / 25 000)² ≈ 0.0533，所以 R ≈ 0.0084 R☉。`,
      en: `Betelgeuse: L = 100,000 L☉, T = 3600 K.

√100,000 ≈ 316.2 and (5772 / 3600)² ≈ 2.571.

R ≈ 316.2 · 2.571 · R☉ ≈ 813 R☉.

Sirius B: √0.025 ≈ 0.158 and (5772 / 25,000)² ≈ 0.0533, so R ≈ 0.0084 R☉.`
    },
    deeper: {
      de: `Für Hauptreihensterne rechnet das Labor mit Faustregeln: L ∝ M^3,5, R ∝ M^0,8 und T ∝ M^0,475 (M in Sonnenmassen). Der Brennstoffvorrat wächst etwa wie M, der Verbrauch wie L. Die Lebensdauer ist daher ungefähr t ≈ 10 Milliarden Jahre · M / M^3,5 = 10 Milliarden Jahre · M^−2,5. Für M = 10 ergibt das etwa 32 Millionen Jahre. Wirkliche Sterne weichen von diesen Regeln ab.`,
      zh: `对主序星，实验室使用经验规律：L ∝ M^3.5，R ∝ M^0.8，T ∝ M^0.475（M 以太阳质量为单位）。燃料储备大致按 M 增大，消耗按 L 增大。因此寿命约为 t ≈ 100 亿年 × M / M^3.5 = 100 亿年 × M^−2.5。M = 10 时约为 3200 万年。真实恒星与这些规律有偏差。`,
      en: `For main-sequence stars the lab uses rules of thumb: L ∝ M^3.5, R ∝ M^0.8 and T ∝ M^0.475 (M in solar masses). The fuel supply grows roughly like M, the consumption like L. So the lifetime is about t ≈ 10 billion years · M / M^3.5 = 10 billion years · M^−2.5. For M = 10 this gives about 32 million years. Real stars deviate from these rules.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Der heißere Stern leuchtet immer stärker.“', zh: '“温度越高的恒星，光度一定越大。”', en: '"The hotter star always shines more strongly."' },
      fix: { de: 'Auch die Größe zählt. Sirius B ist viel heißer als Beteigeuze, hat aber wegen seiner winzigen Oberfläche eine millionenfach kleinere Leuchtkraft.', zh: '大小同样重要。天狼星 B 比参宿四热得多，但由于表面积极小，它的光度只有参宿四的几百万分之一。', en: 'Size counts too. Sirius B is far hotter than Betelgeuse, but because of its tiny surface its luminosity is millions of times smaller.' }
    },
    {
      claim: { de: '„Wer am Himmel heller erscheint, hat die größere Leuchtkraft.“', zh: '“在天上看起来更亮的星，光度一定更大。”', en: '"The star that looks brighter in the sky has the greater luminosity."' },
      fix: { de: 'Die scheinbare Helligkeit hängt auch von der Entfernung ab. Die Sonne überstrahlt alles, weil sie so nah ist, obwohl viele Sterne eine größere Leuchtkraft haben.', zh: '视亮度还取决于距离。太阳因为离得近而盖过一切，其实许多恒星的光度比它大。', en: 'Apparent brightness also depends on distance. The Sun outshines everything because it is so close, although many stars have a greater luminosity.' }
    },
    {
      claim: { de: '„Ein massereicher Stern lebt länger, weil er mehr Brennstoff hat.“', zh: '“大质量恒星燃料多，所以寿命长。”', en: '"A massive star lives longer because it has more fuel."' },
      fix: { de: 'Er verbraucht seinen Brennstoff viel schneller: Die Leuchtkraft wächst weit stärker als die Masse. Deshalb lebt er kürzer.', zh: '它消耗燃料快得多：光度的增长远远超过质量的增长。所以它的寿命更短。', en: 'It uses its fuel much faster: the luminosity grows far more strongly than the mass. So it lives a shorter time.' }
    },
    {
      claim: { de: '„Ein Stern wandert im Lauf seines Lebens die Hauptreihe entlang.“', zh: '“恒星一生中沿着主序带移动。”', en: '"A star travels along the main sequence during its life."' },
      fix: { de: 'Ein Stern bleibt während des Wasserstoffbrennens fast an derselben Stelle, die von seiner Masse abhängt. Danach verlässt er die Hauptreihe, die Sonne zum Beispiel in Richtung der Riesen. Der Schieberegler im Labor vergleicht verschiedene Sterne.', zh: '在氢燃烧阶段，恒星几乎停在由质量决定的同一位置。之后它离开主序带，例如太阳会移向巨星区。实验室里的滑块是在比较不同的恒星。', en: 'While burning hydrogen a star stays almost at the same place, set by its mass. Afterwards it leaves the main sequence; the Sun, for example, moves towards the giants. The slider in the lab compares different stars.' }
    }
  ],
  life: {
    de: `Dass Farbe und Temperatur zusammenhängen, kennst du von glühendem Metall: erst rot, bei höherer Temperatur gelb und fast weiß. Am Winterhimmel kannst du es selbst sehen: Beteigeuze im Orion wirkt rötlich, Rigel bläulich weiß.

In der Astronomie ist das HR-Diagramm ein wichtiges Werkzeug. Bei einem Sternhaufen sind die Sterne etwa gleich alt. Der Punkt, an dem seine Hauptreihe nach den massereichen Sternen hin abbricht, verrät das Alter des Haufens. Auch die Zukunft der Sonne liest man so ab: Sie wird zum Roten Riesen und später zum Weißen Zwerg.

In der nächsten Lektion geht es um „Ebbe und Flut: die Gezeiten“.`,
    zh: `颜色与温度有关，这一点你在烧红的金属上见过：先是红色，温度更高时变黄、接近白色。在冬季星空中你可以亲眼看到：猎户座的参宿四偏红，参宿七呈蓝白色。

在天文学中，赫罗图是一个重要工具。一个星团里的恒星年龄大致相同。它的主序带在大质量恒星一端中断的位置，透露了星团的年龄。太阳的未来也可以这样读出：它将变为红巨星，以后变为白矮星。

下一课的内容是“涨潮与落潮：潮汐”。`,
    en: `You know the link between colour and temperature from glowing metal: first red, at higher temperature yellow and almost white. You can see it yourself in the winter sky: Betelgeuse in Orion looks reddish, Rigel bluish white.

In astronomy the HR diagram is an important tool. The stars of a star cluster are about equally old. The point where its main sequence breaks off towards the massive stars reveals the age of the cluster. The future of the Sun is read the same way: it will become a red giant and later a white dwarf.

The next lesson is about "Ebb and flow: the tides".`
  },
  quiz: [
    {
      q: { de: 'Zwei Sterne haben dieselbe Leuchtkraft. Stern A ist doppelt so heiß wie Stern B (beide als ideale Strahler). Wie groß ist der Radius von A?', zh: '两颗恒星光度相同。恒星 A 的温度是恒星 B 的两倍（都看作理想辐射体）。A 的半径是多少？', en: 'Two stars have the same luminosity. Star A is twice as hot as star B (both ideal radiators). What is the radius of A?' },
      options: [
        { de: 'ein Viertel des Radius von B', zh: 'B 半径的四分之一', en: 'a quarter of the radius of B' },
        { de: 'halb so groß wie der von B', zh: 'B 半径的一半', en: 'half that of B' },
        { de: 'ein Sechzehntel des Radius von B', zh: 'B 半径的十六分之一', en: 'a sixteenth of the radius of B' },
        { de: '4-mal so groß wie der von B', zh: 'B 半径的 4 倍', en: '4 times that of B' }
      ],
      answer: 0,
      explain: { de: 'L ∝ R² · T⁴ bleibt gleich. T⁴ wird 16-mal so groß, also muss R² ein Sechzehntel sein: R ein Viertel.', zh: 'L ∝ R² · T⁴ 不变。T⁴ 变为 16 倍，所以 R² 必须是原来的十六分之一，即 R 是四分之一。', en: 'L ∝ R² · T⁴ stays the same. T⁴ becomes 16 times as large, so R² must be a sixteenth: R a quarter.' }
    },
    {
      q: { de: 'Ein Stern liegt im HR-Diagramm rechts oben. Was folgt daraus?', zh: '一颗恒星位于赫罗图的右上方。由此可知什么？', en: 'A star lies at the top right of the HR diagram. What follows?' },
      options: [
        { de: 'Er ist kühl und sehr groß.', zh: '它温度低而体积很大。', en: 'It is cool and very large.' },
        { de: 'Er ist heiß und sehr klein.', zh: '它温度高而体积很小。', en: 'It is hot and very small.' },
        { de: 'Er ist besonders nah bei uns.', zh: '它离我们特别近。', en: 'It is particularly close to us.' }
      ],
      answer: 0,
      explain: { de: 'Rechts heißt kühl, oben heißt große Leuchtkraft. Das geht nur mit sehr großer Oberfläche. Über die Entfernung sagt das Diagramm nichts.', zh: '靠右表示温度低，靠上表示光度大。这只有表面积很大才可能。图中不含距离信息。', en: 'Right means cool, top means high luminosity. This needs a very large surface. The diagram says nothing about distance.' }
    },
    {
      q: { de: 'Nach den Faustregeln des Labors (L ∝ M^3,5, Brennstoff ∝ M): Wie lange lebt ein Hauptreihenstern mit 4 Sonnenmassen, wenn die Sonne 10 Milliarden Jahre lebt?', zh: '按实验室的经验规律（L ∝ M^3.5，燃料 ∝ M）：若太阳寿命为 100 亿年，4 个太阳质量的主序星寿命多长？', en: 'By the lab’s rules of thumb (L ∝ M^3.5, fuel ∝ M): how long does a main-sequence star of 4 solar masses live if the Sun lives 10 billion years?' },
      options: [
        { de: 'etwa 0,31 Milliarden Jahre', zh: '约 3.1 亿年', en: 'about 0.31 billion years' },
        { de: 'etwa 2,5 Milliarden Jahre', zh: '约 25 亿年', en: 'about 2.5 billion years' },
        { de: 'etwa 40 Milliarden Jahre', zh: '约 400 亿年', en: 'about 40 billion years' }
      ],
      answer: 0,
      explain: { de: 't ≈ 10 Milliarden Jahre · 4^−2,5 = 10 Milliarden Jahre / 32 ≈ 0,31 Milliarden Jahre.', zh: 't ≈ 100 亿年 × 4^−2.5 = 100 亿年 / 32 ≈ 3.1 亿年。', en: 't ≈ 10 billion years · 4^−2.5 = 10 billion years / 32 ≈ 0.31 billion years.' }
    }
  ],
  ledger: [
    { v: 25.4, calc: () => 25.4, note: 'Sirius A luminosity (sim HR table)' },
    { v: 1.70, calc: () => simR(9940, 25.4), approx: true, note: 'Sirius A radius' },
    { v: 0.0084, calc: () => simR(25000, 0.025), approx: true, note: 'Sirius B radius' },
    { v: 813, calc: () => simR(3600, 1e5), approx: true, note: 'Betelgeuse radius' },
    { v: 0.148, calc: () => simR(3042, 0.0017), approx: true, note: 'Proxima radius' },
    { v: 17230, calc: () => Math.round(simMS(10).T / 10) * 10, note: 'T, 10 solar masses' },
    { v: 3162, calc: () => simMS(10).L, approx: true, note: 'L, 10 solar masses' },
    { v: 6.31, calc: () => simMS(10).R, approx: true, note: 'R, 10 solar masses' },
    { v: 32, calc: () => simMS(10).life * 1000, approx: true, note: 'lifetime in million years' },
    { v: 15, calc: () => 100 * (3600 / 5772) ** 4, approx: true, note: 'Betelgeuse flux relative to Sun, percent' },
    { v: 660000, calc: () => simR(3600, 1e5) ** 2, approx: true, note: 'Betelgeuse area relative to Sun' },
    { v: 3.8, calc: () => simR(3600, 1e5) * 696000 / 149.6e6, approx: true, note: 'Betelgeuse radius in AU' },
    { v: 350, calc: () => (25000 / 5772) ** 4, approx: true, note: 'Sirius B flux relative to Sun' },
    { v: 5900, calc: () => simR(25000, 0.025) * 696000, approx: true, note: 'Sirius B radius in km' },
    { v: 316.2, calc: () => Math.sqrt(1e5), approx: true, note: 'sqrt L Betelgeuse' },
    { v: 2.571, calc: () => (5772 / 3600) ** 2, approx: true, note: 'temperature factor' },
    { v: 0.158, calc: () => Math.sqrt(0.025), approx: true, note: 'sqrt L Sirius B' },
    { v: 0.0533, calc: () => (5772 / 25000) ** 2, approx: true, note: 'temperature factor Sirius B' },
    { v: 0.31, calc: () => 10 * 4 ** -2.5, approx: true, note: 'quiz 3 lifetime in billion years' }
  ]
});
