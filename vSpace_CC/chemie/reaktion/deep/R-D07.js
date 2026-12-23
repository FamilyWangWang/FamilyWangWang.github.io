/* R-D07 · Wissen: Entropie / 熵 / Entropy */
Lab.deep({
  id: 'R-D07',
  lead: {
    de: 'Ein **abgeschlossenes System** (kein Austausch von Energie oder Stoff mit der Umgebung) geht von selbst in den Zustand über, der sich auf die **meisten Arten** verwirklichen lässt. Wie viele Arten es sind, misst die [[entropie_chem]] S. Darum verteilt sich ein Gas im ganzen Raum und sammelt sich nicht von selbst wieder in einer Ecke.',
    zh: '一个**孤立体系**（与环境既不交换能量也不交换物质）会自发地变到能以**最多方式**实现的状态。衡量这些方式有多少的量是[[entropie_chem]] S。所以气体会扩散到整个空间，而不会自己重新聚到一个角落里。',
    en: 'An **isolated system** (no exchange of energy or matter with its surroundings) moves by itself into the state that can be realised in the **most ways**. The [[entropie_chem]] S measures how many ways there are. That is why a gas spreads through the whole room and does not gather in one corner again by itself.'
  },
  seen: {
    de: `Am Anfang waren vier Teilchen durch die **Trennwand** in der linken Hälfte eingesperrt. Du hast vorhergesagt, ob sie nach dem Entfernen der Wand je wieder gleichzeitig links sind. Dann hast du die Wand entfernt: Die Teilchen flogen durch den ganzen Kasten, im Diagramm darunter zeigte ein gelbes Dreieck, wie viele gerade links sind. Ab und zu waren es wieder alle vier, und der Zähler „beobachtet“ stieg.

In der Anzeige stand, auf wie viele Arten die gerade sichtbare Verteilung möglich ist (W), und für „alle links“ p = 1/16. Für vier Teilchen gilt:

<table><tr><th>links</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>W</td><td>1</td><td>4</td><td>6</td><td>4</td><td>1</td></tr><tr><td>Anteil</td><td>6,25 %</td><td>25 %</td><td>37,5 %</td><td>25 %</td><td>6,25 %</td></tr></table>

Im Diagramm zeigen die orangen Rahmen diese berechneten Anteile, die blauen Balken die gemessenen Zeitanteile, seit die Wand weg ist. Je länger du zusiehst, desto besser passen sie im Allgemeinen zusammen.

Mit **40 Teilchen** hast du mindestens acht Sekunden beobachtet. Die Anzahl links schwankte um 20. Die Anzeige nannte für „alle links“ p = 1/1,1 · 10¹², und für genau 20 links ist W = 1,4 · 10¹¹. Alle 40 links hast du praktisch sicher nicht noch einmal gesehen.`,
    zh: `一开始，四个粒子被**隔板**关在左半边。你先预测撤掉隔板后它们是否还会同时回到左边。然后你撤掉隔板：粒子在整个箱子里飞，下方图中的黄色三角形指出此刻左边有几个。偶尔四个又全在左边，“观察到”的次数就增加。

读数栏写着当前这种分布有多少种实现方式（W），以及“全在左边”的概率 p = 1/16。四个粒子时：

<table><tr><th>左边</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>W</td><td>1</td><td>4</td><td>6</td><td>4</td><td>1</td></tr><tr><td>比例</td><td>6.25 %</td><td>25 %</td><td>37.5 %</td><td>25 %</td><td>6.25 %</td></tr></table>

图中橙色框是这些计算出的比例，蓝色柱是撤掉隔板以来实际测到的时间比例。看得越久，两者一般吻合得越好。

换成 **40 个粒子**后，你观察了至少八秒。左边的个数在 20 上下波动。“全在左边”显示为 p = 1/1.1 · 10¹²，恰好 20 个在左边时 W = 1.4 · 10¹¹。40 个全部回到左边，你几乎肯定没有再看到。`,
    en: `At the start four particles were shut in the left half by the **partition**. You predicted whether they would ever all be on the left together again. Then you removed it: the particles flew through the whole box, and in the diagram below a yellow triangle showed how many were on the left. Now and then all four were there again, and the “seen” counter went up.

The readout told you in how many ways the current split can be realised (W), and p = 1/16 for “all on the left”. For four particles:

<table><tr><th>left</th><th>0</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><td>W</td><td>1</td><td>4</td><td>6</td><td>4</td><td>1</td></tr><tr><td>share</td><td>6.25 %</td><td>25 %</td><td>37.5 %</td><td>25 %</td><td>6.25 %</td></tr></table>

In the diagram the orange outlines are these calculated shares, the blue bars the measured share of time since the wall was removed. The longer you watch, the better they generally agree.

With **40 particles** you watched for at least eight seconds. The number on the left fluctuated around 20. The box showed p = 1/1.1 · 10¹² for “all on the left”, and for exactly 20 on the left W = 1.4 · 10¹¹. You almost certainly never saw all 40 on the left again.`
  },
  why: {
    de: `Kein Teilchen „will“ nach rechts. Jedes fliegt einfach umher und ist im Modell mit gleicher Wahrscheinlichkeit links oder rechts, unabhängig von den anderen. Eine vollständige Angabe, welches Teilchen wo ist, heißt **Mikrozustand**. Alle Mikrozustände sind gleich wahrscheinlich. Die Angabe, wie viele links sind, heißt **Makrozustand**. Er ist umso häufiger, je mehr Mikrozustände zu ihm gehören.

Ein Vergleich: Wirfst du vier Münzen, ist „viermal Kopf“ genauso wahrscheinlich wie jede bestimmte Folge, etwa Kopf, Zahl, Kopf, Zahl. Aber „zweimal Kopf, egal welche Münzen“ fasst sechs solche Folgen zusammen und kommt deshalb sechsmal so oft vor.

Bei wenigen Teilchen sind Schwankungen groß, die Rückkehr passiert oft. Bei vielen Teilchen drängen sich fast alle Mikrozustände um die gleichmäßige Verteilung. Selbst wenn bei 40 Teilchen jede Sekunde eine neue Anordnung ausgewürfelt würde, müsste man im Mittel etwa 35 000 Jahre auf „alle links“ warten. In einem Mol Gas mit 6 · 10²³ Teilchen ist das praktisch ausgeschlossen.

Deshalb laufen viele Vorgänge nur in eine Richtung: Die Energieerhaltung verbietet den Rückweg nicht, er ist aber unvorstellbar unwahrscheinlich. Das ist der Kern des [[zweiter_hauptsatz|zweiten Hauptsatzes]]: Bei jedem freiwilligen Vorgang nimmt die Entropie von System **und Umgebung zusammen** zu.

Nicht nur der Ort zählt. Auch die Energie kann auf viele Arten auf die Teilchen verteilt sein. Darum erhöht Wärme die Entropie. Gasteilchen können sich frei bewegen und haben viel mehr Möglichkeiten als Teilchen in einer Flüssigkeit oder in einem Kristall.`,
    zh: `没有哪个粒子“想”去右边。每个粒子只是到处飞，在模型中它在左边或右边的机会相等，且互不影响。完整地说明哪个粒子在哪边，叫做一个**微观状态**。所有微观状态的可能性都相同。只说明左边有几个，叫做一个**宏观状态**。它包含的微观状态越多，就出现得越频繁。

打个比方：抛四枚硬币，“四次正面”和任何一个指定的顺序（比如正、反、正、反）一样可能。但“两次正面，不管是哪两枚”包含了六种这样的顺序，所以出现次数是它的六倍。

粒子少时涨落很大，经常能回到原状。粒子多时，几乎所有微观状态都挤在均匀分布附近。对 40 个粒子，即使每秒重新随机排一次，平均也要等大约 35 000 年才能出现“全在左边”。在含 6 · 10²³ 个粒子的一摩尔气体中，这实际上是不可能的。

所以许多过程只朝一个方向进行：反向过程并不是被能量守恒禁止，而是可能性小得难以想象。这就是[[zweiter_hauptsatz]]的核心：在每个自发过程中，体系**和环境的熵之和**增加。

要数的不只是位置。能量也能以许多种方式分配给粒子，所以加热会使熵增大。气体粒子可以自由运动，比液体或晶体里的粒子有多得多的可能性。`,
    en: `No particle “wants” to go to the right. Each one just flies about and in the model is equally likely to be left or right, independently of the others. A full statement of which particle is where is a **microstate**. All microstates are equally likely. Only saying how many are on the left is a **macrostate**. The more microstates belong to it, the more often it occurs.

A comparison: toss four coins. “Four heads” is exactly as likely as any particular sequence, say heads, tails, heads, tails. But “two heads, whichever coins” collects six such sequences and so turns up six times as often.

With few particles the fluctuations are large and a return happens often. With many particles almost all microstates crowd around the even split. Even if 40 particles got a new random arrangement every second, you would wait about 35,000 years on average for “all on the left”. In a mole of gas with 6 · 10²³ particles it is practically impossible.

That is why many processes run one way only: the reverse is not forbidden by energy conservation, it is unimaginably unlikely. This is the core of the [[zweiter_hauptsatz|second law]]: in every spontaneous process the entropy of system **and surroundings together** increases.

Position is not the only thing counted. Energy, too, can be shared among the particles in many ways. That is why heat raises the entropy. Gas particles move freely and have far more possibilities than particles in a liquid or a crystal.`
  },
  formula: {
    intro: {
      de: 'Die Zahl der Mikrozustände W wird riesig. Deshalb nimmt man ihren Logarithmus: Aus dem Produkt der Möglichkeiten zweier Teilsysteme wird so eine Summe der Entropien.',
      zh: '微观状态数 W 会变得极大，所以取它的对数：两个子体系的可能性数相乘，熵就变成相加。',
      en: 'The number of microstates W becomes huge. So we take its logarithm: the product of the possibilities of two subsystems then turns into a sum of entropies.'
    },
    eq: {
      de: 'S = k · ln W    ΔS = ΣS(Produkte) − ΣS(Edukte)',
      zh: 'S = k · ln W    ΔS = ΣS(生成物) − ΣS(反应物)',
      en: 'S = k · ln W    ΔS = ΣS(products) − ΣS(reactants)'
    },
    read: {
      de: 'S ist k mal natürlicher Logarithmus von W. Die Reaktionsentropie ist die Summe der Entropien der Produkte minus die der Edukte, jeweils mit den Koeffizienten der Gleichung.',
      zh: 'S 等于 k 乘以 W 的自然对数。反应熵等于生成物熵之和减去反应物熵之和，各项都要乘以方程式中的系数。',
      en: 'S is k times the natural logarithm of W. The reaction entropy is the sum of the entropies of the products minus that of the reactants, each times its coefficient in the equation.'
    },
    symbols: [
      ['S', { de: 'Entropie in J/K, je Mol in J/(mol·K)', zh: '熵，单位 J/K；每摩尔为 J/(mol·K)', en: 'entropy in J/K, per mole in J/(mol·K)' }],
      ['W', { de: 'Zahl der Mikrozustände des Makrozustands (ohne Einheit)', zh: '该宏观状态包含的微观状态数（无单位）', en: 'number of microstates of the macrostate (no unit)' }],
      ['k', { de: 'Boltzmann-Konstante, 1,38 · 10⁻²³ J/K', zh: '玻尔兹曼常量，1.38 · 10⁻²³ J/K', en: 'Boltzmann constant, 1.38 · 10⁻²³ J/K' }]
    ],
    example: {
      de: `Im Kastenmodell zählen wir nur links und rechts. Vier Teilchen, alle links: W = 1, ln 1 = 0, also S = 0. „2 links, 2 rechts“: W = 6, S = 1,38 · 10⁻²³ J/K · ln 6 ≈ **2,47 · 10⁻²³ J/K**.

Reaktion CaCO₃(s) → CaO(s) + CO₂(g) mit den gerundeten Standardentropien 93, 40 und 214 J/(mol·K):
ΔS = 40 + 214 − 93 = **+161 J/(mol·K)**. Ein Gas entsteht, die Entropie wächst.`,
      zh: `在这个箱子模型里我们只区分左右。四个粒子全在左边：W = 1，ln 1 = 0，所以 S = 0。“左 2 右 2”：W = 6，S = 1.38 · 10⁻²³ J/K · ln 6 ≈ **2.47 · 10⁻²³ J/K**。

反应 CaCO₃(s) → CaO(s) + CO₂(g)，取整后的标准熵为 93、40 和 214 J/(mol·K)：
ΔS = 40 + 214 − 93 = **+161 J/(mol·K)**。生成了气体，熵增加。`,
      en: `In the box model we count only left and right. Four particles all on the left: W = 1, ln 1 = 0, so S = 0. “2 left, 2 right”: W = 6, S = 1.38 · 10⁻²³ J/K · ln 6 ≈ **2.47 · 10⁻²³ J/K**.

Reaction CaCO₃(s) → CaO(s) + CO₂(g) with the rounded standard entropies 93, 40 and 214 J/(mol·K):
ΔS = 40 + 214 − 93 = **+161 J/(mol·K)**. A gas forms, the entropy grows.`
    },
    deeper: {
      de: 'Nimmt man die Wand weg, verdoppelt sich für jedes Teilchen die Zahl der Möglichkeiten, insgesamt wächst W um den Faktor 2^N. Also ΔS = N · k · ln 2. Für ein Mol eines idealen Gases, dessen Volumen sich bei gleicher Temperatur verdoppelt, ist das R · ln 2 ≈ 5,76 J/(mol·K). Für die Umgebung gilt bei konstantem Druck und konstanter Temperatur ΔS(Umgebung) = −ΔH / T: Abgegebene Wärme erhöht die Entropie der Umgebung.',
      zh: '撤掉隔板后，每个粒子的可能性加倍，W 总共增大到 2^N 倍，所以 ΔS = N · k · ln 2。一摩尔理想气体在温度不变时体积加倍，就是 R · ln 2 ≈ 5.76 J/(mol·K)。在恒温恒压下，环境的熵变为 ΔS(环境) = −ΔH / T：放出的热使环境的熵增加。',
      en: 'Removing the wall doubles the possibilities for each particle, so W grows by a factor of 2^N in total. Hence ΔS = N · k · ln 2. For a mole of ideal gas whose volume doubles at constant temperature this is R · ln 2 ≈ 5.76 J/(mol·K). For the surroundings at constant pressure and temperature, ΔS(surroundings) = −ΔH / T: heat given off raises their entropy.'
    }
  },
  mistakes: [
    {
      claim: { de: '„2 links, 2 rechts ist wahrscheinlicher, weil jede einzelne Anordnung davon wahrscheinlicher ist.“', zh: '“左 2 右 2 更常见，是因为其中每一种排列都更容易出现。”', en: '“2 left, 2 right is more likely because each of its arrangements is more likely.”' },
      fix: {
        de: 'Jeder Mikrozustand hat dieselbe Wahrscheinlichkeit 1/16. „2 und 2“ gewinnt nur, weil sechs Mikrozustände dazugehören, „alle links“ aber nur einer.',
        zh: '每个微观状态的概率都是 1/16。“2 和 2”胜出只是因为它包含六个微观状态，而“全在左边”只有一个。',
        en: 'Every microstate has the same probability 1/16. “2 and 2” wins only because six microstates belong to it, while “all left” has just one.'
      }
    },
    {
      claim: { de: '„Die Entropie eines Systems kann nie abnehmen.“', zh: '“体系的熵永远不会减小。”', en: '“The entropy of a system can never decrease.”' },
      fix: {
        de: 'Sie kann: Bei N₂ + 3 H₂ → 2 NH₃ ist ΔS = −199 J/(mol·K), und Wasser gefriert bei −10 °C von selbst. Zunehmen muss bei einem freiwilligen Vorgang nur die Summe aus System und Umgebung.',
        zh: '可以减小：N₂ + 3 H₂ → 2 NH₃ 的 ΔS = −199 J/(mol·K)，水在 −10 °C 时也会自发结冰。自发过程中必须增加的只是体系与环境的熵之和。',
        en: 'It can: for N₂ + 3 H₂ → 2 NH₃, ΔS = −199 J/(mol·K), and water freezes by itself at −10 °C. In a spontaneous process only the sum of system and surroundings has to increase.'
      }
    },
    {
      claim: { de: '„Alle Teilchen wieder links – das verbietet ein Naturgesetz für jede Teilchenzahl.“', zh: '“所有粒子回到左边——不管粒子数多少，自然定律都禁止。”', en: '“All particles back on the left – a law of nature forbids it for any number.”' },
      fix: {
        de: 'Bei vier Teilchen hast du es selbst gesehen. Es ist eine Frage der Wahrscheinlichkeit: Erst bei sehr vielen Teilchen wird eine Rückkehr praktisch unmöglich.',
        zh: '四个粒子时你亲眼看到过。这是概率问题：只有粒子非常多时，回到原状才实际上不可能。',
        en: 'With four particles you saw it yourself. It is a matter of probability: only with very many particles does a return become practically impossible.'
      }
    }
  ],
  life: {
    de: `**Duft und Tee:** Parfüm verteilt sich im Zimmer und sammelt sich nicht von selbst wieder in der Flasche. Heißer Tee gibt Wärme an die kühlere Luft ab, nie nimmt er von selbst Wärme von ihr auf, um heißer zu werden.

**Entmischen kostet Arbeit:** Sauerstoff und Stickstoff gewinnt man aus Luft, indem man sie verdichtet, abkühlt und destilliert. Dafür braucht die Anlage viel Energie.

**Kühlschrank:** Im Gefrierfach sinkt die Entropie des Wassers beim Gefrieren. Das Gerät gibt dafür Wärme an die Küche ab, deren Entropie stärker zunimmt – mit Strom als Antrieb.

Ob eine Reaktion freiwillig abläuft, hängt also von Wärme **und** Entropie ab. Wie man beides verrechnet, zeigt die nächste Lektion „Gibbs-Energie: Wann läuft eine Reaktion freiwillig ab?“.`,
    zh: `**香味和热茶：** 香水在房间里散开，不会自己重新回到瓶子里。热茶把热量传给较冷的空气，从不会自发地从空气吸热而变得更热。

**分离要做功：** 从空气中制取氧气和氮气，要把空气压缩、降温再蒸馏，装置需要消耗大量能量。

**冰箱：** 冷冻室里水结冰时熵减小。冰箱靠电力驱动，把热量放到厨房里，厨房的熵增加得更多。

所以一个反应能否自发进行，取决于热量**和**熵两方面。怎样把两者合起来算，见下一课“吉布斯自由能：反应何时自发进行？”。`,
    en: `**Scent and tea:** perfume spreads through the room and does not gather in the bottle again by itself. Hot tea gives heat to the cooler air; it never takes heat from that air by itself to get hotter.

**Unmixing costs work:** oxygen and nitrogen are obtained from air by compressing, cooling and distilling it. The plant needs a lot of energy for this.

**Fridge:** in the freezer the entropy of the water falls as it freezes. The appliance, driven by electricity, gives heat to the kitchen, whose entropy rises by more.

So whether a reaction runs by itself depends on heat **and** entropy. How to combine the two is shown in the next lesson, “Gibbs energy: when does a reaction run by itself?”.`
  },
  quiz: [
    {
      q: { de: 'Sechs Teilchen, jedes links oder rechts. Wie viele Mikrozustände hat „genau 3 links“?', zh: '六个粒子，每个在左或右。“恰好 3 个在左边”有多少个微观状态？', en: 'Six particles, each left or right. How many microstates does “exactly 3 on the left” have?' },
      options: [{ de: '20', zh: '20', en: '20' }, { de: '6', zh: '6', en: '6' }, { de: '64', zh: '64', en: '64' }, { de: '8', zh: '8', en: '8' }],
      answer: 0,
      explain: { de: 'Man wählt 3 von 6 Teilchen für links aus: (6 · 5 · 4) / (3 · 2 · 1) = 20. 64 = 2⁶ wäre die Zahl aller Mikrozustände zusammen.', zh: '从 6 个粒子中选 3 个放左边：(6 · 5 · 4) / (3 · 2 · 1) = 20。64 = 2⁶ 是全部微观状态的总数。', en: 'You choose 3 of 6 particles for the left: (6 · 5 · 4) / (3 · 2 · 1) = 20. 64 = 2⁶ would be the number of all microstates together.' }
    },
    {
      q: { de: 'Bei welcher Reaktion ist die Entropieänderung des Systems deutlich negativ?', zh: '哪个反应中体系的熵变明显为负？', en: 'For which reaction is the entropy change of the system clearly negative?' },
      options: [
        { de: '2 H₂(g) + O₂(g) → 2 H₂O(l)', zh: '2 H₂(g) + O₂(g) → 2 H₂O(l)', en: '2 H₂(g) + O₂(g) → 2 H₂O(l)' },
        { de: 'H₂O(l) → H₂O(g)', zh: 'H₂O(l) → H₂O(g)', en: 'H₂O(l) → H₂O(g)' },
        { de: '2 H₂O₂(l) → 2 H₂O(l) + O₂(g)', zh: '2 H₂O₂(l) → 2 H₂O(l) + O₂(g)', en: '2 H₂O₂(l) → 2 H₂O(l) + O₂(g)' },
        { de: 'NH₄Cl(s) → NH₃(g) + HCl(g)', zh: 'NH₄Cl(s) → NH₃(g) + HCl(g)', en: 'NH₄Cl(s) → NH₃(g) + HCl(g)' }
      ],
      answer: 0,
      explain: { de: 'Aus drei Mol Gas wird eine Flüssigkeit. In den anderen Reaktionen entsteht Gas, die Entropie nimmt zu.', zh: '三摩尔气体变成液体。其他反应都生成气体，熵增加。', en: 'Three moles of gas become a liquid. In the other reactions gas is formed, so the entropy increases.' }
    },
    {
      q: { de: 'Wasser gefriert bei −10 °C von selbst, obwohl seine Entropie dabei abnimmt. Warum ist das möglich?', zh: '水在 −10 °C 时自发结冰，尽管它的熵减小了。为什么可能？', en: 'Water freezes by itself at −10 °C although its entropy decreases. Why is that possible?' },
      options: [
        { de: 'Die abgegebene Wärme erhöht die Entropie der Umgebung stärker.', zh: '放出的热使环境的熵增加得更多。', en: 'The heat given off raises the entropy of the surroundings by more.' },
        { de: 'Der zweite Hauptsatz gilt unter 0 °C nicht.', zh: '热力学第二定律在 0 °C 以下不成立。', en: 'The second law does not hold below 0 °C.' },
        { de: 'Eis hat in Wahrheit mehr Mikrozustände als flüssiges Wasser.', zh: '冰的微观状态实际上比液态水多。', en: 'Ice actually has more microstates than liquid water.' }
      ],
      answer: 0,
      explain: { de: 'Beim Gefrieren wird Wärme frei. Bei tiefer Temperatur ist der Gewinn −ΔH / T in der Umgebung größer als der Verlust im Wasser; die Summe wächst.', zh: '结冰时放热。在低温下，环境增加的 −ΔH / T 大于水减少的熵，总和增大。', en: 'Freezing releases heat. At low temperature the gain −ΔH / T in the surroundings is larger than the loss in the water; the sum grows.' }
    }
  ],
  ledger: [
    { v: 16, calc: () => 2 ** 4, note: '2^4 microstates' },
    { v: 6, calc: () => 4 * 3 / 2, note: 'W for 2 of 4' },
    { v: 6.25, calc: () => 100 / 16, note: 'share 0 or 4 left' },
    { v: 25, calc: () => 100 * 4 / 16, note: 'share 1 or 3 left' },
    { v: 37.5, calc: () => 100 * 6 / 16, note: 'share 2 left' },
    { v: 1.1, calc: () => 2 ** 40 / 1e12, note: '2^40 as shown' },
    { v: 1.4, calc: () => { let r = 1; for (let i = 1; i <= 20; i++) r = r * (20 + i) / i; return r / 1e11; }, note: 'C(40,20)' },
    { v: 35000, calc: () => 2 ** 40 / (3600 * 24 * 365.25), approx: true, note: 'years at one arrangement per second' },
    { v: 2.47, calc: () => 1.380649e-23 * Math.log(6) / 1e-23, note: 'k ln 6' },
    { v: 161, calc: () => 40 + 214 - 93, note: 'reaction entropy CaCO3' },
    { v: 199, calc: () => -(2 * 192.3 - 191.6 - 3 * 130.6), approx: true, note: 'magnitude of reaction entropy NH3 synthesis (table values)' },
    { v: 1.38, calc: () => 1.380649e-23 / 1e-23, approx: true, note: 'Boltzmann constant' },
    { v: 93, calc: () => Math.round(92.9), note: 'S° CaCO3, rounded' },
    { v: 40, calc: () => Math.round(39.7), note: 'S° CaO, rounded; also N = 40 in the lab' },
    { v: 214, calc: () => Math.round(213.7), note: 'S° CO2, rounded' },
    { v: 5.76, calc: () => 8.314 * Math.log(2), note: 'R ln 2' },
    { v: 20, calc: () => (6 * 5 * 4) / 6, note: 'quiz C(6,3)' },
    { v: 64, calc: () => 2 ** 6, note: 'quiz 2^6' }
  ]
});
