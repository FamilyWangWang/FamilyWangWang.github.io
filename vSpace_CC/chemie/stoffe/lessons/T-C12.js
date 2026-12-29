/* T-C12 · Farbe, die hält: Wolle und Baumwolle färben / 不褪的颜色：给羊毛和棉花染色 / Colour that lasts: dyeing wool and cotton */
Lab.lesson({
  id: 'T-C12',
  requires: [{ src: 'sims/faerben3d.js', module: true }],
  sim: () => Sims.faerben3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { faser: 'wolle', farb: 'saeure', bad: 'sauer', beize: false, wasch: false, reset: true, locked: ['farb', 'bad', 'beize', 'wasch'] },
      text: {
        de: 'Ein Farbstoff muss sich an der **Faser festhalten**, sonst wäscht er sich aus.\n\nWolle ist Eiweiß. In saurer Lösung trägt sie viele **positive** Stellen (rot). Baumwolle ist Cellulose, also lange Zuckerketten. Sie trägt keine solchen Ladungen. Schalte zwischen den Fasern um und sieh dir die Oberfläche an.',
        zh: '染料必须**抓住纤维**，否则一洗就掉。\n\n羊毛是蛋白质，在酸性溶液中带有许多**正电**位点（红色）。棉花是纤维素，即长长的糖链，没有这样的电荷。切换两种纤维，看看它们的表面。',
        en: 'A dye has to **hold on to the fibre**, otherwise it washes out.\n\nWool is protein. In acidic solution it carries many **positive** spots (red). Cotton is cellulose, that is long chains of sugar. It carries no such charges. Switch between the fibres and look at the surface.'
      }
    },
    {
      type: 'predict',
      sim: { faser: 'wolle', farb: 'saeure', bad: 'sauer', beize: false, wasch: false, hide: true, reset: true, locked: ['faser', 'farb', 'bad', 'beize', 'wasch'] },
      text: {
        de: 'Die Teilchen eines **Säurefarbstoffs** sind negativ geladen. Mit Essig im Bad: Welche Faser hält ihn nach dem Waschen besser fest?',
        zh: '**酸性染料**的粒子带负电。染浴里加了醋：洗后哪种纤维留色更好？',
        en: 'The particles of an **acid dye** are negatively charged. With vinegar in the bath: which fibre holds it better after washing?'
      },
      options: [{ de: 'Baumwolle', zh: '棉花', en: 'cotton' }, { de: 'Wolle', zh: '羊毛', en: 'wool' }, { de: 'beide gleich', zh: '一样', en: 'both the same' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { faser: 'wolle', farb: 'saeure', bad: 'sauer', beize: false, wasch: false, reset: true, locked: ['farb', 'bad', 'beize'] },
      text: {
        de: 'Färbe **beide** Fasern mit Säurefarbstoff und Essig und wasche sie.',
        zh: '用酸性染料加醋染**两种**纤维，然后清洗。',
        en: 'Dye **both** fibres with acid dye and vinegar and wash them.'
      },
      goal: s => s.seen.includes('wolle:saeure:sauer:0') && s.seen.includes('baumwolle:saeure:sauer:0'),
      done: {
        de: '90 % gegen 5 %. Minus haftet an Plus: eine **Ionenbindung**. Baumwolle hat kein Plus, der Farbstoff schwimmt davon.',
        zh: '90 % 对 5 %。负电吸住正电：这是**离子键**。棉花没有正电，染料就漂走了。',
        en: '90 % against 5 %. Minus sticks to plus: an **ionic bond**. Cotton has no plus, the dye floats away.'
      }
    },
    {
      type: 'task',
      sim: {
        faser: 'wolle',
        farb: 'saeure',
        bad: 'neutral',
        beize: false,
        wasch: false,
        reset: true,
        seen: ['wolle:saeure:sauer:0', 'baumwolle:saeure:sauer:0'],
        locked: ['faser', 'farb', 'bad', 'beize']
      },
      text: { de: 'Und Wolle **ohne Essig**, im neutralen Bad?', zh: '那么**不加醋**，在中性染浴里染羊毛呢？', en: 'And wool **without vinegar**, in a neutral bath?' },
      goal: s => s.seen.includes('wolle:saeure:neutral:0'),
      done: {
        de: 'Nur 30 %. Erst die Säure erzeugt die vielen positiven Stellen, denn Wolle nimmt Wasserstoff-Ionen auf. Deshalb stand in alten Färbereien immer ein Fass Essig.',
        zh: '只有 30 %。是酸造出了许多正电位点，因为羊毛会接受氢离子。所以旧时染坊里总有一桶醋。',
        en: 'Only 30 %. It is the acid that creates the many positive spots, because wool takes up hydrogen ions. That is why old dye works always had a barrel of vinegar.'
      }
    },
    {
      type: 'predict',
      sim: { faser: 'baumwolle', farb: 'direkt', bad: 'neutral', beize: false, wasch: false, hide: true, reset: true, locked: ['faser', 'farb', 'bad', 'beize', 'wasch'] },
      text: {
        de: '**Direktfarbstoffe** sind lang und flach. Was hat Baumwolle, das zu langen, flachen Teilchen passt?',
        zh: '**直接染料**的分子又长又平。棉花有什么能和长而平的分子相配？',
        en: '**Direct dyes** are long and flat. What does cotton have that suits long, flat particles?'
      },
      options: [
        { de: 'lange, gerade Ketten mit vielen OH-Gruppen', zh: '又长又直、带有许多 OH 基团的链', en: 'long, straight chains with many OH groups' },
        { de: 'viele positive Ladungen', zh: '许多正电荷', en: 'many positive charges' },
        { de: 'eine dicke Wachsschicht', zh: '厚厚的蜡层', en: 'a thick layer of wax' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { faser: 'baumwolle', farb: 'direkt', bad: 'neutral', beize: false, wasch: false, reset: true, locked: ['farb', 'bad', 'beize'] },
      text: { de: 'Prüfe den **Direktfarbstoff** auf Baumwolle und auf Wolle.', zh: '在棉花和羊毛上检验**直接染料**。', en: 'Test the **direct dye** on cotton and on wool.' },
      goal: s => s.seen.includes('baumwolle:direkt:neutral:0') && s.seen.includes('wolle:direkt:neutral:0'),
      done: {
        de: '80 % auf Baumwolle, 55 % auf Wolle. Das lange Teilchen legt sich an die Kette und hält an vielen Stellen zugleich fest: viele schwache **Wasserstoffbrücken** ergeben zusammen einen guten Halt.',
        zh: '棉花上 80 %，羊毛上 55 %。长分子贴在链上，同时抓住许多点：许多弱的**氢键**合起来就很牢。',
        en: '80 % on cotton, 55 % on wool. The long particle lies along the chain and holds on at many places at once: many weak **hydrogen bonds** together give a good hold.'
      }
    },
    {
      type: 'task',
      sim: { faser: 'wolle', farb: 'krapp', bad: 'neutral', beize: false, wasch: false, reset: true, locked: ['farb', 'bad'] },
      text: {
        de: '**Krapp** ist ein roter Pflanzenfarbstoff. Früher wurde der Stoff vorher in **Alaun** eingelegt, das heißt beizen. Teste beide Fasern, jeweils ohne und mit Alaun.',
        zh: '**茜草**是一种红色植物染料。古人先把布浸在**明矾**里，叫作媒染。两种纤维都试一试，不用明矾和用明矾。',
        en: '**Madder** is a red plant dye. In former times the cloth was first soaked in **alum**, this is called mordanting. Test both fibres, without and with alum.'
      },
      goal: s => ['wolle', 'baumwolle'].every(f => s.seen.includes(f + ':krapp:neutral:0') && s.seen.includes(f + ':krapp:neutral:1')),
      done: {
        de: 'Wolle: 25 % → 90 %. Baumwolle: 10 % → 70 %. Das Aluminium-Ion greift mit einer Seite die Faser und mit der anderen den Farbstoff. Es ist die **Brücke** zwischen beiden.',
        zh: '羊毛：25 % → 90 %。棉花：10 % → 70 %。铝离子一边抓住纤维，一边抓住染料，是两者之间的**桥**。',
        en: 'Wool: 25 % → 90 %. Cotton: 10 % → 70 %. The aluminium ion grips the fibre on one side and the dye on the other. It is the **bridge** between the two.'
      }
    },
    {
      type: 'predict',
      sim: { faser: 'wolle', farb: 'saeure', bad: 'sauer', beize: false, wasch: false, reset: true, locked: ['faser', 'farb', 'bad', 'beize', 'wasch'] },
      text: {
        de: 'Ein Mischgewebe aus Wolle und Baumwolle kommt in ein Bad mit Essig und **Säurefarbstoff** und wird gewaschen. Wie sieht es aus?',
        zh: '一块羊毛和棉花混纺的布放进加醋的**酸性染料**浴，再清洗。它会是什么样子？',
        en: 'A mixed fabric of wool and cotton goes into a bath with vinegar and **acid dye** and is washed. What does it look like?'
      },
      options: [
        { de: 'gleichmäßig gefärbt', zh: '颜色均匀', en: 'evenly coloured' },
        { de: 'Baumwollfäden farbig, Wollfäden fast weiß', zh: '棉线有色，毛线几乎是白的', en: 'cotton threads coloured, wool threads almost white' },
        { de: 'Wollfäden farbig, Baumwollfäden fast weiß', zh: '毛线有色，棉线几乎是白的', en: 'wool threads coloured, cotton threads almost white' }
      ],
      answer: 2
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Farbstoff trägt positive Ladungen. An welcher Faser hält er gut?',
            zh: '某染料带正电荷。它在哪种纤维上牢固？',
            en: 'A dye carries positive charges. On which fibre does it hold well?'
          },
          options: [
            { de: 'auf einer Faser mit vielen negativen Stellen', zh: '有许多负电位点的纤维', en: 'on a fibre with many negative spots' },
            { de: 'auf Wolle in saurem Bad', zh: '酸性浴中的羊毛', en: 'on wool in an acidic bath' },
            { de: 'auf jeder Faser', zh: '任何纤维', en: 'on any fibre' }
          ],
          answer: 0,
          explain: { de: 'Ungleiche Ladungen ziehen sich an.', zh: '异种电荷相吸。', en: 'Unlike charges attract.' }
        },
        {
          q: {
            de: 'Seide besteht aus Eiweiß. Welcher Farbstoff eignet sich mit Essig am besten?',
            zh: '丝绸是蛋白质。加醋时哪种染料最合适？',
            en: 'Silk consists of protein. Which dye is most suitable with vinegar?'
          },
          options: [
            { de: 'gar keiner', zh: '都不行', en: 'none at all' },
            { de: 'ein Säurefarbstoff', zh: '酸性染料', en: 'an acid dye' },
            { de: 'nur Krapp ohne Alaun', zh: '只有不加明矾的茜草', en: 'only madder without alum' }
          ],
          answer: 1,
          explain: { de: 'Eiweiß verhält sich wie Wolle.', zh: '蛋白质的表现和羊毛一样。', en: 'Protein behaves like wool.' }
        },
        {
          q: { de: 'Wie prüfst du fair, welche Färbung am besten hält?', zh: '怎样公平地检验哪种染色最牢？', en: 'How do you test fairly which dyeing lasts best?' },
          options: [
            { de: 'Man vergleicht nur frisch gefärbte Proben.', zh: '只比较刚染好的样品。', en: 'One compares only freshly dyed samples.' },
            { de: 'Man wäscht jede Probe so oft, bis sie blass ist.', zh: '把每块样品洗到褪色为止。', en: 'One washes each sample until it is pale.' },
            {
              de: 'Alle Proben gleich waschen und mit ungewaschenen vergleichen.',
              zh: '所有样品同样清洗，再和没洗过的比较。',
              en: 'Wash all samples in the same way and compare them with unwashed ones.'
            }
          ],
          answer: 2,
          explain: { de: 'Gleiche Zeit, gleiche Temperatur, gleiche Seife.', zh: '时间、温度、肥皂都相同。', en: 'Same time, same temperature, same soap.' }
        }
      ]
    }
  ]
});
