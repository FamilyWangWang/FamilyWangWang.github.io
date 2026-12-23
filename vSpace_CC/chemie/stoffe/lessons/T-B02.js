/* T-B02 · Lösen und Löslichkeit / 溶解与溶解度 / Dissolving and solubility */
Lab.lesson({
  id: 'T-B02',
  requires: ['sims/solub.js', { src: 'sims/solub3d.js', module: true }],
  sim: () => Sims.solub3d({ sub: 'NaCl', subs: ['NaCl'], temp: 20 }),
  steps: [
    {
      type: 'explain',
      sim: { sub: 'NaCl', subs: ['NaCl'], temp: 20, m: 0, reset: true, locked: ['sub', 'add', 'temp'] },
      text: {
        de: 'Rührt man Salz in Wasser, verschwindet es – es löst sich. Wasser ist dabei das [[loesungsmittel]], das Salz der gelöste Stoff; zusammen bilden sie eine [[loesung]]. Im Teilchenmodell lösen sich die Salzteilchen aus dem Kristall und verteilen sich zwischen den Wasserteilchen.\n\nAber lässt sich beliebig viel Salz lösen? Im Becherglas sind 100 g Wasser von 20 °C.',
        zh: '把盐搅进水里，它就不见了——它溶解了。这里水是[[loesungsmittel]]，盐是溶质；两者一起构成[[loesung]]。用粒子模型来说，盐的粒子离开晶体，分散到水的粒子之间。\n\n但是，盐能无限地溶解下去吗？烧杯里有 100 g、20 °C 的水。',
        en: 'If you stir salt into water, it disappears – it dissolves. Water is the [[loesungsmittel]], the salt the dissolved substance; together they form a [[loesung]]. In the particle model the salt particles leave the crystal and spread out between the water particles.\n\nBut can any amount of salt be dissolved? The beaker holds 100 g of water at 20 °C.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['sub', 'temp'] },
      text: {
        de: 'Gib Salz in 10-g-Portionen zu, bis sich etwas nicht mehr auflöst.',
        zh: '每次加 10 g 盐，直到有一部分不再溶解。',
        en: 'Add salt in 10 g portions until some of it no longer dissolves.'
      },
      goal: s => s.seen.includes('sat|NaCl'),
      done: {
        de: 'Bei 20 °C lösen sich in 100 g Wasser höchstens 35,9 g Kochsalz. Mehr bleibt als Bodensatz liegen; die Lösung ist [[gesaettigt]]. Diese Höchstmenge heißt [[loeslichkeit]] – eine weitere Stoffeigenschaft.',
        zh: '20 °C 时，100 g 水中最多能溶解 35.9 g 食盐。多出来的会沉在底部；这时溶液是[[gesaettigt]]的。这个最大量叫[[loeslichkeit]]——又是一种物质的性质。',
        en: 'At 20 °C at most 35.9 g of table salt dissolve in 100 g of water. Anything more stays at the bottom; the solution is [[gesaettigt]]. This maximum amount is called [[loeslichkeit]] – another property of substances.'
      }
    },
    {
      type: 'predict',
      sim: { temp: 20, m: 40, locked: ['sub', 'add', 'temp'] },
      text: {
        de: 'Jetzt liegen 40 g Salz im Wasser, 4,1 g davon ungelöst. Man erhitzt auf 80 °C. Was passiert mit dem Bodensatz?',
        zh: '现在水中有 40 g 盐，其中 4.1 g 没有溶解。把它加热到 80 °C，沉在底部的盐会怎样？',
        en: 'Now there are 40 g of salt in the water, 4.1 g of it undissolved. It is heated to 80 °C. What happens to the undissolved salt?'
      },
      options: [
        { de: 'Er löst sich vollständig auf.', zh: '全部溶解。', en: 'It dissolves completely.' },
        { de: 'Es löst sich nur wenig mehr; ein Rest bleibt liegen.', zh: '只多溶解了一点点，还剩一些。', en: 'Only a little more dissolves; some is left.' },
        { de: 'Es wird mehr Bodensatz.', zh: '沉淀变得更多。', en: 'There is more undissolved salt.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['sub', 'add'] },
      text: {
        de: 'Erhitze auf 80 °C oder mehr.',
        zh: '加热到 80 °C 或更高。',
        en: 'Heat to 80 °C or more.'
      },
      goal: s => s.seen.includes('hot|NaCl'),
      done: {
        de: 'Bei 80 °C lösen sich 38,0 g, bei 100 °C 39,2 g – kaum mehr als bei 20 °C. Die Löslichkeit von Kochsalz hängt nur wenig von der Temperatur ab.',
        zh: '80 °C 时能溶解 38.0 g，100 °C 时 39.2 g——比 20 °C 时多不了多少。食盐的溶解度受温度影响很小。',
        en: 'At 80 °C 38.0 g dissolve, at 100 °C 39.2 g – hardly more than at 20 °C. The solubility of table salt depends only a little on temperature.'
      }
    },
    {
      type: 'task',
      sim: { sub: 'KNO3', subs: ['NaCl', 'KNO3'], temp: 20, m: 0, reset: true, locked: ['sub'] },
      text: {
        de: 'Ganz anders ist Kaliumnitrat (ein Dünger). Gib bei 20 °C 60 g davon ins Wasser – und erwärme dann so weit, dass sich alles löst.',
        zh: '硝酸钾（一种肥料）就完全不同了。在 20 °C 时往水里加 60 g——然后加热，直到全部溶解。',
        en: 'Potassium nitrate (a fertiliser) is quite different. At 20 °C put 60 g of it into the water – then warm it until everything dissolves.'
      },
      goal: s => s.seen.includes('diss|KNO3'),
      done: {
        de: 'Bei 20 °C lösen sich nur 31,6 g, aber schon bei etwa 40 °C ist alles gelöst (Löslichkeit 63,9 g), bei 60 °C wären es sogar 110 g. Die Löslichkeit von Kaliumnitrat steigt stark mit der Temperatur – das zeigt die steile rote Kurve.',
        zh: '20 °C 时只能溶解 31.6 g，但大约 40 °C 时就全部溶解了（溶解度 63.9 g），60 °C 时甚至能溶解 110 g。硝酸钾的溶解度随温度升高而大幅增加——陡峭的红色曲线就说明了这一点。',
        en: 'At 20 °C only 31.6 g dissolve, but by about 40 °C everything has dissolved (solubility 63.9 g), at 60 °C it would even be 110 g. The solubility of potassium nitrate rises steeply with temperature – as the steep red curve shows.'
      }
    },
    {
      type: 'task',
      sim: { temp: 50, m: 60, reset: true, locked: ['sub', 'add'] },
      text: {
        de: 'Die Lösung hat jetzt 50 °C, alles ist gelöst. Lass sie wieder auf 20 °C abkühlen.',
        zh: '溶液现在是 50 °C，全部都溶解了。让它重新冷却到 20 °C。',
        en: 'The solution is now at 50 °C, everything is dissolved. Let it cool back down to 20 °C.'
      },
      goal: s => s.seen.includes('cryst|KNO3'),
      done: {
        de: 'Beim Abkühlen kann das Wasser nicht mehr alles in Lösung halten: Kaliumnitrat kristallisiert aus (bei 20 °C wieder 28,4 g). So reinigt man Stoffe: heiß lösen, abkühlen lassen, die reinen Kristalle abfiltrieren ([[umkristallisieren]]).',
        zh: '冷却时，水不能再把全部硝酸钾溶解：硝酸钾结晶析出（20 °C 时又析出 28.4 g）。人们就是这样提纯物质的：热溶解、冷却、把纯净的晶体过滤出来（[[umkristallisieren]]）。',
        en: 'On cooling the water can no longer hold everything in solution: potassium nitrate crystallises out (28.4 g again at 20 °C). That is how substances are purified: dissolve hot, let it cool, filter off the pure crystals ([[umkristallisieren]]).'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Man gibt bei 20 °C 50 g Kochsalz in 100 g Wasser (Löslichkeit 35,9 g). Wie viel bleibt ungelöst?', zh: '20 °C 时把 50 g 食盐放入 100 g 水中（溶解度 35.9 g）。有多少不能溶解？', en: 'At 20 °C 50 g of table salt are put into 100 g of water (solubility 35.9 g). How much stays undissolved?' },
          options: [{ de: '0 g', zh: '0 g', en: '0 g' }, { de: '14,1 g', zh: '14.1 g', en: '14.1 g' }, { de: '35,9 g', zh: '35.9 g', en: '35.9 g' }],
          answer: 1,
          explain: { de: '50 g − 35,9 g = 14,1 g bleiben als Bodensatz; die Lösung ist gesättigt.', zh: '50 g − 35.9 g = 14.1 g 沉在底部；溶液是饱和的。', en: '50 g − 35.9 g = 14.1 g stay at the bottom; the solution is saturated.' }
        },
        {
          q: { de: 'Wie viel Kaliumnitrat kann man bei 60 °C in 200 g Wasser lösen (Löslichkeit 110 g pro 100 g Wasser)?', zh: '60 °C 时 200 g 水中能溶解多少硝酸钾（溶解度为每 100 g 水 110 g）？', en: 'How much potassium nitrate can be dissolved in 200 g of water at 60 °C (solubility 110 g per 100 g of water)?' },
          options: [{ de: '55 g', zh: '55 g', en: '55 g' }, { de: '110 g', zh: '110 g', en: '110 g' }, { de: '220 g', zh: '220 g', en: '220 g' }],
          answer: 2,
          explain: { de: 'Doppelt so viel Wasser löst doppelt so viel: 2 · 110 g = 220 g.', zh: '水的量加倍，能溶解的量也加倍：2 × 110 g = 220 g。', en: 'Twice as much water dissolves twice as much: 2 · 110 g = 220 g.' }
        },
        {
          q: { de: 'Bei welchem Stoff kann man durch Abkühlen einer heiß gesättigten Lösung am meisten Kristalle gewinnen?', zh: '把热的饱和溶液冷却，哪种物质能析出最多的晶体？', en: 'For which substance can you get the most crystals by cooling a solution saturated when hot?' },
          options: [{ de: 'Kochsalz', zh: '食盐', en: 'table salt' }, { de: 'Kaliumnitrat', zh: '硝酸钾', en: 'potassium nitrate' }, { de: 'bei beiden gleich viel', zh: '两者一样多', en: 'the same for both' }],
          answer: 1,
          explain: { de: 'Je steiler die Löslichkeitskurve, desto mehr kristallisiert beim Abkühlen aus. Bei Kochsalz ist die Kurve fast flach.', zh: '溶解度曲线越陡，冷却时析出的晶体就越多。食盐的曲线几乎是平的。', en: 'The steeper the solubility curve, the more crystallises on cooling. For table salt the curve is almost flat.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { subs: ['NaCl', 'KNO3', 'sugar'], locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[loesung]] = [[loesungsmittel]] + gelöster Stoff; die Teilchen des gelösten Stoffs verteilen sich zwischen den Lösungsmittelteilchen.</li><li>[[loeslichkeit]]: höchste Masse, die sich in 100 g Wasser löst; dann ist die Lösung [[gesaettigt]], der Rest bleibt als Bodensatz.</li><li>Die Löslichkeit hängt vom Stoff und von der Temperatur ab: bei Kochsalz kaum, bei Kaliumnitrat stark. Zucker ist sehr gut löslich (204 g bei 20 °C).</li><li>Beim Abkühlen kristallisiert gelöster Stoff aus – so kann man Stoffe reinigen ([[umkristallisieren]]).</li></ul>Hier kannst du auch Zucker ausprobieren.',
        zh: '**小结**\n\n<ul><li>[[loesung]] = [[loesungsmittel]] + 溶质；溶质的粒子分散在溶剂粒子之间。</li><li>[[loeslichkeit]]：100 g 水中最多能溶解的质量；达到时溶液是[[gesaettigt]]的，多余的沉在底部。</li><li>溶解度取决于物质和温度：食盐受温度影响很小，硝酸钾很大。蔗糖非常易溶（20 °C 时 204 g）。</li><li>冷却时溶质会结晶析出——可以用来提纯物质（[[umkristallisieren]]）。</li></ul>这里也可以试试蔗糖。',
        en: '**Summary**\n\n<ul><li>[[loesung]] = [[loesungsmittel]] + dissolved substance; the particles of the dissolved substance spread out between the solvent particles.</li><li>[[loeslichkeit]]: the largest mass that dissolves in 100 g of water; then the solution is [[gesaettigt]], the rest stays at the bottom.</li><li>Solubility depends on the substance and the temperature: hardly for table salt, strongly for potassium nitrate. Sugar is very soluble (204 g at 20 °C).</li><li>On cooling, dissolved substance crystallises out – a way to purify substances ([[umkristallisieren]]).</li></ul>Here you can also try sugar.'
      }
    }
  ]
});
