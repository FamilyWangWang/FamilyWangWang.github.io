/* J-B19 · Wurzel, Stängel, Blatt oder Frucht? Gemüse aufschneiden / 根、茎、叶还是果实？切开蔬菜看一看 / Root, stem, leaf or fruit? Cutting vegetables open */
Lab.lesson({
  id: 'J-B19',
  requires: [{ src: 'sims/schnitt3d.js', module: true }],
  sim: () => Sims.schnitt3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'schnitt', org: 'stamm', farbe: false, reset: true, locked: ['farbe', 'was', 'auf', 'tipp'] },
      text: {
        de: 'Pflanzen leiten Wasser und Zucker in feinen Röhren. Sie liegen in Bündeln zusammen, den **Leitbündeln**.\n\nWo diese Bündel liegen, verrät den Pflanzenteil. Schneide eine Wurzel, einen Sonnenblumenstängel und einen Maisstängel quer durch und vergleiche.',
        zh: '植物用细管输送水和糖。这些管子聚成束，叫**维管束**。\n\n维管束的位置能告诉你这是植物的哪一部分。把根、向日葵茎和玉米茎横着切开，比较一下。',
        en: 'Plants carry water and sugar in fine tubes. They lie together in bundles, the **vascular bundles**.\n\nWhere these bundles lie reveals the part of the plant. Cut a root, a sunflower stem and a maize stem across and compare.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'schnitt', org: 'stamm', farbe: false, reset: true, locked: ['farbe', 'was', 'auf', 'tipp'] },
      text: { de: 'Sieh dir **alle drei** Querschnitte an.', zh: '看一看**三种**横切面。', en: 'Look at **all three** cross-sections.' },
      goal: s => ['wurzel', 'stamm', 'mais'].every(o => s.seen.includes('s:' + o)),
      done: {
        de: 'Wurzel: ein Strang in der **Mitte**. Sonnenblume: Bündel in einem **Ring**. Mais: Bündel **verstreut**. Ring und Streuung unterscheiden die zwei großen Gruppen der Blütenpflanzen.',
        zh: '根：一束在**中央**。向日葵：维管束排成**一圈**。玉米：维管束**散布**。成圈还是散布，区分了开花植物的两大类。',
        en: 'Root: one strand in the **centre**. Sunflower: bundles in a **ring**. Maize: bundles **scattered**. Ring and scatter distinguish the two large groups of flowering plants.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schnitt', org: 'stamm', farbe: false, hide: true, reset: true, locked: ['org', 'farbe', 'was', 'auf', 'tipp'] },
      text: {
        de: 'Ein Sonnenblumenstängel steht drei Stunden in **rot gefärbtem Wasser**. Dann schneidest du ihn oben quer durch. Was ist rot?',
        zh: '向日葵茎在**染红的水**里放了三小时，然后你在上部横切。哪里是红的？',
        en: 'A sunflower stem stands in **red-dyed water** for three hours. Then you cut it across near the top. What is red?'
      },
      options: [
        { de: 'die ganze Schnittfläche', zh: '整个切面', en: 'the whole cut surface' },
        { de: 'nur kleine Punkte im Ring', zh: '只有一圈小点', en: 'only small dots in the ring' },
        { de: 'nur die grüne Haut außen', zh: '只有外面的绿皮', en: 'only the green skin outside' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'schnitt', org: 'stamm', farbe: false, reset: true, locked: ['was', 'auf', 'tipp'] },
      text: { de: 'Stelle Sonnenblume, Mais **und** Wurzel ins gefärbte Wasser.', zh: '把向日葵、玉米**和**根都放进染色的水里。', en: 'Put sunflower, maize **and** root into dyed water.' },
      goal: s => ['wurzel', 'stamm', 'mais'].every(o => s.seen.includes('f:' + o)),
      done: {
        de: 'Rot sind nur die **Wasserbahnen** in den Bündeln. Der andere Teil des Bündels leitet Zucker aus den Blättern, er bleibt hell.',
        zh: '只有维管束里的**导水通道**是红的。维管束的另一部分输送叶子制造的糖，仍然是浅色的。',
        en: 'Only the **water vessels** in the bundles are red. The other part of the bundle carries sugar from the leaves, it stays pale.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'markt', was: 'karotte', auf: false, tipp: '', reset: true, locked: ['org', 'farbe', 'was'] },
      text: {
        de: 'Auf zum Markt! Schneide die **Karotte** auf und entscheide: Welcher Pflanzenteil ist sie?',
        zh: '去市场！切开**胡萝卜**，判断它是植物的哪一部分。',
        en: 'Off to the market! Cut the **carrot** open and decide: which part of the plant is it?'
      },
      goal: s => s.seen.includes('ok:karotte'),
      done: {
        de: 'Eine **Wurzel**: Der helle Kern in der Mitte ist ihr Leitungsstrang, außen sitzen dünne Seitenwurzeln.',
        zh: '是**根**：中间浅色的芯就是它的输导束，外面还长着细细的侧根。',
        en: 'A **root**: the pale core in the middle is its strand of vessels, thin side roots sit on the outside.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'markt', was: 'kartoffel', auf: false, tipp: '', reset: true, locked: ['org', 'farbe', 'was', 'auf', 'tipp'] },
      text: {
        de: 'Die **Kartoffel** wächst unter der Erde. In ihren „Augen“ sitzen Knospen, aus denen Triebe wachsen. Was ist sie?',
        zh: '**土豆**长在地下。它的“芽眼”里有芽，能长出新枝。它是什么？',
        en: 'The **potato** grows underground. In its “eyes” sit buds from which shoots grow. What is it?'
      },
      options: [
        { de: 'eine Wurzel, sie wächst ja in der Erde', zh: '根，因为长在土里', en: 'a root, since it grows in the soil' },
        { de: 'eine Frucht, man kann sie essen', zh: '果实，因为可以吃', en: 'a fruit, since one can eat it' },
        { de: 'ein verdickter Stängel', zh: '变粗的茎', en: 'a thickened stem' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'markt', was: 'kartoffel', auf: false, tipp: '', reset: true, locked: ['org', 'farbe'] },
      text: {
        de: 'Bestimme jetzt **Kartoffel, Zwiebel und Kohlrabi**. Schneide sie auf und nutze die Merkmale.',
        zh: '现在判断**土豆、洋葱和苤蓝**。切开它们，利用特征。',
        en: 'Now identify **potato, onion and kohlrabi**. Cut them open and use the features.'
      },
      goal: s => ['kartoffel', 'zwiebel', 'kohlrabi'].every(w => s.seen.includes('ok:' + w)),
      done: {
        de: 'Kartoffel und Kohlrabi sind **Stängel**: Nur Stängel tragen Knospen und Blätter. Die Schalen der Zwiebel sind dicke **Blätter** voller Vorräte.',
        zh: '土豆和苤蓝是**茎**：只有茎上才长芽和叶。洋葱的鳞片是装满养分的肥厚的**叶**。',
        en: 'Potato and kohlrabi are **stems**: only stems bear buds and leaves. The scales of the onion are thick **leaves** full of stores.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'markt', was: 'tomate', auf: false, tipp: '', reset: true, locked: ['org', 'farbe'] },
      text: {
        de: 'Und **Tomate und Gurke**? Im Laden heißen sie Gemüse. Was sagt die Biologie?',
        zh: '那么**番茄和黄瓜**呢？商店里叫蔬菜。生物学怎么说？',
        en: 'And **tomato and cucumber**? In the shop they are called vegetables. What does biology say?'
      },
      goal: s => ['tomate', 'gurke'].every(w => s.seen.includes('ok:' + w)),
      done: {
        de: 'Beides sind **Früchte**. Eine Frucht entsteht aus einer Blüte und enthält Samen. „Gemüse“ ist ein Wort aus der Küche, kein Pflanzenteil.',
        zh: '都是**果实**。果实由花发育而来，里面有种子。“蔬菜”是厨房用语，不是植物的一部分。',
        en: 'Both are **fruits**. A fruit develops from a flower and contains seeds. “Vegetable” is a word from the kitchen, not a part of the plant.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Du bekommst ein unbekanntes Stück Pflanze. Der Querschnitt zeigt viele Bündel, die überall verstreut liegen. Was ist es?',
            zh: '给你一段不认识的植物，横切面上维管束散布各处。它是什么？',
            en: 'You get an unknown piece of plant. The cross-section shows many bundles scattered everywhere. What is it?'
          },
          options: [
            { de: 'ein Stängel wie beim Mais', zh: '像玉米那样的茎', en: 'a stem as in maize' },
            { de: 'eine Wurzel wie bei der Karotte', zh: '像胡萝卜那样的根', en: 'a root as in the carrot' },
            { de: 'ein Stängel wie bei der Sonnenblume', zh: '像向日葵那样的茎', en: 'a stem as in the sunflower' }
          ],
          answer: 0,
          explain: {
            de: 'Verstreute Bündel sind typisch für Gräser und ihre Verwandten.',
            zh: '散布的维管束是禾草类及其近亲的特征。',
            en: 'Scattered bundles are typical of grasses and their relatives.'
          }
        },
        {
          q: { de: 'Woran erkennt man sicher, dass die Paprika eine Frucht ist?', zh: '凭什么能肯定甜椒是果实？', en: 'How can one tell for certain that the pepper is a fruit?' },
          options: [
            { de: 'Sie ist rot.', zh: '它是红的。', en: 'It is red.' },
            { de: 'Sie enthält Samen und wächst aus einer Blüte.', zh: '它有种子，由花长成。', en: 'It contains seeds and grows from a flower.' },
            { de: 'Sie schmeckt süß.', zh: '它是甜的。', en: 'It tastes sweet.' }
          ],
          answer: 1,
          explain: { de: 'Farbe und Geschmack sind keine sicheren Merkmale.', zh: '颜色和味道都不是可靠的特征。', en: 'Colour and taste are not reliable features.' }
        },
        {
          q: {
            de: 'Die Süßkartoffel hat keine Augen mit Knospen, sondern dünne Seitenwurzeln. Was ist sie?',
            zh: '红薯没有带芽的芽眼，而是长着细细的侧根。它是什么？',
            en: 'The sweet potato has no eyes with buds but thin side roots. What is it?'
          },
          options: [
            { de: 'ein Stängel wie die Kartoffel', zh: '像土豆一样的茎', en: 'a stem like the potato' },
            { de: 'ein Blatt', zh: '叶', en: 'a leaf' },
            { de: 'eine Wurzel', zh: '根', en: 'a root' }
          ],
          answer: 2,
          explain: { de: 'Der Name täuscht, die Merkmale nicht.', zh: '名字会骗人，特征不会。', en: 'The name misleads, the features do not.' }
        }
      ]
    }
  ]
});
