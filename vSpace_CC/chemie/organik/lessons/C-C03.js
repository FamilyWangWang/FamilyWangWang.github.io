/* C-C03 · Alkohole / 醇 / Alcohols */
Lab.lesson({
  id: 'C-C03',
  requires: [{ src: 'sims/alcohol3d.js', module: true }],
  sim: () => Sims.alcohol3d({ n: 2 }),
  steps: [
    {
      type: 'explain',
      sim: { n: 2, hide: false, reset: true, locked: ['n'] },
      text: {
        de: 'Ersetzt man in einem Alkan ein H-Atom durch eine OH-Gruppe, erhält man einen [[alkohol]]. Aus Ethan C₂H₆ wird so Ethanol C₂H₅OH – der Alkohol in Wein und Bier. Die OH-Gruppe heißt [[hydroxygruppe]]; die Namen der Alkohole enden auf **-ol**.\n\nIm Modell markiert eine blaue Wolke die OH-Gruppe, eine gelbe die Kohlenwasserstoffkette. Rechts steht ein Becherglas mit gleich viel Wasser und Alkohol.',
        zh: '把烷烃中的一个 H 原子换成 OH 基团，就得到[[alkohol]]。乙烷 C₂H₆ 就这样变成乙醇 C₂H₅OH——也就是葡萄酒和啤酒里的酒精。OH 基团叫作[[hydroxygruppe]]；醇的名称以“醇”结尾（德语以 **-ol** 结尾）。\n\n模型中，蓝色的云标出 OH 基团，黄色的云标出碳氢链。右边的烧杯里装着等量的水和醇。',
        en: 'Replace one H atom of an alkane by an OH group and you get an [[alkohol]]. Ethane C₂H₆ becomes ethanol C₂H₅OH – the alcohol in wine and beer. The OH group is called the [[hydroxygruppe]]; the names of alcohols end in **-ol**.\n\nIn the model a blue cloud marks the OH group and a yellow one the hydrocarbon chain. On the right is a beaker with equal amounts of water and alcohol.'
      }
    },
    {
      type: 'predict',
      sim: { n: 2, hide: true, locked: ['n'] },
      text: {
        de: 'Ethanol (46 u) und Propan (44 u) haben fast dieselbe Molekülmasse. Propan siedet bei −42 °C. Wie ist es bei Ethanol?',
        zh: '乙醇（46 u）和丙烷（44 u）的分子质量几乎相同。丙烷的沸点是 −42 °C。乙醇呢？',
        en: 'Ethanol (46 u) and propane (44 u) have almost the same molecular mass. Propane boils at −42 °C. What about ethanol?'
      },
      options: [
        { de: 'Es siedet ungefähr genauso, bei etwa −40 °C.', zh: '沸点差不多，约 −40 °C。', en: 'It boils at about the same, around −40 °C.' },
        { de: 'Es siedet viel höher, über 50 °C.', zh: '沸点高得多，超过 50 °C。', en: 'It boils much higher, above 50 °C.' },
        { de: 'Es siedet deutlich tiefer, unter −100 °C.', zh: '沸点低得多，低于 −100 °C。', en: 'It boils much lower, below −100 °C.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { n: 2, hide: false, locked: [] },
      text: {
        de: 'Gehe alle Alkohole von Methanol (1 C-Atom) bis Octan-1-ol (8 C-Atome) durch. Vergleiche ihre Siedetemperaturen mit denen der Alkane.',
        zh: '从甲醇（1 个碳原子）到 1-辛醇（8 个碳原子），把所有的醇都看一遍。把它们的沸点和烷烃比较一下。',
        en: 'Go through all the alcohols from methanol (1 C atom) to octan-1-ol (8 C atoms). Compare their boiling points with those of the alkanes.'
      },
      goal: s => s.seen.includes('n:1') && s.seen.includes('n:8'),
      done: {
        de: 'Ethanol siedet bei 78 °C – 120 °C höher als Propan. Jeder Alkohol siedet viel höher als das Alkan mit gleich vielen C-Atomen. Bei kurzen Ketten ist der Abstand riesig (Methanol 65 °C, Methan −162 °C), bei langen Ketten wird er kleiner.',
        zh: '乙醇的沸点是 78 °C——比丙烷高 120 °C。每种醇的沸点都比碳原子数相同的烷烃高得多。链短时差距很大（甲醇 65 °C，甲烷 −162 °C），链长时差距变小。',
        en: 'Ethanol boils at 78 °C – 120 °C higher than propane. Every alcohol boils far higher than the alkane with the same number of C atoms. For short chains the gap is huge (methanol 65 °C, methane −162 °C), for long chains it gets smaller.'
      }
    },
    {
      type: 'explain',
      sim: { n: 2, locked: ['n'] },
      text: {
        de: 'Der Grund ist die OH-Gruppe. Das O-Atom zieht die Elektronen stark an, das H-Atom daran wird positiv geladen. So bilden sich zwischen den OH-Gruppen benachbarter Moleküle [[wasserstoffbruecke]]n – wie im Wasser. Um die Moleküle zu trennen, muss man diese Brücken lösen; das kostet Energie, also eine höhere Temperatur.\n\nBei langen Ketten zählen die [[van_der_waals]] zwischen den Ketten immer mehr, die eine OH-Gruppe immer weniger. Deshalb nähern sich die beiden Kurven an.',
        zh: '原因在于 OH 基团。O 原子强烈吸引电子，与它相连的 H 原子因而带正电。于是相邻分子的 OH 基团之间形成[[wasserstoffbruecke]]——和水中一样。要把分子分开，就必须破坏这些氢键；这需要能量，也就是更高的温度。\n\n链越长，链与链之间的[[van_der_waals]]越重要，单个 OH 基团的作用就越小。所以两条曲线越来越接近。',
        en: 'The reason is the OH group. The O atom pulls the electrons strongly, so the H atom on it becomes positively charged. That way [[wasserstoffbruecke]]s form between the OH groups of neighbouring molecules – as in water. To separate the molecules these bridges must be broken; that costs energy, i.e. a higher temperature.\n\nWith long chains the [[van_der_waals]] between the chains count more and more, the single OH group less and less. That is why the two curves come closer.'
      }
    },
    {
      type: 'predict',
      sim: { n: 2, locked: ['n'] },
      text: {
        de: 'Ethanol mischt sich mit Wasser in jedem Verhältnis. Was erwartest du für Alkohole mit längeren Ketten?',
        zh: '乙醇能和水以任意比例混合。链更长的醇会怎样？',
        en: 'Ethanol mixes with water in any ratio. What do you expect for alcohols with longer chains?'
      },
      options: [
        { de: 'Sie mischen sich alle genauso gut mit Wasser.', zh: '它们都和水混合得一样好。', en: 'They all mix just as well with water.' },
        { de: 'Je länger die Kette, desto schlechter lösen sie sich in Wasser.', zh: '链越长，在水中溶解得越差。', en: 'The longer the chain, the worse they dissolve in water.' },
        { de: 'Je länger die Kette, desto besser lösen sie sich in Wasser.', zh: '链越长，在水中溶解得越好。', en: 'The longer the chain, the better they dissolve in water.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { n: 2, locked: [] },
      text: {
        de: 'Stelle den kürzesten Alkohol ein, der sich **nicht** mehr in jedem Verhältnis mit Wasser mischt. Sieh ins Becherglas.',
        zh: '调出第一个**不能**再和水以任意比例混合的醇（碳链最短的那个）。看看烧杯里的情况。',
        en: 'Set the shortest alcohol that **no longer** mixes with water in any ratio. Look into the beaker.'
      },
      goal: s => s.n === 4,
      done: {
        de: 'Butan-1-ol: Im Becherglas bilden sich zwei Schichten, nur 7,7 g lösen sich in 100 g Wasser. Ab hier wird es immer weniger – Octan-1-ol löst sich kaum noch (0,05 g).',
        zh: '1-丁醇：烧杯里分成了两层，100 g 水中只能溶解 7.7 g。从这里开始溶解得越来越少——1-辛醇几乎不溶（0.05 g）。',
        en: 'Butan-1-ol: two layers form in the beaker, only 7.7 g dissolve in 100 g of water. From here on it gets less and less – octan-1-ol hardly dissolves at all (0.05 g).'
      }
    },
    {
      type: 'explain',
      sim: { n: 8, locked: [] },
      text: {
        de: 'Ein Alkoholmolekül hat zwei Seiten: Die OH-Gruppe ist **hydrophil** (wasserliebend) – sie kann mit Wassermolekülen Wasserstoffbrücken bilden. Die Kette ist **hydrophob** (wassermeidend) – sie hat Wasser nichts zu bieten, mag aber Fette und Öle.\n\nBei Methanol und Ethanol überwiegt die OH-Gruppe: Sie lösen sich in Wasser. Bei langen Ketten überwiegt die Kette: Octanol verhält sich fast wie ein Öl. Mittlere Alkohole wie Ethanol lösen beides – deshalb ist Ethanol ein gutes Lösungsmittel, etwa für Parfüm.',
        zh: '醇分子有两面：OH 基团是**亲水的**——它能和水分子形成氢键；碳链是**疏水的**——它和水合不来，却喜欢油脂。\n\n甲醇和乙醇中 OH 基团占上风：它们溶于水。长链的醇中碳链占上风：辛醇几乎和油一样。像乙醇这样的醇两样都能溶解——所以乙醇是很好的溶剂，例如用来做香水。',
        en: 'An alcohol molecule has two sides: the OH group is **hydrophilic** (water-loving) – it can form hydrogen bonds with water molecules. The chain is **hydrophobic** (water-avoiding) – it has nothing to offer water, but likes fats and oils.\n\nIn methanol and ethanol the OH group wins: they dissolve in water. In long chains the chain wins: octanol behaves almost like an oil. Alcohols like ethanol dissolve both – that is why ethanol is a good solvent, for perfume for example.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Formel hat Propan-1-ol?', zh: '1-丙醇的化学式是什么？', en: 'What is the formula of propan-1-ol?' },
          options: [{ de: 'C₃H₈', zh: 'C₃H₈', en: 'C₃H₈' }, { de: 'C₃H₇OH', zh: 'C₃H₇OH', en: 'C₃H₇OH' }, { de: 'C₃H₈OH', zh: 'C₃H₈OH', en: 'C₃H₈OH' }],
          answer: 1,
          explain: { de: 'Propan C₃H₈ verliert ein H-Atom, an seine Stelle tritt die OH-Gruppe: C₃H₇OH.', zh: '丙烷 C₃H₈ 去掉一个 H 原子，换上 OH 基团：C₃H₇OH。', en: 'Propane C₃H₈ loses one H atom and the OH group takes its place: C₃H₇OH.' }
        },
        {
          q: { de: 'Warum siedet Methanol bei 65 °C, Ethan (ähnliche Masse) aber bei −89 °C?', zh: '为什么甲醇的沸点是 65 °C，而质量相近的乙烷却是 −89 °C？', en: 'Why does methanol boil at 65 °C, but ethane (similar mass) at −89 °C?' },
          options: [{ de: 'Methanol-Moleküle sind über Wasserstoffbrücken verbunden.', zh: '甲醇分子之间有氢键相连。', en: 'Methanol molecules are linked by hydrogen bonds.' }, { de: 'Methanol hat eine Doppelbindung.', zh: '甲醇有双键。', en: 'Methanol has a double bond.' }, { de: 'Methanol-Moleküle sind viel größer.', zh: '甲醇分子大得多。', en: 'Methanol molecules are much larger.' }],
          answer: 0,
          explain: { de: 'Die OH-Gruppen benachbarter Methanolmoleküle bilden Wasserstoffbrücken. Ethan hat nur schwache Van-der-Waals-Kräfte.', zh: '相邻甲醇分子的 OH 基团之间形成氢键。乙烷分子之间只有较弱的范德华力。', en: 'The OH groups of neighbouring methanol molecules form hydrogen bonds. Ethane has only weak van der Waals forces.' }
        },
        {
          q: { de: 'Welcher Alkohol mischt sich am besten mit Wasser?', zh: '哪种醇和水混合得最好？', en: 'Which alcohol mixes best with water?' },
          options: [{ de: 'Octan-1-ol', zh: '1-辛醇', en: 'octan-1-ol' }, { de: 'Hexan-1-ol', zh: '1-己醇', en: 'hexan-1-ol' }, { de: 'Methanol', zh: '甲醇', en: 'methanol' }],
          answer: 2,
          explain: { de: 'Methanol hat die kürzeste, also am wenigsten hydrophobe Kette; die OH-Gruppe überwiegt.', zh: '甲醇的碳链最短，疏水性最弱；OH 基团占上风。', en: 'Methanol has the shortest, i.e. least hydrophobic, chain; the OH group wins.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[alkohol]]e tragen eine OH-Gruppe ([[hydroxygruppe]]): CₙH₂ₙ₊₁OH, Namen auf -ol.</li><li>Wasserstoffbrücken zwischen den OH-Gruppen → viel höhere Siedetemperaturen als bei Alkanen.</li><li>OH-Gruppe hydrophil, Kette hydrophob: Kurze Alkohole mischen sich mit Wasser, lange kaum.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[alkohol]]含有 OH 基团（[[hydroxygruppe]]）：CₙH₂ₙ₊₁OH，名称以“醇”结尾。</li><li>OH 基团之间形成氢键 → 沸点比烷烃高得多。</li><li>OH 基团亲水，碳链疏水：短链的醇能与水混合，长链的醇几乎不溶。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[alkohol]]s carry an OH group ([[hydroxygruppe]]): CₙH₂ₙ₊₁OH, names ending in -ol.</li><li>Hydrogen bonds between the OH groups → much higher boiling points than alkanes.</li><li>OH group hydrophilic, chain hydrophobic: short alcohols mix with water, long ones hardly.</li></ul>'
      }
    }
  ]
});
