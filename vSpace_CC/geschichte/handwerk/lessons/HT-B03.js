/* HT-B03 · Die Kogge: das Lastschiff der Hanse / 柯克船：汉萨同盟的货船 / The cog: the cargo ship of the Hanseatic League */
Lab.lesson({
  id: 'HT-B03',
  requires: [{ src: 'sims/kogge3d.js', module: true }],
  sim: () => Sims.kogge3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'laden', t: 0, reset: true, locked: ['t'] },
      text: {
        de: 'Vom 13. bis zum 15. Jahrhundert fuhren Kaufleute der **Hanse** mit solchen Schiffen über Nord- und Ostsee: von Lübeck, Hamburg und Bremen bis nach Brügge, Bergen und Riga.\n\nDas Modell hat die Maße der Bremer Kogge von 1380: 23 m lang, 7,6 m breit. Sie konnte etwa **80 t** laden.',
        zh: '13 到 15 世纪，**汉萨同盟**的商人就驾着这样的船往来于北海和波罗的海：从吕贝克、汉堡、不来梅，到布鲁日、卑尔根和里加。\n\n模型的尺寸取自 1380 年的不来梅柯克船：长 23 m，宽 7.6 m，大约能装 **80 t**。',
        en: 'From the 13th to the 15th century merchants of the **Hanseatic League** crossed the North Sea and the Baltic in such ships: from Lübeck, Hamburg and Bremen to Bruges, Bergen and Riga.\n\nThe model has the dimensions of the Bremen cog of 1380: 23 m long, 7.6 m wide. It could carry about **80 t**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'laden', t: 0, hide: true, locked: ['t'] },
      text: {
        de: 'Das leere Schiff wird mit Fässern beladen. Was geschieht mit dem Teil der Bordwand, der aus dem Wasser ragt?',
        zh: '空船装上一桶桶货物。船舷露出水面的部分会怎样？',
        en: 'The empty ship is loaded with barrels. What happens to the part of its side that rises out of the water?'
      },
      options: [
        { de: 'Er wird kleiner.', zh: '变小。', en: 'It gets smaller.' },
        { de: 'Er wird größer.', zh: '变大。', en: 'It gets larger.' },
        { de: 'Er bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'laden', t: 0, reset: true },
      text: {
        de: 'Belade das Schiff. Unser Kapitän verlangt mindestens **1 m** Bordwand über dem Wasser. Wie viel darf hinein?',
        zh: '给船装货。船长要求船舷至少高出水面 **1 m**。最多能装多少？',
        en: 'Load the ship. Our captain demands at least **1 m** of side above the water. How much may go in?'
      },
      goal: s => s.seen.includes('l:80') && s.seen.includes('l:90'),
      done: {
        de: '**80 t**. Bei 90 t bleiben nur 95 cm. Mit jeder Tonne sinkt das Schiff einen Zentimeter tiefer, denn es muss immer genau so viel Wasser verdrängen, wie es selbst mit Ladung wiegt.',
        zh: '**80 t**。装到 90 t 时，只剩 95 cm。每多装一吨，船就下沉一厘米，因为它排开的水，总要和船连同货物一样重。',
        en: '**80 t**. With 90 t only 95 cm are left. With every tonne the ship sinks one centimetre deeper, since it must always push aside exactly as much water as it weighs together with its cargo.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wagen', g: 80, hide: true, locked: ['g'] },
      text: {
        de: 'Ein Pferdewagen schafft im Modell **1 t** und braucht **einen** Fuhrmann. Die Kogge hat etwa 10 Mann Besatzung. Wie viele Fuhrleute ersetzt sie bei 80 t?',
        zh: '模型里一辆马车拉 **1 t**，要 **一名**车夫。柯克船约有 10 名船员。运 80 t 货，一条船抵得上多少名车夫？',
        en: 'In the model a horse cart carries **1 t** and needs **one** driver. The cog has a crew of about 10. How many drivers does it replace with 80 t?'
      },
      options: [{ de: '8', zh: '8', en: '8' }, { de: '80', zh: '80', en: '80' }, { de: '800', zh: '800', en: '800' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'wagen', g: 10, reset: true },
      text: {
        de: 'Ab welcher Menge braucht das Schiff **weniger** Leute als die Wagen? Lade dann **80 t**.',
        zh: '从多少货物起，船需要的人比马车**少**？然后装满 **80 t**。',
        en: 'From which amount on does the ship need **fewer** people than the carts? Then load **80 t**.'
      },
      goal: s => s.seen.includes('g:20') && s.seen.includes('g:80'),
      done: {
        de: 'Bei 10 t ist es gleich, ab 20 t gewinnt das Schiff. Bei 80 t stehen 80 Fuhrleute gegen 10 Seeleute, und die vielen Pferde müssen auch noch fressen. Darum lohnte sich auf See auch der Handel mit **billigen, schweren** Waren: Getreide, Holz, Salz, Fisch.',
        zh: '10 t 时一样多，20 t 起船就占优势。80 t 时是 80 名车夫对 10 名水手，而且那么多马还要吃草料。所以走海路，连**又便宜又重**的货物也值得贩运：粮食、木材、盐、鱼。',
        en: 'At 10 t it is equal, from 20 t on the ship wins. At 80 t it is 80 drivers against 10 sailors, and the many horses must eat too. That is why at sea even trade in **cheap, heavy** goods paid off: grain, wood, salt, fish.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wind', ort: 'unten', wi: 'leicht', hide: true, locked: ['ort', 'wi'] },
      text: {
        de: '80 t Ladung liegen einmal **unten** im Rumpf und einmal **oben** auf Deck. Der gleiche starke Wind weht von der Seite. Wann neigt sich das Schiff weiter?',
        zh: '80 t 货物，一次放在**船舱底**，一次放在**甲板上**。吹来同样强的侧风。哪一次船倾斜得更厉害？',
        en: '80 t of cargo lie once **low** in the hull and once **up** on deck. The same strong wind blows from the side. When does the ship heel further?'
      },
      options: [
        { de: 'mit der Ladung unten', zh: '货物在船底时', en: 'with the cargo low' },
        { de: 'beide Male gleich', zh: '两次一样', en: 'the same both times' },
        { de: 'mit der Ladung oben', zh: '货物在甲板上时', en: 'with the cargo on top' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'wind', ort: 'unten', wi: 'leicht', reset: true },
      text: { de: 'Prüfe beide Plätze bei **starkem** Wind.', zh: '在**大**风中试试两个位置。', en: 'Check both places in **strong** wind.' },
      goal: s => s.seen.includes('w:unten:stark') && s.seen.includes('w:deck:stark'),
      done: {
        de: '10° gegen 30°. Bei etwa 15° erreicht das Wasser im Modell die Kante der Bordwand, dann läuft das Schiff voll. Schweres gehört nach **unten**. War zu wenig Fracht da, nahm man Steine als **Ballast** mit.',
        zh: '10° 对 30°。模型里，倾斜约 15° 时水就到了船舷边缘，再斜，船就会灌满水。重物要放在**底下**。货不够时，就装石头当**压舱物**。',
        en: '10° against 30°. At about 15° in the model the water reaches the edge of the side, then the ship fills up. Heavy things belong **below**. When there was too little freight, stones were taken along as **ballast**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'laden', t: 80 },
      text: {
        de: 'Die Hanse war kein Staat, sondern ein Bund von Kaufleuten und Städten. Gemeinsam handelten sie Vorrechte aus und schützten ihre Schiffe vor Seeräubern.\n\nHering aus Schonen braucht viel Salz, damit er nicht verdirbt. Das Salz kam aus **Lüneburg** über Lübeck. So verdiente dieselbe Stadt an beiden Waren.',
        zh: '汉萨不是国家，而是商人和城市的联盟。他们一起争取特权，一起保护船只不受海盗抢劫。\n\n斯科讷的鲱鱼要用很多盐才不会坏。盐从**吕讷堡**经吕贝克运来。于是同一座城市，两头的生意都赚钱。',
        en: 'The Hanseatic League was not a state but a union of merchants and towns. Together they negotiated privileges and protected their ships from pirates.\n\nHerring from Scania needs a lot of salt so that it does not go bad. The salt came from **Lüneburg** through Lübeck. So the same town earned money from both goods.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Schiff sinkt mit jeder Tonne um 1 cm. Leer hat es 1,20 m Tiefgang. Wie tief liegt es mit 50 t?',
            zh: '一条船每装一吨下沉 1 cm。空船吃水 1.20 m。装 50 t 时吃水多少？',
            en: 'A ship sinks by 1 cm with every tonne. Empty it has a draught of 1.20 m. How deep does it lie with 50 t?'
          },
          options: [{ de: '1,25 m', zh: '1.25 m', en: '1.25 m' }, { de: '1,70 m', zh: '1.70 m', en: '1.70 m' }, { de: '6,20 m', zh: '6.20 m', en: '6.20 m' }],
          answer: 1,
          explain: { de: '50 cm kommen dazu.', zh: '再加 50 cm。', en: '50 cm are added.' }
        },
        {
          q: { de: 'Warum fuhren Schiffe ohne Fracht mit Steinen im Rumpf?', zh: '没有货物时，船为什么在舱里装石头？', en: 'Why did ships without freight sail with stones in the hull?' },
          options: [
            { de: 'Damit sie im Wind nicht umkippen.', zh: '为了不被风吹翻。', en: 'So that they do not tip over in the wind.' },
            { de: 'Damit sie schneller fahren.', zh: '为了开得更快。', en: 'So that they go faster.' },
            { de: 'Damit Seeräuber sie nicht sehen.', zh: '为了不让海盗看见。', en: 'So that pirates do not see them.' }
          ],
          answer: 0,
          explain: { de: 'Das Gewicht unten richtet das Schiff wieder auf.', zh: '底部的重量让船重新正过来。', en: 'The weight below rights the ship again.' }
        },
        {
          q: { de: 'Was war die Hanse?', zh: '汉萨同盟是什么？', en: 'What was the Hanseatic League?' },
          options: [
            { de: 'ein Königreich an der Ostsee', zh: '波罗的海边的王国', en: 'a kingdom on the Baltic Sea' },
            { de: 'ein Schiffstyp mit zwei Masten', zh: '一种双桅船', en: 'a type of ship with two masts' },
            { de: 'ein Bund von Kaufleuten und Städten', zh: '商人和城市的联盟', en: 'a union of merchants and towns' }
          ],
          answer: 2,
          explain: { de: 'Lübeck war eine ihrer wichtigsten Städte.', zh: '吕贝克是其中最重要的城市之一。', en: 'Lübeck was one of its most important towns.' }
        }
      ]
    }
  ]
});
