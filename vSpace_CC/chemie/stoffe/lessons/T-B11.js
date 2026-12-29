/* T-B11 · Fleck weg! Was Spülmittel mit Öl macht / 去掉污渍！洗洁精怎样对付油 / Out, stain! What detergent does to oil */
Lab.lesson({
  id: 'T-B11',
  requires: [{ src: 'sims/fleck3d.js', module: true }],
  sim: () => Sims.fleck3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { fleck: 'oel', mittel: 'wasser', T: 20, reset: true, locked: ['fleck', 'mittel', 'T'] },
      text: {
        de: 'Drei Flecken auf Baumwolle: **Salatöl**, **Kirschsaft** und **Ei**. Drei Mittel: nur Wasser, Wasser mit Spülmittel, Wasser mit einem Eiweiß spaltenden Enzym.\n\nLinks siehst du den Stoff, rechts seine Fasern stark vergrößert. Jede Probe wird 10 Minuten bewegt, danach wird gemessen, wie viel vom Fleck noch da ist.',
        zh: '棉布上有三种污渍：**色拉油**、**樱桃汁**和**鸡蛋**。三种办法：只用水、水加洗洁精、水加能分解蛋白质的酶。\n\n左边是布，右边是放大的纤维。每块布样晃动 10 分钟，然后测还剩多少污渍。',
        en: 'Three stains on cotton: **salad oil**, **cherry juice** and **egg**. Three agents: water only, water with washing-up liquid, water with a protein-splitting enzyme.\n\nOn the left you see the cloth, on the right its fibres greatly magnified. Each sample is moved for 10 minutes, then it is measured how much of the stain is still there.'
      }
    },
    {
      type: 'predict',
      sim: { fleck: 'oel', mittel: 'wasser', T: 20, hide: true, reset: true, locked: ['fleck', 'mittel', 'T'] },
      text: {
        de: 'Du wäschst den Ölfleck und den Kirschsaftfleck nur mit Wasser von 20 °C. Welcher geht besser heraus?',
        zh: '只用 20 °C 的水洗油渍和樱桃汁渍，哪个更容易洗掉？',
        en: 'You wash the oil stain and the cherry juice stain with nothing but water at 20 °C. Which comes out better?'
      },
      options: [
        { de: 'der Ölfleck', zh: '油渍', en: 'the oil stain' },
        { de: 'der Kirschsaftfleck', zh: '樱桃汁渍', en: 'the cherry juice stain' },
        { de: 'beide gleich gut', zh: '一样', en: 'both equally well' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { fleck: 'oel', mittel: 'wasser', T: 20, reset: true, locked: ['mittel', 'T'] },
      text: { de: 'Prüfe **alle drei** Flecken mit Wasser von 20 °C.', zh: '用 20 °C 的水检验**三种**污渍。', en: 'Test **all three** stains with water at 20 °C.' },
      goal: s => ['oel', 'saft', 'ei'].every(f => s.seen.includes(f + ':wasser:20')),
      done: {
        de: 'Vom Öl bleiben 95 %, vom Saft 30 %, vom Ei 60 %. Der Farbstoff im Saft ist **hydrophil**, Wasser nimmt ihn mit. Öl ist **hydrophob** und bleibt an der Faser.',
        zh: '油还剩 95 %，果汁 30 %，鸡蛋 60 %。果汁的色素是**亲水的**，会被水带走。油是**疏水的**，留在纤维上。',
        en: 'Of the oil 95 % remains, of the juice 30 %, of the egg 60 %. The dye in the juice is **hydrophilic**, water takes it along. Oil is **hydrophobic** and stays on the fibre.'
      }
    },
    {
      type: 'explain',
      sim: { fleck: 'oel', mittel: 'tensid', T: 40, reset: true, locked: ['fleck', 'mittel', 'T'] },
      text: {
        de: 'Spülmittel enthält **Tenside**. Ein Tensidteilchen hat zwei Enden: einen blauen **Kopf**, den Wasser anzieht, und einen langen **Schwanz**, der lieber im Öl steckt.\n\nVon allen Seiten bohren sich die Schwänze in einen Öltropfen. Außen zeigen nur noch Köpfe zum Wasser. So eine Kugel heißt **Mizelle**. Sie schwebt davon.',
        zh: '洗洁精里有**表面活性剂**。它的分子有两端：蓝色的**头**被水吸引，长长的**尾巴**喜欢待在油里。\n\n尾巴从四面八方插进油滴，外面只露出朝向水的头。这样的小球叫**胶束**，它会随水漂走。',
        en: 'Washing-up liquid contains **surfactants**. A surfactant particle has two ends: a blue **head** that water attracts, and a long **tail** that prefers to be in oil.\n\nFrom all sides the tails push into an oil droplet. On the outside only heads face the water. Such a ball is called a **micelle**. It floats away.'
      }
    },
    {
      type: 'task',
      sim: { fleck: 'oel', mittel: 'wasser', T: 20, reset: true, locked: ['fleck'] },
      text: {
        de: 'Finde heraus, womit der **Ölfleck** auf weniger als 10 % schrumpft.',
        zh: '找出办法，使**油渍**减到 10 % 以下。',
        en: 'Find out what makes the **oil stain** shrink to less than 10 %.'
      },
      goal: s => s.seen.includes('oel:tensid:60'),
      done: {
        de: 'Tensid und 60 °C: nur 8 % bleiben. Warmes Öl ist dünnflüssiger und löst sich leichter ab. Das Enzym hilft hier nicht, denn Öl enthält kein Eiweiß.',
        zh: '表面活性剂加 60 °C：只剩 8 %。热的油更稀，更容易脱落。酶在这里没用，因为油里没有蛋白质。',
        en: 'Surfactant and 60 °C: only 8 % remains. Warm oil is runnier and comes off more easily. The enzyme does not help here, because oil contains no protein.'
      }
    },
    {
      type: 'predict',
      sim: { fleck: 'ei', mittel: 'wasser', T: 40, hide: true, reset: true, locked: ['fleck', 'mittel', 'T'] },
      text: {
        de: 'Heiß wäscht besser, das hat beim Öl gestimmt. Was passiert mit dem **Eifleck**, wenn du ihn mit Wasser von 60 °C statt 40 °C wäschst?',
        zh: '越热洗得越干净，对油来说没错。那么**鸡蛋渍**用 60 °C 而不是 40 °C 的水洗，会怎样？',
        en: 'Hot washes better, that was right for the oil. What happens to the **egg stain** when you wash it with water at 60 °C instead of 40 °C?'
      },
      options: [
        { de: 'Er geht leichter heraus.', zh: '更容易洗掉。', en: 'It comes out more easily.' },
        { de: 'Es ändert sich nichts.', zh: '没有变化。', en: 'Nothing changes.' },
        { de: 'Er wird fest und bleibt fast ganz.', zh: '变硬，几乎全留下。', en: 'It sets and almost all of it stays.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { fleck: 'ei', mittel: 'wasser', T: 20, reset: true, locked: ['fleck'] },
      text: { de: 'Bekomme den **Eifleck** auf weniger als 10 %.', zh: '把**鸡蛋渍**减到 10 % 以下。', en: 'Get the **egg stain** below 10 %.' },
      goal: s => s.seen.includes('ei:enzym:40'),
      done: {
        de: 'Enzym bei 40 °C: nur 6 % bleiben. Es zerschneidet die langen Eiweißketten in kleine, lösliche Stücke. Bei 60 °C gerinnt das Ei wie in der Pfanne, und auch dieses Enzym wird zerstört.',
        zh: '40 °C 的酶：只剩 6 %。它把长长的蛋白质链剪成可溶的小段。到了 60 °C，鸡蛋像在煎锅里一样凝固，这种酶也被破坏了。',
        en: 'Enzyme at 40 °C: only 6 % remains. It cuts the long protein chains into small, soluble pieces. At 60 °C the egg sets as in a pan, and this enzyme too is destroyed.'
      }
    },
    {
      type: 'task',
      sim: { fleck: 'saft', mittel: 'wasser', T: 20, reset: true, locked: ['fleck', 'T'] },
      text: {
        de: 'Hilft das Enzym auch beim **Kirschsaft**? Vergleiche bei 20 °C alle drei Mittel.',
        zh: '酶对**樱桃汁**也有用吗？在 20 °C 下比较三种办法。',
        en: 'Does the enzyme help with **cherry juice** too? Compare all three agents at 20 °C.'
      },
      goal: s => ['wasser', 'tensid', 'enzym'].every(m => s.seen.includes('saft:' + m + ':20')),
      done: {
        de: 'Enzym und reines Wasser: beide 30 %. Es hilft also nicht. Ohne die Probe „nur Wasser“ hättest du geglaubt, das Enzym habe 70 % entfernt. Darum braucht jeder Versuch eine **Kontrolle**.',
        zh: '酶和纯水：都剩 30 %，说明酶没起作用。如果没有“只用水”这一组，你会以为是酶去掉了 70 %。所以每个实验都需要**对照**。',
        en: 'Enzyme and plain water: both 30 %. So it does not help. Without the sample “water only” you would have believed that the enzyme removed 70 %. That is why every experiment needs a **control**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welches Ende eines Tensidteilchens steckt im Öltropfen?', zh: '表面活性剂分子的哪一端插在油滴里？', en: 'Which end of a surfactant particle is inside the oil droplet?' },
          options: [
            { de: 'der hydrophobe Schwanz', zh: '疏水的尾', en: 'the hydrophobic tail' },
            { de: 'der hydrophile Kopf', zh: '亲水的头', en: 'the hydrophilic head' },
            { de: 'beide abwechselnd', zh: '两端轮流', en: 'both in turn' }
          ],
          answer: 0,
          explain: { de: 'Der Kopf zeigt nach außen zum Wasser.', zh: '头朝外，对着水。', en: 'The head points outwards to the water.' }
        },
        {
          q: {
            de: 'Blut enthält viel Eiweiß. Wie spült man einen frischen Blutfleck zuerst aus?',
            zh: '血里有很多蛋白质。新鲜的血迹应先怎样冲洗？',
            en: 'Blood contains much protein. How does one first rinse out a fresh blood stain?'
          },
          options: [
            { de: 'mit kochendem Wasser', zh: '用开水', en: 'with boiling water' },
            { de: 'mit kaltem Wasser', zh: '用冷水', en: 'with cold water' },
            { de: 'mit Öl', zh: '用油', en: 'with oil' }
          ],
          answer: 1,
          explain: { de: 'Hitze ließe das Eiweiß gerinnen.', zh: '加热会使蛋白质凝固。', en: 'Heat would make the protein set.' }
        },
        {
          q: {
            de: 'Du willst wissen, ob Waschmittel A besser ist als B. Was muss gleich sein?',
            zh: '你想知道洗涤剂 A 是否比 B 好。哪些条件必须相同？',
            en: 'You want to know whether detergent A is better than B. What has to be the same?'
          },
          options: [
            { de: 'nur die Farbe der Packung', zh: '只有包装颜色', en: 'only the colour of the packet' },
            { de: 'nichts, es kommt auf das Ergebnis an', zh: '什么都不用，看结果就行', en: 'nothing, only the result counts' },
            { de: 'Fleck, Stoff, Temperatur, Zeit und Menge', zh: '污渍、布料、温度、时间和用量', en: 'stain, cloth, temperature, time and amount' }
          ],
          answer: 2,
          explain: { de: 'Nur das Waschmittel darf sich unterscheiden.', zh: '只有洗涤剂可以不同。', en: 'Only the detergent may differ.' }
        }
      ]
    }
  ]
});
