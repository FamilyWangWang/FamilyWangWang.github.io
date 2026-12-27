/* L-C04 · Meiose / 减数分裂 / Meiosis */
Lab.lesson({
  id: 'L-C04',
  requires: [{ src: 'sims/teilung3d.js', module: true }],
  sim: () => Sims.teilung3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { art: 'meiose', p: 0, o: 0, reset: true, locked: ['p', 'o'] },
      text: {
        de: 'Du hast 46 [[chromosom]]en: 23 von deiner Mutter und 23 von deinem Vater. Je zwei davon passen zusammen und bilden ein Paar.\n\nEi- und Spermienzelle verschmelzen bei der Befruchtung. Hätte jede davon 46 Chromosomen, wären es beim Kind schon 92 und bei den Enkeln 184. Deshalb entstehen [[keimzelle]]n durch eine besondere Teilung, die [[meiose]]. Unsere Modellzelle hat wieder 2 Paare, also 4 Chromosomen.',
        zh: '你有 46 条[[chromosom]]：23 条来自母亲，23 条来自父亲。它们两两配成对。\n\n受精时，卵细胞和精子融合。如果它们各有 46 条染色体，孩子就会有 92 条，孙辈就有 184 条。所以[[keimzelle]]是通过一种特殊的分裂产生的，叫[[meiose]]。我们的模型细胞仍然有 2 对，也就是 4 条染色体。',
        en: 'You have 46 [[chromosom]]s: 23 from your mother and 23 from your father. Two at a time match and form a pair.\n\nAt fertilisation an egg cell and a sperm cell fuse. If each of them had 46 chromosomes, the child would already have 92 and the grandchildren 184. That is why [[keimzelle|germ cells]] are formed by a special division, [[meiose]]. Our model cell again has 2 pairs, that is 4 chromosomes.'
      }
    },
    {
      type: 'predict',
      sim: { art: 'meiose', p: 0, o: 0, hide: true, locked: ['p', 'o'] },
      text: {
        de: 'Die Modellzelle hat 4 Chromosomen in 2 Paaren. Welche Ausstattung braucht eine Keimzelle, damit das Kind später wieder 2 vollständige Paare hat?',
        zh: '模型细胞有 4 条染色体，组成 2 对。生殖细胞应该有哪些染色体，孩子以后才会又有完整的 2 对？',
        en: 'The model cell has 4 chromosomes in 2 pairs. What does a germ cell need so that the child will again have 2 complete pairs later?'
      },
      options: [
        { de: 'irgendwelche 2 Chromosomen', zh: '随便 2 条染色体', en: 'any 2 chromosomes' },
        { de: 'alle 4 Chromosomen', zh: '全部 4 条染色体', en: 'all 4 chromosomes' },
        { de: 'von jedem Paar genau 1 Chromosom', zh: '每一对中正好 1 条', en: 'exactly 1 chromosome of each pair' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { art: 'meiose', p: 0, o: 0, reset: true, locked: ['o'] },
      text: {
        de: 'Führe die Zelle durch beide Teilungen bis 100 %. Achte darauf, was sich bei der ersten und was sich bei der zweiten trennt.',
        zh: '让细胞完成两次分裂，直到 100 %。注意第一次分开的是什么，第二次分开的是什么。',
        en: 'Take the cell through both divisions up to 100 %. Watch what separates in the first and what in the second.'
      },
      goal: s => ['reihe1', 'trenn1', 'reihe2', 'trenn2', 'vier'].every(x => s.seen.includes('e:' + x)) && s.p === 100,
      done: {
        de: 'Erste Teilung: Die **Paare** trennen sich, ganze X-Chromosomen wandern. Zweite Teilung: Die **Chromatiden** trennen sich wie bei der Mitose. Aus 1 Zelle mit 4 Chromosomen sind 4 Zellen mit je 2 geworden.',
        zh: '第一次分裂：**成对的染色体**分开，移动的是完整的 X。第二次分裂：**染色单体**分开，和有丝分裂一样。1 个有 4 条染色体的细胞变成了 4 个细胞，各有 2 条。',
        en: 'First division: the **pairs** separate, whole X-shaped chromosomes move. Second division: the **chromatids** separate as in mitosis. 1 cell with 4 chromosomes has become 4 cells with 2 each.'
      }
    },
    {
      type: 'predict',
      sim: { art: 'meiose', p: 30, o: 0, hide: true, locked: ['p', 'o'] },
      text: {
        de: 'Beim langen Paar liegt das rote Chromosom links. Beim kurzen Paar entscheidet der Zufall, ob links das rote oder das blaue liegt. Was folgt daraus für die Keimzellen?',
        zh: '长的一对中，红色染色体在左边。短的一对，左边是红色还是蓝色由偶然决定。这对生殖细胞意味着什么？',
        en: 'In the long pair the red chromosome is on the left. In the short pair chance decides whether the red or the blue one is on the left. What follows for the germ cells?'
      },
      options: [
        { de: 'Nichts, die Keimzellen sind immer gleich.', zh: '没有影响，生殖细胞总是一样的。', en: 'Nothing, the germ cells are always the same.' },
        {
          de: 'Es entstehen verschiedene Mischungen aus mütterlichen und väterlichen Chromosomen.',
          zh: '会产生母亲和父亲染色体的不同组合。',
          en: 'Different mixtures of maternal and paternal chromosomes are formed.'
        },
        { de: 'Manche Keimzellen bekommen 3 Chromosomen, andere nur 1.', zh: '有的生殖细胞得到 3 条染色体，有的只有 1 条。', en: 'Some germ cells get 3 chromosomes, others only 1.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { art: 'meiose', p: 100, o: 0, reset: true, locked: [] },
      text: {
        de: 'Lass das kurze Paar einmal so und einmal andersherum liegen. Vergleiche die fertigen Keimzellen bei 100 %.',
        zh: '让短的一对先这样放，再反过来放。比较 100 % 时形成的生殖细胞。',
        en: 'Let the short pair lie one way and then the other way round. Compare the finished germ cells at 100 %.'
      },
      goal: s => s.seen.includes('k:0') && s.seen.includes('k:1'),
      done: {
        de: 'Es gibt vier Sorten: rot-rot, blau-blau, rot-blau und blau-rot. Bei 2 Paaren sind das 2 · 2 = 4. Beim Menschen mit 23 Paaren sind es 2²³, also über 8 Millionen verschiedene Keimzellen.',
        zh: '一共有四种：红红、蓝蓝、红蓝、蓝红。2 对染色体就有 2 · 2 = 4 种。人有 23 对，就有 2²³ 种，也就是 800 多万种不同的生殖细胞。',
        en: 'There are four kinds: red-red, blue-blue, red-blue and blue-red. With 2 pairs that is 2 · 2 = 4. In humans with 23 pairs it is 2²³, so more than 8 million different germ cells.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was trennt sich bei der ersten Teilung der Meiose?', zh: '减数第一次分裂时，什么分开？', en: 'What separates in the first division of meiosis?' },
          options: [
            { de: 'die beiden Chromosomen jedes Paares', zh: '每一对的两条染色体', en: 'the two chromosomes of each pair' },
            { de: 'die beiden Chromatiden jedes Chromosoms', zh: '每条染色体的两条染色单体', en: 'the two chromatids of each chromosome' },
            { de: 'die beiden Stränge der DNA', zh: 'DNA 的两条链', en: 'the two strands of the DNA' }
          ],
          answer: 0,
          explain: {
            de: 'Dadurch halbiert sich die Zahl der Chromosomen. Die Chromatiden folgen erst bei der zweiten Teilung.',
            zh: '染色体数目因此减半。染色单体到第二次分裂才分开。',
            en: 'This halves the number of chromosomes. The chromatids follow only in the second division.'
          }
        },
        {
          q: {
            de: 'Eine Taufliege hat 8 Chromosomen in ihren Körperzellen. Wie viele hat ihre Eizelle?',
            zh: '果蝇的体细胞有 8 条染色体。它的卵细胞有多少条？',
            en: 'A fruit fly has 8 chromosomes in its body cells. How many does its egg cell have?'
          },
          options: [{ de: '8', zh: '8', en: '8' }, { de: '16', zh: '16', en: '16' }, { de: '4', zh: '4', en: '4' }],
          answer: 2,
          explain: { de: 'Von jedem der 4 Paare kommt genau eines in die Eizelle.', zh: '4 对中每一对正好有一条进入卵细胞。', en: 'Exactly one of each of the 4 pairs gets into the egg cell.' }
        },
        {
          q: {
            de: 'Warum sehen Geschwister, die keine eineiigen Zwillinge sind, verschieden aus?',
            zh: '不是同卵双胞胎的兄弟姐妹，为什么长得不一样？',
            en: 'Why do brothers and sisters who are not identical twins look different?'
          },
          options: [
            {
              de: 'Weil jedes Kind nur von einem Elternteil Chromosomen bekommt.',
              zh: '因为每个孩子只从父母中的一方得到染色体。',
              en: 'Because each child gets chromosomes from only one parent.'
            },
            {
              de: 'Weil jede Eizelle und jede Spermienzelle eine andere Mischung enthält.',
              zh: '因为每个卵细胞和每个精子里的组合都不同。',
              en: 'Because each egg cell and each sperm cell contains a different mixture.'
            },
            { de: 'Weil sich die Zahl der Chromosomen bei jedem Kind ändert.', zh: '因为每个孩子的染色体数目不同。', en: 'Because the number of chromosomes changes with each child.' }
          ],
          answer: 1,
          explain: {
            de: 'Die Eltern geben jedes Mal eine neue Auswahl weiter. Die Zahl bleibt immer gleich.',
            zh: '父母每次传递的组合都不同，数目却始终一样。',
            en: 'The parents pass on a new selection each time. The number always stays the same.'
          }
        }
      ]
    }
  ]
});
