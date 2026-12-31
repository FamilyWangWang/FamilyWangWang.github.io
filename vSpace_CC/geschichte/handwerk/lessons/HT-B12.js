/* HT-B12 · Papier: aus Lumpen und Wasser / 造纸：破布和水变成纸 / Paper: from rags and water */
Lab.lesson({
  id: 'HT-B12',
  requires: [{ src: 'sims/papier3d.js', module: true }],
  sim: () => Sims.papier3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'wasser', i: 0, locked: ['i'] },
      text: {
        de: 'Worauf schreibt man, wenn es kein Papier gibt? Im alten China auf Streifen aus **Bambus**, die waren schwer, oder auf **Seide**, die war teuer.\n\nIm Jahr **105** legte der Hofbeamte **Cai Lun** dem Kaiser ein Verfahren vor: Baumrinde, Hanf, alte Lumpen und Fischernetze zerstampfen, in Wasser rühren, mit einem Sieb schöpfen. So steht es im Geschichtsbuch der Späteren Han. Du machst jetzt selbst ein Blatt.',
        zh: '没有纸的时候，在什么上面写字？古代中国用**竹简**，很重；或者用**缣帛**，很贵。\n\n公元 **105 年**，宦官**蔡伦**向皇帝呈上一种方法：把树皮、麻头、破布和旧渔网捣烂，搅进水里，再用帘子抄起来。《后汉书》里就是这样记载的。现在你来亲手造一张纸。',
        en: 'What do you write on when there is no paper? In ancient China on strips of **bamboo**, which were heavy, or on **silk**, which was expensive.\n\nIn the year **105** the court official **Cai Lun** presented a process to the emperor: pound tree bark, hemp, old rags and fishing nets, stir them into water, scoop with a sieve. So it says in the history of the Later Han. You will now make a sheet yourself.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'brei', c: 8, hide: true, locked: ['c'] },
      text: {
        de: 'Man taucht das Sieb ein und hebt immer **gleich viel** Brei heraus. Nun sind im Brei **doppelt so viele** Fasern pro Liter. Wie wird das getrocknete Blatt?',
        zh: '每次用帘子抄起**同样多**的纸浆。现在每升纸浆里的纤维**多了一倍**，干燥后的纸会怎样？',
        en: 'The sieve is dipped in and always lifts out the **same amount** of pulp. Now there are **twice as many** fibres per litre in the pulp. What will the dried sheet be like?'
      },
      options: [
        { de: 'doppelt so groß', zh: '面积大一倍', en: 'twice as large' },
        { de: 'genauso schwer wie vorher', zh: '和原来一样重', en: 'just as heavy as before' },
        { de: 'doppelt so schwer', zh: '重一倍', en: 'twice as heavy' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'brei', c: 2, reset: true },
      text: {
        de: 'Schöpfe ein Blatt mit **80 g** pro Quadratmeter, so wie heutiges Druckerpapier.',
        zh: '抄一张每平方米 **80 g** 的纸，和今天的打印纸一样。',
        en: 'Scoop a sheet of **80 g** per square metre, like today’s printer paper.'
      },
      goal: s => s.seen.includes('c:8'),
      done: {
        de: '8 g Fasern auf einen Liter Wasser, das ist nicht einmal ein Hundertstel. Der Brei sieht fast aus wie trübes Wasser. Genau das ist der Trick: Im vielen Wasser verteilen sich die Fasern **gleichmäßig**. Das Wasser läuft durch das Sieb, die Fasern bleiben als dünner Filz liegen.',
        zh: '一升水只放 8 g 纤维，还不到百分之一。纸浆看起来就像浑水。诀窍正在这里：水多，纤维才能**均匀**散开。水从帘子漏下去，纤维留在上面，成为薄薄的一层。',
        en: '8 g of fibres to one litre of water, that is not even one hundredth. The pulp looks almost like cloudy water. That is exactly the trick: in plenty of water the fibres spread **evenly**. The water runs through the sieve, the fibres stay as a thin felt.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ruettel', r: 'gar', hide: true, locked: ['r'] },
      text: {
        de: 'Wenn der Brei über das Sieb strömt, legen sich viele Fasern **in dieselbe Richtung**. In welcher Richtung reißt das fertige Blatt leichter durch, wenn man daran zieht?',
        zh: '纸浆流过帘面时，许多纤维会**顺着同一方向**躺下。纸做好后，朝哪个方向拉更容易断？',
        en: 'When the pulp flows over the sieve, many fibres lie down **in the same direction**. In which direction does the finished sheet break more easily when you pull it?'
      },
      options: [
        { de: 'beim Ziehen quer zu den Fasern', zh: '垂直于纤维方向拉', en: 'when pulled across the fibres' },
        { de: 'beim Ziehen längs der Fasern', zh: '沿着纤维方向拉', en: 'when pulled along the fibres' },
        { de: 'in beiden Richtungen gleich leicht', zh: '两个方向一样', en: 'equally easily in both directions' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'ruettel', r: 'gar', reset: true },
      text: {
        de: 'Bewege das Sieb so, dass das Blatt in **beiden** Richtungen mindestens **5 N** aushält.',
        zh: '找一种晃帘的方法，让纸在**两个**方向都至少承受 **5 N**。',
        en: 'Move the sieve so that the sheet withstands at least **5 N** in **both** directions.'
      },
      goal: s => s.seen.includes('r:kreuz'),
      done: {
        de: 'Durch das Rütteln in zwei Richtungen liegen die Fasern **kreuz und quer**. Dann hält das Blatt überall ungefähr gleich gut. Dieses Schütteln ist das Geheimnis guter Papiermacher, es dauert nur Sekunden. Maschinenpapier hat bis heute eine starke und eine schwache Richtung. Reiße eine Zeitung einmal längs und einmal quer ein, dann merkst du es.',
        zh: '前后左右都晃，纤维就**纵横交错**，纸在各个方向都差不多结实。这几秒钟的晃动，正是好纸匠的绝活。机器造的纸至今仍有一个方向强、一个方向弱。把报纸竖着撕一次、横着撕一次，就能感觉到。',
        en: 'Through shaking in two directions the fibres lie **criss-cross**. Then the sheet holds about equally well everywhere. This shaking is the secret of good papermakers, and it takes only seconds. Machine-made paper still has a strong and a weak direction today. Tear a newspaper once lengthways and once across, and you will notice it.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'wasser', i: 0, reset: true },
      text: {
        de: 'Bring das Blatt durch alle Schritte, bis es **trocken** ist. Achte auf das Wasser.',
        zh: '让纸经过全部工序，直到**干燥**。注意水的多少。',
        en: 'Take the sheet through all steps until it is **dry**. Watch the water.'
      },
      goal: s => [1, 2, 3].every(i => s.seen.includes('i:' + i)),
      done: {
        de: 'Aus fast 10 Litern Wasser pro Quadratmeter werden 5 Gramm. Das Sieb schafft den größten Teil ganz ohne Mühe, die Presse einen weiteren, den Rest holt die Wärme. Beim Trocknen rücken die Fasern ganz dicht aneinander und **haften von selbst**, auch ohne Leim. Macht man das Papier wieder nass, löst sich dieser Halt. Darum lässt sich Altpapier so gut wiederverwerten.',
        zh: '每平方米从将近 10 升水减到 5 克。帘子毫不费力就滤掉了大部分，压榨又去掉一部分，剩下的靠加热。干燥时，纤维紧紧靠在一起，**自己就粘住了**，不用胶水。纸重新弄湿，这种结合又会松开。所以废纸很容易回收再造。',
        en: 'Almost 10 litres of water per square metre become 5 grams. The sieve removes most of it without any effort, the press another part, and heat takes the rest. While drying the fibres move very close together and **stick by themselves**, even without glue. If the paper gets wet again, this hold loosens. That is why waste paper can be recycled so well.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'wasser', i: 3 },
      text: {
        de: 'War Cai Lun der **Erfinder**? Eher der große Verbesserer. Archäologen haben in China Papierreste gefunden, die mehr als 100 Jahre **älter** sind als er. Durch sein Verfahren aus billigen Resten konnte man aber viel Papier herstellen.\n\nVon China kam die Kunst nach Korea, Japan und Zentralasien und weiter in die islamische Welt. Oft liest man, Gefangene der Schlacht am **Talas** (751) hätten sie dorthin gebracht. Das bezweifelt die Forschung heute: In Samarkand kannte man Papier schon Jahrzehnte vorher.\n\nIn Deutschland begann **Ulman Stromer** im Jahr **1390** in Nürnberg mit einer Papiermühle. Ohne billiges Papier hätte sich der Buchdruck 60 Jahre später kaum so schnell verbreitet.',
        zh: '蔡伦是纸的**发明者**吗？更准确地说，他是伟大的改进者。考古学家在中国发现的古纸残片，比他**早**了一百多年。不过，他的方法用廉价的废料，使纸能大量生产。\n\n造纸术从中国传到朝鲜、日本和中亚，再传入伊斯兰世界。常听说是**怛罗斯**之战（751 年）的俘虏带去的，今天的研究者对此表示怀疑：撒马尔罕在那之前几十年就已经有纸了。\n\n在德国，**乌尔曼·施特罗默**于 **1390 年**在纽伦堡办起了造纸作坊。没有便宜的纸，60 年后的活字印刷很难传播得那么快。',
        en: 'Was Cai Lun the **inventor**? Rather the great improver. Archaeologists have found scraps of paper in China that are more than 100 years **older** than he is. But his process with cheap leftovers made it possible to produce a lot of paper.\n\nFrom China the art came to Korea, Japan and Central Asia and on into the Islamic world. You often read that prisoners from the battle of **Talas** (751) brought it there. Research doubts this today: in Samarkand paper had been known for decades.\n\nIn Germany **Ulman Stromer** started a paper mill in Nuremberg in **1390**. Without cheap paper printing would hardly have spread so fast 60 years later.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum rührt man so viel Wasser in den Brei?', zh: '纸浆里为什么要加那么多水？', en: 'Why is so much water stirred into the pulp?' },
          options: [
            { de: 'damit sich die Fasern gleichmäßig verteilen', zh: '让纤维均匀散开', en: 'so that the fibres spread evenly' },
            { de: 'damit das Blatt schwerer wird', zh: '让纸更重', en: 'so that the sheet becomes heavier' },
            { de: 'damit das Sieb sauber bleibt', zh: '让帘子保持干净', en: 'so that the sieve stays clean' }
          ],
          answer: 0,
          explain: { de: 'Im dicken Brei entstehen Klumpen.', zh: '浆太稠会结团。', en: 'In thick pulp lumps form.' }
        },
        {
          q: { de: 'Was hält ein einfaches Blatt aus reinen Fasern zusammen?', zh: '一张只由纤维做成的纸，靠什么结合在一起？', en: 'What holds a simple sheet of pure fibres together?' },
          options: [
            { de: 'geschmolzenes Wachs', zh: '融化的蜡', en: 'melted wax' },
            { de: 'Die trockenen Fasern haften dicht an dicht aneinander.', zh: '干燥的纤维紧紧贴合，互相粘住。', en: 'The dry fibres stick closely to each other.' },
            { de: 'feine Nähte', zh: '细密的缝线', en: 'fine stitches' }
          ],
          answer: 1,
          explain: { de: 'Leim macht Papier nur glatter und tintenfest.', zh: '加胶只是让纸更光滑、不洇墨。', en: 'Size only makes paper smoother and stops ink from spreading.' }
        },
        {
          q: {
            de: 'Ein Blatt hat 100 g pro Quadratmeter. Ein Bogen misst 0,5 m mal 0,4 m. Wie schwer ist er?',
            zh: '某种纸每平方米重 100 g。一张 0.5 m × 0.4 m 的纸有多重？',
            en: 'A paper weighs 100 g per square metre. A sheet measures 0.5 m by 0.4 m. How heavy is it?'
          },
          options: [{ de: '200 g', zh: '200 g', en: '200 g' }, { de: '2 g', zh: '2 g', en: '2 g' }, { de: '20 g', zh: '20 g', en: '20 g' }],
          answer: 2,
          explain: {
            de: '0,5 · 0,4 = 0,2 Quadratmeter, und 0,2 · 100 g = 20 g.',
            zh: '0.5 × 0.4 = 0.2 平方米，0.2 × 100 g = 20 g。',
            en: '0.5 · 0.4 = 0.2 square metres, and 0.2 · 100 g = 20 g.'
          }
        },
        {
          q: { de: 'Was stimmt nach heutigem Wissen?', zh: '按今天的认识，哪一项是对的？', en: 'What is right according to today’s knowledge?' },
          options: [
            { de: 'Vor dem Jahr 105 gab es nirgends Papier.', zh: '105 年以前，哪里都没有纸。', en: 'Before the year 105 there was no paper anywhere.' },
            { de: 'Cai Lun verbesserte das Verfahren und machte es bekannt.', zh: '蔡伦改进了造纸方法，并使它推广开来。', en: 'Cai Lun improved the process and made it known.' },
            { de: 'Ulman Stromer erfand das Papier.', zh: '乌尔曼·施特罗默发明了纸。', en: 'Ulman Stromer invented paper.' }
          ],
          answer: 1,
          explain: { de: 'Es gibt ältere Funde aus China.', zh: '中国有更早的出土古纸。', en: 'There are older finds from China.' }
        }
      ]
    }
  ]
});
