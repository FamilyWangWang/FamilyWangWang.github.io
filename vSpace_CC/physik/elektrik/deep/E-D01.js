/* E-D01 · Wissen: Ladung und elektrisches Feld / 电荷与电场 / Charge and electric field */
Lab.deep({
  id: 'E-D01',
  lead: {
    de: '[[ladung|Elektrische Ladung]] ist die Ursache elektrischer Kräfte: Gleichnamige Ladungen stoßen sich ab, ungleichnamige ziehen sich an. Der Raum um eine Ladung, in dem solche Kräfte wirken, ist ein [[elektrisches_feld]]. Seine Stärke misst man mit der [[feldstaerke|elektrischen Feldstärke]] **E = F / q**; für eine Punktladung gilt **E = k · Q / r²**.',
    zh: '[[ladung]]是电力的来源：同种电荷相互排斥，异种电荷相互吸引。电荷周围存在这种力的空间就是[[elektrisches_feld]]。电场的强弱用[[feldstaerke]] **E = F / q** 来衡量；对点电荷有 **E = k · Q / r²**。',
    en: '[[ladung|Electric charge]] is the source of electric forces: like charges repel, unlike charges attract. The space around a charge in which such forces act is an [[elektrisches_feld]]. Its strength is measured by the [[feldstaerke]] **E = F / q**; for a point charge **E = k · Q / r²**.'
  },
  seen: {
    de: `In der Schale saß in der Mitte eine Elektrode mit der Ladung +Q = +10 nC. Die Grießkörner im Rizinusöl haben sich zu Ketten ausgerichtet; diese Ketten zeigen die [[e_feldlinien|elektrischen Feldlinien]]: An jeder Stelle läuft die Kette in die Richtung, in die eine kleine positive Ladung dort gedrückt würde.

Dann hast du eine Probeladung q = +1 nC herumgezogen und gemessen. Das Programm zeigt F und daraus E = F / q. Du hast bei drei Abständen gemessen:

<table><tr><th>r</th><th>E</th><th>E · r²</th></tr><tr><td>5 cm</td><td>35,95 kV/m</td><td>89,9 V·m</td></tr><tr><td>10 cm</td><td>8,99 kV/m</td><td>89,9 V·m</td></tr><tr><td>15 cm</td><td>3,99 kV/m</td><td>89,9 V·m</td></tr></table>

Bei doppeltem Abstand blieb nur ein Viertel von E, bei dreifachem ein Neuntel. Deshalb ist das Produkt E · r² immer gleich. Der Pfeil der Probeladung zeigte stets von +Q weg. Bei −Q zeigte er zur Ladung hin.

Bei zwei gleichen Ladungen +Q (bei x = −8 cm und x = +8 cm) hast du genau in der Mitte E ≈ 0 gefunden: Beide Kräfte sind dort gleich groß und entgegengesetzt. Zwischen den zwei Metallplatten (Abstand d = 8 cm, Spannung U = 2 kV) war E im mittleren Bereich überall gleich groß, etwa 25 kV/m, und der Pfeil zeigte immer gleich von der Plus- zur Minusplatte.`,
    zh: `盘子中央有一个电极，带电荷 +Q = +10 nC。蓖麻油里的粗面粉颗粒排成了一条条链，这些链显示的就是[[e_feldlinien]]：在每一点上，链的走向就是一个小的正电荷在那里被推动的方向。

然后你拖动试探电荷 q = +1 nC 来测量。程序显示 F，并由此算出 E = F / q。你在三个距离上做了测量：

<table><tr><th>r</th><th>E</th><th>E · r²</th></tr><tr><td>5 cm</td><td>35.95 kV/m</td><td>89.9 V·m</td></tr><tr><td>10 cm</td><td>8.99 kV/m</td><td>89.9 V·m</td></tr><tr><td>15 cm</td><td>3.99 kV/m</td><td>89.9 V·m</td></tr></table>

距离加倍时，E 只剩四分之一；距离变为三倍时，只剩九分之一。所以乘积 E · r² 总是相同。试探电荷的箭头始终背离 +Q。对 −Q 则指向该电荷。

对两个相同的电荷 +Q（位于 x = −8 cm 和 x = +8 cm），你在正中间找到了 E ≈ 0：那里两个力大小相等、方向相反。在两块金属板之间（间距 d = 8 cm，电压 U = 2 kV），中间区域各处的 E 都一样大，约 25 kV/m，箭头也总是从正极板指向负极板。`,
    en: `In the dish an electrode with the charge +Q = +10 nC sat in the middle. The semolina grains in the castor oil lined up into chains; these chains show the [[e_feldlinien]]: at every point the chain runs in the direction in which a small positive charge would be pushed there.

Then you dragged a test charge q = +1 nC around and measured. The program shows F and from it E = F / q. You measured at three distances:

<table><tr><th>r</th><th>E</th><th>E · r²</th></tr><tr><td>5 cm</td><td>35.95 kV/m</td><td>89.9 V·m</td></tr><tr><td>10 cm</td><td>8.99 kV/m</td><td>89.9 V·m</td></tr><tr><td>15 cm</td><td>3.99 kV/m</td><td>89.9 V·m</td></tr></table>

At twice the distance only a quarter of E was left, at three times the distance one ninth. That is why the product E · r² is always the same. The arrow of the test charge always pointed away from +Q. With −Q it pointed towards the charge.

With two equal charges +Q (at x = −8 cm and x = +8 cm) you found E ≈ 0 exactly in the middle: there the two forces are equal and opposite. Between the two metal plates (distance d = 8 cm, voltage U = 2 kV) E was the same everywhere in the middle region, about 25 kV/m, and the arrow always pointed the same way, from the plus to the minus plate.`
  },
  why: {
    de: `Man kann ein Feld nicht sehen, aber man kann es messen: Man hält eine kleine Probeladung q an eine Stelle und misst die Kraft F auf sie. Der Quotient E = F / q gehört dann zur Stelle, nicht zur Probeladung. Verdoppelst du q, verdoppelt sich auch F, und E bleibt gleich. Damit die Probeladung das Feld nicht selbst verändert, wählt man sie klein.

E ist ein **Vektor**: Er hat einen Betrag und eine Richtung. Als Richtung legt man fest: die Richtung der Kraft auf eine **positive** Probeladung. Darum beginnen Feldlinien bei positiven und enden bei negativen Ladungen. Auf eine negative Ladung wirkt die Kraft entgegengesetzt zu E.

Warum 1 / r²? Eine Punktladung wirkt nach allen Seiten gleich. Denk dir um die Ladung eine Kugel mit dem Radius r: Ihre Oberfläche wächst mit r². Dieselbe „Wirkung“ verteilt sich auf eine r²-mal größere Fläche, also ist sie pro Fläche nur noch 1 / r² so stark. Das ist eine Veranschaulichung; die Messung hat das Gesetz bestätigt: E · r² blieb gleich.

Feldlinien: Ihre Richtung ist an jeder Stelle die Richtung von E; deshalb können sie sich nicht kreuzen. Wo sie dicht liegen, ist E groß, wo sie weit auseinander liegen, ist E klein – so wie bei der Punktladung die Linien nach außen auseinanderlaufen und E mit 1 / r² abnimmt.

Mehrere Ladungen: Ihre Felder addieren sich wie Kräfte, also als Vektoren. Bei zwei gleichen Ladungen +Q zeigen die beiden Beiträge in der Mitte in entgegengesetzte Richtungen und heben sich auf. Mit den Pfeilen gerechnet: Beträge gleich, Richtungen entgegengesetzt, Summe null.

Zwischen zwei großen parallelen Platten ist es einfacher: Das Feld ist im mittleren Bereich [[homogenes_feld|homogen]], denn die Platten sind im Vergleich zum Abstand groß. Dann ist E überall gleich, und man kann es aus Spannung und Abstand berechnen.`,
    zh: `电场看不见，但可以测量：在某一点放一个小的试探电荷 q，测量它受的力 F。比值 E = F / q 属于这一点，而不属于试探电荷。把 q 加倍，F 也加倍，E 不变。为了不让试探电荷自己改变电场，要取得小。

E 是**矢量**：有大小，也有方向。方向规定为**正**试探电荷所受力的方向。所以电场线从正电荷出发，终止于负电荷。负电荷受的力与 E 的方向相反。

为什么是 1 / r²？点电荷向各个方向的作用都一样。设想以电荷为中心作一个半径为 r 的球：球面积按 r² 增长。同样的“作用”分摊到大 r² 倍的面积上，每单位面积就只有 1 / r²。这只是一个形象的说明；真正确认定律的是测量：E · r² 保持不变。

电场线：每一点上电场线的方向就是 E 的方向，所以电场线不会相交。电场线密的地方 E 大，稀疏的地方 E 小——正如点电荷的电场线向外散开，E 按 1 / r² 减小。

几个电荷：它们的电场像力一样相加，即按矢量相加。对两个相同的电荷 +Q，在正中间两个贡献方向相反，相互抵消。用箭头来算：大小相等，方向相反，和为零。

在两块大的平行板之间更简单：中间区域的电场是[[homogenes_feld|匀强电场]]，因为与间距相比，极板很大。于是各处 E 相同，可以由电压和间距算出。`,
    en: `You cannot see a field, but you can measure it: hold a small test charge q at a point and measure the force F on it. The quotient E = F / q belongs to the point, not to the test charge. If you double q, F doubles too and E stays the same. So that the test charge does not change the field itself, it is chosen small.

E is a **vector**: it has a magnitude and a direction. By convention the direction is that of the force on a **positive** test charge. That is why field lines start on positive and end on negative charges. On a negative charge the force acts opposite to E.

Why 1 / r²? A point charge acts equally in all directions. Imagine a sphere of radius r around the charge: its surface grows with r². The same "effect" is spread over a surface r² times as large, so per area it is only 1 / r² as strong. That is an illustration; what confirmed the law was the measurement: E · r² stayed the same.

Field lines: at every point their direction is the direction of E, so they cannot cross. Where they are close together E is large, where they are far apart E is small – just as the lines of a point charge spread out and E falls off as 1 / r².

Several charges: their fields add up like forces, that is, as vectors. With two equal charges +Q the two contributions in the middle point in opposite directions and cancel. In arrows: equal magnitudes, opposite directions, sum zero.

Between two large parallel plates it is simpler: in the middle region the field is [[homogenes_feld|homogeneous]], because the plates are large compared with their distance. Then E is the same everywhere, and you can work it out from voltage and distance.`
  },
  formula: {
    intro: {
      de: 'Zwei Formeln reichen für alles in dieser Lektion: eine für die Punktladung ([[coulomb_gesetz]]) und eine für das Feld zwischen Platten.',
      zh: '这一课的内容用两个公式就够了：一个用于点电荷（[[coulomb_gesetz]]），一个用于平行板之间的电场。',
      en: 'Two formulas are enough for everything in this lesson: one for the point charge ([[coulomb_gesetz]]) and one for the field between plates.'
    },
    eq: 'E = F / q;  E = k · Q / r²;  F = k · Q · q / r²;  E = U / d',
    read: {
      de: 'E gleich Kraft durch Probeladung. E gleich k mal Q durch r Quadrat. Kraft gleich k mal Q mal q durch r Quadrat. E gleich Spannung durch Plattenabstand.',
      zh: 'E 等于力除以试探电荷。E 等于 k 乘 Q 除以 r 的平方。力等于 k 乘 Q 乘 q 除以 r 的平方。E 等于电压除以板间距。',
      en: 'E equals force over test charge. E equals k times Q over r squared. Force equals k times Q times q over r squared. E equals voltage over plate distance.'
    },
    symbols: [
      ['E', { de: 'Feldstärke in N/C = V/m', zh: '电场强度，单位 N/C = V/m', en: 'field strength in N/C = V/m' }],
      ['F', { de: 'Kraft auf die Probeladung in Newton (N)', zh: '试探电荷所受的力，单位牛顿（N）', en: 'force on the test charge in newtons (N)' }],
      ['q', { de: 'Probeladung in Coulomb (C)', zh: '试探电荷，单位库仑（C）', en: 'test charge in coulombs (C)' }],
      ['Q', { de: 'felderzeugende Punktladung in Coulomb (C)', zh: '产生电场的点电荷，单位库仑（C）', en: 'point charge producing the field, in coulombs (C)' }],
      ['r', { de: 'Abstand von der Punktladung in Metern (m)', zh: '到点电荷的距离，单位米（m）', en: 'distance from the point charge in metres (m)' }],
      ['k', { de: 'Konstante, k = 1/(4π·ε₀) ≈ 8,99 · 10⁹ N·m²/C² (ε₀ ist die elektrische Feldkonstante)', zh: '常量，k = 1/(4π·ε₀) ≈ 8.99 × 10⁹ N·m²/C²（ε₀ 是电场常量，即真空电容率）', en: 'constant, k = 1/(4π·ε₀) ≈ 8.99 × 10⁹ N·m²/C² (ε₀ is the electric field constant)' }],
      ['U', { de: 'Spannung zwischen den Platten in Volt (V)', zh: '两板间的电压，单位伏特（V）', en: 'voltage between the plates in volts (V)' }],
      ['d', { de: 'Plattenabstand in Metern (m)', zh: '板间距，单位米（m）', en: 'plate distance in metres (m)' }]
    ],
    example: {
      de: `Punktladung, r = 5 cm = 0,05 m, Q = 10 nC = 10 · 10⁻⁹ C:

E = k · Q / r² = 8,99 · 10⁹ N·m²/C² · 10 · 10⁻⁹ C / (0,05 m)² = 89,9 N·m²/C / 0,0025 m² ≈ 35,95 · 10³ N/C = **35,95 kV/m**.

Die Kraft auf die Probeladung q = 1 nC: F = E · q = 35,95 · 10³ N/C · 10⁻⁹ C ≈ 3,6 · 10⁻⁵ N, also etwa 36 µN – eine winzige Kraft.

Dreifacher Abstand, r = 15 cm: E = 89,9 / 0,0225 ≈ **3,99 kV/m**, also genau (1/3)² = 1/9 von 35,95 kV/m.

Platten: E = U / d = 2000 V / 0,08 m = **25 000 V/m = 25 kV/m**. Halbierst du den Abstand bei gleicher Spannung, verdoppelt sich E.`,
      zh: `点电荷，r = 5 cm = 0.05 m，Q = 10 nC = 10 × 10⁻⁹ C：

E = k · Q / r² = 8.99 × 10⁹ N·m²/C² × 10 × 10⁻⁹ C / (0.05 m)² = 89.9 N·m²/C / 0.0025 m² ≈ 35.95 × 10³ N/C = **35.95 kV/m**。

试探电荷 q = 1 nC 受的力：F = E · q = 35.95 × 10³ N/C × 10⁻⁹ C ≈ 3.6 × 10⁻⁵ N，约 36 µN——一个很小的力。

距离变为三倍，r = 15 cm：E = 89.9 / 0.0225 ≈ **3.99 kV/m**，正好是 35.95 kV/m 的 (1/3)² = 1/9。

平行板：E = U / d = 2000 V / 0.08 m = **25 000 V/m = 25 kV/m**。电压不变、间距减半，E 就加倍。`,
      en: `Point charge, r = 5 cm = 0.05 m, Q = 10 nC = 10 × 10⁻⁹ C:

E = k · Q / r² = 8.99 × 10⁹ N·m²/C² × 10 × 10⁻⁹ C / (0.05 m)² = 89.9 N·m²/C / 0.0025 m² ≈ 35.95 × 10³ N/C = **35.95 kV/m**.

The force on the test charge q = 1 nC: F = E · q = 35.95 × 10³ N/C × 10⁻⁹ C ≈ 3.6 × 10⁻⁵ N, so about 36 µN – a tiny force.

Three times the distance, r = 15 cm: E = 89.9 / 0.0225 ≈ **3.99 kV/m**, exactly (1/3)² = 1/9 of 35.95 kV/m.

Plates: E = U / d = 2000 V / 0.08 m = **25,000 V/m = 25 kV/m**. If you halve the distance at the same voltage, E doubles.`
    },
    deeper: {
      de: 'Warum ist E = U / d? Wandert eine Ladung q im homogenen Feld um die Strecke d von einer Platte zur anderen, leistet die Kraft F = E · q die Arbeit W = E · q · d. Die Spannung ist Arbeit pro Ladung: U = W / q = E · d. Umgestellt: E = U / d. Das gilt nur im homogenen Feld, nicht für eine Punktladung.',
      zh: '为什么 E = U / d？电荷 q 在匀强电场中从一块板移到另一块板，走过距离 d，力 F = E · q 做的功为 W = E · q · d。电压是单位电荷所做的功：U = W / q = E · d。变形得 E = U / d。这只在匀强电场中成立，对点电荷不成立。',
      en: 'Why E = U / d? If a charge q moves through the distance d from one plate to the other in a homogeneous field, the force F = E · q does the work W = E · q · d. Voltage is work per charge: U = W / q = E · d. Rearranged: E = U / d. This holds only in a homogeneous field, not for a point charge.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Feldstärke hängt von der Probeladung ab: Mit größerem q ist E größer.“', zh: '“电场强度取决于试探电荷：q 越大，E 越大。”', en: '"The field strength depends on the test charge: a bigger q means a bigger E."' },
      fix: {
        de: 'Mit größerem q wächst die Kraft F, aber E = F / q bleibt gleich. E gehört zum Feld, also zur Stelle und zur felderzeugenden Ladung Q – nicht zur Probeladung.',
        zh: 'q 越大，力 F 越大，但 E = F / q 不变。E 属于电场，即取决于位置和产生电场的电荷 Q，而不取决于试探电荷。',
        en: 'With a bigger q the force F grows, but E = F / q stays the same. E belongs to the field, that is, to the point and to the charge Q producing it – not to the test charge.'
      }
    },
    {
      claim: { de: '„Doppelter Abstand heißt halbe Kraft.“', zh: '“距离加倍，力就减半。”', en: '"Twice the distance means half the force."' },
      fix: {
        de: 'Bei einer Punktladung gilt 1 / r²: doppelter Abstand – ein Viertel, dreifacher Abstand – ein Neuntel. Deine Messung zeigt es: 35,95 kV/m, 8,99 kV/m, 3,99 kV/m.',
        zh: '对点电荷是 1 / r²：距离加倍，变为四分之一；距离变为三倍，变为九分之一。你的测量证明了这一点：35.95 kV/m、8.99 kV/m、3.99 kV/m。',
        en: 'For a point charge it is 1 / r²: twice the distance – a quarter, three times the distance – one ninth. Your measurement shows it: 35.95 kV/m, 8.99 kV/m, 3.99 kV/m.'
      }
    },
    {
      claim: { de: '„In der Mitte zwischen zwei gleichen Ladungen ist kein Feld, weil dort keine Ladung ist.“', zh: '“两个相同电荷的正中间没有电场，因为那里没有电荷。”', en: '"In the middle between two equal charges there is no field, because there is no charge there."' },
      fix: {
        de: 'Feld gibt es überall um die Ladungen. In der Mitte ist E = 0, weil sich die beiden Beiträge aufheben – nicht, weil nichts da wäre. Schon wenig daneben ist E wieder da, wie du gemessen hast.',
        zh: '电荷周围到处都有电场。正中间 E = 0，是因为两个贡献相互抵消，而不是因为什么都没有。稍微偏离一点，E 又出现了，你的测量就是这样。',
        en: 'There is a field everywhere around the charges. In the middle E = 0 because the two contributions cancel – not because nothing is there. A little to the side E is back, as you measured.'
      }
    },
    {
      claim: { de: '„Die Feldlinien sind die Bahnen, auf denen die Ladungen fliegen.“', zh: '“电场线就是电荷运动的轨迹。”', en: '"Field lines are the paths on which charges fly."' },
      fix: {
        de: 'Eine Feldlinie zeigt an jeder Stelle die Richtung der Kraft, nicht der Bewegung. Eine positive Ladung, die losgelassen wird, beginnt zwar in Feldlinienrichtung zu beschleunigen (eine negative entgegengesetzt), ihre Bahn folgt der Linie aber nur in Sonderfällen (zum Beispiel bei einer geraden Linie).',
        zh: '电场线表示每一点上力的方向，而不是运动的方向。正电荷被放开后确实开始沿电场线方向加速（负电荷则沿反方向），但它的轨迹只在特殊情况下才沿着电场线（例如电场线是直线时）。',
        en: 'A field line shows the direction of the force at each point, not of the motion. A positive charge that is released does start to accelerate along the field line (a negative one the opposite way), but its path follows the line only in special cases (for example for a straight line).'
      }
    }
  ],
  life: {
    de: `**Knistern und Funken:** Reibt man einen Kunststoffkamm am Haar oder zieht man einen Pullover aus, trennen sich Ladungen. Das knisternde Geräusch sind kleine Funken: Das Feld wird so stark, dass die Luft Strom leitet. Bei Luft unter Normalbedingungen passiert das bei etwa 3 Millionen V/m (der genaue Wert hängt von Feuchte und Form der Elektroden ab). Zum Vergleich: Dein Plattenfeld mit 25 kV/m war weit davon entfernt.

**Bildschirmröhre:** In alten Oszilloskopen mit Elektronenstrahlröhre lenken zwei Plattenpaare den Elektronenstrahl ab. Zwischen den Platten herrscht ein homogenes Feld E = U / d; die Kraft darauf ist F = e · E.

**Feldlinienbilder:** Ob Blitzableiter oder Hochspannungsleitung – Ingenieure berechnen Felder mit denselben Regeln: Feld einer Ladung, Überlagerung als Vektorsumme.

Zwei Platten mit einer Spannung dazwischen haben noch eine weitere Eigenschaft: Sie können Ladung speichern. Das ist das Thema der nächsten Lektion: **Der Kondensator**.`,
    zh: `**噼啪声和火花：** 用塑料梳子梳头发，或者脱毛衣时，电荷会被分开。噼啪声就是小火花：电场强到使空气导电。在通常条件下，空气大约在 300 万 V/m 时出现这种情况（确切数值取决于湿度和电极形状）。作为对比：你的平行板电场只有 25 kV/m，远没有达到。

**显像管：** 在旧式带电子束管的示波器里，两对平行板使电子束偏转。板间是匀强电场 E = U / d；电子受的力是 F = e · E。

**电场线图：** 无论是避雷针还是高压线，工程师都用同样的规则来计算电场：一个电荷的电场，叠加时按矢量相加。

两块平行板之间加上电压，还有另一个特性：它们可以储存电荷。这就是下一课的主题：**电容器**。`,
    en: `**Crackling and sparks:** If you rub a plastic comb on your hair or pull off a sweater, charges are separated. The crackling sound is small sparks: the field becomes so strong that the air conducts. In air under normal conditions this happens at about 3 million V/m (the exact value depends on humidity and the shape of the electrodes). For comparison: your plate field of 25 kV/m was far from that.

**Cathode-ray tube:** In old oscilloscopes with a cathode-ray tube, two pairs of plates deflect the electron beam. Between the plates there is a homogeneous field E = U / d; the force on an electron is F = e · E.

**Field-line pictures:** Whether lightning rod or high-voltage line – engineers work out fields with the same rules: the field of one charge, added as vectors for several.

Two plates with a voltage across them have one more property: they can store charge. That is the topic of the next lesson: **The capacitor**.`
  },
  quiz: [
    {
      q: { de: 'Auf eine Probeladung q = 2 nC wirkt an einer Stelle die Kraft F = 6 µN. Wie groß ist die Feldstärke dort?', zh: '一个试探电荷 q = 2 nC 在某点受到的力是 F = 6 µN。那里的电场强度是多少？', en: 'A test charge q = 2 nC feels the force F = 6 µN at a point. What is the field strength there?' },
      options: [
        { de: '3 kV/m', zh: '3 kV/m', en: '3 kV/m' },
        { de: '12 kV/m', zh: '12 kV/m', en: '12 kV/m' },
        { de: '3 V/m', zh: '3 V/m', en: '3 V/m' },
        { de: '1,2 kV/m', zh: '1.2 kV/m', en: '1.2 kV/m' }
      ],
      answer: 0,
      explain: { de: 'E = F / q = 6 · 10⁻⁶ N / (2 · 10⁻⁹ C) = 3000 N/C = 3 kV/m. 12 kV/m erhält, wer die Zahlen 6 und 2 multipliziert statt dividiert.', zh: 'E = F / q = 6 × 10⁻⁶ N / (2 × 10⁻⁹ C) = 3000 N/C = 3 kV/m。得到 12 kV/m 的人把 6 和 2 相乘而不是相除。', en: 'E = F / q = 6 × 10⁻⁶ N / (2 × 10⁻⁹ C) = 3000 N/C = 3 kV/m. 12 kV/m comes from multiplying 6 and 2 instead of dividing.' }
    },
    {
      q: { de: 'Eine Punktladung erzeugt im Abstand 10 cm die Feldstärke 9 kV/m (sonst keine Ladungen in der Nähe). Wie groß ist E im Abstand 20 cm?', zh: '一个点电荷在 10 cm 处产生的电场强度为 9 kV/m（附近没有其他电荷）。在 20 cm 处 E 是多少？', en: 'A point charge produces the field strength 9 kV/m at a distance of 10 cm (no other charges nearby). How large is E at 20 cm?' },
      options: [
        { de: '2,25 kV/m', zh: '2.25 kV/m', en: '2.25 kV/m' },
        { de: '4,5 kV/m', zh: '4.5 kV/m', en: '4.5 kV/m' },
        { de: '18 kV/m', zh: '18 kV/m', en: '18 kV/m' },
        { de: '36 kV/m', zh: '36 kV/m', en: '36 kV/m' }
      ],
      answer: 0,
      explain: { de: 'Doppelter Abstand: E ∝ 1 / r², also ein Viertel: 9 kV/m / 4 = 2,25 kV/m. 4,5 kV/m wäre die Hälfte (falsch, 1/r statt 1/r²).', zh: '距离加倍：E ∝ 1 / r²，即变为四分之一：9 kV/m / 4 = 2.25 kV/m。4.5 kV/m 是减半（错误，把 1/r² 当成了 1/r）。', en: 'Twice the distance: E ∝ 1 / r², so a quarter: 9 kV/m / 4 = 2.25 kV/m. 4.5 kV/m would be half (wrong, 1/r instead of 1/r²).' }
    },
    {
      q: { de: 'Zwei große parallele Platten liegen an der Spannung U. Der Abstand d wird bei gleicher Spannung halbiert. Was gilt für E im mittleren Bereich (Platten groß gegen d)?', zh: '两块大的平行板接在电压 U 上。电压不变，间距 d 减半。在中间区域（板远大于 d）E 怎样变化？', en: 'Two large parallel plates are connected to the voltage U. The distance d is halved at the same voltage. What happens to E in the middle region (plates large compared with d)?' },
      options: [
        { de: 'E verdoppelt sich.', zh: 'E 加倍。', en: 'E doubles.' },
        { de: 'E halbiert sich.', zh: 'E 减半。', en: 'E halves.' },
        { de: 'E vervierfacht sich.', zh: 'E 变为四倍。', en: 'E becomes four times as large.' }
      ],
      answer: 0,
      explain: { de: 'E = U / d. Bei halbem d und gleichem U ist E doppelt so groß. Ein Faktor 4 gilt nur für die Punktladung, nicht für Platten.', zh: 'E = U / d。d 减半、U 不变，E 就加倍。因数 4 只对点电荷成立，对平行板不成立。', en: 'E = U / d. With half d and the same U, E is twice as large. A factor of 4 applies to the point charge only, not to plates.' }
    }
  ],
  ledger: [
    { v: 35.95, calc: () => 8.9875e9 * 10e-9 / 0.05 ** 2 / 1000, note: 'E at r = 5 cm in kV/m' },
    { v: 8.99, calc: () => 8.9875e9 * 10e-9 / 0.10 ** 2 / 1000, note: 'E at r = 10 cm in kV/m' },
    { v: 3.99, calc: () => 8.9875e9 * 10e-9 / 0.15 ** 2 / 1000, note: 'E at r = 15 cm in kV/m' },
    { v: 89.9, calc: () => 8.9875e9 * 10e-9, note: 'E·r² in V·m (= k·Q)' },
    { v: 25, calc: () => 2000 / 0.08 / 1000, note: 'plate field in kV/m' },
    { v: 25000, calc: () => 2000 / 0.08, note: 'plate field in V/m' },
    { v: 0.0025, calc: () => 0.05 ** 2, note: 'r² at 5 cm in m²' },
    { v: 0.0225, calc: () => 0.15 ** 2, note: 'r² at 15 cm in m²' },
    { v: 0.05, calc: () => 5 / 100, note: '5 cm in m' },
    { v: 0.08, calc: () => 8 / 100, note: 'plate distance in m' },
    { v: 35.95, calc: () => 8.9875e9 * 10e-9 / 0.05 ** 2 * 1e-9 * 1e6, note: 'F on 1 nC at 5 cm in µN (35.95)' },
    { v: 3.6, calc: () => 8.9875e9 * 10e-9 / 0.05 ** 2 * 1e-9 * 1e5, approx: true, note: 'F in 10^-5 N (≈)' },
    { v: 36, calc: () => 8.9875e9 * 10e-9 / 0.05 ** 2 * 1e-9 * 1e6, approx: true, note: 'F in µN (≈)' },
    { v: 3000, calc: () => 6e-6 / 2e-9, note: 'quiz 1: E in N/C' },
    { v: 2.25, calc: () => 9 / 4, note: 'quiz 2' },
    { v: 4.5, calc: () => 9 / 2, note: 'quiz 2 wrong option' },
    { v: 1 / 9, calc: () => (1 / 3) ** 2, note: '(1/3)²' }
  ]
});
