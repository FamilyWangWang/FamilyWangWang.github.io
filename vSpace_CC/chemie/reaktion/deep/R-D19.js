/* R-D19 · Wissen: Autokatalyse / 自催化 / Autocatalysis */
(function () {
const EPS = { n: 0.01, w: 0.05, v: 0.2 }, K = 0.04;
const x = (m, t) => { const e = EPS[m], q = Math.exp(K * (1 + e) * t); return (q - 1) * e / (1 + e * q); };
const pc = (m, t) => Math.round(x(m, t) * 100);
const rate = (m, t) => Math.round(K * (1 - x(m, t)) * (EPS[m] + x(m, t)) * 10000) / 100;

Lab.deep({
  id: 'R-D19',
  lead: {
    de: 'Bei der [[autokatalyse|Autokatalyse]] stellt eine Reaktion ihren eigenen [[katalysator|Katalysator]] her. Ist davon zu Beginn kaum etwas da, so beginnt sie langsam, wird dann immer schneller und erst zum Schluss, wenn die Ausgangsstoffe knapp werden, wieder langsam.',
    zh: '在[[autokatalyse]]中，反应自己生产自己的[[katalysator]]。如果开始时几乎没有催化剂，反应起初就很慢，然后越来越快，直到最后反应物所剩不多时才重新变慢。',
    en: 'In [[autokatalyse|autocatalysis]] a reaction produces its own [[katalysator|catalyst]]. If there is hardly any of it at the start, the reaction begins slowly, then gets faster and faster, and only at the end, when the starting materials run short, does it slow down again.'
  },
  seen: {
    de: `**Der Versuch.** Violette Kaliumpermanganatlösung wurde mit Oxalsäure und Schwefelsäure gemischt. Dabei entstehen das fast farblose Mn²⁺, CO₂ und Wasser. Das Labor rechnet diesen Vorgang mit einem Modell: Es zeigt ein Becherglas und ein Diagramm mit dem Umsatz (durchgezogen) und der Geschwindigkeit (gestrichelt). Der Umsatz ist der Anteil des Permanganats, der schon reagiert hat.

**Ohne Zusatz** hast du die Zeit laufen lassen. Nach 50 s waren erst 6 % umgesetzt, bei 110 s waren es 45 %, bei 120 s dann 56 %. Die Geschwindigkeit betrug am Anfang nur 0,04 % pro Sekunde, bei 110 s aber 1,01 % pro Sekunde.

**Deine Vorhersage** betraf die Zugabe von viel Mn²⁺ gleich zu Beginn. Das Labor liefert dazu diese Werte:

<table><tr><th>Zeit</th><th>Umsatz ohne Zusatz</th><th>Umsatz mit viel Mn²⁺</th></tr><tr><td>0 s</td><td>0 %</td><td>0 %</td></tr><tr><td>40 s</td><td>4 %</td><td>49 %</td></tr><tr><td>50 s</td><td>6 %</td><td>63 %</td></tr><tr><td>110 s</td><td>45 %</td><td>97 %</td></tr><tr><td>120 s</td><td>56 %</td><td>98 %</td></tr><tr><td>150 s</td><td>81 %</td><td>100 %</td></tr></table>

Mit viel Mn²⁺ war die Hälfte schon nach 50 s umgesetzt statt erst nach 120 s (abgelesen in 10-s-Schritten). Die 100 % sind gerundet.

**Zur Farbe:** Im Bild wechselt die Beschriftung ab 50 % Umsatz von „violett“ zu „blassviolett“ und erst ab 95 % zu „farblos“. Die Grenzen sind willkürlich gewählt: In Wirklichkeit verblasst die Farbe allmählich.`,
    zh: `**实验。** 紫色的高锰酸钾溶液与草酸和硫酸混合。生成几乎无色的 Mn²⁺、CO₂ 和水。实验室用一个模型计算这个过程：显示一个烧杯和一张图，图中有转化率（实线）和速率（虚线）。转化率是已经反应的高锰酸根所占的比例。

**不加 Mn²⁺** 时，你让时间推进。50 s 后只转化了 6 %，110 s 时是 45 %，120 s 时是 56 %。开始时速率只有每秒 0.04 %，而 110 s 时为每秒 1.01 %。

**你的预测**针对的是一开始就加入大量 Mn²⁺。实验室给出的数值如下：

<table><tr><th>时间</th><th>不加时的转化率</th><th>加大量 Mn²⁺ 时的转化率</th></tr><tr><td>0 s</td><td>0 %</td><td>0 %</td></tr><tr><td>40 s</td><td>4 %</td><td>49 %</td></tr><tr><td>50 s</td><td>6 %</td><td>63 %</td></tr><tr><td>110 s</td><td>45 %</td><td>97 %</td></tr><tr><td>120 s</td><td>56 %</td><td>98 %</td></tr><tr><td>150 s</td><td>81 %</td><td>100 %</td></tr></table>

加大量 Mn²⁺ 后，50 s 就已反应一半以上，而不是到 120 s（按 10 s 一档读数）。100 % 是舍入后的值。

**关于颜色：** 画面中的标签从转化率 50 % 起由“紫色”变为“淡紫色”，到 95 % 才变为“无色”。这些界限是人为选定的：实际上颜色是逐渐变淡的。`,
    en: `**The experiment.** Violet potassium permanganate solution was mixed with oxalic acid and sulfuric acid. This forms almost colourless Mn²⁺, CO₂ and water. The lab calculates the process with a model: it shows a beaker and a diagram with the conversion (solid) and the rate (dashed). The conversion is the share of the permanganate that has already reacted.

**Without any addition** you let time run. After 50 s only 6 % had been converted, at 110 s it was 45 %, at 120 s it was 56 %. At the start the rate was only 0.04 % per second, but at 110 s it was 1.01 % per second.

**Your prediction** was about adding a lot of Mn²⁺ right at the start. The lab gives these values:

<table><tr><th>time</th><th>conversion without addition</th><th>conversion with a lot of Mn²⁺</th></tr><tr><td>0 s</td><td>0 %</td><td>0 %</td></tr><tr><td>40 s</td><td>4 %</td><td>49 %</td></tr><tr><td>50 s</td><td>6 %</td><td>63 %</td></tr><tr><td>110 s</td><td>45 %</td><td>97 %</td></tr><tr><td>120 s</td><td>56 %</td><td>98 %</td></tr><tr><td>150 s</td><td>81 %</td><td>100 %</td></tr></table>

With a lot of Mn²⁺, half was converted after only 50 s instead of only after 120 s (read in 10 s steps). The 100 % is rounded.

**About the colour:** in the picture the label changes from "violet" to "pale violet" from 50 % conversion on, and only from 95 % to "colourless". These limits are chosen arbitrarily: in reality the colour fades gradually.`
  },
  why: {
    de: `**Die Reaktionsgleichung** lautet 2 MnO₄⁻ + 5 H₂C₂O₄ + 6 H⁺ → 2 Mn²⁺ + 10 CO₂ + 8 H₂O. Das Permanganat wird reduziert (Mangan von +VII auf +II), die Oxalsäure wird zu CO₂ oxidiert. Die direkte Reaktion zwischen MnO₄⁻ und der Oxalsäure ist sehr langsam: Ihre [[aktivierungsenergie|Aktivierungsenergie]] ist hoch.

**Mn²⁺ öffnet einen anderen Weg.** Vereinfacht gesagt, entstehen mit Mn²⁺ Zwischenstufen aus Mangan in mittleren Oxidationsstufen, vor allem Mn³⁺ in Verbindung mit Oxalationen. Diese reagieren viel leichter weiter, und am Ende liegt wieder Mn²⁺ vor. Ein Katalysator wird also nicht verbraucht. Dazu kommt das neu gebildete Mn²⁺ aus dem Permanganat. Die Menge des Katalysators wächst deshalb während der Reaktion.

**Zwei Einflüsse gleichzeitig.** Die [[reaktionsgeschwindigkeit|Geschwindigkeit]] hängt hier von zwei Größen ab: vom restlichen Permanganat, das abnimmt, und vom Mn²⁺, das zunimmt. Am Anfang ist viel Permanganat da, aber fast kein Katalysator. Am Ende ist viel Katalysator da, aber fast kein Permanganat. Am schnellsten ist die Reaktion dazwischen. Daraus entsteht im Umsatz-Zeit-Diagramm die **S-Kurve**: flacher Anfang (die Anlaufphase oder Induktionsperiode), steile Mitte, flaches Ende.

**Ein Vergleich:** Ein Gerücht verbreitet sich langsam, solange es nur wenige kennen. Je mehr Leute es kennen, desto mehr erzählen es weiter. Zum Schluss wird es wieder langsam, weil kaum noch jemand übrig ist, der es nicht kennt.`,
    zh: `**反应方程式**是 2 MnO₄⁻ + 5 H₂C₂O₄ + 6 H⁺ → 2 Mn²⁺ + 10 CO₂ + 8 H₂O。高锰酸根被还原（锰从 +VII 降到 +II），草酸被氧化成 CO₂。MnO₄⁻ 与草酸之间的直接反应很慢：它的[[aktivierungsenergie]]很高。

**Mn²⁺ 开辟了另一条路径。** 简单地说，有 Mn²⁺ 时会生成含中间价态锰的中间体，主要是与草酸根结合的 Mn³⁺。它们很容易继续反应，最后又变回 Mn²⁺。所以催化剂不被消耗。再加上由高锰酸根新生成的 Mn²⁺，催化剂的量在反应中不断增加。

**两个因素同时起作用。** 这里的[[reaktionsgeschwindigkeit]]取决于两个量：剩余的高锰酸根（不断减少）和 Mn²⁺（不断增加）。开始时高锰酸根很多，但几乎没有催化剂。最后催化剂很多，但几乎没有高锰酸根。反应在两者之间最快。于是在转化率-时间图上出现 **S 形曲线**：开始平缓（即诱导期），中间陡峭，末尾又平缓。

**打个比方：** 只有少数人知道时，一个传言传得很慢。知道的人越多，往下传的人就越多。最后又变慢了，因为几乎没有还不知道的人了。`,
    en: `**The reaction equation** is 2 MnO₄⁻ + 5 H₂C₂O₄ + 6 H⁺ → 2 Mn²⁺ + 10 CO₂ + 8 H₂O. The permanganate is reduced (manganese from +VII to +II), and the oxalic acid is oxidised to CO₂. The direct reaction between MnO₄⁻ and oxalic acid is very slow: its [[aktivierungsenergie|activation energy]] is high.

**Mn²⁺ opens another route.** Put simply, with Mn²⁺ intermediates form that contain manganese in middle oxidation states, mainly Mn³⁺ bound to oxalate ions. These react on much more easily, and at the end Mn²⁺ is there again. So a catalyst is not used up. On top of that comes the newly formed Mn²⁺ from the permanganate. So the amount of catalyst grows during the reaction.

**Two influences at once.** Here the [[reaktionsgeschwindigkeit|rate]] depends on two quantities: the remaining permanganate, which decreases, and the Mn²⁺, which increases. At the start there is plenty of permanganate but almost no catalyst. At the end there is plenty of catalyst but almost no permanganate. The reaction is fastest in between. This gives the **S-curve** in the conversion–time diagram: flat start (the start-up phase or induction period), steep middle, flat end.

**A comparison:** a rumour spreads slowly while only a few people know it. The more people know it, the more pass it on. At the end it slows down again, because hardly anyone is left who does not know it.`
  },
  formula: {
    intro: {
      de: 'Das Modell des Labors beschreibt beide Einflüsse als Produkt. x ist der Umsatz als Zahl von 0 bis 1.',
      zh: '实验室的模型把两个因素写成乘积。x 是转化率，取值从 0 到 1。',
      en: 'The model of the lab describes both influences as a product. x is the conversion as a number from 0 to 1.'
    },
    eq: { de: 'v = k · (1 − x) · (ε + x)    k = 0,04 /s', zh: 'v = k · (1 − x) · (ε + x)    k = 0.04 /s', en: 'v = k · (1 − x) · (ε + x)    k = 0.04 /s' },
    read: {
      de: 'v gleich k mal Rest mal Katalysatormenge.',
      zh: 'v 等于 k 乘剩余量乘催化剂的量。',
      en: 'v equals k times remainder times amount of catalyst.'
    },
    symbols: [
      ['v', { de: 'Geschwindigkeit: Änderung des Umsatzes pro Sekunde (1/s; mal 100 ergibt % pro Sekunde)', zh: '速率：每秒转化率的变化（1/s；乘以 100 得到每秒百分之几）', en: 'rate: change of the conversion per second (1/s; times 100 gives % per second)' }],
      ['k', { de: 'Geschwindigkeitskonstante des Modells (1/s)', zh: '模型的速率常数（1/s）', en: 'rate constant of the model (1/s)' }],
      ['1 − x', { de: 'Rest an Permanganat (ohne Einheit)', zh: '剩余的高锰酸根（无单位）', en: 'remaining permanganate (no unit)' }],
      ['ε + x', { de: 'Menge an Mn²⁺ als Vielfaches der Menge, die bei vollem Umsatz entsteht (ohne Einheit)', zh: 'Mn²⁺ 的量，以完全转化时生成的量为单位（无单位）', en: 'amount of Mn²⁺ as a multiple of the amount formed at full conversion (no unit)' }],
      ['ε', { de: 'zu Beginn vorhandenes Mn²⁺: keins 0,01 (Spuren), wenig 0,05, viel 0,2', zh: '开始时已有的 Mn²⁺：不加 0.01（痕量），少量 0.05，大量 0.2', en: 'Mn²⁺ present at the start: none 0.01 (traces), a little 0.05, a lot 0.2' }]
    ],
    example: {
      de: `**Start, x = 0.** Ohne Zusatz: v = 0,04 · 1 · 0,01 = 0,0004 /s, also 0,04 % pro Sekunde. Mit viel Mn²⁺: v = 0,04 · 1 · 0,2 = 0,008 /s, also 0,8 % pro Sekunde. Das ist 20-mal so viel.

**Größte Geschwindigkeit.** (1 − x) · (ε + x) ist eine nach unten geöffnete Parabel mit den Nullstellen x = 1 und x = −ε. Ihr Scheitel liegt in der Mitte: x = (1 − ε)/2. Ohne Zusatz ist das x = 0,495, also fast die Hälfte. Dort ist v = 0,04 · 0,505 · 0,505 = 0,0102 /s, rund 1,02 % pro Sekunde. Mit viel Mn²⁺ liegt das Maximum schon bei x = 0,4 und beträgt 1,44 % pro Sekunde.`,
      zh: `**起点，x = 0。** 不加时：v = 0.04 · 1 · 0.01 = 0.0004 /s，即每秒 0.04 %。加大量 Mn²⁺：v = 0.04 · 1 · 0.2 = 0.008 /s，即每秒 0.8 %。是前者的 20 倍。

**最大速率。** (1 − x) · (ε + x) 是一条开口向下的抛物线，零点为 x = 1 和 x = −ε。顶点在正中间：x = (1 − ε)/2。不加时是 x = 0.495，接近一半。此处 v = 0.04 · 0.505 · 0.505 = 0.0102 /s，约每秒 1.02 %。加大量 Mn²⁺ 时，最大值在 x = 0.4 就出现，为每秒 1.44 %。`,
      en: `**Start, x = 0.** Without addition: v = 0.04 · 1 · 0.01 = 0.0004 /s, that is 0.04 % per second. With a lot of Mn²⁺: v = 0.04 · 1 · 0.2 = 0.008 /s, that is 0.8 % per second. That is 20 times as much.

**Greatest rate.** (1 − x) · (ε + x) is a parabola opening downwards with zeros at x = 1 and x = −ε. Its vertex lies in the middle: x = (1 − ε)/2. Without addition that is x = 0.495, almost half. There v = 0.04 · 0.505 · 0.505 = 0.0102 /s, about 1.02 % per second. With a lot of Mn²⁺ the maximum is already at x = 0.4 and is 1.44 % per second.`
    },
    deeper: {
      de: `Die Geschwindigkeit ist die Ableitung dx/dt. Trennt man die Variablen und zerlegt in Partialbrüche, 1/((1 − x)(ε + x)) = [1/(1 − x) + 1/(ε + x)] / (1 + ε), und integriert von x = 0 an, erhält man ln[(ε + x)/(ε (1 − x))] = k (1 + ε) t. Nach x aufgelöst, mit q = e^(k(1+ε)t): x = (q − 1) · ε / (1 + ε · q). Das ist eine logistische Funktion, die auch bei Wachstumsvorgängen vorkommt. Genau diese Formel rechnet das Labor.`,
      zh: `速率就是导数 dx/dt。分离变量并作部分分式分解：1/((1 − x)(ε + x)) = [1/(1 − x) + 1/(ε + x)] / (1 + ε)，从 x = 0 开始积分，得 ln[(ε + x)/(ε (1 − x))] = k (1 + ε) t。解出 x，令 q = e^(k(1+ε)t)：x = (q − 1) · ε / (1 + ε · q)。这是一个逻辑斯谛函数，在增长过程中也会出现。实验室计算的正是这个公式。`,
      en: `The rate is the derivative dx/dt. Separating the variables and using partial fractions, 1/((1 − x)(ε + x)) = [1/(1 − x) + 1/(ε + x)] / (1 + ε), and integrating from x = 0 gives ln[(ε + x)/(ε (1 − x))] = k (1 + ε) t. Solved for x, with q = e^(k(1+ε)t): x = (q − 1) · ε / (1 + ε · q). This is a logistic function, which also appears in growth processes. The lab calculates exactly this formula.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Jede Reaktion ist am Anfang am schnellsten.“', zh: '“任何反应都是开始时最快。”', en: '"Every reaction is fastest at the start."' },
      fix: { de: 'Das gilt für viele Reaktionen, bei denen nur die Konzentrationen der Ausgangsstoffe sinken. Bei der Autokatalyse nimmt der Katalysator erst zu, deshalb liegt das Maximum später, hier ohne Zusatz etwa bei halbem Umsatz.', zh: '这适用于许多只有反应物浓度下降的反应。在自催化中催化剂起初不断增多，所以最大值出现得较晚，这里不加时约在转化一半处。', en: 'This holds for many reactions in which only the concentrations of the starting materials fall. In autocatalysis the catalyst first increases, so the maximum comes later, here without addition at about half conversion.' }
    },
    {
      claim: { de: '„Zugegebenes Produkt bremst die Reaktion immer.“', zh: '“加入产物总会使反应变慢。”', en: '"Added product always slows the reaction down."' },
      fix: { de: 'Hier ist das Produkt Mn²⁺ zugleich der Katalysator. Gibt man es zu Beginn zu, läuft die Reaktion sofort zügig: nach 50 s sind 63 % statt 6 % umgesetzt.', zh: '这里产物 Mn²⁺ 同时也是催化剂。一开始就加入它，反应立即迅速进行：50 s 后转化 63 %，而不是 6 %。', en: 'Here the product Mn²⁺ is also the catalyst. Added at the start, the reaction runs briskly at once: after 50 s 63 % instead of 6 % is converted.' }
    },
    {
      claim: { de: '„In der Anlaufphase passiert gar nichts.“', zh: '“诱导期里什么也没发生。”', en: '"Nothing at all happens during the start-up phase."' },
      fix: { de: 'Die Reaktion läuft, nur sehr langsam. Dabei entsteht nach und nach Mn²⁺, das die weitere Reaktion beschleunigt. Im Modell sorgen Spuren (ε = 0,01) für den Start; bei ε = 0 bliebe x in der Formel für immer null.', zh: '反应在进行，只是很慢。其间逐渐生成 Mn²⁺，加快后续反应。模型中由痕量（ε = 0.01）启动；若 ε = 0，按公式 x 将永远为零。', en: 'The reaction is running, only very slowly. Mn²⁺ gradually forms and speeds up the further reaction. In the model traces (ε = 0.01) get it started; with ε = 0, x would stay zero in the formula for ever.' }
    }
  ],
  life: {
    de: `**Titration im Labor.** Bei der Manganometrie bestimmt man Oxalsäure mit Kaliumpermanganat. Die ersten Tropfen entfärben sich nur langsam, spätere sofort, weil sich Mn²⁺ angesammelt hat. Man erwärmt die Lösung außerdem, meist auf etwa 60 °C oder mehr, damit die Reaktion schnell genug ist.

**Ranzige Fette.** Fette mit ungesättigten Fettsäuren reagieren mit dem Sauerstoff der Luft. Dabei entstehen Stoffe (Hydroperoxide), aus denen neue Radikale werden, die weitere Fettmoleküle angreifen. Deshalb beschleunigt sich das Ranzigwerden nach einer Anlaufzeit.

In der nächsten Lektion, **„Kinetische und thermodynamische Kontrolle“**, geht es darum, welches von zwei Produkten bevorzugt entsteht.`,
    zh: `**实验室里的滴定。** 在高锰酸钾法中，用高锰酸钾测定草酸。最初几滴褪色很慢，之后的立即褪色，因为 Mn²⁺ 已经积累起来。人们还会加热溶液，通常到约 60 °C 或更高，使反应足够快。

**油脂变哈喇。** 含不饱和脂肪酸的油脂与空气中的氧反应。生成的物质（氢过氧化物）又产生新的自由基，攻击更多的油脂分子。因此经过一段诱导期后，变质会加速。

下一课 **“动力学控制与热力学控制”** 讨论两种产物中哪一种优先生成。`,
    en: `**Titration in the lab.** In manganometry oxalic acid is determined with potassium permanganate. The first drops lose their colour only slowly, later ones at once, because Mn²⁺ has built up. The solution is also warmed, usually to about 60 °C or more, so that the reaction is fast enough.

**Rancid fats.** Fats with unsaturated fatty acids react with the oxygen of the air. This forms substances (hydroperoxides) that give rise to new radicals, which attack more fat molecules. So going rancid speeds up after a start-up time.

The next lesson, **"Kinetic and thermodynamic control"**, is about which of two products is formed preferentially.`
  },
  quiz: [
    {
      q: { de: 'Im Modell gilt v = k · (1 − x) · (ε + x) mit ε = 0,05. Bei welchem Umsatz x ist v am größten?', zh: '模型中 v = k · (1 − x) · (ε + x)，ε = 0.05。转化率 x 为多少时 v 最大？', en: 'In the model v = k · (1 − x) · (ε + x) with ε = 0.05. At which conversion x is v greatest?' },
      options: [
        { de: 'x = 0,475', zh: 'x = 0.475', en: 'x = 0.475' },
        { de: 'x = 0', zh: 'x = 0', en: 'x = 0' },
        { de: 'x = 0,95', zh: 'x = 0.95', en: 'x = 0.95' },
        { de: 'x = 1', zh: 'x = 1', en: 'x = 1' }
      ],
      answer: 0,
      explain: { de: 'Der Scheitel der Parabel liegt bei x = (1 − ε)/2 = (1 − 0,05)/2 = 0,475.', zh: '抛物线顶点在 x = (1 − ε)/2 = (1 − 0.05)/2 = 0.475。', en: 'The vertex of the parabola is at x = (1 − ε)/2 = (1 − 0.05)/2 = 0.475.' }
    },
    {
      q: { de: 'Ein Katalysator entsteht bei der Reaktion selbst. Zu Beginn sind nur Spuren davon da. Wie sieht das Umsatz-Zeit-Diagramm aus?', zh: '催化剂由反应本身生成，开始时只有痕量。转化率-时间图是什么样子？', en: 'A catalyst is formed by the reaction itself. At the start only traces of it are present. What does the conversion–time diagram look like?' },
      options: [
        { de: 'S-förmig: flach, dann steil, dann wieder flach', zh: 'S 形：先平缓，再陡峭，再平缓', en: 'S-shaped: flat, then steep, then flat again' },
        { de: 'am Anfang am steilsten, dann immer flacher', zh: '开始最陡，之后越来越平', en: 'steepest at the start, then flatter and flatter' },
        { de: 'eine Gerade bis zum vollen Umsatz', zh: '直到完全转化都是直线', en: 'a straight line up to full conversion' }
      ],
      answer: 0,
      explain: { de: 'Erst fehlt der Katalysator, am Ende der Ausgangsstoff. Dazwischen ist die Geschwindigkeit am größten.', zh: '起初缺催化剂，最后缺反应物。两者之间速率最大。', en: 'At first the catalyst is missing, at the end the starting material. In between the rate is greatest.' }
    },
    {
      q: { de: 'Ohne Zusatz ist die Anfangsgeschwindigkeit 0,04 % pro Sekunde, mit viel Mn²⁺ 0,8 % pro Sekunde. Warum ist sie mit Mn²⁺ größer?', zh: '不加时初始速率为每秒 0.04 %，加大量 Mn²⁺ 时为每秒 0.8 %。为什么加 Mn²⁺ 后更大？', en: 'Without addition the initial rate is 0.04 % per second, with a lot of Mn²⁺ 0.8 % per second. Why is it greater with Mn²⁺?' },
      options: [
        { de: 'Der Katalysator ist von Anfang an da und eröffnet einen Weg mit kleinerer Aktivierungsenergie.', zh: '催化剂从一开始就存在，开辟了活化能较低的路径。', en: 'The catalyst is there from the start and opens a route with lower activation energy.' },
        { de: 'Es ist mehr Permanganat in der Lösung.', zh: '溶液中高锰酸根更多。', en: 'There is more permanganate in the solution.' },
        { de: 'Mn²⁺ macht die Reaktion stärker exotherm.', zh: 'Mn²⁺ 使反应放热更多。', en: 'Mn²⁺ makes the reaction more exothermic.' }
      ],
      answer: 0,
      explain: { de: 'Ein Katalysator ändert den Reaktionsweg, nicht die Menge der Ausgangsstoffe und nicht die Reaktionsenthalpie.', zh: '催化剂改变反应路径，不改变反应物的量，也不改变反应焓。', en: 'A catalyst changes the route of the reaction, not the amount of starting materials and not the reaction enthalpy.' }
    }
  ],
  ledger: [
    { v: 6, calc: () => pc('n', 50), note: 'conversion, none, 50 s' },
    { v: 45, calc: () => pc('n', 110), note: 'conversion, none, 110 s' },
    { v: 56, calc: () => pc('n', 120), note: 'conversion, none, 120 s' },
    { v: 4, calc: () => pc('n', 40), note: 'conversion, none, 40 s' },
    { v: 81, calc: () => pc('n', 150), note: 'conversion, none, 150 s' },
    { v: 49, calc: () => pc('v', 40), note: 'conversion, a lot, 40 s' },
    { v: 63, calc: () => pc('v', 50), note: 'conversion, a lot, 50 s' },
    { v: 97, calc: () => pc('v', 110), note: 'conversion, a lot, 110 s' },
    { v: 98, calc: () => pc('v', 120), note: 'conversion, a lot, 120 s' },
    { v: 100, calc: () => pc('v', 150), note: 'conversion, a lot, 150 s (rounded)' },
    { v: 0.04, calc: () => rate('n', 0), note: 'initial rate % per s, none' },
    { v: 1.01, calc: () => rate('n', 110), note: 'rate % per s, none, 110 s' },
    { v: 0.8, calc: () => rate('v', 0), note: 'initial rate % per s, a lot' },
    { v: 0.0004, calc: () => K * EPS.n, note: 'initial rate 1/s, none' },
    { v: 0.008, calc: () => K * EPS.v, note: 'initial rate 1/s, a lot' },
    { v: 20, calc: () => EPS.v / EPS.n, note: 'ratio of initial rates' },
    { v: 0.495, calc: () => (1 - EPS.n) / 2, note: 'x at maximum, none' },
    { v: 0.505, calc: () => 1 - (1 - EPS.n) / 2, note: 'remainder at maximum' },
    { v: 0.0102, calc: () => Math.round(K * 0.505 * 0.505 * 1e4) / 1e4, note: 'max rate 1/s, none' },
    { v: 1.02, calc: () => Math.round(K * 0.505 * 0.505 * 1e4) / 100, note: 'max rate % per s, none' },
    { v: 0.4, calc: () => (1 - EPS.v) / 2, note: 'x at maximum, a lot' },
    { v: 1.44, calc: () => Math.round(K * 0.6 * 0.6 * 1e4) / 100, note: 'max rate % per s, a lot' },
    { v: 0.475, calc: () => (1 - EPS.w) / 2, note: 'quiz: x at maximum, a little' }
  ]
});
})();
