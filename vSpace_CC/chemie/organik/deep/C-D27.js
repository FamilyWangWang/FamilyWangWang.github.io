/* C-D27 · Wissen: Optische Aktivität – das Polarimeter / 旋光性：旋光仪 / Optical activity: the polarimeter */
Lab.deep({
  id: 'C-D27',
  lead: {
    de: 'Ein Polarimeter macht den Unterschied zwischen [[enantiomer|Enantiomeren]] zu einer Zahl: dem Drehwinkel α. Er verrät, **in welche Richtung** eine Lösung die Schwingungsebene des Lichts dreht und – bei bekanntem Stoff – **wie viele** drehende Moleküle im Lichtweg liegen.',
    zh: '旋光仪把[[enantiomer|对映异构体]]之间的差别变成一个数：旋转角 α。它告诉我们，溶液使光的振动面**向哪个方向**旋转，如果物质已知，还能知道光路上有**多少**能使它旋转的分子。',
    en: 'A polarimeter turns the difference between [[enantiomer|enantiomers]] into a number: the angle of rotation α. It tells you **which way** a solution turns the plane of vibration of light and, if the substance is known, **how many** rotating molecules lie in the light path.'
  },
  seen: {
    de: `Mit Wasser im Rohr und dem Analysator auf 0° kam alles Licht durch: **100 %**. Dann kamen Zuckerlösungen ins Rohr. Die Anzeige meldet die Helligkeit hinter dem Analysator, und du hast ihn gedreht, bis es wieder am hellsten war:

<table><tr><th>Probe, c, l</th><th>Helligkeit bei 0°</th><th>Drehwinkel α</th></tr><tr><td>Saccharose, 0,2 g/mL, 1 dm</td><td>94,7 %</td><td>+13,3°</td></tr><tr><td>Saccharose, 0,2 g/mL, 2 dm</td><td>80,0 %</td><td>+26,6°</td></tr><tr><td>Fructose, 0,1 g/mL, 1 dm</td><td>97,4 %</td><td>−9,2°</td></tr></table>

Beim Invertzucker (0,2 g/mL, 1 dm) stand der Analysator schon auf −4°: wieder 100 %. Die Schwingungspfeile im Rohr zeigen, dass sich die Ebene **entlang des Rohrs** Stück für Stück weiterdreht (bei so kleinen Winkeln nur leicht zu erkennen).

In der Quizfrage steckte eine Glucoselösung (0,1 g/mL, 2 dm) im Rohr, der Analysator stand auf +10,5°. Rechne nach: [α] · c · l = 52,7 · 0,1 · 2. Halbe Konzentration und doppelte Länge bedeuten ebenso viele Glucosemoleküle im Lichtweg wie bei 0,2 g/mL im 1-dm-Rohr.

**Genau hingeschaut:** Nahe am Maximum ändert sich die Helligkeit kaum. Selbst 4° neben dem richtigen Winkel kommen noch 99,5 % des Lichts durch. Achte deshalb auf die Nachkommastelle der Anzeige.`,
    zh: `管中装水、检偏器在 0° 时，光全部通过：**100%**。然后管中换成糖溶液。读数给出检偏器后的亮度，你转动检偏器，直到再次最亮：

<table><tr><th>样品、c、l</th><th>0° 时的亮度</th><th>旋转角 α</th></tr><tr><td>蔗糖，0.2 g/mL，1 dm</td><td>94.7%</td><td>+13.3°</td></tr><tr><td>蔗糖，0.2 g/mL，2 dm</td><td>80.0%</td><td>+26.6°</td></tr><tr><td>果糖，0.1 g/mL，1 dm</td><td>97.4%</td><td>−9.2°</td></tr></table>

对转化糖（0.2 g/mL，1 dm），检偏器已经设在 −4°：亮度又是 100%。管中显示振动方向的箭头表明，振动面**沿着样品管**一段一段地继续旋转（角度这么小，只能看出轻微的变化）。

在测验题那一步，管中是葡萄糖溶液（0.1 g/mL，2 dm），检偏器设在 +10.5°。验算一下：[α] · c · l = 52.7 × 0.1 × 2。浓度减半而长度加倍，光路上的葡萄糖分子数与 0.2 g/mL、1 dm 管时一样多。

**仔细观察：** 在最亮处附近，亮度几乎不变。即使偏离正确角度 4°，仍有 99.5% 的光通过。所以要留意读数的小数位。`,
    en: `With water in the tube and the analyser at 0° all the light got through: **100 %**. Then sugar solutions went into the tube. The display gives the brightness behind the analyser, and you turned it until it was brightest again:

<table><tr><th>sample, c, l</th><th>brightness at 0°</th><th>angle α</th></tr><tr><td>sucrose, 0.2 g/mL, 1 dm</td><td>94.7 %</td><td>+13.3°</td></tr><tr><td>sucrose, 0.2 g/mL, 2 dm</td><td>80.0 %</td><td>+26.6°</td></tr><tr><td>fructose, 0.1 g/mL, 1 dm</td><td>97.4 %</td><td>−9.2°</td></tr></table>

For invert sugar (0.2 g/mL, 1 dm) the analyser was already set to −4°: 100 % again. The vibration arrows in the tube show that the plane keeps turning bit by bit **along the tube** (only slightly visible at such small angles).

In the quiz step the tube held a glucose solution (0.1 g/mL, 2 dm), and the analyser was set to +10.5°. Check it: [α] · c · l = 52.7 · 0.1 · 2. Half the concentration and twice the length mean just as many glucose molecules in the light path as with 0.2 g/mL in the 1 dm tube.

**Look closely:** near the maximum the brightness hardly changes. Even 4° away from the correct angle 99.5 % of the light still gets through. So watch the decimal place of the display.`
  },
  why: {
    de: `**Der Analysator.** Er lässt nur den Anteil des Lichts durch, der in seiner Richtung schwingt. Bilden Schwingungsebene und Analysator den Winkel φ, so kommt der Anteil **cos² φ** durch (Gesetz von Malus, ideale Filter ohne Verluste). Die Kurve ist bei φ = 0° ganz flach. Echte Geräte suchen deshalb lieber die **Dunkelheit** oder vergleichen zwei Felder gleicher Helligkeit (Halbschatten): Das Auge merkt dort kleine Änderungen viel besser.

**Warum dreht sich die Ebene?** Linear [[polarisation|polarisiertes Licht]] kann man sich als zwei kreisförmig polarisierte Wellen denken, eine linksherum und eine rechtsherum. In einer chiralen Lösung sind beide ein winziges bisschen verschieden schnell – so wie eine Schraube in eine Mutter mit Rechtsgewinde anders passt als eine mit Linksgewinde. Dadurch geraten die Wellen gegeneinander aus dem Takt, und ihre Summe schwingt in einer gedrehten Ebene. Jede Schicht der Lösung trägt ihren Teil bei. Deshalb zählt nur, wie vielen Molekülen das Licht begegnet: c mal l.

**Warum heben sich die Richtungen nicht auf?** In der Lösung taumeln die Moleküle und zeigen in alle Richtungen. Eine Rechtsschraube bleibt aber eine Rechtsschraube, egal von welcher Seite man sie ansieht. So mittelt sich die Händigkeit nicht weg. Spiegelt man die ganze Anordnung, wird aus jedem Molekül sein [[enantiomer|Enantiomer]] und aus der Rechtsdrehung eine Linksdrehung. Deshalb drehen Enantiomere unter gleichen Bedingungen gleich stark und entgegengesetzt. Bei einem achiralen Stoff sieht das Spiegelbild der Lösung im Mittel genauso aus wie die Lösung selbst. Seine Drehung müsste zugleich α und −α sein: Sie ist null.

**Die spezifische Drehung** [α] hängt von der Wellenlänge, der Temperatur und dem Lösungsmittel ab. Darum misst man genormt, meist mit dem gelben Natriumlicht (589 nm). Aus der Formel des Moleküls oder aus R und S kann man die Drehrichtung nicht einfach ablesen.`,
    zh: `**检偏器。** 它只让沿它的方向振动的那部分光通过。若振动面与检偏器成 φ 角，通过的比例为 **cos² φ**（马吕斯定律，理想的无损耗偏振片）。在 φ = 0° 处曲线非常平。因此真实仪器更愿意寻找**最暗**位置，或比较两个视场使它们亮度相等（半荫法）：眼睛在那里对微小变化敏感得多。

**为什么振动面会旋转？** 线[[polarisation|偏振光]]可以看作两束圆偏振波的叠加，一束左旋、一束右旋。在手性溶液中，两者的速度有极其微小的差别——就像带右旋螺纹的螺母对右旋螺钉和左旋螺钉的配合不同。于是两束波逐渐错开步调，它们的合成就在一个转过角度的平面内振动。溶液的每一层都贡献一份。所以起作用的只是光遇到多少分子：c 乘 l。

**为什么各个方向不会相互抵消？** 溶液中的分子不停翻滚，朝向各个方向。但右旋螺钉无论从哪一侧看都还是右旋螺钉。所以手性不会因为取平均而消失。如果把整个体系照镜子，每个分子就变成它的[[enantiomer]]，右旋也变成左旋。因此对映异构体在相同条件下旋转角度相等、方向相反。对非手性物质，溶液的镜像平均来看与溶液本身完全一样。它的旋转角必须既是 α 又是 −α：只能是零。

**比旋光度** [α] 与波长、温度和溶剂有关。因此要按统一条件测量，通常用黄色钠光（589 nm）。仅从分子式或 R、S 标记无法简单地看出旋光方向。`,
    en: `**The analyser.** It lets through only the part of the light that vibrates in its direction. If plane of vibration and analyser enclose the angle φ, the fraction **cos² φ** gets through (Malus's law, ideal filters without losses). At φ = 0° the curve is very flat. Real instruments therefore prefer to look for **darkness**, or compare two fields until they are equally bright (half-shade): there the eye notices small changes much better.

**Why does the plane turn?** Linearly [[polarisation|polarised light]] can be thought of as two circularly polarised waves, one going round to the left and one to the right. In a chiral solution the two have very slightly different speeds – just as a nut with a right-hand thread fits a right-hand screw differently from a left-hand one. So the waves get out of step, and their sum vibrates in a turned plane. Every layer of the solution adds its share. That is why only the number of molecules the light meets counts: c times l.

**Why do the directions not cancel?** In the solution the molecules tumble and point in all directions. But a right-hand screw stays a right-hand screw from whichever side you look at it. So the handedness does not average away. If you mirror the whole arrangement, every molecule becomes its [[enantiomer]] and right rotation becomes left rotation. That is why enantiomers rotate equally strongly and in opposite directions under the same conditions. For an achiral substance, the mirror image of the solution looks on average just like the solution itself. Its rotation would have to be both α and −α: it is zero.

**The specific rotation** [α] depends on wavelength, temperature and solvent. So it is measured under standard conditions, usually with yellow sodium light (589 nm). You cannot simply read the direction of rotation off the molecular formula or off R and S.`
  },
  formula: {
    intro: {
      de: 'Für die Lösung eines drehenden Stoffes gilt bei fester Wellenlänge und Temperatur:',
      zh: '对一种旋光物质的溶液，在波长和温度固定时有：',
      en: 'For a solution of one rotating substance, at fixed wavelength and temperature:'
    },
    eq: 'α = [α] · c · l',
    read: {
      de: 'Drehwinkel gleich spezifische Drehung mal Massenkonzentration mal Rohrlänge.',
      zh: '旋转角等于比旋光度乘质量浓度乘管长。',
      en: 'Angle of rotation equals specific rotation times mass concentration times tube length.'
    },
    symbols: [
      ['α', { de: 'gemessener Drehwinkel in ° (+ rechts, − links)', zh: '测得的旋转角，单位 °（+ 右旋，− 左旋）', en: 'measured angle of rotation in ° (+ right, − left)' }],
      ['[α]', { de: 'spezifische Drehung in ° · mL · g⁻¹ · dm⁻¹ (oft kurz nur in °)', zh: '比旋光度，单位 ° · mL · g⁻¹ · dm⁻¹（常简写为 °）', en: 'specific rotation in ° · mL · g⁻¹ · dm⁻¹ (often written just in °)' }],
      ['c', { de: 'Massen[[konzentration]] in g/mL', zh: '质量[[konzentration]]，单位 g/mL', en: 'mass [[konzentration|concentration]] in g/mL' }],
      ['l', { de: 'Länge des Rohrs in dm', zh: '样品管长度，单位 dm', en: 'length of the tube in dm' }]
    ],
    example: {
      de: 'Eine Saccharoselösung ([α] = +66,5) dreht im 2-dm-Rohr um +26,6°. Dann ist c = α / ([α] · l) = 26,6 / (66,5 · 2) g/mL = 0,2 g/mL.',
      zh: '某蔗糖溶液（[α] = +66.5）在 2 dm 管中旋转 +26.6°。则 c = α ÷ ([α] · l) = 26.6 ÷ (66.5 × 2) g/mL = 0.2 g/mL。',
      en: 'A sucrose solution ([α] = +66.5) turns by +26.6° in the 2 dm tube. Then c = α / ([α] · l) = 26.6 / (66.5 · 2) g/mL = 0.2 g/mL.'
    },
    deeper: {
      de: `**Wie klein ist der Geschwindigkeitsunterschied?** Mit den Brechzahlen n(links) und n(rechts) der beiden Kreiswellen gilt α = 180° · l · Δn / λ, wobei Δn = n(links) − n(rechts). Für α = 13,3°, l = 0,1 m und λ = 589 nm folgt Δn ≈ 0,00000044. Weil das Rohr rund 170 000 Wellenlängen lang ist, wird daraus trotzdem ein gut messbarer Winkel.`,
      zh: `**速度差有多小？** 设两束圆偏振波的折射率为 n(左) 和 n(右)，则 α = 180° · l · Δn / λ，其中 Δn = n(左) − n(右)。由 α = 13.3°、l = 0.1 m、λ = 589 nm 得 Δn ≈ 0.00000044。由于管长约为 17 万个波长，仍能积累出一个很容易测量的角度。`,
      en: `**How small is the difference in speed?** With the refractive indices n(left) and n(right) of the two circular waves, α = 180° · l · Δn / λ, where Δn = n(left) − n(right). For α = 13.3°, l = 0.1 m and λ = 589 nm this gives Δn ≈ 0.00000044. Since the tube is about 170,000 wavelengths long, it still adds up to an easily measurable angle.`
    }
  },
  mistakes: [
    {
      claim: { de: '„0° bedeutet: In der Lösung ist kein chiraler Stoff.“', zh: '“读数为 0° 就说明溶液里没有手性物质。”', en: '"0° means there is no chiral substance in the solution."' },
      fix: {
        de: 'Die Drehungen aller Stoffe **addieren sich mit Vorzeichen**. Sie können sich aufheben: beim [[racemat|Racemat]], aber auch bei einem passenden Gemisch ganz verschiedener Stoffe. Außerdem gibt es die achirale meso-Form, die trotz zweier Stereozentren nicht dreht.',
        zh: '各种物质的旋转角**带符号相加**。它们可能相互抵消：[[racemat]]如此，不同物质按适当比例混合也可能如此。此外还有非手性的内消旋体，虽有两个手性中心却不旋光。',
        en: 'The rotations of all substances **add with their signs**. They can cancel: in a [[racemat|racemate]], but also in a suitable mixture of quite different substances. There is also the achiral meso form, which does not rotate despite having two stereocentres.'
      }
    },
    {
      claim: { de: '„Ein D-Zucker dreht immer nach rechts.“', zh: '“D 型糖一定是右旋的。”', en: '"A D sugar always turns to the right."' },
      fix: {
        de: 'D beschreibt den Bau, nicht die Messung. Die Fructose aus dem Versuch ist D-Fructose und dreht trotzdem nach links: D-(−)-Fructose.',
        zh: 'D 描述的是结构，不是测量结果。实验中的果糖是 D-果糖，却是左旋的：D-(−)-果糖。',
        en: 'D describes the structure, not the measurement. The fructose in the experiment is D-fructose and still turns to the left: D-(−)-fructose.'
      }
    },
    {
      claim: { de: '„Der Drehwinkel ist eine Stoffkonstante.“', zh: '“旋转角是物质常数。”', en: '"The angle of rotation is a constant of the substance."' },
      fix: {
        de: 'α ändert sich mit c und l: Im doppelt so langen Rohr war er doppelt so groß. Vergleichen kann man Stoffe mit [α].',
        zh: 'α 随 c 和 l 改变：管长加倍时它也加倍。用来比较不同物质的是 [α]。',
        en: 'α changes with c and l: in the tube twice as long it was twice as large. To compare substances, use [α].'
      }
    },
    {
      claim: { de: '„Eine einzige Messung legt die Drehung eindeutig fest.“', zh: '“一次测量就能唯一确定旋转角。”', en: '"A single measurement fixes the rotation uniquely."' },
      fix: {
        de: 'Nach 180° sieht der Analysator wieder gleich aus: +13,3° und −166,7° liefern dieselbe Helligkeit. Eine zweite Messung mit halbem Rohr oder verdünnter Lösung entscheidet, denn dann muss sich α halbieren.',
        zh: '检偏器转过 180° 后效果相同：+13.3° 与 −166.7° 给出同样的亮度。用一半长度的管或稀释后的溶液再测一次即可判定，因为此时 α 应当减半。',
        en: 'After 180° the analyser looks the same again: +13.3° and −166.7° give the same brightness. A second measurement with half the tube or a diluted solution decides, because α must then halve.'
      }
    }
  ],
  life: {
    de: `**Reaktionen verfolgen.** Bei der Spaltung von Saccharose (eine [[hydrolyse|Hydrolyse]]) ändert sich α gleichmäßig mit dem Umsatz. Aus 0,2 g/mL Saccharose entstehen durch das aufgenommene Wasser etwa 0,21 g/mL Invertzucker (bei gleichem Volumen). Der Winkel wandert also von +13,3° bis etwa −4,2°; im Versuch stand der Analysator für 0,2 g/mL Invertzucker auf −4°. Bei rund 76 % Umsatz zeigt das Gerät 0°, obwohl die Lösung voller chiraler Moleküle ist.

**Glucose verändert sich selbst.** Löst man reine α-D-Glucose, misst man zuerst etwa +112, bei reiner β-D-Glucose etwa +19 als spezifische Drehung. Beide Werte wandern auf +52,7: Die Formen wandeln sich über die offene Kette ineinander um, bis ein Gleichgewicht erreicht ist (**Mutarotation**). Das Labor zeigt nur diesen Endwert.

**Reinheit prüfen.** Dreht eine Probe nur halb so stark wie das reine Enantiomer, überwiegt es das andere um 50 %: Das Gemisch besteht zu 75 % aus dem einen und zu 25 % aus dem anderen, sofern nichts sonst dreht. Solche Messungen nutzt man bei Arzneistoffen. In der Zuckerindustrie bestimmt man mit dem Polarimeter den Zuckergehalt von Zuckerrüben.`,
    zh: `**跟踪反应。** 蔗糖分解（一种[[hydrolyse]]反应）时，α 随转化率均匀变化。0.2 g/mL 的蔗糖因为结合了水，会生成约 0.21 g/mL 的转化糖（体积不变时）。因此旋转角从 +13.3° 变到约 −4.2°；实验中对 0.2 g/mL 的转化糖，检偏器设在 −4°。转化约 76% 时仪器显示 0°，尽管溶液里满是手性分子。

**葡萄糖自己会变。** 溶解纯的 α-D-葡萄糖，起初测得比旋光度约 +112，纯的 β-D-葡萄糖约 +19。两个数值都逐渐变到 +52.7：两种形式经由开链结构相互转化，直到达到平衡（**变旋现象**）。实验室只给出这个最终值。

**检验纯度。** 若某样品的旋光只有纯对映异构体的一半，说明该对映体比另一种多出 50%：只要没有别的旋光物质，混合物中一种占 75%，另一种占 25%。药物检验就利用这类测量。制糖工业用旋光仪测定甜菜的含糖量。`,
    en: `**Following reactions.** When sucrose is split (a [[hydrolyse|hydrolysis]]), α changes evenly with the conversion. Because water is taken up, 0.2 g/mL of sucrose gives about 0.21 g/mL of invert sugar (at the same volume). So the angle moves from +13.3° to about −4.2°; in the experiment the analyser stood at −4° for 0.2 g/mL of invert sugar. At about 76 % conversion the instrument reads 0°, although the solution is full of chiral molecules.

**Glucose changes by itself.** If you dissolve pure α-D-glucose, you first measure a specific rotation of about +112, with pure β-D-glucose about +19. Both values drift to +52.7: the forms turn into each other via the open chain until equilibrium is reached (**mutarotation**). The lab shows only this final value.

**Checking purity.** If a sample rotates only half as strongly as the pure enantiomer, that enantiomer exceeds the other by 50 %: the mixture is 75 % one and 25 % the other, provided nothing else rotates. Such measurements are used for drug substances. The sugar industry uses polarimeters to find the sugar content of sugar beet.`
  },
  quiz: [
    {
      q: { de: 'Idealer Analysator: Er steht um 60° gegen die Schwingungsebene des Lichts hinter der Probe gedreht. Welcher Anteil dieses Lichts kommt durch?', zh: '理想检偏器：它与样品后光的振动面成 60°。这束光有多大比例能通过？', en: 'Ideal analyser: it is turned by 60° against the plane of vibration of the light behind the sample. What fraction of this light gets through?' },
      options: [
        { de: '25 %', zh: '25%', en: '25 %' },
        { de: '50 %', zh: '50%', en: '50 %' },
        { de: '33 %', zh: '33%', en: '33 %' }
      ],
      answer: 0,
      explain: { de: 'cos² 60° = 0,5² = 0,25. Der Anteil sinkt nicht gleichmäßig mit dem Winkel.', zh: 'cos² 60° = 0.5² = 0.25。通过比例并不随角度均匀下降。', en: 'cos² 60° = 0.5² = 0.25. The fraction does not fall evenly with the angle.' }
    },
    {
      q: { de: 'Ein reines Enantiomer hat [α] = +40. Ein Gemisch nur aus beiden Enantiomeren zeigt unter gleichen Bedingungen [α] = +20. Wie ist es zusammengesetzt?', zh: '某纯对映异构体的 [α] = +40。仅由两种对映异构体组成的混合物在相同条件下测得 [α] = +20。其组成如何？', en: 'A pure enantiomer has [α] = +40. A mixture of the two enantiomers only shows [α] = +20 under the same conditions. What is its composition?' },
      options: [
        { de: '75 % (+)-Form, 25 % (−)-Form', zh: '75% (+) 型，25% (−) 型', en: '75 % (+) form, 25 % (−) form' },
        { de: '50 % (+)-Form, 50 % (−)-Form', zh: '50% (+) 型，50% (−) 型', en: '50 % (+) form, 50 % (−) form' },
        { de: '20 % (+)-Form, 80 % (−)-Form', zh: '20% (+) 型，80% (−) 型', en: '20 % (+) form, 80 % (−) form' }
      ],
      answer: 0,
      explain: { de: '0,75 · (+40) + 0,25 · (−40) = +20. Bei 50 : 50 wäre es 0.', zh: '0.75 × (+40) + 0.25 × (−40) = +20。若为 50 : 50 则结果为 0。', en: '0.75 · (+40) + 0.25 · (−40) = +20. At 50 : 50 it would be 0.' }
    },
    {
      q: { de: 'Eine Saccharoselösung wird gespalten, sonst geschieht nichts. Das Polarimeter zeigt unterwegs genau 0°. Was folgt daraus?', zh: '蔗糖溶液正在分解，没有其他变化。过程中旋光仪恰好显示 0°。由此能得出什么？', en: 'A sucrose solution is being split, nothing else happens. On the way the polarimeter reads exactly 0°. What follows?' },
      options: [
        { de: 'Die Drehungen von restlicher Saccharose, Glucose und Fructose heben sich gerade auf.', zh: '剩余蔗糖、葡萄糖和果糖的旋转恰好相互抵消。', en: 'The rotations of remaining sucrose, glucose and fructose just cancel.' },
        { de: 'Alle Zucker sind zu achiralen Stoffen zerfallen.', zh: '所有糖都分解成了非手性物质。', en: 'All sugars have broken down into achiral substances.' },
        { de: 'Glucose und Fructose sind Enantiomere und bilden ein Racemat.', zh: '葡萄糖和果糖是对映异构体，形成了外消旋体。', en: 'Glucose and fructose are enantiomers and form a racemate.' }
      ],
      answer: 0,
      explain: { de: 'Glucose und Fructose sind verschiedene Stoffe, keine Spiegelbilder. Nur die Summe aller Beiträge ist null.', zh: '葡萄糖和果糖是不同的物质，并非互为镜像。只是各项贡献之和为零。', en: 'Glucose and fructose are different substances, not mirror images. Only the sum of all contributions is zero.' }
    }
  ],
  ledger: [
    { v: 10.5, calc: () => 52.7 * 0.1 * 2, note: 'glucose 2 dm' },
    { v: 95, calc: () => 100 * Math.cos(66.5 * 0.2 * 1 * Math.PI / 180) ** 2, note: 'brightness at 0°, sucrose 1 dm' },
    { v: 80, calc: () => 100 * Math.cos(66.5 * 0.2 * 2 * Math.PI / 180) ** 2, note: 'brightness at 0°, sucrose 2 dm' },
    { v: 97, calc: () => 100 * Math.cos(-92.4 * 0.1 * Math.PI / 180) ** 2, note: 'brightness at 0°, fructose' },
    { v: 13.3, calc: () => 66.5 * 0.2 * 1, note: 'sucrose 1 dm' },
    { v: 26.6, calc: () => 66.5 * 0.2 * 2, note: 'sucrose 2 dm' },
    { v: -9.2, calc: () => -92.4 * 0.1 * 1, note: 'fructose' },
    { v: -4.0, calc: () => -19.9 * 0.2 * 1, note: 'invert sugar as in the lab' },
    { v: 0.2, calc: () => 26.6 / (66.5 * 2), note: 'concentration in the example' },
    { v: 0.00000044, calc: () => 13.3 * 589e-9 / (180 * 0.1), note: 'difference of refractive indices' },
    { v: 170000, calc: () => Math.round(0.1 / 589e-9 / 1000) * 1000, note: 'wavelengths in 1 dm' },
    { v: 0.21, calc: () => 0.2 * 360.32 / 342.30, note: 'invert sugar from 0.2 g/mL sucrose' },
    { v: -4.2, calc: () => -19.9 * 0.2 * 360.32 / 342.30, note: 'final angle after full inversion' },
    { v: 76, calc: () => 100 * 13.3 / (13.3 + 19.9 * 0.2 * 360.32 / 342.30), note: 'conversion at 0°' },
    { v: -166.7, calc: () => 13.3 - 180, note: 'equivalent analyser angle' },
    { v: 50, calc: () => 75 - 25, note: 'enantiomeric excess' },
    { v: 75, calc: () => (100 + 50) / 2, note: 'share of major enantiomer' },
    { v: 25, calc: () => (100 - 50) / 2, note: 'share of minor enantiomer' }
  ]
});
