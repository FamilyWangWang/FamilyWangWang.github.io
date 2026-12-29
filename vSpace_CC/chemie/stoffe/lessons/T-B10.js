/* T-B10 · Fünf Flüssigkeiten in einem Glas: Dichte und Mischbarkeit / 一杯五层：密度与互溶 / Five liquids in one glass: density and miscibility */
Lab.lesson({
  id: 'T-B10',
  requires: [{ src: 'sims/dichte3d.js', module: true }],
  sim: () => Sims.dichte3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'saeule', ob: '', reset: true, locked: ['ob', 'b', 'zeit', 'farbe'] },
      text: {
        de: 'Honig, Spülmittel, Wasser, Öl und Alkohol: Gießt man sie sehr langsam nacheinander ein, liegen sie übereinander wie Tortenschichten.\n\nDie Reihenfolge bestimmt die **Dichte**: wie viel Gramm ein Kubikzentimeter wiegt. Die größte Dichte ist unten, die kleinste oben.',
        zh: '蜂蜜、洗洁精、水、油和酒精：非常缓慢地依次倒入，它们就会像蛋糕一样分层。\n\n顺序由**密度**决定：一立方厘米有多少克。密度最大的在最下面，最小的在最上面。',
        en: 'Honey, dish soap, water, oil and alcohol: if you pour them in very slowly one after another, they lie on top of each other like layers of a cake.\n\nThe order is set by the **density**: how many grams one cubic centimetre weighs. The greatest density is at the bottom, the smallest at the top.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'saeule', ob: '', reset: true, hide: true, locked: ['ob', 'b', 'zeit', 'farbe'] },
      text: {
        de: 'Du lässt eine **Weintraube** (Dichte 1,08 g/cm³) hineinfallen. Wo bleibt sie liegen?',
        zh: '你放进一颗**葡萄**（密度 1.08 g/cm³）。它停在哪里？',
        en: 'You drop in a **grape** (density 1.08 g/cm³). Where does it come to rest?'
      },
      options: [
        { de: 'ganz oben auf dem Alkohol', zh: '最上面的酒精上', en: 'right on top of the alcohol' },
        { de: 'auf dem Honig', zh: '蜂蜜层上面', en: 'on the honey' },
        { de: 'am Boden des Glases', zh: '杯底', en: 'at the bottom of the glass' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'saeule', ob: '', reset: true, locked: ['b', 'zeit', 'farbe'] },
      text: {
        de: 'Lass alle **fünf** Gegenstände nacheinander hineinfallen und vergleiche ihre Dichte mit den Schichten.',
        zh: '把**五件**东西依次放进去，把它们的密度与各层比较。',
        en: 'Drop in all **five** objects one after another and compare their density with the layers.'
      },
      goal: s => ['mutter', 'traube', 'stein', 'wachs', 'kork'].every(o => s.seen.includes('o:' + o)),
      done: {
        de: 'Jeder Gegenstand sinkt durch alle Schichten, die weniger dicht sind als er selbst, und schwimmt auf der ersten, die dichter ist. So kann man die Dichte eines Dings **einschachteln**, ohne zu wiegen.',
        zh: '每件东西都会穿过所有比自己密度小的液层，浮在第一层比自己密度大的液体上。这样不用称量，就能把一件东西的密度**夹在**两个数之间。',
        en: 'Each object sinks through all layers that are less dense than itself and floats on the first one that is denser. In this way one can **bracket** the density of a thing without weighing it.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'glas', a: 'wasser', b: 'oel', zeit: 'vor', farbe: false, hide: true, reset: true, locked: ['ob', 'b', 'zeit', 'farbe'] },
      text: {
        de: 'In einem zweiten Glas liegt Öl auf Wasser. Du verschließt es, **schüttelst** kräftig und wartest dann fünf Minuten. Was siehst du am Ende?',
        zh: '另一只杯子里，油浮在水上。盖紧，用力**摇晃**，再等五分钟。最后看到什么？',
        en: 'In a second glass oil lies on water. You close it, **shake** hard and then wait five minutes. What do you see in the end?'
      },
      options: [
        { de: 'eine klare, gleichmäßige Flüssigkeit', zh: '一种均匀透明的液体', en: 'a clear, uniform liquid' },
        { de: 'Wasser oben, Öl unten', zh: '水在上，油在下', en: 'water on top, oil below' },
        { de: 'wieder Öl oben und Wasser unten', zh: '仍然是油在上，水在下', en: 'again oil on top and water below' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'glas', a: 'wasser', b: 'oel', zeit: 'vor', farbe: false, reset: true, locked: ['ob', 'b', 'farbe'] },
      text: {
        de: 'Schüttle, sieh dir die Mischung an und warte dann **5 Minuten**.',
        zh: '摇一摇，看看混合物，然后等 **5 分钟**。',
        en: 'Shake, look at the mixture and then wait **5 minutes**.'
      },
      goal: s => s.seen.includes('g:oel+wasser:schuettel') && s.seen.includes('g:oel+wasser:nach'),
      done: {
        de: 'Zuerst schweben Tausende Öltröpfchen im Wasser: eine **Emulsion**. Dann steigen sie auf und fließen zusammen. Öl ist **hydrophob**: Seine Teilchen werden von Wasserteilchen kaum angezogen.',
        zh: '起初成千上万的小油滴悬在水里：这是**乳浊液**。然后它们上浮、合并。油是**疏水的**：它的分子几乎不被水分子吸引。',
        en: 'First thousands of oil droplets float in the water: an **emulsion**. Then they rise and flow together. Oil is **hydrophobic**: its particles are hardly attracted by water particles.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'glas', a: 'wasser', b: 'alk', zeit: 'vor', farbe: false, hide: true, reset: true, locked: ['ob', 'b', 'zeit', 'farbe'] },
      text: {
        de: 'Jetzt liegt **Alkohol** auf dem Wasser, auch er ist leichter als Wasser. Du schüttelst und wartest fünf Minuten. Was siehst du?',
        zh: '现在水上面是**酒精**，它的密度也比水小。摇晃后等五分钟。看到什么？',
        en: 'Now **alcohol** lies on the water, it too is less dense than water. You shake and wait five minutes. What do you see?'
      },
      options: [
        { de: 'eine einzige klare Flüssigkeit', zh: '只有一种透明的液体', en: 'one single clear liquid' },
        { de: 'wieder zwei Schichten, Alkohol oben', zh: '又分成两层，酒精在上', en: 'two layers again, alcohol on top' },
        { de: 'zwei Schichten, Alkohol unten', zh: '两层，酒精在下', en: 'two layers, alcohol below' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'glas', a: 'wasser', b: 'alk', zeit: 'vor', farbe: false, reset: true, locked: ['ob', 'farbe'] },
      text: {
        de: 'Prüfe Wasser mit **Alkohol** und Wasser mit **Honig**: jeweils schütteln und 5 Minuten warten.',
        zh: '检验水加**酒精**和水加**蜂蜜**：都摇一摇，再等 5 分钟。',
        en: 'Test water with **alcohol** and water with **honey**: shake each and wait 5 minutes.'
      },
      goal: s => s.seen.includes('g:alk+wasser:nach') && s.seen.includes('g:honig+wasser:nach'),
      done: {
        de: 'Beide bleiben gemischt. Alkohol und Zucker sind **hydrophil**: Wasser zieht ihre Teilchen an und verteilt sie. In der Säule lagen sie nur getrennt, weil niemand gerührt hat.',
        zh: '两种都一直混在一起。酒精和糖是**亲水的**：水吸引它们的分子，把它们分散开。在分层杯里它们之所以分开，只是因为没人搅动。',
        en: 'Both stay mixed. Alcohol and sugar are **hydrophilic**: water attracts their particles and spreads them. In the column they only lay apart because nobody stirred.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'glas', a: 'wasser', b: 'oel', zeit: 'vor', farbe: false, reset: true, locked: ['ob', 'b'] },
      text: {
        de: 'Gib **Lebensmittelfarbe** in das Glas mit Öl und Wasser, schüttle und warte. Welche Schicht wird rot?',
        zh: '往油水杯里加**食用色素**，摇晃，再等。哪一层变红？',
        en: 'Add **food colouring** to the glass with oil and water, shake and wait. Which layer turns red?'
      },
      goal: s => s.seen.includes('f:oel+wasser:nach'),
      done: {
        de: 'Nur das Wasser. Der Farbstoff ist hydrophil und bleibt dem Wasser treu. Chemiker nutzen das: Sie schütteln eine Lösung mit einer zweiten Flüssigkeit und ziehen so einen Stoff heraus (**Extraktion**).',
        zh: '只有水层。色素是亲水的，只留在水里。化学家利用这一点：把溶液和另一种液体一起摇，就能把某种物质取出来（**萃取**）。',
        en: 'Only the water. The dye is hydrophilic and stays with the water. Chemists use this: they shake a solution with a second liquid and so pull a substance out (**extraction**).'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Kunststoff sinkt in Wasser (1,00), schwimmt aber in Salzwasser (1,15). Welche Dichte ist möglich?',
            zh: '一种塑料在水（1.00）里下沉，在盐水（1.15）里上浮。它的密度可能是多少？',
            en: 'A plastic sinks in water (1.00) but floats in salt water (1.15). Which density is possible?'
          },
          options: [
            { de: '0,92 g/cm³', zh: '0.92 g/cm³', en: '0.92 g/cm³' },
            { de: '1,05 g/cm³', zh: '1.05 g/cm³', en: '1.05 g/cm³' },
            { de: '1,38 g/cm³', zh: '1.38 g/cm³', en: '1.38 g/cm³' }
          ],
          answer: 1,
          explain: {
            de: 'Sie muss zwischen 1,00 und 1,15 liegen. So trennt man auch Kunststoffmüll.',
            zh: '必须在 1.00 与 1.15 之间。塑料垃圾也是这样分选的。',
            en: 'It must lie between 1.00 and 1.15. Plastic waste is sorted in the same way.'
          }
        },
        {
          q: { de: 'Warum mischen sich Öl und Wasser nicht dauerhaft?', zh: '油和水为什么不能长久混合？', en: 'Why do oil and water not mix permanently?' },
          options: [
            {
              de: 'Wasserteilchen ziehen sich gegenseitig viel stärker an als Ölteilchen.',
              zh: '水分子彼此间的吸引，比它们对油分子的吸引强得多。',
              en: 'Water particles attract each other much more strongly than they attract oil particles.'
            },
            { de: 'weil Öl leichter ist als Wasser', zh: '因为油比水轻', en: 'because oil is less dense than water' },
            { de: 'weil Öl gelb ist', zh: '因为油是黄色的', en: 'because oil is yellow' }
          ],
          answer: 0,
          explain: { de: 'Alkohol ist auch leichter und mischt sich trotzdem.', zh: '酒精也比水轻，却能互溶。', en: 'Alcohol is also less dense and mixes all the same.' }
        },
        {
          q: {
            de: 'Salatsoße aus Essig und Öl: Wie bleibt sie länger gemischt?',
            zh: '醋和油做的沙拉汁，怎样能混合得更久？',
            en: 'Salad dressing of vinegar and oil: how does it stay mixed longer?'
          },
          options: [
            { de: 'mit mehr Öl', zh: '多加油', en: 'with more oil' },
            { de: 'mit mehr Wasser', zh: '多加水', en: 'with more water' },
            { de: 'mit etwas Senf, der Öltröpfchen umhüllt', zh: '加一点芥末酱，把油滴包起来', en: 'with a little mustard that wraps the oil droplets' }
          ],
          answer: 2,
          explain: { de: 'Senf enthält Emulgatoren, sie halten sich an beiden fest.', zh: '芥末里含乳化剂，两边都能抓住。', en: 'Mustard contains emulsifiers, they hold on to both.' }
        }
      ]
    }
  ]
});
