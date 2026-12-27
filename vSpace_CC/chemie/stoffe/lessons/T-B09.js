/* T-B09 · Kristalle züchten / 培养晶体 / Growing crystals */
Lab.lesson({
  id: 'T-B09',
  requires: [{ src: '../reaktion/sims/versuch8_3d.js', module: true }],
  sim: () => Sims.versuch8_3d({ mode: 'kristall' }),
  steps: [
    {
      type: 'explain',
      sim: { m: 10, temp: 20, kuehl: 'aus', keim: false, reset: true, locked: ['m', 'temp', 'kuehl', 'keim'] },
      text: {
        de: 'Alaun ist ein weißes Salz. Man kann daraus zu Hause große, klare Kristalle wachsen lassen.\n\nIm Glas sind 100 mL Wasser mit 10 g Alaun. Bei 20 °C löst sich alles. Das Diagramm zeigt, wie viel sich bei jeder Temperatur höchstens löst: die [[loeslichkeit]].',
        zh: '明矾是一种白色的盐，在家里就能用它培养出又大又透明的晶体。\n\n杯里有 100 mL 水和 10 g 明矾。20 °C 时全部溶解。图中画出了每个温度下最多能溶解多少，也就是[[loeslichkeit]]。',
        en: 'Alum is a white salt. At home you can grow large, clear crystals from it.\n\nThe glass holds 100 mL of water with 10 g of alum. At 20 °C all of it dissolves. The diagram shows how much dissolves at most at each temperature: the [[loeslichkeit]].'
      }
    },
    {
      type: 'task',
      sim: { m: 30, temp: 20, kuehl: 'aus', keim: false, reset: true, locked: ['m', 'kuehl', 'keim'] },
      text: {
        de: 'Jetzt sind 30 g Alaun im Glas. Finde die niedrigste der einstellbaren Temperaturen, bei der sich alles löst. Prüfe auch 10 °C weniger.',
        zh: '现在杯里有 30 g 明矾。在可选的温度中，找出能全部溶解的最低温度。也检查一下低 10 °C 时的情况。',
        en: 'Now there are 30 g of alum in the glass. Find the lowest temperature you can set at which all of it dissolves. Also check 10 °C less.'
      },
      goal: s => s.seen.includes('l:30:50:1') && s.seen.includes('l:30:40:0'),
      done: {
        de: 'Bei 40 °C lösen sich nur 25 g, 5 g bleiben am Boden. Bei 50 °C passen bis zu 37 g ins Wasser, also löst sich alles.',
        zh: '40 °C 时只能溶解 25 g，还有 5 g 沉在杯底。50 °C 时水里最多能溶 37 g，所以全部溶解。',
        en: 'At 40 °C only 25 g dissolve, 5 g stay at the bottom. At 50 °C up to 37 g fit into the water, so all of it dissolves.'
      }
    },
    {
      type: 'predict',
      sim: { m: 30, temp: 50, kuehl: 'aus', keim: false, hide: true, locked: ['m', 'temp', 'kuehl', 'keim'] },
      text: {
        de: '30 g Alaun sind bei 50 °C gelöst. Nun kühlt das Glas auf 20 °C ab. Bei 20 °C lösen sich höchstens 12 g. Wie viel Alaun wird wieder fest?',
        zh: '50 °C 时溶解了 30 g 明矾。现在把杯子冷却到 20 °C，这时最多只能溶解 12 g。有多少明矾重新变成固体？',
        en: '30 g of alum are dissolved at 50 °C. Now the glass cools to 20 °C. At 20 °C at most 12 g dissolve. How much alum becomes solid again?'
      },
      options: [
        { de: 'nichts, denn es ist ja schon gelöst', zh: '没有，因为已经溶解了', en: 'nothing, because it is already dissolved' },
        { de: '18 g', zh: '18 g', en: '18 g' },
        { de: 'alle 30 g', zh: '全部 30 g', en: 'all 30 g' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { m: 30, temp: 50, kuehl: 'aus', keim: false, reset: true, locked: ['m', 'temp', 'keim'] },
      text: {
        de: 'Kühle die Lösung einmal schnell und einmal langsam ab. Vergleiche die Kristalle.',
        zh: '把溶液分别快速和慢慢冷却一次，比较得到的晶体。',
        en: 'Cool the solution once quickly and once slowly. Compare the crystals.'
      },
      goal: s => s.seen.includes('k:schnell:0') && s.seen.includes('k:langsam:0'),
      done: {
        de: 'Beide Male werden 18 g fest. Schnell entstehen viele winzige Kristalle, langsam nur wenige, dafür größere.',
        zh: '两次都有 18 g 变成固体。冷却快时产生许多细小的晶体，慢时只有几颗，但更大。',
        en: 'Both times 18 g become solid. Quick cooling gives many tiny crystals, slow cooling only a few but larger ones.'
      }
    },
    {
      type: 'predict',
      sim: { m: 30, temp: 50, kuehl: 'aus', keim: false, hide: true, locked: ['m', 'temp', 'kuehl', 'keim'] },
      text: {
        de: 'Du willst **einen** möglichst großen Kristall. Was machst du?',
        zh: '你想得到**一颗**尽量大的晶体。该怎么做？',
        en: 'You want **one** crystal that is as large as possible. What do you do?'
      },
      options: [
        { de: 'das Glas ins Gefrierfach stellen', zh: '把杯子放进冷冻室', en: 'put the glass into the freezer' },
        { de: 'beim Abkühlen ständig umrühren', zh: '冷却时不停搅拌', en: 'keep stirring while it cools' },
        { de: 'einen kleinen Kristall hineinhängen und langsam abkühlen lassen', zh: '吊进一颗小晶体，慢慢冷却', en: 'hang a small crystal in it and let it cool slowly' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { m: 50, temp: 60, kuehl: 'aus', keim: false, reset: true, locked: ['m', 'temp'] },
      text: {
        de: 'Züchte den großen Kristall: Hänge einen [[impfkristall]] an den Faden und kühle passend ab.',
        zh: '培养大晶体：在线上吊一颗[[impfkristall]]，再用合适的方法冷却。',
        en: 'Grow the large crystal: hang a [[impfkristall]] on the thread and cool in the right way.'
      },
      goal: s => s.keim && s.kuehl === 'langsam',
      done: {
        de: 'Geschafft! Von den 50 g sind 38 g fest geworden, und zwar alle am selben Kristall. Er hat acht Flächen, ein Oktaeder.',
        zh: '成功了！50 g 中有 38 g 变成固体，而且全都长在同一颗晶体上。它有八个面，是正八面体。',
        en: 'Done! Of the 50 g, 38 g have become solid, all on the same crystal. It has eight faces, an octahedron.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wann heißt eine Lösung gesättigt?', zh: '什么时候说溶液是饱和的？', en: 'When is a solution called saturated?' },
          options: [
            { de: 'wenn sich bei dieser Temperatur nichts mehr davon löst', zh: '在这个温度下不能再溶解更多这种物质时', en: 'when no more of the substance dissolves at this temperature' },
            { de: 'wenn sie heiß ist', zh: '当它很热时', en: 'when it is hot' },
            { de: 'wenn sie farblos ist', zh: '当它无色时', en: 'when it is colourless' }
          ],
          answer: 0,
          explain: { de: 'Gibt man mehr hinein, bleibt es am Boden liegen.', zh: '再加入的就会沉在底部。', en: 'If you add more, it stays at the bottom.' }
        },
        {
          q: {
            de: 'Bei 60 °C sind 40 g Alaun in 100 mL Wasser gelöst. Bei 30 °C lösen sich höchstens 17 g. Wie viel kristallisiert beim Abkühlen auf 30 °C aus?',
            zh: '60 °C 时 100 mL 水中溶解了 40 g 明矾。30 °C 时最多溶解 17 g。冷却到 30 °C 时结晶出多少？',
            en: 'At 60 °C 40 g of alum are dissolved in 100 mL of water. At 30 °C at most 17 g dissolve. How much crystallises on cooling to 30 °C?'
          },
          options: [{ de: '17 g', zh: '17 g', en: '17 g' }, { de: '57 g', zh: '57 g', en: '57 g' }, { de: '23 g', zh: '23 g', en: '23 g' }],
          answer: 2,
          explain: { de: '40 g − 17 g = 23 g.', zh: '40 g − 17 g = 23 g。', en: '40 g − 17 g = 23 g.' }
        },
        {
          q: { de: 'Warum werden die Kristalle beim schnellen Abkühlen klein?', zh: '为什么快速冷却时晶体很小？', en: 'Why are the crystals small when you cool quickly?' },
          options: [
            { de: 'weil weniger Alaun fest wird', zh: '因为变成固体的明矾更少', en: 'because less alum becomes solid' },
            { de: 'weil an sehr vielen Stellen gleichzeitig Kristalle beginnen', zh: '因为在许多地方同时开始结晶', en: 'because crystals start in very many places at once' },
            { de: 'weil Kälte die Teilchen schrumpfen lässt', zh: '因为寒冷使粒子缩小', en: 'because cold makes the particles shrink' }
          ],
          answer: 1,
          explain: { de: 'Das feste Alaun verteilt sich dann auf sehr viele Kristalle.', zh: '固体明矾就分散到了许许多多的晶体上。', en: 'The solid alum is then shared among very many crystals.' }
        }
      ]
    }
  ]
});
