/* Q-D07 · Wissen: Der Tunneleffekt / 隧穿效应 / Quantum tunnelling */
Lab.deep({
  id: 'Q-D07',
  lead: {
    de: 'Ein Teilchen kann eine Energieschwelle durchqueren, für die seine Energie klassisch nicht reicht. Das ist der [[tunneleffekt]]. Die Wahrscheinlichkeit dafür sinkt sehr schnell, wenn die Barriere breiter oder höher wird.',
    zh: '按经典物理，粒子的能量不足以越过某个能量门槛时，它仍然可能穿过去。这就是[[tunneleffekt]]。势垒越宽或越高，穿过的概率下降得越快。',
    en: 'A particle can cross an energy threshold for which its energy is classically not enough. This is [[tunneleffekt]]. The probability for it falls very quickly when the barrier gets wider or higher.'
  },
  seen: {
    de: `Im Modell trifft ein Elektron mit E = 2 eV auf eine Potentialbarriere der Höhe V₀ = 5 eV und der Breite a = 0,3 nm. Die grüne Linie zeigt die Energie, der graue Block die Barriere. Du hattest vermutet, was nach der Quantenphysik geschieht, und dann **1000 Elektronen** losgeschickt. Die Anzeige nannte, wie viele durchkamen und wie viele reflektiert wurden: Meist sind es ungefähr 2 von 100. Die genaue Zahl ist bei jedem Versuch eine andere. Die Wahrscheinlichkeit T dagegen ist fest.

Danach hast du die violette Kurve |ψ|² betrachtet. Links schwankt sie, in der Barriere fällt sie steil ab, rechts ist sie klein und gleichmäßig. In der Skizze zeigt eine gestrichelte Kurve diesen rechten Teil vergrößert. Zum Schluss hast du Breite und Energie verändert:

<table><tr><th>E</th><th>a</th><th>T</th></tr><tr><td>2 eV</td><td>0,3 nm</td><td>1,85 %</td></tr><tr><td>2 eV</td><td>0,6 nm</td><td>0,00912 %</td></tr><tr><td>4 eV</td><td>0,3 nm</td><td>11,5 %</td></tr></table>

Doppelte Breite macht T etwa **200-mal** kleiner. Von 1000 Elektronen kommt dann meist keines durch. Mehr Energie macht T größer, obwohl 4 eV immer noch unter den 5 eV der Barriere liegen.`,
    zh: `模型中，一个能量 E = 2 eV 的电子射向高 V₀ = 5 eV、宽 a = 0.3 nm 的势垒。绿线表示能量，灰色方块是势垒。你先猜测按量子物理会发生什么，然后发射了 **1000 个电子**。读数给出有多少个穿过、多少个被反射：通常大约每 100 个中有 2 个穿过。每次实验的具体数目都不一样，而概率 T 是确定的。

接着你观察了紫色曲线 |ψ|²。它在左边起伏，在势垒中急剧下降，在右边很小而且均匀。在示意图中，一条虚线把右边这一段放大显示。最后你改变了宽度和能量：

<table><tr><th>E</th><th>a</th><th>T</th></tr><tr><td>2 eV</td><td>0.3 nm</td><td>1.85 %</td></tr><tr><td>2 eV</td><td>0.6 nm</td><td>0.00912 %</td></tr><tr><td>4 eV</td><td>0.3 nm</td><td>11.5 %</td></tr></table>

宽度加倍使 T 大约小了 **200 倍**，这时 1000 个电子中通常一个也穿不过去。能量增大则使 T 变大，尽管 4 eV 仍低于势垒的 5 eV。`,
    en: `In the model an electron with E = 2 eV meets a potential barrier of height V₀ = 5 eV and width a = 0.3 nm. The green line shows the energy, the grey block the barrier. You guessed what happens according to quantum physics and then sent **1000 electrons**. The readout told you how many got through and how many were reflected: usually it is about 2 in 100. The exact number is different in every run. The probability T, however, is fixed.

Next you looked at the violet curve |ψ|². On the left it goes up and down, inside the barrier it falls steeply, on the right it is small and even. In the sketch a dashed curve shows this right part magnified. Finally you changed width and energy:

<table><tr><th>E</th><th>a</th><th>T</th></tr><tr><td>2 eV</td><td>0.3 nm</td><td>1.85 %</td></tr><tr><td>2 eV</td><td>0.6 nm</td><td>0.00912 %</td></tr><tr><td>4 eV</td><td>0.3 nm</td><td>11.5 %</td></tr></table>

Twice the width makes T about **200 times** smaller. Then usually none of 1000 electrons gets through. More energy makes T larger, although 4 eV is still below the 5 eV of the barrier.`
  },
  why: {
    de: `Klassisch ist die Sache klar: Eine Kugel mit zu wenig Energie kommt nicht über den Hügel. Im Inneren des Hügels hätte sie eine negative kinetische Energie, und das gibt es für sie nicht.

In der Quantenphysik beschreibt man das Elektron durch die [[wellenfunktion]] ψ. Das Quadrat |ψ|² gibt an, wie wahrscheinlich man das Elektron an einer Stelle findet. ψ gehorcht der Schrödinger-Gleichung. Wo E größer als die potentielle Energie ist, schwingt ψ wie eine Welle. Wo E kleiner ist, also in der Barriere, bildet ψ keine Welle mit Bergen und Tälern. Der Betrag von ψ nimmt dort von links nach rechts exponentiell ab. Er wird nicht plötzlich null, denn ψ und die Steigung von ψ müssen an den Rändern stetig weiterlaufen.

Ist die Barriere schmal, ist am rechten Rand noch etwas von ψ übrig. Dort beginnt wieder eine Welle, mit derselben Wellenlänge wie links, aber mit kleinerer Amplitude. Gleiche Wellenlänge heißt gleiche Energie.

Ein Vergleich aus der Optik: Bei der Totalreflexion dringt das Lichtfeld ein winziges Stück hinter die Glasfläche ein und klingt dort schnell ab. Bringt man ein zweites Glasstück sehr nah heran, geht ein Teil des Lichts hinüber.

Links überlagern sich die einlaufende und die reflektierte Welle. Weil fast alles zurückläuft, schwankt |ψ|² dort stark.

Wichtig: Es wird kein Elektron zerteilt. Detektoren weit vor und weit hinter der Barriere weisen jedes einzelne Elektron entweder als Ganzes davor oder als Ganzes dahinter nach. |ψ|² sagt nur, wie oft das eine und das andere geschieht.`,
    zh: `按经典物理，事情很清楚：能量不够的球翻不过小山。在小山内部它的动能将是负的，而这对球来说是不可能的。

在量子物理中，电子用[[wellenfunktion]] ψ 来描述。它的平方 |ψ|² 表示在某处找到电子的可能性有多大。ψ 满足薛定谔方程。在 E 大于势能的地方，ψ 像波一样振荡；在 E 小于势能的地方，也就是势垒中，ψ 不形成有波峰和波谷的波，它的大小从左到右按指数减小。它不会突然变成零，因为 ψ 和它的斜率在边界处必须连续地延续下去。

如果势垒很窄，到右边界时 ψ 还剩下一些。从那里又开始一列波，波长与左边相同，但振幅较小。波长相同意味着能量相同。

来自光学的一个类比：发生全反射时，光场会渗入玻璃表面之外很小一段距离，并在那里迅速衰减。把第二块玻璃靠得非常近，就有一部分光跨过去。

左边是入射波和反射波的叠加。由于穿过的很少、几乎全部返回，那里的 |ψ|² 起伏很大。

重要的是：电子并没有被分开。在势垒前后较远处放置探测器，每一个电子要么整个在前面被探测到，要么整个在后面被探测到。|ψ|² 只说明这两种情况各有多常发生。`,
    en: `Classically the matter is clear: a ball with too little energy does not get over the hill. Inside the hill it would have negative kinetic energy, and that does not exist for a ball.

In quantum physics the electron is described by the [[wellenfunktion]] ψ. Its square |ψ|² tells how likely you are to find the electron at a place. ψ obeys the Schrödinger equation. Where E is larger than the potential energy, ψ oscillates like a wave. Where E is smaller, that is inside the barrier, ψ does not form a wave with crests and troughs. Its magnitude decreases exponentially there from left to right. It does not suddenly become zero, because ψ and its slope have to continue smoothly at the edges.

If the barrier is narrow, something of ψ is still left at the right edge. There a wave starts again, with the same wavelength as on the left but a smaller amplitude. The same wavelength means the same energy.

A comparison from optics: in total internal reflection the light field reaches a tiny distance beyond the glass surface and dies away quickly there. If you bring a second piece of glass very close, part of the light crosses over.

On the left the incoming and the reflected wave are superposed. Because little gets through and almost everything runs back, |ψ|² varies strongly there.

Important: no electron is split. Detectors far in front of and far behind the barrier register every single electron either as a whole in front or as a whole behind. |ψ|² only tells how often the one and the other happens.`
  },
  formula: {
    intro: {
      de: 'Für eine rechteckige Barriere und E < V₀ lässt sich die Schrödinger-Gleichung exakt lösen. In der Barriere gilt |ψ|² ~ e^(−2κx) (Hauptanteil, wenn die Barriere nicht zu schmal ist). Das Modell rechnet T mit der exakten Formel. Die Näherung mit ≈ gilt nur, wenn κa deutlich größer als 1 ist.',
      zh: '对于矩形势垒且 E < V₀，薛定谔方程可以严格求解。在势垒中有 |ψ|² ~ e^(−2κx)（当势垒不太窄时的主要部分）。模型用严格公式计算 T。带 ≈ 的近似式只在 κa 明显大于 1 时成立。',
      en: 'For a rectangular barrier and E < V₀ the Schrödinger equation can be solved exactly. Inside the barrier |ψ|² ~ e^(−2κx) (the main part, if the barrier is not too narrow). The model computes T with the exact formula. The approximation with ≈ holds only if κa is clearly larger than 1.'
    },
    eq: 'κ = √(2 m (V₀ − E)) / ħ    T = 1 / (1 + V₀² sinh²(κa) / (4 E (V₀ − E)))    T ≈ 16 E (V₀ − E) / V₀² · e^(−2κa)',
    read: {
      de: 'Kappa gleich Wurzel aus zwei m mal V null minus E, durch h quer. T ist ungefähr proportional zu e hoch minus zwei Kappa a.',
      zh: 'κ 等于根号下两倍 m 乘以 V₀ 减 E，再除以 ħ。T 大致与 e 的负二 κ a 次方成正比。',
      en: 'Kappa equals the square root of two m times V nought minus E, divided by h-bar. T is roughly proportional to e to the minus two kappa a.'
    },
    symbols: [
      ['T', { de: 'Durchgangswahrscheinlichkeit (ohne Einheit)', zh: '穿透概率（无单位）', en: 'transmission probability (no unit)' }],
      ['κ', { de: 'Abklingkonstante in 1/nm', zh: '衰减常数，单位 1/nm', en: 'decay constant in 1/nm' }],
      ['a', { de: 'Breite der Barriere in nm', zh: '势垒宽度，单位 nm', en: 'width of the barrier in nm' }],
      ['E, V₀', { de: 'Energie des Elektrons und Höhe der Barriere in eV', zh: '电子能量和势垒高度，单位 eV', en: 'energy of the electron and height of the barrier in eV' }],
      ['m, ħ', { de: 'Elektronenmasse (9,109 · 10⁻³¹ kg) und h / (2π)', zh: '电子质量（9.109 × 10⁻³¹ kg）和 h / (2π)', en: 'electron mass (9.109 · 10⁻³¹ kg) and h / (2π)' }],
      ['sinh', { de: 'Sinus hyperbolicus: sinh x = (eˣ − e⁻ˣ) / 2', zh: '双曲正弦：sinh x = (eˣ − e⁻ˣ) / 2', en: 'hyperbolic sine: sinh x = (eˣ − e⁻ˣ) / 2' }]
    ],
    example: {
      de: `**E = 2 eV, a = 0,3 nm:** Für Elektronen gilt κ = 5,123 /nm · √(V₀ − E in eV).

κ = 5,123 /nm · √3 = 8,87 /nm, also κa = 2,66

sinh(2,66) = 7,13, also sinh² = 50,8

V₀² / (4 E (V₀ − E)) = 25 / 24 = 1,042

T = 1 / (1 + 1,042 · 50,8) = 0,0185 = **1,85 %**

**Näherung:** 16 · 2 · 3 / 25 = 3,84 und e^(−5,32) = 0,00487, also T ≈ 3,84 · 0,00487 = 1,87 %. Das liegt dicht am genauen Wert.

**Doppelte Breite:** e^(−2κa) wird noch einmal mit 0,00487 multipliziert. Darum ist T etwa 200-mal kleiner.`,
      zh: `**E = 2 eV，a = 0.3 nm：** 对电子有 κ = 5.123 /nm × √(V₀ − E，单位 eV)。

κ = 5.123 /nm × √3 = 8.87 /nm，所以 κa = 2.66

sinh(2.66) = 7.13，所以 sinh² = 50.8

V₀² / (4 E (V₀ − E)) = 25 / 24 = 1.042

T = 1 / (1 + 1.042 × 50.8) = 0.0185 = **1.85 %**

**近似：** 16 × 2 × 3 / 25 = 3.84，e^(−5.32) = 0.00487，所以 T ≈ 3.84 × 0.00487 = 1.87 %，与精确值很接近。

**宽度加倍：** e^(−2κa) 再乘一次 0.00487，所以 T 大约小 200 倍。`,
      en: `**E = 2 eV, a = 0.3 nm:** for electrons κ = 5.123 /nm · √(V₀ − E in eV).

κ = 5.123 /nm · √3 = 8.87 /nm, so κa = 2.66

sinh(2.66) = 7.13, so sinh² = 50.8

V₀² / (4 E (V₀ − E)) = 25 / 24 = 1.042

T = 1 / (1 + 1.042 · 50.8) = 0.0185 = **1.85 %**

**Approximation:** 16 · 2 · 3 / 25 = 3.84 and e^(−5.32) = 0.00487, so T ≈ 3.84 · 0.00487 = 1.87 %. This is close to the exact value.

**Twice the width:** e^(−2κa) is multiplied once more by 0.00487. That is why T is about 200 times smaller.`
    },
    deeper: {
      de: 'Wie stark streut die Zahl bei 1000 Elektronen? Jedes kommt unabhängig mit p = 0,0185 durch. Der Erwartungswert ist 18,5, die Standardabweichung √(1000 · p · (1 − p)) ≈ 4,3. Die meisten Versuche liefern also etwa 10 bis 27. Bei a = 0,6 nm ist der Erwartungswert nur 0,09: In rund 91 % der Versuche kommt kein Elektron durch.',
      zh: '1000 个电子时，数目波动有多大？每个电子独立地以 p = 0.0185 的概率穿过。期望值是 18.5，标准差 √(1000 × p × (1 − p)) ≈ 4.3。所以大多数实验得到大约 10 到 27。a = 0.6 nm 时期望值只有 0.09：大约 91 % 的实验中没有电子穿过。',
      en: 'How much does the number scatter with 1000 electrons? Each gets through independently with p = 0.0185. The expected value is 18.5, the standard deviation √(1000 · p · (1 − p)) ≈ 4.3. So most runs give about 10 to 27. At a = 0.6 nm the expected value is only 0.09: in about 91 % of runs no electron gets through.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Das Elektron verliert in der Barriere Energie und kommt langsamer heraus.“', zh: '“电子在势垒中损失能量，出来时变慢了。”', en: '"The electron loses energy in the barrier and comes out slower."' },
      fix: {
        de: 'Die Welle hinter der Barriere hat dieselbe Wellenlänge wie die einlaufende. Also sind Energie und Geschwindigkeit dort gleich wie vorher. Kleiner ist nur die Wahrscheinlichkeit, das Elektron dort zu finden.',
        zh: '势垒后面的波与入射波波长相同，所以那里的能量和速度与之前一样。变小的只是在那里找到电子的概率。',
        en: 'The wave behind the barrier has the same wavelength as the incoming one. So energy and speed there are the same as before. Only the probability of finding the electron there is smaller.'
      }
    },
    {
      claim: { de: '„Das Elektron leiht sich Energie und springt über den Hügel.“', zh: '“电子借来一些能量，从山顶跳了过去。”', en: '"The electron borrows energy and jumps over the hill."' },
      fix: {
        de: 'In der Rechnung taucht keine geliehene Energie auf. Die stationäre Lösung hat überall dieselbe Energie E. ψ ist in der Barriere einfach nicht null und fällt dort ab.',
        zh: '计算中根本没有“借来的能量”。定态解处处具有同一个能量 E。ψ 在势垒中只是不为零，并且逐渐衰减。',
        en: 'No borrowed energy appears in the calculation. The stationary solution has the same energy E everywhere. ψ is simply not zero inside the barrier and falls off there.'
      }
    },
    {
      claim: { de: '„Doppelt so breit heißt halb so viele Elektronen.“', zh: '“宽度加倍，穿过的电子就减半。”', en: '"Twice as wide means half as many electrons."' },
      fix: {
        de: 'Die Abnahme ist exponentiell, nicht umgekehrt proportional. Jedes zusätzliche Stück Breite vervielfacht den bisherigen Wert mit demselben Faktor (bei nicht zu schmaler Barriere). Von 0,3 nm auf 0,6 nm sinkt T von 1,85 % auf 0,00912 %.',
        zh: '这种减小是指数式的，而不是反比关系。每增加同样一段宽度，原来的值就乘以同一个因子（势垒不太窄时）。从 0.3 nm 到 0.6 nm，T 由 1.85 % 降到 0.00912 %。',
        en: 'The decrease is exponential, not inversely proportional. Each extra piece of width multiplies the previous value by the same factor (for a barrier that is not too narrow). From 0.3 nm to 0.6 nm, T falls from 1.85 % to 0.00912 %.'
      }
    },
    {
      claim: { de: '„Auch ein Ball könnte mit etwas Glück durch eine Wand tunneln.“', zh: '“运气好的话，皮球也能隧穿过墙。”', en: '"With a bit of luck a ball could tunnel through a wall too."' },
      fix: {
        de: 'In κ steht die Masse unter der Wurzel. Für einen Ball ist κ unvorstellbar groß und die Wand viel breiter als ein Atom. Die Wahrscheinlichkeit ist so winzig, dass man das nie beobachten wird.',
        zh: 'κ 的根号下含有质量。对皮球来说，κ 大得无法想象，墙也比原子宽得多。概率小到永远观察不到。',
        en: 'The mass stands under the square root in κ. For a ball κ is unimaginably large and the wall far wider than an atom. The probability is so tiny that it will never be observed.'
      }
    }
  ],
  life: {
    de: `**[[rastertunnelmikroskop|Rastertunnelmikroskop]]:** Eine Spitze schwebt knapp über einer leitenden Oberfläche. Liegt eine Spannung an, so fließt ein Strom: Elektronen tunneln durch den Spalt. Weil der Strom exponentiell vom Abstand abhängt, lassen sich einzelne Atome abbilden.

**Flash-Speicher:** In einem USB-Stick tunneln Elektronen beim Schreiben und Löschen durch eine sehr dünne Oxidschicht.

**Alphazerfall:** Das Alphateilchen hat nicht genug Energie, um den Potentialwall des Kerns zu überwinden. Es tunnelt hinaus.

**Sonne:** Im Zentrum der Sonne ist die Bewegungsenergie der Protonen viel kleiner als ihre elektrische Abstoßungsschwelle. Sie verschmelzen dennoch, weil sie tunneln.

Im nächsten Thema, **Das Elektron im Kasten**, sperrst du ein Elektron zwischen zwei Wände ein und siehst, welche Energien es dort haben kann.`,
    zh: `**[[rastertunnelmikroskop]]：** 针尖悬在导电表面上方极近处。加上电压后，电子隧穿过间隙，形成电流。由于电流与距离成指数关系，可以拍出单个原子。

**闪存：** 在 U 盘中，写入和擦除时电子隧穿过一层极薄的氧化层。

**α 衰变：** α 粒子的能量不足以越过原子核的势垒，它是隧穿出来的。

**太阳：** 在太阳中心，质子的动能远低于它们之间的静电排斥势垒。它们仍能聚变，靠的就是隧穿。

在下一个主题**势阱中的电子**中，你将把一个电子关在两面墙之间，看看它在那里可以有哪些能量。`,
    en: `**[[rastertunnelmikroskop|Scanning tunnelling microscope]]:** a tip hovers just above a conducting surface. With a voltage applied, a current flows: electrons tunnel through the gap. Because the current depends exponentially on the distance, single atoms can be imaged.

**Flash memory:** in a USB stick, electrons tunnel through a very thin oxide layer during writing and erasing.

**Alpha decay:** the alpha particle does not have enough energy to get over the potential wall of the nucleus. It tunnels out.

**The Sun:** in the centre of the Sun the kinetic energy of the protons is far below the barrier of their electric repulsion. They fuse all the same, because they tunnel.

The next topic, **The electron in a box**, shuts an electron in between two walls and shows which energies it can have there.`
  },
  quiz: [
    {
      q: { de: 'Ein Elektron mit E < V₀ trifft auf eine Barriere. Wie verhält sich ψ **in** der Barriere?', zh: '一个 E < V₀ 的电子射向势垒。ψ 在势垒**内部**如何变化？', en: 'An electron with E < V₀ meets a barrier. How does ψ behave **inside** the barrier?' },
      options: [
        { de: 'Sie klingt exponentiell ab und schwingt nicht mehr räumlich.', zh: '按指数衰减，不再在空间上振荡。', en: 'It decays exponentially and no longer oscillates in space.' },
        { de: 'Sie ist überall in der Barriere genau null.', zh: '在整个势垒中恰好为零。', en: 'It is exactly zero everywhere in the barrier.' },
        { de: 'Sie läuft als Welle mit derselben Wellenlänge weiter.', zh: '像波一样以相同波长继续传播。', en: 'It runs on as a wave with the same wavelength.' }
      ],
      answer: 0,
      explain: { de: 'Für E < V₀ liefert die Schrödinger-Gleichung in der Barriere Exponentialfunktionen statt Wellen. Deshalb bleibt am anderen Rand noch etwas übrig.', zh: '当 E < V₀ 时，薛定谔方程在势垒中给出的是指数函数而不是波。因此在另一边界处还有剩余。', en: 'For E < V₀ the Schrödinger equation gives exponential functions inside the barrier instead of waves. So something is left at the other edge.' }
    },
    {
      q: { de: 'Ein Elektron und ein Proton haben dieselbe Energie E < V₀ und treffen auf gleiche Barrieren (gleiches V₀, gleiches a). Welches tunnelt eher?', zh: '一个电子和一个质子能量相同（E < V₀），射向相同的势垒（V₀ 和 a 都相同）。哪一个更容易隧穿？', en: 'An electron and a proton have the same energy E < V₀ and meet identical barriers (same V₀, same a). Which is more likely to tunnel?' },
      options: [
        { de: 'Das Elektron, weil es viel leichter ist.', zh: '电子，因为它轻得多。', en: 'The electron, because it is much lighter.' },
        { de: 'Das Proton, weil es schwerer ist.', zh: '质子，因为它更重。', en: 'The proton, because it is heavier.' },
        { de: 'Beide gleich, weil nur die Energie zählt.', zh: '两者一样，因为只有能量起作用。', en: 'Both equally, because only the energy counts.' }
      ],
      answer: 0,
      explain: { de: 'κ wächst mit √m. Beim Proton ist κ rund 43-mal so groß, ψ klingt also viel schneller ab.', zh: 'κ 随 √m 增大。质子的 κ 约为电子的 43 倍，ψ 衰减得快得多。', en: 'κ grows with √m. For the proton κ is about 43 times as large, so ψ decays much faster.' }
    },
    {
      q: { de: 'Ein Versuch mit 1000 Elektronen (E = 2 eV, a = 0,3 nm) liefert 21 durchgekommene, der nächste 16. Wie ist das zu erklären?', zh: '一次发射 1000 个电子的实验（E = 2 eV，a = 0.3 nm）有 21 个穿过，下一次是 16 个。如何解释？', en: 'One run with 1000 electrons (E = 2 eV, a = 0.3 nm) gives 21 through, the next 16. How is this explained?' },
      options: [
        { de: 'Jedes Elektron kommt zufällig durch; T ist nur die Wahrscheinlichkeit dafür.', zh: '每个电子能否穿过是随机的；T 只是穿过的概率。', en: 'Each electron gets through by chance; T is only the probability for it.' },
        { de: 'T hat sich zwischen den Versuchen geändert.', zh: '两次实验之间 T 改变了。', en: 'T changed between the runs.' },
        { de: 'Die Elektronen hatten im zweiten Versuch weniger Energie.', zh: '第二次实验中电子能量较小。', en: 'The electrons had less energy in the second run.' }
      ],
      answer: 0,
      explain: { de: 'E, a und V₀ sind gleich, also auch T = 1,85 %. Die Zahl der Treffer schwankt wie bei Würfeln um den Erwartungswert.', zh: 'E、a 和 V₀ 相同，所以 T = 1.85 % 也相同。穿过的个数像掷骰子一样在期望值附近波动。', en: 'E, a and V₀ are the same, so T = 1.85 % is too. The count scatters around the expected value, as with dice.' }
    }
  ],
  ledger: [
    { v: 1.85, calc: () => 100 / (1 + 25 * Math.sinh(5.1231 * Math.sqrt(3) * 0.3) ** 2 / 24), note: 'T in %, E=2, a=0.3' },
    { v: 0.00912, calc: () => 100 / (1 + 25 * Math.sinh(5.1231 * Math.sqrt(3) * 0.6) ** 2 / 24), note: 'T in %, E=2, a=0.6' },
    { v: 11.5, calc: () => 100 / (1 + 25 * Math.sinh(5.1231 * 0.3) ** 2 / 16), note: 'T in %, E=4, a=0.3' },
    { v: 200, calc: () => Math.round((1 + 25 * Math.sinh(5.1231 * Math.sqrt(3) * 0.6) ** 2 / 24) / (1 + 25 * Math.sinh(5.1231 * Math.sqrt(3) * 0.3) ** 2 / 24) / 100) * 100, note: 'ratio of T' },
    { v: 5.123, calc: () => Math.sqrt(2 * 9.109e-31 * 1.602e-19) / 1.0546e-34 / 1e9, note: 'κ per √eV in 1/nm' },
    { v: 8.87, calc: () => 5.1231 * Math.sqrt(3), note: 'κ' },
    { v: 2.66, calc: () => 5.1231 * Math.sqrt(3) * 0.3, note: 'κa' },
    { v: 7.13, calc: () => Math.sinh(5.1231 * Math.sqrt(3) * 0.3), note: 'sinh κa' },
    { v: 50.8, calc: () => Math.sinh(5.1231 * Math.sqrt(3) * 0.3) ** 2, note: 'sinh²' },
    { v: 1.042, calc: () => 25 / 24, note: 'prefactor' },
    { v: 0.0185, calc: () => 1 / (1 + 25 / 24 * Math.sinh(5.1231 * Math.sqrt(3) * 0.3) ** 2), note: 'T' },
    { v: 3.84, calc: () => 16 * 2 * 3 / 25, note: 'approx prefactor' },
    { v: 5.32, calc: () => 2 * 5.1231 * Math.sqrt(3) * 0.3, note: '2κa' },
    { v: 0.00487, calc: () => Math.exp(-2 * 5.1231 * Math.sqrt(3) * 0.3), note: 'exp' },
    { v: 1.87, calc: () => 100 * 3.84 * Math.exp(-2 * 5.1231 * Math.sqrt(3) * 0.3), note: 'approx T in %' },
    { v: 18.5, calc: () => 1000 * 0.0185, note: 'expected count' },
    { v: 4.3, calc: () => Math.sqrt(1000 * 0.0185 * 0.9815), note: 'standard deviation' },
    { v: 10, calc: () => Math.round(18.5 - 2 * 4.26), note: 'lower 2σ' },
    { v: 27, calc: () => Math.round(18.5 + 2 * 4.26), note: 'upper 2σ' },
    { v: 0.09, calc: () => 1000 * 0.0000912, note: 'expected count a=0.6' },
    { v: 91, calc: () => Math.round(100 * (1 - 0.0000912) ** 1000), note: 'P(none) in %' },
    { v: 43, calc: () => Math.round(Math.sqrt(1.67262e-27 / 9.10938e-31)), note: '√(mp/me)' }
  ]
});
