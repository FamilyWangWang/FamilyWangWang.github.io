/* R-B12 · Warm oder kalt? Exotherm und endotherm / 变热还是变冷？放热与吸热 / Warm or cold? Exothermic and endothermic */
Lab.lesson({
  id: 'R-B12',
  requires: [{ src: 'sims/versuch8_3d.js', module: true }],
  sim: () => Sims.versuch8_3d({ mode: 'temp' }),
  steps: [
    {
      type: 'explain',
      sim: { st: 'cacl', m: 10, mix: false, reset: true, locked: ['st', 'm', 'mix'] },
      text: {
        de: 'Im Becher sind 100 mL Wasser mit 20 °C. Daneben liegt ein weißes Salz, Calciumchlorid. Auch das Salz hat 20 °C.\n\nMan heizt nicht und kühlt nicht. Trotzdem kann sich die Temperatur ändern, wenn man beides zusammengibt. Das Thermometer zeigt es.',
        zh: '杯里有 100 mL、20 °C 的水。旁边放着一种白色的盐：氯化钙。盐也是 20 °C。\n\n既不加热，也不冷却。但把两者混合时，温度仍然可能改变，温度计会显示出来。',
        en: 'The cup holds 100 mL of water at 20 °C. Next to it lies a white salt, calcium chloride. The salt is at 20 °C too.\n\nNothing is heated and nothing is cooled. Even so the temperature can change when you put the two together. The thermometer shows it.'
      }
    },
    {
      type: 'predict',
      sim: { st: 'cacl', m: 10, mix: false, hide: true, locked: ['st', 'm', 'mix'] },
      text: {
        de: 'Wasser und Salz haben beide 20 °C. Kann die Mischung im Becher deutlich wärmer als 20 °C werden, ohne dass man heizt?',
        zh: '水和盐都是 20 °C。不加热，杯中的混合物能明显高于 20 °C 吗？',
        en: 'Water and salt are both at 20 °C. Can the mixture in the cup become clearly warmer than 20 °C without any heating?'
      },
      options: [
        {
          de: 'Nein, zwei gleich warme Stoffe bleiben immer bei dieser Temperatur.',
          zh: '不能，两种温度相同的物质混合后总是保持这个温度。',
          en: 'No, two substances at the same temperature always stay at it.'
        },
        {
          de: 'Ja, wenn beim Zusammengeben Energie aus den Stoffen frei wird.',
          zh: '能，如果混合时从物质中放出能量。',
          en: 'Yes, if energy is released from the substances when they are combined.'
        },
        { de: 'Nein, die Temperatur kann dabei nur sinken.', zh: '不能，温度只可能下降。', en: 'No, the temperature can only fall.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { st: 'cacl', m: 10, mix: false, reset: true, locked: ['m'] },
      text: {
        de: 'Probiere alle vier Stoffe mit je 10 g aus. Bei welchen wird es warm, bei welchen kalt?',
        zh: '四种物质各取 10 g，全部试一遍。哪些变热，哪些变冷？',
        en: 'Try all four substances with 10 g each. Which get warm, which get cold?'
      },
      goal: s => ['cacl', 'kalk', 'harn', 'brause'].every(x => s.seen.includes('m:' + x + ':10')),
      done: {
        de: 'Warm: Calciumchlorid (36 °C) und Branntkalk (45 °C). Kalt: Harnstoff (15 °C) und das Brausepulver aus Natron und Zitronensäure (14 °C).',
        zh: '变热：氯化钙（36 °C）和生石灰（45 °C）。变冷：尿素（15 °C），以及由小苏打和柠檬酸组成的汽水粉（14 °C）。',
        en: 'Warm: calcium chloride (36 °C) and quicklime (45 °C). Cold: urea (15 °C) and the sherbet powder made of baking soda and citric acid (14 °C).'
      }
    },
    {
      type: 'explain',
      sim: { st: 'brause', m: 10, mix: true, locked: ['st', 'm', 'mix'] },
      text: {
        de: 'Wird Wärme an die Umgebung abgegeben, nennt man den Vorgang [[exotherm]]. Das Wasser und der Becher werden wärmer.\n\nWird Wärme aus der Umgebung aufgenommen, nennt man ihn [[endotherm]]. Die Wärme kommt hier aus dem Wasser, deshalb wird es kälter. Der Brausebecher holt sich danach langsam Wärme aus dem Zimmer.',
        zh: '向周围放出热量的过程叫[[exotherm]]，水和杯子会变热。\n\n从周围吸收热量的过程叫[[endotherm]]。这里的热量来自水，所以水变冷了。之后，这杯汽水会慢慢从房间里吸收热量。',
        en: 'If heat is given off to the surroundings, the process is called [[exotherm]]. The water and the cup get warmer.\n\nIf heat is taken in from the surroundings, it is called [[endotherm]]. Here the heat comes from the water, so it gets colder. Afterwards the cup of sherbet slowly draws heat from the room.'
      }
    },
    {
      type: 'predict',
      sim: { st: 'harn', m: 20, mix: false, hide: true, locked: ['st', 'm', 'mix'] },
      text: {
        de: '10 g Harnstoff kühlen das Wasser von 20 °C auf 15 °C. Was ist bei 20 g Harnstoff in derselben Menge Wasser zu erwarten?',
        zh: '10 g 尿素使水从 20 °C 降到 15 °C。同样多的水加 20 g 尿素，会怎样？',
        en: '10 g of urea cool the water from 20 °C to 15 °C. What do you expect with 20 g of urea in the same amount of water?'
      },
      options: [
        { de: 'wieder 15 °C, der Stoff ist ja derselbe', zh: '还是 15 °C，因为物质相同', en: '15 °C again, because the substance is the same' },
        { de: 'wärmer als 15 °C', zh: '高于 15 °C', en: 'warmer than 15 °C' },
        { de: 'kälter als 15 °C, etwa 10 °C', zh: '低于 15 °C，约 10 °C', en: 'colder than 15 °C, about 10 °C' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { st: 'harn', m: 5, mix: false, reset: true, locked: [] },
      text: {
        de: 'Prüfe es mit 20 g Harnstoff. Finde danach eine Mischung, die über 60 °C heiß wird.',
        zh: '用 20 g 尿素检验一下。然后找出一种能超过 60 °C 的混合物。',
        en: 'Check it with 20 g of urea. Then find a mixture that gets hotter than 60 °C.'
      },
      goal: s => s.seen.includes('m:harn:20') && s.seen.includes('m:kalk:20'),
      done: {
        de: '20 g Harnstoff: 10 °C. 20 g Branntkalk: 66 °C! Die doppelte Menge setzt doppelt so viel Wärme um. Branntkalk ist ätzend und wird so heiß, dass man ihn zu Hause nicht verwenden darf.',
        zh: '20 g 尿素：10 °C。20 g 生石灰：66 °C！两倍的量，转移两倍的热量。生石灰有腐蚀性，又会变得这么烫，在家里不能使用。',
        en: '20 g of urea: 10 °C. 20 g of quicklime: 66 °C! Twice the amount transfers twice as much heat. Quicklime is corrosive and gets so hot that you must not use it at home.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'In einem Becher sinkt die Temperatur beim Mischen von 22 °C auf 9 °C, ohne dass man kühlt. Der Vorgang ist …',
            zh: '杯中混合时，没有外部冷却，温度从 22 °C 降到 9 °C。这个过程是……',
            en: 'In a cup the temperature falls from 22 °C to 9 °C on mixing, without any cooling. The process is …'
          },
          options: [
            { de: 'endotherm', zh: '吸热的', en: 'endothermic' },
            { de: 'exotherm', zh: '放热的', en: 'exothermic' },
            { de: 'ohne Energieumwandlung', zh: '没有能量转化', en: 'without any energy conversion' }
          ],
          answer: 0,
          explain: { de: 'Wärme wird aus dem Wasser aufgenommen, deshalb wird es kälter.', zh: '从水中吸收热量，所以水变冷。', en: 'Heat is taken in from the water, so it gets colder.' }
        },
        {
          q: { de: 'Welcher Vorgang ist exotherm?', zh: '哪个过程是放热的？', en: 'Which process is exothermic?' },
          options: [
            { de: 'Eis schmilzt.', zh: '冰融化。', en: 'Ice melts.' },
            { de: 'Harnstoff löst sich in Wasser.', zh: '尿素溶于水。', en: 'Urea dissolves in water.' },
            { de: 'Eine Kerze brennt.', zh: '蜡烛燃烧。', en: 'A candle burns.' }
          ],
          answer: 2,
          explain: {
            de: 'Verbrennungen geben Wärme ab. Eis und Harnstoff nehmen Wärme auf.',
            zh: '燃烧放出热量，冰和尿素吸收热量。',
            en: 'Combustion gives off heat. Ice and urea take heat in.'
          }
        },
        {
          q: { de: 'Woher nimmt ein Kühlpack, das man knickt, seine Kälte?', zh: '一折就变冷的冷敷袋，“冷”是从哪里来的？', en: 'Where does a cold pack that you squeeze get its cold from?' },
          options: [
            { de: 'In ihm war Eis versteckt.', zh: '里面藏着冰。', en: 'Ice was hidden in it.' },
            {
              de: 'Ein Salz löst sich und nimmt dabei Wärme aus der Umgebung auf.',
              zh: '一种盐溶解，同时从周围吸收热量。',
              en: 'A salt dissolves and takes in heat from its surroundings.'
            },
            { de: 'Durch das Knicken entsteht Kälte.', zh: '弯折产生了冷。', en: 'The squeezing produces cold.' }
          ],
          answer: 1,
          explain: {
            de: 'Kälte ist kein Stoff. Es fließt Wärme hinein, auch aus deiner Haut.',
            zh: '“冷”不是一种物质，而是热量流进袋里，其中也有来自你皮肤的。',
            en: 'Cold is not a substance. Heat flows in, also from your skin.'
          }
        }
      ]
    }
  ]
});
