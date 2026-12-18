/* M-B09 · Wissen: Druck / 压强 / Pressure */
Lab.deep({
  id: 'M-B09',
  lead: {
    de: 'Wie tief etwas eindrückt, hängt nicht nur von der Kraft ab, sondern davon, auf wie viel Fläche sie verteilt ist. Das misst der [[druck]] p: Kraft geteilt durch Fläche, **p = F / A**.',
    zh: '一个东西压得多深，不只取决于力的大小，还取决于这个力分布在多大的面积上。这就是[[druck]] p：力除以面积，**p = F / A**。',
    en: 'How deep something presses in depends not only on the force but on how much area the force is spread over. That is measured by the [[druck]] p: force divided by area, **p = F / A**.'
  },
  seen: {
    de: `Im Versuch lagen Eisenquader (je 1 kg, 10 cm × 5 cm × 2,5 cm) auf weichem Schaumstoff. Ein Quader hat die Gewichtskraft 9,81 N. Er kann auf drei Flächen stehen: groß (50 cm²), mittel (25 cm²) oder klein (12,5 cm²). Das Labor zeigt die Eindrucktiefe d und rechnet den Druck für dich aus.

Ein einzelner Quader drückt immer mit 9,81 N – und trotzdem war der Eindruck verschieden:

<table><tr><th>Fläche A</th><th>Kraft F</th><th>Druck p</th><th>Eindrucktiefe d</th></tr><tr><td>50 cm²</td><td>9,81 N</td><td>0,20 N/cm²</td><td>2,0 mm</td></tr><tr><td>25 cm²</td><td>9,81 N</td><td>0,39 N/cm²</td><td>3,9 mm</td></tr><tr><td>12,5 cm²</td><td>9,81 N</td><td>0,78 N/cm²</td><td>7,8 mm</td></tr></table>

Halbe Fläche – doppelt so tief. Dann hast du zwei Quader übereinander auf die große Fläche gestellt: 19,62 N auf 50 cm², also 0,39 N/cm² und 3,9 mm. Doppelte Kraft – doppelt so tief.

**Ein** Quader auf der mittleren Fläche drückt mit 9,81 N auf 25 cm² ebenfalls 0,39 N/cm² – und der Schaumstoff wird genauso tief eingedrückt (3,9 mm) wie bei zwei Quadern auf der großen Fläche, obwohl die Kraft nur halb so groß ist. Zum Schluss: drei Quader auf der kleinen Fläche, 29,43 N auf 12,5 cm², das sind 2,35 N/cm² und 23,5 mm. Alle Messpunkte im Diagramm liegen auf einer Geraden durch den Ursprung.`,
    zh: `实验中，铁块（每块 1 kg，大小 10 cm × 5 cm × 2.5 cm）放在柔软的海绵上。一个铁块的重力是 9.81 N。它可以用三个面着地：大面（50 cm²）、中面（25 cm²）或小面（12.5 cm²）。实验室会显示凹陷深度 d，并算出相应的压强。

单个铁块的压力总是 9.81 N——但凹陷深度却不一样：

<table><tr><th>面积 A</th><th>压力 F</th><th>压强 p</th><th>凹陷深度 d</th></tr><tr><td>50 cm²</td><td>9.81 N</td><td>0.20 N/cm²</td><td>2.0 mm</td></tr><tr><td>25 cm²</td><td>9.81 N</td><td>0.39 N/cm²</td><td>3.9 mm</td></tr><tr><td>12.5 cm²</td><td>9.81 N</td><td>0.78 N/cm²</td><td>7.8 mm</td></tr></table>

面积减半，凹陷深一倍。接着你把两个铁块叠起来，用大面着地：19.62 N 作用在 50 cm² 上，即 0.39 N/cm²，凹陷 3.9 mm。压力加倍，凹陷也深一倍。

最让人意外的是：**一个**铁块用中面着地，9.81 N 作用在 25 cm² 上，压强同样是 0.39 N/cm²——海绵被压下的深度（3.9 mm）和两个铁块用大面着地时一样，尽管压力只有一半。最后是三个铁块用小面着地：29.43 N 作用在 12.5 cm² 上，压强 2.35 N/cm²，凹陷 23.5 mm。图像中所有测量点都在一条过原点的直线上。`,
    en: `In the experiment iron blocks (1 kg each, 10 cm × 5 cm × 2.5 cm) lay on soft foam. One block has a weight of 9.81 N. It can stand on three faces: large (50 cm²), medium (25 cm²) or small (12.5 cm²). The lab shows the depth of the dent d and calculates the pressure for you.

A single block always presses with 9.81 N – and yet the dent was different:

<table><tr><th>Area A</th><th>Force F</th><th>Pressure p</th><th>Depth d</th></tr><tr><td>50 cm²</td><td>9.81 N</td><td>0.20 N/cm²</td><td>2.0 mm</td></tr><tr><td>25 cm²</td><td>9.81 N</td><td>0.39 N/cm²</td><td>3.9 mm</td></tr><tr><td>12.5 cm²</td><td>9.81 N</td><td>0.78 N/cm²</td><td>7.8 mm</td></tr></table>

Half the area – twice as deep. Then you stacked two blocks on the large face: 19.62 N on 50 cm², so 0.39 N/cm² and 3.9 mm. Double the force – twice as deep.

The surprise: **one** block on the medium face presses with 9.81 N on 25 cm², which is also 0.39 N/cm² – and the foam is pressed in just as deep (3.9 mm) as with two blocks on the large face, although the force is only half as big. Finally, three blocks on the small face: 29.43 N on 12.5 cm², that is 2.35 N/cm² and 23.5 mm. All points in the graph lie on a straight line through the origin.`
  },
  why: {
    de: `Stell dir vor, die Kraft ist ein Eimer Wasser. Auf einem großen Beet bekommt jeder Quadratzentimeter nur wenig ab, auf einer kleinen Stelle viel. Der Schaumstoff „spürt“ nicht die Gesamtkraft, sondern das, was jeder einzelne Quadratzentimeter abbekommt. Genau das ist der Druck.

Darum gibt es zwei Wege zu einem größeren Druck: die Kraft vergrößern (mehr Quader) oder die [[auflageflaeche]] verkleinern (Quader auf die schmale Seite stellen). Beides wirkt gleich: doppelte Kraft oder halbe Fläche ergibt doppelten Druck. Und weil in diesem Versuch der Schaumstoff doppelten Druck mit doppelter Eindrucktiefe beantwortet, liegen die Punkte auf einer Geraden: Die Eindrucktiefe ist proportional zum Druck. Im Labor gilt dabei: 1 N/cm² drückt den Schaumstoff 10 mm ein.

Wichtig: Die Gewichtskraft des Quaders ändert sich nicht, wenn du ihn drehst. Er ist auf der kleinen Fläche nicht „schwerer“ – nur ruht dieselbe Kraft auf weniger Fläche.`,
    zh: `把力想象成一桶水，你把它倒在一块面积上。如果倒在一大片花坛里，每平方厘米只分到一点点；如果倒在一小块地方，每平方厘米就分到很多。海绵“感觉”到的不是总的力，而是每一平方厘米分到了多少。这正是压强。

所以增大压强有两种办法：增大压力（多放铁块），或减小[[auflageflaeche]]（把铁块立起来）。两者效果一样：压力加倍或面积减半，压强都加倍。而在这个实验里，海绵对压强加倍的反应是凹陷深度加倍，所以点落在一条直线上：凹陷深度与压强成正比。实验室里的规律是：1 N/cm² 使海绵凹下 10 mm。真实的海绵是否恰好如此，实验室并没有说明——它展示的就是这种行为。

重要：铁块转个方向，重力并不改变。它用小面着地时并不是“更重”了，只是同样大的力压在更小的面积上。`,
    en: `Imagine the force is a bucket of water you pour over an area. Spread over a big flowerbed, each square centimetre gets only a little. Poured onto a small spot, each square centimetre gets a lot. The foam does not "feel" the total force but what each single square centimetre gets. That is exactly the pressure.

So there are two ways to a larger pressure: increase the force (more blocks) or decrease the [[auflageflaeche]] (stand the block on its narrow side). Both work the same way: double the force or half the area gives double the pressure. And because in this experiment the foam answers double pressure with double the depth, the points lie on a straight line: the depth is proportional to the pressure. In the lab, 1 N/cm² presses the foam in by 10 mm. Whether real foam does exactly that, the lab does not show – it shows this behaviour.

Important: the weight of the block does not change when you turn it. On the small face it is not "heavier" – the same force just rests on less area.`
  },
  formula: {
    intro: {
      de: 'Der [[druck]] ist die Kraft, die auf **einen** Quadratzentimeter (oder Quadratmeter) kommt. Ist die Kraft gleichmäßig über die Fläche verteilt, teilst du sie durch die Fläche.',
      zh: '[[druck]]就是落在**一**平方厘米（或一平方米）上的力。如果力均匀分布在整个面积上，就用力除以面积。',
      en: 'The [[druck]] is the force that falls on **one** square centimetre (or square metre). If the force is spread evenly over the area, you divide it by the area.'
    },
    eq: 'p = F / A',
    read: {
      de: 'Druck gleich Kraft durch Fläche. Umgestellt: F = p · A und A = F / p.',
      zh: '压强等于压力除以面积。变形：F = p · A，A = F / p。',
      en: 'pressure equals force divided by area. Rearranged: F = p · A and A = F / p.'
    },
    symbols: [
      ['p', { de: 'Druck in N/cm² oder Pascal (Pa), 1 Pa = 1 N/m²', zh: '压强，单位 N/cm² 或帕斯卡（Pa），1 Pa = 1 N/m²', en: 'pressure in N/cm² or pascal (Pa), 1 Pa = 1 N/m²' }],
      ['F', { de: 'Kraft, die senkrecht auf die Fläche drückt, in Newton (N)', zh: '垂直压在面上的力，单位牛顿（N）', en: 'force pressing perpendicularly on the area, in newtons (N)' }],
      ['A', { de: 'Auflagefläche in cm² oder m²', zh: '受力面积，单位 cm² 或 m²', en: 'contact area in cm² or m²' }]
    ],
    example: {
      de: `Drei Quader auf der kleinen Fläche: F = 3 · 9,81 N = 29,43 N, A = 12,5 cm².

p = 29,43 N / 12,5 cm² ≈ **2,35 N/cm²**.

In Pascal: 1 N/cm² = 10 000 Pa. Außerdem ist A = 12,5 cm² = 0,00125 m² und p = 29,43 N / 0,00125 m² = **23 544 Pa**. (Gerundet 2,35 N/cm² · 10 000 gäbe nur 23 500 Pa.) Mit 10 mm pro N/cm² folgt die Eindrucktiefe d ≈ 23,5 mm – genau der Wert aus dem Labor.`,
      zh: `三个铁块用小面着地：F = 3 × 9.81 N = 29.43 N，A = 12.5 cm²。

p = 29.43 N ÷ 12.5 cm² ≈ **2.35 N/cm²**。

换成帕斯卡：1 N/cm² = 10 000 Pa，所以 A = 12.5 cm² = 0.00125 m²，p = 29.43 N ÷ 0.00125 m² = **23 544 Pa**。（用四舍五入后的 2.35 N/cm² × 10 000 只得 23 500 Pa。）每 N/cm² 凹陷 10 mm，所以凹陷深度 d ≈ 23.5 mm——正是实验室显示的值。

注意单位：用 cm² 计算得到 N/cm²；用 m² 计算得到 Pa。`,
      en: `Three blocks on the small face: F = 3 · 9.81 N = 29.43 N, A = 12.5 cm².

p = 29.43 N / 12.5 cm² ≈ **2.35 N/cm²**.

In pascals: 1 N/cm² = 10,000 Pa, so A = 12.5 cm² = 0.00125 m² and p = 29.43 N / 0.00125 m² = **23,544 Pa**. (The rounded 2.35 N/cm² · 10,000 would give only 23,500 Pa.) With 10 mm per N/cm² the depth is d ≈ 23.5 mm – exactly the value in the lab.

Mind the unit: calculate with cm² and you get N/cm²; calculate with m² and you get Pa.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Mehr Kraft drückt immer tiefer ein.“', zh: '“力越大，压得一定越深。”', en: '"More force always presses in deeper."' },
      fix: {
        de: 'Nur bei gleicher Fläche. Drei Quader (29,43 N) auf der großen Fläche drücken nur 5,9 mm ein, ein einziger Quader (9,81 N) auf der kleinen Fläche dagegen 7,8 mm. Entscheidend ist der Druck.',
        zh: '只有面积相同时才成立。三个铁块（29.43 N）用大面着地只压下 5.9 mm，而单个铁块（9.81 N）用小面着地却压下 7.8 mm。起决定作用的是压强。',
        en: 'Only for the same area. Three blocks (29.43 N) on the large face press in just 5.9 mm, while a single block (9.81 N) on the small face presses in 7.8 mm. What counts is the pressure.'
      }
    },
    {
      claim: { de: '„Auf der kleinen Fläche ist der Quader schwerer.“', zh: '“用小面着地时，铁块更重。”', en: '"On the small face the block is heavier."' },
      fix: {
        de: 'Die Gewichtskraft bleibt 9,81 N, egal wie der Quader steht. Nur die Fläche ist kleiner, deshalb ist der Druck größer.',
        zh: '不管怎么放，重力都是 9.81 N。只是面积变小了，所以压强变大。',
        en: 'The weight stays 9.81 N however the block stands. Only the area is smaller, so the pressure is larger.'
      }
    },
    {
      claim: { de: '„Druck ist nur ein anderes Wort für Kraft.“', zh: '“压强只是力的另一种说法。”', en: '"Pressure is just another word for force."' },
      fix: {
        de: 'Kraft misst man in N, Druck in N/cm² oder Pa. Der Druck sagt, wie stark eine Kraft **pro Fläche** drückt: Die gleiche Kraft kann einen kleinen oder einen großen Druck ergeben.',
        zh: '力的单位是 N，压强的单位是 N/cm² 或 Pa。压强表示**单位面积**上的压力有多强：同样的力可以产生很小或很大的压强。',
        en: 'Force is measured in N, pressure in N/cm² or Pa. Pressure says how strongly a force presses **per area**: the same force can give a small or a large pressure.'
      }
    },
    {
      claim: { de: '„1 N/cm² sind 100 Pa.“', zh: '“1 N/cm² 等于 100 Pa。”', en: '"1 N/cm² is 100 Pa."' },
      fix: {
        de: 'Ein Quadratmeter sind nicht 100 cm², sondern 100 cm · 100 cm = 10 000 cm². Deshalb ist 1 N/cm² = 10 000 Pa.',
        zh: '一平方米不是 100 cm²，而是 100 cm × 100 cm = 10 000 cm²。所以 1 N/cm² = 10 000 Pa。',
        en: 'One square metre is not 100 cm² but 100 cm · 100 cm = 10,000 cm². So 1 N/cm² = 10,000 Pa.'
      }
    }
  ],
  life: {
    de: `**Schneiden und Stechen:** Eine Messerschneide hat eine winzige Fläche. Deshalb entsteht schon bei kleiner Kraft ein riesiger Druck, und das Messer dringt ein. Genauso funktionieren Nadel und Reißzwecke.

**Einsinken vermeiden:** Schneeschuhe und Skier machen die Auflagefläche groß, der Druck auf den Schnee wird klein. Auch breite Traktorreifen und die Raupenketten von Baggern verteilen das Gewicht auf viel Fläche, damit die Maschine weniger tief im weichen Boden einsinkt.

**Wie geht es weiter?** Nicht nur feste Körper drücken: Auch die Lufthülle der Erde drückt auf jede Fläche. In der nächsten Lektion, „Der Luftdruck: die Magdeburger Halbkugeln“, siehst du, wie stark.`,
    zh: `**切割与穿刺：** 刀刃的面积极小，所以很小的力就能产生巨大的压强，刀就切进去了。钝刀把同样的力分散到更大的面积上。针和图钉的道理也一样。

**避免陷下去：** 雪鞋和滑雪板使受力面积变大，对雪的压强就变小。宽大的拖拉机轮胎和挖掘机的履带把重量分散到很大的面积上，使机器在松软的地面上陷得不那么深。

**接下来：** 不只是固体会产生压强：地球的大气层也压在每一个面上。在下一课“大气压：马德堡半球”里，你会看到它有多大。`,
    en: `**Cutting and piercing:** a knife edge has a tiny area. So even a small force gives a huge pressure, and the knife goes in. A blunt knife spreads the same force over more area. Needles and drawing pins work the same way.

**Not sinking in:** snowshoes and skis make the contact area large, so the pressure on the snow becomes small. Wide tractor tyres and the caterpillar tracks of diggers also spread the weight over a lot of area, so the machine sinks in less deeply on soft ground.

**What comes next:** it is not only solid bodies that press: the Earth's blanket of air also presses on every surface. In the next lesson, "Air pressure: the Magdeburg hemispheres", you will see how strongly.`
  },
  quiz: [
    {
      q: { de: 'Zwei Eisenquader (je 9,81 N) stehen übereinander auf der mittleren Fläche (25 cm²). Wie groß ist der Druck auf den Schaumstoff?', zh: '两个铁块（每个 9.81 N）叠放，用中面（25 cm²）着地。对海绵的压强是多少？', en: 'Two iron blocks (9.81 N each) stand on top of each other on the medium face (25 cm²). What is the pressure on the foam?' },
      options: [
        { de: '0,78 N/cm²', zh: '0.78 N/cm²', en: '0.78 N/cm²' },
        { de: '0,39 N/cm²', zh: '0.39 N/cm²', en: '0.39 N/cm²' },
        { de: '1,57 N/cm²', zh: '1.57 N/cm²', en: '1.57 N/cm²' },
        { de: '0,20 N/cm²', zh: '0.20 N/cm²', en: '0.20 N/cm²' }
      ],
      answer: 0,
      explain: { de: 'F = 2 · 9,81 N = 19,62 N, A = 25 cm²: p = 19,62 N / 25 cm² ≈ 0,78 N/cm². 0,39 N/cm² wäre nur ein Quader.', zh: 'F = 2 × 9.81 N = 19.62 N，A = 25 cm²：p = 19.62 N ÷ 25 cm² ≈ 0.78 N/cm²。0.39 N/cm² 只是一个铁块的情况。', en: 'F = 2 · 9.81 N = 19.62 N, A = 25 cm²: p = 19.62 N / 25 cm² ≈ 0.78 N/cm². 0.39 N/cm² would be just one block.' }
    },
    {
      q: { de: 'Ein Quader auf der kleinen Fläche drückt den Schaumstoff 7,8 mm tief ein. Welche Anordnung gibt im selben Schaumstoff dieselbe Eindrucktiefe?', zh: '一个铁块用小面着地，把海绵压下 7.8 mm。在同一块海绵上，哪种放法能得到同样的凹陷深度？', en: 'One block on the small face presses the foam in by 7.8 mm. Which arrangement gives the same depth in the same foam?' },
      options: [
        { de: 'Zwei Quader übereinander auf der mittleren Fläche', zh: '两个铁块叠放，用中面着地', en: 'Two blocks stacked on the medium face' },
        { de: 'Drei Quader übereinander auf der großen Fläche', zh: '三个铁块叠放，用大面着地', en: 'Three blocks stacked on the large face' },
        { de: 'Zwei Quader übereinander auf der kleinen Fläche', zh: '两个铁块叠放，用小面着地', en: 'Two blocks stacked on the small face' },
        { de: 'Ein Quader auf der großen Fläche', zh: '一个铁块，用大面着地', en: 'One block on the large face' }
      ],
      answer: 0,
      explain: { de: 'Gleiche Eindrucktiefe heißt gleicher Druck. Ein Quader auf 12,5 cm² gibt 0,78 N/cm²; zwei Quader auf 25 cm² ebenfalls (19,62 N / 25 cm²). Die anderen Anordnungen geben 0,59 N/cm², 1,57 N/cm² und 0,20 N/cm².', zh: '凹陷深度相同就是压强相同。一个铁块在 12.5 cm² 上是 0.78 N/cm²；两个铁块在 25 cm² 上也是 0.78 N/cm²（19.62 N ÷ 25 cm²）。其他放法的压强分别是 0.59 N/cm²、1.57 N/cm² 和 0.20 N/cm²。', en: 'The same depth means the same pressure. One block on 12.5 cm² gives 0.78 N/cm²; two blocks on 25 cm² also do (19.62 N / 25 cm²). The other arrangements give 0.59 N/cm², 1.57 N/cm² and 0.20 N/cm².' }
    },
    {
      q: { de: 'Eine Kraft von 100 N drückt gleichmäßig senkrecht auf eine Fläche von 0,5 m². Wie groß ist der Druck?', zh: '100 N 的力均匀地垂直压在 0.5 m² 的面积上。压强是多少？', en: 'A force of 100 N presses evenly and perpendicularly on an area of 0.5 m². What is the pressure?' },
      options: [
        { de: '200 Pa', zh: '200 Pa', en: '200 Pa' },
        { de: '50 Pa', zh: '50 Pa', en: '50 Pa' },
        { de: '20 000 Pa', zh: '20 000 Pa', en: '20,000 Pa' },
        { de: '0,005 Pa', zh: '0.005 Pa', en: '0.005 Pa' }
      ],
      answer: 0,
      explain: { de: 'p = F / A = 100 N / 0,5 m² = 200 N/m² = 200 Pa. 50 Pa käme heraus, wenn man mit 0,5 multipliziert statt zu teilen.', zh: 'p = F / A = 100 N ÷ 0.5 m² = 200 N/m² = 200 Pa。如果乘以 0.5 而不是除以 0.5，就会得到 50 Pa。', en: 'p = F / A = 100 N / 0.5 m² = 200 N/m² = 200 Pa. You would get 50 Pa by multiplying by 0.5 instead of dividing.' }
    }
  ],
  ledger: [
    { v: 9.81, calc: () => 1 * 9.81, note: 'weight of one block in N' },
    { v: 0.20, calc: () => 9.81 / 50, note: 'p one block large, N/cm² (2 decimals)' },
    { v: 0.39, calc: () => 9.81 / 25, note: 'p one block medium, N/cm²' },
    { v: 0.78, calc: () => 9.81 / 12.5, note: 'p one block small, N/cm²' },
    { v: 2.0, calc: () => 9.81 / 50 * 10, note: 'd one block large, mm (1 decimal)' },
    { v: 3.9, calc: () => 9.81 / 25 * 10, note: 'd one block medium, mm' },
    { v: 7.8, calc: () => 9.81 / 12.5 * 10, note: 'd one block small, mm' },
    { v: 19.62, calc: () => 2 * 9.81, note: 'weight of two blocks' },
    { v: 3.9, calc: () => 19.62 / 50 * 10, note: 'd two blocks large, mm' },
    { v: 0.39, calc: () => 19.62 / 50, note: 'p two blocks large' },
    { v: 29.43, calc: () => 3 * 9.81, note: 'weight of three blocks' },
    { v: 2.35, calc: () => 29.43 / 12.5, note: 'p three blocks small, N/cm²' },
    { v: 23.5, calc: () => 29.43 / 12.5 * 10, note: 'd three blocks small, mm' },
    { v: 23544, calc: () => 29.43 / 12.5 * 10000, note: 'p three blocks small in Pa' },
    { v: 5.9, calc: () => 29.43 / 50 * 10, note: 'd three blocks large, mm' },
    { v: 10000, calc: () => 100 * 100, note: 'cm² per m²' },
    { v: 0.00125, calc: () => 12.5 / 10000, note: '12.5 cm² in m² (written 0,00125 / 0.00125)' },
    { v: 0.78, calc: () => 19.62 / 25, note: 'quiz 1: two blocks medium' },
    { v: 0.59, calc: () => 29.43 / 50, note: 'quiz 2: three blocks large' },
    { v: 1.57, calc: () => 19.62 / 12.5, note: 'quiz 2: two blocks small' },
    { v: 23500, calc: () => 2.35 * 10000, note: 'rounded p times 10000, in Pa' },
    { v: 200, calc: () => 100 / 0.5, note: 'quiz 3 in Pa' },
    { v: 50, calc: () => 100 * 0.5, note: 'quiz 3 wrong option' }
  ]
});
