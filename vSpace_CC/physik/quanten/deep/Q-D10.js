/* Q-D10 · Wissen: Das Wasserstoffatom / 氢原子 / The hydrogen atom */
Lab.deep({
  id: 'Q-D10',
  lead: {
    de: 'Im Wasserstoffatom hält die Anziehung des Protons das Elektron fest. Wie jede eingesperrte Welle kann es nur bestimmte [[stehende_welle|stehende Wellen]] bilden, die [[orbital|Orbitale]]. Darum hat das Atom nur bestimmte Energien: **E_n = −13,6 eV / n²**.',
    zh: '在氢原子中，质子的吸引力束缚着电子。像任何被约束的波一样，它只能形成某些特定的[[stehende_welle]]，即[[orbital|轨道]]。因此原子只具有某些特定的能量：**E_n = −13.6 eV / n²**。',
    en: 'In the hydrogen atom the attraction of the proton holds the electron. Like every confined wave it can only form certain [[stehende_welle|standing waves]], the [[orbital|orbitals]]. That is why the atom has only certain energies: **E_n = −13.6 eV / n²**.'
  },
  seen: {
    de: `Im Labor hast du eine Wolke aus 6000 Punkten um den Kern gesehen. Jeder Punkt ist ein möglicher Ort, an dem man das Elektron bei einer Messung finden kann. Rot heißt, dass ψ positiv ist, blau, dass ψ negativ ist. Das Diagramm zeigt die radiale Wahrscheinlichkeit P(r), die gestrichelte Linie ihr höchstes Maximum.

Zuerst hast du n erhöht und **2s** und **3s** betrachtet. Die Wolken bleiben kugelsymmetrisch, bekommen aber innere Grenzen, an denen die Farbe wechselt: die [[knotenflaeche|Knotenflächen]]. Bei 2s ist die Wolke innen rot und außen blau, bei 3s wechselt die Farbe von Rot über Blau wieder zu Rot. Im Diagramm berührt die Kurve genau an diesen Stellen die Nulllinie: 2s hat deshalb zwei Buckel, 3s drei. Der äußerste ist jeweils der höchste. Danach solltest du vermuten, wo man das 1s-Elektron am häufigsten findet. Dann hast du ein **2p**-Orbital eingestellt, eine Hantel, und schließlich verschiedene Orientierungen von **3d**. Beim 2p_z-Orbital liegt eine Keule oben in Richtung der z-Achse und eine unten. Sie haben verschiedene Farben, und dazwischen verläuft eine Ebene durch den Kern, in der praktisch keine Punkte liegen. p_x und p_y sehen genauso aus, sind nur anders gedreht. Bei den d-Orbitalen erkennst du meist vier Keulen mit abwechselnden Farben; d_z² fällt aus der Reihe, mit zwei Keulen und einem Ring.

Unter den Reglern stehen diese Werte:

<table><tr><th>Orbital</th><th>Energie</th><th>Knotenflächen: Kugeln / Ebenen oder Kegel</th><th>wahrscheinlichster Abstand</th></tr><tr><td>1s</td><td>−13,60 eV</td><td>0 / 0</td><td>0,05 nm</td></tr><tr><td>2s</td><td>−3,40 eV</td><td>1 / 0</td><td>0,28 nm</td></tr><tr><td>2p</td><td>−3,40 eV</td><td>0 / 1</td><td>0,21 nm</td></tr><tr><td>3s</td><td>−1,51 eV</td><td>2 / 0</td><td>0,69 nm</td></tr><tr><td>3d</td><td>−1,51 eV</td><td>0 / 2</td><td>0,48 nm</td></tr></table>

Achte auf den Maßstab unter der Wolke: Das Bild ist bei n = 1 nur 0,6 nm breit, bei n = 2 schon 1,5 nm und bei n = 3 sogar 2,8 nm. Große Atomzustände werden also verkleinert gezeichnet.`,
    zh: `在实验室里，你看到了原子核周围由 6000 个点组成的云。每个点都是测量时可能发现电子的一个位置。红色表示 ψ > 0，蓝色表示 ψ < 0。图给出径向概率 P(r)，虚线标出它的最高峰。

首先你增大 n，观察了 **2s** 和 **3s**。电子云仍然是球对称的，但内部出现了颜色改变的分界面：[[knotenflaeche|节面]]。2s 的云内红外蓝；3s 的颜色由红变蓝再变红。在图上，曲线正是在这些位置触到零线：所以 2s 有两个峰，3s 有三个峰，都是最外面的峰最高。接着你要猜一猜，1s 电子最常在哪里被发现。然后你设定了一个 **2p** 轨道（哑铃形），最后查看了 **3d** 的不同取向。2p_z 轨道有一个瓣沿 z 轴朝上，一个瓣朝下。两瓣颜色不同，中间是一个穿过原子核的平面，那里几乎没有点。p_x 和 p_y 形状完全相同，只是朝向不同。d 轨道多数可以看到四个颜色交替的瓣；d_z² 是个例外，有两个瓣和一个环。

控制件下方给出这些数值：

<table><tr><th>轨道</th><th>能量</th><th>节面：球面 / 平面或锥面</th><th>最概然距离</th></tr><tr><td>1s</td><td>−13.60 eV</td><td>0 / 0</td><td>0.05 nm</td></tr><tr><td>2s</td><td>−3.40 eV</td><td>1 / 0</td><td>0.28 nm</td></tr><tr><td>2p</td><td>−3.40 eV</td><td>0 / 1</td><td>0.21 nm</td></tr><tr><td>3s</td><td>−1.51 eV</td><td>2 / 0</td><td>0.69 nm</td></tr><tr><td>3d</td><td>−1.51 eV</td><td>0 / 2</td><td>0.48 nm</td></tr></table>

注意电子云下方的比例尺：n = 1 时画面只有 0.6 nm 宽，n = 2 时为 1.5 nm，n = 3 时达到 2.8 nm。也就是说，较大的原子状态是缩小后画出的。`,
    en: `In the lab you saw a cloud of 6000 points around the nucleus. Every point is a possible place where a measurement can find the electron. Red means ψ > 0, blue ψ < 0. The diagram shows the radial probability P(r), and the dashed line marks its highest peak.

First you raised n and looked at **2s** and **3s**. The clouds stay spherically symmetric, but they get inner boundaries where the colour changes: the [[knotenflaeche|nodal surfaces]]. For 2s the cloud is red inside and blue outside, for 3s the colour changes from red to blue and back to red. In the diagram the curve touches the zero line exactly at these places: so 2s has two humps and 3s three. In each case the outermost one is the highest. Next you had to guess where the 1s electron is found most often. Then you set a **2p** orbital, a dumbbell, and finally different orientations of **3d**. In the 2p_z orbital one lobe points up along the z axis and one down. They have different colours, and between them runs a plane through the nucleus in which there are practically no points. p_x and p_y look just the same, only turned differently. In most d orbitals you can make out four lobes with alternating colours; d_z² is the exception, with two lobes and a ring.

Below the controls you can read these values:

<table><tr><th>Orbital</th><th>Energy</th><th>Nodal surfaces: spheres / planes or cones</th><th>Most probable distance</th></tr><tr><td>1s</td><td>−13.60 eV</td><td>0 / 0</td><td>0.05 nm</td></tr><tr><td>2s</td><td>−3.40 eV</td><td>1 / 0</td><td>0.28 nm</td></tr><tr><td>2p</td><td>−3.40 eV</td><td>0 / 1</td><td>0.21 nm</td></tr><tr><td>3s</td><td>−1.51 eV</td><td>2 / 0</td><td>0.69 nm</td></tr><tr><td>3d</td><td>−1.51 eV</td><td>0 / 2</td><td>0.48 nm</td></tr></table>

Watch the scale below the cloud: the picture is only 0.6 nm wide for n = 1, already 1.5 nm for n = 2 and as much as 2.8 nm for n = 3. So large atomic states are drawn reduced in size.`
  },
  why: {
    de: `Das Elektron ist eine [[materiewelle]]. Ihre [[wellenfunktion]] ψ sagt, mit welcher Wahrscheinlichkeit man es wo findet: Die Dichte ist |ψ|². Im Kasten haben Wände die Welle eingesperrt. Hier übernimmt das die elektrische Anziehung: Je weiter das Elektron vom Proton entfernt ist, desto höher ist seine potentielle Energie. Weit draußen reicht die Energie eines gebundenen Elektrons nicht mehr aus, und ψ klingt gegen null ab.

Warum fällt das Elektron nicht einfach in den Kern? Auf engem Raum muss die Welle stark gekrümmt sein, und eine kurze Wellenlänge bedeutet großen Impuls, also große Bewegungsenergie. Näher am Kern sinkt zwar die potentielle Energie, aber die Bewegungsenergie steigt. Der Zustand 1s ist der beste Kompromiss: tiefer als −13,6 eV geht es nicht.

Nur bestimmte Wellenformen passen in diesen „weichen Kasten“, ähnlich wie ein Trommelfell nur bestimmte Schwingungsmuster mit ruhenden Linien zeigt. Beim Trommelfell sind es Knotenlinien, im Atom Knotenflächen. Dort ist ψ = 0, und auf beiden Seiten hat ψ entgegengesetztes Vorzeichen.

Drei [[quantenzahl|Quantenzahlen]] ordnen die Muster:

<ul><li>Die **Hauptquantenzahl** n = 1, 2, 3, … bestimmt die Energie und grob die Größe.</li><li>Die **Nebenquantenzahl** l = 0, 1, …, n − 1 bestimmt die Form: s (l = 0), p (l = 1), d (l = 2).</li><li>Die **Orientierung** unterscheidet 2 l + 1 Orbitale: eines bei s, drei bei p, fünf bei d.</li></ul>

Insgesamt gibt es n − 1 Knotenflächen. Mehr Knoten bedeuten eine höhere Energie. Dass 2s und 2p trotz verschiedener Form dieselbe Energie haben, ist eine Besonderheit des Wasserstoffs mit seinem einen Elektron (kleine Feinheiten lässt dieses Modell weg). In Atomen mit mehreren Elektronen liegt 2s tiefer als 2p.

Die Energie ist negativ, weil man null für ein gerade freies, ruhendes Elektron festlegt. Um das Elektron vom Proton zu lösen, muss man Energie zuführen. Beim Grundzustand sind es mindestens 13,6 eV; das heißt Ionisierungsenergie. Wechselt das Atom von einem höheren in ein tieferes Niveau, gibt es die Differenz ab, etwa als Licht. Weil nur bestimmte Niveaus existieren, kommen auch nur bestimmte Farben vor: das [[linienspektrum]] des Wasserstoffs.`,
    zh: `电子是一种[[materiewelle]]。它的[[wellenfunktion]] ψ 说明在何处发现它的概率有多大：概率密度是 |ψ|²。在势阱里，是墙壁约束了波。在这里，这项任务由电的吸引力完成：电子离质子越远，它的势能越高。到很远处，束缚电子的能量已经不够，ψ 衰减趋于零。

电子为什么不干脆掉进原子核？在很小的空间里，波必须弯曲得很厉害，而波长短意味着动量大，也就是动能大。靠近原子核时势能虽然降低，动能却升高。1s 态是最好的折中：能量不可能低于 −13.6 eV。

只有某些波形能装进这个“软势阱”，就像鼓面只能呈现某些带有静止线的振动图样。鼓面上是节线，原子中是节面。在节面上 ψ = 0，两侧的 ψ 符号相反。

三个[[quantenzahl|量子数]]给这些图样分类：

<ul><li>**主量子数** n = 1, 2, 3, … 决定能量，并大致决定大小。</li><li>**角量子数** l = 0, 1, …, n − 1 决定形状：s（l = 0）、p（l = 1）、d（l = 2）。</li><li>**取向**区分 2 l + 1 个轨道：s 有一个，p 有三个，d 有五个。</li></ul>

节面总数为 n − 1。节越多，能量越高。2s 和 2p 形状不同却能量相同，这是只有一个电子的氢原子的特点（本模型忽略了细微的修正）。在多电子原子中，2s 比 2p 低。

能量为负，是因为把刚好自由、静止的电子的能量定为零。要让电子脱离质子，就必须提供能量。对基态来说至少需要 13.6 eV，这就是电离能。原子从较高能级跃迁到较低能级时，会把能量差释放出来，例如以光的形式。由于只存在特定的能级，也就只出现特定的颜色：这就是氢的[[linienspektrum]]。`,
    en: `The electron is a [[materiewelle]]. Its [[wellenfunktion]] ψ says how likely you are to find it where: the density is |ψ|². In the box, walls confined the wave. Here the electric attraction does this job: the farther the electron is from the proton, the higher its potential energy. Far out, the energy of a bound electron is no longer enough, and ψ dies away towards zero.

Why does the electron not simply fall into the nucleus? In a small space the wave has to be strongly curved, and a short wavelength means a large momentum, hence a large kinetic energy. Closer to the nucleus the potential energy falls, but the kinetic energy rises. The 1s state is the best compromise: nothing lies below −13.6 eV.

Only certain wave shapes fit into this "soft box", much as a drumhead shows only certain vibration patterns with lines at rest. On the drumhead these are nodal lines, in the atom nodal surfaces. There ψ = 0, and ψ has opposite signs on the two sides.

Three [[quantenzahl|quantum numbers]] put the patterns in order:

<ul><li>The **principal quantum number** n = 1, 2, 3, … fixes the energy and roughly the size.</li><li>The **angular quantum number** l = 0, 1, …, n − 1 fixes the shape: s (l = 0), p (l = 1), d (l = 2).</li><li>The **orientation** distinguishes 2 l + 1 orbitals: one for s, three for p, five for d.</li></ul>

Altogether there are n − 1 nodal surfaces. More nodes mean a higher energy. That 2s and 2p have the same energy despite their different shapes is a special feature of hydrogen with its single electron (this model leaves out small fine details). In atoms with several electrons 2s lies below 2p.

The energy is negative because zero is chosen for an electron that is just free and at rest. To separate the electron from the proton you have to supply energy. From the ground state at least 13.6 eV are needed; this is the ionisation energy. When the atom drops from a higher to a lower level, it gives off the difference, for example as light. Since only certain levels exist, only certain colours occur: the [[linienspektrum]] of hydrogen.`
  },
  formula: {
    intro: {
      de: 'Die Energien folgen aus der Schrödingergleichung; hier übernehmen wir das Ergebnis. Die radiale Wahrscheinlichkeit entsteht, wenn man |ψ|² über eine dünne Kugelschale mit Radius r zusammenfasst. R(r) ist der Teil von ψ, der nur vom Abstand abhängt.',
      zh: '能量由薛定谔方程得出，这里直接采用结果。把 |ψ|² 在半径为 r 的薄球壳上汇总起来，就得到径向概率。R(r) 是 ψ 中只与距离有关的部分。',
      en: 'The energies follow from the Schrödinger equation; here we take over the result. The radial probability arises when |ψ|² is collected over a thin spherical shell of radius r. R(r) is the part of ψ that depends only on the distance.'
    },
    eq: { de: 'E_n = −13,6 eV / n²    P(r) ∝ r² · R(r)²', zh: 'E_n = −13.6 eV / n²    P(r) ∝ r² · R(r)²', en: 'E_n = −13.6 eV / n²    P(r) ∝ r² · R(r)²' },
    read: {
      de: 'E n gleich minus dreizehn Komma sechs Elektronenvolt durch n Quadrat. P von r ist proportional zu r Quadrat mal R von r zum Quadrat.',
      zh: 'E n 等于负十三点六电子伏除以 n 的平方。P(r) 与 r 的平方乘以 R(r) 的平方成正比。',
      en: 'E n equals minus thirteen point six electronvolts over n squared. P of r is proportional to r squared times R of r squared.'
    },
    symbols: [
      ['E_n', { de: 'Energie des Zustands in eV', zh: '该状态的能量，单位 eV', en: 'energy of the state in eV' }],
      ['n', { de: 'Hauptquantenzahl, 1, 2, 3, …', zh: '主量子数，1、2、3、…', en: 'principal quantum number, 1, 2, 3, …' }],
      ['r', { de: 'Abstand vom Kern in nm', zh: '到原子核的距离，单位 nm', en: 'distance from the nucleus in nm' }],
      ['P(r)', { de: 'radiale Wahrscheinlichkeit (je Abstandsintervall)', zh: '径向概率（单位距离间隔内）', en: 'radial probability (per interval of distance)' }],
      ['a₀', { de: 'Bohr-Radius, 0,053 nm', zh: '玻尔半径，0.053 nm', en: 'Bohr radius, 0.053 nm' }]
    ],
    example: {
      de: `**Energien:** E₁ = −13,6 eV, E₂ = −13,6 eV / 4 = −3,4 eV, E₃ = −13,6 eV / 9 = −1,51 eV.

**Übergang von n = 3 nach n = 2:** Frei wird ΔE = 3,4 eV − 1,51 eV = 1,89 eV. Ein [[photon]] mit dieser Energie hat die Wellenlänge λ = h c / ΔE = 1240 eV·nm / 1,89 eV ≈ 656 nm. Das ist rotes Licht.

**Größe:** Bei 3d liegt das Maximum bei 9 a₀ = 9 · 0,053 nm ≈ 0,48 nm.`,
      zh: `**能量：** E₁ = −13.6 eV，E₂ = −13.6 eV / 4 = −3.4 eV，E₃ = −13.6 eV / 9 = −1.51 eV。

**从 n = 3 跃迁到 n = 2：** 释放 ΔE = 3.4 eV − 1.51 eV = 1.89 eV。这样能量的[[photon]]波长为 λ = h c / ΔE = 1240 eV·nm / 1.89 eV ≈ 656 nm。这是红光。

**大小：** 3d 的峰值位于 9 a₀ = 9 × 0.053 nm ≈ 0.48 nm。`,
      en: `**Energies:** E₁ = −13.6 eV, E₂ = −13.6 eV / 4 = −3.4 eV, E₃ = −13.6 eV / 9 = −1.51 eV.

**Transition from n = 3 to n = 2:** the energy released is ΔE = 3.4 eV − 1.51 eV = 1.89 eV. A [[photon]] of this energy has the wavelength λ = h c / ΔE = 1240 eV·nm / 1.89 eV ≈ 656 nm. That is red light.

**Size:** for 3d the peak lies at 9 a₀ = 9 · 0.053 nm ≈ 0.48 nm.`
    },
    deeper: {
      de: 'Für 1s ist R(r) proportional zu e^(−r/a₀), also P(r) proportional zu r² · e^(−2r/a₀). Die Ableitung ist mit der Produktregel 2 r · e^(−2r/a₀) · (1 − r/a₀). Für r > 0 wird sie nur bei **r = a₀** null; davor ist sie positiv, danach negativ. Dort liegt also das Maximum.',
      zh: '对 1s，R(r) 与 e^(−r/a₀) 成正比，所以 P(r) 与 r² · e^(−2r/a₀) 成正比。由乘积法则，导数为 2 r · e^(−2r/a₀) · (1 − r/a₀)。当 r > 0 时，它只在 **r = a₀** 处为零；之前为正，之后为负。因此最大值就在那里。',
      en: 'For 1s, R(r) is proportional to e^(−r/a₀), so P(r) is proportional to r² · e^(−2r/a₀). By the product rule the derivative is 2 r · e^(−2r/a₀) · (1 − r/a₀). For r > 0 it is zero only at **r = a₀**; before that it is positive, after it negative. So the maximum is there.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Elektron kreist wie ein Planet auf einer Bahn um den Kern.“', zh: '“电子像行星一样沿轨道绕原子核转动。”', en: '"The electron circles the nucleus on a path like a planet."' },
      fix: {
        de: 'Ein Orbital ist keine Bahn, sondern eine stehende Welle. Es liefert nur Wahrscheinlichkeiten für Messorte. Bohrs Radius a₀ taucht noch auf, aber nicht als Radius einer Bahn, sondern zum Beispiel als wahrscheinlichster Abstand im 1s-Zustand.',
        zh: '轨道不是一条路线，而是一个驻波。它只给出各测量位置的概率。玻尔半径 a₀ 仍然出现，但不再是某条轨迹的半径，而是例如 1s 态的最概然距离。',
        en: 'An orbital is not a path but a standing wave. It only gives probabilities for places of measurement. Bohr\'s radius a₀ still turns up, not as the radius of a path but, for example, as the most probable distance in the 1s state.'
      }
    },
    {
      claim: { de: '„Die Punkte liegen am Kern am dichtesten, also ist r = 0 der häufigste Abstand.“', zh: '“原子核处点最密，所以 r = 0 是最常见的距离。”', en: '"The points are densest at the nucleus, so r = 0 is the most frequent distance."' },
      fix: {
        de: 'Dichte an einer Stelle und Häufigkeit eines Abstands sind zweierlei. Zu r gehört eine ganze Kugelschale, deren Fläche 4πr² bei r = 0 verschwindet. Bei 1s liegt das Maximum von P(r) bei a₀.',
        zh: '某一点处的密度和某一距离出现的频率是两回事。距离 r 对应整个球壳，球壳面积 4πr² 在 r = 0 处为零。1s 的 P(r) 在 a₀ 处最大。',
        en: 'The density at a point and the frequency of a distance are two different things. A whole spherical shell belongs to r, and its area 4πr² vanishes at r = 0. For 1s the maximum of P(r) lies at a₀.'
      }
    },
    {
      claim: { de: '„Rot ist positiv geladen, Blau negativ.“', zh: '“红色带正电，蓝色带负电。”', en: '"Red is positively charged, blue negatively."' },
      fix: {
        de: 'Die Farben zeigen nur das Vorzeichen der Wellenfunktion ψ. Überall geht es um dasselbe negativ geladene Elektron, und die Wahrscheinlichkeit |ψ|² ist in roten wie in blauen Bereichen positiv.',
        zh: '颜色只表示波函数 ψ 的正负号。各处说的都是同一个带负电的电子，概率密度 |ψ|² 在红色和蓝色区域都是正的。',
        en: 'The colours only show the sign of the wave function ψ. Everywhere it is the same negatively charged electron, and the probability density |ψ|² is positive in red and blue regions alike.'
      }
    }
  ],
  life: {
    de: `**Rote Gasnebel:** In vielen leuchtenden Nebeln im Weltall fangen Protonen Elektronen ein. Beim Übergang von n = 3 nach n = 2 entsteht das rote Licht mit etwa 656 nm, das viele Astrofotos prägt.

**Sternspektren:** An den Spektrallinien erkennt man, dass in Sternen Wasserstoff vorhanden ist.

**Periodensystem:** Auch schwerere Atome haben s-, p- und d-Orbitale. Ihre Anzahl (1, 3, 5) mit je höchstens zwei Elektronen erklärt, warum die Blöcke im Periodensystem 2, 6 und 10 Spalten breit sind.

Im nächsten Thema, **Der Laser**, geht es darum, wie man Atome dazu bringt, beim Übergang zwischen Energieniveaus Licht im Gleichtakt auszusenden.`,
    zh: `**红色的气体星云：** 在宇宙中许多发光的星云里，质子俘获电子。电子从 n = 3 跃迁到 n = 2 时发出波长约 656 nm 的红光，许多天文照片的红色就来自它。

**恒星光谱：** 从光谱线可以知道恒星中存在氢。

**元素周期表：** 较重的原子也有 s、p、d 轨道。它们分别有 1、3、5 个，每个最多容纳两个电子，这就解释了为什么周期表中各区的宽度是 2、6 和 10 列。

在下一个主题**激光**中，你将了解怎样让原子在能级间跃迁时步调一致地发光。`,
    en: `**Red gas nebulae:** in many glowing nebulae in space, protons capture electrons. The transition from n = 3 to n = 2 produces the red light of about 656 nm that colours many astronomical photos.

**Star spectra:** spectral lines show that stars contain hydrogen.

**Periodic table:** heavier atoms also have s, p and d orbitals. Their numbers (1, 3, 5), with at most two electrons each, explain why the blocks of the periodic table are 2, 6 and 10 columns wide.

The next topic, **The laser**, is about how atoms are made to emit light in step when they change between energy levels.`
  },
  quiz: [
    {
      q: { de: 'Wie viele kugelförmige Knotenflächen hat das 3s-Orbital?', zh: '3s 轨道有多少个球形节面？', en: 'How many spherical nodal surfaces does the 3s orbital have?' },
      options: [{ de: '2', zh: '2 个', en: '2' }, { de: '0', zh: '0 个', en: '0' }, { de: '1', zh: '1 个', en: '1' }, { de: '3', zh: '3 个', en: '3' }],
      answer: 0,
      explain: { de: 'Kugelförmig sind n − l − 1 = 3 − 0 − 1 = 2 Knotenflächen.', zh: '球形节面有 n − l − 1 = 3 − 0 − 1 = 2 个。', en: 'There are n − l − 1 = 3 − 0 − 1 = 2 spherical nodal surfaces.' }
    },
    {
      q: { de: 'Ein Wasserstoffatom ist im Zustand n = 2. Wie viel Energie braucht man mindestens, um es zu ionisieren?', zh: '一个氢原子处于 n = 2 态。使它电离至少需要多少能量？', en: 'A hydrogen atom is in the state n = 2. What is the minimum energy needed to ionise it?' },
      options: [{ de: '3,4 eV', zh: '3.4 eV', en: '3.4 eV' }, { de: '13,6 eV', zh: '13.6 eV', en: '13.6 eV' }, { de: '10,2 eV', zh: '10.2 eV', en: '10.2 eV' }, { de: '1,5 eV', zh: '1.5 eV', en: '1.5 eV' }],
      answer: 0,
      explain: { de: 'Von E₂ = −3,4 eV muss das Elektron auf mindestens E = 0 gehoben werden.', zh: '必须把电子从 E₂ = −3.4 eV 至少提升到 E = 0。', en: 'The electron must be raised from E₂ = −3.4 eV to at least E = 0.' }
    },
    {
      q: { de: 'Welcher Zustand hat im Wasserstoffmodell dieselbe Energie wie 3s?', zh: '在氢原子模型中，哪个状态与 3s 能量相同？', en: 'In the hydrogen model, which state has the same energy as 3s?' },
      options: [{ de: '3d', zh: '3d', en: '3d' }, { de: '2s', zh: '2s', en: '2s' }, { de: '2p', zh: '2p', en: '2p' }, { de: '1s', zh: '1s', en: '1s' }],
      answer: 0,
      explain: { de: 'Die Energie hängt hier nur von n ab. 3s und 3d haben beide n = 3.', zh: '这里能量只取决于 n。3s 和 3d 的 n 都是 3。', en: 'Here the energy depends only on n. 3s and 3d both have n = 3.' }
    }
  ],
  ledger: [
    { v: 13.6, calc: () => 13.6, note: 'ground-state binding energy in eV' },
    { v: 3.4, calc: () => 13.6 / 4, note: '-E2' },
    { v: 1.51, calc: () => 13.6 / 9, note: '-E3' },
    { v: 1.5, calc: () => 13.6 / 9, note: '-E3 rounded (quiz option)' },
    { v: 10.2, calc: () => 13.6 - 13.6 / 4, note: 'E2 - E1' },
    { v: 6000, calc: () => 18000 / 3, note: 'points in cloud' },
    { v: 0.05, calc: () => 1 * 0.0529, note: 'rmax 1s in nm' },
    { v: 0.28, calc: () => (3 + Math.sqrt(5)) * 0.0529, note: 'rmax 2s in nm' },
    { v: 0.21, calc: () => 4 * 0.0529, note: 'rmax 2p in nm' },
    { v: 0.69, calc: () => { const P = r => r * r * (27 - 18 * r + 2 * r * r) ** 2 * Math.exp(-2 * r / 3); let b = 0; for (let r = 0.01; r < 40; r += 0.01) if (P(r) > P(b)) b = r; return b * 0.0529; }, note: 'rmax 3s in nm' },
    { v: 0.48, calc: () => 9 * 0.0529, note: 'rmax 3d in nm' },
    { v: 0.6, calc: () => 2 * 6 * 0.0529, note: 'picture width n=1 in nm' },
    { v: 1.5, calc: () => 2 * 14 * 0.0529, note: 'picture width n=2 in nm' },
    { v: 2.8, calc: () => 2 * 26 * 0.0529, note: 'picture width n=3 in nm' },
    { v: 0.053, calc: () => 0.0529, note: 'Bohr radius in nm' },
    { v: 1.89, calc: () => 13.6 / 4 - 13.6 / 9, note: 'E3 - E2 in eV' },
    { v: 1240, calc: () => 6.62607e-34 * 2.998e8 / 1.602177e-19 * 1e9, note: 'h c in eV nm' },
    { v: 656, calc: () => 1239.84 / (13.6 / 4 - 13.6 / 9), note: 'H-alpha in nm' }
  ]
});
