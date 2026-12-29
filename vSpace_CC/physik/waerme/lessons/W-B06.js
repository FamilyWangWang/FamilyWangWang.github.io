/* W-B06 · Ein Thermometer bauen und eichen / 自制温度计并标定刻度 / Building and calibrating a thermometer */
Lab.lesson({
  id: 'W-B06',
  requires: [{ src: 'sims/thermoflasche3d.js', module: true }],
  sim: () => Sims.thermoflasche3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { bad: 'zimmer', V: 20, d: 4, reset: true, locked: ['bad', 'marke', 'teil', 'V', 'd', 'T'] },
      text: {
        de: 'Ein Fläschchen mit rot gefärbtem **Alkohol**, ein Stopfen, ein dünnes Röhrchen: Wird es wärmer, dehnt sich der Alkohol aus und steigt.\n\nMessen kannst du damit noch nicht. Es fehlt die **Skala**. Sie herzustellen heißt **eichen** oder kalibrieren. Dafür brauchst du zwei bekannte Temperaturen.',
        zh: '一个装着染红**酒精**的小瓶，一个塞子，一根细管：温度升高，酒精膨胀，液面就上升。\n\n但它还不能用来测量，因为没有**刻度**。做出刻度叫作**标定**（校准）。这需要两个已知的温度。',
        en: 'A small bottle of red-dyed **alcohol**, a stopper, a thin tube: when it gets warmer, the alcohol expands and rises.\n\nYou cannot measure with it yet. The **scale** is missing. Making one is called **calibrating**. For this you need two known temperatures.'
      }
    },
    {
      type: 'predict',
      sim: { bad: 'zimmer', V: 20, d: 4, reset: true, locked: ['bad', 'marke', 'teil', 'V', 'd', 'T'] },
      text: {
        de: 'Welches Bad liefert ohne jedes Thermometer zuverlässig eine bekannte Temperatur?',
        zh: '不用任何温度计，哪种水浴能可靠地给出已知的温度？',
        en: 'Which bath reliably gives a known temperature without any thermometer?'
      },
      options: [
        { de: 'kaltes Leitungswasser', zh: '冷的自来水', en: 'cold tap water' },
        { de: 'Wasser aus dem Kühlschrank', zh: '冰箱里的水', en: 'water from the fridge' },
        { de: 'Wasser mit viel schmelzendem Eis', zh: '有许多正在融化的冰的水', en: 'water with plenty of melting ice' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { bad: 'zimmer', V: 20, d: 4, reset: true, locked: ['teil', 'V', 'd', 'T'] },
      text: {
        de: 'Setze die beiden **Fixpunkte**: Stelle die Flasche ins Eiswasser und markiere den Stand. Mach dasselbe im Wasserbad, das auf 40 °C gehalten wird.',
        zh: '定出两个**固定点**：把瓶子放进冰水，标出液面。再放进保持 40 °C 的水浴，同样标出。',
        en: 'Set the two **fixed points**: put the bottle into ice water and mark the level. Do the same in the water bath kept at 40 °C.'
      },
      goal: s => s.m0 !== null && s.m40 !== null,
      done: {
        de: '12 mm und 82 mm. Zwischen den Marken liegen 70 mm für 40 °C. Schmelzendes Eis hat immer 0 °C, solange noch Eis da ist.',
        zh: '12 mm 和 82 mm。两标记相距 70 mm，对应 40 °C。只要还有冰，正在融化的冰水总是 0 °C。',
        en: '12 mm and 82 mm. Between the marks lie 70 mm for 40 °C. Melting ice is always at 0 °C as long as there is ice left.'
      }
    },
    {
      type: 'predict',
      sim: { bad: 'zimmer', V: 20, d: 4, m0: 12, m40: 82, hide: true, locked: ['bad', 'marke', 'teil', 'V', 'd', 'T'] },
      text: {
        de: 'Der Alkohol dehnt sich bei jedem Grad gleich viel aus. Wo liegt dann die Marke für **20 °C**?',
        zh: '酒精每升高一度，膨胀得一样多。那么 **20 °C** 的标记在哪里？',
        en: 'The alcohol expands by the same amount for each degree. Where then is the mark for **20 °C**?'
      },
      options: [
        { de: 'genau in der Mitte zwischen den beiden Marken', zh: '正好在两个标记的正中间', en: 'exactly in the middle between the two marks' },
        { de: 'näher an der Marke 0 °C', zh: '更靠近 0 °C 的标记', en: 'closer to the 0 °C mark' },
        { de: 'näher an der Marke 40 °C', zh: '更靠近 40 °C 的标记', en: 'closer to the 40 °C mark' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { bad: 'zimmer', V: 20, d: 4, m0: 12, m40: 82, teil: 0, locked: ['bad', 'marke', 'V', 'd', 'T'] },
      text: {
        de: 'Teile den Abstand so ein, dass jeder Strich **5 °C** bedeutet.',
        zh: '把两标记之间分好，使每一格表示 **5 °C**。',
        en: 'Divide the distance so that each line means **5 °C**.'
      },
      goal: s => s.teil === 8,
      done: {
        de: '8 Teile zu je 5 °C sind 40 °C. Der Flüssigkeitsstand im Zimmer liegt genau auf dem vierten Strich: 20 °C. Die Skala stimmt.',
        zh: '8 份，每份 5 °C，共 40 °C。房间里的液面正好在第四格：20 °C。刻度正确。',
        en: '8 parts of 5 °C each are 40 °C. The level in the room is exactly on the fourth line: 20 °C. The scale is right.'
      }
    },
    {
      type: 'task',
      sim: { bad: 'x', xT: 30, V: 20, d: 4, m0: 12, m40: 82, teil: 8, T: 0, locked: ['bad', 'marke', 'teil', 'V', 'd'] },
      text: {
        de: 'Jetzt steht dein Thermometer in einem **unbekannten** Bad. Lies ab und stelle deine Ablesung ein.',
        zh: '现在你的温度计放在一个**未知**的水浴里。读数，并把结果调出来。',
        en: 'Now your thermometer stands in an **unknown** bath. Read it and set your reading.'
      },
      goal: s => s.bad === 'x' && s.T === 30,
      done: {
        de: '30 °C. Der Stand ist 64,5 mm. Gerechnet: (64,5 − 12) : 70 · 40 = 30. Du hast mit einer Flasche eine Temperatur gemessen!',
        zh: '30 °C。液面在 64.5 mm。计算：(64.5 − 12) ÷ 70 × 40 = 30。你用一个瓶子测出了温度！',
        en: '30 °C. The level is 64.5 mm. Calculated: (64.5 − 12) : 70 · 40 = 30. You have measured a temperature with a bottle!'
      }
    },
    {
      type: 'predict',
      sim: { bad: 'zimmer', V: 20, d: 4, reset: true, locked: ['bad', 'marke', 'teil', 'V', 'd', 'T'] },
      text: {
        de: 'Ein Grad lässt die Flüssigkeit um 1,75 mm steigen. Du möchtest **feiner** ablesen können. Was hilft?',
        zh: '每升高一度，液面上升 1.75 mm。你想读得**更细**。怎么办？',
        en: 'One degree makes the liquid rise by 1.75 mm. You want to be able to read **more finely**. What helps?'
      },
      options: [
        { de: 'ein breiteres Röhrchen', zh: '用更粗的管子', en: 'a wider tube' },
        { de: 'ein engeres Röhrchen', zh: '用更细的管子', en: 'a narrower tube' },
        { de: 'weniger Alkohol', zh: '少放些酒精', en: 'less alcohol' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { bad: 'zimmer', V: 20, d: 4, reset: true, locked: ['bad', 'marke', 'teil', 'T'] },
      text: { de: 'Baue das **empfindlichste** Thermometer, das hier möglich ist.', zh: '做出这里能做的**最灵敏**的温度计。', en: 'Build the **most sensitive** thermometer possible here.' },
      goal: s => s.V === 40 && s.d === 3,
      done: {
        de: '6,22 mm für jedes Grad! Viel Flüssigkeit und ein enges Röhrchen. Der Preis: Für 40 °C bräuchte das Röhrchen 25 cm Länge, und die große Flasche braucht länger, bis sie durchgewärmt ist.',
        zh: '每度 6.22 mm！液体多，管子细。代价是：测到 40 °C，管子要 25 cm 长；而且大瓶子热透需要更久。',
        en: '6.22 mm for each degree! Much liquid and a narrow tube. The price: for 40 °C the tube would need to be 25 cm long, and the large bottle takes longer to warm through.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Marke 0 °C bei 20 mm, Marke 40 °C bei 100 mm. Der Stand ist 60 mm. Wie warm ist es?',
            zh: '0 °C 标记在 20 mm，40 °C 标记在 100 mm。液面在 60 mm。温度是多少？',
            en: 'Mark 0 °C at 20 mm, mark 40 °C at 100 mm. The level is 60 mm. How warm is it?'
          },
          options: [{ de: '20 °C', zh: '20 °C', en: '20 °C' }, { de: '24 °C', zh: '24 °C', en: '24 °C' }, { de: '60 °C', zh: '60 °C', en: '60 °C' }],
          answer: 0,
          explain: { de: '60 mm liegt genau in der Mitte.', zh: '60 mm 正好在中间。', en: '60 mm is exactly in the middle.' }
        },
        {
          q: {
            de: 'Du kürzt das Röhrchen nicht, füllst aber nach dem Eichen etwas Alkohol nach. Was passiert?',
            zh: '标定之后，你又往瓶里加了一点酒精。会怎样？',
            en: 'After calibrating you add a little alcohol. What happens?'
          },
          options: [
            { de: 'Nichts, die Skala stimmt weiter.', zh: '没影响，刻度仍然正确。', en: 'Nothing, the scale is still right.' },
            { de: 'Es zeigt immer zu wenig an.', zh: '读数总是偏低。', en: 'It always shows too little.' },
            { de: 'Es zeigt zu viel an, man muss neu eichen.', zh: '读数偏高，必须重新标定。', en: 'It shows too much, one must calibrate again.' }
          ],
          answer: 2,
          explain: {
            de: 'Der Stand ist überall höher, die Marken sind aber gleich geblieben.',
            zh: '液面处处都升高了，标记却没变。',
            en: 'The level is higher everywhere, but the marks have stayed the same.'
          }
        },
        {
          q: {
            de: 'Warum wartet man im Bad einige Minuten, bevor man die Marke setzt?',
            zh: '在水浴里为什么要等几分钟再画标记？',
            en: 'Why does one wait a few minutes in the bath before setting the mark?'
          },
          options: [
            { de: 'damit das Eis schmilzt', zh: '为了让冰融化', en: 'so that the ice melts' },
            { de: 'damit der Alkohol so warm wird wie das Bad', zh: '为了让酒精和水浴一样热', en: 'so that the alcohol gets as warm as the bath' },
            { de: 'damit die Farbe kräftiger wird', zh: '为了让颜色更深', en: 'so that the colour gets stronger' }
          ],
          answer: 1,
          explain: { de: 'Ein Thermometer zeigt immer nur seine eigene Temperatur an.', zh: '温度计显示的永远只是它自己的温度。', en: 'A thermometer always shows only its own temperature.' }
        }
      ]
    }
  ]
});
