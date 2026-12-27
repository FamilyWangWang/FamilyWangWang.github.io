/* M-B09 · Druck / 压强 / Pressure */
Lab.lesson({
  id: 'M-B09',
  requires: ['sims/pressure.js', { src: 'sims/pressure3d.js', module: true }],
  sim: () => Sims.pressure3d({ face: 'large', n: 1 }),
  steps: [
    {
      type: 'explain',
      sim: { face: 'large', n: 1, seen: [], records: [], locked: ['face', 'n', 'record'] },
      text: {
        de: 'Im tiefen Schnee sinkt man mit Stiefeln ein, mit Schneeschuhen kaum. Ein scharfes Messer schneidet besser als ein stumpfes, obwohl man gleich stark drückt. Es kommt also nicht nur auf die Kraft an.\n\nIm Versuch stehen Eisenquader auf weichem Schaumstoff. Jeder Quader hat die Masse 1 kg, also die Gewichtskraft **9,81 N**, und ist 10 cm × 5 cm × 2,5 cm groß. Er kann auf drei verschiedenen Flächen stehen. Wie tief der Schaumstoff eingedrückt wird (die Eindrucktiefe **d**), zeigt, wie stark er gedrückt wird.',
        zh: '在厚厚的雪地里，穿靴子会陷下去，穿雪鞋就几乎不会。锋利的刀比钝刀好切，尽管用的力一样大。可见，起作用的不只是力的大小。\n\n实验中，铁块放在柔软的海绵上。每个铁块的质量是 1 kg，所以重力是 **9.81 N**，大小为 10 cm × 5 cm × 2.5 cm。它可以用三个不同的面着地。海绵被压下去的深度（凹陷深度 **d**）表示海绵受到的压力作用有多强。',
        en: 'In deep snow you sink in with boots, but hardly with snowshoes. A sharp knife cuts better than a blunt one, although you press just as hard. So it is not only the force that matters.\n\nIn the experiment iron blocks stand on soft foam. Each block has a mass of 1 kg, so its weight is **9.81 N**, and it measures 10 cm × 5 cm × 2.5 cm. It can stand on three different faces. How deep the foam is pressed in (the depth of the dent **d**) shows how strongly it is pressed.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['face', 'n', 'record'] },
      text: {
        de: 'Ein einzelner Quader drückt immer mit 9,81 N. Auf welcher Fläche drückt er den Schaumstoff am tiefsten ein?',
        zh: '一个铁块对海绵的压力总是 9.81 N。用哪个面着地时，海绵被压得最深？',
        en: 'A single block always presses with 9.81 N. On which face does it press the foam in deepest?'
      },
      options: [
        { de: 'Auf der kleinsten Fläche', zh: '用最小的面着地时', en: 'On the smallest face' },
        { de: 'Auf der größten Fläche', zh: '用最大的面着地时', en: 'On the largest face' },
        { de: 'Überall gleich tief – die Kraft ist ja gleich', zh: '都一样深——因为压力一样大', en: 'Equally deep everywhere – the force is the same' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['n', 'record'] },
      text: {
        de: 'Stelle den Quader nacheinander auf **alle drei Flächen** (Klick auf den Quader im 3D-Bild oder Schalter „Quader steht auf“). Achte auf die Eindrucktiefe d.',
        zh: '把铁块依次用**三个面**着地（在 3D 画面里点击铁块，或者用“铁块放置方式”按钮）。注意凹陷深度 d。',
        en: 'Stand the block on **all three faces** in turn (click the block in the 3D view or use "Block stands on"). Watch the depth d.'
      },
      goal: s => ['large', 'medium', 'small'].every(k => s.seen.includes(k)),
      done: {
        de: 'Große Fläche (50 cm²): 2,0 mm, mittlere (25 cm²): 3,9 mm, kleine (12,5 cm²): 7,8 mm. Bei **halber** [[auflageflaeche]] ist die Eindrucktiefe **doppelt** so groß. Die gleiche Kraft verteilt sich auf weniger Quadratzentimeter, und jeder Quadratzentimeter wird stärker gedrückt.',
        zh: '大面（50 cm²）：2.0 mm，中面（25 cm²）：3.9 mm，小面（12.5 cm²）：7.8 mm。[[auflageflaeche]]**减半**，凹陷深度就**加倍**。同样大的力分配到更少的平方厘米上，每一平方厘米受到的压力作用就更强。',
        en: 'Large face (50 cm²): 2.0 mm, medium (25 cm²): 3.9 mm, small (12.5 cm²): 7.8 mm. With **half** the [[auflageflaeche]] the dent is **twice** as deep. The same force is spread over fewer square centimetres, and each square centimetre is pressed harder.'
      }
    },
    {
      type: 'predict',
      sim: { face: 'large', n: 1, locked: ['face', 'n', 'record'] },
      text: {
        de: 'Gleich stehen **zwei** Quader übereinander auf der großen Fläche. Wie tief wird der Schaumstoff eingedrückt? (Ein Quader: 2,0 mm)',
        zh: '接下来把**两个**铁块叠在一起，用大面着地。海绵会被压下去多深？（一个铁块时是 2.0 mm）',
        en: 'Next, **two** blocks will stand on top of each other on the large face. How deep is the foam pressed in? (One block: 2.0 mm)'
      },
      options: [
        { de: 'etwa 3,9 mm – doppelt so tief', zh: '约 3.9 mm——深一倍', en: 'about 3.9 mm – twice as deep' },
        { de: '2,0 mm – gleich tief', zh: '2.0 mm——一样深', en: '2.0 mm – just as deep' },
        { de: 'etwa 1,0 mm – halb so tief', zh: '约 1.0 mm——浅一半', en: 'about 1.0 mm – half as deep' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { records: [], locked: ['face'] },
      text: {
        de: 'Trage die Messwerte für **einen** und für **zwei** Quader auf der großen Fläche ein.',
        zh: '分别记录**一个**和**两个**铁块用大面着地时的数据。',
        en: 'Record the values for **one** and for **two** blocks on the large face.'
      },
      goal: s => [1, 2].every(n => s.records.some(r => r.face === 'large' && r.n === n)),
      done: {
        de: 'Doppelte Kraft auf die gleiche Fläche – doppelte Eindrucktiefe (3,9 mm).',
        zh: '同样的面积上压力加倍，凹陷深度也加倍（3.9 mm）。',
        en: 'Double the force on the same area – double the depth (3.9 mm).'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['face'] },
      text: {
        de: 'Wie stark eine Kraft auf eine Fläche drückt, beschreibt der [[druck]] p. Er ist die Kraft pro Fläche:\n\n<span class="formula">p = F / A</span>\n\nDie Einheit ist N/cm² oder N/m². 1 N/m² heißt 1 [[pascal]]: 1 Pa = 1 N/m². Weil 1 m² = 10 000 cm² ist, gilt 1 N/cm² = 10 000 Pa.\n\nBeispiel: Ein Quader auf der großen Fläche: p = 9,81 N / 50 cm² ≈ 0,20 N/cm² ≈ 1962 Pa.',
        zh: '力压在一个面上的作用有多强，用[[druck]] p 来描述。压强等于单位面积上受到的压力：\n\n<span class="formula">p = F / A</span>\n\n单位是 N/cm² 或 N/m²。1 N/m² 叫做 1 [[pascal]]：1 Pa = 1 N/m²。因为 1 m² = 10 000 cm²，所以 1 N/cm² = 10 000 Pa。\n\n例如：一个铁块用大面着地时，p = 9.81 N ÷ 50 cm² ≈ 0.20 N/cm² ≈ 1962 Pa。',
        en: 'How strongly a force presses on an area is described by the [[druck]] p. It is the force per area:\n\n<span class="formula">p = F / A</span>\n\nThe unit is N/cm² or N/m². 1 N/m² is called 1 [[pascal]]: 1 Pa = 1 N/m². Because 1 m² = 10 000 cm², 1 N/cm² = 10 000 Pa.\n\nExample: one block on the large face: p = 9.81 N / 50 cm² ≈ 0.20 N/cm² ≈ 1962 Pa.'
      }
    },
    {
      type: 'predict',
      sim: { face: 'large', n: 2, locked: ['face', 'n', 'record'] },
      text: {
        de: 'Zwei Quader auf der großen Fläche drücken mit p = 19,62 N / 50 cm² = 0,39 N/cm². Welche Anordnung drückt den Schaumstoff **genauso tief** ein?',
        zh: '两个铁块用大面着地时，p = 19.62 N ÷ 50 cm² = 0.39 N/cm²。哪种放法能让海绵被压得**一样深**？',
        en: 'Two blocks on the large face press with p = 19.62 N / 50 cm² = 0.39 N/cm². Which arrangement presses the foam in **just as deep**?'
      },
      options: [
        { de: 'Ein Quader auf der mittleren Fläche (25 cm²)', zh: '一个铁块，用中面（25 cm²）着地', en: 'One block on the medium face (25 cm²)' },
        { de: 'Ein Quader auf der kleinen Fläche (12,5 cm²)', zh: '一个铁块，用小面（12.5 cm²）着地', en: 'One block on the small face (12.5 cm²)' },
        { de: 'Drei Quader auf der großen Fläche', zh: '三个铁块，用大面着地', en: 'Three blocks on the large face' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Probiere es aus und trage **einen Quader auf der mittleren Fläche** ein. Vergleiche in der Tabelle und im Diagramm.',
        zh: '试一试，并记录**一个铁块用中面着地**时的数据。在表格和图像中比较一下。',
        en: 'Try it and record **one block on the medium face**. Compare in the table and in the graph.'
      },
      goal: s => s.records.some(r => r.face === 'medium' && r.n === 1),
      done: {
        de: 'Halbe Kraft auf halber Fläche ergibt den gleichen Druck: 9,81 N / 25 cm² = 0,39 N/cm² – und genau die gleiche Eindrucktiefe 3,9 mm. **Die Eindrucktiefe hängt nur vom Druck ab**, nicht von der Kraft oder der Fläche allein.',
        zh: '一半的力作用在一半的面积上，压强相同：9.81 N ÷ 25 cm² = 0.39 N/cm²，凹陷深度也一样，都是 3.9 mm。**凹陷深度只取决于压强**，而不单单取决于压力或面积。',
        en: 'Half the force on half the area gives the same pressure: 9.81 N / 25 cm² = 0.39 N/cm² – and exactly the same depth of 3.9 mm. **The depth depends only on the pressure**, not on the force or the area alone.'
      }
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Erzeuge den **größten** Druck, der mit drei Quadern möglich ist, und trage ihn ein. Liegen die Punkte im Diagramm auf einer Geraden?',
        zh: '用三个铁块产生**最大**的压强，并记录下来。图像中的点在一条直线上吗？',
        en: 'Produce the **largest** pressure possible with three blocks and record it. Do the points in the graph lie on a straight line?'
      },
      goal: s => s.records.some(r => r.face === 'small' && r.n === 3),
      done: {
        de: 'Drei Quader auf der kleinen Fläche: p = 29,43 N / 12,5 cm² ≈ **2,35 N/cm² ≈ 23 544 Pa**, die Eindrucktiefe ist 23,5 mm. Alle Punkte liegen auf einer Geraden durch den Ursprung: Die Eindrucktiefe ist proportional zum Druck.',
        zh: '三个铁块用小面着地：p = 29.43 N ÷ 12.5 cm² ≈ **2.35 N/cm² ≈ 23 544 Pa**，凹陷深度为 23.5 mm。所有的点都在一条过原点的直线上：凹陷深度与压强成正比。',
        en: 'Three blocks on the small face: p = 29.43 N / 12.5 cm² ≈ **2.35 N/cm² ≈ 23 544 Pa**, and the dent is 23.5 mm deep. All points lie on a straight line through the origin: the depth is proportional to the pressure.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'Im Alltag will man den Druck mal groß, mal klein haben:\n\n<ul><li>**Großer Druck durch kleine Fläche**: Messerschneide, Nadel- und Nagelspitze, Reißzwecke, Spikes an Sportschuhen.</li><li>**Kleiner Druck durch große Fläche**: Schneeschuhe und Skier, Raupenketten an Baggern, breite Reifen an Traktoren, breite Gurte an Schultaschen.</li></ul>',
        zh: '在日常生活中，有时需要增大压强，有时需要减小压强：\n\n<ul><li>**用小面积增大压强**：刀刃、针尖和钉子尖、图钉、跑鞋上的鞋钉。</li><li>**用大面积减小压强**：雪鞋和滑雪板、挖掘机的履带、拖拉机的宽轮胎、书包的宽背带。</li></ul>',
        en: 'In everyday life we sometimes want a large pressure and sometimes a small one:\n\n<ul><li>**Large pressure from a small area**: knife edge, tips of needles and nails, drawing pins, spikes on running shoes.</li><li>**Small pressure from a large area**: snowshoes and skis, caterpillar tracks on diggers, wide tyres on tractors, wide straps on school bags.</li></ul>'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Der [[druck]] ist Kraft pro Fläche: **p = F / A**.</li><li>Doppelte Kraft → doppelter Druck. Halbe [[auflageflaeche]] → doppelter Druck.</li><li>Einheiten: 1 [[pascal]] = 1 N/m², 1 N/cm² = 10 000 Pa.</li><li>Die Wirkung (hier die Eindrucktiefe) hängt vom Druck ab, nicht von der Kraft allein.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[druck]]等于单位面积上受到的压力：**p = F / A**。</li><li>压力加倍 → 压强加倍；[[auflageflaeche]]减半 → 压强加倍。</li><li>单位：1 [[pascal]] = 1 N/m²，1 N/cm² = 10 000 Pa。</li><li>压力的作用效果（这里是凹陷深度）取决于压强，而不单单取决于压力。</li></ul>',
        en: '**Summary**\n\n<ul><li>The [[druck]] is force per area: **p = F / A**.</li><li>Double the force → double the pressure. Half the [[auflageflaeche]] → double the pressure.</li><li>Units: 1 [[pascal]] = 1 N/m², 1 N/cm² = 10 000 Pa.</li><li>The effect (here the depth of the dent) depends on the pressure, not on the force alone.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine Person (600 N) steht auf beiden Füßen. Jede Schuhsohle hat 150 cm². Wie groß ist der Druck auf den Boden?', zh: '一个人（600 N）双脚站立，每只鞋底的面积是 150 cm²。他对地面的压强是多少？', en: 'A person (600 N) stands on both feet. Each shoe sole has 150 cm². What is the pressure on the floor?' },
          options: [{ de: '2 N/cm²', zh: '2 N/cm²', en: '2 N/cm²' }, { de: '4 N/cm²', zh: '4 N/cm²', en: '4 N/cm²' }, { de: '0,5 N/cm²', zh: '0.5 N/cm²', en: '0.5 N/cm²' }],
          answer: 0,
          explain: { de: 'Beide Sohlen zusammen: A = 2 · 150 cm² = 300 cm². p = F / A = 600 N : 300 cm² = 2 N/cm².', zh: '两只鞋底加起来：A = 2 × 150 cm² = 300 cm²。p = F / A = 600 N ÷ 300 cm² = 2 N/cm²。', en: 'Both soles together: A = 2 × 150 cm² = 300 cm². p = F / A = 600 N ÷ 300 cm² = 2 N/cm².' }
        },
        {
          q: { de: 'Warum sinkt man mit Schneeschuhen weniger tief ein?', zh: '为什么穿雪鞋陷得浅一些？', en: 'Why do you sink in less with snowshoes?' },
          options: [{ de: 'Die Gewichtskraft verteilt sich auf eine größere Fläche – der Druck ist kleiner.', zh: '重力分配到更大的面积上——压强变小了。', en: 'The weight is spread over a larger area – the pressure is smaller.' }, { de: 'Mit Schneeschuhen ist man leichter.', zh: '穿上雪鞋人就变轻了。', en: 'With snowshoes you are lighter.' }, { de: 'Der Schnee wird fester.', zh: '雪变硬了。', en: 'The snow gets harder.' }],
          answer: 0,
          explain: { de: 'p = F / A: Die Gewichtskraft bleibt gleich, aber die Fläche wird viel größer – der Druck auf den Schnee wird kleiner.', zh: 'p = F / A：重力不变，但面积变大很多——对雪的压强就变小了。', en: 'p = F / A: the weight stays the same, but the area becomes much larger – the pressure on the snow becomes smaller.' }
        },
        {
          q: { de: 'Warum lässt sich eine Reißzwecke mit dem Daumen in Holz drücken?', zh: '为什么用拇指就能把图钉按进木头里？', en: 'Why can you push a drawing pin into wood with your thumb?' },
          options: [{ de: 'Die Spitze hat eine winzige Fläche, deshalb ist der Druck dort riesig.', zh: '钉尖的面积非常小，所以那里的压强非常大。', en: 'The tip has a tiny area, so the pressure there is huge.' }, { de: 'Der Daumen drückt mit einer riesigen Kraft.', zh: '拇指的力非常大。', en: 'The thumb presses with a huge force.' }, { de: 'Holz ist weich wie Schaumstoff.', zh: '木头和海绵一样软。', en: 'Wood is as soft as foam.' }],
          answer: 0,
          explain: { de: 'Auf Kopf und Spitze wirkt dieselbe Kraft. Die Spitze hat aber eine winzige Fläche, deshalb ist der Druck dort riesig – groß genug, um ins Holz einzudringen. Am breiten Kopf ist er für den Daumen klein.', zh: '图钉帽和图钉尖受到的力相同。但钉尖的面积极小，所以那里的压强非常大——足以扎进木头。宽大的钉帽对拇指的压强很小。', en: 'The same force acts on the head and on the point. But the point has a tiny area, so the pressure there is enormous – large enough to go into the wood. At the wide head it is small for the thumb.' }
        },
        {
          q: { de: 'Wie viel Pascal sind 1 N/cm²?', zh: '1 N/cm² 等于多少帕斯卡？', en: 'How many pascals is 1 N/cm²?' },
          options: [{ de: '10 000 Pa', zh: '10 000 Pa', en: '10 000 Pa' }, { de: '100 Pa', zh: '100 Pa', en: '100 Pa' }, { de: '1 Pa', zh: '1 Pa', en: '1 Pa' }],
          answer: 0,
          explain: { de: '1 Pa = 1 N/m², und 1 m² = 10 000 cm². 1 N auf 1 cm² ist so viel wie 10 000 N auf 1 m², also 10 000 Pa.', zh: '1 Pa = 1 N/m²，而 1 m² = 10 000 cm²。1 N 作用在 1 cm² 上，相当于 10 000 N 作用在 1 m² 上，即 10 000 Pa。', en: '1 Pa = 1 N/m², and 1 m² = 10 000 cm². 1 N on 1 cm² is as much as 10 000 N on 1 m², i.e. 10 000 Pa.' }
        }
      ]
    }
  ]
});
