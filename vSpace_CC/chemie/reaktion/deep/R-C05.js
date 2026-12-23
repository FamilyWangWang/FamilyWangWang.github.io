/* R-C05 · Wissen: Konzentration und Verdünnen / 浓度与稀释 / Concentration and dilution */
Lab.deep({
  id: 'R-C05',
  lead: {
    de: 'Die [[konzentration]] sagt, wie viel Stoff in einem bestimmten Volumen [[loesung|Lösung]] steckt. Nicht die Masse allein entscheidet, sondern das **Verhältnis** zum Volumen. Beim Verdünnen kommt nur Wasser dazu, der gelöste Stoff bleibt gleich viel.',
    zh: '[[konzentration]]表示一定体积的[[loesung]]里含有多少溶质。决定它的不只是质量，而是质量与体积的**比值**。稀释时只是加了水，溶质的多少不变。',
    en: 'The [[konzentration]] tells how much of a substance is in a certain volume of [[loesung]]. What counts is not the mass alone but its **ratio** to the volume. Diluting only adds water; the amount of dissolved substance stays the same.'
  },
  seen: {
    de: `**Der erste Becher.** 10 g Kupfersulfat waren in 500 mL Lösung gelöst. Die Anzeige nannte β = 20 g/L und c = 0,125 mol/L.

**Doppelt so stark.** Du solltest 500 mL mit β = 40 g/L herstellen. Dafür hast du den Regler „Kupfersulfat“ auf 20 g gestellt. Das Blau wurde kräftiger.

**Deine Vorhersage und die Probe.** 20 g in 250 mL ergeben 80 g/L. Dann hast du mit dem Regler „Volumen der Lösung“ auf 1000 mL verdünnt:

<table><tr><th>Kupfersulfat</th><th>Volumen</th><th>β</th><th>c</th></tr><tr><td>20 g</td><td>250 mL</td><td>80 g/L</td><td>0,501 mol/L</td></tr><tr><td>20 g</td><td>500 mL</td><td>40 g/L</td><td>0,251 mol/L</td></tr><tr><td>20 g</td><td>1000 mL</td><td>20 g/L</td><td>0,125 mol/L</td></tr></table>

Die Flüssigkeit im Becher stieg, das Blau wurde blasser. Im Diagramm wanderte der Punkt auf der Kurve für m = 20 g nach rechts unten.

**Deine eigene Lösung.** Gesucht war c = 0,5 mol/L. Das klappt zum Beispiel mit 20 g in 250 mL oder mit 40 g in 500 mL. Die Anzeige nennt beide Male 0,501 mol/L, also fast genau 0,5 mol/L. Zwei verschiedene Becher können also gleich konzentriert sein: Der eine enthält doppelt so viel Kupfersulfat, aber auch doppelt so viel Lösung.`,
    zh: `**第一杯溶液。** 10 g 硫酸铜溶在 500 mL 溶液中。读数显示 β = 20 g/L，c = 0.125 mol/L。

**浓一倍。** 你要配制 500 mL、β = 40 g/L 的溶液。为此你把“硫酸铜”滑块调到 20 g。蓝色变深了。

**你的预测和验证。** 20 g 溶于 250 mL，浓度是 80 g/L。然后你用“溶液体积”滑块稀释到 1000 mL：

<table><tr><th>硫酸铜</th><th>体积</th><th>β</th><th>c</th></tr><tr><td>20 g</td><td>250 mL</td><td>80 g/L</td><td>0.501 mol/L</td></tr><tr><td>20 g</td><td>500 mL</td><td>40 g/L</td><td>0.251 mol/L</td></tr><tr><td>20 g</td><td>1000 mL</td><td>20 g/L</td><td>0.125 mol/L</td></tr></table>

杯中液面升高，蓝色变浅。图表里，点沿着 m = 20 g 的曲线向右下方移动。

**你自己配的溶液。** 目标是 c = 0.5 mol/L。例如 20 g 溶于 250 mL，或 40 g 溶于 500 mL 都可以。两次读数都是 0.501 mol/L，几乎正好是 0.5 mol/L。可见两杯不同的溶液可以一样浓：一杯含的硫酸铜是另一杯的两倍，但溶液体积也是两倍。`,
    en: `**The first beaker.** 10 g of copper sulfate was dissolved in 500 mL of solution. The readout showed β = 20 g/L and c = 0.125 mol/L.

**Twice as strong.** You had to make 500 mL with β = 40 g/L. For this you set the slider "Copper sulfate" to 20 g. The blue became deeper.

**Your prediction and the check.** 20 g in 250 mL gives 80 g/L. Then you diluted to 1000 mL with the slider "Volume of solution":

<table><tr><th>Copper sulfate</th><th>Volume</th><th>β</th><th>c</th></tr><tr><td>20 g</td><td>250 mL</td><td>80 g/L</td><td>0.501 mol/L</td></tr><tr><td>20 g</td><td>500 mL</td><td>40 g/L</td><td>0.251 mol/L</td></tr><tr><td>20 g</td><td>1000 mL</td><td>20 g/L</td><td>0.125 mol/L</td></tr></table>

The liquid in the beaker rose and the blue became paler. In the diagram, the point moved down to the right along the curve for m = 20 g.

**Your own solution.** The target was c = 0.5 mol/L. This works, for example, with 20 g in 250 mL or with 40 g in 500 mL. Both times the readout shows 0.501 mol/L, almost exactly 0.5 mol/L. So two different beakers can be equally concentrated: one holds twice as much copper sulfate, but also twice as much solution.`
  },
  why: {
    de: `**Was beim Lösen passiert.** Im [[teilchenmodell]] zerfällt der Feststoff in winzige Teilchen, die sich zwischen den Wasserteilchen verteilen. Man sieht die Kristalle nicht mehr, aber der Stoff ist noch da. In einer gut gemischten Lösung enthält jeder Milliliter gleich viele davon.

**Was beim Verdünnen passiert.** Gießt du Wasser dazu, kommen keine Kupfersulfatteilchen hinzu und keine gehen verloren. Sie haben nur mehr Platz. Bei vierfachem Volumen steckt in jedem Milliliter nur noch ein Viertel so viel. Deshalb ist auch das Blau blasser.

Das kannst du rechnen: Die gelöste Masse ist m = β · V. Sie ist vorher und nachher dieselbe. Darum gilt: Wird das Volumen doppelt so groß, halbiert sich die Konzentration. Wird es zehnmal so groß, bleibt nur ein Zehntel. Volumen und Konzentration sind hier **antiproportional**. Auf der Kurve im Diagramm sieht man das: Am Anfang fällt sie steil, später immer flacher. Null erreicht sie nie, denn auch in sehr viel Wasser sind die Teilchen noch da.

**Vergleich:** Ein Löffel Sirup schmeckt in einem kleinen Glas Wasser sehr süß, in einem großen Krug kaum. Im Krug ist nicht weniger Sirup, er ist nur auf mehr Wasser verteilt.

**Warum in Mol?** Teilchen reagieren einzeln miteinander. Deshalb möchte man wissen, **wie viele** gelöst sind, nicht nur wie viel Gramm. Die [[stoffmenge]] zählt Teilchen in Portionen: 1 mol ist eine feste, riesige Anzahl. Die [[molare_masse]] sagt, wie viel Gramm ein Mol wiegt.

**Gut zu wissen.** Das Labor rechnet mit wasserfreiem Kupfersulfat CuSO₄. Es ist ein weißes Pulver und wird erst mit Wasser blau. Die bekannten blauen Kristalle enthalten schon Wasser. Von ihnen müsste man mehr abwiegen. Außerdem löst sich in Wirklichkeit nicht beliebig viel: Irgendwann ist die Lösung [[gesaettigt]].`,
    zh: `**溶解时发生了什么。** 按照[[teilchenmodell]]，固体分散成极小的微粒，分布到水的微粒之间。晶体看不见了，但物质还在。混合均匀的溶液里，每一毫升所含的溶质微粒一样多。

**稀释时发生了什么。** 倒入水时，硫酸铜微粒既没有增加，也没有丢失，只是活动的空间大了。体积变为四倍，每毫升里的溶质就只剩四分之一。所以蓝色也变浅了。

这可以算出来：溶质质量 m = β · V，稀释前后相同。因此体积变为两倍，浓度就减半；体积变为十倍，浓度只剩十分之一。这里体积和浓度成**反比**。从图表的曲线上可以看到：开头下降很陡，后面越来越平缓。它永远到不了零，因为即使水很多，溶质微粒仍然存在。

**比方：** 一勺糖浆放进一小杯水里很甜，放进一大壶水里就几乎尝不出甜味。壶里的糖浆并没有变少，只是分散到了更多的水里。

**为什么要用摩尔？** 化学反应是微粒一个一个地进行的。所以人们想知道溶解了**多少个**微粒，而不只是多少克。[[stoffmenge]]是按“份”来数微粒：1 mol 是一个固定的、极大的数目。[[molare_masse]]告诉我们 1 mol 有多少克。

**补充知识。** 实验室按无水硫酸铜 CuSO₄ 计算。它是白色粉末，遇水才变蓝。常见的蓝色晶体本身已经含水，要多称一些才行。另外，实际上并不能无限溶解：到一定程度溶液就[[gesaettigt]]了。`,
    en: `**What happens on dissolving.** In the [[teilchenmodell]] the solid breaks up into tiny particles that spread out between the water particles. You no longer see the crystals, but the substance is still there. In a well-mixed solution every millilitre holds the same number of them.

**What happens on diluting.** When you pour in water, no copper sulfate particles are added and none are lost. They just have more room. With four times the volume, each millilitre holds only a quarter as much. That is why the blue is paler too.

You can calculate this: the dissolved mass is m = β · V, and it is the same before and after. So if the volume doubles, the concentration is halved. If it becomes ten times as large, only a tenth remains. Volume and concentration are **inversely proportional** here. You can see it on the curve in the diagram: it falls steeply at first, then more and more gently. It never reaches zero, because even in a lot of water the particles are still there.

**Comparison:** a spoonful of syrup tastes very sweet in a small glass of water and hardly at all in a big jug. There is not less syrup in the jug; it is only spread through more water.

**Why moles?** Particles react with each other one by one. So we want to know **how many** are dissolved, not just how many grams. The [[stoffmenge]] counts particles in portions: 1 mol is a fixed, huge number. The [[molare_masse]] tells how many grams one mole weighs.

**Good to know.** The lab calculates with anhydrous copper sulfate, CuSO₄. It is a white powder and only turns blue with water. The familiar blue crystals already contain water, so you would have to weigh out more of them. Also, in reality you cannot dissolve any amount you like: at some point the solution is [[gesaettigt]].`
  },
  formula: {
    intro: {
      de: 'Es gibt zwei Maße: die [[massenkonzentration]] β in Gramm pro Liter und die [[stoffmengenkonzentration]] c in Mol pro Liter. Das Volumen ist immer das der **fertigen Lösung**.',
      zh: '浓度有两种表示方法：[[massenkonzentration]] β（克每升）和[[stoffmengenkonzentration]] c（摩尔每升）。体积总是指**配好的溶液**的体积。',
      en: 'There are two measures: the [[massenkonzentration]] β in grams per litre and the [[stoffmengenkonzentration]] c in moles per litre. The volume is always that of the **finished solution**.'
    },
    eq: {
      de: 'β = m : V    c = n : V    n = m : M    β₁ · V₁ = β₂ · V₂',
      zh: 'β = m ÷ V    c = n ÷ V    n = m ÷ M    β₁ · V₁ = β₂ · V₂',
      en: 'β = m ÷ V    c = n ÷ V    n = m ÷ M    β₁ · V₁ = β₂ · V₂'
    },
    read: {
      de: '„Beta gleich Masse durch Volumen; c gleich Stoffmenge durch Volumen; Stoffmenge gleich Masse durch molare Masse; vorher Beta eins mal V eins gleich nachher Beta zwei mal V zwei.“',
      zh: '“β 等于质量除以体积；c 等于物质的量除以体积；物质的量等于质量除以摩尔质量；稀释前的 β₁ 乘 V₁ 等于稀释后的 β₂ 乘 V₂。”',
      en: '"Beta equals mass divided by volume; c equals amount of substance divided by volume; amount equals mass divided by molar mass; beta one times V one before equals beta two times V two after."'
    },
    symbols: [
      ['β', { de: 'Massenkonzentration, in g/L', zh: '质量浓度，单位 g/L', en: 'mass concentration, in g/L' }],
      ['c', { de: 'Stoffmengenkonzentration, in mol/L', zh: '物质的量浓度，单位 mol/L', en: 'amount concentration, in mol/L' }],
      ['m', { de: 'Masse des gelösten Stoffes, in g', zh: '溶质的质量，单位 g', en: 'mass of the dissolved substance, in g' }],
      ['V', { de: 'Volumen der Lösung, in L (500 mL = 0,5 L)', zh: '溶液的体积，单位 L（500 mL = 0.5 L）', en: 'volume of the solution, in L (500 mL = 0.5 L)' }],
      ['n', { de: 'Stoffmenge des gelösten Stoffes, in mol', zh: '溶质的物质的量，单位 mol', en: 'amount of the dissolved substance, in mol' }],
      ['M', { de: 'molare Masse, für CuSO₄: 159,6 g/mol', zh: '摩尔质量，CuSO₄ 为 159.6 g/mol', en: 'molar mass, for CuSO₄: 159.6 g/mol' }]
    ],
    example: {
      de: `**40 g in 500 mL:** β = 40 g : 0,5 L = 80 g/L. n = 40 g : 159,6 g/mol ≈ 0,251 mol. c = 0,251 mol : 0,5 L ≈ 0,501 mol/L.

**Verdünnen:** 80 g/L · 0,25 L = 20 g. Auf 1 L verteilt sind das 20 g/L.`,
      zh: `**40 g 溶于 500 mL：** β = 40 g ÷ 0.5 L = 80 g/L。n = 40 g ÷ 159.6 g/mol ≈ 0.251 mol。c = 0.251 mol ÷ 0.5 L ≈ 0.501 mol/L。

**稀释：** 80 g/L · 0.25 L = 20 g。分散到 1 L 中就是 20 g/L。`,
      en: `**40 g in 500 mL:** β = 40 g ÷ 0.5 L = 80 g/L. n = 40 g ÷ 159.6 g/mol ≈ 0.251 mol. c = 0.251 mol ÷ 0.5 L ≈ 0.501 mol/L.

**Diluting:** 80 g/L · 0.25 L = 20 g. Spread over 1 L, that is 20 g/L.`
    },
    deeper: {
      de: 'Man kann direkt umrechnen: c = β : M. Aus 80 g/L wird 80 : 159,6 mol/L ≈ 0,501 mol/L. Für die Verdünnung gilt ebenso c₁ · V₁ = c₂ · V₂, denn die Stoffmenge n = c · V bleibt gleich.',
      zh: '两种浓度可以直接换算：c = β ÷ M。80 g/L 即 80 ÷ 159.6 mol/L ≈ 0.501 mol/L。稀释时同样有 c₁ · V₁ = c₂ · V₂，因为物质的量 n = c · V 保持不变。',
      en: 'You can convert directly: c = β ÷ M. So 80 g/L becomes 80 ÷ 159.6 mol/L ≈ 0.501 mol/L. For dilution, c₁ · V₁ = c₂ · V₂ holds as well, because the amount of substance n = c · V stays the same.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim Verdünnen wird der gelöste Stoff weniger.“', zh: '“稀释时溶质变少了。”', en: '"Diluting reduces the amount of dissolved substance."' },
      fix: { de: 'Es kommt nur Wasser dazu. Im Becher sind weiterhin alle 20 g. Weniger wird nur der Anteil in jedem Milliliter.', zh: '只是加了水。杯里仍然是全部 20 g。变少的只是每毫升中的含量。', en: 'Only water is added. All 20 g are still in the beaker. Only the share in each millilitre gets smaller.' }
    },
    {
      claim: { de: '„Auf 1000 mL auffüllen heißt: 1000 mL Wasser dazugießen.“', zh: '“加水到 1000 mL，就是再倒入 1000 mL 水。”', en: '"Filling up to 1000 mL means adding 1000 mL of water."' },
      fix: { de: '1000 mL ist das Volumen der fertigen Lösung. Waren vorher 250 mL im Becher, gießt man nur so lange Wasser nach, bis die Marke 1000 mL erreicht ist, also rund 750 mL.', zh: '1000 mL 是最终溶液的体积。如果原来杯中已有 250 mL，只需加水到 1000 mL 刻度为止，大约 750 mL。', en: '1000 mL is the volume of the finished solution. If there were 250 mL in the beaker before, you only add water until the 1000 mL mark is reached, about 750 mL.' }
    },
    {
      claim: { de: '„Wenn ich die Hälfte ausgieße, halbiert sich die Konzentration.“', zh: '“倒掉一半，浓度就减半。”', en: '"If I pour out half, the concentration is halved."' },
      fix: { de: 'Beim Ausgießen halbieren sich Masse **und** Volumen. Das Verhältnis bleibt gleich, also auch die Konzentration. Sie sinkt erst, wenn du Wasser nachfüllst.', zh: '倒出时，质量**和**体积都减半，比值不变，浓度也就不变。只有再加水，浓度才会降低。', en: 'Pouring out halves both the mass **and** the volume. The ratio stays the same, so the concentration does too. It only falls when you add water.' }
    }
  ],
  life: {
    de: `**Küche und Haushalt:** Sirup oder Putzmittelkonzentrat verdünnt man mit Wasser. Die Dosierangabe auf der Flasche legt fest, wie stark die fertige Mischung ist. Nimmt man zu viel Konzentrat, wird die Mischung stärker als vorgesehen, nimmt man zu wenig, wird sie schwächer.

**Medizin:** Die „physiologische Kochsalzlösung“ für Infusionen enthält 9 g Kochsalz pro Liter. Auch Blutzuckerwerte sind Konzentrationen, zum Beispiel in Milligramm pro Deziliter oder in Millimol pro Liter.

**Im Labor:** Auf Vorratsflaschen steht die Konzentration, etwa „c = 1 mol/L“. So weiß man, wie viel Stoff man mit einem abgemessenen Volumen entnimmt: In 100 mL dieser Lösung steckt 0,1 mol.

**Wie geht es weiter?** In der nächsten Lektion „Reaktionsgeschwindigkeit“ untersuchst du unter anderem, ob eine stärker konzentrierte Säure schneller reagiert.`,
    zh: `**厨房和家务：** 糖浆和浓缩清洁剂要兑水使用。瓶子上的用量说明决定了配好的液体有多浓。浓缩液放多了，液体就比预定的浓；放少了，就比预定的稀。

**医疗：** 输液用的“生理盐水”每升含 9 g 氯化钠。血糖值也是一种浓度，例如用毫克每分升或毫摩尔每升表示。

**实验室：** 试剂瓶上标有浓度，例如“c = 1 mol/L”。这样就知道量取一定体积时取到了多少溶质：100 mL 这种溶液里含 0.1 mol。

**接下来学什么？** 在下一课“反应速率”中，你会研究一些问题，比如浓度更高的酸是否反应得更快。`,
    en: `**Kitchen and household:** Syrup or cleaning concentrate is diluted with water. The dosing instructions on the bottle set how strong the finished mixture is. Take too much concentrate and the mixture is stronger than intended; take too little and it is weaker.

**Medicine:** The "physiological saline" used for infusions contains 9 g of table salt per litre. Blood sugar values are concentrations too, for example in milligrams per decilitre or millimoles per litre.

**In the laboratory:** stock bottles are labelled with the concentration, for example "c = 1 mol/L". That way you know how much substance you take with a measured volume: 100 mL of this solution contain 0.1 mol.

**What comes next?** In the next lesson, "Rate of reaction", you investigate, among other things, whether a more concentrated acid reacts faster.`
  },
  quiz: [
    {
      q: { de: '5 g Zucker werden in Wasser gelöst, die fertige Lösung hat 250 mL. Wie groß ist die Massenkonzentration?', zh: '5 g 糖溶于水，配成的溶液体积为 250 mL。质量浓度是多少？', en: '5 g of sugar is dissolved in water; the finished solution has a volume of 250 mL. What is the mass concentration?' },
      options: [
        { de: '20 g/L', zh: '20 g/L', en: '20 g/L' },
        { de: '5 g/L', zh: '5 g/L', en: '5 g/L' },
        { de: '50 g/L', zh: '50 g/L', en: '50 g/L' }
      ],
      answer: 0,
      explain: { de: 'β = 5 g : 0,25 L = 20 g/L.', zh: 'β = 5 g ÷ 0.25 L = 20 g/L。', en: 'β = 5 g ÷ 0.25 L = 20 g/L.' }
    },
    {
      q: { de: 'Von 200 mL gut gemischter Lösung mit β = 50 g/L gießt du die Hälfte aus und füllst nichts nach. Welche Konzentration hat der Rest?', zh: '有 200 mL 混合均匀、β = 50 g/L 的溶液，倒掉一半，不再添加任何东西。剩下的溶液浓度是多少？', en: 'From 200 mL of well-mixed solution with β = 50 g/L you pour out half and add nothing. What is the concentration of the rest?' },
      options: [
        { de: '50 g/L', zh: '50 g/L', en: '50 g/L' },
        { de: '25 g/L', zh: '25 g/L', en: '25 g/L' },
        { de: '100 g/L', zh: '100 g/L', en: '100 g/L' }
      ],
      answer: 0,
      explain: { de: 'Masse und Volumen halbieren sich beide, ihr Verhältnis bleibt gleich.', zh: '质量和体积都减半，比值保持不变。', en: 'Mass and volume are both halved, so their ratio stays the same.' }
    },
    {
      q: { de: '50 mL einer Lösung mit c = 1 mol/L werden mit Wasser auf 500 mL aufgefüllt. Wie groß ist c danach?', zh: '50 mL c = 1 mol/L 的溶液加水到 500 mL。之后 c 是多少？', en: '50 mL of a solution with c = 1 mol/L is filled up with water to 500 mL. What is c afterwards?' },
      options: [
        { de: '0,1 mol/L', zh: '0.1 mol/L', en: '0.1 mol/L' },
        { de: '10 mol/L', zh: '10 mol/L', en: '10 mol/L' },
        { de: '0,5 mol/L', zh: '0.5 mol/L', en: '0.5 mol/L' }
      ],
      answer: 0,
      explain: { de: 'Das Volumen wird zehnmal so groß, also sinkt c auf ein Zehntel: 1 mol/L · 50 mL : 500 mL = 0,1 mol/L.', zh: '体积变为十倍，c 降为十分之一：1 mol/L · 50 mL ÷ 500 mL = 0.1 mol/L。', en: 'The volume becomes ten times as large, so c falls to a tenth: 1 mol/L · 50 mL ÷ 500 mL = 0.1 mol/L.' }
    }
  ],
  ledger: [
    { v: 20, calc: () => 10 / 0.5, note: 'g/L, 10 g in 500 mL' },
    { v: 0.125, calc: () => 10 / 159.6 / 0.5, note: 'mol/L, 10 g in 500 mL' },
    { v: 40, calc: () => 20 / 0.5, note: 'g/L, 20 g in 500 mL' },
    { v: 80, calc: () => 20 / 0.25, note: 'g/L, 20 g in 250 mL' },
    { v: 0.501, calc: () => 20 / 159.6 / 0.25, note: 'mol/L, 20 g in 250 mL' },
    { v: 0.251, calc: () => 20 / 159.6 / 0.5, note: 'mol/L, 20 g in 500 mL; also mol in 40 g' },
    { v: 20, calc: () => 20 / 1, note: 'g/L, 20 g in 1 L' },
    { v: 0.125, calc: () => 20 / 159.6 / 1, note: 'mol/L, 20 g in 1000 mL' },
    { v: 0.1, calc: () => 1 * 0.1, note: 'mol in 100 mL of 1 mol/L' },
    { v: 750, calc: () => 1000 - 250, note: 'mL water, approx.' }
  ]
});
