/* J-C01 · Energiepyramide / 能量金字塔 / The energy pyramid */
Lab.lesson({
  id: 'J-C01',
  requires: [{ src: 'sims/pyramide3d.js', module: true }],
  sim: () => Sims.pyramide3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'pyr', n: 1, eff: 10, reset: true, locked: ['n', 'eff'] },
      text: {
        de: 'Auf einer Wiese wächst Gras. Heuschrecken fressen das Gras, Frösche fressen Heuschrecken, und Störche fressen Frösche. So eine Reihe heißt [[nahrungskette]].\n\nMit der Nahrung wandert auch Energie weiter. Auf 1 m² Wiese speichert das Gras in einem Jahr etwa **10 000 kJ**. Die Grundfläche der grünen Platte steht für diese Energie.',
        zh: '草地上长着草。蝗虫吃草，青蛙吃蝗虫，鹳吃青蛙。这样的一串叫[[nahrungskette]]。\n\n能量也随着食物传下去。1 m² 草地上的草一年约储存 **10 000 kJ** 能量。绿色方块的底面积就代表这些能量。',
        en: 'Grass grows in a meadow. Grasshoppers eat the grass, frogs eat grasshoppers, and storks eat frogs. Such a row is called a [[nahrungskette]].\n\nEnergy travels along with the food. On 1 m² of meadow the grass stores about **10,000 kJ** in a year. The base area of the green slab stands for this energy.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'pyr', n: 1, eff: 10, hide: true, locked: ['n', 'eff'] },
      text: {
        de: 'Ein Teil der Energie im Gras steckt danach in neuen Heuschrecken. Wie viel kommt als Faustregel auf der nächsten Stufe an?',
        zh: '草中的一部分能量会变成新长出的蝗虫。按经验规律，大约有多少能到达下一级？',
        en: 'Part of the energy in the grass ends up in new grasshoppers. As a rule of thumb, how much arrives at the next level?'
      },
      options: [
        { de: 'fast alles', zh: '几乎全部', en: 'almost all' },
        { de: 'etwa die Hälfte', zh: '约一半', en: 'about half' },
        { de: 'nur etwa ein Zehntel', zh: '只有约十分之一', en: 'only about a tenth' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'pyr', n: 1, eff: 10, reset: true, locked: ['eff'] },
      text: {
        de: 'Baue die Pyramide Stufe für Stufe bis zu den Störchen auf. Lies die Energien ab.',
        zh: '一级一级地搭起金字塔，直到鹳。读出每级的能量。',
        en: 'Build the pyramid level by level up to the storks. Read off the energies.'
      },
      goal: s => [1, 2, 3, 4].every(n => s.seen.includes(`p:${n}:10`)),
      done: {
        de: '10 000 → 1000 → 100 → 10 kJ. Von der Energie im Gras kommt bei den Störchen nur ein Tausendstel an. Der oberste Block ist kaum noch zu sehen.',
        zh: '10 000 → 1000 → 100 → 10 kJ。草中的能量只有千分之一到达鹳。最上面的方块几乎看不见了。',
        en: '10,000 → 1000 → 100 → 10 kJ. Of the energy in the grass only a thousandth reaches the storks. The top block can hardly be seen.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'pyr', n: 3, eff: 10, hide: true, locked: ['n', 'eff'] },
      text: {
        de: 'Ein Zehntel ist nur ein Mittelwert. Angenommen, von jeder Stufe zur nächsten kommen 20 % statt 10 % an. Wie viel mehr Energie erreicht dann die Störche auf Stufe 4?',
        zh: '十分之一只是平均值。假设每级传给下一级的是 20 %，而不是 10 %。到达第 4 级鹳的能量会多多少？',
        en: 'A tenth is only an average. Suppose 20 % instead of 10 % arrive from each level to the next. How much more energy then reaches the storks on level 4?'
      },
      options: [
        { de: 'das Doppelte', zh: '2 倍', en: 'twice as much' },
        { de: 'das Achtfache', zh: '8 倍', en: 'eight times as much' },
        { de: 'das Vierfache', zh: '4 倍', en: 'four times as much' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'pyr', n: 4, eff: 10, reset: true, locked: ['n'] },
      text: { de: 'Prüfe es: Vergleiche 10 % und 20 % bei vier Stufen.', zh: '检验一下：四级时，比较 10 % 和 20 %。', en: 'Check it: compare 10 % and 20 % with four levels.' },
      goal: s => s.seen.includes('p:4:10') && s.seen.includes('p:4:20'),
      done: {
        de: '80 kJ statt 10 kJ. Der Faktor 2 wirkt bei jedem der drei Übergänge: 2 · 2 · 2 = 8.',
        zh: '80 kJ，而不是 10 kJ。三次传递每次都乘 2：2 · 2 · 2 = 8。',
        en: '80 kJ instead of 10 kJ. The factor 2 acts at each of the three transitions: 2 · 2 · 2 = 8.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'teller', kost: 'brot', reset: true, locked: [] },
      text: {
        de: 'Und auf deinem Teller? Vergleiche, wie viel Pflanzenenergie für dieselben 10 000 kJ Essen nötig ist: bei Brot, Rindfleisch und Hecht. Wir rechnen mit 10 % je Stufe.',
        zh: '那么你的盘子里呢？比较一下，同样 10 000 kJ 的食物需要多少植物能量：面包、牛肉和狗鱼。按每级 10 % 计算。',
        en: 'And on your plate? Compare how much plant energy is needed for the same 10,000 kJ of food: with bread, beef and pike. We calculate with 10 % per level.'
      },
      goal: s => ['brot', 'rind', 'hecht'].every(x => s.seen.includes('t:' + x)),
      done: {
        de: 'Beim Brot isst du die Pflanze direkt. Beim Rind liegt eine Stufe dazwischen, das kostet das Zehnfache. Ein Raubfisch wie der Hecht steht drei Stufen über den Algen: das Tausendfache.',
        zh: '吃面包，就是直接吃植物。牛肉中间隔了一级，需要 10 倍。像狗鱼这样的食肉鱼比藻类高三级，需要 1000 倍。',
        en: 'With bread you eat the plant directly. With beef there is one level in between, which costs ten times as much. A predatory fish like the pike stands three levels above the algae: a thousand times as much.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Wo bleibt der größte Teil der Energie, die eine Heuschrecke mit dem Gras frisst?',
            zh: '蝗虫吃草得到的能量，大部分去了哪里？',
            en: 'Where does most of the energy go that a grasshopper eats with the grass?'
          },
          options: [
            {
              de: 'Sie wird für das Leben verbraucht und als Wärme abgegeben, oder sie steckt im Kot.',
              zh: '用于维持生命并变成热，或留在粪便里。',
              en: 'It is used for living and given off as heat, or it is in the droppings.'
            },
            { de: 'Sie verschwindet spurlos.', zh: '凭空消失。', en: 'It disappears without a trace.' },
            { de: 'Sie wandert zurück in die Sonne.', zh: '回到太阳。', en: 'It goes back to the sun.' }
          ],
          answer: 0,
          explain: {
            de: 'Energie geht nie verloren. Nur kann der Frosch Wärme und Kot der Heuschrecke nicht fressen.',
            zh: '能量不会消失。只是青蛙吃不到蝗虫放出的热和排出的粪便。',
            en: 'Energy is never lost. But the frog cannot eat the grasshopper’s heat and droppings.'
          }
        },
        {
          q: {
            de: 'Auf einem Feld speichern Pflanzen 500 000 kJ. Wie viel kommt nach der 10-%-Regel in Tieren an, die Pflanzenfresser fressen?',
            zh: '一块地里的植物储存了 500 000 kJ。按 10 % 规律，吃“食草动物”的动物能得到多少？',
            en: 'In a field plants store 500,000 kJ. By the 10 % rule, how much ends up in animals that eat plant-eaters?'
          },
          options: [{ de: '50 000 kJ', zh: '50 000 kJ', en: '50,000 kJ' }, { de: '500 kJ', zh: '500 kJ', en: '500 kJ' }, { de: '5000 kJ', zh: '5000 kJ', en: '5000 kJ' }],
          answer: 2,
          explain: { de: 'Zwei Übergänge: 500 000 → 50 000 → 5000 kJ.', zh: '传递两次：500 000 → 50 000 → 5000 kJ。', en: 'Two transitions: 500,000 → 50,000 → 5000 kJ.' }
        },
        {
          q: {
            de: 'Warum haben Nahrungsketten an Land selten mehr als fünf Stufen?',
            zh: '陆地上的食物链为什么很少超过五级？',
            en: 'Why do food chains on land seldom have more than five levels?'
          },
          options: [
            { de: 'Weil große Tiere nicht gejagt werden dürfen.', zh: '因为大型动物不许猎杀。', en: 'Because large animals must not be hunted.' },
            { de: 'Weil für weitere Stufen zu wenig Energie übrig bleibt.', zh: '因为剩下的能量不够再供养更多级。', en: 'Because too little energy is left for further levels.' },
            { de: 'Weil es nicht mehr Tierarten gibt.', zh: '因为没有更多的动物种类。', en: 'Because there are no more animal species.' }
          ],
          answer: 1,
          explain: {
            de: 'Nach vier Übergängen ist nur noch ein Zehntausendstel da. Ein Tier müsste riesige Gebiete absuchen.',
            zh: '传递四次以后只剩万分之一，动物得在极大的范围里觅食。',
            en: 'After four transitions only a ten-thousandth is left. An animal would have to search huge areas.'
          }
        }
      ]
    }
  ]
});
