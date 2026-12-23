/* E-D13 · Wissen: Potential und Äquipotentiallinien / 电势与等势线 / Potential and equipotential lines */
Lab.deep({
  id: 'E-D13',
  lead: {
    de: 'Das [[elektrisches_potential|Potential]] φ sagt, wie viel Arbeit pro Ladung nötig ist, um eine [[probeladung|Probeladung]] an einen Ort zu bringen. Es ist wie die Höhe in einem Gelände: Linien gleicher Höhe sind die [[aequipotentiallinie|Äquipotentiallinien]], und die Feldstärke ist die Steigung.',
    zh: '[[elektrisches_potential|电势]] φ 表示把一个[[probeladung|试探电荷]]送到某处时，单位电荷所需的功。它就像地形的高度：等高的线就是[[aequipotentiallinie|等势线]]，而场强就是坡度。',
    en: 'The [[elektrisches_potential|potential]] φ tells how much work per charge is needed to bring a [[probeladung|test charge]] to a place. It is like height in a landscape: lines of equal height are the [[aequipotentiallinie|equipotential lines]], and the field strength is the slope.'
  },
  seen: {
    de: `Zuerst saß eine Ladung Q = 1 nC bei x = −4 cm. Mit der Sonde hast du an zwei Punkten gemessen, die beide 4 cm von ihr entfernt sind, bei (0 | 0) und bei (−4 cm | 4 cm). Beide Male stand φ = 225 V. Gleicher Abstand, gleiches Potential: Die braunen Linien (alle 50 V) sind Kreise um die Ladung.

Dann kam der Dipol aus +1 nC und −1 nC. Hier hast du in der Mitte und bei (0 | 6 cm) gemessen:

<table><tr><th>Ort</th><th>φ</th><th>E</th></tr><tr><td>Mitte (0 | 0)</td><td>0 V</td><td>11,2 kV/m</td></tr><tr><td>(0 | 6 cm)</td><td>0 V</td><td>1,9 kV/m</td></tr></table>

Die ganze Mittellinie ist eine schwarze Äquipotentiallinie mit φ = 0 V. Trotzdem ist das Feld dort nicht null – es ist nur unterschiedlich stark.

Zuletzt zwei gleiche positive Ladungen. In der Mitte zeigte die Sonde φ = 450 V und E = 0: oben im Gebirge, aber ein flacher Sattel.`,
    zh: `一开始，电荷 Q = 1 nC 位于 x = −4 cm。你用探针测了两个到它都是 4 cm 的点：(0 | 0) 和 (−4 cm | 4 cm)。两次都是 φ = 225 V。距离相同，电势相同：棕色的线（每 50 V 一条）是围绕电荷的圆。

接着是由 +1 nC 和 −1 nC 组成的偶极子。你在中点和 (0 | 6 cm) 处测量：

<table><tr><th>位置</th><th>φ</th><th>E</th></tr><tr><td>中点 (0 | 0)</td><td>0 V</td><td>11.2 kV/m</td></tr><tr><td>(0 | 6 cm)</td><td>0 V</td><td>1.9 kV/m</td></tr></table>

整条中线是一条黑色的等势线，φ = 0 V。可是那里的电场并不为零，只是强弱不同。

最后是两个相同的正电荷。中点处探针显示 φ = 450 V，E = 0：位于“山”的高处，却是一个平坦的鞍。`,
    en: `First a charge Q = 1 nC sat at x = −4 cm. With the probe you measured at two points that are both 4 cm away from it, at (0 | 0) and at (−4 cm | 4 cm). Both times φ = 225 V. Same distance, same potential: the brown lines (every 50 V) are circles around the charge.

Then came the dipole of +1 nC and −1 nC. You measured in the middle and at (0 | 6 cm):

<table><tr><th>Place</th><th>φ</th><th>E</th></tr><tr><td>middle (0 | 0)</td><td>0 V</td><td>11.2 kV/m</td></tr><tr><td>(0 | 6 cm)</td><td>0 V</td><td>1.9 kV/m</td></tr></table>

The whole midline is a black equipotential line with φ = 0 V. Still the field there is not zero – it is only of different strength.

Finally two equal positive charges. In the middle the probe showed φ = 450 V and E = 0: high up in the landscape, but a flat saddle.`
  },
  why: {
    de: `Ein Vergleich hilft: Eine Kugel auf einem Berg hat Lageenergie. Pro Kilogramm ist sie die Höhe mal g. Genauso hat eine Ladung q im Feld Energie, und pro Ladung ist sie das **Potential**: W = q · φ. Wie die Höhe wird φ gegen einen Nullpunkt gemessen, hier gegen einen sehr fernen Punkt. Wichtig: φ gehört zum **Ort**. Es hängt nicht von der Probeladung ab, mit der du misst.

Die Potentiale mehrerer Ladungen **addieren sich einfach als Zahlen**. Bei Feldstärken musst du dagegen Pfeile zusammensetzen. Das erklärt den Dipol: In der Mitte liefert die positive Ladung +225 V, die negative −225 V, zusammen 0 V. Bei zwei gleichen Ladungen kommen 225 V + 225 V = 450 V heraus. Dort heben sich aber die beiden Feldpfeile auf, denn sie zeigen in entgegengesetzte Richtungen: E = 0.

Warum stehen Feldlinien senkrecht auf Äquipotentiallinien? Verschiebst du eine Ladung entlang einer solchen Linie, ändert sich φ nicht, also ist die Arbeit null: W = q · (φ₁ − φ₂) = 0. Hätte die Feldkraft eine Komponente längs der Linie, würde sie dabei Arbeit verrichten. Also hat sie keine.

Die **Spannung** ist nichts anderes als der Unterschied zweier Potentiale: U = φ₁ − φ₂. Ein Voltmeter misst deshalb immer zwischen zwei Punkten. Wo die Linien dicht liegen, fällt das Potential auf kurzer Strecke stark ab: Das Gelände ist steil und die Feldstärke groß. Eine positive Ladung rollt „bergab“, vom hohen zum niedrigen Potential.`,
    zh: `打个比方：山上的小球有重力势能，每千克的势能是高度乘 g。同样，电荷 q 在电场中有能量，每单位电荷的能量就是**电势**：W = q · φ。和高度一样，φ 要相对于一个零点来量，这里的零点是很远的一点。要紧的是：φ 属于**位置**，与你用来测量的试探电荷无关。

几个电荷的电势**直接作为数相加**；而场强则要把箭头合成。这就解释了偶极子：中点处正电荷给 +225 V，负电荷给 −225 V，合起来 0 V。两个相同电荷则是 225 V + 225 V = 450 V；可是在那里两个场强箭头方向相反，相互抵消：E = 0。

为什么电场线与等势线垂直？沿等势线移动电荷时 φ 不变，所以功为零：W = q · (φ₁ − φ₂) = 0。如果电场力沿这条线有分量，它就会做功。所以它没有这个分量。

**电压**其实就是两个电势之差：U = φ₁ − φ₂。所以电压表总是在两点之间测量。等势线密的地方，电势在短距离内下降很多：地形陡，场强大。正电荷会“滚下坡”，从高电势到低电势。`,
    en: `A comparison helps: a ball on a hill has potential energy. Per kilogram it is height times g. In the same way a charge q has energy in a field, and per charge it is the **potential**: W = q · φ. Like height, φ is measured from a zero point, here a very distant point. Important: φ belongs to the **place**. It does not depend on the test charge you measure with.

Potentials of several charges **simply add as numbers**. Field strengths, by contrast, have to be combined as arrows. This explains the dipole: in the middle the positive charge gives +225 V, the negative one −225 V, together 0 V. For two equal charges you get 225 V + 225 V = 450 V. There, however, the two field arrows point in opposite directions and cancel: E = 0.

Why are field lines perpendicular to equipotential lines? If you move a charge along such a line, φ does not change, so the work is zero: W = q · (φ₁ − φ₂) = 0. If the field force had a component along the line, it would do work. So it has none.

The **voltage** is nothing but the difference of two potentials: U = φ₁ − φ₂. That is why a voltmeter always measures between two points. Where the lines are close together, the potential drops a lot over a short distance: the landscape is steep and the field strong. A positive charge rolls "downhill", from high to low potential.`
  },
  formula: {
    intro: {
      de: 'Für eine Punktladung folgt das Potential aus dem Coulomb-Gesetz: Es ist die Arbeit pro Ladung, die man braucht, um die Probeladung aus großer Ferne bis zum Abstand r zu bringen.',
      zh: '点电荷的电势由库仑定律得出：它是把试探电荷从很远处移到距离 r 处时，单位电荷所需的功。',
      en: 'For a point charge the potential follows from Coulomb\'s law: it is the work per charge needed to bring the test charge from far away to the distance r.'
    },
    eq: 'φ = k · Q / r',
    read: {
      de: 'Phi gleich k mal Q durch r.',
      zh: 'φ 等于 k 乘 Q 除以 r。',
      en: 'Phi equals k times Q divided by r.'
    },
    symbols: [
      ['φ', { de: 'Potential am Ort, in Volt (V)', zh: '该处的电势，单位伏特 (V)', en: 'potential at that place, in volts (V)' }],
      ['k', { de: 'Konstante, 8,99 · 10⁹ N·m²/C²', zh: '常数，8.99 × 10⁹ N·m²/C²', en: 'constant, 8.99 · 10⁹ N·m²/C²' }],
      ['Q', { de: 'Ladung, die das Feld erzeugt, in Coulomb (C)', zh: '产生电场的电荷，单位库仑 (C)', en: 'charge that creates the field, in coulombs (C)' }],
      ['r', { de: 'Abstand von der Ladung, in Metern (m)', zh: '到电荷的距离，单位米 (m)', en: 'distance from the charge, in metres (m)' }]
    ],
    example: {
      de: `Q = 1 nC = 1 · 10⁻⁹ C und r = 4 cm = 0,04 m:

φ = 8,99 · 10⁹ · 1 · 10⁻⁹ / 0,04 V = 225 V.

Im Abstand 8 cm ist es nur halb so viel, etwa 112 V: Das Potential nimmt mit 1/r ab. Beim Dipol liegt der Punkt (−8 cm | 0) 12 cm von der Ladung −1 nC entfernt, die dort −75 V liefert, und 4 cm von der Ladung +1 nC, die +225 V liefert. Zusammen sind es 150 V. Die Spannung zwischen diesem Punkt und der Mitte ist U = 150 V − 0 V = 150 V. Eine Ladung von 1 nC, die zwischen beiden Punkten von hohem zu niedrigem Potential läuft, gewinnt 1 · 10⁻⁹ C · 150 V = 1,5 · 10⁻⁷ J.`,
      zh: `Q = 1 nC = 1 × 10⁻⁹ C，r = 4 cm = 0.04 m：

φ = 8.99 × 10⁹ × 1 × 10⁻⁹ / 0.04 V = 225 V。

在 8 cm 处只有一半，约 112 V：电势按 1/r 减小。偶极子中，位于 (−8 cm | 0) 的点到 −1 nC 的距离为 12 cm，贡献 −75 V；到 +1 nC 的距离为 4 cm，贡献 +225 V。合起来 150 V。该点与中点之间的电压 U = 150 V − 0 V = 150 V。1 nC 的电荷在这两点之间从高电势走到低电势，获得 1 × 10⁻⁹ C × 150 V = 1.5 × 10⁻⁷ J 的能量。`,
      en: `Q = 1 nC = 1 · 10⁻⁹ C and r = 4 cm = 0.04 m:

φ = 8.99 · 10⁹ · 1 · 10⁻⁹ / 0.04 V = 225 V.

At 8 cm it is only half as much, about 112 V: the potential falls off as 1/r. In the dipole, the point at (−8 cm | 0) is 12 cm from the −1 nC charge, which gives −75 V; the +1 nC charge at 4 cm gives +225 V. Together that is 150 V. The voltage between this point and the middle is U = 150 V − 0 V = 150 V. A charge of 1 nC that runs from high to low potential between the two points gains 1 · 10⁻⁹ C · 150 V = 1.5 · 10⁻⁷ J.`
    },
    deeper: {
      de: 'Der Zusammenhang mit der Feldstärke: Auf einem kurzen Stück Δs in Feldrichtung gilt E = −Δφ/Δs. Bei 50 V zwischen zwei Linien und 1 cm Abstand ist E = 5 kV/m; bei 2 cm Abstand nur 2,5 kV/m. Das Minuszeichen sagt: E zeigt in Richtung abnehmenden Potentials. Im homogenen Feld liegen gleich große Potentialstufen deshalb gleich weit auseinander.',
      zh: '与场强的关系：沿场的方向取一小段 Δs，E = −Δφ/Δs。两条线相差 50 V、间距 1 cm 时，E = 5 kV/m；间距 2 cm 时只有 2.5 kV/m。负号表示 E 指向电势降低的方向。因此在匀强电场中，电势差相同的等势线间距也相同。',
      en: 'The link to the field strength: over a short stretch Δs in the field direction, E = −Δφ/Δs. For 50 V between two lines and 1 cm distance, E = 5 kV/m; at 2 cm distance only 2.5 kV/m. The minus sign says that E points towards falling potential. In a homogeneous field, equal potential steps are therefore equally spaced.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Wo φ = 0 ist, ist auch E = 0.“', zh: '“φ = 0 的地方，E 也等于 0。”', en: '"Where φ = 0, E = 0 as well."' },
      fix: { de: 'Das Potential gibt nur die „Höhe“ an, die Feldstärke die „Steigung“. Auf der Mittellinie des Dipols ist φ = 0 V, aber E = 11,2 kV/m in der Mitte.', zh: '电势只给出“高度”，场强则是“坡度”。偶极子中线上 φ = 0 V，但中点处 E = 11.2 kV/m。', en: 'The potential gives only the "height", the field strength the "slope". On the midline of the dipole φ = 0 V, but E = 11.2 kV/m in the middle.' }
    },
    {
      claim: { de: '„Wo E = 0 ist, ist auch φ = 0.“', zh: '“E = 0 的地方，φ 也等于 0。”', en: '"Where E = 0, φ = 0 as well."' },
      fix: { de: 'Mitten zwischen zwei gleichen Ladungen ist E = 0, aber φ = 450 V. Ein Sattel kann hoch liegen und trotzdem flach sein.', zh: '两个相同电荷正中间 E = 0，但 φ = 450 V。鞍点可以位置很高，却是平的。', en: 'Midway between two equal charges E = 0, but φ = 450 V. A saddle can lie high and still be flat.' }
    },
    {
      claim: { de: '„Das Potential hängt von der Probeladung ab, mit der man misst.“', zh: '“电势取决于用来测量的试探电荷。”', en: '"The potential depends on the test charge you measure with."' },
      fix: { de: 'Nur die Arbeit hängt von q ab. Geteilt durch q bleibt das Potential übrig, und das gehört allein zum Ort und zu den Ladungen, die das Feld erzeugen.', zh: '只有功与 q 有关。除以 q 之后剩下的电势只属于该位置和产生电场的电荷。', en: 'Only the work depends on q. Divided by q, what remains is the potential, which belongs only to the place and to the charges creating the field.' }
    },
    {
      claim: { de: '„Auf einer Äquipotentiallinie wirkt keine Kraft.“', zh: '“在等势线上不受力。”', en: '"On an equipotential line there is no force."' },
      fix: { de: 'Die Kraft ist da, sie steht nur senkrecht zur Linie. Nur die Arbeit beim Verschieben längs der Linie ist null.', zh: '力是存在的，只是垂直于这条线。只有沿线移动时做的功才为零。', en: 'The force is there, it is just perpendicular to the line. Only the work done when moving along the line is zero.' }
    }
  ],
  life: {
    de: `Auf einer Wanderkarte sind die Höhenlinien genau dasselbe Prinzip: Wo sie eng liegen, ist es steil. Im Elektrischen taucht das Potential überall dort auf, wo Spannungen gemessen werden: Ein Voltmeter zeigt die Potentialdifferenz zwischen seinen zwei Anschlüssen. Beim EKG kleben Elektroden an der Haut, und das Gerät misst winzige Spannungen zwischen verschiedenen Stellen des Körpers.

Im Inneren eines Metallstücks ist im ruhenden Zustand (Elektrostatik) überall dasselbe Potential, seine Oberfläche ist eine Äquipotentialfläche. Das Gleiche gilt für jede der beiden Platten eines Plattenkondensators. Auch die „Erde“ als Nullpunkt ist ein solcher Bezugspunkt.

Im nächsten Schritt geht es um die elektromagnetische Welle und ihre Polarisation. Dort wechselt das elektrische Feld seine Richtung ständig, und seine Richtung wird zu einer Eigenschaft der Welle.`,
    zh: `登山地图上的等高线是完全相同的道理：线密的地方就陡。在电学里，凡是测电压的地方都有电势：电压表显示的是它两个接线端之间的电势差。做心电图时，电极贴在皮肤上，仪器测量身体不同部位之间极小的电压。

静电平衡时，金属块内部处处电势相同，其表面是一个等势面。平行板电容器的每一块板也是如此。作为零点的“地”也是这样一个参考点。

下一课讲电磁波及其偏振。在那里，电场的方向不断变化，而它的方向成为波的一种性质。`,
    en: `On a hiking map, contour lines follow exactly the same principle: where they are close, it is steep. In electricity the potential appears wherever voltages are measured: a voltmeter shows the potential difference between its two terminals. In an ECG, electrodes are stuck to the skin and the device measures tiny voltages between different places on the body.

Inside a piece of metal at rest (electrostatics) the potential is the same everywhere; its surface is an equipotential surface. The same holds for each of the two plates of a plate capacitor. "Earth" as a zero point is also such a reference point.

The next lesson is about the electromagnetic wave and its polarisation. There the electric field keeps changing its direction, and that direction becomes a property of the wave.`
  },
  quiz: [
    {
      q: {
        de: 'Eine einzelne Punktladung Q = 2 nC steht allein im Vakuum. Wie groß ist das Potential im Abstand 6 cm (Nullpunkt im Unendlichen)?',
        zh: '真空中只有一个点电荷 Q = 2 nC。距离 6 cm 处的电势是多少（零点在无穷远）？',
        en: 'A single point charge Q = 2 nC is alone in vacuum. What is the potential at a distance of 6 cm (zero point at infinity)?'
      },
      options: [
        { de: 'etwa 300 V', zh: '约 300 V', en: 'about 300 V' },
        { de: 'etwa 150 V', zh: '约 150 V', en: 'about 150 V' },
        { de: 'etwa 600 V', zh: '约 600 V', en: 'about 600 V' }
      ],
      answer: 0,
      explain: {
        de: 'φ = k · Q / r = 8,99 · 10⁹ · 2 · 10⁻⁹ / 0,06 V ≈ 300 V. Für 150 V müsste man mit dem doppelten Abstand rechnen, 600 V gäbe es bei 3 cm.',
        zh: 'φ = k · Q / r = 8.99 × 10⁹ × 2 × 10⁻⁹ / 0.06 V ≈ 300 V。150 V 对应距离加倍，600 V 对应 3 cm。',
        en: 'φ = k · Q / r = 8.99 · 10⁹ · 2 · 10⁻⁹ / 0.06 V ≈ 300 V. 150 V would need twice the distance, 600 V would be at 3 cm.'
      }
    },
    {
      q: {
        de: 'Ein Elektron startet im Vakuum in Ruhe und läuft von einem Punkt zu einem Punkt mit 150 V höherem Potential. Welche kinetische Energie hat es dort, wenn nur das elektrische Feld wirkt?',
        zh: '真空中一个电子由静止出发，运动到电势高 150 V 的点。若只有电场起作用，它在那里的动能是多少？',
        en: 'In vacuum an electron starts at rest and moves to a point whose potential is 150 V higher. What is its kinetic energy there if only the electric field acts?'
      },
      options: [
        { de: '150 eV', zh: '150 eV', en: '150 eV' },
        { de: '75 eV', zh: '75 eV', en: '75 eV' },
        { de: '0 eV', zh: '0 eV', en: '0 eV' }
      ],
      answer: 0,
      explain: {
        de: 'Eine negative Ladung läuft „bergauf“, zum höheren Potential. Die Feldarbeit ist W = q · (φ₁ − φ₂) = (−e) · (−150 V) = 150 eV und wird zu kinetischer Energie. Null gäbe es nur auf einer Äquipotentiallinie.',
        zh: '负电荷“上坡”，走向更高的电势。电场做的功 W = q · (φ₁ − φ₂) = (−e) · (−150 V) = 150 eV，变成动能。只有在等势线上才会是零。',
        en: 'A negative charge runs "uphill", towards higher potential. The field work is W = q · (φ₁ − φ₂) = (−e) · (−150 V) = 150 eV and becomes kinetic energy. Zero would only be the case along an equipotential line.'
      }
    },
    {
      q: {
        de: 'Zwei Äquipotentiallinien unterscheiden sich um 50 V. An Stelle A haben sie 1 cm Abstand, an Stelle B 2 cm (beide Male gemessen längs der Feldrichtung). Wie verhalten sich die Feldstärken?',
        zh: '两条等势线相差 50 V。在 A 处它们相距 1 cm，在 B 处相距 2 cm（均沿场的方向测量）。两处场强的关系如何？',
        en: 'Two equipotential lines differ by 50 V. At place A they are 1 cm apart, at place B 2 cm apart (both measured along the field direction). How do the field strengths compare?'
      },
      options: [
        { de: 'E ist bei A doppelt so groß wie bei B.', zh: 'A 处的 E 是 B 处的两倍。', en: 'E at A is twice as large as at B.' },
        { de: 'E ist bei A halb so groß wie bei B.', zh: 'A 处的 E 是 B 处的一半。', en: 'E at A is half as large as at B.' },
        { de: 'E ist an beiden Stellen gleich, weil die Spannung gleich ist.', zh: '两处 E 相等，因为电压相等。', en: 'E is the same at both places because the voltage is the same.' }
      ],
      answer: 0,
      explain: {
        de: 'E ≈ Δφ/Δs: bei A 50 V / 0,01 m = 5 kV/m, bei B 50 V / 0,02 m = 2,5 kV/m. Dichtere Linien bedeuten ein stärkeres Feld.',
        zh: 'E ≈ Δφ/Δs：A 处 50 V / 0.01 m = 5 kV/m，B 处 50 V / 0.02 m = 2.5 kV/m。线越密，场越强。',
        en: 'E ≈ Δφ/Δs: at A 50 V / 0.01 m = 5 kV/m, at B 50 V / 0.02 m = 2.5 kV/m. Closer lines mean a stronger field.'
      }
    }
  ],
  ledger: [
    { v: 225, calc: () => 8.9875e9 * 1e-9 / 0.04, approx: true, note: 'phi at 4 cm from 1 nC in V' },
    { v: 450, calc: () => 2 * 8.9875e9 * 1e-9 / 0.04, approx: true, note: 'phi in the middle of two equal charges' },
    { v: 11.2, calc: () => 2 * 8.9875e9 * 1e-9 / 0.04 ** 2 / 1000, note: 'dipole E in the middle in kV/m' },
    { v: 1.9, calc: () => 2 * 8.9875e9 * 1e-9 / 0.0052 * 0.04 / Math.sqrt(0.0052) / 1000, note: 'dipole E at (0|6 cm) in kV/m' },
    { v: 112, calc: () => 8.9875e9 * 1e-9 / 0.08, approx: true, note: 'phi at 8 cm in V' },
    { v: 75, calc: () => 8.9875e9 * 1e-9 / 0.12, approx: true, note: 'phi of -1 nC at 12 cm in V' },
    { v: 150, calc: () => 8.9875e9 * 1e-9 / 0.04 - 8.9875e9 * 1e-9 / 0.12, approx: true, note: 'dipole phi at (-8|0) in V' },
    { v: 1.5e-7, calc: () => 1e-9 * 150, note: 'energy gain in J' },
    { v: 5, calc: () => 50 / 0.01 / 1000, note: 'E for 50 V over 1 cm in kV/m' },
    { v: 2.5, calc: () => 50 / 0.02 / 1000, note: 'E for 50 V over 2 cm in kV/m' },
    { v: 0.04, calc: () => 4 / 100, note: '4 cm in m' },
    { v: 0.06, calc: () => 6 / 100, note: '6 cm in m' },
    { v: 0.01, calc: () => 1 / 100, note: '1 cm in m' },
    { v: 0.02, calc: () => 2 / 100, note: '2 cm in m' },
    { v: 8.99, calc: () => 8.9875, approx: true, note: 'k mantissa' },
    { v: 1.5, calc: () => 1e-9 * 150 / 1e-7, note: 'energy mantissa' },
    { v: 50, calc: () => 225 - 175, note: 'line spacing in V' },
    { v: 300, calc: () => 8.9875e9 * 2e-9 / 0.06, approx: true, note: 'quiz 1 phi in V' },
    { v: 600, calc: () => 8.9875e9 * 2e-9 / 0.03, approx: true, note: 'quiz 1 wrong option, at 3 cm' }
  ]
});
