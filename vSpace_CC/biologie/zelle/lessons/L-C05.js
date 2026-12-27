/* L-C05 · Vom Gen zum Protein / 从基因到蛋白质 / From gene to protein */
Lab.lesson({
  id: 'L-C05',
  requires: [{ src: 'sims/protein3d.js', module: true }],
  sim: () => Sims.protein3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'ab', n: 0, falsch: '', k: 0, mut: 'keine', reset: true, locked: ['bA', 'bU', 'bG', 'bC', 'neu'] },
      text: {
        de: 'Ein [[gen]] ist ein Abschnitt der DNA mit der Bauanleitung für ein [[protein]]. Proteine erledigen fast alles in dir: Sie tragen Sauerstoff, bauen Muskeln und verdauen Essen.\n\nDie DNA bleibt sicher im Zellkern. Gebaut wird aber draußen. Also schreibt die Zelle zuerst eine Kopie, die [[mrna]]. Ein Enzym läuft an der DNA entlang und setzt passende Bausteine an: **A–U**, **T–A**, **C–G**, **G–C**. In der mRNA steht **U** anstelle von T.',
        zh: '[[gen]]是 DNA 上的一段，含有制造某种[[protein]]的说明。蛋白质几乎包办了你体内的一切：运输氧气、构成肌肉、消化食物。\n\nDNA 安全地留在细胞核里，制造却在外面进行。所以细胞先抄写一份副本，叫[[mrna]]。一种酶沿着 DNA 移动，接上配对的碱基：**A–U**、**T–A**、**C–G**、**G–C**。在 mRNA 中，用 **U** 代替 T。',
        en: 'A [[gen]] is a section of the DNA with the building instructions for a [[protein]]. Proteins do almost everything in you: they carry oxygen, build muscles and digest food.\n\nThe DNA stays safely in the nucleus. But the building is done outside. So the cell first writes a copy, the [[mrna]]. An enzyme runs along the DNA and adds matching bases: **A–U**, **T–A**, **C–G**, **G–C**. In the mRNA there is **U** instead of T.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'ab', n: 0, falsch: '', k: 0, mut: 'keine', reset: true, locked: [] },
      text: {
        de: 'Schreibe die ersten neun Buchstaben des Gens ab. Es ist der Anfang der Anleitung für einen Teil des roten Blutfarbstoffs.',
        zh: '抄写这个基因的前九个字母。它是制造血红蛋白一部分的说明的开头。',
        en: 'Copy the first nine letters of the gene. It is the start of the instructions for a part of the red blood pigment.'
      },
      goal: s => s.seen.includes('ab'),
      done: {
        de: 'AUG GUG CAU. Je **drei** Buchstaben bilden ein Wort, ein [[codon]]. Jedes Codon steht für eine [[aminosaeure]], einen Baustein der Proteine.',
        zh: 'AUG GUG CAU。每**三个**字母组成一个“词”，叫[[codon]]。每个密码子代表一种[[aminosaeure]]，也就是组成蛋白质的小单位。',
        en: 'AUG GUG CAU. Every **three** letters form a word, a [[codon]]. Each codon stands for one [[aminosaeure]], a building block of proteins.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ueb', n: 9, falsch: '', k: 0, mut: 'keine', hide: true, reset: true, locked: ['mut', 'weiter', 'neu'] },
      text: {
        de: 'Es gibt 4 verschiedene Buchstaben und 20 verschiedene Aminosäuren. Warum reichen Wörter aus nur 2 Buchstaben nicht?',
        zh: '有 4 种字母，要表示 20 种氨基酸。为什么每个词只用 2 个字母不够？',
        en: 'There are 4 different letters and 20 different amino acids. Why are words of only 2 letters not enough?'
      },
      options: [
        { de: 'Mit 2 Buchstaben gibt es nur 8 Wörter.', zh: '2 个字母只能组成 8 个词。', en: 'With 2 letters there are only 8 words.' },
        { de: 'Mit 2 Buchstaben gibt es nur 16 Wörter.', zh: '2 个字母只能组成 16 个词。', en: 'With 2 letters there are only 16 words.' },
        { de: 'Zwei Buchstaben wären zu leicht zu verwechseln.', zh: '两个字母太容易混淆。', en: 'Two letters would be too easy to mix up.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'ueb', n: 9, falsch: '', k: 0, mut: 'keine', reset: true, locked: ['mut'] },
      text: {
        de: 'Die mRNA ist am [[ribosom]] angekommen, der Proteinfabrik. Lies alle acht Codons ab.',
        zh: 'mRNA 到达了[[ribosom]]，也就是蛋白质工厂。请读完全部八个密码子。',
        en: 'The mRNA has arrived at the [[ribosom]], the protein factory. Read all eight codons.'
      },
      goal: s => s.seen.includes('u:keine'),
      done: {
        de: 'Zu jedem Codon bringt ein passender Bote die richtige Aminosäure, und das Ribosom hängt sie an die Kette. Die echte Kette geht noch viel weiter, bis zu einem Stopp-Codon. Danach faltet sie sich zu ihrer Form.',
        zh: '每个密码子都有对应的“搬运工”送来正确的氨基酸，核糖体把它接到链上。真正的链还要长得多，直到遇到终止密码子。然后链会折叠成自己的形状。',
        en: 'For each codon a matching carrier brings the right amino acid, and the ribosome adds it to the chain. The real chain goes on much further, up to a stop codon. Then it folds into its shape.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ueb', n: 9, falsch: '', k: 6, mut: 'keine', locked: ['mut', 'weiter', 'neu'] },
      text: {
        de: 'Im 7. Codon wird ein einziger Buchstabe vertauscht. Was kann daraus folgen?',
        zh: '第 7 个密码子中有一个字母变了。会有什么后果？',
        en: 'A single letter is changed in the 7th codon. What can follow from this?'
      },
      options: [
        { de: 'Alle Aminosäuren ab dieser Stelle werden falsch.', zh: '从这里开始，所有氨基酸都错了。', en: 'All amino acids from this point on become wrong.' },
        { de: 'Es passiert nie etwas, denn ein Buchstabe ist zu wenig.', zh: '绝不会有影响，因为一个字母太少了。', en: 'Nothing ever happens, because one letter is too little.' },
        { de: 'Das hängt davon ab, welches Wort dadurch entsteht.', zh: '要看变成了哪个词。', en: 'That depends on which word results.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'ueb', n: 9, falsch: '', k: 6, mut: 'keine', reset: true, locked: [] },
      text: {
        de: 'Probiere die drei Tauschfehler GAA, GUG und UAG aus. Lies jedes Mal weiter, bis es nicht mehr geht.',
        zh: '试一试三种替换：GAA、GUG 和 UAG。每次都继续读，直到不能再读。',
        en: 'Try the three exchange errors GAA, GUG and UAG. Each time read on until it goes no further.'
      },
      goal: s => ['still', 'sinn', 'stopp'].every(x => s.seen.includes('u:' + x)),
      done: {
        de: 'GAA bedeutet auch Glu: keine Folge. GUG bringt Val statt Glu: Genau diese [[mutation]] verursacht die Sichelzellkrankheit. UAG heißt Stopp: Die Kette bricht viel zu früh ab.',
        zh: 'GAA 也表示 Glu，没有影响。GUG 用 Val 代替了 Glu：引起镰状细胞病的正是这个[[mutation]]。UAG 表示停止，链过早地中断了。',
        en: 'GAA also means Glu: no effect. GUG brings Val instead of Glu: exactly this [[mutation]] causes sickle cell disease. UAG means stop: the chain breaks off much too early.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Auf der DNA-Vorlage steht TGA. Welches Codon entsteht auf der mRNA?',
            zh: 'DNA 模板上是 TGA。mRNA 上产生哪个密码子？',
            en: 'The DNA template reads TGA. Which codon is formed on the mRNA?'
          },
          options: [{ de: 'ACU', zh: 'ACU', en: 'ACU' }, { de: 'ACT', zh: 'ACT', en: 'ACT' }, { de: 'UGA', zh: 'UGA', en: 'UGA' }],
          answer: 0,
          explain: { de: 'T–A, G–C, A–U. In der mRNA gibt es kein T.', zh: 'T–A、G–C、A–U。mRNA 中没有 T。', en: 'T–A, G–C, A–U. There is no T in mRNA.' }
        },
        {
          q: {
            de: 'Ein Abschnitt der mRNA hat 30 Buchstaben und enthält kein Stopp-Codon. Für wie viele Aminosäuren reicht er, wenn er ab dem ersten Buchstaben gelesen wird?',
            zh: '一段 mRNA 有 30 个字母，不含终止密码子。从第一个字母开始读，对应多少个氨基酸？',
            en: 'A section of mRNA has 30 letters and contains no stop codon. For how many amino acids is it enough if it is read from the first letter?'
          },
          options: [{ de: '30', zh: '30', en: '30' }, { de: '10', zh: '10', en: '10' }, { de: '90', zh: '90', en: '90' }],
          answer: 1,
          explain: {
            de: 'Immer drei Buchstaben ergeben eine Aminosäure: 30 : 3 = 10.',
            zh: '每三个字母对应一个氨基酸：30 ÷ 3 = 10。',
            en: 'Three letters always give one amino acid: 30 ÷ 3 = 10.'
          }
        },
        {
          q: {
            de: 'Warum bleibt die Zelle bei der Kopie und schickt nicht die DNA selbst zum Ribosom?',
            zh: '细胞为什么用副本，而不把 DNA 本身送到核糖体？',
            en: 'Why does the cell use a copy and not send the DNA itself to the ribosome?'
          },
          options: [
            { de: 'Weil Ribosomen DNA zerstören würden.', zh: '因为核糖体会破坏 DNA。', en: 'Because ribosomes would destroy DNA.' },
            { de: 'Weil die DNA nur drei Buchstaben hat.', zh: '因为 DNA 只有三种字母。', en: 'Because the DNA has only three letters.' },
            {
              de: 'Weil das Original so geschützt bleibt und viele Kopien gleichzeitig arbeiten können.',
              zh: '因为这样原件受到保护，而且许多副本可以同时工作。',
              en: 'Because the original stays protected this way and many copies can work at the same time.'
            }
          ],
          answer: 2,
          explain: {
            de: 'Wird eine Kopie beschädigt, ist das nicht schlimm. Ein Schaden am Original bliebe.',
            zh: '副本坏了没关系，原件坏了却会一直留下。',
            en: 'If a copy is damaged, it does not matter much. Damage to the original would remain.'
          }
        }
      ]
    }
  ]
});
