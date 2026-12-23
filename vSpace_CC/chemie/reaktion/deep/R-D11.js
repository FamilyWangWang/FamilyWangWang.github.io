/* R-D11 · Wissen: Temperatur und Geschwindigkeit: die Arrhenius-Gleichung / 温度与速率：阿伦尼乌斯方程 / Temperature and rate: the Arrhenius equation */
Lab.deep({
  id: 'R-D11',
  lead: {
    de: 'Eine Reaktion braucht Zusammenstöße mit genug Energie: mindestens die [[aktivierungsenergie|Aktivierungsenergie Ea]]. Wenn du die Temperatur erhöhst, wächst der Anteil solcher energiereichen Teilchen sehr stark, und die [[reaktionsgeschwindigkeit|Reaktionsgeschwindigkeit]] steigt. Die **Arrhenius-Gleichung** macht daraus eine Formel für die Geschwindigkeitskonstante k.',
    zh: '反应需要能量足够大的碰撞：至少要达到[[aktivierungsenergie]] Ea。温度升高时，这种高能粒子所占的比例急剧增大，[[reaktionsgeschwindigkeit]]随之提高。**阿伦尼乌斯方程**把这一点写成了速率常数 k 的公式。',
    en: 'A reaction needs collisions with enough energy: at least the [[aktivierungsenergie|activation energy Ea]]. When you raise the temperature, the share of such energetic particles grows very strongly, and the [[reaktionsgeschwindigkeit|rate of reaction]] goes up. The **Arrhenius equation** turns this into a formula for the rate constant k.'
  },
  seen: {
    de: `Im Kasten flogen Teilchen umher. Ihre Farbe zeigte ihre Energie: blau für wenig, rot für viel. Daneben war die Energieverteilung nach Maxwell und Boltzmann gezeichnet. Die meisten Teilchen haben wenig Energie, nur wenige sehr viel.

Zur Veranschaulichung war zuerst **Ea = 20 kJ/mol** eingestellt. Die orange Fläche rechts von Ea steht für den Anteil der Teilchen mit E ≥ Ea; sie ist so flach, dass man sie kaum sieht. Bei 300 K ist der Anteil 1,1 · 10⁻³.

Dann hast du auf die typischeren **50 kJ/mol** gewechselt. Ea liegt jetzt außerhalb des Diagramms, den Anteil liest du rechts an der logarithmischen Säule ab: 1,0 · 10⁻⁸ bei 300 K, also etwa eines von 100 Millionen Teilchen. Bei **310 K** waren es 1,9 · 10⁻⁸, fast doppelt so viele. Die gestrichelte Kurve zeigt zum Vergleich die Verteilung bei 300 K.

Zuletzt hast du bei 300 K den [[katalysator|Katalysator]] eingeschaltet. In diesem Modell sinkt Ea dabei um 30 %, von 50 auf 35 kJ/mol. Der Anteil sprang auf 3,5 · 10⁻⁶.

<table><tr><th>T</th><th>Ea</th><th>Anteil mit E ≥ Ea</th></tr><tr><td>300 K</td><td>50 kJ/mol</td><td>1,0 · 10⁻⁸</td></tr><tr><td>310 K</td><td>50 kJ/mol</td><td>1,9 · 10⁻⁸</td></tr><tr><td>300 K</td><td>35 kJ/mol</td><td>3,5 · 10⁻⁶</td></tr></table>`,
    zh: `盒子里的粒子飞来飞去。颜色表示它们的能量：蓝色能量低，红色能量高。旁边画出了麦克斯韦-玻尔兹曼能量分布曲线。大多数粒子能量较低，只有少数能量很高。

为了看得清楚，一开始取 **Ea = 20 kJ/mol**。Ea 右边的橙色面积代表能量 E ≥ Ea 的粒子比例；它非常扁，几乎看不出来。300 K 时这个比例为 1.1 · 10⁻³。

接着换成更典型的 **50 kJ/mol**。这时 Ea 已在图外，比例要从右边的对数柱上读取：300 K 时为 1.0 · 10⁻⁸，也就是大约 1 亿个粒子中有一个。**310 K** 时为 1.9 · 10⁻⁸，几乎多了一倍。图中的虚线是 300 K 时的分布，供你比较。

最后你在 300 K 下加入了[[katalysator]]。在这个模型里，Ea 降低 30%，从 50 kJ/mol 降到 35 kJ/mol。比例一下子跳到 3.5 · 10⁻⁶。

<table><tr><th>T</th><th>Ea</th><th>E ≥ Ea 的比例</th></tr><tr><td>300 K</td><td>50 kJ/mol</td><td>1.0 · 10⁻⁸</td></tr><tr><td>310 K</td><td>50 kJ/mol</td><td>1.9 · 10⁻⁸</td></tr><tr><td>300 K</td><td>35 kJ/mol</td><td>3.5 · 10⁻⁶</td></tr></table>`,
    en: `Particles flew around in the box. Their colour showed their energy: blue for little, red for a lot. Next to it was the Maxwell–Boltzmann energy distribution. Most particles have little energy, only a few have a lot.

To make it visible, **Ea = 20 kJ/mol** was set first. The orange area to the right of Ea stands for the share of particles with E ≥ Ea; it is so flat that you can hardly see it. At 300 K the share is 1.1 · 10⁻³.

Then you switched to the more typical **50 kJ/mol**. Ea now lies outside the graph, so you read the share on the logarithmic column on the right: 1.0 · 10⁻⁸ at 300 K, roughly one particle in 100 million. At **310 K** it was 1.9 · 10⁻⁸, almost twice as many. The dashed curve shows the distribution at 300 K for comparison.

Finally, at 300 K, you switched on the [[katalysator|catalyst]]. In this model it lowers Ea by 30 %, from 50 to 35 kJ/mol. The share jumped to 3.5 · 10⁻⁶.

<table><tr><th>T</th><th>Ea</th><th>share with E ≥ Ea</th></tr><tr><td>300 K</td><td>50 kJ/mol</td><td>1.0 · 10⁻⁸</td></tr><tr><td>310 K</td><td>50 kJ/mol</td><td>1.9 · 10⁻⁸</td></tr><tr><td>300 K</td><td>35 kJ/mol</td><td>3.5 · 10⁻⁶</td></tr></table>`
  },
  why: {
    de: `Nach der [[stosstheorie|Stoßtheorie]] reagieren Teilchen nur, wenn sie zusammenstoßen, mit genug Energie und in passender Ausrichtung. Ea ist eine Art Pass über einen Berg: Wer unten zu langsam anläuft, rollt zurück.

Eine höhere Temperatur bewirkt zweierlei. Erstens werden die Teilchen schneller und stoßen öfter zusammen. Von 300 auf 310 K nimmt die Zahl der Stöße (bei gleichem Volumen) aber nur um knapp 2 % zu. Zweitens, und das ist entscheidend, wird die Verteilungskurve flacher und breiter. Sie reicht weiter nach rechts, und weit rechts, hinter Ea, liegen plötzlich viel mehr Teilchen. Weil dort fast niemand ist, bedeutet schon eine kleine Verschiebung fast eine Verdoppelung.

Stell dir eine Hochsprunglatte vor, die nur ganz wenige überspringen. Werden alle Springer nur ein wenig stärker, ändert sich beim Durchschnitt kaum etwas, die Zahl derer, die es über die Latte schaffen, aber deutlich.

Ein Katalysator ändert die Kurve nicht, die Temperatur bleibt ja gleich. Er öffnet einen anderen Reaktionsweg mit **niedrigerem Pass**. Damit rückt die Grenze Ea nach links, in einen Bereich, in dem viel mehr Teilchen liegen. Die [[reaktionsenthalpie|Reaktionsenthalpie]] bleibt unverändert, weil Anfangs- und Endstoffe dieselben sind.

Als Faustregel dient die [[rgt_regel|RGT-Regel]]: 10 K mehr lassen die Reaktionsgeschwindigkeit ungefähr auf das 2- bis 4-Fache steigen. Sie ist nur eine Näherung. Wie stark sich die Temperatur auswirkt, hängt von Ea ab: Bei großer Aktivierungsenergie wirkt sie stärker, bei kleiner schwächer. Stelle im Versuch Ea auf 10 oder 100 kJ/mol und vergleiche 300 K mit 310 K.`,
    zh: `根据[[stosstheorie]]，粒子只有发生碰撞、能量足够、取向合适时才会反应。Ea 就像翻山的山口：冲上坡时速度不够，就会滚回来。

温度升高有两个作用。第一，粒子运动更快，碰撞更频繁。但从 300 K 到 310 K（体积不变时），碰撞次数只增加不到 2%。第二点才是关键：分布曲线变得更平、更宽，向右伸得更远，在很靠右、超过 Ea 的地方一下子多出许多粒子。由于那里本来几乎没有粒子，只要曲线稍稍移动，比例就几乎翻倍。

想象一根只有极少数人能跳过的跳高横杆。如果每个人都只强了一点点，平均水平几乎看不出变化，能跳过横杆的人数却明显增多。

催化剂不改变这条曲线，因为温度没变。它开辟了另一条反应途径，**山口更低**。于是界限 Ea 向左移到粒子多得多的区域。[[reaktionsenthalpie]]不变，因为反应物和生成物都没变。

经验规则是[[rgt_regel]]：温度升高 10 K，反应速率大约增加到 2 至 4 倍。它只是近似。温度影响有多大，取决于 Ea：活化能大时影响更强，小时更弱。在实验里把 Ea 调到 10 或 100 kJ/mol，比较 300 K 和 310 K。`,
    en: `According to [[stosstheorie|collision theory]], particles react only if they collide, with enough energy and in a suitable orientation. Ea is like a pass over a mountain: run up too slowly and you roll back.

A higher temperature does two things. First, the particles move faster and collide more often. But from 300 to 310 K (at constant volume) the number of collisions grows by less than 2 %. Second, and this is decisive, the distribution curve becomes flatter and wider. It reaches further to the right, and far out, beyond Ea, there are suddenly many more particles. Since hardly anyone is there, even a small shift almost doubles the number.

Picture a high-jump bar that only very few can clear. If every jumper gets just a little stronger, the average hardly changes, but the number who clear the bar changes noticeably.

A catalyst does not change the curve, since the temperature stays the same. It opens another reaction route with a **lower pass**. The limit Ea moves left, into a region with many more particles. The [[reaktionsenthalpie|enthalpy of reaction]] is unchanged, because reactants and products are the same.

The [[rgt_regel|van ’t Hoff rule]] is a rule of thumb: 10 K more raises the rate roughly by a factor of 2 to 4. It is only an approximation. How strongly temperature acts depends on Ea: more with a large activation energy, less with a small one. Set Ea to 10 or 100 kJ/mol in the experiment and compare 300 K with 310 K.`
  },
  formula: {
    intro: {
      de: 'Die Arrhenius-Gleichung fasst alles zusammen: Die Geschwindigkeitskonstante k ist ein Vorfaktor A mal eine Exponentialfunktion, die den Anteil erfolgreicher, energiereicher Stöße beschreibt.',
      zh: '阿伦尼乌斯方程把这一切概括起来：速率常数 k 等于指前因子 A 乘以一个指数函数，后者描述能量足够的有效碰撞所占的比例。',
      en: 'The Arrhenius equation sums it up: the rate constant k is a pre-exponential factor A times an exponential function that describes the share of energetic, successful collisions.'
    },
    eq: 'k = A · e^(−Ea / (R·T))',
    read: {
      de: 'k gleich A mal e hoch minus Ea durch R mal T.',
      zh: 'k 等于 A 乘以 e 的负 Ea 除以 R 乘 T 次方。',
      en: 'k equals A times e to the minus Ea over R times T.'
    },
    symbols: [
      ['k', { de: 'Geschwindigkeitskonstante (Einheit hängt von der Reaktionsordnung ab)', zh: '速率常数（单位取决于反应级数）', en: 'rate constant (unit depends on the reaction order)' }],
      ['A', { de: 'Häufigkeitsfaktor: Stoßzahl und Ausrichtung (Einheit wie k)', zh: '指前因子：碰撞次数和取向（单位与 k 相同）', en: 'pre-exponential factor: collision number and orientation (same unit as k)' }],
      ['Ea', { de: 'Aktivierungsenergie in J/mol', zh: '活化能，单位 J/mol', en: 'activation energy in J/mol' }],
      ['R', { de: 'allgemeine Gaskonstante, 8,314 J/(mol·K)', zh: '摩尔气体常数，8.314 J/(mol·K)', en: 'gas constant, 8.314 J/(mol·K)' }],
      ['T', { de: 'Temperatur in Kelvin (K)', zh: '热力学温度，单位开尔文（K）', en: 'temperature in kelvin (K)' }]
    ],
    example: {
      de: `Du vergleichst k bei 300 K und 310 K mit Ea = 50 000 J/mol (A wird als temperaturunabhängig angenommen und kürzt sich):

k(310) / k(300) = e^(Ea/R · (1/300 K − 1/310 K))

Ea/R = 50 000 / 8,314 K ≈ 6014 K, die Klammer ist ≈ 0,0001075 1/K. Der Exponent ist also ≈ 0,647, und k wird **1,9-mal** so groß. Das passt zum Anteil der Teilchen im Versuch.

Mit Katalysator bei 300 K: k(35) / k(50) = e^(15 000 J/mol / (R · 300 K)) ≈ e^6,0 ≈ **410**, falls A gleich bleibt. Im Versuch wächst der Anteil der Teilchen mit E ≥ Ea „nur“ etwa 350-mal. Der Anteil ist nämlich nicht exakt e^(−Ea/RT): Er enthält noch einen Faktor, der mit Wurzel aus Ea langsam wächst. Die Größenordnung stimmt.`,
      zh: `比较 300 K 和 310 K 时的 k，Ea = 50 000 J/mol（假设 A 与温度无关，可以约去）：

k(310) / k(300) = e^(Ea/R · (1/300 K − 1/310 K))

Ea/R = 50 000 / 8.314 K ≈ 6014 K，括号里约为 0.0001075 1/K。因此指数约为 0.647，k 变为原来的 **1.9 倍**。这与实验中粒子比例的变化一致。

300 K 下加催化剂：若 A 不变，k(35) / k(50) = e^(15 000 J/mol / (R · 300 K)) ≈ e^6.0 ≈ **410**。实验中 E ≥ Ea 的粒子比例“只”增加到约 350 倍。因为这个比例并不精确等于 e^(−Ea/RT)，它还带有一个随 Ea 的平方根缓慢增大的因子。数量级是一致的。`,
      en: `Compare k at 300 K and 310 K with Ea = 50,000 J/mol (A is taken as independent of temperature and cancels):

k(310) / k(300) = e^(Ea/R · (1/300 K − 1/310 K))

Ea/R = 50,000 / 8.314 K ≈ 6014 K, the bracket is ≈ 0.0001075 1/K. So the exponent is ≈ 0.647, and k becomes **1.9 times** as large. That matches the share of particles in the experiment.

With the catalyst at 300 K: k(35) / k(50) = e^(15,000 J/mol / (R · 300 K)) ≈ e^6.0 ≈ **410**, if A stays the same. In the experiment the share of particles with E ≥ Ea grows "only" about 350 times. The share is not exactly e^(−Ea/RT): it contains a further factor that grows slowly with the square root of Ea. The order of magnitude agrees.`
    },
    deeper: {
      de: `**Ea aus zwei Messungen.** Logarithmiere: ln k = ln A − Ea/(R·T). Trägst du ln k gegen 1/T auf, erhältst du eine Gerade mit der Steigung −Ea/R. Aus zwei Messpunkten folgt:

Ea = R · ln(k₂/k₁) / (1/T₁ − 1/T₂)

Verdoppelt sich k zwischen 300 K und 310 K, so ist Ea ≈ 54 kJ/mol. Die „Verdopplung pro 10 K“ gilt also nur für Reaktionen mit etwa dieser Aktivierungsenergie und nahe Zimmertemperatur.`,
      zh: `**由两次测量求 Ea。** 两边取对数：ln k = ln A − Ea/(R·T)。以 ln k 对 1/T 作图，得到一条斜率为 −Ea/R 的直线。由两个测量点可得：

Ea = R · ln(k₂/k₁) / (1/T₁ − 1/T₂)

如果 k 在 300 K 到 310 K 之间翻倍，则 Ea ≈ 54 kJ/mol。所以“每升高 10 K 速率加倍”只对活化能大约这么大、且在室温附近的反应成立。`,
      en: `**Ea from two measurements.** Take logarithms: ln k = ln A − Ea/(R·T). Plot ln k against 1/T and you get a straight line with slope −Ea/R. From two points:

Ea = R · ln(k₂/k₁) / (1/T₁ − 1/T₂)

If k doubles between 300 K and 310 K, then Ea ≈ 54 kJ/mol. So "doubling per 10 K" only holds for reactions with roughly this activation energy, near room temperature.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Bei höherer Temperatur geht es vor allem schneller, weil die Teilchen öfter zusammenstoßen.“', zh: '“温度高反应快，主要是因为粒子碰撞更频繁。”', en: '"At a higher temperature it goes faster mainly because the particles collide more often."' },
      fix: {
        de: 'Die Stoßzahl wächst von 300 auf 310 K nur um knapp 2 %. Der große Effekt kommt vom Anteil der Teilchen mit E ≥ Ea, der fast auf das Doppelte steigt.',
        zh: '从 300 K 到 310 K，碰撞次数只增加不到 2%。主要作用来自能量 E ≥ Ea 的粒子比例，它几乎翻倍。',
        en: 'From 300 to 310 K the number of collisions grows by less than 2 %. The big effect comes from the share of particles with E ≥ Ea, which almost doubles.'
      }
    },
    {
      claim: { de: '„10 K mehr verdoppeln jede Reaktion.“', zh: '“温度升高 10 K，任何反应的速率都加倍。”', en: '"10 K more doubles every reaction."' },
      fix: {
        de: 'Die RGT-Regel ist eine grobe Faustregel. Nach Arrhenius hängt der Faktor von Ea und von der Ausgangstemperatur ab: Bei Ea = 100 kJ/mol ist er ab 300 K etwa 3,6, bei 10 kJ/mol nur etwa 1,1.',
        zh: '范特霍夫规则只是粗略的经验。按阿伦尼乌斯方程，倍数取决于 Ea 和起始温度：从 300 K 起，Ea = 100 kJ/mol 时约为 3.6 倍，10 kJ/mol 时只有约 1.1 倍。',
        en: 'The van ’t Hoff rule is a rough rule of thumb. By Arrhenius the factor depends on Ea and on the starting temperature: from 300 K it is about 3.6 for Ea = 100 kJ/mol and only about 1.1 for 10 kJ/mol.'
      }
    },
    {
      claim: { de: '„Ein Katalysator gibt den Teilchen zusätzliche Energie.“', zh: '“催化剂给粒子提供了额外能量。”', en: '"A catalyst gives the particles extra energy."' },
      fix: {
        de: 'Die Energieverteilung bleibt gleich. Der Katalysator eröffnet einen Weg mit niedrigerer Aktivierungsenergie und wird dabei nicht verbraucht.',
        zh: '能量分布并没有改变。催化剂开辟了一条活化能更低的途径，它自身不被消耗。',
        en: 'The energy distribution stays the same. The catalyst opens a route with a lower activation energy and is not used up.'
      }
    },
    {
      claim: { de: '„T darf man in Grad Celsius einsetzen.“', zh: '“公式里的 T 用摄氏度也可以。”', en: '"You may put T in degrees Celsius."' },
      fix: {
        de: 'In der Arrhenius-Gleichung steht immer die Temperatur in Kelvin. Mit Celsius-Werten käme Unsinn heraus, bei 0 °C müsste man sogar durch null teilen.',
        zh: '阿伦尼乌斯方程中必须用开尔文温度。代入摄氏温度会得出错误结果，0 °C 时甚至要除以零。',
        en: 'The Arrhenius equation always needs kelvin. Celsius values give nonsense; at 0 °C you would even divide by zero.'
      }
    }
  ],
  life: {
    de: `**Kühlschrank:** Kälte bremst die Stoffumsetzungen in Lebensmitteln und das Wachstum von Bakterien. Darum verderben Milch und Fleisch dort langsamer.

**Schnellkochtopf:** Unter erhöhtem Druck siedet Wasser über 100 °C, und das Essen gart deutlich schneller.

**Knicklicht:** In warmem Wasser leuchtet es heller, aber kürzer, im Gefrierfach schwächer und länger.

**Katalysator im Auto:** Er arbeitet erst richtig, wenn die Abgase ihn aufgeheizt haben, denn auch ein Katalysator braucht Teilchen mit genug Energie.

Als Nächstes geht es um **Reaktionsmechanismus und geschwindigkeitsbestimmender Schritt**: Viele Reaktionen laufen in mehreren Schritten ab, und der langsamste bestimmt das Tempo.`,
    zh: `**冰箱：** 低温能减慢食物里的化学变化和细菌的生长，所以牛奶和肉在冰箱里坏得更慢。

**高压锅：** 压强增大后，水在 100 °C 以上才沸腾，食物熟得明显更快。

**荧光棒：** 放在热水里更亮但熄得快，放在冷冻室里较暗但亮得久。

**汽车尾气催化器：** 只有被尾气加热后才能充分工作，因为即使有催化剂，也需要能量足够的粒子。

接下来要学的是**反应机理与决速步**：很多反应分几步进行，最慢的一步决定整体的快慢。`,
    en: `**Fridge:** cold slows the chemical changes in food and the growth of bacteria. That is why milk and meat spoil more slowly there.

**Pressure cooker:** at higher pressure water boils above 100 °C, and food cooks noticeably faster.

**Glow stick:** in warm water it shines brighter but for a shorter time, in the freezer more dimly and longer.

**Catalytic converter:** it works properly only once the exhaust gas has heated it up, because even with a catalyst you need particles with enough energy.

Next comes **Reaction mechanism and the rate-determining step**: many reactions run in several steps, and the slowest sets the pace.`
  },
  quiz: [
    {
      q: { de: 'Zwei Reaktionen haben denselben, temperaturunabhängigen Faktor A, aber Ea = 40 kJ/mol bzw. 80 kJ/mol. Welche Aussage gilt, wenn man beide von 300 K auf 310 K erwärmt?', zh: '两个反应的指前因子 A 相同且与温度无关，Ea 分别为 40 kJ/mol 和 80 kJ/mol。两者都从 300 K 加热到 310 K，哪种说法正确？', en: 'Two reactions have the same temperature-independent factor A but Ea = 40 kJ/mol and 80 kJ/mol. Which statement holds when both are warmed from 300 K to 310 K?' },
      options: [
        { de: 'k der Reaktion mit 80 kJ/mol wächst um einen größeren Faktor.', zh: 'Ea = 80 kJ/mol 的反应，k 增大的倍数更大。', en: 'k of the 80 kJ/mol reaction grows by a larger factor.' },
        { de: 'Beide k wachsen um denselben Faktor.', zh: '两个 k 增大的倍数相同。', en: 'Both k grow by the same factor.' },
        { de: 'k der Reaktion mit 40 kJ/mol wächst um einen größeren Faktor.', zh: 'Ea = 40 kJ/mol 的反应，k 增大的倍数更大。', en: 'k of the 40 kJ/mol reaction grows by a larger factor.' }
      ],
      answer: 0,
      explain: { de: 'Der Faktor ist e^(Ea/R · (1/300 K − 1/310 K)). Je größer Ea, desto größer der Exponent.', zh: '倍数为 e^(Ea/R · (1/300 K − 1/310 K))。Ea 越大，指数越大。', en: 'The factor is e^(Ea/R · (1/300 K − 1/310 K)). The larger Ea, the larger the exponent.' }
    },
    {
      q: { de: 'Trägt man ln k gegen 1/T auf, ergibt sich eine Gerade. Was ist ihre Steigung?', zh: '以 ln k 对 1/T 作图得到一条直线。它的斜率是多少？', en: 'Plotting ln k against 1/T gives a straight line. What is its slope?' },
      options: [
        { de: '−Ea / R', zh: '−Ea / R', en: '−Ea / R' },
        { de: '+Ea / R', zh: '+Ea / R', en: '+Ea / R' },
        { de: 'ln A', zh: 'ln A', en: 'ln A' },
        { de: '−Ea', zh: '−Ea', en: '−Ea' }
      ],
      answer: 0,
      explain: { de: 'ln k = ln A − (Ea/R) · (1/T). Die Steigung ist −Ea/R, ln A ist der Achsenabschnitt.', zh: 'ln k = ln A − (Ea/R) · (1/T)。斜率为 −Ea/R，ln A 是截距。', en: 'ln k = ln A − (Ea/R) · (1/T). The slope is −Ea/R; ln A is the intercept.' }
    },
    {
      q: { de: 'Ein Katalysator senkt Ea. Was passiert mit dem Gleichgewicht einer umkehrbaren Reaktion bei gleicher Temperatur?', zh: '催化剂降低了 Ea。在温度不变时，可逆反应的平衡会怎样？', en: 'A catalyst lowers Ea. What happens to the equilibrium of a reversible reaction at the same temperature?' },
      options: [
        { de: 'Es stellt sich schneller ein, seine Lage bleibt gleich.', zh: '平衡达到得更快，位置不变。', en: 'It is reached faster; its position stays the same.' },
        { de: 'Es verschiebt sich zu den Produkten.', zh: '平衡向生成物方向移动。', en: 'It shifts towards the products.' },
        { de: 'Es stellt sich gar nicht mehr ein.', zh: '不再能达到平衡。', en: 'It is no longer reached.' }
      ],
      answer: 0,
      explain: { de: 'Der Katalysator senkt die Barriere für Hin- und Rückreaktion um denselben Betrag. Beide werden um denselben Faktor schneller, die Lage des Gleichgewichts bleibt.', zh: '催化剂把正、逆反应的能垒降低同样的数值。两者加快相同的倍数，平衡位置不变。', en: 'The catalyst lowers the barrier of the forward and reverse reaction by the same amount. Both speed up by the same factor, so the equilibrium position stays.' }
    }
  ],
  ledger: [
    { v: 1.1e-3, calc: () => ((x) => { const t = 1 / (1 + 0.5 * Math.sqrt(x)), z = Math.sqrt(x); return t * Math.exp(-x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))) + 2 * z / Math.sqrt(Math.PI) * Math.exp(-x); })(20 / (8.314e-3 * 300)), note: 'share E>=20 kJ/mol at 300 K' },
    { v: 1.0e-8, calc: () => ((x) => { const z = Math.sqrt(x), t = 1 / (1 + 0.5 * z); return t * Math.exp(-x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))) + 2 * z / Math.sqrt(Math.PI) * Math.exp(-x); })(50 / (8.314e-3 * 300)), note: 'share 50 kJ/mol, 300 K' },
    { v: 1.9e-8, calc: () => ((x) => { const z = Math.sqrt(x), t = 1 / (1 + 0.5 * z); return t * Math.exp(-x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))) + 2 * z / Math.sqrt(Math.PI) * Math.exp(-x); })(50 / (8.314e-3 * 310)), note: 'share 50 kJ/mol, 310 K' },
    { v: 3.5e-6, calc: () => ((x) => { const z = Math.sqrt(x), t = 1 / (1 + 0.5 * z); return t * Math.exp(-x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))) + 2 * z / Math.sqrt(Math.PI) * Math.exp(-x); })(35 / (8.314e-3 * 300)), note: 'share 35 kJ/mol, 300 K' },
    { v: 100, calc: () => 1 / 1.0e-8 / 1e6, note: '1 in 100 million' },
    { v: 30, calc: () => (1 - 35 / 50) * 100, note: 'catalyst lowers Ea by 30 %' },
    { v: 35, calc: () => Math.round(50 * 0.7), note: 'Ea with catalyst' },
    { v: 2, calc: () => Math.ceil((Math.sqrt(310 / 300) - 1) * 100), note: 'collisions +<2 %' },
    { v: 6014, calc: () => 50000 / 8.314, note: 'Ea/R' },
    { v: 0.0001075, calc: () => 1 / 300 - 1 / 310, note: 'bracket' },
    { v: 0.647, calc: () => 50000 / 8.314 * (1 / 300 - 1 / 310), note: 'exponent' },
    { v: 1.9, calc: () => Math.exp(50000 / 8.314 * (1 / 300 - 1 / 310)), note: 'k ratio' },
    { v: 6.0, calc: () => 15000 / (8.314 * 300), note: 'catalyst exponent' },
    { v: 410, calc: () => Math.round(Math.exp(15000 / (8.314 * 300)) / 10) * 10, note: 'k ratio with catalyst' },
    { v: 350, calc: () => { const p = (E) => { const x = E / (8.314e-3 * 300), z = Math.sqrt(x), t = 1 / (1 + 0.5 * z); return t * Math.exp(-x - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277))))))))) + 2 * z / Math.sqrt(Math.PI) * Math.exp(-x); }; return Math.round(p(35) / p(50) / 10) * 10; }, note: 'share ratio with catalyst' },
    { v: 54, calc: () => 8.314 * Math.log(2) / (1 / 300 - 1 / 310) / 1000, note: 'Ea for doubling' },
    { v: 3.6, calc: () => Math.exp(100000 / 8.314 * (1 / 300 - 1 / 310)), note: 'factor at Ea=100' },
    { v: 1.1, calc: () => Math.exp(10000 / 8.314 * (1 / 300 - 1 / 310)), note: 'factor at Ea=10' }
  ]
});
