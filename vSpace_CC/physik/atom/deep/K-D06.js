/* K-D06 · Wissen: Das Tröpfchenmodell des Atomkerns / 原子核的液滴模型 / The liquid-drop model of the nucleus */
Lab.deep({
  id: 'K-D06',
  lead: {
    de: 'Im [[troepfchenmodell|Tröpfchenmodell]] behandelt man den Atomkern wie einen winzigen Wassertropfen aus Protonen und Neutronen. Damit lässt sich die [[bindungsenergie]] B vieler Kerne mit einer einzigen Formel gut abschätzen.',
    zh: '[[troepfchenmodell]]把原子核看作一滴由质子和中子组成的极小液滴。这样，只用一个公式就能比较准确地估算出许多原子核的[[bindungsenergie]] B。',
    en: 'In the [[troepfchenmodell|liquid-drop model]] the nucleus is treated like a tiny drop of water made of protons and neutrons. With it, the [[bindungsenergie]] B of many nuclei can be estimated well with a single formula.'
  },
  seen: {
    de: `Im Labor liegt ein Kern vor dir, dessen Kugeln die [[nukleon|Nukleonen]] sind: rot die Protonen, grau die Neutronen. Größere Tropfen sind aufgeschnitten. Darunter zeigt ein Diagramm B/A, die Bindungsenergie pro Nukleon, über der Massenzahl A (Zahl der Nukleonen). Die Kreise sind Messwerte.

Zuerst wirkte nur der **Volumenterm**. Bei jedem A stand dort B/A = 15,75 MeV, weit über den Messwerten von etwa 8 MeV.

Dann hast du vermutet, welche Kerne der **Oberflächenterm** am stärksten trifft, und ihn eingeschaltet. Die Nukleonen an der Oberfläche leuchten nun heller:

<table><tr><th>A</th><th>an der Oberfläche</th><th>B/A</th></tr><tr><td>20</td><td>95 %</td><td>9,19 MeV</td></tr><tr><td>200</td><td>61 %</td><td>12,71 MeV</td></tr></table>

Die kleinen Kerne verlieren also am meisten.

Der **Coulombterm** senkt B/A bei A = 238 von 12,88 auf 8,66 MeV. Die Protonenzahl wählt das Labor selbst: die, bei der der Kern im vollständigen Modell die kleinste Masse hat. Bei A = 238 sind das 94 Protonen. Uran hat 92, die Werte für Uran weichen also etwas ab.

Zum Schluss kamen **Asymmetrieterm** und **Paarungsterm** dazu. Bei A = 56 zeigte das Labor B/A = 8,85 MeV, und die Kurve läuft nun nahe an den Messkreisen.`,
    zh: `实验室里摆在你面前的是一个原子核，里面的小球就是[[nukleon]]：红色是质子，灰色是中子。较大的液滴是切开显示的。下方的图给出比结合能 B/A（每个核子的结合能）随质量数 A（核子数）的变化。圆圈是实测值。

开始时只有**体积项**起作用。无论 A 是多少，读数都是 B/A = 15.75 MeV，远高于约 8 MeV 的实测值。

接着你猜测**表面项**对哪类核影响最大，然后打开了它。这时表面上的核子颜色变浅：

<table><tr><th>A</th><th>位于表面</th><th>B/A</th></tr><tr><td>20</td><td>95 %</td><td>9.19 MeV</td></tr><tr><td>200</td><td>61 %</td><td>12.71 MeV</td></tr></table>

可见小核损失最多。

**库仑项**使 A = 238 处的 B/A 从 12.88 MeV 降到 8.66 MeV。质子数是实验室自己选定的：取完整模型中使原子核质量最小的那个值。A = 238 时是 94 个质子。铀只有 92 个，所以铀的数值会略有不同。

最后加上了**不对称项**和**对能项**。A = 56 时实验室显示 B/A = 8.85 MeV，曲线此时紧贴着实测圆圈。`,
    en: `In the lab a nucleus lies in front of you, and its balls are the [[nukleon|nucleons]]: protons red, neutrons grey. Larger drops are shown cut open. Below, a diagram shows B/A, the binding energy per nucleon, against the mass number A (number of nucleons). The circles are measured values.

At first only the **volume term** acted. For every A the readout said B/A = 15.75 MeV, far above the measured values of about 8 MeV.

Then you guessed which nuclei the **surface term** hits hardest, and switched it on. The nucleons on the surface now show up lighter:

<table><tr><th>A</th><th>on the surface</th><th>B/A</th></tr><tr><td>20</td><td>95 %</td><td>9.19 MeV</td></tr><tr><td>200</td><td>61 %</td><td>12.71 MeV</td></tr></table>

So the small nuclei lose the most.

The **Coulomb term** lowers B/A at A = 238 from 12.88 to 8.66 MeV. The lab chooses the number of protons itself: the one for which the nucleus has the smallest mass in the complete model. At A = 238 that is 94 protons. Uranium has 92, so the values for uranium differ a little.

Finally the **asymmetry term** and the **pairing term** were added. At A = 56 the lab showed B/A = 8.85 MeV, and the curve now runs close to the measured circles.`
  },
  why: {
    de: `Warum passt ein Tropfen? In größeren Kernen ist die Dichte im Inneren fast überall gleich. Doppelt so viele Nukleonen brauchen also doppelt so viel Volumen, wie bei Wasser. Der Radius wächst deshalb nur mit der dritten Wurzel aus A.

Zusammengehalten wird der Kern von der **starken Kernkraft**. Sie reicht nur bis zu den direkten Nachbarn. Jedes Nukleon im Inneren hat ungefähr gleich viele Nachbarn und bringt ungefähr gleich viel Bindung. So entsteht der Volumenterm, proportional zu A.

An der Oberfläche fehlen Nachbarn. Stell dir eine Menschenmenge vor, in der alle sich an den Händen halten: Wer am Rand steht, hat eine Hand frei. Der Abzug ist proportional zur Oberfläche, also zu A^(2/3). Je kleiner der Kern, desto größer ist der Anteil am Rand.

Die Protonen stoßen sich außerdem elektrisch ab. Diese Kraft reicht weit: **Jedes** Proton spürt **alle** anderen. Darum wächst dieser Abzug mit der Zahl der Protonenpaare, Z(Z−1)/2. Geteilt wird durch ∛A, weil die Protonen in größeren Kernen im Mittel weiter voneinander entfernt sind. Trotzdem wird der Abzug bei schweren Kernen groß.

Zwei Terme kann ein echter Wassertropfen nicht erklären, sie stammen aus der Quantenphysik. Protonen und Neutronen besetzen jeweils eigene Energiestufen. Hat eine Sorte viel mehr Teilchen, müssen diese auf höhere Stufen: Das ist der Asymmetrieterm. Außerdem bilden gleiche Teilchen gern Paare. Gerade Z und gerade N geben einen Zuschlag, ungerade Z und ungerade N einen Abzug.

Zusammen ergibt das eine Kurve mit einem Maximum. Bei leichten Kernen drückt vor allem die Oberfläche B/A nach unten, bei schweren vor allem die Abstoßung. Am höchsten liegt die Kurve bei A ≈ 60, in der Gegend von Eisen und Nickel. Verschmelzen leichte Kerne oder spaltet sich ein sehr schwerer, sind die Nukleonen danach meist fester gebunden, und Energie wird frei.`,
    zh: `为什么可以用液滴来比喻？在较大的原子核内部，密度几乎处处相同。所以核子数加倍，体积也加倍，和水一样。因此半径只随 A 的立方根增长。

把原子核束缚在一起的是**强核力**。它只能作用到紧邻的核子。内部的每个核子邻居数大致相同，提供的结合也大致相同。这就形成了与 A 成正比的体积项。

表面上的核子缺少邻居。想象一群手拉手的人：站在边上的人有一只手空着。扣除的部分与表面积成正比，也就是与 A^(2/3) 成正比。原子核越小，处在边缘的比例越大。

此外，质子之间还有电斥力。这种力作用范围很远：**每个**质子都能感受到**所有**其他质子。所以这一扣除随质子对的数目 Z(Z−1)/2 增长。同时还要除以 ∛A，因为在较大的原子核里，质子之间的平均距离更远。尽管如此，在重核中这一扣除仍然很大。

还有两项是真正的水滴无法解释的，它们来自量子物理。质子和中子各自占据自己的能级。如果某一种多出很多，多出的粒子只能去更高的能级：这就是不对称项。另外，同类粒子喜欢成对。Z 和 N 都是偶数时有一份额外的结合，都是奇数时则要扣掉一份。

这些项加在一起，就得到一条有最大值的曲线。轻核的 B/A 主要被表面项压低，重核主要被电斥力压低。曲线在 A ≈ 60 处最高，也就是铁和镍附近。轻核合并或极重的核分裂之后，核子通常结合得更牢，于是放出能量。`,
    en: `Why does a drop fit? In larger nuclei the density inside is almost the same everywhere. So twice as many nucleons need twice the volume, as with water. That is why the radius grows only with the cube root of A.

The nucleus is held together by the **strong nuclear force**. It reaches only the direct neighbours. Each nucleon inside has about the same number of neighbours and contributes about the same binding. This gives the volume term, proportional to A.

At the surface neighbours are missing. Picture a crowd in which everybody holds hands: whoever stands at the edge has one hand free. The deduction is proportional to the surface, that is, to A^(2/3). The smaller the nucleus, the larger the share at the edge.

The protons also repel each other electrically. This force reaches far: **every** proton feels **all** the others. So this deduction grows with the number of proton pairs, Z(Z−1)/2. It is divided by ∛A, because in larger nuclei the protons are on average farther apart. Even so, the deduction becomes large for heavy nuclei.

Two terms cannot be explained by a real water drop; they come from quantum physics. Protons and neutrons each fill their own energy levels. If one kind has many more particles, these must go to higher levels: that is the asymmetry term. Also, like particles tend to form pairs. Even Z and even N give a bonus, odd Z and odd N a deduction.

Together this gives a curve with a maximum. For light nuclei it is mainly the surface that pushes B/A down, for heavy ones mainly the repulsion. The curve is highest at A ≈ 60, around iron and nickel. When light nuclei merge or a very heavy one splits, the nucleons are usually more firmly bound afterwards, and energy is released.`
  },
  formula: {
    intro: {
      de: 'Man beginnt mit dem Volumenterm und korrigiert ihn Schritt für Schritt. Diese Formel heißt Weizsäcker-Formel.',
      zh: '先写出体积项，再一步步加以修正。这个公式叫做魏茨泽克公式。',
      en: 'You start with the volume term and correct it step by step. This is called the Weizsäcker formula.'
    },
    eq: 'B = a_V·A − a_S·A^(2/3) − a_C·Z(Z−1)/A^(1/3) − a_A·(N−Z)²/A ± δ',
    read: {
      de: 'Bindungsenergie gleich Volumenterm minus Oberflächenterm minus Coulombterm minus Asymmetrieterm, plus oder minus Paarungsterm.',
      zh: '结合能等于体积项减去表面项、库仑项和不对称项，再加上或减去对能项。',
      en: 'Binding energy equals volume term minus surface term, minus Coulomb term, minus asymmetry term, plus or minus pairing term.'
    },
    symbols: [
      ['A, Z, N', { de: 'Zahl der Nukleonen, Protonen und Neutronen; A = Z + N', zh: '核子数、质子数和中子数；A = Z + N', en: 'number of nucleons, protons and neutrons; A = Z + N' }],
      ['a_V, a_S', { de: '15,75 MeV und 17,8 MeV', zh: '15.75 MeV 和 17.8 MeV', en: '15.75 MeV and 17.8 MeV' }],
      ['a_C, a_A', { de: '0,711 MeV und 23,7 MeV', zh: '0.711 MeV 和 23.7 MeV', en: '0.711 MeV and 23.7 MeV' }],
      ['δ', { de: 'δ = 11,18 MeV / √A; plus bei gg-Kernen (Z und N gerade), minus bei uu-Kernen (beide ungerade), sonst 0', zh: 'δ = 11.18 MeV / √A；偶偶核（Z、N 都是偶数）取正，奇奇核（都是奇数）取负，其他情况为 0', en: 'δ = 11.18 MeV / √A; plus for even-even nuclei (Z and N even), minus for odd-odd nuclei (both odd), otherwise 0' }]
    ],
    example: {
      de: `Eisen-56 hat Z = 26 und N = 30, beide gerade.

Volumenterm: 15,75 · 56 = 882,0 MeV
Oberflächenterm: 17,8 · 56^(2/3) = 260,5 MeV
Coulombterm: 0,711 · 26 · 25 / ∛56 = 120,8 MeV
Asymmetrieterm: 23,7 · 4² / 56 = 6,8 MeV
Paarungsterm: 11,18 / √56 = 1,5 MeV

B = 882,0 − 260,5 − 120,8 − 6,8 + 1,5 = **495,4 MeV**

B/A = 495,4 MeV / 56 = **8,85 MeV**. Gemessen sind 8,79 MeV.`,
      zh: `铁-56 的 Z = 26，N = 30，都是偶数。

体积项：15.75 × 56 = 882.0 MeV
表面项：17.8 × 56^(2/3) = 260.5 MeV
库仑项：0.711 × 26 × 25 / ∛56 = 120.8 MeV
不对称项：23.7 × 4² / 56 = 6.8 MeV
对能项：11.18 / √56 = 1.5 MeV

B = 882.0 − 260.5 − 120.8 − 6.8 + 1.5 = **495.4 MeV**

B/A = 495.4 MeV / 56 = **8.85 MeV**。实测值是 8.79 MeV。`,
      en: `Iron-56 has Z = 26 and N = 30, both even.

Volume term: 15.75 · 56 = 882.0 MeV
Surface term: 17.8 · 56^(2/3) = 260.5 MeV
Coulomb term: 0.711 · 26 · 25 / ∛56 = 120.8 MeV
Asymmetry term: 23.7 · 4² / 56 = 6.8 MeV
Pairing term: 11.18 / √56 = 1.5 MeV

B = 882.0 − 260.5 − 120.8 − 6.8 + 1.5 = **495.4 MeV**

B/A = 495.4 MeV / 56 = **8.85 MeV**. The measured value is 8.79 MeV.`
    },
    deeper: {
      de: 'Auch die Größe folgt aus der gleichen Dichte: Das Volumen (4/3)·π·R³ ist proportional zu A, also R ≈ 1,2 fm · ∛A (1 fm = 10⁻¹⁵ m). Die Oberfläche 4·π·R² wächst dann wie A^(2/3). Für Eisen-56 ergibt sich R ≈ 4,6 fm. Die fünf Konstanten folgen nicht aus dem Bild des Tropfens allein: Man passt sie an gemessene Kernmassen an.',
      zh: '大小同样可以由密度相同推出：体积 (4/3)·π·R³ 与 A 成正比，所以 R ≈ 1.2 fm · ∛A（1 fm = 10⁻¹⁵ m）。表面积 4·π·R² 就按 A^(2/3) 增长。铁-56 的 R ≈ 4.6 fm。五个常数并不能单从液滴图像推出：它们是根据实测的原子核质量拟合得到的。',
      en: 'The size, too, follows from the constant density: the volume (4/3)·π·R³ is proportional to A, so R ≈ 1.2 fm · ∛A (1 fm = 10⁻¹⁵ m). The surface 4·π·R² then grows like A^(2/3). For iron-56 this gives R ≈ 4.6 fm. The five constants do not follow from the drop picture alone: they are fitted to measured nuclear masses.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Bei großen Kernen ist der Oberflächenterm kleiner.“', zh: '“大原子核的表面项更小。”', en: '"Large nuclei have a smaller surface term."' },
      fix: {
        de: 'Der ganze Term wächst mit A: etwa 131 MeV bei A = 20, etwa 609 MeV bei A = 200. Kleiner wird nur der Abzug **pro Nukleon**, a_S / ∛A.',
        zh: '整个表面项随 A 增大：A = 20 时约 131 MeV，A = 200 时约 609 MeV。变小的只是**每个核子**分摊的扣除量 a_S / ∛A。',
        en: 'The whole term grows with A: about 131 MeV at A = 20, about 609 MeV at A = 200. Only the deduction **per nucleon**, a_S / ∛A, gets smaller.'
      }
    },
    {
      claim: { de: '„Jedes Proton stößt nur seine Nachbarn ab.“', zh: '“每个质子只排斥它的邻居。”', en: '"Each proton repels only its neighbours."' },
      fix: {
        de: 'So kurz reicht nur die Kernkraft. Die elektrische Abstoßung wirkt zwischen allen Protonen, auch zwischen gegenüberliegenden Seiten des Kerns.',
        zh: '作用距离这么短的只有核力。电斥力存在于所有质子之间，位于原子核两端的质子也互相排斥。',
        en: 'Only the nuclear force has such a short range. The electric repulsion acts between all protons, even between opposite sides of the nucleus.'
      }
    },
    {
      claim: { de: '„Doppelt so viele Nukleonen ergeben den doppelten Radius.“', zh: '“核子数加倍，半径就加倍。”', en: '"Twice as many nucleons give twice the radius."' },
      fix: {
        de: 'Doppelt wird das Volumen. Der Radius wächst nur um den Faktor ∛2 ≈ 1,26.',
        zh: '加倍的是体积。半径只增大到 ∛2 ≈ 1.26 倍。',
        en: 'It is the volume that doubles. The radius grows only by the factor ∛2 ≈ 1.26.'
      }
    },
    {
      claim: { de: '„Die Formel gilt für jeden Kern gleich gut.“', zh: '“这个公式对任何原子核都同样准确。”', en: '"The formula works equally well for every nucleus."' },
      fix: {
        de: 'Für He-4 liefert sie nur 5,71 MeV pro Nukleon, gemessen sind 7,07 MeV. Sie behandelt den Kern als gleichmäßigen Tropfen und kennt keine Schalen: Kerne mit bestimmten „magischen“ Zahlen von Protonen oder Neutronen sind fester gebunden, als man aus dem Modell erwartet.',
        zh: '对 He-4，公式只给出每个核子 5.71 MeV，而实测值是 7.07 MeV。它把原子核当作均匀的液滴，不考虑壳层结构：质子数或中子数为某些“幻数”的原子核，结合得比模型预期的更牢。',
        en: 'For He-4 it gives only 5.71 MeV per nucleon, while 7.07 MeV is measured. It treats the nucleus as a uniform drop and knows no shells: nuclei with certain "magic" numbers of protons or neutrons are more firmly bound than the model suggests.'
      }
    }
  ],
  life: {
    de: `**Zerstäuber:** Eine Sprühflasche teilt Flüssigkeit in feine Tröpfchen. Zusammen haben sie viel mehr Oberfläche als vorher, deshalb verdunstet die Flüssigkeit schneller. Es ist dieselbe Geometrie wie beim Kern: Kleine Tropfen haben einen großen Randanteil.

**Kernspaltung:** Lise Meitner und Otto Frisch erklärten sie mit dem Tropfenbild: Ein schwerer Kern verformt sich, schnürt sich ein und teilt sich. Im Kernkraftwerk geschieht das zum Beispiel mit U-235: Fängt es ein Neutron ein, spaltet es sich meistens.

Im nächsten Thema, **Der Rutherford-Versuch: Wie groß ist der Atomkern?**, erfährst du, wie man mit fliegenden Teilchen die Größe eines Kerns untersucht.`,
    zh: `**喷雾器：** 喷雾瓶把液体分成细小的液滴。它们的总表面积比原来大得多，所以液体蒸发得更快。这和原子核是同样的几何关系：小液滴处在边缘的比例大。

**核裂变：** 莉泽·迈特纳和奥托·弗里施用液滴图像解释了裂变：重原子核发生形变，中间收缩成细颈，然后分成两半。在核电站里，例如 U-235 俘获一个中子后，多数情况下会这样裂开。

在下一个主题**卢瑟福实验：原子核有多大？**里，你会了解怎样用飞行的粒子来探测原子核的大小。`,
    en: `**Atomisers:** a spray bottle breaks a liquid into fine droplets. Together they have far more surface than before, so the liquid evaporates faster. It is the same geometry as with the nucleus: small drops have a large share at the edge.

**Nuclear fission:** Lise Meitner and Otto Frisch explained it with the drop picture: a heavy nucleus deforms, forms a neck and splits. In a nuclear power station this happens, for example, to U-235: when it captures a neutron, it usually splits.

In the next topic, **The Rutherford experiment: how big is the nucleus?**, you will learn how flying particles are used to probe the size of a nucleus.`
  },
  quiz: [
    {
      q: { de: 'Der Oberflächenabzug pro Nukleon ist a_S / ∛A. Bei A = 8 sind das 8,9 MeV. Wie viel sind es bei A = 64?', zh: '每个核子的表面扣除量是 a_S / ∛A。A = 8 时为 8.9 MeV。A = 64 时是多少？', en: 'The surface deduction per nucleon is a_S / ∛A. At A = 8 it is 8.9 MeV. How much is it at A = 64?' },
      options: [
        { de: '4,45 MeV', zh: '4.45 MeV', en: '4.45 MeV' },
        { de: '8,9 MeV', zh: '8.9 MeV', en: '8.9 MeV' },
        { de: '1,11 MeV', zh: '1.11 MeV', en: '1.11 MeV' }
      ],
      answer: 0,
      explain: { de: '∛8 = 2 und ∛64 = 4. Die Wurzel ist doppelt so groß, der Abzug also halb so groß: 4,45 MeV. Wer durch den Faktor 8 teilt, vergisst die dritte Wurzel.', zh: '∛8 = 2，∛64 = 4。立方根变为两倍，扣除量就减半：4.45 MeV。直接除以 8 就是忘了开立方根。', en: '∛8 = 2 and ∛64 = 4. The root is twice as large, so the deduction is half: 4.45 MeV. Dividing by the factor 8 forgets the cube root.' }
    },
    {
      q: { de: 'Zwei gedachte Kerne haben dasselbe A, aber 10 bzw. 20 Protonen. Wie viel Mal so groß ist der Coulombterm beim zweiten?', zh: '两个假想的原子核 A 相同，质子数分别是 10 和 20。第二个的库仑项是第一个的多少倍？', en: 'Two imagined nuclei have the same A, but 10 and 20 protons. How many times as large is the Coulomb term of the second?' },
      options: [
        { de: 'etwa 4,2-mal', zh: '约 4.2 倍', en: 'about 4.2 times' },
        { de: 'genau 2-mal', zh: '正好 2 倍', en: 'exactly 2 times' },
        { de: 'genau 8-mal', zh: '正好 8 倍', en: 'exactly 8 times' }
      ],
      answer: 0,
      explain: { de: 'Der Term ist proportional zu Z(Z−1): 20 · 19 = 380 und 10 · 9 = 90. Es ist 380 / 90 ≈ 4,2, denn jedes Proton stößt jedes andere ab.', zh: '该项与 Z(Z−1) 成正比：20 × 19 = 380，10 × 9 = 90。380 / 90 ≈ 4.2，因为每个质子都排斥其他所有质子。', en: 'The term is proportional to Z(Z−1): 20 · 19 = 380 and 10 · 9 = 90. So 380 / 90 ≈ 4.2, because every proton repels every other one.' }
    },
    {
      q: { de: 'Ein Kern hat 10 Protonen und 10 Neutronen. Welcher Term der Formel ist dann genau null?', zh: '某原子核有 10 个质子和 10 个中子。公式中哪一项恰好为零？', en: 'A nucleus has 10 protons and 10 neutrons. Which term of the formula is then exactly zero?' },
      options: [
        { de: 'der Asymmetrieterm', zh: '不对称项', en: 'the asymmetry term' },
        { de: 'der Coulombterm', zh: '库仑项', en: 'the Coulomb term' },
        { de: 'der Oberflächenterm', zh: '表面项', en: 'the surface term' }
      ],
      answer: 0,
      explain: { de: 'Im Asymmetrieterm steht (N−Z)², und das ist bei N = Z null. Die Protonen stoßen sich trotzdem ab, und eine Oberfläche hat der Kern auch.', zh: '不对称项里有 (N−Z)²，当 N = Z 时它等于零。但质子仍然互相排斥，原子核也仍然有表面。', en: 'The asymmetry term contains (N−Z)², which is zero for N = Z. The protons still repel each other, and the nucleus still has a surface.' }
    }
  ],
  ledger: [
    { v: 15.75, calc: () => 15.75, note: 'a_V; B/A with volume term only' },
    { v: 8, calc: () => 8, note: 'measured B/A about 8 MeV; also A = 8 in quiz' },
    { v: 20, calc: () => 20, note: 'A = 20 / Z = 20' },
    { v: 200, calc: () => 200, note: 'A = 200' },
    { v: 95, calc: () => 95, note: 'surface share A=20 (sim lattice)' },
    { v: 61, calc: () => 61, note: 'surface share A=200 (sim lattice)' },
    { v: 9.19, calc: () => 15.75 - 17.8 / Math.cbrt(20), note: 'B/A V+S, A=20' },
    { v: 12.71, calc: () => 15.75 - 17.8 / Math.cbrt(200), note: 'B/A V+S, A=200' },
    { v: 238, calc: () => 238, note: 'A' },
    { v: 12.88, calc: () => 15.75 - 17.8 / Math.cbrt(238), note: 'B/A V+S, A=238' },
    { v: 8.66, calc: () => 15.75 - 17.8 / Math.cbrt(238) - 0.711 * 94 * 93 / Math.cbrt(238) / 238, note: 'B/A V+S+C, A=238, Z=94' },
    { v: 94, calc: () => 94, note: 'model Z at A=238 (zValley)' },
    { v: 92, calc: () => 92, note: 'Z of uranium' },
    { v: 56, calc: () => 56, note: 'A of iron' },
    { v: 8.85, calc: () => (15.75 * 56 - 17.8 * 56 ** (2 / 3) - 0.711 * 26 * 25 / Math.cbrt(56) - 23.7 * 16 / 56 + 11.18 / Math.sqrt(56)) / 56, note: 'B/A full, A=56' },
    { v: 17.8, calc: () => 17.8, note: 'a_S' },
    { v: 0.711, calc: () => 0.711, note: 'a_C' },
    { v: 23.7, calc: () => 23.7, note: 'a_A' },
    { v: 11.18, calc: () => 11.18, note: 'a_P' },
    { v: 26, calc: () => 26, note: 'Z iron' },
    { v: 30, calc: () => 30, note: 'N iron' },
    { v: 882.0, calc: () => 15.75 * 56, note: 'volume term' },
    { v: 260.5, calc: () => 17.8 * 56 ** (2 / 3), note: 'surface term' },
    { v: 120.8, calc: () => 0.711 * 26 * 25 / Math.cbrt(56), note: 'Coulomb term' },
    { v: 25, calc: () => 26 - 1, note: 'Z-1' },
    { v: 4, calc: () => 30 - 26, note: 'N-Z; cube root of 64' },
    { v: 6.8, calc: () => 23.7 * 16 / 56, note: 'asymmetry term' },
    { v: 1.5, calc: () => 11.18 / Math.sqrt(56), note: 'pairing term' },
    { v: 495.4, calc: () => 15.75 * 56 - 17.8 * 56 ** (2 / 3) - 0.711 * 26 * 25 / Math.cbrt(56) - 23.7 * 16 / 56 + 11.18 / Math.sqrt(56), note: 'B Fe-56' },
    { v: 8.79, calc: () => (26 * 1.00782503 + 30 * 1.00866492 - 55.9349375) * 931.494 / 56, note: 'measured Fe-56' },
    { v: 1.2, calc: () => 1.2, note: 'r0 in fm' },
    { v: 4.6, calc: () => 1.2 * Math.cbrt(56), note: 'R Fe-56' },
    { v: 131, calc: () => 17.8 * 20 ** (2 / 3), note: 'surface term A=20' },
    { v: 609, calc: () => 17.8 * 200 ** (2 / 3), note: 'surface term A=200' },
    { v: 1.26, calc: () => Math.cbrt(2), note: 'cube root of 2' },
    { v: 5.71, calc: () => (15.75 * 4 - 17.8 * 4 ** (2 / 3) - 0.711 * 2 / Math.cbrt(4) + 11.18 / 2) / 4, note: 'model B/A He-4' },
    { v: 7.07, calc: () => (2 * 1.00782503 + 2 * 1.00866492 - 4.00260325) * 931.494 / 4, note: 'measured He-4' },
    { v: 8.9, calc: () => 17.8 / 2, note: 'quiz: surface per nucleon A=8' },
    { v: 64, calc: () => 64, note: 'quiz A' },
    { v: 4.45, calc: () => 17.8 / 4, note: 'quiz answer' },
    { v: 1.11, calc: () => 8.9 / 8, note: 'quiz wrong option' },
    { v: 10, calc: () => 10, note: 'quiz Z' },
    { v: 19, calc: () => 19, note: 'Z-1' },
    { v: 9, calc: () => 9, note: 'Z-1' },
    { v: 380, calc: () => 20 * 19, note: 'Z(Z-1)' },
    { v: 90, calc: () => 10 * 9, note: 'Z(Z-1)' },
    { v: 4.2, calc: () => 380 / 90, note: 'ratio' },
    { v: 60, calc: () => 60, note: 'maximum of B/A near A = 60 (model: 58)' },
    { v: 235, calc: () => 235, note: 'mass number U-235' }
  ]
});
