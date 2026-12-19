/* K-C01 · Wissen: Atommodelle / 原子模型 / Atomic models */
Lab.deep({
  id: 'K-C01',
  lead: {
    de: 'Ein Atom ist kein gleichmäßig gefüllter Kuchen, sondern fast leer: Beinahe die ganze Masse und die ganze positive Ladung sitzen in einem winzigen [[atomkern]], um den die Elektronen die [[atomhuelle]] bilden. Das hat Rutherford aus einem einzigen Streuversuch geschlossen – einige wenige α-Teilchen prallten von einer Goldfolie zurück.',
    zh: '原子不是一块均匀填满的蛋糕，而是几乎空空荡荡：几乎全部的质量和全部的正电荷都集中在一个极小的[[atomkern]]里，电子在它周围构成[[atomhuelle]]。卢瑟福正是从一个散射实验得出这个结论的——有极少数 α 粒子从金箔上被反弹了回来。',
    en: 'An atom is not an evenly filled cake but almost empty: nearly all the mass and all the positive charge sit in a tiny [[atomkern]], around which the electrons form the [[atomhuelle]]. Rutherford concluded this from a single scattering experiment – a few α particles bounced back from a gold foil.'
  },
  seen: {
    de: `Zuerst hast du vorhergesagt, was Thomsons „Rosinenkuchen“ erwarten lässt: Die positive Ladung ist gleichmäßig verteilt, die Elektronen sind sehr leicht – also gehen alle α-Teilchen durch und werden höchstens um wenige Grad abgelenkt.

Dann hast du gemessen. Die α-Teilchen kamen aus der Quelle, durchquerten die Goldfolie (etwa 0,4 µm dick) in der luftleeren Kammer, und ein Detektor auf einem schwenkbaren Arm hat sie unter dem Winkel θ gezählt, jeweils 1 Minute lang. Typische Werte:

<table><tr><th>θ</th><th>Impulse pro Minute (Mittel)</th></tr><tr><td>10°</td><td>5000</td></tr><tr><td>30°</td><td>64</td></tr><tr><td>60°</td><td>4,6</td></tr></table>

Deine Zählungen weichen davon ein wenig ab, denn der Zufall spielt mit: Bei 10° sind es rund 5000 ± 70, bei 60° mal 3, mal 6. Das Muster ist trotzdem eindeutig: Mit wachsendem Winkel sinkt die Zählrate steil ab. Die allermeisten Teilchen fliegen fast gerade durch – obwohl sie mehr als tausend Atomlagen durchqueren.

Der entscheidende Test war **θ = 120°** oder mehr. Dort kommen im Mittel nur etwa 0,5 Teilchen pro Minute an; deshalb hast du **10 Minuten** lang gemessen und etwa 5 Impulse erwartet. Und tatsächlich: Es kamen welche an. Diese α-Teilchen waren nach hinten umgekehrt.

Zum Schluss hast du gesehen, dass die gelbe Kurve (Rutherfords Formel) zu deinen Punkten passt.`,
    zh: `首先你预测了汤姆孙的“葡萄干蛋糕”会带来什么结果：正电荷均匀分布，电子又很轻——所以所有 α 粒子都会穿过，最多偏转几度。

然后你做了测量。α 粒子从放射源射出，在抽成真空的实验室里穿过金箔（厚度约 0.4 µm），装在可转动臂上的探测器在角度 θ 处对它们计数，每次 1 分钟。典型的数值如下：

<table><tr><th>θ</th><th>每分钟脉冲数（平均）</th></tr><tr><td>10°</td><td>5000</td></tr><tr><td>30°</td><td>64</td></tr><tr><td>60°</td><td>4.6</td></tr></table>

你的计数会和这些数值略有出入，因为有随机性：10° 时大约是 5000 ± 70，60° 时有时是 3，有时是 6。但规律仍然清楚：角度越大，计数率下降得越陡。绝大多数粒子几乎沿直线穿过——尽管它们穿过了一千多层原子。

关键的检验是 **θ = 120°** 或更大。那里平均每分钟只有约 0.5 个粒子到达；所以你测了 **10 分钟**，预期约 5 个脉冲。结果真的有粒子到达。这些 α 粒子是向后掉头的。

最后你看到，黄色曲线（卢瑟福公式）与你的测量点吻合。`,
    en: `First you predicted what Thomson's "raisin cake" leads you to expect: the positive charge is spread evenly and the electrons are very light – so all α particles go through and are deflected by a few degrees at most.

Then you measured. The α particles came from the source, crossed the gold foil (about 0.4 µm thick) in the evacuated chamber, and a detector on a swivel arm counted them at the angle θ, for 1 minute each. Typical values:

<table><tr><th>θ</th><th>counts per minute (mean)</th></tr><tr><td>10°</td><td>5000</td></tr><tr><td>30°</td><td>64</td></tr><tr><td>60°</td><td>4.6</td></tr></table>

Your counts differ a little from these, because chance plays a part: at 10° it is about 5000 ± 70, at 60° sometimes 3, sometimes 6. The pattern is still clear: the count rate falls steeply as the angle grows. By far most particles fly almost straight through – although they cross more than a thousand layers of atoms.

The decisive test was **θ = 120°** or more. There only about 0.5 particles per minute arrive on average; that is why you measured for **10 minutes** and expected about 5 counts. And indeed some arrived. These α particles had turned back.

Finally you saw that the yellow curve (Rutherford's formula) fits your points.`
  },
  why: {
    de: `In Thomsons Modell ist die positive Ladung über das ganze Atom verteilt. Dann wirkt auf ein α-Teilchen nirgends eine große Kraft, und es müsste fast geradeaus durch die Folie fliegen. Ein Zurückwerfen ist in diesem Modell unmöglich.

Auch die Elektronen helfen nicht: Ein α-Teilchen ist rund 7300-mal schwerer als ein Elektron. Ein Elektron lenkt es ungefähr so wenig ab wie eine Mücke einen Lastwagen.

Rutherfords Idee: Die positive Ladung ist in einem winzigen Kern gebündelt. Gleichnamige Ladungen stoßen sich ab, und die Kraft wird sehr groß, wenn der Abstand klein ist. Fast alle α-Teilchen fliegen weit an jedem Kern vorbei und spüren nur wenig – sie gehen fast gerade durch. Nur ganz wenige kommen einem Kern sehr nahe, werden stark abgestoßen und dabei um einen großen Winkel abgelenkt. Läuft eines fast frontal auf einen Kern zu, wird es abgebremst und kehrt um – ohne den Kern wirklich zu berühren, allein durch die Abstoßung.

Daraus folgt der steile Abfall deiner Messreihe: Kleine Winkel sind häufig (5000 pro Minute bei 10°), große sehr selten (etwa 0,5 pro Minute bei 120°). Die gelbe Kurve gehört zu genau dieser Annahme eines kleinen, positiv geladenen Kerns, und deine Punkte liegen darauf.

Zum Größenvergleich: Das Atom hat einen Durchmesser von etwa 10⁻¹⁰ m, der Kern von etwa 10⁻¹⁴ m – er ist rund 10 000-mal kleiner. Hätte das Atom 100 m Durchmesser wie ein Fußballstadion, wäre der Kern nur 1 cm groß, eine Erbse in der Mitte. Vom Volumen des Atoms macht der Kern dann nur etwa ein Billionstel aus – und trägt doch fast die ganze Masse. Der Rest ist die Hülle, in der sich die sehr leichten Elektronen aufhalten; zwischen Kern und Hülle ist nichts. Wie genau sich die Elektronen bewegen, zeigt dieser Versuch nicht.

Der Kern besteht aus positiven Protonen und ungeladenen Neutronen. Die Zahl der Protonen ist die [[ordnungszahl]] und legt das Element fest: Gold hat 79 Protonen. Ein neutrales Atom hat ebenso viele Elektronen wie Protonen, ein neutrales Goldatom also 79. Atome mit gleicher Protonenzahl, aber verschieden vielen Neutronen sind [[isotop|Isotope]] desselben Elements.`,
    zh: `在汤姆孙的模型里，正电荷分布在整个原子中。这样，α 粒子在任何地方都不会受到很大的力，应该几乎沿直线穿过金箔。在这个模型中，粒子被反弹回来是不可能的。

电子也帮不上忙：α 粒子比电子重约 7300 倍。一个电子使它偏转的程度，就像一只蚊子想撞偏一辆卡车。

卢瑟福的想法是：正电荷集中在一个极小的核里。同种电荷相互排斥，距离很近时这个力会变得很大。几乎所有 α 粒子都从离每个原子核很远的地方飞过，几乎感觉不到力——它们几乎沿直线穿过。只有极少数粒子离某个原子核非常近，受到强烈排斥，因而偏转很大的角度。如果有一个几乎正对着原子核飞去，它会被减速并掉头——并没有真正碰到原子核，仅仅是由于排斥作用。

由此得出你的测量中陡峭的下降：小角度常见（10° 时每分钟 5000 个），大角度非常少见（120° 时每分钟约 0.5 个）。黄色曲线正是基于“有一个小的、带正电的原子核”这个假设，你的测量点就落在它上面。

比较一下大小：原子的直径约 10⁻¹⁰ m，原子核约 10⁻¹⁴ m——小约 10 000 倍。如果原子的直径是 100 m，像一座足球场，原子核只有 1 cm，是场地中央的一粒豌豆。原子核只占原子体积的大约万亿分之一，却集中了几乎全部的质量。其余部分是电子所在的壳层，核和壳层之间什么也没有。电子究竟如何运动，这个实验并没有显示。

原子核由带正电的质子和不带电的中子组成。质子数就是[[ordnungszahl]]，它决定元素的种类：金有 79 个质子。中性原子的电子数等于质子数，所以中性的金原子有 79 个电子。质子数相同、中子数不同的原子互为同一元素的[[isotop]]。`,
    en: `In Thomson's model the positive charge is spread over the whole atom. Then no large force acts on an α particle anywhere, and it should fly almost straight through the foil. Throwing it back is impossible in this model.

The electrons do not help either: an α particle is about 7300 times heavier than an electron. An electron deflects it about as little as a mosquito deflects a lorry.

Rutherford's idea: the positive charge is gathered in a tiny nucleus. Like charges repel, and the force becomes very large when the distance is small. Almost all α particles pass far from any nucleus and feel little – they go almost straight through. Only a very few come very close to a nucleus, are strongly repelled and are deflected through a large angle. If one heads almost straight at a nucleus, it is slowed down and turns back – without really touching the nucleus, through the repulsion alone.

That explains the steep fall of your series: small angles are frequent (5000 per minute at 10°), large ones very rare (about 0.5 per minute at 120°). The yellow curve belongs to exactly this assumption of a small, positively charged nucleus, and your points lie on it.

For a sense of size: the atom has a diameter of about 10⁻¹⁰ m, the nucleus about 10⁻¹⁴ m – it is some 10,000 times smaller. If the atom were 100 m across like a football stadium, the nucleus would be only 1 cm, a pea in the middle. The nucleus then makes up only about one trillionth of the atom's volume – and yet carries almost all the mass. The rest is the shell where the very light electrons are; between nucleus and shell there is nothing. How exactly the electrons move, this experiment does not show.

The nucleus consists of positive protons and uncharged neutrons. The number of protons is the [[ordnungszahl]] and decides the element: gold has 79 protons. A neutral atom has as many electrons as protons, so a neutral gold atom has 79. Atoms with the same number of protons but different numbers of neutrons are [[isotop|isotopes]] of the same element.`
  },
  mistakes: [
    {
      claim: { de: '„Die meisten α-Teilchen gehen durch – das widerlegt Thomson.“', zh: '“大多数 α 粒子都穿过去了——这驳倒了汤姆孙。”', en: '"Most α particles go through – that disproves Thomson."' },
      fix: {
        de: 'Dass die meisten durchgehen, erwartet auch Thomsons Modell. Widerlegt wird es erst durch die wenigen Teilchen, die um mehr als 90° abgelenkt werden – das wäre mit gleichmäßig verteilter Ladung nicht möglich.',
        zh: '大多数粒子穿过去，汤姆孙的模型也预期如此。真正驳倒它的是那少数偏转超过 90° 的粒子——电荷均匀分布时不可能出现这种情况。',
        en: 'Thomson\'s model also expects most of them to go through. What disproves it are the few particles deflected by more than 90° – impossible with evenly spread charge.'
      }
    },
    {
      claim: { de: '„Die Elektronen haben die α-Teilchen zurückgeworfen.“', zh: '“是电子把 α 粒子弹回来的。”', en: '"The electrons threw the α particles back."' },
      fix: {
        de: 'Ein α-Teilchen ist rund 7300-mal schwerer als ein Elektron und wird von ihm kaum abgelenkt. Für große Winkel braucht es eine schwere, stark geladene Stelle – den Kern.',
        zh: 'α 粒子比电子重约 7300 倍，电子几乎不能使它偏转。要产生大角度偏转，需要一个质量大、电荷多的地方——原子核。',
        en: 'An α particle is about 7300 times heavier than an electron and is hardly deflected by it. Large angles need a heavy, strongly charged spot – the nucleus.'
      }
    },
    {
      claim: { de: '„Das α-Teilchen prallt wie eine Billardkugel auf den Kern.“', zh: '“α 粒子像台球一样撞到原子核上。”', en: '"The α particle hits the nucleus like a billiard ball."' },
      fix: {
        de: 'Was das Teilchen umkehren lässt, ist die elektrische Abstoßung: Beide sind positiv geladen. Es wird schon vor dem Kern abgebremst und umgelenkt.',
        zh: '使粒子掉头的是电斥力：二者都带正电。粒子在到达原子核之前就被减速并改变了方向。',
        en: 'What turns the particle round is electric repulsion: both are positively charged. It is slowed down and redirected before it reaches the nucleus.'
      }
    },
    {
      claim: { de: '„Der Kern füllt fast das ganze Atom aus, weil er fast die ganze Masse hat.“', zh: '“原子核有几乎全部的质量，所以它几乎占满整个原子。”', en: '"The nucleus fills almost the whole atom because it has almost all the mass."' },
      fix: {
        de: 'Masse und Größe sind verschiedene Dinge. Der Kern ist rund 10 000-mal kleiner im Durchmesser als das Atom, trägt aber fast die ganze Masse. Der größte Teil des Atoms ist die Hülle mit leerem Raum dazwischen.',
        zh: '质量和大小是两回事。原子核的直径比原子小约 10 000 倍，却集中了几乎全部的质量。原子的大部分是电子壳层，中间是空的空间。',
        en: 'Mass and size are different things. The nucleus is about 10,000 times smaller in diameter than the atom, yet carries almost all the mass. Most of the atom is the shell, with empty space in between.'
      }
    }
  ],
  life: {
    de: `**Streuversuche heute:** Die Methode von Geiger und Marsden gibt es noch immer. Teilchenphysiker schießen schnelle Teilchen auf andere Teilchen und messen, wohin sie abgelenkt werden. So wurde auch gefunden, dass Protonen und Neutronen selbst nicht winzig und unteilbar sind, sondern aus noch kleineren Bausteinen bestehen.

**Das Periodensystem:** Die Reihenfolge der Elemente ist die Reihenfolge der Ordnungszahl, also der Protonenzahl im Kern. Gold steht an Stelle 79, weil sein Kern 79 Protonen hat.

**Modelle sind Werkzeuge:** Thomsons Modell war vernünftig, bis ein Versuch ihm widersprach. Dann wurde es ersetzt. Ein Modell gilt, solange es alle Messungen erklärt.

**Nächste Lektion:** Die α-Teilchen in deinem Versuch stammen aus einem Kern, der von selbst zerfällt. Solche Kerne senden unsichtbare Strahlung aus – mehr dazu in der Lektion „Radioaktive Strahlung“.`,
    zh: `**今天的散射实验：** 盖革和马斯登的方法至今仍在使用。粒子物理学家把高速粒子射向其他粒子，测量它们被偏转到哪里。人们就是这样发现，质子和中子本身并不是微小而不可再分的，而是由更小的构件组成的。

**元素周期表：** 元素的排列顺序就是原子序数的顺序，也就是原子核中质子数的顺序。金排在第 79 位，因为它的原子核有 79 个质子。

**模型是工具：** 汤姆孙的模型本来是合理的，直到一个实验与它相矛盾。于是它被取代了。只要一个模型能解释所有测量结果，它就有效。

**下一课：** 你实验中的 α 粒子来自一个会自发衰变的原子核。这样的原子核会发出看不见的射线——详见“放射性射线”这一课。`,
    en: `**Scattering experiments today:** the method of Geiger and Marsden is still in use. Particle physicists fire fast particles at other particles and measure where they are deflected. That is how it was found that protons and neutrons themselves are not tiny and indivisible but consist of even smaller building blocks.

**The periodic table:** the order of the elements is the order of the atomic number, that is, the number of protons in the nucleus. Gold is number 79 because its nucleus has 79 protons.

**Models are tools:** Thomson's model was reasonable until an experiment contradicted it. Then it was replaced. A model holds as long as it explains all measurements.

**Next lesson:** the α particles in your experiment come from a nucleus that decays by itself. Such nuclei send out invisible radiation – more in the lesson "Radioactive radiation".`
  },
  quiz: [
    {
      q: { de: 'Welche Beobachtung passt **nicht** zu Thomsons „Rosinenkuchen“-Modell?', zh: '哪个观察结果与汤姆孙的“葡萄干蛋糕”模型**不**相符？', en: 'Which observation does **not** fit Thomson\'s "raisin cake" model?' },
      options: [
        { de: 'Einige wenige α-Teilchen werden um mehr als 90° abgelenkt.', zh: '极少数 α 粒子偏转超过 90°。', en: 'A few α particles are deflected by more than 90°.' },
        { de: 'Die meisten α-Teilchen fliegen fast ungestört durch die Folie.', zh: '大多数 α 粒子几乎不受干扰地穿过金箔。', en: 'Most α particles fly through the foil almost undisturbed.' },
        { de: 'Bei 10° zählt man mehr Teilchen pro Minute als bei 60°.', zh: '10° 处每分钟计到的粒子比 60° 处多。', en: 'At 10° more particles per minute are counted than at 60°.' },
        { de: 'Die α-Teilchen erreichen den Detektor in der luftleeren Kammer.', zh: 'α 粒子在真空室中到达探测器。', en: 'The α particles reach the detector in the evacuated chamber.' }
      ],
      answer: 0,
      explain: { de: 'Mit gleichmäßig verteilter Ladung gibt es keine Stelle, die ein α-Teilchen um mehr als 90° ablenken kann. Dass die meisten durchgehen und kleine Winkel häufiger sind als große, sagt auch Thomsons Modell voraus.', zh: '电荷均匀分布时，没有哪个地方能使 α 粒子偏转超过 90°。大多数粒子穿过、小角度比大角度更常见，汤姆孙的模型同样预言了这一点。', en: 'With evenly spread charge there is no place that can deflect an α particle by more than 90°. That most go through and small angles are more frequent than large ones is also predicted by Thomson\'s model.' }
    },
    {
      q: { de: 'Das Atom habe den Durchmesser eines Fußballstadions von 100 m. Wie groß wäre dann der Kern (Verhältnis der Durchmesser 10 000 : 1)?', zh: '设原子的直径像足球场一样为 100 m。那么原子核有多大（直径之比 10 000 : 1）？', en: 'Let the atom have the diameter of a football stadium, 100 m. How big would the nucleus then be (diameter ratio 10,000 : 1)?' },
      options: [
        { de: 'etwa 1 cm', zh: '约 1 cm', en: 'about 1 cm' },
        { de: 'etwa 1 mm', zh: '约 1 mm', en: 'about 1 mm' },
        { de: 'etwa 10 cm', zh: '约 10 cm', en: 'about 10 cm' },
        { de: 'etwa 1 m', zh: '约 1 m', en: 'about 1 m' }
      ],
      answer: 0,
      explain: { de: '100 m : 10 000 = 0,01 m = 1 cm – eine Erbse in der Mitte.', zh: '100 m ÷ 10 000 = 0.01 m = 1 cm——场地中央的一粒豌豆。', en: '100 m ÷ 10,000 = 0.01 m = 1 cm – a pea in the middle.' }
    },
    {
      q: { de: 'Ein neutrales Goldatom hat 79 Protonen im Kern. Wie viele Elektronen hat es?', zh: '一个中性的金原子，原子核中有 79 个质子。它有多少个电子？', en: 'A neutral gold atom has 79 protons in its nucleus. How many electrons does it have?' },
      options: [
        { de: '79', zh: '79', en: '79' },
        { de: '158', zh: '158', en: '158' },
        { de: '0', zh: '0', en: '0' },
        { de: '1', zh: '1', en: '1' }
      ],
      answer: 0,
      explain: { de: 'Neutral heißt: Die positive Ladung der Protonen wird von der negativen Ladung der Elektronen ausgeglichen. Also gleich viele Elektronen wie Protonen: 79.', zh: '中性意味着质子的正电荷被电子的负电荷抵消，所以电子数与质子数相等：79。', en: 'Neutral means the positive charge of the protons is balanced by the negative charge of the electrons. So as many electrons as protons: 79.' }
    }
  ],
  ledger: [
    { v: 5000, calc: () => 5000 * Math.pow(Math.sin(5 * Math.PI / 180), 4) / Math.pow(Math.sin(10 / 2 * Math.PI / 180), 4), note: 'rate at 10° per min (sim ruthRate)' },
    { v: 64, calc: () => 5000 * Math.pow(Math.sin(5 * Math.PI / 180), 4) / Math.pow(Math.sin(30 / 2 * Math.PI / 180), 4), approx: true, note: 'rate at 30° per min (64.3)' },
    { v: 4.6, calc: () => 5000 * Math.pow(Math.sin(5 * Math.PI / 180), 4) / Math.pow(Math.sin(60 / 2 * Math.PI / 180), 4), approx: true, note: 'rate at 60° per min (4.6)' },
    { v: 0.5, calc: () => 5000 * Math.pow(Math.sin(5 * Math.PI / 180), 4) / Math.pow(Math.sin(120 / 2 * Math.PI / 180), 4), approx: true, note: 'rate at 120° per min (0.51)' },
    { v: 5, calc: () => 10 * 5000 * Math.pow(Math.sin(5 * Math.PI / 180), 4) / Math.pow(Math.sin(120 / 2 * Math.PI / 180), 4), approx: true, note: 'expected counts in 10 min at 120° (5.1)' },
    { v: 70, calc: () => Math.round(Math.sqrt(5000) / 10) * 10, approx: true, note: 'Poisson sd at mean 5000 (70.7)' },
    { v: 7300, calc: () => 6.644e-27 / 9.109e-31, approx: true, note: 'alpha mass / electron mass (7294)' },
    { v: 10000, calc: () => 1e-10 / 1e-14, note: 'atom / nucleus diameter' },
    { v: 1, calc: () => 100 / 10000 * 100, note: 'nucleus size in cm for 100 m atom' },
    { v: 0.01, calc: () => 100 / 10000, note: 'same in m' },
    { v: 79, calc: () => 79, note: 'Z of gold' }
  ]
});
