/* T-C01 · Chromatographie / 色谱法 / Chromatography */
Lab.lesson({
  id: 'T-C01',
  requires: [{ src: 'sims/chrom3d.js', module: true }],
  sim: () => Sims.chrom3d({ sample: 'black', solv: 'water', t: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { sample: 'black', solv: 'water', t: 0, locked: ['sample', 'solv', 't'] },
      text: {
        de: 'Ist schwarze Tinte ein Reinstoff oder ein Gemisch? Das klärt die [[chromatographie]].\n\nAuf eine beschichtete Platte setzt man an der Startlinie kleine Flecken: links die Tinte, daneben drei bekannte Farbstoffe als Vergleich: Y (gelb), R (rot), B (blau). Die Platte steht in einem Glasgefäß mit wenig [[laufmittel]], hier Wasser. Das Laufmittel steigt in der Schicht nach oben und nimmt die Farbstoffe mit, aber verschieden schnell.',
        zh: '黑墨水是纯净物还是混合物？[[chromatographie]]可以回答这个问题。\n\n在一块有涂层的板的起点线上点几个小斑点：左边是墨水，旁边是三种已知染料作为对照：Y（黄）、R（红）、B（蓝）。板立在装有少量[[laufmittel]]（这里是水）的玻璃缸中。展开剂沿涂层向上爬，并带着染料一起移动，但速度各不相同。',
        en: 'Is black ink a pure substance or a mixture? [[chromatographie]] answers this.\n\nSmall spots are placed on the start line of a coated plate: on the left the ink, next to it three known dyes for comparison: Y (yellow), R (red), B (blue). The plate stands in a glass tank with a little [[laufmittel]], here water. The solvent creeps up the layer and carries the dyes along, but at different speeds.'
      }
    },
    {
      type: 'task',
      sim: { sample: 'black', solv: 'water', t: 0, reset: true, locked: ['sample', 'solv'] },
      text: {
        de: 'Lass das Chromatogramm laufen, bis die Laufmittelfront oben an der Markierung ist (100 %).',
        zh: '让色谱展开，直到溶剂前沿到达上方的标记（100 %）。',
        en: 'Run the chromatogram until the solvent front reaches the mark at the top (100 %).'
      },
      goal: s => s.seen.includes('run:black:water'),
      done: {
        de: 'Aus dem einen schwarzen Fleck sind drei Flecken geworden: gelb, rot und blau. Schwarze Tinte ist ein **Gemisch** aus drei Farbstoffen. Jeder liegt auf derselben Höhe wie einer der Vergleichsfarbstoffe.',
        zh: '一个黑色斑点变成了三个斑点：黄、红、蓝。黑墨水是由三种染料组成的**混合物**。每个斑点都和其中一种对照染料处在同一高度。',
        en: 'The one black spot has become three spots: yellow, red and blue. Black ink is a **mixture** of three dyes. Each lies at the same height as one of the reference dyes.'
      }
    },
    {
      type: 'explain',
      sim: { sample: 'black', solv: 'water', t: 1, locked: ['sample', 'solv', 't'] },
      text: {
        de: 'Warum wandern die Farbstoffe verschieden weit? Jedes Farbstoffteilchen wechselt ständig zwischen zwei Möglichkeiten: Es haftet an der Schicht (stationäre Phase) oder es ist im Laufmittel gelöst und wird mitgenommen (mobile Phase). Ein Farbstoff, der sich gut im Laufmittel löst und wenig haftet, wandert weit.\n\nDie Laufstrecke hängt von der Laufzeit ab, das Verhältnis aber nicht. Darum vergleicht man den [[rf_wert]]:\n\n<span class="formula">Rf = Laufstrecke des Flecks / Laufstrecke der Front</span>\n\nHier: Y 6,4 cm / 8,0 cm = 0,80; R 0,50; B 0,20.',
        zh: '为什么各染料移动的距离不同？每个染料粒子不断地在两种状态之间切换：附着在涂层上（固定相），或溶解在展开剂中被带走（流动相）。易溶于展开剂、附着较弱的染料就走得远。\n\n移动距离取决于展开时间，但比值与时间无关。所以要比较[[rf_wert]]：\n\n<span class="formula">Rf = 斑点移动距离 / 溶剂前沿移动距离</span>\n\n这里：Y 6.4 cm / 8.0 cm = 0.80；R 0.50；B 0.20。',
        en: 'Why do the dyes travel different distances? Each dye particle keeps switching between two states: it sticks to the layer (stationary phase) or it is dissolved in the solvent and carried along (mobile phase). A dye that dissolves well in the solvent and sticks little travels far.\n\nThe distance depends on the running time, but the ratio does not. That is why one compares the [[rf_wert]]:\n\n<span class="formula">Rf = distance of the spot / distance of the front</span>\n\nHere: Y 6.4 cm / 8.0 cm = 0.80; R 0.50; B 0.20.'
      }
    },
    {
      type: 'predict',
      sim: { sample: 'black', solv: 'water', t: 1, hide: true, locked: ['sample', 'solv', 't'] },
      text: {
        de: 'Grüne Tinte entsteht hier durch Mischen von zwei der drei Vergleichsfarbstoffe. Welche Flecken erwartest du nach dem Lauf?',
        zh: '这里的绿墨水是由三种对照染料中的两种混合而成的。展开后你预计会看到哪些斑点？',
        en: 'Here green ink is made by mixing two of the three reference dyes. Which spots do you expect after the run?'
      },
      options: [
        { de: 'Einen gelben (Rf 0,80) und einen blauen (Rf 0,20)', zh: '一个黄色（Rf 0.80）和一个蓝色（Rf 0.20）', en: 'A yellow one (Rf 0.80) and a blue one (Rf 0.20)' },
        { de: 'Einen einzigen grünen Fleck', zh: '只有一个绿色斑点', en: 'A single green spot' },
        { de: 'Einen roten und einen blauen', zh: '一个红色和一个蓝色', en: 'A red one and a blue one' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { sample: 'black', solv: 'water', t: 0, reset: true, locked: ['solv'] },
      text: {
        de: 'Überprüfe: Wähle die grüne Tinte und lass das Chromatogramm vollständig laufen.',
        zh: '检验一下：选择绿墨水，让色谱完全展开。',
        en: 'Check: choose the green ink and run the chromatogram completely.'
      },
      goal: s => s.seen.includes('run:green:water'),
      done: {
        de: 'Gelb und Blau trennen sich: Grün ist ein Gemisch aus Y und B. Ein Reinstoff ergäbe genau einen Fleck.',
        zh: '黄和蓝分开了：绿色是 Y 和 B 的混合物。纯净物只会得到一个斑点。',
        en: 'Yellow and blue separate: green is a mixture of Y and B. A pure substance would give exactly one spot.'
      }
    },
    {
      type: 'task',
      sim: { sample: 'green', solv: 'water', t: 0, reset: true, locked: ['solv'] },
      text: {
        de: 'Untersuche die unbekannte Probe X. Welche Farbstoffe enthält sie?',
        zh: '分析未知样品 X。它含有哪些染料？',
        en: 'Analyse the unknown sample X. Which dyes does it contain?'
      },
      goal: s => s.seen.includes('run:X:water'),
      done: {
        de: 'Zwei Flecken mit Rf 0,50 und 0,20, genau wie R und B: X ist ein Gemisch aus dem roten und dem blauen Farbstoff (violett). So identifiziert man Stoffe: gleiche Rf-Werte wie eine Vergleichssubstanz unter gleichen Bedingungen.',
        zh: '两个斑点，Rf 分别为 0.50 和 0.20，与 R 和 B 完全一致：X 是红色和蓝色染料的混合物（紫色）。这就是鉴定物质的方法：在相同条件下，与对照物质的 Rf 值相同。',
        en: 'Two spots with Rf 0.50 and 0.20, exactly like R and B: X is a mixture of the red and the blue dye (violet). This is how substances are identified: same Rf values as a reference substance under the same conditions.'
      }
    },
    {
      type: 'predict',
      sim: { sample: 'black', solv: 'water', t: 1, hide: true, locked: ['sample', 'solv', 't'] },
      text: {
        de: 'Nun wird Ethanol statt Wasser als Laufmittel verwendet. Der gelbe Farbstoff löst sich gut in Wasser, aber schlecht in Ethanol; beim blauen ist es umgekehrt; der rote löst sich in beiden mittelmäßig. Wie sieht das Chromatogramm der schwarzen Tinte aus?',
        zh: '现在改用乙醇代替水作展开剂。黄色染料易溶于水，难溶于乙醇；蓝色染料正好相反；红色染料在两者中的溶解性都中等。黑墨水的色谱会是什么样？',
        en: 'Now ethanol is used as the solvent instead of water. The yellow dye dissolves well in water but poorly in ethanol; for the blue one it is the other way round; the red one dissolves moderately in both. What does the chromatogram of black ink look like?'
      },
      options: [
        { de: 'Die Reihenfolge kehrt sich um: Blau oben, Gelb unten.', zh: '顺序反过来：蓝在上，黄在下。', en: 'The order reverses: blue at the top, yellow at the bottom.' },
        { de: 'Gleiche Reihenfolge wie mit Wasser.', zh: '与用水时顺序相同。', en: 'The same order as with water.' },
        { de: 'Alle Farbstoffe bleiben am Start.', zh: '所有染料都留在起点。', en: 'All dyes stay at the start.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { sample: 'black', solv: 'water', t: 0, reset: true, locked: ['sample'] },
      text: {
        de: 'Überprüfe: Wechsle zu Ethanol und lass die schwarze Tinte vollständig laufen.',
        zh: '检验一下：换成乙醇，让黑墨水完全展开。',
        en: 'Check: switch to ethanol and run the black ink completely.'
      },
      goal: s => s.seen.includes('run:black:ethanol'),
      done: {
        de: 'Blau Rf 0,85, Rot 0,55, Gelb 0,20. Rf-Werte gelten also nur für ein bestimmtes Laufmittel (und eine bestimmte Schicht). Wer Rf-Werte vergleicht, muss die Bedingungen angeben.',
        zh: '蓝 Rf 0.85，红 0.55，黄 0.20。可见 Rf 值只对特定的展开剂（和特定的涂层）有效。比较 Rf 值时必须注明条件。',
        en: 'Blue Rf 0.85, red 0.55, yellow 0.20. So Rf values hold only for a particular solvent (and a particular layer). Anyone comparing Rf values has to state the conditions.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Fleck ist 3,0 cm gewandert, die Front 7,5 cm. Wie groß ist der Rf-Wert?', zh: '某斑点移动了 3.0 cm，前沿移动了 7.5 cm。Rf 值是多少？', en: 'A spot has moved 3.0 cm, the front 7.5 cm. What is the Rf value?' },
          options: [{ de: '0,40', zh: '0.40', en: '0.40' }, { de: '2,5', zh: '2.5', en: '2.5' }, { de: '0,30', zh: '0.30', en: '0.30' }],
          answer: 0,
          explain: { de: '3,0 / 7,5 = 0,40. Rf liegt immer zwischen 0 und 1.', zh: '3.0 / 7.5 = 0.40。Rf 总是在 0 和 1 之间。', en: '3.0 / 7.5 = 0.40. Rf always lies between 0 and 1.' }
        },
        {
          q: { de: 'Eine Probe ergibt im Chromatogramm genau einen Fleck. Was kann man sicher sagen?', zh: '某样品在色谱中只出现一个斑点。可以确定什么？', en: 'A sample gives exactly one spot in the chromatogram. What can one say for sure?' },
          options: [{ de: 'Mit diesem Laufmittel ließ sich nichts trennen; es kann trotzdem ein Gemisch sein.', zh: '用这种展开剂没有分离出任何东西；它仍可能是混合物。', en: 'Nothing separated with this solvent; it may still be a mixture.' }, { de: 'Es ist sicher ein Reinstoff.', zh: '它一定是纯净物。', en: 'It is certainly a pure substance.' }, { de: 'Es ist sicher ein Gemisch.', zh: '它一定是混合物。', en: 'It is certainly a mixture.' }],
          answer: 0,
          explain: { de: 'Zwei Stoffe können zufällig denselben Rf-Wert haben. Ein anderes Laufmittel kann sie dann trennen.', zh: '两种物质可能碰巧具有相同的 Rf 值。换一种展开剂就可能把它们分开。', en: 'Two substances may happen to have the same Rf value. A different solvent may then separate them.' }
        },
        {
          q: { de: 'Warum wird die Startlinie mit Bleistift und nicht mit Kugelschreiber gezogen?', zh: '为什么起点线要用铅笔而不是圆珠笔画？', en: 'Why is the start line drawn in pencil and not in ballpoint pen?' },
          options: [{ de: 'Die Farbstoffe der Kugelschreibertinte würden selbst mitwandern.', zh: '圆珠笔油墨中的染料自己也会随之移动。', en: 'The dyes of the ballpoint ink would travel themselves.' }, { de: 'Bleistift wandert schneller.', zh: '铅笔痕迹走得更快。', en: 'Pencil travels faster.' }, { de: 'Kugelschreiber ist zu dünn.', zh: '圆珠笔线太细。', en: 'Ballpoint is too thin.' }],
          answer: 0,
          explain: { de: 'Graphit löst sich in keinem Laufmittel und bleibt liegen.', zh: '石墨不溶于任何展开剂，会留在原处。', en: 'Graphite dissolves in no solvent and stays put.' }
        },
        {
          q: { de: 'Was ist bei der Dünnschichtchromatographie die mobile Phase?', zh: '在薄层色谱中，流动相是什么？', en: 'In thin-layer chromatography, what is the mobile phase?' },
          options: [{ de: 'Das Laufmittel', zh: '展开剂', en: 'The solvent' }, { de: 'Die Schicht auf der Platte', zh: '板上的涂层', en: 'The layer on the plate' }, { de: 'Der Farbstoff', zh: '染料', en: 'The dye' }],
          answer: 0,
          explain: { de: 'Das Laufmittel bewegt sich; die Schicht ist die stationäre Phase.', zh: '展开剂在移动；涂层是固定相。', en: 'The solvent moves; the layer is the stationary phase.' }
        }
      ]
    }
  ]
});
