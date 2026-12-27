/* M-B02 · Wissen: Das hookesche Gesetz / 胡克定律 / Hooke's law */
Lab.deep({
  id: 'M-B02',
  lead: {
    de: 'Zieht man an einer Schraubenfeder, wird sie länger – und zwar um so viel mehr, je größer die Kraft ist: doppelte Kraft, doppelte [[verlaengerung]]. Das ist das [[hooke|hookesche Gesetz]] **F = D · s**. Wie „hart“ eine Feder ist, steckt in ihrer [[federkonstante]] D.',
    zh: '拉一根螺旋弹簧，它就会变长——力越大，伸长越多：力加倍，[[verlaengerung]]也加倍。这就是[[hooke]] **F = D · s**。弹簧有多“硬”，由它的[[federkonstante]] D 表示。',
    en: 'If you pull on a coil spring it gets longer – and the larger the force, the more: double the force, double the [[verlaengerung]]. This is [[hooke]] **F = D · s**. How "stiff" a spring is, is contained in its [[federkonstante]] D.'
  },
  seen: {
    de: `An der weichen Feder hingen am Anfang keine Massestücke, die rote Spitze stand auf 0 cm. Jedes 50-g-Stück zieht mit 0,49 N nach unten. Du hast nacheinander 1 bis 6 Stücke angehängt und jedes Mal „Messwert eintragen“ gedrückt. Ein Auszug aus der Tabelle:

<table><tr><th>Stücke</th><th>F</th><th>s</th><th>D = F / s</th></tr><tr><td>1</td><td>0,49 N</td><td>4,9 cm</td><td>10,0 N/m</td></tr><tr><td>2</td><td>0,98 N</td><td>9,8 cm</td><td>10,0 N/m</td></tr><tr><td>4</td><td>1,96 N</td><td>19,6 cm</td><td>10,0 N/m</td></tr><tr><td>6</td><td>2,94 N</td><td>29,4 cm</td><td>10,0 N/m</td></tr></table>

Die Punkte im Diagramm liegen auf einer Geraden durch den Nullpunkt. Und die Zeile D = F / s zeigt überall denselben Wert.

Mit der **harten Feder** ergab sich bei 2 Stücken (0,98 N) nur s = 3,9 cm, bei 4 Stücken (1,96 N) s = 7,8 cm und bei 6 Stücken (2,94 N) s = 11,8 cm. Ihre Gerade ist steiler, ihre Federkonstante liegt bei 25 N/m.

Beim **Gummiband** waren es bei 1, 2, 4 und 6 Stücken s = 7,2 cm, 11,6 cm, 17,4 cm und 21,3 cm. Schon das erste Stück dehnt das Gummiband mehr als die weiche Feder, aber die zweiten 0,49 N bringen deutlich weniger Verlängerung dazu als die ersten. Die Punkte liegen auf einer Kurve, die im Diagramm (F nach oben, s nach rechts) immer steiler ansteigt.`,
    zh: `一开始软弹簧下面没有挂钩码，红色指针指在 0 cm。每个 50 g 的钩码向下拉 0.49 N。你依次挂上 1 到 6 个钩码，每次都按了“记录这组数据”。表格里的一部分如下：

<table><tr><th>钩码数</th><th>F</th><th>s</th><th>D = F / s</th></tr><tr><td>1</td><td>0.49 N</td><td>4.9 cm</td><td>10.0 N/m</td></tr><tr><td>2</td><td>0.98 N</td><td>9.8 cm</td><td>10.0 N/m</td></tr><tr><td>4</td><td>1.96 N</td><td>19.6 cm</td><td>10.0 N/m</td></tr><tr><td>6</td><td>2.94 N</td><td>29.4 cm</td><td>10.0 N/m</td></tr></table>

图像里的点落在一条过原点的直线上。D = F / s 那一行到处都是同一个值。

用**硬弹簧**时，挂 2 个钩码（0.98 N）只伸长 s = 3.9 cm，挂 4 个（1.96 N）伸长 s = 7.8 cm，挂 6 个（2.94 N）伸长 s = 11.8 cm。它的直线更陡，劲度系数约为 25 N/m。

用**橡皮筋**时，挂 1、2、4、6 个钩码，伸长分别是 s = 7.2 cm、11.6 cm、17.4 cm 和 21.3 cm。第一个钩码就比软弹簧拉得更长，但再增加的 0.49 N 带来的伸长明显比第一个钩码少。这些点落在一条曲线上，在图像（F 向上，s 向右）里它越来越陡。`,
    en: `At the start nothing hung on the soft spring and the red pointer stood at 0 cm. Each 50 g weight pulls down with 0.49 N. You hung 1 to 6 weights one after another and pressed "Record reading" each time. Part of the table:

<table><tr><th>Weights</th><th>F</th><th>s</th><th>D = F / s</th></tr><tr><td>1</td><td>0.49 N</td><td>4.9 cm</td><td>10.0 N/m</td></tr><tr><td>2</td><td>0.98 N</td><td>9.8 cm</td><td>10.0 N/m</td></tr><tr><td>4</td><td>1.96 N</td><td>19.6 cm</td><td>10.0 N/m</td></tr><tr><td>6</td><td>2.94 N</td><td>29.4 cm</td><td>10.0 N/m</td></tr></table>

The points in the graph lie on a straight line through the origin. And the row D = F / s shows the same value everywhere.

With the **stiff spring**, 2 weights (0.98 N) gave only s = 3.9 cm, 4 weights (1.96 N) gave s = 7.8 cm and 6 weights (2.94 N) gave s = 11.8 cm. Its line is steeper, its spring constant is about 25 N/m.

With the **rubber band**, 1, 2, 4 and 6 weights gave s = 7.2 cm, 11.6 cm, 17.4 cm and 21.3 cm. The very first weight stretches the rubber band more than the soft spring, but the second 0.49 N adds clearly less extension than the first. The points lie on a curve that, in the graph (F upwards, s to the right), rises ever more steeply.`
  },
  why: {
    de: `In einer Schraubenfeder sind die Teilchen des Metalls regelmäßig angeordnet. Zieht man, werden die Abstände zwischen ihnen ein ganz klein wenig größer, und die Teilchen ziehen sich gegenseitig zurück. Diese Rückstellkraft wächst mit der Dehnung – und bei der Feder gleichmäßig. Wenn die Feder ruhig hängt, ist sie genau so groß wie die Kraft, die an der Feder zieht. Darum darfst du aus der Dehnung die Kraft ablesen.

Das Gesetz hat eine Grenze. Wird die Feder zu weit gedehnt, bleibt sie danach länger, als sie war, und die Messpunkte verlassen die Gerade. Im Experiment bleibt die Feder im elastischen Bereich, deshalb gilt F = D · s. Das Gummiband verhält sich anders: Seine Verlängerung wächst langsamer als die Kraft, die Kurve im F-s-Diagramm biegt sich nach oben, und D = F / s ist nicht konstant. Das Gesetz gilt nicht für jeden Körper.`,
    zh: `螺旋弹簧的金属粒子排列得很整齐。一拉，粒子之间的距离会增大一点点，它们就相互把对方拉回去。这个回复力随伸长增大——对弹簧来说是均匀增大。弹簧静止时，它恰好等于拉弹簧的力。所以可以从伸长量读出力。

这条定律有限度。弹簧拉得太长，之后就回不到原来的长度，测量点也会离开直线。实验里的弹簧始终在弹性范围内，所以 F = D · s 成立。橡皮筋就不同：它的伸长增加得比力慢，在 F-s 图像里曲线向上弯，D = F / s 也不是常数。可见这条定律并不适用于所有物体。`,
    en: `In a coil spring the particles of the metal are arranged regularly. When you pull, the distances between them grow by a tiny amount, and the particles pull each other back. This restoring force grows with the stretch – evenly, in the case of a spring. When the spring hangs still, it is exactly as large as the force pulling on the spring. That is why you can read the force from the stretch.

The law has a limit. If the spring is stretched too far, it stays longer afterwards than it was, and the measuring points leave the line. In the experiment the spring stays in the elastic range, so F = D · s holds. The rubber band behaves differently: its extension grows more slowly than the force, the curve in the F–s graph bends upwards, and D = F / s is not constant. The law does not apply to every body.`
  },
  formula: {
    intro: {
      de: 'Die Kraft F, die an einer Feder zieht, und ihre Verlängerung s sind proportional. Der feste Faktor dazwischen ist die Federkonstante D.',
      zh: '拉弹簧的力 F 和它的伸长量 s 成正比。两者之间固定的比例系数就是劲度系数 D。',
      en: 'The force F pulling on a spring and its extension s are proportional. The fixed factor between them is the spring constant D.'
    },
    eq: 'F = D · s',
    read: {
      de: 'Kraft gleich Federkonstante mal Verlängerung. Umgestellt: D = F / s und s = F / D.',
      zh: '力等于劲度系数乘以伸长量。变形：D = F / s，s = F / D。',
      en: 'force equals spring constant times extension. Rearranged: D = F / s and s = F / D.'
    },
    symbols: [
      ['F', { de: 'Kraft in Newton (N), die an der Feder zieht', zh: '力，单位牛顿（N），拉弹簧的力', en: 'force in newtons (N) pulling on the spring' }],
      ['D', { de: 'Federkonstante in N/m: Kraft für 1 m Verlängerung', zh: '劲度系数，单位 N/m：伸长 1 m 所需的力', en: 'spring constant in N/m: force for 1 m of extension' }],
      ['s', { de: 'Verlängerung in Metern (m): neue Länge minus Anfangslänge', zh: '伸长量，单位米（m）：现长减去原长', en: 'extension in metres (m): new length minus original length' }]
    ],
    example: {
      de: `Weiche Feder, D = 10 N/m, vier Massestücke: F = 4 · 0,49 N = 1,96 N. Dann ist s = F / D = 1,96 N / 10 N/m = 0,196 m = **19,6 cm** – genau der Wert aus der Tabelle.

Harte Feder, D = 25 N/m, dieselbe Kraft: s = 1,96 N / 25 N/m = 0,0784 m = **7,8 cm**. Die harte Feder dehnt sich bei gleicher Kraft weniger.

D = 10 N/m heißt auch: 0,1 N für 1 cm. Rechne s in Metern, wenn D in N/m steht.`,
      zh: `软弹簧，D = 10 N/m，挂四个钩码：F = 4 · 0.49 N = 1.96 N。于是 s = F / D = 1.96 N / 10 N/m = 0.196 m = **19.6 cm**——和表格里的值完全一样。

硬弹簧，D = 25 N/m，同样的力：s = 1.96 N / 25 N/m = 0.0784 m = **7.8 cm**。同样的力，硬弹簧伸长得更少。

D = 10 N/m 也就是说：伸长 1 cm 需要 0.1 N。D 的单位是 N/m 时，s 要用米来计算。`,
      en: `Soft spring, D = 10 N/m, four weights: F = 4 · 0.49 N = 1.96 N. Then s = F / D = 1.96 N / 10 N/m = 0.196 m = **19.6 cm** – exactly the value in the table.

Stiff spring, D = 25 N/m, same force: s = 1.96 N / 25 N/m = 0.0784 m = **7.8 cm**. The stiff spring stretches less for the same force.

D = 10 N/m also means: 0.1 N for 1 cm. Calculate s in metres when D is in N/m.`
    }
  },
  mistakes: [
    {
      claim: { de: '„s ist die Länge der Feder.“', zh: '“s 是弹簧的长度。”', en: '"s is the length of the spring."' },
      fix: {
        de: 's ist nur die **Verlängerung**: Länge mit Last minus Länge ohne Last. Im Experiment stand die rote Spitze ohne Last auf 0 cm, deshalb konntest du s direkt ablesen. Die ganze Federlänge wäre größer.',
        zh: 's 只是**伸长量**：挂重物后的长度减去不挂时的长度。实验里不挂东西时红色指针在 0 cm，所以你能直接读出 s。弹簧的总长度要更大。',
        en: 's is only the **extension**: length with load minus length without load. In the experiment the red pointer stood at 0 cm without load, so you could read s directly. The whole length of the spring is larger.'
      }
    },
    {
      claim: { de: '„Eine harte Feder hat ein kleines D.“', zh: '“硬弹簧的 D 小。”', en: '"A stiff spring has a small D."' },
      fix: {
        de: 'Umgekehrt: D ist die Kraft für 1 m Verlängerung. Die harte Feder braucht für dieselbe Dehnung mehr Kraft, also ist ihr D größer: 25 N/m gegen 10 N/m bei der weichen.',
        zh: '正相反：D 是伸长 1 m 所需的力。硬弹簧伸长同样长度要更大的力，所以它的 D 更大：25 N/m，而软弹簧是 10 N/m。',
        en: 'The other way round: D is the force for 1 m of extension. The stiff spring needs more force for the same stretch, so its D is larger: 25 N/m against 10 N/m for the soft one.'
      }
    },
    {
      claim: { de: '„Das hookesche Gesetz gilt für alles, was sich dehnen lässt.“', zh: '“胡克定律对所有能拉长的东西都成立。”', en: '"Hooke\'s law applies to everything that can be stretched."' },
      fix: {
        de: 'Das Gummiband im Experiment zeigt es: Seine Punkte liegen nicht auf einer Geraden, D = F / s wird mit der Kraft größer. Auch eine Feder folgt dem Gesetz nur, solange sie nicht überdehnt ist.',
        zh: '实验里的橡皮筋就说明了这一点：它的点不在直线上，D = F / s 随力增大。弹簧也只有在没有拉过头时才遵守这条定律。',
        en: 'The rubber band in the experiment shows it: its points are not on a straight line, and D = F / s grows with the force. A spring, too, follows the law only as long as it is not overstretched.'
      }
    },
    {
      claim: { de: '„Bei der doppelten Verlängerung hat sich D verdoppelt.“', zh: '“伸长量加倍，D 也加倍了。”', en: '"With double the extension, D has doubled."' },
      fix: {
        de: 'D gehört zur Feder und bleibt gleich. Verdoppelt sich s, verdoppelt sich F – der Quotient F / s ist weiter 10 N/m, in jeder Spalte der Tabelle.',
        zh: 'D 是弹簧本身的性质，保持不变。s 加倍，F 也加倍——商 F / s 仍是 10 N/m，表格每一列都一样。',
        en: 'D belongs to the spring and stays the same. If s doubles, F doubles – the quotient F / s is still 10 N/m, in every column of the table.'
      }
    }
  ],
  life: {
    de: `**Federkraftmesser:** In ihm sitzt eine Schraubenfeder mit einer Skala. Weil Kraft und Verlängerung proportional sind, haben die Teilstriche gleiche Abstände. Wie man damit die Gewichtskraft misst und was sie mit der Masse zu tun hat, siehst du in der nächsten Lektion „Gewichtskraft und Masse“.

**Grenzen:** Wer eine Spielzeugfeder zu weit auseinanderzieht, kennt es: Sie bleibt danach länger. Dann ist das hookesche Gesetz nicht mehr erfüllt.`,
    zh: `**弹簧测力计：** 里面有一根带刻度的螺旋弹簧。因为力和伸长量成正比，所以刻度线的间隔相等。怎样用它测重力、重力和质量有什么关系，你会在下一课“重力与质量”里看到。

**限度：** 把玩具弹簧拉得太开，你就知道：之后它会变长，回不到原样。这时胡克定律就不再成立了。`,
    en: `**Spring balance:** inside it is a coil spring with a scale. Because force and extension are proportional, the marks are evenly spaced. How to measure weight with it and what weight has to do with mass, you will see in the next lesson, "Weight and mass".

**Limits:** if you pull a toy spring too far apart, you know it: it stays longer afterwards. Then Hooke's law no longer holds.`
  },
  quiz: [
    {
      q: { de: 'Eine Feder wird mit 3 N um 6 cm gedehnt. Es gilt F = D · s. Wie weit dehnt sie sich bei 4,5 N?', zh: '一根弹簧受 3 N 的力伸长 6 cm，且 F = D · s 成立。受 4.5 N 的力伸长多少？', en: 'A spring is stretched 6 cm by 3 N. F = D · s holds. How far does it stretch with 4.5 N?' },
      options: [
        { de: '9 cm', zh: '9 cm', en: '9 cm' },
        { de: '7,5 cm', zh: '7.5 cm', en: '7.5 cm' },
        { de: '12 cm', zh: '12 cm', en: '12 cm' },
        { de: '4 cm', zh: '4 cm', en: '4 cm' }
      ],
      answer: 0,
      explain: { de: '4,5 N sind das 1,5-Fache von 3 N, also ist die Verlängerung 1,5 · 6 cm = 9 cm.', zh: '4.5 N 是 3 N 的 1.5 倍，所以伸长量是 1.5 × 6 cm = 9 cm。', en: '4.5 N is 1.5 times 3 N, so the extension is 1.5 · 6 cm = 9 cm.' }
    },
    {
      q: { de: 'Eine Feder mit D = 25 N/m wird mit 2 N belastet (F = D · s gilt). Wie groß ist s?', zh: '劲度系数 D = 25 N/m 的弹簧受 2 N 的力（F = D · s 成立）。s 是多少？', en: 'A spring with D = 25 N/m carries 2 N (F = D · s holds). How large is s?' },
      options: [
        { de: '0,08 m = 8 cm', zh: '0.08 m = 8 cm', en: '0.08 m = 8 cm' },
        { de: '50 m', zh: '50 m', en: '50 m' },
        { de: '12,5 m', zh: '12.5 m', en: '12.5 m' },
        { de: '0,8 m', zh: '0.8 m', en: '0.8 m' }
      ],
      answer: 0,
      explain: { de: 's = F / D = 2 N / 25 N/m = 0,08 m = 8 cm.', zh: 's = F / D = 2 N / 25 N/m = 0.08 m = 8 cm。', en: 's = F / D = 2 N / 25 N/m = 0.08 m = 8 cm.' }
    },
    {
      q: { de: 'Im F-s-Diagramm liegen die Messpunkte einer Feder auf einer Geraden durch den Nullpunkt. Was folgt daraus?', zh: '在 F-s 图像中，一根弹簧的测量点落在过原点的直线上。由此可知：', en: 'In the F–s graph the measuring points of a spring lie on a straight line through the origin. What follows?' },
      options: [
        { de: 'F und s sind proportional, D = F / s ist konstant.', zh: 'F 与 s 成正比，D = F / s 是常数。', en: 'F and s are proportional, D = F / s is constant.' },
        { de: 'Die Feder ist überdehnt.', zh: '弹簧被拉过头了。', en: 'The spring is overstretched.' },
        { de: 'D wird mit größerer Kraft größer.', zh: 'D 随力增大而增大。', en: 'D grows with larger force.' }
      ],
      answer: 0,
      explain: { de: 'Eine Gerade durch den Nullpunkt bedeutet: doppeltes F, doppeltes s. Der Quotient F / s ändert sich nicht, also ist D konstant. Bei Überdehnung würden die Punkte die Gerade verlassen.', zh: '过原点的直线意味着：F 加倍，s 也加倍。商 F / s 不变，所以 D 是常数。拉过头的话，点就会离开这条直线。', en: 'A straight line through the origin means: double F, double s. The quotient F / s does not change, so D is constant. With overstretching the points would leave the line.' }
    }
  ],
  ledger: [
    { v: 0.49, calc: () => 0.05 * 9.81, note: 'F of one 50 g weight in N' },
    { v: 4.9, calc: () => 0.05 * 9.81 / 10 * 100, note: 's soft, 1 weight, cm' },
    { v: 0.98, calc: () => 2 * 0.05 * 9.81, note: 'F, 2 weights' },
    { v: 9.8, calc: () => 2 * 0.05 * 9.81 / 10 * 100, note: 's soft, 2 weights, cm' },
    { v: 1.96, calc: () => 4 * 0.05 * 9.81, note: 'F, 4 weights' },
    { v: 19.6, calc: () => 4 * 0.05 * 9.81 / 10 * 100, note: 's soft, 4 weights, cm' },
    { v: 2.94, calc: () => 6 * 0.05 * 9.81, note: 'F, 6 weights' },
    { v: 29.4, calc: () => 6 * 0.05 * 9.81 / 10 * 100, note: 's soft, 6 weights, cm' },
    { v: 3.9, calc: () => 0.98 / 25 * 100, note: 's hard, 2 weights, cm' },
    { v: 7.8, calc: () => 1.96 / 25 * 100, note: 's hard, 4 weights, cm' },
    { v: 11.8, calc: () => 2.94 / 25 * 100, note: 's hard, 6 weights, cm' },
    { v: 7.2, calc: () => 12 * Math.log(1 + 0.05 * 9.81 / 0.6), note: 's rubber, 1 weight, cm' },
    { v: 11.6, calc: () => 12 * Math.log(1 + 2 * 0.05 * 9.81 / 0.6), note: 's rubber, 2 weights, cm' },
    { v: 17.4, calc: () => 12 * Math.log(1 + 4 * 0.05 * 9.81 / 0.6), note: 's rubber, 4 weights, cm' },
    { v: 21.3, calc: () => 12 * Math.log(1 + 6 * 0.05 * 9.81 / 0.6), note: 's rubber, 6 weights, cm' },
    { v: 0.196, calc: () => 1.96 / 10, note: 's soft, 4 weights, m' },
    { v: 0.0784, calc: () => 1.96 / 25, note: 's hard, 4 weights, m' },
    { v: 0.1, calc: () => 1 / 10, note: 'N per cm for D = 10 N/m' },
    { v: 0.08, calc: () => 2 / 25, note: 'quiz 2: s in m' }
  ]
});
