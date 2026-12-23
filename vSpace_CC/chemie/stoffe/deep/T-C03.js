/* T-C03 · Wissen: Photometrie und Lambert-Beer-Gesetz / 分光光度法与朗伯–比尔定律 / Photometry and the Beer–Lambert law */
Lab.deep({
  id: 'T-C03',
  lead: {
    de: 'Eine farbige [[loesung|Lösung]] verschluckt umso mehr Licht, je höher ihre [[konzentration|Konzentration]] ist und je länger der Weg des Lichts durch die Lösung ist. Ein Photometer misst das und verrät so, wie viel Stoff gelöst ist.',
    zh: '有色[[loesung]]的[[konzentration]]越高、光在溶液中走的路越长，它吸收的光就越多。分光光度计测量这种吸收，从而告诉我们溶解了多少物质。',
    en: 'A coloured [[loesung|solution]] absorbs more light the higher its [[konzentration|concentration]] is and the longer the light path through the solution is. A photometer measures this and so reveals how much substance is dissolved.'
  },
  seen: {
    de: `In der 3D-Ansicht schickt eine Lampe Licht durch eine Küvette mit violetter Kaliumpermanganat-Lösung zu einem Detektor. Hinter der Küvette ist der Lichtstrahl schwächer als davor. Zuerst hast du bei d = 1 cm und λ = 525 nm die **Konzentration c** verändert. Typische Anzeigen sind:

<table><tr><th>c in mmol/L</th><th>A</th><th>Transmission T</th></tr><tr><td>0,05</td><td>0,12</td><td>76 %</td></tr><tr><td>0,10</td><td>0,24</td><td>58 %</td></tr><tr><td>0,20</td><td>0,48</td><td>33 %</td></tr><tr><td>0,30</td><td>0,72</td><td>19 %</td></tr><tr><td>0,40</td><td>0,96</td><td>11 %</td></tr></table>

A ist die [[extinktion|Extinktion]], T der Anteil des Lichts, der durchkommt. Im Diagramm wandert der rote Messpunkt auf einer Geraden durch den Ursprung.

Danach hast du bei c = 0,20 mmol/L die **Schichtdicke d** auf 2 cm gestellt. A stieg von 0,48 auf 0,96, genauso wie bei doppelter Konzentration. Die Kalibriergerade im Diagramm gehört jetzt zu d = 2 cm und steigt doppelt so stark an. Im Bild sieht sie trotzdem ähnlich steil aus, weil die A-Achse neu skaliert ist: Achte auf die Zahlen.

Dann hast du bei 1 cm die **Wellenlänge λ** auf 450 nm gestellt. A sank auf 0,05: Das blaue Licht kommt fast vollständig durch. Deshalb misst man bei der Wellenlänge der stärksten Absorption: Dort ändert sich A mit der Konzentration am meisten, und man kann kleine Unterschiede gut erkennen.

Zum Schluss hast du **Probe X** gewählt. Ihre Konzentration wird nicht angezeigt, nur A = 0,60. Eine gestrichelte Linie auf dieser Höhe schneidet die Kalibriergerade bei c = 0,25 mmol/L.`,
    zh: `在 3D 视图里，灯发出的光穿过装有紫色高锰酸钾溶液的比色皿，到达探测器。比色皿后面的光束比前面弱。你先在 d = 1 cm、λ = 525 nm 下改变**浓度 c**。典型读数如下：

<table><tr><th>c（mmol/L）</th><th>A</th><th>透光率 T</th></tr><tr><td>0.05</td><td>0.12</td><td>76 %</td></tr><tr><td>0.10</td><td>0.24</td><td>58 %</td></tr><tr><td>0.20</td><td>0.48</td><td>33 %</td></tr><tr><td>0.30</td><td>0.72</td><td>19 %</td></tr><tr><td>0.40</td><td>0.96</td><td>11 %</td></tr></table>

A 是[[extinktion]]，T 是透过的光所占的比例。在图上，红色测量点沿着一条过原点的直线移动。

接着，在 c = 0.20 mmol/L 时，你把**液层厚度 d** 调到 2 cm。A 从 0.48 升到 0.96，和浓度加倍时一样。图中的校准直线现在对应 d = 2 cm，上升得快一倍。不过图上看起来陡度相近，因为 A 轴重新标度了：要看数字。

然后在 1 cm 下，你把**波长 λ** 调到 450 nm。A 降到 0.05：蓝光几乎全部透过。所以要在吸收最强的波长下测量：那里 A 随浓度变化最大，细小的差别也容易看出来。

最后你选择了**样品 X**。它的浓度不显示，只显示 A = 0.60。在这一高度画出的虚线与校准直线交于 c = 0.25 mmol/L 处。`,
    en: `In the 3D view a lamp sends light through a cuvette with violet potassium permanganate solution to a detector. Behind the cuvette the beam is weaker than in front of it. First you changed the **concentration c** at d = 1 cm and λ = 525 nm. Typical readings are:

<table><tr><th>c in mmol/L</th><th>A</th><th>transmission T</th></tr><tr><td>0.05</td><td>0.12</td><td>76 %</td></tr><tr><td>0.10</td><td>0.24</td><td>58 %</td></tr><tr><td>0.20</td><td>0.48</td><td>33 %</td></tr><tr><td>0.30</td><td>0.72</td><td>19 %</td></tr><tr><td>0.40</td><td>0.96</td><td>11 %</td></tr></table>

A is the [[extinktion|absorbance]], T the fraction of the light that gets through. In the diagram the red measuring point moves along a straight line through the origin.

Then, at c = 0.20 mmol/L, you set the **path length d** to 2 cm. A rose from 0.48 to 0.96, just as with double the concentration. The calibration line in the diagram now belongs to d = 2 cm and rises twice as steeply. In the picture it still looks similarly steep because the A axis has been rescaled: read the numbers.

Next, at 1 cm, you set the **wavelength λ** to 450 nm. A dropped to 0.05: the blue light gets through almost completely. That is why one measures at the wavelength of strongest absorption: there A changes the most with concentration, and small differences are easy to see.

Finally you chose **sample X**. Its concentration is not shown, only A = 0.60. A dashed line at this height crosses the calibration line at c = 0.25 mmol/L.`
  },
  why: {
    de: `**Warum ist die Lösung violett?** Weißes Licht ist ein Gemisch aus vielen Farben, jede mit ihrer [[wellenlaenge|Wellenlänge]]. Die Permanganat-Ionen verschlucken vor allem grünes Licht um 525 nm. Rot und Blau kommen durch, und zusammen sehen wir sie als Violett. Violett ist die Komplementärfarbe zum absorbierten Grün.

**Teilchen im Weg.** Jedes Lichtbündel trifft auf seinem Weg auf gelöste Ionen. Manche Ionen nehmen die Energie des Lichts auf, dieser Teil fehlt hinter der Küvette. Doppelte Konzentration heißt: doppelt so viele Ionen in jedem Zentimeter. Doppelte Schichtdicke heißt: doppelt so langer Weg. In beiden Fällen liegen doppelt so viele Ionen im Weg.

**Warum sinkt die Transmission nicht linear?** Stell dir die 2-cm-Küvette als zwei Scheiben von je 1 cm vor, bei c = 0,20 mmol/L. Die erste Scheibe lässt 33 % durch, also etwa ein Drittel. Die zweite bekommt nur noch dieses Drittel und lässt davon wieder ein Drittel durch. Übrig bleibt etwa ein Neuntel, das sind 11 %. Die Ionen der zweiten Scheibe können nur Licht verschlucken, das noch da ist.

**Vergleich:** Von 90 Personen lässt eine Kontrolle nur jede dritte weiter. Nach der ersten Kontrolle sind es 30, nach der zweiten 10. Jede Kontrolle nimmt denselben Anteil weg, nicht dieselbe Anzahl.

**Der Logarithmus macht daraus eine Gerade.** Der Zehnerlogarithmus lg fragt: 10 hoch wie viel? Es ist lg 10 = 1 und lg 100 = 2. Wenn man Faktoren multipliziert, addieren sich ihre Logarithmen. Deshalb bringt jede gleiche Scheibe denselben Betrag zur Extinktion dazu: 0,48 plus 0,48 gibt 0,96.

**Messen mit der Kalibriergeraden.** Man misst zuerst Lösungen mit bekannter Konzentration und zeichnet A über c. Dann misst man die unbekannte Probe unter gleichen Bedingungen: gleiche Küvette, gleiche Wellenlänge. Aus ihrem A liest man c ab. In echten Laboren misst man I₀ meist mit einer Küvette, die nur das Lösungsmittel enthält. So zählen Verluste an den Glaswänden nicht mit.

**Prüfe dein Ergebnis.** Liegt der Wert der Probe zwischen den bekannten Messpunkten, ist das Ablesen zuverlässig. Liegt er weit darüber, weiß man nicht, ob die Gerade dort noch stimmt. Probe X passt gut: Ihr A = 0,60 liegt zwischen 0,48 und 0,72, also muss c zwischen 0,20 und 0,30 mmol/L liegen.`,
    zh: `**溶液为什么是紫色的？** 白光由许多颜色的光混合而成，每种颜色有自己的[[wellenlaenge]]。高锰酸根离子主要吸收 525 nm 左右的绿光。红光和蓝光透过，合在一起我们看到的就是紫色。紫色是被吸收的绿色的互补色。

**路上的粒子。** 光束在路上会遇到溶解的离子。有些离子吸收了光的能量，这一部分在比色皿后面就没有了。浓度加倍意味着每一厘米里的离子数加倍。液层厚度加倍意味着路程加倍。两种情况下，路上的离子都多了一倍。

**透光率为什么不是线性下降？** 把 c = 0.20 mmol/L 时的 2 cm 比色皿想象成两片各 1 cm 的液层。第一片让 33 % 的光透过，大约三分之一。第二片只能得到这三分之一，又只让其中的三分之一透过。最后剩下大约九分之一，也就是 11 %。第二片里的离子只能吸收还剩下的光。

**比方：** 90 个人过关卡，每个关卡只放行三分之一。过第一关后剩 30 人，过第二关后剩 10 人。每一关去掉的是相同的比例，而不是相同的人数。

**对数把它变成直线。** 常用对数 lg 问的是：10 的几次方？lg 10 = 1，lg 100 = 2。几个因数相乘时，它们的对数相加。所以每一片相同的液层都给吸光度增加同样的数值：0.48 加 0.48 等于 0.96。

**用校准直线测量。** 先测量已知浓度的溶液，画出 A 随 c 变化的图。然后在相同条件下测量未知样品：同样的比色皿，同样的波长。由它的 A 读出 c。在真实的实验室里，通常用只装溶剂的比色皿来测 I₀。这样玻璃壁造成的损失就不会算进去。

**检查结果。** 样品的数值落在已知测量点之间时，读数是可靠的。如果远远超出，就不知道直线在那里是否仍然成立。样品 X 很合适：它的 A = 0.60 在 0.48 和 0.72 之间，所以 c 一定在 0.20 到 0.30 mmol/L 之间。`,
    en: `**Why is the solution violet?** White light is a mixture of many colours, each with its own [[wellenlaenge|wavelength]]. The permanganate ions mainly absorb green light around 525 nm. Red and blue get through, and together we see them as violet. Violet is the complementary colour of the absorbed green.

**Particles in the way.** On its way, a beam of light meets dissolved ions. Some ions take up the energy of the light, and this part is missing behind the cuvette. Double the concentration means twice as many ions in every centimetre. Double the path length means twice as long a way. In both cases twice as many ions are in the way.

**Why does the transmission not fall linearly?** Picture the 2 cm cuvette as two slices of 1 cm each, at c = 0.20 mmol/L. The first slice lets 33 % through, about a third. The second one only receives this third and again lets a third of it through. About a ninth remains, that is 11 %. The ions of the second slice can only absorb light that is still there.

**Comparison:** out of 90 people, a checkpoint lets only every third one pass. After the first checkpoint there are 30, after the second 10. Each checkpoint removes the same fraction, not the same number.

**The logarithm turns this into a straight line.** The base-10 logarithm lg asks: 10 to which power? lg 10 = 1 and lg 100 = 2. When factors are multiplied, their logarithms are added. So each equal slice adds the same amount to the absorbance: 0.48 plus 0.48 gives 0.96.

**Measuring with the calibration line.** First you measure solutions of known concentration and plot A against c. Then you measure the unknown sample under the same conditions: same cuvette, same wavelength. From its A you read off c. In real labs I₀ is usually measured with a cuvette containing only the solvent. In this way losses at the glass walls do not count.

**Check your result.** If the value of the sample lies between the known measuring points, reading it off is reliable. If it lies far above them, you do not know whether the line still holds there. Sample X fits well: its A = 0.60 lies between 0.48 and 0.72, so c must be between 0.20 and 0.30 mmol/L.`
  },
  formula: {
    intro: {
      de: 'Das Lambert-Beer-Gesetz gilt für Licht einer Wellenlänge und verdünnte Lösungen:',
      zh: '朗伯–比尔定律适用于单一波长的光和稀溶液：',
      en: 'The Beer–Lambert law holds for light of one wavelength and dilute solutions:'
    },
    eq: 'A = lg(I₀ / I) = ε · c · d',
    read: {
      de: 'A gleich Zehnerlogarithmus von I null durch I, gleich Epsilon mal c mal d.',
      zh: 'A 等于 I 零除以 I 的常用对数，等于艾普西隆乘 c 乘 d。',
      en: 'A equals the common logarithm of I zero over I, equals epsilon times c times d.'
    },
    symbols: [
      ['A', { de: 'Extinktion (ohne Einheit)', zh: '吸光度（无单位）', en: 'absorbance (no unit)' }],
      ['I₀, I', { de: 'Lichtintensität vor und hinter der Lösung', zh: '进入溶液前和透过溶液后的光强', en: 'light intensity before and behind the solution' }],
      ['ε', { de: 'molarer Extinktionskoeffizient in L·mol⁻¹·cm⁻¹; hängt vom Stoff und von der Wellenlänge ab', zh: '摩尔吸光系数，单位 L·mol⁻¹·cm⁻¹；与物质和波长有关', en: 'molar absorption coefficient in L·mol⁻¹·cm⁻¹; depends on the substance and the wavelength' }],
      ['c', { de: '[[stoffmengenkonzentration|Stoffmengenkonzentration]] in mol/L', zh: '[[stoffmengenkonzentration]]，单位 mol/L', en: '[[stoffmengenkonzentration|amount concentration]] in mol/L' }],
      ['d', { de: 'Schichtdicke in cm', zh: '液层厚度，单位 cm', en: 'path length in cm' }]
    ],
    example: {
      de: 'Im Labor ist bei 525 nm ε = 2400 L·mol⁻¹·cm⁻¹ (gerundeter Modellwert). Probe X hat A = 0,60 bei d = 1 cm. c = A / (ε · d) = 0,60 / (2400 · 1) mol/L = 0,00025 mol/L = 0,25 mmol/L. Vorsicht: 1 mmol/L sind 0,001 mol/L.',
      zh: '实验里 525 nm 处 ε = 2400 L·mol⁻¹·cm⁻¹（取整的模型值）。样品 X 在 d = 1 cm 时 A = 0.60。c = A / (ε · d) = 0.60 / (2400 × 1) mol/L = 0.00025 mol/L = 0.25 mmol/L。注意：1 mmol/L 等于 0.001 mol/L。',
      en: 'In the lab ε = 2400 L·mol⁻¹·cm⁻¹ at 525 nm (rounded model value). Sample X has A = 0.60 at d = 1 cm. c = A / (ε · d) = 0.60 / (2400 · 1) mol/L = 0.00025 mol/L = 0.25 mmol/L. Careful: 1 mmol/L is 0.001 mol/L.'
    },
    deeper: {
      de: 'Nach I aufgelöst: I / I₀ = 10^(−A). Bei A = 1 kommen 10 % durch, bei A = 2 nur 1 %. Bei 450 nm ist im Modell ε = 250, bei 600 nm ε = 400 L·mol⁻¹·cm⁻¹.',
      zh: '解出光强比：I / I₀ = 10^(−A)。A = 1 时透过 10 %，A = 2 时只透过 1 %。在模型里，450 nm 处 ε = 250，600 nm 处 ε = 400 L·mol⁻¹·cm⁻¹。',
      en: 'Solved for the intensity ratio: I / I₀ = 10^(−A). At A = 1, 10 % gets through, at A = 2 only 1 %. In the model ε = 250 at 450 nm and ε = 400 L·mol⁻¹·cm⁻¹ at 600 nm.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelte Konzentration heißt: nur noch halb so viel Licht kommt durch.“', zh: '“浓度加倍，透过的光就减半。”', en: '"Double the concentration means only half as much light gets through."' },
      fix: {
        de: 'Proportional zu c ist die Extinktion, nicht die Transmission. Von 0,20 auf 0,40 mmol/L fällt T bei 525 nm und 1 cm von 33 % auf 11 %.',
        zh: '与 c 成正比的是吸光度，不是透光率。在 525 nm、1 cm 下，浓度从 0.20 增到 0.40 mmol/L 时，T 从 33 % 降到 11 %。',
        en: 'The quantity proportional to c is the absorbance, not the transmission. At 525 nm and 1 cm, going from 0.20 to 0.40 mmol/L, T falls from 33 % to 11 %.'
      }
    },
    {
      claim: { de: '„Eine violette Lösung verschluckt violettes Licht.“', zh: '“紫色溶液吸收紫色的光。”', en: '"A violet solution absorbs violet light."' },
      fix: {
        de: 'Die Farbe, die du siehst, stammt von dem Licht, das durchkommt. Verschluckt wird vor allem die Komplementärfarbe, hier Grün.',
        zh: '你看到的颜色来自透过的光。主要被吸收的是它的互补色，这里是绿光。',
        en: 'The colour you see comes from the light that gets through. What is mainly absorbed is the complementary colour, here green.'
      }
    },
    {
      claim: { de: '„ε ist für einen Stoff immer gleich.“', zh: '“同一种物质的 ε 总是一样的。”', en: '"ε is always the same for a substance."' },
      fix: {
        de: 'ε hängt stark von der Wellenlänge ab. Dieselbe Lösung mit c = 0,20 mmol/L hat bei 1 cm A = 0,48 bei 525 nm, aber nur 0,05 bei 450 nm.',
        zh: 'ε 与波长有很大关系。同一份 c = 0.20 mmol/L 的溶液在 1 cm 下，525 nm 时 A = 0.48，450 nm 时只有 0.05。',
        en: 'ε depends strongly on the wavelength. The same solution with c = 0.20 mmol/L has, at 1 cm, A = 0.48 at 525 nm but only 0.05 at 450 nm.'
      }
    },
    {
      claim: { de: '„Die Gerade gilt für jede noch so hohe Konzentration.“', zh: '“浓度再高，这条直线也成立。”', en: '"The straight line holds for any concentration, however high."' },
      fix: {
        de: 'Das Modell im Labor zeichnet immer eine Gerade. In Wirklichkeit gibt es bei hohen Konzentrationen Abweichungen, und hinter sehr dunklen Lösungen kommt zu wenig Licht für eine genaue Messung an. Dann verdünnt man die Probe.',
        zh: '实验里的模型总是画出直线。实际上，浓度高时会出现偏差，而很深的溶液后面光太弱，测不准。这时要把样品稀释。',
        en: 'The model in the lab always draws a straight line. In reality there are deviations at high concentrations, and behind very dark solutions too little light arrives for an accurate measurement. Then you dilute the sample.'
      }
    }
  ],
  life: {
    de: `**Wasseranalyse:** Nitrat oder Eisen sind in kleinen Mengen nicht an einer Farbe zu erkennen. Man gibt ein Reagenz dazu, das mit dem Stoff eine farbige Verbindung bildet, und misst die Extinktion.

**Medizin:** In medizinischen Laboren werden viele Blutwerte mit Photometern bestimmt, zum Beispiel der Gehalt an Hämoglobin, dem roten Blutfarbstoff.

**Schwimmbad und Aquarium:** Testsets färben eine Wasserprobe. Man vergleicht die Farbe mit einer Farbkarte oder misst sie genauer mit einem kleinen Photometer.

**Wie geht es weiter?** Das Photometer sagt, wie viel von einem bekannten Stoff da ist. Woraus Moleküle bestehen und wie schwer sie sind, untersuchst du im nächsten Experiment „Massenspektrometrie und Isotope“.`,
    zh: `**水质分析：** 少量的硝酸盐或铁无法从颜色上看出来。加入一种试剂，让它与被测物质生成有色化合物，再测吸光度。

**医学：** 医学化验室用光度计测定许多血液指标，例如血红蛋白（红色的血色素）的含量。

**游泳池和鱼缸：** 检测套装让水样显色。可以用比色卡对照颜色，也可以用小型光度计测得更准。

**接下来：** 光度计告诉你某种已知物质有多少。分子由什么组成、有多重，你将在下一个实验“质谱法与同位素”中研究。`,
    en: `**Water analysis:** small amounts of nitrate or iron cannot be recognised by a colour. A reagent is added that forms a coloured compound with the substance, and then the absorbance is measured.

**Medicine:** in medical labs many blood values are determined with photometers, for example the content of haemoglobin, the red pigment of blood.

**Swimming pool and aquarium:** test kits colour a water sample. You compare the colour with a colour card or measure it more precisely with a small photometer.

**What next?** The photometer tells you how much of a known substance there is. What molecules consist of and how heavy they are is what you investigate in the next experiment, "Mass spectrometry and isotopes".`
  },
  quiz: [
    {
      q: { de: 'Eine Permanganat-Lösung hat bei 525 nm und d = 1 cm A = 0,96. Man verdünnt sie auf die halbe Konzentration. Was zeigt das Photometer (gleiche Bedingungen, Gesetz gültig)?', zh: '某高锰酸钾溶液在 525 nm、d = 1 cm 下 A = 0.96。把它稀释到原浓度的一半。在相同条件下（定律成立），光度计显示多少？', en: 'A permanganate solution has A = 0.96 at 525 nm and d = 1 cm. It is diluted to half the concentration. What does the photometer show (same conditions, law valid)?' },
      options: [
        { de: 'A = 0,48', zh: 'A = 0.48', en: 'A = 0.48' },
        { de: 'A = 1,92', zh: 'A = 1.92', en: 'A = 1.92' },
        { de: 'A = 0,96', zh: 'A = 0.96', en: 'A = 0.96' }
      ],
      answer: 0,
      explain: { de: 'A ist proportional zu c: halbe Konzentration, halbe Extinktion.', zh: 'A 与 c 成正比：浓度减半，吸光度减半。', en: 'A is proportional to c: half the concentration, half the absorbance.' }
    },
    {
      q: { de: 'Eine 1 cm dicke Schicht lässt 50 % des Lichts durch. Wie viel lässt dieselbe Lösung bei 2 cm durch (gleiche Wellenlänge)?', zh: '1 cm 厚的液层让 50 % 的光透过。同一溶液在 2 cm 时透过多少（波长相同）？', en: 'A layer 1 cm thick lets 50 % of the light through. How much does the same solution let through at 2 cm (same wavelength)?' },
      options: [
        { de: '25 %', zh: '25 %', en: '25 %' },
        { de: '0 %', zh: '0 %', en: '0 %' },
        { de: '50 %', zh: '50 %', en: '50 %' }
      ],
      answer: 0,
      explain: { de: 'Jeder Zentimeter lässt die Hälfte des ankommenden Lichts durch: die Hälfte von 50 % sind 25 %.', zh: '每一厘米让射到它上面的光透过一半：50 % 的一半是 25 %。', en: 'Each centimetre lets through half of the light reaching it: half of 50 % is 25 %.' }
    },
    {
      q: { de: 'Ein Stoff hat ε = 1000 L·mol⁻¹·cm⁻¹. Seine Lösung zeigt bei d = 1 cm A = 0,50. Wie groß ist c?', zh: '某物质 ε = 1000 L·mol⁻¹·cm⁻¹。其溶液在 d = 1 cm 时 A = 0.50。c 是多少？', en: 'A substance has ε = 1000 L·mol⁻¹·cm⁻¹. Its solution shows A = 0.50 at d = 1 cm. What is c?' },
      options: [
        { de: '0,5 mmol/L', zh: '0.5 mmol/L', en: '0.5 mmol/L' },
        { de: '500 mmol/L', zh: '500 mmol/L', en: '500 mmol/L' },
        { de: '2 mmol/L', zh: '2 mmol/L', en: '2 mmol/L' }
      ],
      answer: 0,
      explain: { de: 'c = A / (ε · d) = 0,50 / 1000 mol/L = 0,0005 mol/L = 0,5 mmol/L.', zh: 'c = A / (ε · d) = 0.50 / 1000 mol/L = 0.0005 mol/L = 0.5 mmol/L。', en: 'c = A / (ε · d) = 0.50 / 1000 mol/L = 0.0005 mol/L = 0.5 mmol/L.' }
    }
  ],
  ledger: [
    { v: 0.12, calc: () => 2400 * 0.05 / 1000, note: 'A at c = 0.05' },
    { v: 0.24, calc: () => 2400 * 0.10 / 1000, note: 'A at c = 0.10' },
    { v: 0.48, calc: () => 2400 * 0.20 / 1000, note: 'A at c = 0.20' },
    { v: 0.72, calc: () => 2400 * 0.30 / 1000, note: 'A at c = 0.30' },
    { v: 0.96, calc: () => 2400 * 0.40 / 1000, note: 'A at c = 0.40 or d = 2 cm' },
    { v: 76, calc: () => Math.round(100 * Math.pow(10, -0.12)), note: 'T at c = 0.05' },
    { v: 58, calc: () => Math.round(100 * Math.pow(10, -0.24)), note: 'T at c = 0.10' },
    { v: 33, calc: () => Math.round(100 * Math.pow(10, -0.48)), note: 'T at c = 0.20' },
    { v: 19, calc: () => Math.round(100 * Math.pow(10, -0.72)), note: 'T at c = 0.30' },
    { v: 11, calc: () => Math.round(100 * Math.pow(10, -0.96)), note: 'T at c = 0.40' },
    { v: 0.05, calc: () => 250 * 0.20 / 1000, note: 'A at 450 nm; also smallest c' },
    { v: 0.6, calc: () => 2400 * 0.25 / 1000, note: 'A of sample X' },
    { v: 0.25, calc: () => 0.6 / 2400 * 1000, note: 'c of sample X in mmol/L' },
    { v: 0.00025, calc: () => 0.6 / 2400, note: 'c of sample X in mol/L' },
    { v: 0.001, calc: () => 1 / 1000, note: '1 mmol/L in mol/L' },
    { v: 0.1, calc: () => 0.1, note: 'table c' },
    { v: 0.2, calc: () => 0.2, note: 'c used' },
    { v: 0.3, calc: () => 0.3, note: 'table c' },
    { v: 0.4, calc: () => 0.4, note: 'slider maximum' },
    { v: 525, calc: () => 525, note: 'wavelength' },
    { v: 450, calc: () => 450, note: 'wavelength' },
    { v: 2400, calc: () => 2400, note: 'ε at 525 nm (sim)' },
    { v: 250, calc: () => 250, note: 'ε at 450 nm (sim)' },
    { v: 400, calc: () => 400, note: 'ε at 600 nm (sim)' },
    { v: 1.92, calc: () => 0.96 * 2, note: 'quiz distractor' },
    { v: 90, calc: () => 90, note: 'comparison: people' },
    { v: 30, calc: () => 90 / 3, note: 'comparison' },
    { v: 100, calc: () => 10 * 10, note: 'lg 100 = 2' },
    { v: 50, calc: () => 50, note: 'quiz 2 given' },
    { v: 1000, calc: () => 1000, note: 'quiz 3 given' },
    { v: 500, calc: () => 0.50 / 1000 * 1000 * 1000, note: 'quiz 3 distractor' },
    { v: 25, calc: () => 50 * 0.5, note: 'quiz 2' },
    { v: 0.5, calc: () => 0.5 / 1000 * 1000, note: 'quiz 3 c in mmol/L' },
    { v: 0.0005, calc: () => 0.5 / 1000, note: 'quiz 3 c in mol/L' }
  ]
});
