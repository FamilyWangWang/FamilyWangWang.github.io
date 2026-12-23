/* W-D16 · Wissen: Die Strahlungsbilanz der Erde / 地球的辐射平衡 / The Earth's radiation balance */
Lab.deep({
  id: 'W-D16',
  lead: {
    de: 'Die Erde bekommt Energie von der Sonne und gibt sie als [[waermestrahlung]] wieder ab. Bleibt ihre Temperatur gleich, halten sich beide die Waage. Wie warm es dabei am Boden ist, hängt von der [[albedo]] und von den Gasen der Atmosphäre ab.',
    zh: '地球从太阳得到能量，又以[[waermestrahlung]]的形式把它放出去。温度保持不变时，两者正好相抵。此时地面有多暖，取决于[[albedo]]和大气中的气体。',
    en: 'The Earth receives energy from the Sun and gives it off again as [[waermestrahlung]]. If its temperature stays the same, the two balance. How warm the ground is then depends on the [[albedo]] and on the gases of the atmosphere.'
  },
  seen: {
    de: `Im Labor trafen gelbe Pfeile, das Sonnenlicht mit 1361 W/m², auf die Erdkugel. Sie ist von einer durchsichtigen Hülle umgeben, der Atmosphäre. Zuerst hast du getippt, wie warm der Boden wäre, wenn die Atmosphäre keine Wärmestrahlung schluckt: etwa −18 °C. Die Anzeige bestätigt es: Bei Albedo 0,30 nimmt die Erde im Mittel 238 W/m² auf, und die Temperatur ist −18,6 °C.

Dann hast du am Regler „Infrarot-Absorption der Atmosphäre“ den Anteil ε erhöht. Die Hülle wurde dichter gezeichnet, und der Punkt im Diagramm kletterte auf der Kurve nach oben. Bei ε = 0,78 lag er knapp an der gestrichelten 15-°C-Linie. Zum Schluss hast du die Albedo von 0,30 auf 0,25 gesenkt:

<table><tr><th>Albedo</th><th>ε</th><th>aufgenommen</th><th>Bodentemperatur</th></tr><tr><td>0,30</td><td>0,00</td><td>238 W/m²</td><td>−18,6 °C</td></tr><tr><td>0,30</td><td>0,78</td><td>238 W/m²</td><td>14,9 °C</td></tr><tr><td>0,25</td><td>0,78</td><td>255 W/m²</td><td>19,9 °C</td></tr></table>`,
    zh: `实验室里，黄色箭头代表 1361 W/m² 的太阳光，射向地球。地球外面包着一层透明的外壳，就是大气层。你先猜：如果大气不吸收热辐射，地面会有多暖？答案是约 −18 °C。读数证实了这一点：反照率为 0.30 时，地球平均吸收 238 W/m²，温度是 −18.6 °C。

接着你用滑块“大气的红外吸收率”增大比例 ε。外壳画得越来越浓，图表中的点沿曲线向上爬。ε = 0.78 时，它几乎落在 15 °C 的虚线上。最后你把反照率从 0.30 降到 0.25：

<table><tr><th>反照率</th><th>ε</th><th>吸收</th><th>地表温度</th></tr><tr><td>0.30</td><td>0.00</td><td>238 W/m²</td><td>−18.6 °C</td></tr><tr><td>0.30</td><td>0.78</td><td>238 W/m²</td><td>14.9 °C</td></tr><tr><td>0.25</td><td>0.78</td><td>255 W/m²</td><td>19.9 °C</td></tr></table>`,
    en: `In the lab, yellow arrows, sunlight with 1361 W/m², hit the globe. It is surrounded by a transparent shell, the atmosphere. First you guessed how warm the ground would be if the atmosphere absorbed no thermal radiation: about −18 °C. The readout confirms it: with albedo 0.30 the Earth absorbs 238 W/m² on average, and the temperature is −18.6 °C.

Then you raised the fraction ε with the slider "Infrared absorption of the atmosphere". The shell was drawn denser, and the dot in the diagram climbed up the curve. At ε = 0.78 it sat just at the dashed 15 °C line. Finally you lowered the albedo from 0.30 to 0.25:

<table><tr><th>Albedo</th><th>ε</th><th>absorbed</th><th>surface temperature</th></tr><tr><td>0.30</td><td>0.00</td><td>238 W/m²</td><td>−18.6 °C</td></tr><tr><td>0.30</td><td>0.78</td><td>238 W/m²</td><td>14.9 °C</td></tr><tr><td>0.25</td><td>0.78</td><td>255 W/m²</td><td>19.9 °C</td></tr></table>`
  },
  why: {
    de: `**Gleichgewicht:** Nimmt die Erde mehr auf, als sie abgibt, wird sie wärmer. Ein wärmerer Körper strahlt aber viel stärker, denn nach dem [[stefan_boltzmann|Stefan-Boltzmann-Gesetz]] wächst die Strahlung mit T⁴. Die Temperatur steigt also nur so lange, bis Abgabe und Aufnahme wieder gleich sind.

Stell dir ein Waschbecken vor, in das gleichmäßig Wasser läuft. Je höher das Wasser steht, desto schneller fließt es unten ab. Der Pegel stellt sich so ein, dass Zufluss und Abfluss gleich sind. Verengst du den Abfluss, muss das Wasser höher stehen.

**Zwei Arten von Strahlung:** Die rund 5800 K heiße Sonne strahlt vor allem sichtbares Licht und nahes Infrarot. Der Boden mit etwa 288 K strahlt langwelliges Infrarot, mit dem Maximum bei rund 10 µm. [[treibhausgas|Treibhausgase]] wie Wasserdampf und CO₂ lassen das Sonnenlicht weitgehend durch, schlucken aber viel von diesem Infrarot. Sie verengen also sozusagen den Abfluss.

**Die Gegenstrahlung:** Die Atmosphäre wird durch die aufgenommene Strahlung selbst warm und strahlt nach oben **und** nach unten. Der Boden bekommt deshalb zum Sonnenlicht noch Wärmestrahlung von oben. Er muss wärmer werden, bis er auch das wieder abgibt. Das ist der [[treibhauseffekt|Treibhauseffekt]]. Kommen mehr Treibhausgase in die Luft, wird ein größerer Teil der Bodenstrahlung abgefangen. Im Modell heißt das: ε steigt, und mit ε steigt die Bodentemperatur.

**Was das Modell weglässt:** Die wirkliche Atmosphäre hat viele Schichten, schluckt auch einen Teil des Sonnenlichts, und der Boden gibt Wärme außerdem durch aufsteigende Luft und Verdunstung nach oben ab. Das Ein-Schicht-Modell ist stark vereinfacht. Es zeigt, warum der Boden wärmer sein kann als −18,6 °C, sagt aber keine genauen Temperaturen voraus.

**Albedo:** Was Wolken, Eis und Boden gleich zurückwerfen, wird gar nicht erst aufgenommen. Sinkt die Albedo, wächst der Zufluss. Schmilzt Eis, kommen dunkles Meer oder Land zum Vorschein, die mehr Licht schlucken. Dadurch wird es noch wärmer: eine Rückkopplung.`,
    zh: `**平衡：** 地球吸收的多于放出的，就会变暖。而越暖的物体辐射强得越多，因为按照[[stefan_boltzmann]]，辐射随 T⁴ 增长。所以温度只会升到放出和吸收重新相等为止。

想象一个水池，水均匀地流进来。水位越高，从下面排出得越快。水位最后停在进水与排水相等的高度。如果把排水口收窄，水就得站得更高。

**两种辐射：** 约 5800 K 的太阳主要辐射可见光和近红外线。约 288 K 的地面辐射长波红外线，峰值在 10 µm 左右。水蒸气、CO₂ 等[[treibhausgas]]基本上让阳光通过，却大量吸收这种红外线。可以说，它们把排水口收窄了。

**大气逆辐射：** 大气吸收辐射后自己也变暖，并向上**和**向下辐射。因此地面除了阳光，还收到来自上方的热辐射。它必须变得更暖，直到把这部分也放出去。这就是[[treibhauseffekt]]。空气中的温室气体增多，地面辐射中被拦下的部分就更大。在模型里这表示：ε 增大，地表温度随之升高。

**模型省略了什么：** 真实的大气分很多层，也会吸收一部分阳光，热量还通过上升的空气和水的蒸发向上输送。单层模型极为简化。它说明了地面为什么可以比 −18.6 °C 暖，但并不能准确预测温度。

**反照率：** 被云、冰和地面直接反射回去的光根本没有被吸收。反照率下降，进水就变多。冰雪融化后露出深色的海水或陆地，吸收更多的光，于是变得更暖：这就是一种反馈。`,
    en: `**Equilibrium:** if the Earth absorbs more than it gives off, it warms up. But a warmer body radiates much more strongly, because by the [[stefan_boltzmann|Stefan–Boltzmann law]] radiation grows with T⁴. So the temperature only rises until output and input are equal again.

Picture a washbasin with water running in steadily. The higher the water stands, the faster it drains below. The level settles where inflow and outflow are equal. If you narrow the drain, the water has to stand higher.

**Two kinds of radiation:** the Sun, at about 5800 K, emits mainly visible light and near infrared. The ground, at about 288 K, emits long-wave infrared, peaking at around 10 µm. [[treibhausgas|Greenhouse gases]] such as water vapour and CO₂ largely let sunlight through but absorb much of this infrared. So to speak, they narrow the drain.

**Back radiation:** the atmosphere warms up from the radiation it absorbs and radiates upwards **and** downwards. So besides sunlight the ground also receives thermal radiation from above. It has to get warmer until it gives that off too. This is the [[treibhauseffekt|greenhouse effect]]. If more greenhouse gases get into the air, a larger part of the ground’s radiation is intercepted. In the model this means: ε rises, and with ε the surface temperature rises.

**What the model leaves out:** the real atmosphere has many layers, also absorbs part of the sunlight, and heat is moved upwards by rising air and evaporation as well. The one-layer model is greatly simplified. It shows why the ground can be warmer than −18.6 °C, but it does not predict exact temperatures.

**Albedo:** what clouds, ice and ground reflect straight back is never absorbed at all. If the albedo falls, the inflow grows. When ice melts, dark sea or land appears, which absorbs more light. That makes it warmer still: a feedback.`
  },
  formula: {
    intro: {
      de: 'Gerechnet wird mit Mittelwerten je Quadratmeter Erdoberfläche. Die Formel gilt im Gleichgewicht, für den Boden als schwarzen Strahler im Infrarot und für eine einzige Atmosphärenschicht, die alles Sonnenlicht durchlässt.',
      zh: '计算用的是地球表面每平方米的平均值。公式适用于平衡状态，假定地面在红外波段是黑体，大气只是单独一层，并让阳光全部通过。',
      en: 'The calculation uses averages per square metre of the Earth’s surface. The formula holds at equilibrium, for the ground as a black body in the infrared and for a single atmospheric layer that lets all sunlight through.'
    },
    eq: 'σT_e⁴ = S · (1 − a) / 4    T_s = T_e · (2 / (2 − ε))^¼',
    read: {
      de: 'Sigma mal T e hoch vier gleich S mal eins minus a durch vier. T s gleich T e mal vierte Wurzel aus zwei durch zwei minus Epsilon.',
      zh: '西格马乘以 T e 的四次方等于 S 乘以一减 a 再除以四。T s 等于 T e 乘以二除以（二减艾普西龙）的四次方根。',
      en: 'Sigma times T e to the fourth equals S times one minus a over four. T s equals T e times the fourth root of two over two minus epsilon.'
    },
    symbols: [
      ['S', { de: 'Solarkonstante: 1361 W/m² senkrecht zum Sonnenlicht', zh: '太阳常数：垂直于阳光方向 1361 W/m²', en: 'solar constant: 1361 W/m² perpendicular to the sunlight' }],
      ['a', { de: 'Albedo, ohne Einheit', zh: '反照率，无单位', en: 'albedo, no unit' }],
      ['σ', { de: 'Stefan-Boltzmann-Konstante, 5,67 · 10⁻⁸ W/(m²·K⁴)', zh: '斯特藩-玻尔兹曼常量，5.67 · 10⁻⁸ W/(m²·K⁴)', en: 'Stefan–Boltzmann constant, 5.67 · 10⁻⁸ W/(m²·K⁴)' }],
      ['T_e, T_s', { de: 'Temperatur ohne Treibhausgase und Bodentemperatur, in K', zh: '没有温室气体时的温度和地表温度，单位 K', en: 'temperature without greenhouse gases and surface temperature, in K' }],
      ['ε', { de: 'Anteil der Wärmestrahlung des Bodens, den die Atmosphäre schluckt', zh: '地面热辐射中被大气吸收的比例', en: 'fraction of the ground’s thermal radiation absorbed by the atmosphere' }]
    ],
    example: {
      de: `Die Erde fängt Licht mit der Fläche πR² ein und verteilt es auf 4πR². Mit a = 0,30:

1361 · 0,70 / 4 = **238 W/m²**

T_e = (238 / (5,67 · 10⁻⁸))^¼ ≈ **254,6 K** (rund 255 K), also −18,6 °C.

Mit ε = 0,78: T_s = 254,6 K · (2 / 1,22)^¼ = 254,6 K · 1,132 ≈ **288,1 K**, also 14,9 °C.`,
      zh: `地球用面积 πR² 接收阳光，再分摊到 4πR² 上。取 a = 0.30：

1361 · 0.70 / 4 = **238 W/m²**

T_e = (238 / (5.67 · 10⁻⁸))^¼ ≈ **254.6 K**（约 255 K），即 −18.6 °C。

取 ε = 0.78：T_s = 254.6 K · (2 / 1.22)^¼ = 254.6 K · 1.132 ≈ **288.1 K**，即 14.9 °C。`,
      en: `The Earth catches light with the area πR² and spreads it over 4πR². With a = 0.30:

1361 · 0.70 / 4 = **238 W/m²**

T_e = (238 / (5.67 · 10⁻⁸))^¼ ≈ **254.6 K** (about 255 K), that is −18.6 °C.

With ε = 0.78: T_s = 254.6 K · (2 / 1.22)^¼ = 254.6 K · 1.132 ≈ **288.1 K**, that is 14.9 °C.`
    },
    deeper: {
      de: 'Woher kommt der Faktor 2/(2 − ε)? Die Schicht habe die Temperatur T_A. Sie schluckt εσT_s⁴ und strahlt εσT_A⁴ nach oben und ebenso viel nach unten. Also ist T_A⁴ = T_s⁴/2. Der Boden nimmt Sonnenlicht und Gegenstrahlung auf: σT_s⁴ = σT_e⁴ + εσT_A⁴. Eingesetzt: σT_s⁴ · (1 − ε/2) = σT_e⁴. Bei ε = 0,78 strahlt der Boden etwa 390 W/m² ab: 238 W/m² kommen von der Sonne, 152 W/m² von der Atmosphäre.',
      zh: '因子 2/(2 − ε) 从何而来？设大气层温度为 T_A。它吸收 εσT_s⁴，向上辐射 εσT_A⁴，向下辐射同样多。所以 T_A⁴ = T_s⁴/2。地面吸收阳光和逆辐射：σT_s⁴ = σT_e⁴ + εσT_A⁴。代入得 σT_s⁴ · (1 − ε/2) = σT_e⁴。ε = 0.78 时地面辐射约 390 W/m²：238 W/m² 来自太阳，152 W/m² 来自大气。',
      en: 'Where does the factor 2/(2 − ε) come from? Let the layer have temperature T_A. It absorbs εσT_s⁴ and radiates εσT_A⁴ upwards and just as much downwards. So T_A⁴ = T_s⁴/2. The ground absorbs sunlight and back radiation: σT_s⁴ = σT_e⁴ + εσT_A⁴. Inserting gives σT_s⁴ · (1 − ε/2) = σT_e⁴. At ε = 0.78 the ground radiates about 390 W/m²: 238 W/m² come from the Sun, 152 W/m² from the atmosphere.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Treibhausgase spiegeln die Wärme zurück.“', zh: '“温室气体像镜子一样把热量反射回去。”', en: '"Greenhouse gases reflect the heat back like a mirror."' },
      fix: {
        de: 'Sie **absorbieren** die Infrarotstrahlung und strahlen dann selbst, in alle Richtungen. Ein echtes Glashaus bleibt übrigens vor allem warm, weil die erwärmte Luft nicht entweichen kann.',
        zh: '它们是**吸收**红外辐射，然后自己向各个方向辐射。顺便说一下，真正的玻璃温室保暖主要是因为热空气跑不出去。',
        en: 'They **absorb** the infrared radiation and then radiate themselves, in all directions. A real glasshouse, by the way, stays warm mainly because the heated air cannot escape.'
      }
    },
    {
      claim: { de: '„Der Treibhauseffekt ist nur schädlich und vom Menschen gemacht.“', zh: '“温室效应纯属有害，而且是人造的。”', en: '"The greenhouse effect is purely harmful and man-made."' },
      fix: {
        de: 'Einen natürlichen Treibhauseffekt gibt es, seit die Erde eine Atmosphäre mit Treibhausgasen hat, also lange vor den Menschen. Ohne ihn wäre es bei gleicher Albedo nach dem Modell −18,6 °C kalt. Das Problem ist die **zusätzliche** Verstärkung durch den Menschen.',
        zh: '自从地球有了含温室气体的大气，就有自然的温室效应，远在人类出现之前。按模型，反照率不变时没有它，温度只有 −18.6 °C。问题在于人类造成的**额外**增强。',
        en: 'There has been a natural greenhouse effect ever since the Earth has had an atmosphere with greenhouse gases, long before humans. Without it, at the same albedo, the model gives a cold −18.6 °C. The problem is the **additional** human enhancement.'
      }
    },
    {
      claim: { de: '„Das Ozonloch ist die Ursache der Erderwärmung.“', zh: '“臭氧层空洞是全球变暖的原因。”', en: '"The ozone hole is the cause of global warming."' },
      fix: {
        de: 'Das sind zwei verschiedene Probleme. Beim Ozonloch fehlt in großer Höhe, vor allem im Frühling über der Antarktis, ein großer Teil des Ozons, sodass mehr UV-Strahlung zum Boden kommt. Die Erwärmung kommt dagegen vor allem daher, dass zusätzliches CO₂ und Methan mehr Infrarot vom Boden schlucken. Eine Verbindung gibt es trotzdem: Die FCKW, die das Ozon abbauen, sind selbst auch Treibhausgase.',
        zh: '这是两个不同的问题。臭氧层空洞是指高空的臭氧大量减少，主要出现在南极上空的春季，于是有更多紫外线到达地面。变暖则主要是因为增加的 CO₂ 和甲烷吸收了更多来自地面的红外线。两者仍有一点联系：破坏臭氧的氟利昂本身也是温室气体。',
        en: 'These are two different problems. In the ozone hole much of the ozone high up is missing, mainly in spring over the Antarctic, so more UV radiation reaches the ground. The warming, by contrast, comes mainly from additional CO₂ and methane absorbing more infrared from the ground. There is still a link: the CFCs that destroy ozone are greenhouse gases themselves.'
      }
    },
    {
      claim: { de: '„Mit ε = 0,78 schluckt die Atmosphäre 78 % des Sonnenlichts.“', zh: '“ε = 0.78 表示大气吸收 78 % 的阳光。”', en: '"ε = 0.78 means the atmosphere absorbs 78 % of the sunlight."' },
      fix: {
        de: 'ε beschreibt nur die Wärmestrahlung vom Boden. Sonnenlicht geht im Modell ungehindert durch die Atmosphäre. Der Wert 0,78 ist außerdem so gewählt, dass etwa 15 °C herauskommen.',
        zh: 'ε 只描述来自地面的热辐射。模型里阳光毫无阻挡地穿过大气。而且 0.78 这个值是为了得出约 15 °C 而选的。',
        en: 'ε describes only the thermal radiation from the ground. In the model sunlight passes through the atmosphere unhindered. Also, the value 0.78 is chosen so that about 15 °C comes out.'
      }
    }
  ],
  life: {
    de: `**Klare Nächte** werden meist kälter als bewölkte: Wolken strahlen Wärme nach unten, ohne sie geht viel Infrarot direkt ins All.

**Helle Dächer** haben eine hohe Albedo und heizen sich im Sommer weniger auf.

**Klimawandel:** Vor der Industrialisierung enthielt die Luft etwa 280 ppm CO₂, heute sind es über 420 ppm. Der Anstieg stammt vor allem aus dem Verbrennen von Kohle, Öl und Gas und aus dem Roden von Wäldern. Die Erde ist seitdem im Mittel um mehr als 1 °C wärmer geworden. Klimamodelle beruhen auf demselben Grundprinzip, rechnen aber mit vielen Schichten, mit Wolken, Ozeanen und Strömungen.`,
    zh: `**晴朗的夜晚**通常比多云的夜晚更冷：云会向下辐射热量，没有云，很多红外线就直接射向太空。

**浅色屋顶**反照率高，夏天升温较少。

**气候变化：** 工业化之前空气中的 CO₂ 约为 280 ppm，如今超过 420 ppm。增加的部分主要来自燃烧煤、石油和天然气，以及砍伐森林。从那时起地球平均升温超过 1 °C。气候模型基于同一个基本原理，但要计算许多层大气、云、海洋和环流。`,
    en: `**Clear nights** usually get colder than cloudy ones: clouds radiate heat downwards, and without them much infrared goes straight into space.

**Light-coloured roofs** have a high albedo and heat up less in summer.

**Climate change:** before industrialisation the air contained about 280 ppm of CO₂, today it is over 420 ppm. The increase comes mainly from burning coal, oil and gas and from clearing forests. Since then the Earth has warmed by more than 1 °C on average. Climate models rest on the same basic principle but calculate with many layers, clouds, oceans and currents.`
  },
  quiz: [
    {
      q: { de: 'Im Ein-Schicht-Modell steigt ε, Albedo und Sonnenlicht bleiben gleich. Wie viel strahlt die ganze Erde im neuen Gleichgewicht ins All ab?', zh: '在单层模型中 ε 增大，反照率和阳光不变。达到新的平衡后，整个地球向太空辐射多少？', en: 'In the one-layer model ε rises while albedo and sunlight stay the same. How much does the whole Earth radiate into space at the new equilibrium?' },
      options: [
        { de: 'genauso viel wie vorher', zh: '和原来一样多', en: 'just as much as before' },
        { de: 'dauerhaft weniger als vorher', zh: '永远比原来少', en: 'permanently less than before' },
        { de: 'mehr als vorher, weil der Boden wärmer ist', zh: '比原来多，因为地面更暖', en: 'more than before, because the ground is warmer' }
      ],
      answer: 0,
      explain: { de: 'Im Gleichgewicht gilt: abgegeben = aufgenommen. Die Aufnahme hängt nur von Sonnenlicht und Albedo ab. Trotzdem ist der Boden wärmer.', zh: '平衡时放出 = 吸收，而吸收只取决于阳光和反照率。尽管如此，地面更暖了。', en: 'At equilibrium output = input, and the input depends only on sunlight and albedo. The ground is warmer nonetheless.' }
    },
    {
      q: { de: 'Ein Planet ohne Atmosphäre und ohne eigene Wärmequelle nimmt im Mittel 240 W/m² Sonnenlicht auf und hat eine gleichbleibende Temperatur. Wie viel strahlt er im Mittel je Quadratmeter ab?', zh: '一颗没有大气、也没有内部热源的行星平均吸收 240 W/m² 的阳光，温度保持不变。它平均每平方米辐射多少？', en: 'A planet without an atmosphere and without an internal heat source absorbs 240 W/m² of sunlight on average and has a constant temperature. How much does it radiate per square metre on average?' },
      options: [
        { de: '240 W/m²', zh: '240 W/m²', en: '240 W/m²' },
        { de: '60 W/m²', zh: '60 W/m²', en: '60 W/m²' },
        { de: '960 W/m²', zh: '960 W/m²', en: '960 W/m²' }
      ],
      answer: 0,
      explain: { de: 'Konstante Temperatur heißt: Abgabe gleich Aufnahme. Der Faktor 1/4 steckt schon im Mittelwert.', zh: '温度不变说明放出等于吸收。1/4 这个因子已经包含在平均值里了。', en: 'Constant temperature means output equals input. The factor 1/4 is already included in the average.' }
    },
    {
      q: { de: 'Meereis schmilzt und gibt dunkles Wasser frei. Welche Kette beschreibt die Eis-Albedo-Rückkopplung?', zh: '海冰融化，露出深色的海水。下面哪个链条描述的是冰-反照率反馈？', en: 'Sea ice melts and exposes dark water. Which chain describes the ice–albedo feedback?' },
      options: [
        { de: 'Albedo sinkt → mehr Licht wird aufgenommen → es wird wärmer → noch mehr Eis schmilzt', zh: '反照率下降 → 吸收更多阳光 → 变暖 → 更多冰融化', en: 'albedo falls → more light is absorbed → it gets warmer → even more ice melts' },
        { de: 'Albedo steigt → mehr Licht wird aufgenommen → es wird wärmer', zh: '反照率上升 → 吸收更多阳光 → 变暖', en: 'albedo rises → more light is absorbed → it gets warmer' },
        { de: 'Albedo sinkt → mehr Licht wird zurückgeworfen → Eis wächst wieder', zh: '反照率下降 → 反射更多阳光 → 冰重新增多', en: 'albedo falls → more light is reflected → the ice grows again' }
      ],
      answer: 0,
      explain: { de: 'Dunkles Wasser hat eine kleinere Albedo als Eis. Die Erwärmung verstärkt so ihre eigene Ursache.', zh: '深色海水的反照率比冰小。变暖就这样加强了它自己的起因。', en: 'Dark water has a smaller albedo than ice. In this way warming strengthens its own cause.' }
    }
  ],
  ledger: [
    { v: 238, calc: () => 1361 * 0.7 / 4, approx: true, note: 'absorbed a=0.3' },
    { v: 255, calc: () => 1361 * 0.75 / 4, approx: true, note: 'absorbed a=0.25' },
    { v: -18.6, calc: () => Math.pow(1361 * 0.7 / 4 / 5.670374e-8, 0.25) - 273.15, approx: true, note: 'Te °C' },
    { v: 14.9, calc: () => Math.pow(1361 * 0.7 / 4 / 5.670374e-8 * 2 / 1.22, 0.25) - 273.15, approx: true, note: 'Ts a=0.3 eps=0.78' },
    { v: 19.9, calc: () => Math.pow(1361 * 0.75 / 4 / 5.670374e-8 * 2 / 1.22, 0.25) - 273.15, approx: true, note: 'Ts a=0.25' },
    { v: 255, calc: () => Math.pow(1361 * 0.7 / 4 / 5.670374e-8, 0.25), approx: true, note: 'Te K' },
    { v: 254.6, calc: () => Math.pow(1361 * 0.7 / 4 / 5.670374e-8, 0.25), approx: true, note: 'Te K, one decimal' },
    { v: 288.1, calc: () => Math.pow(1361 * 0.7 / 4 / 5.670374e-8 * 2 / 1.22, 0.25), approx: true, note: 'Ts K, one decimal' },
    { v: 1.132, calc: () => Math.pow(2 / 1.22, 0.25), approx: true, note: 'factor, 3 decimals' },
    { v: 288, calc: () => Math.pow(1361 * 0.7 / 4 / 5.670374e-8 * 2 / 1.22, 0.25), approx: true, note: 'Ts K' },
    { v: 1.22, calc: () => 2 - 0.78, note: '2 - eps' },
    { v: 0.70, calc: () => 1 - 0.3, note: '1 - a' },
    { v: 10, calc: () => 2.898e3 / 288, approx: true, note: 'Wien peak µm' },
    { v: 390, calc: () => 1361 * 0.7 / 4 * 2 / 1.22, approx: true, note: 'surface emission' },
    { v: 152, calc: () => 1361 * 0.7 / 4 * (2 / 1.22 - 1), approx: true, note: 'back radiation' },
    { v: 960, calc: () => 240 * 4, note: 'quiz wrong' },
    { v: 60, calc: () => 240 / 4, note: 'quiz wrong' }
  ]
});
