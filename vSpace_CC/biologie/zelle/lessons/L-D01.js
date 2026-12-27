/* L-D01 · PCR */
Lab.lesson({
  id: 'L-D01',
  requires: [{ src: 'sims/pcr3d.js', module: true }],
  sim: () => Sims.pcr3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'zyklus', reset: true, locked: ['t95', 't60', 't72'] },
      text: {
        de: 'An einem Tatort liegt ein Haar. Darin steckt viel zu wenig DNA, um sie zu untersuchen. Die [[pcr]] vermehrt ein ausgewähltes Stück millionenfach.\n\nIm Gefäß sind: die DNA (zwei gepaarte Stränge), kurze Startstücke namens [[primer]], viele einzelne DNA-Bausteine und eine hitzefeste [[dnapolymerase]]. Dieses Enzym verlängert einen Primer entlang der Vorlage. Gesteuert wird alles nur über die **Temperatur**.',
        zh: '案发现场有一根头发，里面的 DNA 太少，无法检测。[[pcr]]能把选定的一段扩增几百万倍。\n\n管里有：DNA（两条配对的链）、叫作[[primer]]的短起始片段、许多单个的 DNA 原料，以及一种耐热的[[dnapolymerase]]。这种酶沿着模板把引物延长。一切只靠**温度**来控制。',
        en: 'A hair lies at a crime scene. It contains far too little DNA to be examined. [[pcr]] multiplies a chosen piece millions of times.\n\nIn the tube there are: the DNA (two paired strands), short starting pieces called [[primer]]s, many single DNA building blocks and a heat-resistant [[dnapolymerase]]. This enzyme extends a primer along the template. Everything is controlled only by the **temperature**.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'zyklus', reset: true },
      text: {
        de: 'Drei Temperaturen stehen zur Wahl. Finde die Reihenfolge, die aus einem Doppelstrang zwei macht.',
        zh: '有三种温度可选。找出能把一个双链变成两个的顺序。',
        en: 'You can choose from three temperatures. Find the order that turns one double strand into two.'
      },
      goal: s => s.seen.includes('z:1'),
      done: {
        de: '95 °C trennt die Stränge, weil die Wasserstoffbrücken aufbrechen. Bei 60 °C lagern sich die Primer an. Bei 72 °C arbeitet die Polymerase am besten und füllt die Stränge auf. Das ist ein Zyklus.',
        zh: '95 °C 时氢键断开，两条链分离。60 °C 时引物结合上去。72 °C 时聚合酶工作得最好，把链补齐。这就是一个循环。',
        en: '95 °C separates the strands because the hydrogen bonds break. At 60 °C the primers attach. At 72 °C the polymerase works best and fills up the strands. That is one cycle.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zyklus', hide: true, reset: true, locked: ['t95', 't60', 't72'] },
      text: {
        de: 'Jemand will Zeit sparen und geht nach 95 °C direkt auf 72 °C. Die Primer dieses Versuchs lösen sich schon oberhalb von 65 °C von der DNA. Was geschieht bei 72 °C?',
        zh: '有人想省时间，95 °C 之后直接到 72 °C。这次实验的引物在 65 °C 以上就会从 DNA 上脱落。72 °C 时会怎样？',
        en: 'Someone wants to save time and goes straight from 95 °C to 72 °C. The primers in this experiment come off the DNA above 65 °C. What happens at 72 °C?'
      },
      options: [
        { de: 'Die Polymerase kopiert trotzdem, nur langsamer.', zh: '聚合酶照样复制，只是慢一些。', en: 'The polymerase copies anyway, only more slowly.' },
        { de: 'Es wird nicht kopiert.', zh: '不会复制。', en: 'Nothing is copied.' },
        { de: 'Die Polymerase wird zerstört.', zh: '聚合酶被破坏。', en: 'The polymerase is destroyed.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zyklus', reset: true },
      text: {
        de: 'Probiere die Abkürzung aus. Führe danach drei vollständige Zyklen durch.',
        zh: '先试一试这条捷径，再完成三个完整的循环。',
        en: 'Try the short cut. After that carry out three complete cycles.'
      },
      goal: s => s.seen.includes('f:72') && s.seen.includes('z:3'),
      done: {
        de: 'Ohne Primer fehlt der Polymerase der Anfang. Sie kann nur verlängern, nicht beginnen. Nach drei vollständigen Zyklen hast du 2 · 2 · 2 = 8 Doppelstränge.',
        zh: '没有引物，聚合酶就没有起点。它只能延长，不能从头开始。完成三个循环后，你有 2 · 2 · 2 = 8 个双链。',
        en: 'Without a primer the polymerase has no beginning. It can only extend, not start. After three complete cycles you have 2 · 2 · 2 = 8 double strands.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zahl', n: 0, hide: true, reset: true, locked: ['n'] },
      text: {
        de: 'Bei der **quantitativen PCR** leuchtet ein Farbstoff, sobald genug DNA da ist, hier ab 10 Milliarden Kopien. Ein Gefäß startet mit 100 Kopien, ein anderes mit 10 000, also hundertmal so vielen. Die Zahl verdoppelt sich in jedem Zyklus. Wie viele Zyklen früher leuchtet das zweite?',
        zh: '在**定量 PCR** 中，DNA 足够多时染料就会发光，这里是达到 100 亿个拷贝时。一支管从 100 个拷贝开始，另一支从 10 000 个开始，多 100 倍。每个循环数目翻一倍。第二支会早几个循环发光？',
        en: 'In **quantitative PCR** a dye glows as soon as there is enough DNA, here from 10 billion copies. One tube starts with 100 copies, another with 10 000, a hundred times as many. The number doubles in every cycle. How many cycles earlier does the second one glow?'
      },
      options: [
        { de: '100 Zyklen', zh: '100 个循环', en: '100 cycles' },
        { de: '50 Zyklen', zh: '50 个循环', en: '50 cycles' },
        { de: 'etwa 7 Zyklen', zh: '约 7 个循环', en: 'about 7 cycles' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'zahl', n: 0, reset: true },
      text: {
        de: 'Erhöhe die Zahl der Zyklen, bis alle drei Gefäße leuchten. Notiere, wann jedes anfängt.',
        zh: '增加循环次数，直到三支管都发光。记下每一支开始发光的时间。',
        en: 'Increase the number of cycles until all three tubes glow. Note when each one starts.'
      },
      goal: s => s.seen.includes('c:1'),
      done: {
        de: 'Sie leuchten nach 20, 27 und 34 Zyklen. Das Hundertfache entspricht knapp 7 Verdopplungen, denn 2 hoch 7 ist 128. Aus dem Zyklus lässt sich also die Startmenge ablesen. Ein einziges Molekül genügt!',
        zh: '它们分别在第 20、27 和 34 个循环后发光。100 倍相当于将近 7 次翻倍，因为 2 的 7 次方是 128。所以从循环数就能知道起始量。一个分子就足够了！',
        en: 'They glow after 20, 27 and 34 cycles. A hundredfold corresponds to just under 7 doublings, because 2 to the power of 7 is 128. So the starting amount can be read from the cycle. A single molecule is enough!'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum muss die Polymerase hitzefest sein?', zh: '聚合酶为什么必须耐热？', en: 'Why does the polymerase have to be heat-resistant?' },
          options: [
            { de: 'Weil sie in jedem Zyklus 95 °C überstehen muss.', zh: '因为每个循环它都要经受 95 °C。', en: 'Because it has to survive 95 °C in every cycle.' },
            { de: 'Weil sie die Wärme erzeugt.', zh: '因为热量是它产生的。', en: 'Because it produces the heat.' },
            { de: 'Weil DNA nur bei Hitze stabil ist.', zh: '因为 DNA 只有在高温下才稳定。', en: 'Because DNA is stable only when hot.' }
          ],
          answer: 0,
          explain: {
            de: 'Gewöhnliche Enzyme gerinnen dabei. Man müsste nach jedem Zyklus neues Enzym zugeben.',
            zh: '普通的酶在这个温度下会变性，每个循环后都得重新加酶。',
            en: 'Ordinary enzymes are destroyed by this. New enzyme would have to be added after every cycle.'
          }
        },
        {
          q: { de: 'Was bestimmt, welches Stück der DNA vermehrt wird?', zh: '扩增哪一段 DNA 由什么决定？', en: 'What determines which piece of the DNA is multiplied?' },
          options: [
            { de: 'die Zahl der Zyklen', zh: '循环次数', en: 'the number of cycles' },
            { de: 'die Reihenfolge der Basen in den beiden Primern', zh: '两种引物的碱基顺序', en: 'the order of the bases in the two primers' },
            { de: 'die Temperatur beim Trennen', zh: '分离时的温度', en: 'the temperature during separation' }
          ],
          answer: 1,
          explain: {
            de: 'Die Primer passen nur an die Ränder des gesuchten Abschnitts. Kopiert wird, was zwischen ihnen liegt.',
            zh: '引物只与目标片段的两端匹配，复制的就是它们之间的部分。',
            en: 'The primers fit only at the edges of the wanted section. What lies between them is copied.'
          }
        },
        {
          q: {
            de: 'Eine Probe leuchtet 3 Zyklen früher als eine andere. Wie viel mehr DNA war am Anfang darin, wenn sich die Zahl jedes Mal verdoppelt?',
            zh: '一份样品比另一份早 3 个循环发光。如果每次都翻倍，它开始时的 DNA 是另一份的几倍？',
            en: 'One sample glows 3 cycles earlier than another. How many times as much DNA did it contain at the start if the number doubles each time?'
          },
          options: [
            { de: '3-mal so viel', zh: '3 倍', en: '3 times as much' },
            { de: '6-mal so viel', zh: '6 倍', en: '6 times as much' },
            { de: '8-mal so viel', zh: '8 倍', en: '8 times as much' }
          ],
          answer: 2,
          explain: { de: 'Drei Verdopplungen: 2 · 2 · 2 = 8.', zh: '三次翻倍：2 · 2 · 2 = 8。', en: 'Three doublings: 2 · 2 · 2 = 8.' }
        }
      ]
    }
  ]
});
