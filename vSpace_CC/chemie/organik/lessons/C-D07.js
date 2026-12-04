/* C-D07 · Fette und Öle / 油脂 / Fats and oils */
Lab.lesson({
  id: 'C-D07',
  requires: [{ src: 'sims/fat3d.js', module: true }],
  sim: () => Sims.fat3d({ view: 'tg', acid: 'st' }),
  steps: [
    {
      type: 'explain',
      sim: { view: 'tg', acid: 'st', hideMp: true, reset: true, locked: ['view', 'acid', 'hyd'] },
      text: {
        de: 'Butter, Schmalz, Olivenöl, Sonnenblumenöl – chemisch gehören sie alle zu einer Stoffklasse: den [[fett]]en. Ein Fettmolekül ist ein **Ester** aus dem dreiwertigen Alkohol **Glycerin** und **drei Fettsäuren** (Triglycerid). Bei der Bildung werden drei Wassermoleküle abgespalten.\n\nFettsäuren sind Carbonsäuren mit langen, unverzweigten Ketten – meist 16 oder 18 C-Atome. Im Modell siehst du ein Fettmolekül aus Glycerin und drei Resten der **Stearinsäure** C₁₇H₃₅COOH.',
        zh: '黄油、猪油、橄榄油、葵花籽油——从化学上看，它们都属于同一类物质：[[fett]]。油脂分子是由三元醇**甘油**和**三个脂肪酸**形成的**酯**（甘油三酯）。生成时脱去三个水分子。\n\n脂肪酸是带有长的、无支链碳链的羧酸——通常有 16 或 18 个碳原子。模型中是由甘油和三个**硬脂酸** C₁₇H₃₅COOH 残基组成的油脂分子。',
        en: 'Butter, lard, olive oil, sunflower oil – chemically they all belong to one class of substances: the [[fett]]s. A fat molecule is an **ester** of the trihydric alcohol **glycerol** and **three fatty acids** (a triglyceride). Three water molecules are split off when it forms.\n\nFatty acids are carboxylic acids with long, unbranched chains – mostly 16 or 18 C atoms. The model shows a fat molecule made of glycerol and three residues of **stearic acid** C₁₇H₃₅COOH.'
      }
    },
    {
      type: 'task',
      sim: { view: 'tg', acid: 'st', hideMp: true, locked: ['view', 'hyd'] },
      text: {
        de: 'Vergleiche Fettmoleküle aus Stearinsäure, Ölsäure und Linolsäure. Achte auf die gelb markierten Stellen.',
        zh: '比较由硬脂酸、油酸和亚油酸构成的油脂分子。注意黄色标记的位置。',
        en: 'Compare fat molecules made of stearic acid, oleic acid and linoleic acid. Look at the places marked yellow.'
      },
      goal: s => ['st', 'ol', 'li'].every(a => s.seen.includes('acid:' + a)),
      done: {
        de: 'Alle drei Fettsäuren haben 18 C-Atome. Die Stearinsäure ist [[gesaettigt]]: nur C–C-Einfachbindungen, die Kette ist gerade gestreckt. Die Ölsäure hat eine C=C-Doppelbindung, die Linolsäure zwei – sie sind **ungesättigt**.\n\nIn natürlichen Fetten sind die Doppelbindungen fast immer **cis**-konfiguriert. An jeder cis-Doppelbindung hat die Kette einen **Knick**, und weil die Doppelbindung nicht drehbar ist, bleibt dieser Knick bestehen.',
        zh: '这三种脂肪酸都有 18 个碳原子。硬脂酸是[[gesaettigt]]的：只有 C–C 单键，碳链笔直伸展。油酸有一个 C=C 双键，亚油酸有两个——它们是**不饱和**的。\n\n天然油脂中的双键几乎都是**顺式**构型。在每个顺式双键处，碳链都有一个**弯折**，而且因为双键不能旋转，这个弯折会一直保持。',
        en: 'All three fatty acids have 18 C atoms. Stearic acid is [[gesaettigt]]: only C–C single bonds, the chain is stretched straight. Oleic acid has one C=C double bond, linoleic acid two – they are **unsaturated**.\n\nIn natural fats the double bonds are almost always **cis**. At every cis double bond the chain has a **kink**, and because the double bond cannot rotate, the kink stays.'
      }
    },
    {
      type: 'predict',
      sim: { view: 'tg', acid: 'ol', hideMp: true, locked: ['view', 'acid', 'hyd'] },
      text: {
        de: 'Stearinsäure und Ölsäure haben gleich viele C-Atome. Die Ölsäure hat aber eine cis-Doppelbindung. Welche der beiden Säuren hat die höhere Schmelztemperatur?',
        zh: '硬脂酸和油酸的碳原子数相同，但油酸有一个顺式双键。这两种酸中哪一种的熔点更高？',
        en: 'Stearic acid and oleic acid have the same number of C atoms, but oleic acid has a cis double bond. Which of the two acids has the higher melting point?'
      },
      options: [
        { de: 'die Stearinsäure', zh: '硬脂酸', en: 'stearic acid' },
        { de: 'die Ölsäure', zh: '油酸', en: 'oleic acid' },
        { de: 'Beide schmelzen bei derselben Temperatur, weil sie gleich viele C-Atome haben.', zh: '两者熔点相同，因为它们的碳原子数相同。', en: 'Both melt at the same temperature because they have the same number of C atoms.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { view: 'pack', acid: 'st', hideMp: false, locked: ['view', 'hyd'] },
      text: {
        de: 'Hier liegen jeweils vier Fettsäure-Moleküle nebeneinander. Vergleiche, wie dicht sich Stearinsäure und Ölsäure packen lassen.',
        zh: '这里各有四个脂肪酸分子并排排列。比较硬脂酸和油酸能堆积得多紧密。',
        en: 'Here four fatty-acid molecules lie side by side. Compare how closely stearic acid and oleic acid can pack.'
      },
      goal: s => s.seen.includes('pack:st') && s.seen.includes('pack:ol'),
      done: {
        de: 'Die geraden Ketten der Stearinsäure legen sich dicht und regelmäßig aneinander – zwischen den langen Ketten wirken über die ganze Länge **Van-der-Waals-Kräfte**. Um sie voneinander zu trennen, braucht man viel Energie: Stearinsäure schmilzt erst bei 69 °C.\n\nDie geknickten Ketten der Ölsäure passen nicht ordentlich nebeneinander. Sie bleiben weiter auseinander, die Anziehungskräfte sind schwächer: Ölsäure schmilzt schon bei etwa 13 °C, Linolsäure mit zwei Knicken erst unter 0 °C.',
        zh: '硬脂酸的直链紧密而规则地排列在一起——长链之间沿整个长度都有**范德华力**。要把它们分开需要很多能量：硬脂酸要到 69 °C 才熔化。\n\n油酸弯折的碳链无法整齐地并排排列。它们彼此距离较远，相互吸引力较弱：油酸在约 13 °C 就熔化了，有两个弯折的亚油酸熔点低于 0 °C。',
        en: 'The straight chains of stearic acid lie closely and regularly side by side – **van der Waals forces** act along their whole length. Separating them takes a lot of energy: stearic acid only melts at 69 °C.\n\nThe kinked chains of oleic acid do not fit neatly side by side. They stay further apart and attract each other less: oleic acid melts at about 13 °C, linoleic acid with two kinks below 0 °C.'
      }
    },
    {
      type: 'explain',
      sim: { view: 'pack', acid: 'li', hideMp: false, locked: [] },
      text: {
        de: 'Dasselbe gilt für die Fette: Fette mit vielen **gesättigten** Fettsäureresten (Butter, Schmalz, Kokosfett) sind bei Raumtemperatur fest. Fette mit vielen **ungesättigten** Resten sind flüssig – man nennt sie **Öle** (Olivenöl: viel Ölsäure; Sonnenblumenöl: viel Linolsäure).\n\nEin natürliches Fett ist kein Reinstoff, sondern ein Gemisch verschiedener Triglyceride. Deshalb hat es keine scharfe Schmelztemperatur, sondern wird über einen Temperaturbereich weich.',
        zh: '油脂也是如此：含有很多**饱和**脂肪酸残基的油脂（黄油、猪油、椰子油）在室温下是固体。含有很多**不饱和**残基的油脂是液体——称为**油**（橄榄油：油酸多；葵花籽油：亚油酸多）。\n\n天然油脂不是纯净物，而是各种甘油三酯的混合物。所以它没有固定的熔点，而是在一个温度范围内逐渐变软。',
        en: 'The same holds for fats: fats with many **saturated** fatty-acid residues (butter, lard, coconut fat) are solid at room temperature. Fats with many **unsaturated** residues are liquid – they are called **oils** (olive oil: much oleic acid; sunflower oil: much linoleic acid).\n\nA natural fat is not a pure substance but a mixture of different triglycerides. So it has no sharp melting point but softens over a range of temperatures.'
      }
    },
    {
      type: 'task',
      sim: { view: 'tg', acid: 'ol', hideMp: false, locked: ['view'] },
      text: {
        de: 'Margarine wird zum Teil aus Pflanzenölen hergestellt. Lagere Wasserstoff an die Doppelbindungen an.',
        zh: '人造黄油部分是用植物油制成的。在双键上加成氢气。',
        en: 'Margarine is partly made from vegetable oils. Add hydrogen to the double bonds.'
      },
      goal: s => s.seen.includes('hyd'),
      done: {
        de: 'C=C + H₂ → CH–CH: Aus jeder Doppelbindung wird eine Einfachbindung, aus dem Ölsäure- wird ein Stearinsäurerest. Die Ketten werden gerade, das Fett wird fest. Diese **Fetthärtung** braucht einen Katalysator (fein verteiltes Nickel).\n\nWird die Härtung nur teilweise durchgeführt, können sich manche cis-Doppelbindungen in **trans**-Doppelbindungen umlagern. Solche Trans-Fettsäuren gelten als gesundheitlich ungünstig; heute vermeidet man sie weitgehend.',
        zh: 'C=C + H₂ → CH–CH：每个双键都变成单键，油酸残基变成了硬脂酸残基。碳链变直，油脂变成固体。这种**油脂氢化（硬化）**需要催化剂（细分散的镍）。\n\n如果氢化只进行一部分，一些顺式双键可能会转变为**反式**双键。这种反式脂肪酸被认为对健康不利；如今人们尽量避免它们。',
        en: 'C=C + H₂ → CH–CH: every double bond becomes a single bond, the oleic-acid residue becomes a stearic-acid residue. The chains become straight and the fat becomes solid. This **hardening of fats** needs a catalyst (finely divided nickel).\n\nIf hardening is only partial, some cis double bonds can turn into **trans** double bonds. Such trans fatty acids are considered unhealthy; today they are largely avoided.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Fettmolekül entsteht aus Glycerin und drei Fettsäuren. Wie viele Wassermoleküle werden dabei abgespalten?', zh: '一个油脂分子由甘油和三个脂肪酸生成。这个过程中脱去几个水分子？', en: 'A fat molecule forms from glycerol and three fatty acids. How many water molecules are split off?' },
          options: [{ de: 'eines', zh: '一个', en: 'one' }, { de: 'zwei', zh: '两个', en: 'two' }, { de: 'drei', zh: '三个', en: 'three' }],
          answer: 2,
          explain: { de: 'Jede der drei OH-Gruppen des Glycerins bildet mit einer Carboxylgruppe eine Estergruppe; bei jeder Veresterung wird ein Wassermolekül frei.', zh: '甘油的三个 OH 基团各与一个羧基形成一个酯基；每次酯化都释放出一个水分子。', en: 'Each of the three OH groups of glycerol forms an ester group with a carboxyl group; each esterification releases one water molecule.' }
        },
        {
          q: { de: 'Sonnenblumenöl ist bei Raumtemperatur flüssig, Schmalz ist fest. Welche Erklärung passt?', zh: '葵花籽油在室温下是液体，猪油是固体。哪种解释是正确的？', en: 'Sunflower oil is liquid at room temperature, lard is solid. Which explanation fits?' },
          options: [{ de: 'Sonnenblumenöl enthält kein Glycerin.', zh: '葵花籽油不含甘油。', en: 'Sunflower oil contains no glycerol.' }, { de: 'Im Sonnenblumenöl haben mehr Fettsäurereste cis-Doppelbindungen; die geknickten Ketten packen sich schlechter.', zh: '葵花籽油中更多的脂肪酸残基带有顺式双键；弯折的碳链堆积得较差。', en: 'In sunflower oil more fatty-acid residues have cis double bonds; the kinked chains pack less well.' }, { de: 'Zwischen den Molekülen des Schmalzes gibt es Ionenbindungen.', zh: '猪油分子之间存在离子键。', en: 'There are ionic bonds between the molecules of lard.' }],
          answer: 1,
          explain: { de: 'Beide sind Triglyceride. Der Unterschied liegt in den Fettsäureresten: Linolsäure und Ölsäure (geknickt) im Öl, mehr gesättigte Reste (gerade) im Schmalz.', zh: '两者都是甘油三酯。区别在于脂肪酸残基：油中是亚油酸和油酸（弯折），猪油中饱和残基（直链）更多。', en: 'Both are triglycerides. The difference lies in the fatty-acid residues: linoleic and oleic acid (kinked) in the oil, more saturated residues (straight) in lard.' }
        },
        {
          q: { de: 'Ein Öl wird vollständig gehärtet (alle C=C-Doppelbindungen werden hydriert). Was passiert mit der Schmelztemperatur?', zh: '把一种油完全氢化（所有 C=C 双键都加氢）。熔点会怎样变化？', en: 'An oil is fully hardened (all C=C double bonds are hydrogenated). What happens to the melting point?' },
          options: [{ de: 'Sie steigt.', zh: '升高。', en: 'It rises.' }, { de: 'Sie sinkt.', zh: '降低。', en: 'It falls.' }, { de: 'Sie bleibt gleich, denn die Zahl der C-Atome ändert sich nicht.', zh: '不变，因为碳原子数没有改变。', en: 'It stays the same, because the number of C atoms does not change.' }],
          answer: 0,
          explain: { de: 'Nach der Härtung sind alle Ketten gesättigt und gerade. Sie packen sich dichter, die Van-der-Waals-Kräfte werden stärker – die Schmelztemperatur steigt.', zh: '氢化后所有碳链都是饱和的直链。它们堆积得更紧密，范德华力更强——熔点升高。', en: 'After hardening all chains are saturated and straight. They pack more closely, the van der Waals forces get stronger – the melting point rises.' }
        }
      ]
    }
  ]
});
