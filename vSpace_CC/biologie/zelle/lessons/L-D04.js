/* L-D04 · Gendrift / 遗传漂变 / Genetic drift */
Lab.lesson({
  id: 'L-D04',
  requires: [{ src: 'sims/drift3d.js', module: true }],
  sim: () => Sims.drift3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'drift', n: 10, gen: 0, wurf: 1, reset: true, locked: ['n', 'gen', 'neu'] },
      text: {
        de: 'Acht gleiche Inseln, auf jeder leben Käfer in zwei Farben. Am Anfang gehören je 50 % der Genkopien zur blauen und zur gelben Variante. Solche Varianten eines Gens heißen [[allel|Allele]].\n\n**Wichtig:** Keine Farbe hat einen Vorteil. Auslese gibt es hier nicht. Jede neue Generation erhält ihre Genkopien durch reinen Zufall aus der vorigen, und die Zahl der Tiere bleibt gleich.\n\nZur Vereinfachung zeigt das Bild immer 20 Käfer je Insel. Ihre Farben geben die Anteile wieder.',
        zh: '八个相同的岛，每个岛上都有两种颜色的甲虫。开始时，蓝色和黄色变体各占基因拷贝的 50 %。同一基因的不同变体叫[[allel|等位基因]]。\n\n**重要：** 两种颜色都没有优势，这里没有自然选择。每一代的基因拷贝都完全随机地来自上一代，动物的数量保持不变。\n\n为了简化，图中每个岛总是画 20 只甲虫，颜色表示比例。',
        en: 'Eight identical islands, on each of them live beetles of two colours. At the start 50 % of the gene copies belong to the blue and 50 % to the yellow variant. Such variants of a gene are called [[allel|alleles]].\n\n**Important:** neither colour has an advantage. There is no selection here. Every new generation gets its gene copies from the previous one by pure chance, and the number of animals stays the same.\n\nTo keep it simple the picture always shows 20 beetles per island. Their colours show the shares.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'drift', n: 10, gen: 0, wurf: 1, hide: true, reset: true, locked: ['n', 'gen', 'neu'] },
      text: {
        de: 'Auf jeder Insel leben immer nur **10 Tiere**. Keine Farbe ist besser. Wie sieht es nach 60 Generationen auf den meisten Inseln aus?',
        zh: '每个岛上始终只有 **10 只动物**，哪种颜色都不占优势。60 代以后，大多数岛上会是什么样？',
        en: 'On each island there are always only **10 animals**. Neither colour is better. What is it like on most islands after 60 generations?'
      },
      options: [
        { de: 'ungefähr halb blau, halb gelb', zh: '大约一半蓝，一半黄', en: 'about half blue, half yellow' },
        { de: 'Nur eine Farbe ist übrig, mal Blau, mal Gelb.', zh: '只剩一种颜色，有的岛是蓝，有的岛是黄。', en: 'Only one colour is left, sometimes blue, sometimes yellow.' },
        { de: 'Auf allen Inseln hat dieselbe Farbe gewonnen.', zh: '所有岛上都是同一种颜色胜出。', en: 'The same colour has won on all islands.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'drift', n: 10, gen: 0, wurf: 1, reset: true, locked: ['n'] },
      text: {
        de: 'Lass 60 Generationen vergehen. Wiederhole das Ganze dann mindestens einmal mit neuem Zufall.',
        zh: '让 60 代过去，然后至少换一次随机结果，再看一遍。',
        en: 'Let 60 generations pass. Then repeat it at least once with a new random draw.'
      },
      goal: s => s.seen.includes('d:10') && s.seen.includes('wurf'),
      done: {
        de: 'Auf fast allen Inseln ist eine Variante ganz verschwunden, und zwar nicht überall dieselbe. Das ist [[gendrift]]: Evolution ohne Auslese, allein durch Zufall. Eine verlorene Variante kommt nicht von selbst zurück.',
        zh: '几乎所有岛上都有一种变体完全消失，而且各岛不一样。这就是[[gendrift]]：没有自然选择，单靠偶然造成的进化。消失的变体不会自己回来。',
        en: 'On almost all islands one variant has disappeared completely, and not the same one everywhere. This is [[gendrift]]: evolution without selection, by chance alone. A lost variant does not come back by itself.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'drift', n: 1000, gen: 0, wurf: 1, hide: true, reset: true, locked: ['n', 'gen', 'neu'] },
      text: {
        de: 'Nun leben auf jeder Insel **1000 Tiere**. Was erwartest du nach 60 Generationen?',
        zh: '现在每个岛上有 **1000 只动物**。60 代以后你预计会怎样？',
        en: 'Now **1000 animals** live on each island. What do you expect after 60 generations?'
      },
      options: [
        {
          de: 'Beide Farben sind noch da, meist nicht weit von der Hälfte entfernt.',
          zh: '两种颜色都还在，比例大多离一半不远。',
          en: 'Both colours are still there, mostly not far from one half.'
        },
        { de: 'Auch hier ist fast überall eine Farbe verschwunden.', zh: '这里也几乎处处都少了一种颜色。', en: 'Here too one colour has disappeared almost everywhere.' },
        { de: 'Der Anteil bleibt auf jeder Insel genau bei 50 %.', zh: '每个岛上的比例都正好保持 50 %。', en: 'The share stays exactly at 50 % on every island.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'drift', n: 1000, gen: 0, wurf: 1, reset: true },
      text: {
        de: 'Vergleiche 1000 und 100 Tiere je Insel, jeweils bis Generation 60.',
        zh: '比较每岛 1000 只和 100 只，都看到第 60 代。',
        en: 'Compare 1000 and 100 animals per island, each up to generation 60.'
      },
      goal: s => s.seen.includes('d:1000') && s.seen.includes('d:100'),
      done: {
        de: 'Je größer die Gruppe, desto schwächer wirkt der Zufall. Es ist wie beim Münzwurf: Bei 20 Würfen sind 14-mal Kopf nicht selten, bei 2000 Würfen wären 1400-mal Kopf praktisch unmöglich.',
        zh: '群体越大，偶然的影响越弱。就像抛硬币：抛 20 次有 14 次正面并不稀奇，抛 2000 次有 1400 次正面则几乎不可能。',
        en: 'The larger the group, the weaker the effect of chance. It is like tossing a coin: with 20 tosses, 14 heads are not rare; with 2000 tosses, 1400 heads would be practically impossible.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'engpass', rest: 500, wurf: 1, reset: true },
      text: {
        de: 'Eine Katastrophe trifft eine große Gruppe mit 8 Varianten eines Gens. Wer überlebt, ist Zufall. Vergleiche 500 und 4 Überlebende.',
        zh: '一场灾难袭击了一个大群体，其中某个基因有 8 种变体。谁能活下来纯属偶然。比较 500 只和 4 只幸存者。',
        en: 'A disaster hits a large group with 8 variants of a gene. Who survives is chance. Compare 500 and 4 survivors.'
      },
      goal: s => s.seen.includes('b:500') && s.seen.includes('b:4'),
      done: {
        de: 'Bei 500 bleiben alle 8 Varianten erhalten, bei 4 nur etwa die Hälfte. Auch wenn die Gruppe später wieder riesig wird, fehlen die verlorenen Varianten. Das heißt [[flaschenhals]].',
        zh: '500 只幸存时，8 种变体全部保留；4 只时只剩大约一半。即使群体后来又变得很大，失去的变体也不会回来。这叫[[flaschenhals]]。',
        en: 'With 500 all 8 variants are kept, with 4 only about half. Even if the group later becomes huge again, the lost variants are missing. This is called a [[flaschenhals]].'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Worin unterscheiden sich Gendrift und natürliche Auslese?', zh: '遗传漂变和自然选择有什么区别？', en: 'How do genetic drift and natural selection differ?' },
          options: [
            { de: 'Drift gibt es nur bei Pflanzen.', zh: '漂变只发生在植物中。', en: 'Drift occurs only in plants.' },
            {
              de: 'Bei der Drift entscheidet der Zufall, bei der Auslese der Vorteil in der Umwelt.',
              zh: '漂变由偶然决定，选择由在环境中的优势决定。',
              en: 'With drift chance decides, with selection the advantage in the environment.'
            },
            { de: 'Auslese wirkt nur in kleinen Gruppen.', zh: '选择只在小群体中起作用。', en: 'Selection works only in small groups.' }
          ],
          answer: 1,
          explain: {
            de: 'Drift passt Lebewesen nicht an. Sie kann sogar nützliche Varianten auslöschen.',
            zh: '漂变不会使生物适应环境，甚至可能消灭有用的变体。',
            en: 'Drift does not adapt living things. It can even wipe out useful variants.'
          }
        },
        {
          q: {
            de: 'In welcher Gruppe ändert sich der Anteil einer Variante ohne Vorteil am stärksten durch Zufall?',
            zh: '对一种没有优势的变体，在哪个群体中它的比例最容易因偶然而改变？',
            en: 'In which group does the share of a variant without an advantage change most by chance?'
          },
          options: [
            { de: 'in einer Gruppe mit 20 Tieren', zh: '20 只动物的群体', en: 'in a group of 20 animals' },
            { de: 'in einer Gruppe mit 2000 Tieren', zh: '2000 只动物的群体', en: 'in a group of 2000 animals' },
            { de: 'in einer Gruppe mit 2 Millionen Tieren', zh: '200 万只动物的群体', en: 'in a group of 2 million animals' }
          ],
          answer: 0,
          explain: { de: 'In kleinen Gruppen fällt jedes einzelne Tier ins Gewicht.', zh: '在小群体中，每只动物都举足轻重。', en: 'In small groups every single animal carries weight.' }
        },
        {
          q: {
            de: 'Eine bedrohte Art ist von 20 auf 5000 Tiere angewachsen. Ist ihre genetische Vielfalt damit wiederhergestellt?',
            zh: '一种濒危动物从 20 只增加到 5000 只。它的遗传多样性恢复了吗？',
            en: 'An endangered species has grown from 20 to 5000 animals. Has its genetic diversity been restored?'
          },
          options: [
            { de: 'Ja, Vielfalt hängt nur von der Zahl ab.', zh: '恢复了，多样性只取决于数量。', en: 'Yes, diversity depends only on the number.' },
            { de: 'Ja, spätestens nach zwei Generationen.', zh: '恢复了，最多两代就够。', en: 'Yes, after two generations at the latest.' },
            {
              de: 'Nein, verlorene Varianten entstehen nur sehr langsam durch Mutation neu.',
              zh: '没有，失去的变体只能靠突变非常缓慢地重新产生。',
              en: 'No, lost variants arise again only very slowly by mutation.'
            }
          ],
          answer: 2,
          explain: { de: 'Alle 5000 stammen von denselben 20 Tieren ab.', zh: '这 5000 只都是那 20 只的后代。', en: 'All 5000 descend from the same 20 animals.' }
        }
      ]
    }
  ]
});
