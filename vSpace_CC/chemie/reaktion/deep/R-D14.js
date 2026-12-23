/* R-D14 · Wissen: Treibhausgase / 温室气体 / Greenhouse gases */
Lab.deep({
  id: 'R-D14',
  lead: {
    de: 'Ein [[molekuel|Molekül]] kann Wärmestrahlung nur dann verschlucken, wenn sich beim Schwingen sein **Dipolmoment** ändert. Darum sind CO₂, Wasserdampf und Methan [[treibhausgas|Treibhausgase]], die viel häufigeren Gase N₂ und O₂ aber nicht.',
    zh: '[[molekuel|分子]]只有在振动时**偶极矩**发生变化，才能吸收热辐射。所以 CO₂、水蒸气和甲烷是[[treibhausgas]]，而含量多得多的 N₂ 和 O₂ 却不是。',
    en: 'A [[molekuel|molecule]] can swallow thermal radiation only if its **dipole moment** changes while it vibrates. That is why CO₂, water vapour and methane are [[treibhausgas|greenhouse gases]], but the far more common gases N₂ and O₂ are not.'
  },
  seen: {
    de: `Im Labor schwebte ein Molekül über einer Scheibe und schwang stark vergrößert. Daneben zeigte das Diagramm die Wärmestrahlung der Erde bei 288 K (etwa 15 °C) über der [[wellenzahl|Wellenzahl]], mit einem Streifen an der Stelle der gewählten Schwingung: rot, wenn sie IR-aktiv ist, grau, wenn nicht.

**N₂ und O₂:** Mit „Dipolmoment zeigen“ erschien bei keinem der beiden ein Pfeil, so weit die Atome auch schwangen. Die Anzeige meldete: „IR-inaktiv“.

**CO₂:** Bei der symmetrischen Streckschwingung blieb der Pfeil ebenfalls aus. Bei der Biegeschwingung und der asymmetrischen Streckschwingung tauchte er auf, verschwand beim Durchgang durch die Ruhelage und zeigte dann in die Gegenrichtung.

**H₂O und CH₄:** Das gewinkelte Wassermolekül hatte immer einen Pfeil, der sich beim Schwingen veränderte. Beim Methan erschien bei der symmetrischen Streckschwingung nie ein Pfeil, bei der Biege- und der asymmetrischen Streckschwingung dagegen schon.

Einige Werte aus der Anzeige:

<table><tr><th>Schwingung</th><th>Wellenzahl</th><th>λ</th><th>IR-aktiv?</th></tr><tr><td>CO₂, symmetrisch</td><td>1388 cm⁻¹</td><td>7,2 µm</td><td>nein</td></tr><tr><td>CO₂, Biegen</td><td>667 cm⁻¹</td><td>15,0 µm</td><td>ja</td></tr><tr><td>CO₂, asymmetrisch</td><td>2349 cm⁻¹</td><td>4,3 µm</td><td>ja</td></tr><tr><td>CH₄, symmetrisch</td><td>2917 cm⁻¹</td><td>3,4 µm</td><td>nein</td></tr></table>`,
    zh: `实验室里，一个分子悬在圆盘上方，以放得很大的幅度振动。旁边的图表给出了地球在 288 K（约 15 °C）时的热辐射随[[wellenzahl|波数]]的变化，并在所选振动的位置画出一条色带：有红外活性时是红色，没有时是灰色。

**N₂ 和 O₂：** 打开“显示偶极矩”后，无论原子振动多大，两者都没有出现箭头。读数显示：“红外非活性”。

**CO₂：** 对称伸缩振动时同样没有箭头。弯曲振动和不对称伸缩振动时箭头出现了，经过平衡位置时消失，然后指向相反方向。

**H₂O 和 CH₄：** 弯曲的水分子始终带有箭头，箭头在振动中不断变化。甲烷在对称伸缩振动时始终没有箭头，而在弯曲振动和不对称伸缩振动时则会出现箭头。

读数中的一些数值：

<table><tr><th>振动</th><th>波数</th><th>λ</th><th>红外活性？</th></tr><tr><td>CO₂，对称</td><td>1388 cm⁻¹</td><td>7.2 µm</td><td>无</td></tr><tr><td>CO₂，弯曲</td><td>667 cm⁻¹</td><td>15.0 µm</td><td>有</td></tr><tr><td>CO₂，不对称</td><td>2349 cm⁻¹</td><td>4.3 µm</td><td>有</td></tr><tr><td>CH₄，对称</td><td>2917 cm⁻¹</td><td>3.4 µm</td><td>无</td></tr></table>`,
    en: `In the lab a molecule floated above a disc and vibrated, greatly magnified. Next to it the diagram showed the Earth’s thermal radiation at 288 K (about 15 °C) against [[wellenzahl|wavenumber]], with a stripe at the position of the chosen vibration: red if it is IR-active, grey if not.

**N₂ and O₂:** With “Show the dipole moment” switched on, no arrow appeared for either, however far the atoms vibrated. The readout said: “IR-inactive”.

**CO₂:** In the symmetric stretch there was no arrow either. In the bending vibration and the asymmetric stretch it appeared, vanished when passing through the rest position and then pointed the opposite way.

**H₂O and CH₄:** The bent water molecule always had an arrow, which changed as it vibrated. For methane no arrow ever appeared in the symmetric stretch, but one did in the bending vibration and the asymmetric stretch.

Some values from the readout:

<table><tr><th>Vibration</th><th>Wavenumber</th><th>λ</th><th>IR-active?</th></tr><tr><td>CO₂, symmetric</td><td>1388 cm⁻¹</td><td>7.2 µm</td><td>no</td></tr><tr><td>CO₂, bending</td><td>667 cm⁻¹</td><td>15.0 µm</td><td>yes</td></tr><tr><td>CO₂, asymmetric</td><td>2349 cm⁻¹</td><td>4.3 µm</td><td>yes</td></tr><tr><td>CH₄, symmetric</td><td>2917 cm⁻¹</td><td>3.4 µm</td><td>no</td></tr></table>`
  },
  why: {
    de: `Licht und Wärmestrahlung sind elektromagnetische Wellen: In ihnen wechselt ein elektrisches Feld ständig seine Richtung. Dieses Feld zieht positive Ladungen in die eine und negative in die andere Richtung. Ein Molekül, dessen Ladungsschwerpunkte sich beim Schwingen gegeneinander verschieben, kann davon „angestoßen“ werden.

Das ist wie beim Anschubsen einer Schaukel: Es klappt, wenn der Takt passt und du die Schaukel auch wirklich greifen kannst. Der Takt ist die Frequenz der Strahlung, die zur Schwingung des Moleküls passen muss. Der „Griff“ ist das sich ändernde Dipolmoment.

In den [[polare_bindung|polaren Bindungen]] von CO₂ tragen die O-Atome eine negative Teilladung, das C-Atom eine positive, weil Sauerstoff die höhere [[elektronegativitaet|Elektronegativität]] hat. Weil das Molekül linear und symmetrisch ist, heben sich die beiden Teildipole in der Ruhelage auf. Bei der symmetrischen Streckschwingung bleibt das so. Beim Verbiegen oder beim ungleichen Strecken geht die Symmetrie verloren, und ein Dipolmoment entsteht. Ein unpolares Molekül kann also trotzdem IR-Strahlung verschlucken.

Bei N₂ und O₂ sind beide Atome gleich. Keines zieht die Elektronen stärker an, also gibt es in keinem Moment ein Dipolmoment.

Nach dem Verschlucken gibt das angeregte Molekül die Energie weiter: meist durch Stöße an andere Luftteilchen, die Luft wird wärmer. Die warme Luft strahlt selbst wieder IR ab, in alle Richtungen, also auch zurück zum Boden. Deshalb wird die Erde ihre Wärme schwerer los. Ohne diesen natürlichen [[treibhauseffekt|Treibhauseffekt]] läge die mittlere Temperatur am Boden bei etwa −18 °C statt bei etwa +15 °C. Zusätzliches CO₂ verstärkt den Effekt.

Wie wichtig eine Schwingung ist, hängt auch davon ab, **wo** sie liegt. In der Modellkurve liegt das Maximum bei etwa 565 cm⁻¹. Bei 667 cm⁻¹ erreicht die Kurve noch rund 96 % davon, bei 2349 cm⁻¹ nur etwa 0,9 %. Darum zählt beim CO₂ vor allem die Biegeschwingung. Über der Wellenlänge statt der Wellenzahl aufgetragen, läge das Maximum der Kurve bei etwa 10 µm; „wo das Maximum ist“ hängt also von der Art der Auftragung ab.

Das Modell ist vereinfacht: In echten Gasen dreht sich das Molekül auch, und statt eines einzigen Werts entsteht eine breite Bande aus vielen Linien. Der Streifen im Diagramm ist nur schematisch.`,
    zh: `光和热辐射都是电磁波：其中的电场不断改变方向。这个电场把正电荷拉向一边，把负电荷拉向另一边。如果分子在振动时正负电荷中心相对移动，它就能被电场“推动”。

这就像推秋千：节拍要对得上，而且你得真的能抓住秋千。节拍就是辐射的频率，它必须与分子振动相匹配；“把手”就是变化着的偶极矩。

在 CO₂ 的[[polare_bindung|极性键]]中，氧的[[elektronegativitaet|电负性]]较大，所以 O 原子带部分负电荷，C 原子带部分正电荷。由于分子是直线形且对称的，在平衡位置时两个分偶极互相抵消。对称伸缩振动中一直如此。而在弯曲或不对称伸缩时对称性被打破，偶极矩就出现了。所以整体无极性的分子也可以吸收红外辐射。

N₂ 和 O₂ 的两个原子相同，谁也不能更强地吸引电子，因此任何时刻都没有偶极矩。

吸收之后，受激分子把能量传出去：多数是通过碰撞传给空气中的其他粒子，空气变暖。变暖的空气自己又向各个方向发射红外线，其中也包括返回地面。所以地球更难冷却。如果没有这种天然的[[treibhauseffekt|温室效应]]，地面平均温度约为 −18 °C，而不是约 +15 °C。增加的 CO₂ 会加强这一效应。

一种振动有多重要，还取决于它位于**哪里**。模型曲线的最大值在约 565 cm⁻¹ 处。在 667 cm⁻¹ 处曲线仍有最大值的约 96 %，在 2349 cm⁻¹ 处只有约 0.9 %。所以对 CO₂ 来说，最关键的是弯曲振动。如果按波长而不是波数作图，曲线的最大值会在约 10 µm 处；可见“最大值在哪里”与作图方式有关。

这个模型是简化的：真实气体中的分子还会转动，因此得到的不是单一数值，而是由很多谱线组成的宽吸收带。图表中的色带只是示意。`,
    en: `Light and thermal radiation are electromagnetic waves: inside them an electric field keeps changing direction. This field pulls positive charges one way and negative charges the other way. A molecule whose centres of charge move against each other as it vibrates can be “pushed” by it.

It is like pushing a swing: it works if the rhythm fits and you can actually get hold of the swing. The rhythm is the frequency of the radiation, which must match the molecule’s vibration. The “handle” is the changing dipole moment.

In the [[polare_bindung|polar bonds]] of CO₂ the O atoms carry a negative partial charge and the C atom a positive one, because oxygen has the higher [[elektronegativitaet|electronegativity]]. Since the molecule is linear and symmetrical, the two partial dipoles cancel in the rest position. In the symmetric stretch this stays so. In bending or uneven stretching the symmetry is lost and a dipole moment appears. So a non-polar molecule can still swallow IR radiation.

In N₂ and O₂ both atoms are the same. Neither pulls the electrons more strongly, so there is no dipole moment at any instant.

After absorbing, the excited molecule passes the energy on: mostly by collisions with other air particles, and the air gets warmer. The warm air itself radiates IR again, in all directions, so also back to the ground. That is why the Earth cools less easily. Without this natural [[treibhauseffekt|greenhouse effect]] the mean temperature at the ground would be about −18 °C instead of about +15 °C. Additional CO₂ strengthens the effect.

How important a vibration is also depends on **where** it lies. In the model curve the maximum is at about 565 cm⁻¹. At 667 cm⁻¹ the curve still reaches about 96 % of it, at 2349 cm⁻¹ only about 0.9 %. That is why for CO₂ the bending vibration counts most. Plotted against wavelength instead of wavenumber, the curve would peak at about 10 µm; so “where the maximum is” depends on the kind of plot.

The model is simplified: in real gases the molecule also rotates, and instead of a single value you get a broad band of many lines. The stripe in the diagram is only schematic.`
  },
  formula: {
    intro: {
      de: 'Die [[wellenzahl|Wellenzahl]] sagt, wie viele Wellenlängen in 1 cm passen. Aus ihr erhältst du die Wellenlänge. 1 cm sind 10 000 µm.',
      zh: '[[wellenzahl|波数]]表示 1 cm 长度里能放下多少个波长。由它可以求出波长。1 cm 等于 10 000 µm。',
      en: 'The [[wellenzahl|wavenumber]] says how many wavelengths fit into 1 cm. From it you get the wavelength. 1 cm is 10,000 µm.'
    },
    eq: 'λ = 1 / ν̃',
    read: {
      de: 'Lambda gleich eins durch nu-Schlange. Mit Zahlen: λ in µm = 10 000 geteilt durch ν̃ in cm⁻¹.',
      zh: 'λ 等于波数分之一。代入数值时：以 µm 为单位的 λ = 10 000 除以以 cm⁻¹ 为单位的波数。',
      en: 'lambda equals one over nu tilde. With numbers: λ in µm = 10,000 divided by ν̃ in cm⁻¹.'
    },
    symbols: [
      ['λ', { de: 'Wellenlänge der Strahlung (m, hier µm)', zh: '辐射的波长（m，这里用 µm）', en: 'wavelength of the radiation (m, here µm)' }],
      ['ν̃', { de: 'Wellenzahl (cm⁻¹); je größer, desto höher Frequenz und Photonenenergie', zh: '波数（cm⁻¹）；越大，频率和光子能量越高', en: 'wavenumber (cm⁻¹); the larger it is, the higher the frequency and photon energy' }]
    ],
    example: {
      de: `Biegeschwingung von CO₂: λ = 10 000 / 667 µm ≈ **15,0 µm**.

Asymmetrische Streckschwingung: λ = 10 000 / 2349 µm ≈ **4,3 µm**. Beide Werte stehen in der Anzeige. Die kürzere Wellenlänge gehört zur energiereicheren Strahlung.`,
      zh: `CO₂ 的弯曲振动：λ = 10 000 / 667 µm ≈ **15.0 µm**。

不对称伸缩振动：λ = 10 000 / 2349 µm ≈ **4.3 µm**。这两个值都出现在读数中。波长较短的辐射能量较高。`,
      en: `Bending vibration of CO₂: λ = 10,000 / 667 µm ≈ **15.0 µm**.

Asymmetric stretch: λ = 10,000 / 2349 µm ≈ **4.3 µm**. Both values appear in the readout. The shorter wavelength belongs to the more energetic radiation.`
    },
    deeper: {
      de: 'Das Dipolmoment berechnet das Modell als μ = Σ q·r (Ladung mal Ort, über alle Atome). Bei CO₂ tragen die O-Atome je −0,35 Elementarladungen. Bewegen sich beide gleich weit nach außen, bleiben ihre Beiträge entgegengesetzt gleich groß: μ = 0. Bewegen sich beide nach links und das C-Atom nach rechts, addieren sich die Verschiebungen zu μ ≠ 0.',
      zh: '模型按 μ = Σ q·r（电荷乘位置，对所有原子求和）计算偶极矩。CO₂ 中每个 O 原子带 −0.35 个元电荷。若两个 O 向外移动相同距离，它们的贡献始终大小相等、方向相反：μ = 0。若两个 O 向左、C 向右移动，位移的效果相加，μ ≠ 0。',
      en: 'The model calculates the dipole moment as μ = Σ q·r (charge times position, summed over all atoms). In CO₂ each O atom carries −0.35 elementary charges. If both move outwards equally, their contributions stay equal and opposite: μ = 0. If both move left and the C atom moves right, the shifts add up to μ ≠ 0.'
    }
  },
  mistakes: [
    {
      claim: { de: '„CO₂ ist unpolar, also kann es keine IR-Strahlung aufnehmen.“', zh: '“CO₂ 是非极性分子，所以不能吸收红外线。”', en: '"CO₂ is non-polar, so it cannot take up IR radiation."' },
      fix: {
        de: 'Entscheidend ist nicht das Dipolmoment in Ruhe, sondern ob es sich beim Schwingen **ändert**. Beim Biegen und beim asymmetrischen Strecken von CO₂ ändert es sich.',
        zh: '关键不在于静止时有没有偶极矩，而在于振动时它是否**变化**。CO₂ 弯曲和不对称伸缩时，偶极矩是变化的。',
        en: 'What matters is not the dipole moment at rest but whether it **changes** during a vibration. It does when CO₂ bends and stretches asymmetrically.'
      }
    },
    {
      claim: { de: '„Je häufiger ein Gas in der Luft ist, desto stärker heizt es.“', zh: '“一种气体在空气中越多，温室作用就越强。”', en: '"The more common a gas is in the air, the more it warms."' },
      fix: {
        de: 'N₂ und O₂ machen 99 % der Luft aus und sind trotzdem keine Treibhausgase. CO₂ kommt nur zu etwa 0,04 % vor und wirkt deutlich.',
        zh: 'N₂ 和 O₂ 占空气的 99 %，却不是温室气体。CO₂ 只占约 0.04 %，作用却很明显。',
        en: 'N₂ and O₂ make up 99 % of the air and still are not greenhouse gases. CO₂ is only about 0.04 % and has a clear effect.'
      }
    },
    {
      claim: { de: '„Treibhausgase halten das Sonnenlicht fest.“', zh: '“温室气体截住的是太阳光。”', en: '"Greenhouse gases trap the sunlight."' },
      fix: {
        de: 'Das sichtbare Sonnenlicht geht durch CO₂ und Methan fast ungehindert hindurch. Sie verschlucken vor allem die unsichtbare Wärmestrahlung, die die Erde selbst abgibt.',
        zh: '可见的太阳光几乎不受阻碍地穿过 CO₂ 和甲烷。它们主要吸收的是地球自身发出的看不见的热辐射。',
        en: 'Visible sunlight passes almost unhindered through CO₂ and methane. They mainly swallow the invisible thermal radiation that the Earth itself gives off.'
      }
    },
    {
      claim: { de: '„Methan ist nur so wenig da, dass es egal ist.“', zh: '“甲烷含量很少，所以无关紧要。”', en: '"There is so little methane that it does not matter."' },
      fix: {
        de: 'Pro Kilogramm wirkt Methan über 100 Jahre etwa 28-mal so stark wie CO₂. Auch kleine Mengen, etwa aus Rindermägen, Reisfeldern oder undichten Gasleitungen, fallen deshalb ins Gewicht.',
        zh: '按每千克计，甲烷在 100 年内的作用约为 CO₂ 的 28 倍。因此即使量很少，例如来自牛胃、稻田或漏气的燃气管道，也不容忽视。',
        en: 'Per kilogram, methane is about 28 times as effective as CO₂ over 100 years. So even small amounts, for instance from cattle stomachs, rice fields or leaking gas pipes, carry weight.'
      }
    }
  ],
  life: {
    de: `**CO₂-Ampel im Klassenzimmer:** Viele dieser Messgeräte schicken Infrarotstrahlung durch die Raumluft und messen, wie viel davon bei etwa 4,3 µm fehlt. Je mehr CO₂, desto mehr wird verschluckt.

**IR-Spektroskopie:** In der Chemie erkennt man mit der [[ir_spektroskopie|IR-Spektroskopie]] Stoffe daran, bei welchen Wellenzahlen sie Strahlung verschlucken.

**Klare und bewölkte Nächte:** In trockenen, klaren Nächten kühlt der Boden stark ab. Feuchte Luft und Wolken strahlen mehr Wärme zurück, die Nacht bleibt milder.

In der nächsten Lektion „Kalk, Kohlenstoffdioxid und Tropfsteine“ sieht man, was CO₂ in Wasser mit Kalkstein macht.`,
    zh: `**教室里的 CO₂ 指示灯：** 许多这类仪器让红外线穿过室内空气，测量在约 4.3 µm 处少了多少。CO₂ 越多，被吸收的就越多。

**红外光谱：** 化学中用[[ir_spektroskopie|红外光谱法]]根据物质在哪些波数处吸收辐射来识别它们。

**晴夜与阴夜：** 干燥晴朗的夜晚，地面降温很快。潮湿的空气和云层把更多热量辐射回来，夜里就比较暖和。

下一课“石灰、二氧化碳与钟乳石”将看到，水中的 CO₂ 对石灰石有什么作用。`,
    en: `**CO₂ traffic light in the classroom:** many of these devices send infrared radiation through the room air and measure how much is missing at about 4.3 µm. The more CO₂, the more is swallowed.

**IR spectroscopy:** chemists use [[ir_spektroskopie|IR spectroscopy]] to identify substances by the wavenumbers at which they swallow radiation.

**Clear and cloudy nights:** on dry, clear nights the ground cools sharply. Moist air and clouds radiate more heat back, so the night stays milder.

The next lesson, “Lime, carbon dioxide and dripstones”, shows what CO₂ in water does to limestone.`
  },
  quiz: [
    {
      q: { de: 'Welches dieser Teilchen kann durch eine Schwingung IR-Strahlung verschlucken?', zh: '下列哪种粒子能通过振动吸收红外辐射？', en: 'Which of these particles can swallow IR radiation through a vibration?' },
      options: [
        { de: 'HCl (Chlorwasserstoff)', zh: 'HCl（氯化氢）', en: 'HCl (hydrogen chloride)' },
        { de: 'H₂', zh: 'H₂', en: 'H₂' },
        { de: 'Cl₂', zh: 'Cl₂', en: 'Cl₂' },
        { de: 'He-Atom', zh: 'He 原子', en: 'He atom' }
      ],
      answer: 0,
      explain: { de: 'HCl hat verschiedene Atome und damit ein Dipolmoment, das sich beim Strecken ändert. H₂ und Cl₂ bestehen aus gleichen Atomen, He hat keine Bindung und keine Schwingung.', zh: 'HCl 由不同原子组成，因而有偶极矩，伸缩时偶极矩变化。H₂ 和 Cl₂ 由相同原子组成；He 没有化学键，也没有振动。', en: 'HCl has two different atoms and so a dipole moment that changes on stretching. H₂ and Cl₂ consist of identical atoms; He has no bond and no vibration.' }
    },
    {
      q: { de: 'Die Biegeschwingung von H₂O liegt bei 1595 cm⁻¹. Welche Wellenlänge gehört dazu?', zh: 'H₂O 的弯曲振动在 1595 cm⁻¹ 处。对应的波长是多少？', en: 'The bending vibration of H₂O lies at 1595 cm⁻¹. What wavelength belongs to it?' },
      options: [
        { de: 'etwa 6,3 µm', zh: '约 6.3 µm', en: 'about 6.3 µm' },
        { de: 'etwa 16 µm', zh: '约 16 µm', en: 'about 16 µm' },
        { de: 'etwa 0,6 µm', zh: '约 0.6 µm', en: 'about 0.6 µm' },
        { de: 'etwa 1595 µm', zh: '约 1595 µm', en: 'about 1595 µm' }
      ],
      answer: 0,
      explain: { de: 'λ = 10 000 / 1595 µm ≈ 6,3 µm.', zh: 'λ = 10 000 / 1595 µm ≈ 6.3 µm。', en: 'λ = 10,000 / 1595 µm ≈ 6.3 µm.' }
    },
    {
      q: { de: 'Warum ist die asymmetrische Streckschwingung von CO₂ (2349 cm⁻¹) für den Treibhauseffekt weniger wichtig als die Biegeschwingung?', zh: '为什么就温室效应而言，CO₂ 的不对称伸缩振动（2349 cm⁻¹）不如弯曲振动重要？', en: 'Why is the asymmetric stretch of CO₂ (2349 cm⁻¹) less important for the greenhouse effect than the bending vibration?' },
      options: [
        { de: 'Bei 2349 cm⁻¹ strahlt die Erde kaum Wärme ab.', zh: '地球在 2349 cm⁻¹ 处几乎不辐射热量。', en: 'The Earth emits hardly any heat at 2349 cm⁻¹.' },
        { de: 'Sie ist IR-inaktiv.', zh: '它没有红外活性。', en: 'It is IR-inactive.' },
        { de: 'CO₂ kann nur eine Schwingung gleichzeitig nutzen, und das ist immer die Biegeschwingung.', zh: 'CO₂ 只能利用一种振动，而且总是弯曲振动。', en: 'CO₂ can use only one vibration, and it is always the bending one.' }
      ],
      answer: 0,
      explain: { de: 'Sie ist IR-aktiv, liegt aber weit rechts vom Maximum: Die Modellkurve hat dort nur etwa 0,9 % ihres Höchstwerts.', zh: '它是红外活性的，但位于最大值右侧很远处：模型曲线在那里只有最大值的约 0.9 %。', en: 'It is IR-active, but lies far to the right of the maximum: the model curve has only about 0.9 % of its peak value there.' }
    }
  ],
  ledger: [
    { v: 7.2, calc: () => 10000 / 1388, note: 'CO2 sym λ (µm)' },
    { v: 15.0, calc: () => 10000 / 667, note: 'CO2 bend λ' },
    { v: 4.3, calc: () => 10000 / 2349, note: 'CO2 asym λ' },
    { v: 3.4, calc: () => 10000 / 2917, note: 'CH4 sym λ' },
    { v: 565, calc: () => { let b = 1, m = 0; for (let w = 1; w < 2000; w++) { const p = w ** 3 / (Math.exp(1.4388 * w / 288) - 1); if (p > m) { m = p; b = w; } } return b; }, note: 'peak of Planck per wavenumber at 288 K' },
    { v: 96, calc: () => { const P = w => w ** 3 / (Math.exp(1.4388 * w / 288) - 1); return 100 * P(667) / P(565); }, note: '% of maximum at 667' },
    { v: 0.9, calc: () => { const P = w => w ** 3 / (Math.exp(1.4388 * w / 288) - 1); return 100 * P(2349) / P(565); }, note: '% of maximum at 2349' },
    { v: 10, calc: () => 2898 / 288, approx: true, note: 'Wien peak in µm' },
    { v: 6.3, calc: () => 10000 / 1595, note: 'quiz 2' }
  ]
});
