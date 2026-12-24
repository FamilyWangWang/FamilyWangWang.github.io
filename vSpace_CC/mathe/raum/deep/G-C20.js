/* G-C20 · Wissen: Wie lang ist die Papierrolle? / 一卷纸有多长？ / How long is the paper roll? */
Lab.deep({
  id: 'G-C20',
  lead: {
    de: 'Wie viele Meter Papier auf einer Rolle sind, kannst du berechnen, ohne sie abzuwickeln. Die Idee: Beim Abwickeln ändert das Papier seine Form, aber **die Fläche, die du von der Seite siehst, bleibt gleich groß**.',
    zh: '一卷纸有多少米，不用展开也能算出来。想法是：展开时纸的形状变了，但**从侧面看到的面积大小不变**。',
    en: 'You can calculate how many metres of paper are on a roll without unwinding it. The idea: unwinding changes the shape of the paper, but **the area you see from the side stays the same**.'
  },
  seen: {
    de: `Im Labor siehst du eine Rolle mit einer Hülse vom Radius 2 cm. Daneben liegt ein abgewickelter Papierstreifen; er zeigt das Prinzip und ist nicht maßstabsgetreu. Im Querschnitt ist das Papier ein [[kreisring|Kreisring]] zwischen Hülse und Außenrand.

Zuerst solltest du schätzen: Was passiert, wenn der **Außenradius der Rolle** von 3 cm auf 6 cm wächst? Bei 0,1 mm Papierdicke sind es 15,7 m und dann 100,5 m. Das ist mehr als sechsmal so viel.

In der ersten Aufgabe hast du einen Außenradius gesucht, der für 50 m reicht. Bei 4 cm sind es nur 37,7 m, bei 4,5 cm dagegen 51,1 m. In der zweiten Aufgabe blieb der Radius bei 5 cm, und du hast die **Papierdicke** verändert:

<table><tr><th>Papierdicke d</th><th>0,1 mm</th><th>0,2 mm</th><th>0,5 mm</th></tr><tr><td>Länge L</td><td>66 m</td><td>33 m</td><td>13,2 m</td></tr></table>

Doppelt so dickes Papier ergibt die halbe Länge, fünfmal so dickes nur ein Fünftel.`,
    zh: `实验室里有一个纸卷，芯筒半径是 2 cm。旁边摆着一条展开的纸带，它只用来表示原理，没有按比例画。从横截面看，纸是芯筒和外缘之间的一个[[kreisring|圆环]]。

你先要猜一猜：**卷筒外半径**从 3 cm 增大到 6 cm，会怎样？纸厚 0.1 mm 时，长度先是 15.7 m，后来是 100.5 m，超过原来的六倍。

第一个任务里，你寻找足够卷 50 m 的外半径。4 cm 时只有 37.7 m，4.5 cm 时则有 51.1 m。第二个任务里，半径固定为 5 cm，你改变了**纸的厚度**：

<table><tr><th>纸厚 d</th><th>0.1 mm</th><th>0.2 mm</th><th>0.5 mm</th></tr><tr><td>长度 L</td><td>66 m</td><td>33 m</td><td>13.2 m</td></tr></table>

纸厚两倍，长度减半；纸厚五倍，长度只有五分之一。`,
    en: `In the lab you see a roll on a core with radius 2 cm. Next to it lies an unwound strip of paper; it shows the principle and is not drawn to scale. In cross-section the paper is an [[kreisring|annulus]] between the core and the outer edge.

First you had to guess: what happens when the **outer radius of the roll** grows from 3 cm to 6 cm? With paper 0.1 mm thick there are 15.7 m and then 100.5 m. That is more than six times as much.

In the first task you looked for an outer radius that is enough for 50 m. At 4 cm there are only 37.7 m, but at 4.5 cm there are 51.1 m. In the second task the radius stayed at 5 cm and you changed the **paper thickness**:

<table><tr><th>paper thickness d</th><th>0.1 mm</th><th>0.2 mm</th><th>0.5 mm</th></tr><tr><td>length L</td><td>66 m</td><td>33 m</td><td>13.2 m</td></tr></table>

Paper twice as thick gives half the length, paper five times as thick only one fifth.`
  },
  why: {
    de: `**Die Fläche bleibt.** Schau seitlich auf die Rolle. Liegt das Papier dicht an dicht und wird es nicht gedehnt oder gestaucht, füllt es den Kreisring vollständig aus. Wickelst du es ab, siehst du von der Seite ein sehr langes, sehr schmales Rechteck: Länge L, Höhe d. Es ist dasselbe Papier, also sind beide Flächen gleich: A = L · d. Teilst du durch d, erhältst du L = A : d. Das ist wie bei einer Schnur aus Knete: Aus gleich viel Knete wird die Schnur umso länger, je dünner du sie rollst.

**Die Ringfläche.** Ein Kreisring ist eine große Kreisscheibe, aus der eine kleine ausgeschnitten wurde. Deshalb zieht man die beiden [[kreisflaeche|Kreisflächen]] voneinander ab: A = π · R² − π · r² = π · (R² − r²). Hier ist r = 2 cm der Radius der Hülse.

**Probe auf einem zweiten Weg.** Stell dir das Papier statt als Spirale als lauter dünne Ringe ineinander vor. Das ist eine Vereinfachung. Bei R = 4,5 cm und 0,1 mm Papier passen in die 2,5 cm zwischen Hülse und Rand 250 Lagen. Die innerste Lage ist kurz, die äußerste lang, und der [[kreisumfang|Umfang]] wächst von Lage zu Lage gleichmäßig. Du darfst also mit dem mittleren Radius 3,25 cm rechnen: 2 · π · 3,25 cm ≈ 20,4 cm je Lage, mal 250 sind rund 51 m. Das passt zu den 51,1 m aus dem Labor.

Allgemein steht dort: Anzahl der Lagen (R − r) : d mal mittlerer Umfang π · (R + r). Nach der dritten [[binomische_formel|binomischen Formel]] ist (R + r) · (R − r) = R² − r². Beide Wege liefern also dieselbe Formel.

**Warum wächst die Länge so schnell?** Ein größerer Radius bringt doppelt Gewinn: Es kommen mehr Lagen dazu, **und** die neuen Lagen sind länger als die alten. Deshalb steht R im Quadrat.

**Warum halbiert doppelte Dicke die Länge?** Der Ring bleibt gleich groß. Ist jede Lage doppelt so dick, passen nur halb so viele hinein. Das Produkt L · d = A ändert sich nicht, also sind L und d [[antiproportional]].`,
    zh: `**面积不变。** 从侧面看纸卷。如果纸一层紧贴一层，又没有被拉长或压扁，它就正好填满圆环。展开以后，从侧面看到的是一个又长又窄的长方形：长 L，高 d。还是同一张纸，所以两个面积相等：A = L · d。两边除以 d，就得到 L = A ÷ d。这就像搓橡皮泥：同样多的橡皮泥，搓得越细，条就越长。

**圆环面积。** 圆环就是一个大圆片中间挖掉一个小圆片。所以要把两个[[kreisflaeche|圆的面积]]相减：A = π · R² − π · r² = π · (R² − r²)。这里 r = 2 cm 是芯筒半径。

**换一条路验算。** 把纸想象成一层套一层的许多薄圆环，而不是螺旋线。这是一种简化。R = 4.5 cm、纸厚 0.1 mm 时，芯筒和外缘之间的 2.5 cm 里能排 250 层。最里面一层短，最外面一层长，[[kreisumfang|周长]]一层一层均匀增加。所以可以用平均半径 3.25 cm 来算：每层 2 · π · 3.25 cm ≈ 20.4 cm，乘以 250，约 51 m。和实验室里的 51.1 m 一致。

一般地写出来就是：层数 (R − r) ÷ d，乘以平均周长 π · (R + r)。由平方差公式得 (R + r) · (R − r) = R² − r²。两条路给出同一个公式。

**为什么长度增加得这么快？** 半径增大有双重收益：层数多了，**而且**新增的层比原来的更长。所以公式里是 R 的平方。

**为什么厚度加倍，长度就减半？** 圆环大小没变。每层厚两倍，就只能放下一半的层数。乘积 L · d = A 不变，所以 L 和 d [[antiproportional|成反比]]。`,
    en: `**The area stays.** Look at the roll from the side. If the paper lies tightly layer on layer and is not stretched or squashed, it fills the annulus completely. When you unwind it, you see from the side a very long, very narrow rectangle: length L, height d. It is the same paper, so the two areas are equal: A = L · d. Divide by d and you get L = A ÷ d. It is like a string of modelling clay: the thinner you roll the same amount of clay, the longer the string gets.

**The ring area.** An annulus is a large disc with a small one cut out. So you subtract the two [[kreisflaeche|circle areas]]: A = π · R² − π · r² = π · (R² − r²). Here r = 2 cm is the radius of the core.

**A check by a second route.** Imagine the paper not as a spiral but as many thin rings inside one another. This is a simplification. With R = 4.5 cm and paper 0.1 mm thick, 250 layers fit into the 2.5 cm between core and edge. The innermost layer is short, the outermost long, and the [[kreisumfang|circumference]] grows evenly from layer to layer. So you may calculate with the mean radius 3.25 cm: 2 · π · 3.25 cm ≈ 20.4 cm per layer, times 250 is about 51 m. That matches the 51.1 m from the lab.

In general this reads: number of layers (R − r) ÷ d times mean circumference π · (R + r). By the difference of two squares (one of the [[binomische_formel|binomial formulas]]), (R + r) · (R − r) = R² − r². So both routes give the same formula.

**Why does the length grow so fast?** A larger radius pays twice: there are more layers, **and** the new layers are longer than the old ones. That is why R is squared.

**Why does double thickness halve the length?** The ring stays the same size. If every layer is twice as thick, only half as many fit in. The product L · d = A does not change, so L and d are [[antiproportional|inversely proportional]].`
  },
  formula: {
    intro: {
      de: 'Für dicht gewickeltes Material mit überall gleicher Dicke auf einer runden Hülse gilt:',
      zh: '对于紧密卷在圆形芯筒上、厚度处处相同的材料：',
      en: 'For tightly wound material of the same thickness everywhere on a round core:'
    },
    eq: 'L = π · (R² − r²) : d',
    read: {
      de: 'L ist gleich Pi mal, in Klammern, R Quadrat minus r Quadrat, geteilt durch d.',
      zh: 'L 等于 π 乘以括号内 R 的平方减 r 的平方，再除以 d。',
      en: 'L equals pi times, in brackets, R squared minus r squared, divided by d.'
    },
    symbols: [
      ['L', { de: 'Länge des abgewickelten Papiers (cm oder m)', zh: '展开后纸的长度（cm 或 m）', en: 'length of the unwound paper (cm or m)' }],
      ['R', { de: 'Außenradius der Rolle (cm)', zh: '卷筒外半径（cm）', en: 'outer radius of the roll (cm)' }],
      ['r', { de: 'Radius der Hülse, im Labor 2 cm', zh: '芯筒半径，实验中为 2 cm', en: 'radius of the core, 2 cm in the lab' }],
      ['d', { de: 'Dicke des Papiers, in derselben Einheit wie R (cm)', zh: '纸的厚度，单位要和 R 一致（cm）', en: 'thickness of the paper, in the same unit as R (cm)' }]
    ],
    example: {
      de: `**R = 5 cm, r = 2 cm, d = 0,1 mm = 0,01 cm:**

A = π · (25 − 4) cm² = π · 21 cm² ≈ 65,97 cm².

L = 65,97 cm² : 0,01 cm = 6597 cm ≈ 66 m.`,
      zh: `**R = 5 cm，r = 2 cm，d = 0.1 mm = 0.01 cm：**

A = π · (25 − 4) cm² = π · 21 cm² ≈ 65.97 cm²。

L = 65.97 cm² ÷ 0.01 cm = 6597 cm ≈ 66 m。`,
      en: `**R = 5 cm, r = 2 cm, d = 0.1 mm = 0.01 cm:**

A = π · (25 − 4) cm² = π · 21 cm² ≈ 65.97 cm².

L = 65.97 cm² ÷ 0.01 cm = 6597 cm ≈ 66 m.`
    },
    deeper: {
      de: 'Du kannst die Formel auch nach R auflösen: R = √(L · d : π + r²). Für L = 50 m = 5000 cm, d = 0,01 cm und r = 2 cm ergibt das R ≈ 4,46 cm. In 0,5-cm-Schritten reicht also erst 4,5 cm.',
      zh: '也可以从公式中解出 R：R = √(L · d ÷ π + r²)。L = 50 m = 5000 cm、d = 0.01 cm、r = 2 cm 时，R ≈ 4.46 cm。按每档 0.5 cm，要到 4.5 cm 才够。',
      en: 'You can also solve the formula for R: R = √(L · d ÷ π + r²). For L = 50 m = 5000 cm, d = 0.01 cm and r = 2 cm this gives R ≈ 4.46 cm. So in steps of 0.5 cm, 4.5 cm is the first value that is enough.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelter Außenradius bedeutet doppelte Länge.“', zh: '“外半径加倍，长度也加倍。”', en: '"Twice the outer radius means twice the length."' },
      fix: {
        de: 'Die Länge hängt von R² − r² ab. Von 3 cm auf 6 cm wächst dieser Wert von 5 cm² auf 32 cm², also auf das 6,4-Fache. Auch „viermal so lang“ stimmt nicht; das gälte nur ohne Hülse.',
        zh: '长度取决于 R² − r²。从 3 cm 到 6 cm，这个值从 5 cm² 变成 32 cm²，是原来的 6.4 倍。“变为四倍”也不对；只有没有芯筒时才是四倍。',
        en: 'The length depends on R² − r². From 3 cm to 6 cm this value grows from 5 cm² to 32 cm², that is 6.4 times. "Four times as long" is wrong too; that would hold only without a core.'
      }
    },
    {
      claim: { de: '„Die Ringfläche ist π · (R − r)².“', zh: '“圆环面积是 π · (R − r)²。”', en: '"The area of the ring is π · (R − r)²."' },
      fix: {
        de: 'Man zieht die Flächen voneinander ab, nicht die Radien. Für R = 6 cm und r = 2 cm ist π · (36 − 4) = π · 32 richtig. π · 4² = π · 16 wäre nur halb so viel.',
        zh: '要相减的是两个面积，不是两个半径。R = 6 cm、r = 2 cm 时，正确的是 π · (36 − 4) = π · 32。π · 4² = π · 16 只有它的一半。',
        en: 'You subtract the areas, not the radii. For R = 6 cm and r = 2 cm, π · (36 − 4) = π · 32 is correct. π · 4² = π · 16 would be only half as much.'
      }
    },
    {
      claim: { de: '„Ich kann d = 0,1 direkt einsetzen, obwohl R in cm ist.“', zh: '“R 用 cm，d 直接代入 0.1 就行。”', en: '"I can insert d = 0.1 directly although R is in cm."' },
      fix: {
        de: '0,1 ist die Dicke in Millimetern. In Zentimetern sind es 0,01 cm. Mit 0,1 wäre die Länge zehnmal zu klein.',
        zh: '0.1 是以毫米为单位的厚度，换成厘米是 0.01 cm。代入 0.1，算出的长度只有正确值的十分之一。',
        en: '0.1 is the thickness in millimetres. In centimetres it is 0.01 cm. With 0.1 the length would be ten times too small.'
      }
    },
    {
      claim: { de: '„Jeder halbe Zentimeter Radius bringt gleich viele Meter.“', zh: '“半径每增加半厘米，多出的米数都一样。”', en: '"Every half centimetre of radius adds the same number of metres."' },
      fix: {
        de: 'Außen sind die Lagen länger. Bei 0,1 mm Papier bringt der Schritt von 3 cm auf 3,5 cm etwa 10 m, der von 5,5 cm auf 6 cm etwa 18 m.',
        zh: '越靠外，每层越长。纸厚 0.1 mm 时，从 3 cm 到 3.5 cm 多出约 10 m，从 5.5 cm 到 6 cm 多出约 18 m。',
        en: 'The outer layers are longer. With paper 0.1 mm thick, the step from 3 cm to 3.5 cm adds about 10 m, the step from 5.5 cm to 6 cm about 18 m.'
      }
    }
  ],
  life: {
    de: `**Toilettenpapier geht am Ende schnell zur Neige.** Nimm R = 6 cm und r = 2 cm. Ist der Radius auf 4 cm geschrumpft, ist die Papierschicht nur noch halb so dick. Übrig ist aber nicht die Hälfte, sondern nur drei Achtel des Papiers. Echtes Papier ist weich und oft locker gewickelt, deshalb liefert die Rechnung dort nur eine Schätzung.

**Rollen prüfen:** Auch bei Klebeband oder Folie kann man so die restliche Länge abschätzen. Man misst den Außenradius, den Radius der Hülse und die Dicke. Die Dicke bestimmt man am besten an vielen Lagen: Man misst die Höhe von 100 Lagen und teilt durch 100.

Als Nächstes geht es von Flächen zu Körpern: in der Lektion **Pyramide und Kegel: das Drittel**.`,
    zh: `**卫生纸到最后用得特别快。** 取 R = 6 cm、r = 2 cm。当半径缩小到 4 cm 时，纸层厚度只剩一半，但纸并没有剩一半，只剩八分之三。真正的卫生纸很软，常常卷得比较松，所以这样算只是估计。

**估计剩余长度：** 胶带或薄膜卷也可以这样估计还剩多长。量出外半径、芯筒半径和厚度即可。厚度最好用很多层来测：量出 100 层的总厚度，再除以 100。

下一课从面积走向立体：**棱锥和圆锥：三分之一**。`,
    en: `**Toilet paper runs out quickly at the end.** Take R = 6 cm and r = 2 cm. When the radius has shrunk to 4 cm, the layer of paper is only half as thick. But not half of the paper is left, only three eighths. Real paper is soft and often loosely wound, so there the calculation is only an estimate.

**Checking rolls:** with adhesive tape or film you can estimate the remaining length in the same way. You measure the outer radius, the radius of the core and the thickness. The thickness is best found from many layers: measure the height of 100 layers and divide by 100.

Next we go from areas to solids: in the lesson **Pyramid and cone: the one third**.`
  },
  quiz: [
    {
      q: { de: 'Eine dicht gewickelte Rolle hat R = 5 cm, eine Hülse mit r = 3 cm und 0,2 mm dickes Papier. Wie lang ist das Papier ungefähr?', zh: '一个紧密卷绕的纸卷，R = 5 cm，芯筒 r = 3 cm，纸厚 0.2 mm。纸大约多长？', en: 'A tightly wound roll has R = 5 cm, a core with r = 3 cm and paper 0.2 mm thick. About how long is the paper?' },
      options: [
        { de: '25 m', zh: '25 m', en: '25 m' },
        { de: '6 m', zh: '6 m', en: '6 m' },
        { de: '39 m', zh: '39 m', en: '39 m' }
      ],
      answer: 0,
      explain: { de: 'A = π · (25 − 9) cm² ≈ 50,3 cm². Mit d = 0,02 cm folgt L ≈ 2513 cm ≈ 25 m. 6 m entsteht aus π · (5 − 3)², 39 m ohne Abzug der Hülse.', zh: 'A = π · (25 − 9) cm² ≈ 50.3 cm²。d = 0.02 cm，所以 L ≈ 2513 cm ≈ 25 m。6 m 是按 π · (5 − 3)² 算的，39 m 是没有减去芯筒。', en: 'A = π · (25 − 9) cm² ≈ 50.3 cm². With d = 0.02 cm, L ≈ 2513 cm ≈ 25 m. 6 m comes from π · (5 − 3)², 39 m from not subtracting the core.' }
    },
    {
      q: { de: 'Zwei dicht gewickelte Rollen haben gleiche Außenradien und gleiche Hülsen. Das Papier der zweiten ist halb so dick. Wie lang ist dieses Papier?', zh: '两个紧密卷绕的纸卷，外半径相同，芯筒也相同。第二卷的纸只有一半厚。它的纸有多长？', en: 'Two tightly wound rolls have the same outer radius and the same core. The paper of the second is half as thick. How long is this paper?' },
      options: [
        { de: 'doppelt so lang wie das erste', zh: '是第一卷的两倍', en: 'twice as long as the first' },
        { de: 'halb so lang wie das erste', zh: '是第一卷的一半', en: 'half as long as the first' },
        { de: 'viermal so lang wie das erste', zh: '是第一卷的四倍', en: 'four times as long as the first' }
      ],
      answer: 0,
      explain: { de: 'Die Ringfläche A ist gleich, und L = A : d. Halbes d ergibt doppeltes L.', zh: '圆环面积 A 相同，且 L = A ÷ d。d 减半，L 加倍。', en: 'The ring area A is the same, and L = A ÷ d. Half the d gives twice the L.' }
    },
    {
      q: { de: 'Eine dicht gewickelte Rolle hatte R = 6 cm und r = 2 cm. Jetzt ist der Außenradius 4 cm. Welcher Anteil des Papiers ist noch da?', zh: '一个紧密卷绕的纸卷原来 R = 6 cm，r = 2 cm。现在外半径是 4 cm。纸还剩几分之几？', en: 'A tightly wound roll had R = 6 cm and r = 2 cm. Now the outer radius is 4 cm. What fraction of the paper is left?' },
      options: [
        { de: '3/8', zh: '3/8', en: '3/8' },
        { de: '1/2', zh: '1/2', en: '1/2' },
        { de: '4/9', zh: '4/9', en: '4/9' }
      ],
      answer: 0,
      explain: { de: '(4² − 2²) : (6² − 2²) = 12 : 32 = 3/8. 4/9 erhält man, wenn man die Hülse vergisst.', zh: '(4² − 2²) ÷ (6² − 2²) = 12 ÷ 32 = 3/8。忘了芯筒会得到 4/9。', en: '(4² − 2²) ÷ (6² − 2²) = 12 ÷ 32 = 3/8. You get 4/9 if you forget the core.' }
    }
  ],
  ledger: [
    { v: 15.7, calc: () => Math.PI * (9 - 4) / 0.01 / 100, note: 'R = 3, d = 0.1' },
    { v: 100.5, calc: () => Math.PI * (36 - 4) / 0.01 / 100, note: 'R = 6, d = 0.1' },
    { v: 37.7, calc: () => Math.PI * (16 - 4) / 0.01 / 100, note: 'R = 4' },
    { v: 51.1, calc: () => Math.PI * (4.5 ** 2 - 4) / 0.01 / 100, note: 'R = 4.5' },
    { v: 66, calc: () => Math.PI * 21 / 0.01 / 100, note: 'R = 5, d = 0.1' },
    { v: 33, calc: () => Math.PI * 21 / 0.02 / 100, note: 'R = 5, d = 0.2' },
    { v: 13.2, calc: () => Math.PI * 21 / 0.05 / 100, note: 'R = 5, d = 0.5' },
    { v: 250, calc: () => (4.5 - 2) / 0.01, note: 'layers' },
    { v: 3.25, calc: () => (4.5 + 2) / 2, note: 'mean radius' },
    { v: 20.4, calc: () => 2 * Math.PI * 3.25, note: 'mean circumference' },
    { v: 51, calc: () => 2 * Math.PI * 3.25 * 250 / 100, note: 'length by layers' },
    { v: 65.97, calc: () => Math.PI * 21, note: 'ring area R = 5' },
    { v: 6597, calc: () => Math.PI * 21 / 0.01, note: 'length in cm' },
    { v: 4.46, calc: () => Math.sqrt(5000 * 0.01 / Math.PI + 4), note: 'R for 50 m' },
    { v: 6.4, calc: () => 32 / 5, note: 'factor 3 to 6 cm' },
    { v: 21, calc: () => 25 - 4, note: 'R² − r², R = 5' },
    { v: 32, calc: () => 36 - 4, note: 'R² − r², R = 6' },
    { v: 36, calc: () => 6 ** 2, note: 'R²' },
    { v: 16, calc: () => 4 ** 2, note: '(6 − 2)²' },
    { v: 2.5, calc: () => 4.5 - 2, note: 'ring width' },
    { v: 10, calc: () => Math.PI * (3.5 ** 2 - 9) / 0.01 / 100, note: 'step 3 to 3.5 cm' },
    { v: 18, calc: () => Math.PI * (36 - 5.5 ** 2) / 0.01 / 100, note: 'step 5.5 to 6 cm' },
    { v: 50.3, calc: () => Math.PI * 16, note: 'quiz 1 area' },
    { v: 2513, calc: () => Math.PI * 16 / 0.02, note: 'quiz 1 length cm' },
    { v: 25, calc: () => Math.PI * 16 / 0.02 / 100, note: 'quiz 1' },
    { v: 6, calc: () => Math.PI * 4 / 0.02 / 100, note: 'quiz 1 wrong' },
    { v: 39, calc: () => Math.PI * 25 / 0.02 / 100, note: 'quiz 1 wrong' }
  ]
});
