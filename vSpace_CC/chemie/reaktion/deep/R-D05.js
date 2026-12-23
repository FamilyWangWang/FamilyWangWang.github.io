/* R-D05 · Wissen: Reaktionsenthalpie und der Satz von Hess / 反应焓与盖斯定律 / Enthalpy of reaction and Hess's law */
Lab.deep({
  id: 'R-D05',
  lead: {
    de: 'Die [[reaktionsenthalpie]] ΔH ist die Wärme, die eine Reaktion bei konstantem Druck mit der Umgebung austauscht. Der [[satz_von_hess|Satz von Hess]] sagt: ΔH hängt nur vom Anfangs- und Endzustand ab, **nicht vom Weg** dazwischen.',
    zh: '[[reaktionsenthalpie]] ΔH 是反应在恒压下与环境交换的热量。[[satz_von_hess]]指出：ΔH 只取决于始态和终态，**与中间的途径无关**。',
    en: 'The [[reaktionsenthalpie]] ΔH is the heat a reaction exchanges with its surroundings at constant pressure. [[satz_von_hess]] says: ΔH depends only on the initial and final states, **not on the route** in between.'
  },
  seen: {
    de: `Im Modell ist jede Ebene ein Zustand, also eine bestimmte Stoffmischung. Ihre Höhe ist die Enthalpie. Oben liegt beim ersten Beispiel C(s) + O₂(g), ganz unten CO₂(g).

Zuerst lief die Kugel den **Weg A**, die direkte Verbrennung: ΔH = −393,5 kJ/mol. Das ist die Wärme pro Mol Kohlenstoff. Das Minuszeichen sagt: Die Energie verlässt die Stoffe und geht an die Umgebung.

Dann kam die Frage nach der Bildung von CO. Dafür war die mittlere Ebene ausgeblendet. Danach liefst du mit der Kugel **Weg B** über CO: erst zur mittleren Ebene CO(g) + ½ O₂(g), dann hinunter zu CO₂. Die Anzeige rechnet:

<table><tr><th>Weg</th><th>Schritte in kJ/mol</th><th>Summe in kJ/mol</th></tr><tr><td>A: direkt</td><td>−393,5</td><td>−393,5</td></tr><tr><td>B: über CO</td><td>(−110,5) + (−283,0)</td><td>−393,5</td></tr></table>

Beide Wege starten auf derselben Ebene und enden auf derselben Ebene. Deshalb muss die Summe der beiden kleinen Stufen so hoch sein wie die eine große.

Im zweiten Beispiel bildet sich Wasser. Direkt von H₂(g) + ½ O₂(g) zu flüssigem H₂O(l) sind es −285,8 kJ/mol. Über Wasserdampf sind es zuerst −241,8 kJ/mol, beim [[kondensieren|Kondensieren]] noch −44,0 kJ/mol, zusammen wieder −285,8 kJ/mol.`,
    zh: `模型里每个平台代表一个状态，也就是一组确定的物质。平台的高度就是焓。第一个例子中，最上面是 C(s) + O₂(g)，最下面是 CO₂(g)。

小球先走了**途径 A**，即直接燃烧：ΔH = −393.5 kJ/mol。这是每摩尔碳对应的热量。负号表示：能量离开这些物质，进入环境。

接着的问题是 CO 的生成。这时中间平台被隐藏了起来。随后小球走经过 CO 的**途径 B**：先到中间平台 CO(g) + ½ O₂(g)，再向下到 CO₂。读数是这样计算的：

<table><tr><th>途径</th><th>各步（kJ/mol）</th><th>总和（kJ/mol）</th></tr><tr><td>A：直接</td><td>−393.5</td><td>−393.5</td></tr><tr><td>B：经过 CO</td><td>(−110.5) + (−283.0)</td><td>−393.5</td></tr></table>

两条途径从同一个平台出发，到达同一个平台。因此两个小台阶加起来，必须和那一个大台阶一样高。

第二个例子是生成水。从 H₂(g) + ½ O₂(g) 直接生成液态 H₂O(l) 是 −285.8 kJ/mol。经过水蒸气时，先是 −241.8 kJ/mol，[[kondensieren]]时再有 −44.0 kJ/mol，合计仍是 −285.8 kJ/mol。`,
    en: `In the model each level is a state, that is, a particular set of substances. Its height is the enthalpy. In the first example C(s) + O₂(g) is at the top and CO₂(g) at the bottom.

First the ball ran **route A**, direct combustion: ΔH = −393.5 kJ/mol. That is the heat per mole of carbon. The minus sign says: the energy leaves the substances and goes to the surroundings.

Then came the question about the formation of CO. For this the middle level was hidden. After that the ball ran **route B** via CO: first to the middle level CO(g) + ½ O₂(g), then down to CO₂. The readout calculates:

<table><tr><th>Route</th><th>Steps in kJ/mol</th><th>Sum in kJ/mol</th></tr><tr><td>A: directly</td><td>−393.5</td><td>−393.5</td></tr><tr><td>B: via CO</td><td>(−110.5) + (−283.0)</td><td>−393.5</td></tr></table>

Both routes start on the same level and end on the same level. So the two small steps together must be as high as the one big step.

In the second example water forms. Directly from H₂(g) + ½ O₂(g) to liquid H₂O(l) it is −285.8 kJ/mol. Via steam it is first −241.8 kJ/mol, then another −44.0 kJ/mol for [[kondensieren|condensation]], together −285.8 kJ/mol again.`
  },
  why: {
    de: `Jeder Zustand hat eine bestimmte Enthalpie H. Sie hängt davon ab, welche Stoffe vorliegen, wie viel davon, in welchem [[aggregatzustand|Aggregatzustand]] und bei welcher Temperatur und welchem Druck. Wie der Zustand entstanden ist, spielt keine Rolle. Solche Größen heißen Zustandsgrößen. Die Reaktionsenthalpie ist die Differenz: ΔH = H(Ende) − H(Anfang).

Vergleiche es mit einer Bergwanderung. Ob du den steilen Pfad nimmst oder den langen Umweg: Der Höhenunterschied zwischen Parkplatz und Gipfel ist derselbe. Die Länge des Weges ist verschieden, der Höhenunterschied nicht. Genauso ist es mit H.

Dahinter steckt der [[energieerhaltung|Energieerhaltungssatz]]. Angenommen, Weg B gäbe mehr Wärme ab als Weg A. Dann könnte man über B hinuntergehen und über A rückwärts wieder hinauf. Dafür bräuchte man weniger Energie, als vorher frei wurde. Am Ende wäre alles wie am Anfang, aber man hätte Energie aus dem Nichts gewonnen. Das gibt es nicht.

Das Vorzeichen beschreibt die Sicht des Stoffsystems. Bei ΔH < 0 gibt es Energie ab, die Reaktion ist [[exotherm]]. Bei ΔH > 0 nimmt es Energie auf, sie ist [[endotherm]]. Kehrt man eine Reaktion um, läuft man denselben Höhenunterschied in Gegenrichtung: gleicher Betrag, anderes Vorzeichen.

Bei der Bildung von CO ist der Satz besonders wertvoll. Verbrennt man Kohlenstoff so, dass CO entsteht, bildet sich immer auch etwas CO₂. Eine reine Messung von ΔH für C → CO gelingt so nicht. Die beiden vollständigen Verbrennungen, von C und von CO zu CO₂, lassen sich dagegen gut messen. Den Rest liefert eine Subtraktion.`,
    zh: `每个状态都有确定的焓 H。它取决于有哪些物质、有多少、处于什么[[aggregatzustand]]，以及温度和压强。这个状态是怎样形成的并不重要。这样的量叫做状态函数。反应焓就是差值：ΔH = H(终态) − H(始态)。

可以拿爬山来比较。不管走陡峭的小路还是绕远路，停车场和山顶之间的高度差都一样。路程长短不同，高度差不变。H 也是如此。

背后的原理是[[energieerhaltung]]。假设途径 B 放出的热量比途径 A 多，那么就可以沿 B 下去，再沿 A 反方向回来，而回来所需的能量少于下去时放出的能量。最后一切都和开始时一样，却凭空多出了能量。这是不可能的。

正负号是从反应体系的角度说的。ΔH < 0 时体系放出能量，反应是[[exotherm]]的。ΔH > 0 时体系吸收能量，反应是[[endotherm]]的。把反应倒过来，就是反方向走同样的高度差：数值相同，符号相反。

对 CO 的生成来说，这条定律特别有用。让碳燃烧生成 CO 时，总会同时生成一些 CO₂，所以无法单独准确测出 C → CO 的 ΔH。而两个完全燃烧反应，即 C 和 CO 分别生成 CO₂，却很容易测量。剩下的只要做一次减法。`,
    en: `Every state has a definite enthalpy H. It depends on which substances are present, how much of them, in which [[aggregatzustand|state of matter]] and at which temperature and pressure. How the state was reached does not matter. Such quantities are called state functions. The enthalpy of reaction is the difference: ΔH = H(end) − H(start).

Compare it with a mountain hike. Whether you take the steep path or the long detour, the height difference between car park and summit is the same. The length of the path differs, the height difference does not. It is the same with H.

Behind this is the [[energieerhaltung|law of conservation of energy]]. Suppose route B gave off more heat than route A. Then you could go down along B and back up along A in reverse. That would need less energy than was released before. In the end everything would be as at the start, but you would have gained energy from nothing. That does not happen.

The sign is seen from the side of the reacting system. For ΔH < 0 it gives off energy, the reaction is [[exotherm]]. For ΔH > 0 it takes energy in, it is [[endotherm]]. If you reverse a reaction, you go the same height difference the other way: same size, opposite sign.

For the formation of CO the law is especially valuable. When carbon is burned so that CO forms, some CO₂ always forms as well. So ΔH for C → CO cannot be measured cleanly. The two complete combustions, of C and of CO to CO₂, can be measured well. A subtraction gives the rest.`
  },
  formula: {
    intro: {
      de: 'Lässt sich eine Reaktion in Teilschritte zerlegen, deren Summe genau die Gesamtreaktion ergibt, dann addieren sich auch die Enthalpien.',
      zh: '如果一个反应可以分成若干步骤，这些步骤相加正好得到总反应，那么焓变也相加。',
      en: 'If a reaction can be split into steps that add up exactly to the overall reaction, then the enthalpies add up too.'
    },
    eq: 'ΔH = ΔH₁ + ΔH₂',
    read: {
      de: 'Delta H gleich Delta H eins plus Delta H zwei.',
      zh: 'ΔH 等于 ΔH₁ 加 ΔH₂。',
      en: 'Delta H equals delta H one plus delta H two.'
    },
    symbols: [
      ['ΔH', { de: 'Reaktionsenthalpie der Gesamtreaktion, in kJ/mol', zh: '总反应的反应焓，单位 kJ/mol', en: 'enthalpy of the overall reaction, in kJ/mol' }],
      ['ΔH₁, ΔH₂', { de: 'Reaktionsenthalpien der Teilschritte, in kJ/mol, mit Vorzeichen', zh: '各分步反应的反应焓，单位 kJ/mol，带正负号', en: 'enthalpies of the individual steps, in kJ/mol, with sign' }]
    ],
    example: {
      de: `**Gesucht:** C + ½ O₂ → CO. Du kennst die Gesamtreaktion (−393,5 kJ/mol) und den zweiten Schritt (−283,0 kJ/mol). Umstellen:

ΔH₁ = ΔH − ΔH₂ = −393,5 kJ/mol − (−283,0 kJ/mol) = **−110,5 kJ/mol**

Prüfe die Gleichungen mit: (C + ½ O₂ → CO) plus (CO + ½ O₂ → CO₂) ergibt C + O₂ → CO₂. CO steht links und rechts und fällt weg.

**Verdampfen von Wasser:** H₂O(l) → H₂O(g) führt von der untersten Ebene zur mittleren: ΔH = −241,8 kJ/mol − (−285,8 kJ/mol) = **+44,0 kJ/mol**.`,
      zh: `**要求：** C + ½ O₂ → CO。已知总反应（−393.5 kJ/mol）和第二步（−283.0 kJ/mol）。移项：

ΔH₁ = ΔH − ΔH₂ = −393.5 kJ/mol − (−283.0 kJ/mol) = **−110.5 kJ/mol**

同时检查方程式：(C + ½ O₂ → CO) 加 (CO + ½ O₂ → CO₂) 得 C + O₂ → CO₂。CO 左右两边都有，可以消去。

**水的汽化：** H₂O(l) → H₂O(g) 是从最下面的平台到中间平台：ΔH = −241.8 kJ/mol − (−285.8 kJ/mol) = **+44.0 kJ/mol**。`,
      en: `**Wanted:** C + ½ O₂ → CO. You know the overall reaction (−393.5 kJ/mol) and the second step (−283.0 kJ/mol). Rearrange:

ΔH₁ = ΔH − ΔH₂ = −393.5 kJ/mol − (−283.0 kJ/mol) = **−110.5 kJ/mol**

Check the equations too: (C + ½ O₂ → CO) plus (CO + ½ O₂ → CO₂) gives C + O₂ → CO₂. CO appears on both sides and cancels.

**Evaporating water:** H₂O(l) → H₂O(g) leads from the bottom level to the middle one: ΔH = −241.8 kJ/mol − (−285.8 kJ/mol) = **+44.0 kJ/mol**.`
    },
    deeper: {
      de: 'Tabellen listen **Standardbildungsenthalpien** ΔfH° (25 °C, Standarddruck): die Enthalpie, wenn 1 mol eines Stoffes aus den Elementen in ihrer stabilsten Form entsteht. Für Elemente in dieser Form, etwa Graphit oder O₂(g), ist sie null. Mit Hess geht jede Reaktion „über die Elemente“: ΔH° = Summe der ΔfH° der Produkte − Summe der ΔfH° der Edukte, jeweils mal Stoffmengenzahl. Für CO + ½ O₂ → CO₂: (−393,5) − (−110,5) = −283,0 kJ/mol.',
      zh: '数据表给出**标准生成焓** ΔfH°（25 °C，标准压强）：由最稳定形态的单质生成 1 mol 某物质时的焓变。处于这种形态的单质，例如石墨或 O₂(g)，其值为零。利用盖斯定律，任何反应都可以“经过单质”来计算：ΔH° = 生成物 ΔfH° 之和 − 反应物 ΔfH° 之和（各乘化学计量数）。例如 CO + ½ O₂ → CO₂：(−393.5) − (−110.5) = −283.0 kJ/mol。',
      en: 'Tables list **standard enthalpies of formation** ΔfH° (25 °C, standard pressure): the enthalpy when 1 mol of a substance forms from the elements in their most stable form. For elements in that form, such as graphite or O₂(g), it is zero. With Hess every reaction can go "via the elements": ΔH° = sum of ΔfH° of the products − sum of ΔfH° of the reactants, each times its coefficient. For CO + ½ O₂ → CO₂: (−393.5) − (−110.5) = −283.0 kJ/mol.'
    }
  },
  mistakes: [
    {
      claim: { de: '„In zwei Schritten wird insgesamt mehr Wärme frei als in einem.“', zh: '“分两步反应，总共放出的热量比一步多。”', en: '"Two steps give off more heat in total than one."' },
      fix: {
        de: 'Nein. Bei gleichem Anfang und gleichem Ende ist die Summe gleich. Jeder Schritt liefert nur einen Teil: −110,5 kJ/mol und −283,0 kJ/mol ergeben zusammen wieder −393,5 kJ/mol.',
        zh: '不对。只要始态和终态相同，总和就相同。每一步只提供其中一部分：−110.5 kJ/mol 加 −283.0 kJ/mol，合计仍是 −393.5 kJ/mol。',
        en: 'No. With the same start and end the sum is the same. Each step provides only a part: −110.5 kJ/mol and −283.0 kJ/mol give −393.5 kJ/mol again.'
      }
    },
    {
      claim: { de: '„Wasser ist Wasser, der Aggregatzustand ist für ΔH egal.“', zh: '“水就是水，聚集状态对 ΔH 没有影响。”', en: '"Water is water, the state of matter does not matter for ΔH."' },
      fix: {
        de: 'Dampf und Flüssigkeit sind verschiedene Zustände. Entsteht Dampf, sind es −241,8 kJ/mol, entsteht flüssiges Wasser, −285,8 kJ/mol. Darum gehören (s), (l) und (g) in jede Gleichung.',
        zh: '水蒸气和液态水是不同的状态。生成水蒸气是 −241.8 kJ/mol，生成液态水是 −285.8 kJ/mol。所以每个方程式都要写明 (s)、(l)、(g)。',
        en: 'Steam and liquid are different states. Forming steam gives −241.8 kJ/mol, forming liquid water −285.8 kJ/mol. That is why (s), (l) and (g) belong in every equation.'
      }
    },
    {
      claim: { de: '„Wenn ich eine Gleichung verdopple, bleibt ΔH gleich.“', zh: '“把方程式加倍，ΔH 不变。”', en: '"If I double an equation, ΔH stays the same."' },
      fix: {
        de: 'ΔH gehört zum Formelumsatz. Für 2 C + 2 O₂ → 2 CO₂ setzt du doppelt so viel Stoff um und erhältst den doppelten Wert: −787,0 kJ/mol. Gibt man „kJ/mol“ an, ist „pro Mol Formelumsatz“ der hingeschriebenen Gleichung gemeint.',
        zh: 'ΔH 是对应方程式的量而言的。对 2 C + 2 O₂ → 2 CO₂，反应的物质多了一倍，数值也加倍：−787.0 kJ/mol。写“kJ/mol”时，指的是按所写方程式每摩尔反应进度。',
        en: 'ΔH belongs to the equation as written. For 2 C + 2 O₂ → 2 CO₂ twice as much reacts and you get twice the value: −787.0 kJ/mol. "kJ/mol" means per mole of reaction as the equation is written.'
      }
    },
    {
      claim: { de: '„Ein großes negatives ΔH bedeutet, dass die Reaktion schnell abläuft.“', zh: '“ΔH 负得越多，反应就越快。”', en: '"A large negative ΔH means the reaction is fast."' },
      fix: {
        de: 'ΔH vergleicht nur Anfang und Ende. Wie schnell eine Reaktion läuft, hängt unter anderem von der [[aktivierungsenergie]] ab. Kohle liegt an der Luft, ohne zu brennen, obwohl die Verbrennung stark exotherm ist: Man muss sie erst anzünden.',
        zh: 'ΔH 只比较始态和终态。反应快慢还取决于[[aktivierungsenergie]]等因素。煤放在空气里并不燃烧，尽管燃烧是强放热反应：必须先点燃它。',
        en: 'ΔH only compares start and end. How fast a reaction runs depends, among other things, on the [[aktivierungsenergie]]. Coal lies in air without burning although its combustion is strongly exothermic: you have to light it first.'
      }
    }
  ],
  life: {
    de: `**Brennwertheizung:** Beim Verbrennen von Erdgas entsteht Wasserdampf. Ein Brennwertkessel kühlt die Abgase so weit ab, dass ein Teil davon kondensiert, und nutzt diese Wärme zusätzlich. Am Wasserstoff siehst du, wie viel das ausmachen kann: 44,0 von 285,8 kJ/mol, rund 15 %.

**Unvollständige Verbrennung:** Entsteht bei Luftmangel CO statt CO₂, wird weniger Wärme frei, für reines CO nur 110,5 statt 393,5 kJ pro Mol Kohlenstoff. Außerdem ist CO ein giftiges Gas. Deshalb brauchen Öfen genug Luft.

**Stoffwechsel:** Deine Zellen bauen Traubenzucker in vielen kleinen Schritten ab. Wird er vollständig zu CO₂ und Wasser oxidiert, ist die gesamte Reaktionsenthalpie bei gleichen Zuständen so groß wie beim direkten Verbrennen.

In der nächsten Lektion, „Reaktionsenthalpie aus Bindungsenthalpien“, gehst du über einen anderen Umweg: Man denkt sich Bindungen gespalten und neu geknüpft.`,
    zh: `**冷凝式锅炉：** 燃烧天然气会生成水蒸气。冷凝式锅炉把废气冷却到使其中一部分水蒸气凝结，从而多利用这部分热量。从氢气的例子可以看出它能有多大：285.8 kJ/mol 中的 44.0 kJ/mol，约 15%。

**不完全燃烧：** 空气不足时生成 CO 而不是 CO₂，放出的热量就少：若全部生成 CO，每摩尔碳只有 110.5 kJ，而不是 393.5 kJ。而且 CO 是有毒气体。所以炉子需要足够的空气。

**新陈代谢：** 你的细胞分许多小步分解葡萄糖。如果它被完全氧化成 CO₂ 和水，在始态和终态相同时，总反应焓与直接燃烧一样大。

下一课“由键焓计算反应焓”走的是另一条“绕路”：设想先断开化学键，再形成新键。`,
    en: `**Condensing boilers:** burning natural gas produces steam. A condensing boiler cools the exhaust so far that part of it condenses, and uses this heat as well. Hydrogen shows how much this can be: 44.0 out of 285.8 kJ/mol, about 15 %.

**Incomplete combustion:** if too little air gives CO instead of CO₂, less heat is released, for pure CO only 110.5 instead of 393.5 kJ per mole of carbon. CO is also a poisonous gas. That is why stoves need enough air.

**Metabolism:** your cells break down glucose in many small steps. If it is oxidised completely to CO₂ and water, the total enthalpy of reaction for the same states is as large as in direct burning.

In the next lesson, "Enthalpy of reaction from bond enthalpies", you take a different detour: you imagine bonds being broken and new ones formed.`
  },
  quiz: [
    {
      q: { de: 'H₂(g) + ½ O₂(g) → H₂O(l) hat ΔH = −285,8 kJ/mol. Wie groß ist ΔH für H₂O(l) → H₂(g) + ½ O₂(g)?', zh: 'H₂(g) + ½ O₂(g) → H₂O(l) 的 ΔH = −285.8 kJ/mol。H₂O(l) → H₂(g) + ½ O₂(g) 的 ΔH 是多少？', en: 'H₂(g) + ½ O₂(g) → H₂O(l) has ΔH = −285.8 kJ/mol. What is ΔH for H₂O(l) → H₂(g) + ½ O₂(g)?' },
      options: [
        { de: '+285,8 kJ/mol', zh: '+285.8 kJ/mol', en: '+285.8 kJ/mol' },
        { de: '−285,8 kJ/mol', zh: '−285.8 kJ/mol', en: '−285.8 kJ/mol' },
        { de: '+241,8 kJ/mol', zh: '+241.8 kJ/mol', en: '+241.8 kJ/mol' }
      ],
      answer: 0,
      explain: { de: 'Die Umkehrung hat denselben Betrag mit anderem Vorzeichen. 241,8 kJ/mol gehört zum Dampf, hier startet man aber mit flüssigem Wasser.', zh: '逆反应数值相同、符号相反。241.8 kJ/mol 对应的是水蒸气，而这里从液态水开始。', en: 'The reverse has the same size with the opposite sign. 241.8 kJ/mol belongs to steam, but here you start from liquid water.' }
    },
    {
      q: { de: 'Für A → C gilt ΔH = −500 kJ/mol, für A → B gilt ΔH = −200 kJ/mol. Wie groß ist ΔH für B → C?', zh: 'A → C 的 ΔH = −500 kJ/mol，A → B 的 ΔH = −200 kJ/mol。B → C 的 ΔH 是多少？', en: 'For A → C, ΔH = −500 kJ/mol; for A → B, ΔH = −200 kJ/mol. What is ΔH for B → C?' },
      options: [
        { de: '−300 kJ/mol', zh: '−300 kJ/mol', en: '−300 kJ/mol' },
        { de: '−700 kJ/mol', zh: '−700 kJ/mol', en: '−700 kJ/mol' },
        { de: '+300 kJ/mol', zh: '+300 kJ/mol', en: '+300 kJ/mol' }
      ],
      answer: 0,
      explain: { de: 'Nach Hess ist −500 = −200 + ΔH(B → C), also ΔH(B → C) = −500 − (−200) = −300 kJ/mol.', zh: '按盖斯定律，−500 = −200 + ΔH(B → C)，所以 ΔH(B → C) = −500 − (−200) = −300 kJ/mol。', en: 'By Hess, −500 = −200 + ΔH(B → C), so ΔH(B → C) = −500 − (−200) = −300 kJ/mol.' }
    },
    {
      q: { de: 'Ein [[katalysator|Katalysator]] eröffnet einen anderen Reaktionsweg. Ausgangsstoffe, Produkte, ihre Zustände, Temperatur und Druck bleiben gleich. Was gilt für ΔH?', zh: '[[katalysator]]开辟了另一条反应途径。反应物、生成物、它们的状态、温度和压强都不变。ΔH 会怎样？', en: 'A [[katalysator|catalyst]] opens a different reaction route. Reactants, products, their states, temperature and pressure stay the same. What happens to ΔH?' },
      options: [
        { de: 'ΔH bleibt unverändert.', zh: 'ΔH 不变。', en: 'ΔH stays unchanged.' },
        { de: 'Der Betrag von ΔH wird kleiner.', zh: 'ΔH 的绝对值变小。', en: 'The size of ΔH gets smaller.' },
        { de: 'Der Betrag von ΔH wird größer.', zh: 'ΔH 的绝对值变大。', en: 'The size of ΔH gets larger.' }
      ],
      answer: 0,
      explain: { de: 'ΔH hängt nur von Anfangs- und Endzustand ab. Der Katalysator senkt die Aktivierungsenergie, verändert aber die beiden Ebenen nicht.', zh: 'ΔH 只取决于始态和终态。催化剂降低活化能，但不改变这两个平台的高度。', en: 'ΔH depends only on the initial and final states. The catalyst lowers the activation energy but does not change the two levels.' }
    }
  ],
  ledger: [
    { v: 393.5, calc: () => 110.5 + 283.0, note: 'C → CO2 (sim level), also sum of route B' },
    { v: 110.5, calc: () => 393.5 - 283.0, note: 'C → CO' },
    { v: 283.0, calc: () => 393.5 - 110.5, note: 'CO → CO2' },
    { v: 285.8, calc: () => 241.8 + 44.0, note: 'H2O(l), sum of route B' },
    { v: 241.8, calc: () => 285.8 - 44.0, note: 'H2O(g)' },
    { v: 44.0, calc: () => 285.8 - 241.8, note: 'condensation / evaporation' },
    { v: 787.0, calc: () => 2 * 393.5, note: 'doubled equation' },
    { v: 15, calc: () => 44.0 / 285.8 * 100, approx: true, note: 'share of condensation heat in %' },
    { v: 500, calc: () => 300 + 200, note: 'quiz 2 given A → C' },
    { v: 200, calc: () => 500 - 300, note: 'quiz 2 given A → B' },
    { v: 300, calc: () => 500 - 200, note: 'quiz 2' },
    { v: 700, calc: () => 500 + 200, note: 'quiz 2 wrong option' }
  ]
});
