/* L-D08 · Gene an- und abschalten / 基因的开与关 / Switching genes on and off */
Lab.lesson({
  id: 'L-D08',
  requires: [{ src: 'sims/lac3d.js', module: true }],
  sim: () => Sims.lac3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { lak: false, glu: true, m: 'ok', kop: false, hide: true, locked: ['lak', 'glu', 'm', 'kop'] },
      text: {
        de: 'Ein Darmbakterium hat über 4000 Gene, aber es braucht nie alle zugleich. Um **Milchzucker** zu nutzen, benötigt es besondere [[enzym|Enzyme]]. Sie immer herzustellen, wäre Verschwendung.\n\nHier siehst du das Stück DNA mit ihren Genen (blau). Davor liegen zwei Schaltstellen. An der grünen **Startstelle** setzt die Polymerase an und liest nach rechts. Am roten **Operator** kann ein Protein haften, der **Repressor** (violett).',
        zh: '一个肠道细菌有 4000 多个基因，但从不会同时全用。要利用**乳糖**，它需要专门的[[enzym|酶]]。一直生产这些酶是浪费。\n\n这里是带有这些基因（蓝色）的一段 DNA。前面有两个开关位点。聚合酶落在绿色的**启动子**上，向右读取。红色的**操纵序列**上可以结合一种蛋白质：**阻遏蛋白**（紫色）。',
        en: 'A gut bacterium has more than 4000 genes, but it never needs all of them at once. To use **milk sugar** it needs special [[enzym|enzymes]]. Making them all the time would be a waste.\n\nHere you see the piece of DNA with their genes (blue). In front of them are two switching sites. At the green **promoter** the polymerase sits down and reads to the right. A protein, the **repressor** (violet), can stick to the red **operator**.'
      }
    },
    {
      type: 'task',
      sim: { lak: false, glu: true, m: 'ok', kop: false, reset: true, locked: ['glu', 'm', 'kop'] },
      text: { de: 'Gib dem Bakterium Milchzucker und beobachte den Repressor.', zh: '给细菌加入乳糖，观察阻遏蛋白。', en: 'Give the bacterium milk sugar and watch the repressor.' },
      goal: s => s.seen.includes('ok0:01') && s.seen.includes('ok0:11'),
      done: {
        de: 'Ohne Milchzucker versperrt der Repressor den Weg. Kommt der Zucker, setzt er sich an den Repressor. Dieser ändert seine Form und lässt die DNA los. Der Zucker schaltet also selbst die Enzyme ein, die ihn abbauen.',
        zh: '没有乳糖时，阻遏蛋白挡住去路。糖来了，就结合到阻遏蛋白上，使它改变形状、松开 DNA。也就是说，乳糖自己打开了分解它的酶。',
        en: 'Without milk sugar the repressor blocks the way. When the sugar comes, it binds to the repressor. This changes its shape and lets go of the DNA. So the sugar itself switches on the enzymes that break it down.'
      }
    },
    {
      type: 'predict',
      sim: { lak: true, glu: true, m: 'ok', kop: false, hide: true, reset: true, locked: ['lak', 'glu', 'm', 'kop'] },
      text: {
        de: 'Der Weg ist frei, und trotzdem entstand nur **wenig** Enzym. Neben dem Milchzucker gibt es noch Traubenzucker, den das Bakterium viel lieber nimmt. Was geschieht, wenn der Traubenzucker aufgebraucht ist?',
        zh: '道路已经畅通，酶却只有**一点点**。除了乳糖，还有细菌更爱用的葡萄糖。葡萄糖用完后会怎样？',
        en: 'The way is clear, and yet only **little** enzyme was made. Besides the milk sugar there is also glucose, which the bacterium much prefers. What happens when the glucose has been used up?'
      },
      options: [
        { de: 'Es entsteht gar kein Enzym mehr.', zh: '不再产生酶。', en: 'No enzyme is made any more.' },
        { de: 'Es bleibt bei wenig Enzym.', zh: '酶仍然很少。', en: 'It stays at little enzyme.' },
        { de: 'Es entsteht viel mehr Enzym.', zh: '产生多得多的酶。', en: 'Much more enzyme is made.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { lak: true, glu: true, m: 'ok', kop: false, reset: true, locked: ['m', 'kop'] },
      text: {
        de: 'Fülle die Tabelle: Probiere alle vier Kombinationen der beiden Zucker.',
        zh: '把表填满：试遍两种糖的四种组合。',
        en: 'Fill in the table: try all four combinations of the two sugars.'
      },
      goal: s => ['00', '01', '10', '11'].every(x => s.seen.includes('ok0:' + x)),
      done: {
        de: 'Volle Leistung (100) gibt es nur mit Milchzucker **und** ohne Traubenzucker. Fehlt Traubenzucker, hilft ein zweites Protein, **CAP**, der Polymerase beim Start. Die Zelle hat also eine Bremse und ein Gaspedal. Zusammen rechnen sie: Milchzucker UND NICHT Traubenzucker.',
        zh: '只有有乳糖**而且**没有葡萄糖时才满负荷（100）。缺少葡萄糖时，另一种蛋白质 **CAP** 帮聚合酶启动。细胞既有刹车又有油门，合起来在做运算：乳糖“与”“非”葡萄糖。',
        en: 'Full power (100) comes only with milk sugar **and** without glucose. When glucose is missing, a second protein, **CAP**, helps the polymerase to start. So the cell has a brake and an accelerator. Together they compute: milk sugar AND NOT glucose.'
      }
    },
    {
      type: 'explain',
      sim: { lak: false, glu: false, m: 'r', kop: false, locked: ['lak', 'glu', 'm', 'kop'] },
      text: {
        de: 'François Jacob und Jacques Monod fanden um 1960 Bakterien, die das Enzym **ständig** herstellten, auch ohne Milchzucker. Dafür gibt es zwei mögliche Defekte:\n\n**Repressor-Gen kaputt**: Es entsteht kein brauchbarer Repressor.\n**Operator kaputt**: Der Repressor ist gesund, findet auf dieser DNA aber keinen Halt.\n\nVon außen sehen beide gleich aus. Wie unterscheidet man sie?',
        zh: '1960 年前后，弗朗索瓦·雅各布和雅克·莫诺发现了**一直**生产这种酶的细菌，没有乳糖也不停。可能的缺陷有两种：\n\n**阻遏蛋白基因损坏**：产生不出可用的阻遏蛋白。\n**操纵序列损坏**：阻遏蛋白是好的，但在这条 DNA 上没有落脚点。\n\n从外面看两者一模一样。怎样区分？',
        en: 'Around 1960 François Jacob and Jacques Monod found bacteria that made the enzyme **all the time**, even without milk sugar. There are two possible defects:\n\n**Repressor gene broken**: no usable repressor is made.\n**Operator broken**: the repressor is healthy but finds no hold on this DNA.\n\nFrom outside both look the same. How can they be told apart?'
      }
    },
    {
      type: 'predict',
      sim: { lak: false, glu: false, m: 'r', kop: false, hide: true, reset: true, locked: ['lak', 'glu', 'm', 'kop'] },
      text: {
        de: 'Man schleust in beide Bakterien zusätzliche DNA mit einem **gesunden Repressor-Gen** ein. Der neue Repressor schwimmt frei in der Zelle umher. Milchzucker gibt es nicht. Bei welchem Bakterium hört die dauernde Herstellung auf?',
        zh: '给两种细菌都导入带有**正常阻遏蛋白基因**的额外 DNA。新的阻遏蛋白在细胞里自由游动。没有乳糖。哪种细菌会停止不断的生产？',
        en: 'Extra DNA with a **healthy repressor gene** is put into both bacteria. The new repressor swims freely around the cell. There is no milk sugar. In which bacterium does the constant production stop?'
      },
      options: [
        { de: 'nur beim Defekt am Repressor-Gen', zh: '只有阻遏蛋白基因损坏的那种', en: 'only with the defect in the repressor gene' },
        { de: 'nur beim Defekt am Operator', zh: '只有操纵序列损坏的那种', en: 'only with the defect in the operator' },
        { de: 'bei beiden', zh: '两种都会', en: 'in both' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { lak: false, glu: false, m: 'r', kop: false, reset: true, locked: ['lak', 'glu'] },
      text: {
        de: 'Prüfe es: Gib erst dem einen, dann dem anderen Bakterium die gesunde Kopie.',
        zh: '验证一下：先给一种细菌加入正常拷贝，再给另一种。',
        en: 'Check it: give the healthy copy first to one bacterium, then to the other.'
      },
      goal: s => s.seen.includes('r1:00') && s.seen.includes('o1:00'),
      done: {
        de: 'Der neue Repressor heilt den ersten Defekt, denn ein Protein wandert überallhin. Den kaputten Operator heilt er nicht: Das ist eine **Stelle auf der DNA** und wirkt nur auf die Gene direkt daneben. So bewiesen Jacob und Monod, dass es Schalter gibt. 1965 bekamen sie den Nobelpreis.',
        zh: '新的阻遏蛋白治好了第一种缺陷，因为蛋白质可以到处游动。损坏的操纵序列治不好：它是 **DNA 上的一个位置**，只影响紧挨着的基因。雅各布和莫诺就这样证明了开关的存在，1965 年获得诺贝尔奖。',
        en: 'The new repressor cures the first defect, because a protein can travel everywhere. It does not cure the broken operator: that is a **site on the DNA** and acts only on the genes right next to it. In this way Jacob and Monod proved that there are switches. In 1965 they received the Nobel Prize.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Was tut der Repressor bei einem gesunden Bakterium ohne Milchzucker?',
            zh: '在没有乳糖的正常细菌中，阻遏蛋白做什么？',
            en: 'What does the repressor do in a healthy bacterium without milk sugar?'
          },
          options: [
            { de: 'Er spaltet den Milchzucker.', zh: '分解乳糖。', en: 'It splits the milk sugar.' },
            { de: 'Er sitzt auf dem Operator und verhindert das Ablesen.', zh: '坐在操纵序列上，阻止读取。', en: 'It sits on the operator and prevents reading.' },
            { de: 'Er zerstört die Gene.', zh: '破坏基因。', en: 'It destroys the genes.' }
          ],
          answer: 1,
          explain: { de: 'Die Gene bleiben unversehrt, sie werden nur nicht abgelesen.', zh: '基因完好无损，只是不被读取。', en: 'The genes stay intact, they are just not read.' }
        },
        {
          q: {
            de: 'Warum ist es sinnvoll, dass Traubenzucker die Herstellung drosselt?',
            zh: '葡萄糖会抑制酶的生产，这有什么意义？',
            en: 'Why does it make sense that glucose throttles production?'
          },
          options: [
            { de: 'Traubenzucker ist giftig.', zh: '葡萄糖有毒。', en: 'Glucose is poisonous.' },
            { de: 'Milchzucker und Traubenzucker sind derselbe Stoff.', zh: '乳糖和葡萄糖是同一种物质。', en: 'Milk sugar and glucose are the same substance.' },
            {
              de: 'Traubenzucker ist sofort nutzbar, die Enzyme wären überflüssiger Aufwand.',
              zh: '葡萄糖可以直接利用，再生产那些酶是多余的开销。',
              en: 'Glucose can be used at once, the enzymes would be a needless effort.'
            }
          ],
          answer: 2,
          explain: { de: 'Wer sparsam arbeitet, wächst schneller als die Konkurrenz.', zh: '节省的细菌比竞争者长得更快。', en: 'Whoever works economically grows faster than the competition.' }
        },
        {
          q: {
            de: 'Haut- und Nervenzellen eines Menschen haben fast genau dieselbe DNA. Warum sind sie so verschieden?',
            zh: '同一个人的皮肤细胞和神经细胞 DNA 几乎完全相同，为什么差别这么大？',
            en: 'Skin and nerve cells of a person have almost exactly the same DNA. Why are they so different?'
          },
          options: [
            { de: 'In ihnen sind verschiedene Gene angeschaltet.', zh: '它们打开的基因不同。', en: 'Different genes are switched on in them.' },
            { de: 'Nervenzellen haben mehr Gene.', zh: '神经细胞的基因更多。', en: 'Nerve cells have more genes.' },
            { de: 'Hautzellen haben die übrigen Gene weggeworfen.', zh: '皮肤细胞把其余的基因扔掉了。', en: 'Skin cells have thrown the other genes away.' }
          ],
          answer: 0,
          explain: {
            de: 'Auch bei uns binden Proteine an Schaltstellen der DNA, nur sind es viel mehr als beim Bakterium.',
            zh: '我们体内也有蛋白质结合在 DNA 的开关位点上，只是比细菌多得多。',
            en: 'In us too proteins bind to switching sites on the DNA, only there are many more than in a bacterium.'
          }
        }
      ]
    }
  ]
});
