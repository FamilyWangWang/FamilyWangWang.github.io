/* T-B12 · Milch wird Quark, Quark wird Leim / 牛奶变凝乳，凝乳变胶水 / Milk becomes curd, curd becomes glue */
Lab.lesson({
  id: 'T-B12',
  requires: [{ src: 'sims/milch3d.js', module: true }],
  sim: () => Sims.milch3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'milch', e: 0, T: 40, sieb: false, reset: true, locked: ['e', 'T', 'sieb', 'na', 'kg'] },
      text: {
        de: 'Milch besteht vor allem aus Wasser, dazu Fett, Milchzucker und Eiweiß. Das wichtigste Eiweiß heißt **Casein**. Es schwebt in winzigen Kugeln, die einander abstoßen. Deshalb ist Milch weiß und setzt sich nicht ab.\n\nSäure ändert das. Daraus lassen sich Quark, Käse und sogar **Leim** machen.',
        zh: '牛奶主要是水，还有脂肪、乳糖和蛋白质。最重要的蛋白质叫**酪蛋白**，以互相排斥的小球形式悬浮着。所以牛奶是白的，也不会沉淀。\n\n酸会改变这一切。用这个办法能做出凝乳、奶酪，甚至**胶水**。',
        en: 'Milk consists mostly of water, plus fat, lactose and protein. The most important protein is called **casein**. It floats in tiny balls that repel each other. That is why milk is white and does not settle.\n\nAcid changes that. From it one can make curd, cheese and even **glue**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'milch', e: 0, T: 40, sieb: false, hide: true, reset: true, locked: ['e', 'T', 'sieb', 'na', 'kg'] },
      text: {
        de: 'Du gibst nach und nach Essig in warme Milch und rührst. Was geschieht?',
        zh: '往温牛奶里慢慢加醋并搅拌。会发生什么？',
        en: 'Bit by bit you add vinegar to warm milk and stir. What happens?'
      },
      options: [
        { de: 'Die Milch wird gleichmäßig immer dünner.', zh: '牛奶均匀地越来越稀。', en: 'The milk gets evenly thinner and thinner.' },
        { de: 'Erst kaum etwas, dann bilden sich plötzlich Flocken.', zh: '起初几乎没变化，然后突然出现絮块。', en: 'First hardly anything, then flakes suddenly form.' },
        { de: 'Schon der erste Tropfen macht alles fest.', zh: '第一滴就使全部凝固。', en: 'The very first drop makes everything solid.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'milch', e: 0, T: 40, sieb: false, reset: true, locked: ['T', 'sieb', 'na', 'kg'] },
      text: {
        de: 'Gib Essig in Schritten bis **30 mL** zu und achte auf pH-Wert und Quark.',
        zh: '一步步加醋，直到 **30 mL**，注意 pH 和凝乳量。',
        en: 'Add vinegar in steps up to **30 mL** and watch the pH and the curd.'
      },
      goal: s => [0, 5, 10, 15, 20, 25, 30].every(e => s.seen.includes('q:' + e + ':40')),
      done: {
        de: 'Bis pH 5,9 nichts, dann immer mehr, am meisten bei **pH 4,6**: 30 g. Dort stoßen sich die Kugeln nicht mehr ab und verklumpen. Noch mehr Säure löst einen Teil wieder auf.',
        zh: 'pH 5.9 以前没有，之后越来越多，**pH 4.6** 时最多：30 g。这时小球不再互相排斥，聚成一团。酸再多，又会有一部分溶解。',
        en: 'Nothing up to pH 5.9, then more and more, most at **pH 4.6**: 30 g. There the balls no longer repel each other and clump. Even more acid dissolves a part again.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'milch', e: 20, T: 40, sieb: false, reset: true, locked: ['e', 'T', 'na', 'kg'] },
      text: { de: 'Gieße alles durch ein **Tuch**.', zh: '用一块**布**过滤。', en: 'Pour everything through a **cloth**.' },
      goal: s => s.seen.includes('sieb:20:40'),
      done: {
        de: 'Im Tuch bleibt der weiße Quark, Casein mit etwas Fett. Durch läuft die gelbgrüne **Molke** mit Milchzucker und Salzen. Du hast ein Gemisch getrennt: Filtrieren.',
        zh: '布里留下白色凝乳，即酪蛋白和一点脂肪。流下去的是黄绿色的**乳清**，含乳糖和盐。你分离了一种混合物：过滤。',
        en: 'The white curd stays in the cloth, casein with some fat. The yellow-green **whey** with lactose and salts runs through. You have separated a mixture: filtration.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'milch', e: 20, T: 20, sieb: false, reset: true, locked: ['e', 'sieb', 'na', 'kg'] },
      text: {
        de: 'Spielt die **Temperatur** eine Rolle? Vergleiche 20 °C und 40 °C bei 20 mL Essig.',
        zh: '**温度**有影响吗？加 20 mL 醋，比较 20 °C 和 40 °C。',
        en: 'Does the **temperature** matter? Compare 20 °C and 40 °C with 20 mL of vinegar.'
      },
      goal: s => s.seen.includes('q:20:20') && s.seen.includes('q:20:40'),
      done: {
        de: '18 g gegen 30 g. In warmer Milch stoßen die Kugeln öfter zusammen und bilden große Flocken. Kleine Flocken aus kalter Milch rutschen durch das Tuch.',
        zh: '18 g 对 30 g。温牛奶里小球碰撞更频繁，形成大絮块。冷牛奶的絮块很小，会从布眼漏掉。',
        en: '18 g against 30 g. In warm milk the balls collide more often and form large flakes. Small flakes from cold milk slip through the cloth.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'leim', na: 0, kg: 0, hide: true, reset: true, locked: ['e', 'T', 'sieb', 'na', 'kg'] },
      text: {
        de: 'Aus Quark wird Leim, wenn man etwas **Natron** einrührt: Es hebt die Säure auf und macht das Casein klebrig-flüssig. Hilft viel Natron viel?',
        zh: '往凝乳里拌一点**小苏打**，就成了胶水：它中和酸，使酪蛋白变成黏稠的液体。小苏打越多越好吗？',
        en: 'Curd becomes glue when one stirs in a little **baking soda**: it cancels the acid and makes the casein sticky and runny. Does much baking soda help much?'
      },
      options: [
        { de: 'Ja, je mehr, desto fester.', zh: '对，越多越牢。', en: 'Yes, the more, the stronger.' },
        { de: 'Nein, die Menge ist ganz egal.', zh: '不，多少都无所谓。', en: 'No, the amount does not matter at all.' },
        { de: 'Das muss man testen, es kann auch zu viel sein.', zh: '要试了才知道，也可能会太多。', en: 'One has to test it, it can also be too much.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'leim', na: 0, kg: 0, reset: true, locked: ['e', 'T', 'sieb'] },
      text: {
        de: 'Klebe zwei Holzstücke zusammen, lass sie trocknen und belaste sie, bis sie **abreißen**. Teste alle vier Mischungen.',
        zh: '把两块木头粘在一起，等干后加重，直到**脱开**。四种配方都试一遍。',
        en: 'Glue two pieces of wood together, let them dry and load them until they **come apart**. Test all four mixtures.'
      },
      goal: s => [0, 0.5, 1, 2].every(n => s.seen.includes('l:' + n)),
      done: {
        de: '0,5 kg – 2,5 kg – 5 kg – 3 kg. Am besten hält **1 g Natron** auf 30 g Quark. Solche Reihen mit einem Bestwert in der Mitte heißen **Optimierung**.',
        zh: '0.5、2.5、5、3 kg。30 g 凝乳配 **1 g 小苏打**最牢。像这样找中间最佳值的系列实验叫**优化**。',
        en: '0.5 kg – 2.5 kg – 5 kg – 3 kg. **1 g of baking soda** to 30 g of curd holds best. Such series with a best value in the middle are called **optimisation**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'milch', e: 0, T: 40, sieb: false, reset: true, locked: ['e', 'T', 'sieb', 'na', 'kg'] },
      text: {
        de: 'Für Käse nimmt man oft **Lab** statt Säure, ein Enzym aus dem Kälbermagen. Wie schmeckt frischer Käse aus Lab im Vergleich zu Quark aus Essig?',
        zh: '做奶酪常用**凝乳酶**代替酸，它来自小牛的胃。与醋做的凝乳相比，凝乳酶做的新鲜奶酪味道怎样？',
        en: 'For cheese one often uses **rennet** instead of acid, an enzyme from the calf’s stomach. How does fresh cheese from rennet taste compared with curd from vinegar?'
      },
      options: [
        { de: 'weniger sauer', zh: '不那么酸', en: 'less sour' },
        { de: 'viel saurer', zh: '酸得多', en: 'much more sour' },
        { de: 'genau gleich sauer', zh: '一样酸', en: 'exactly equally sour' }
      ],
      answer: 0
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Milch wird im Kühlschrank nach vielen Tagen von selbst dick. Warum?',
            zh: '牛奶在冰箱里放了很多天会自己变稠。为什么？',
            en: 'After many days in the fridge milk becomes thick by itself. Why?'
          },
          options: [
            { de: 'Das Wasser verdunstet.', zh: '水蒸发了。', en: 'The water evaporates.' },
            { de: 'Bakterien machen aus Milchzucker Säure.', zh: '细菌把乳糖变成了酸。', en: 'Bacteria turn lactose into acid.' },
            { de: 'Das Fett friert.', zh: '脂肪冻住了。', en: 'The fat freezes.' }
          ],
          answer: 1,
          explain: { de: 'Sinkt der pH-Wert auf 4,6, gerinnt das Casein.', zh: 'pH 降到 4.6，酪蛋白就凝固了。', en: 'When the pH falls to 4.6, the casein curdles.' }
        },
        {
          q: { de: 'Was bleibt beim Abseihen im Tuch?', zh: '过滤后布里留下什么？', en: 'What stays in the cloth when straining?' },
          options: [
            { de: 'Casein und Fett', zh: '酪蛋白和脂肪', en: 'casein and fat' },
            { de: 'der Milchzucker', zh: '乳糖', en: 'the lactose' },
            { de: 'das Wasser', zh: '水', en: 'the water' }
          ],
          answer: 0,
          explain: { de: 'Gelöste Stoffe laufen mit der Molke durch.', zh: '溶解的物质随乳清流走了。', en: 'Dissolved substances run through with the whey.' }
        },
        {
          q: {
            de: 'Du testest Leim mit 0, 1 und 2 g Natron. Was muss gleich bleiben?',
            zh: '你用 0、1、2 g 小苏打测试胶水。什么必须保持相同？',
            en: 'You test glue with 0, 1 and 2 g of baking soda. What has to stay the same?'
          },
          options: [
            { de: 'nur das Holz', zh: '只有木头', en: 'only the wood' },
            { de: 'nichts', zh: '什么都不用', en: 'nothing' },
            { de: 'Holz, Klebefläche, Quarkmenge und Trockenzeit', zh: '木头、粘合面积、凝乳量和干燥时间', en: 'wood, glued area, amount of curd and drying time' }
          ],
          answer: 2,
          explain: { de: 'Sonst weiß man nicht, was den Unterschied macht.', zh: '否则不知道差别是什么造成的。', en: 'Otherwise one does not know what makes the difference.' }
        }
      ]
    }
  ]
});
