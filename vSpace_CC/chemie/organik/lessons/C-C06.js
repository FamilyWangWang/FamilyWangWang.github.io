/* C-C06 · Carbonsäuren / 羧酸 / Carboxylic acids */
Lab.lesson({
  id: 'C-C06',
  requires: [{ src: 'sims/acid3d.js', module: true }],
  sim: () => Sims.acid3d({ view: 'mol', n: 2 }),
  steps: [
    {
      type: 'explain',
      sim: { view: 'mol', n: 2, hideBp: false, reset: true, locked: ['view', 'n'] },
      text: {
        de: 'Lässt man Wein offen stehen, wird er sauer: Bakterien oxidieren das Ethanol über Ethanal zu **Essigsäure**. Speiseessig enthält etwa 5 % davon.\n\nEssigsäure ist eine [[carbonsaeure]]. Ihr Kennzeichen ist die **Carboxylgruppe –COOH**: An einem C-Atom sitzen ein doppelt gebundenes O-Atom und eine OH-Gruppe. Das C-Atom der Carboxylgruppe ist sp²-hybridisiert, die Gruppe ist eben.\n\nDie systematischen Namen enden auf **-säure**; das C-Atom der Carboxylgruppe wird mitgezählt: Ethansäure hat 2 C-Atome.',
        zh: '葡萄酒敞口放久了会变酸：细菌把乙醇经过乙醛氧化成**乙酸（醋酸）**。食醋中大约含 5% 的乙酸。\n\n乙酸是一种[[carbonsaeure]]。它的特征是**羧基 –COOH**：一个碳原子上连着一个以双键结合的氧原子和一个 OH 基团。羧基的碳原子是 sp² 杂化的，整个基团是平面的。\n\n系统命名时，羧基的碳原子也要计入主链：乙酸有 2 个碳原子。',
        en: 'If wine is left open it turns sour: bacteria oxidise the ethanol via ethanal to **acetic acid**. Vinegar contains about 5 % of it.\n\nAcetic acid is a [[carbonsaeure]]. Its mark is the **carboxyl group –COOH**: one C atom carries a double-bonded O atom and an OH group. The C atom of the carboxyl group is sp² hybridised, the group is planar.\n\nThe systematic names end in **-oic acid**; the C atom of the carboxyl group is counted: ethanoic acid has 2 C atoms.'
      }
    },
    {
      type: 'task',
      sim: { view: 'mol', n: 2, hideBp: false, locked: ['view'] },
      text: {
        de: 'Sieh dir die homologe Reihe an: Methansäure (1 C), Butansäure (4 C) und Hexansäure (6 C). Achte auf Siedetemperatur und Löslichkeit.',
        zh: '看一看同系列：甲酸（1 个 C）、丁酸（4 个 C）和己酸（6 个 C）。注意沸点和溶解性。',
        en: 'Look at the homologous series: methanoic acid (1 C), butanoic acid (4 C) and hexanoic acid (6 C). Pay attention to boiling point and solubility.'
      },
      goal: s => [1, 4, 6].every(n => s.seen.includes('n:' + n)),
      done: {
        de: 'Methansäure (Ameisensäure) kommt im Gift vieler Ameisen vor, Butansäure riecht nach ranziger Butter und Schweiß.\n\nMit wachsender Kettenlänge steigt die Siedetemperatur (stärkere Van-der-Waals-Kräfte), die Löslichkeit in Wasser sinkt: Bis Butansäure mischen sich die Säuren in jedem Verhältnis mit Wasser, ab Pentansäure überwiegt der unpolare Alkylrest.',
        zh: '许多蚂蚁的毒液中含有甲酸（蚁酸）；丁酸闻起来像腐臭的黄油和汗味。\n\n碳链越长，沸点越高（范德华力更强），在水中的溶解度越小：丁酸及以前的羧酸能与水以任意比例互溶，从戊酸开始，非极性的烷基占了上风。',
        en: 'Methanoic acid (formic acid) occurs in the venom of many ants; butanoic acid smells of rancid butter and sweat.\n\nWith growing chain length the boiling point rises (stronger van der Waals forces) and the solubility in water falls: up to butanoic acid the acids mix with water in any ratio; from pentanoic acid on the non-polar alkyl part dominates.'
      }
    },
    {
      type: 'predict',
      sim: { view: 'mol', n: 2, hideBp: true, locked: ['view', 'n'] },
      text: {
        de: 'Ethansäure und Propan-1-ol haben beide die molare Masse 60 g/mol, und beide besitzen eine OH-Gruppe. Welcher Stoff hat die höhere Siedetemperatur?',
        zh: '乙酸和 1-丙醇的摩尔质量都是 60 g/mol，而且都含有 OH 基团。哪种物质的沸点更高？',
        en: 'Ethanoic acid and propan-1-ol both have a molar mass of 60 g/mol, and both have an OH group. Which substance has the higher boiling point?'
      },
      options: [
        { de: 'Ethansäure', zh: '乙酸', en: 'ethanoic acid' },
        { de: 'Propan-1-ol', zh: '1-丙醇', en: 'propan-1-ol' },
        { de: 'Beide gleich – gleiche Masse, gleiche OH-Gruppe', zh: '一样高——质量相同，OH 基团也相同', en: 'Both the same – same mass, same OH group' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { view: 'mol', n: 2, hideBp: false, locked: ['n'] },
      text: {
        de: 'Ethansäure siedet bei 118 °C, Propan-1-ol schon bei 97 °C. Zeige zwei Ethansäure-Moleküle nebeneinander, um den Grund zu sehen.',
        zh: '乙酸的沸点是 118 °C，而 1-丙醇在 97 °C 就沸腾了。显示两个并排的乙酸分子，看看原因。',
        en: 'Ethanoic acid boils at 118 °C, propan-1-ol already at 97 °C. Show two ethanoic acid molecules side by side to see why.'
      },
      goal: s => s.seen.includes('view:dimer'),
      done: {
        de: 'Die Carboxylgruppe enthält einen H-Brücken-Donator (O–H) und einen guten Akzeptor (C=O). Zwei Moleküle bilden so **zwei** [[wasserstoffbruecke]]n zugleich und halten als Paar (Dimer) zusammen. Ein Alkohol-Molekül bildet mit seinem Nachbarn nur eine. Ein solches Paar verhält sich wie ein doppelt so großes Molekül, deshalb siedet die Säure erst bei höherer Temperatur.',
        zh: '羧基中既有氢键给予体（O–H），又有很好的接受体（C=O）。因此两个分子能同时形成**两个**[[wasserstoffbruecke]]，结合成一对（二聚体）。一个醇分子与相邻分子之间只形成一个氢键。这样的一对分子就像一个大一倍的分子，所以羧酸要到更高的温度才沸腾。',
        en: 'The carboxyl group contains a hydrogen-bond donor (O–H) and a good acceptor (C=O). So two molecules form **two** [[wasserstoffbruecke]]s at once and hold together as a pair (dimer). An alcohol molecule forms only one with its neighbour. Such a pair behaves like a molecule twice as large, so the acid boils only at a higher temperature.'
      }
    },
    {
      type: 'predict',
      sim: { view: 'mol', n: 2, hideBp: false, locked: ['view', 'n'] },
      text: {
        de: 'Essigsäure ist eine Säure: In Wasser gibt sie Protonen ab. Welches H-Atom des Moleküls CH₃COOH wird abgegeben?',
        zh: '乙酸是一种酸：在水中它会给出质子。CH₃COOH 分子中哪个氢原子被给出？',
        en: 'Acetic acid is an acid: in water it gives away protons. Which H atom of the molecule CH₃COOH is given away?'
      },
      options: [
        { de: 'eines der drei H-Atome der CH₃-Gruppe', zh: 'CH₃ 基团中三个氢原子之一', en: 'one of the three H atoms of the CH₃ group' },
        { de: 'das H-Atom der Carboxylgruppe', zh: '羧基上的氢原子', en: 'the H atom of the carboxyl group' },
        { de: 'keines – es wird die ganze OH-Gruppe als OH⁻ abgegeben', zh: '都不是——整个 OH 基团以 OH⁻ 的形式离开', en: 'none – the whole OH group leaves as OH⁻' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { view: 'mol', n: 2, hideBp: false, locked: ['n'] },
      text: {
        de: 'Zeige das Säure-Anion, das nach der Abgabe des Protons übrig bleibt.',
        zh: '显示给出质子后剩下的酸根离子。',
        en: 'Show the acid anion that is left after the proton has been given away.'
      },
      goal: s => s.seen.includes('view:ion'),
      done: {
        de: 'CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺\n\nIm Acetat-Ion sind beide C–O-Bindungen gleich lang; die negative Ladung verteilt sich auf beide O-Atome. Diese Verteilung stabilisiert das Anion – deshalb gibt die Carboxylgruppe ihr Proton viel leichter ab als die OH-Gruppe eines Alkohols. Die O–H-Bindung ist außerdem stark polar.\n\nTrotzdem ist Essigsäure eine **schwache** Säure: In einer Lösung mit 0,1 mol/L liegen nur etwa 1 % der Moleküle als Ionen vor.',
        zh: 'CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺\n\n在乙酸根离子中，两个 C–O 键一样长；负电荷分布在两个氧原子上。这种分布使阴离子更稳定——所以羧基比醇的 OH 基团容易得多地给出质子。此外，O–H 键的极性很强。\n\n尽管如此，乙酸仍是一种**弱**酸：在 0.1 mol/L 的溶液中，只有约 1% 的分子以离子形式存在。',
        en: 'CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺\n\nIn the acetate ion both C–O bonds are equally long; the negative charge is spread over both O atoms. This spreading stabilises the anion – that is why the carboxyl group gives away its proton much more easily than the OH group of an alcohol. The O–H bond is also strongly polar.\n\nStill, acetic acid is a **weak** acid: in a solution of 0.1 mol/L only about 1 % of the molecules are present as ions.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie heißt die Carbonsäure mit 3 C-Atomen?', zh: '含 3 个碳原子的羧酸叫什么？', en: 'What is the carboxylic acid with 3 C atoms called?' },
          options: [{ de: 'Ethansäure', zh: '乙酸', en: 'ethanoic acid' }, { de: 'Propansäure', zh: '丙酸', en: 'propanoic acid' }, { de: 'Butansäure', zh: '丁酸', en: 'butanoic acid' }],
          answer: 1,
          explain: { de: 'Das C-Atom der Carboxylgruppe zählt mit: C₂H₅COOH hat 3 C-Atome → Propansäure.', zh: '羧基的碳原子也要计入：C₂H₅COOH 有 3 个碳原子 → 丙酸。', en: 'The carboxyl C atom is counted: C₂H₅COOH has 3 C atoms → propanoic acid.' }
        },
        {
          q: { de: 'Warum siedet Ethansäure höher als Propan-1-ol mit gleicher Molekülmasse?', zh: '为什么乙酸的沸点比分子质量相同的 1-丙醇高？', en: 'Why does ethanoic acid boil at a higher temperature than propan-1-ol of the same molecular mass?' },
          options: [{ de: 'Sie bildet Ionenbindungen.', zh: '它形成离子键。', en: 'It forms ionic bonds.' }, { de: 'Ihre Moleküle sind länger.', zh: '它的分子更长。', en: 'Its molecules are longer.' }, { de: 'Je zwei Moleküle sind über zwei Wasserstoffbrücken verbunden.', zh: '每两个分子通过两个氢键结合在一起。', en: 'Pairs of molecules are joined by two hydrogen bonds.' }],
          answer: 2,
          explain: { de: 'Die Dimere aus zwei H-Brücken halten fester zusammen als die Alkoholmoleküle.', zh: '由两个氢键构成的二聚体比醇分子之间结合得更牢固。', en: 'The dimers with two hydrogen bonds hold together more strongly than the alcohol molecules.' }
        },
        {
          q: { de: 'Welches Teilchen entsteht, wenn Essigsäure ein Proton abgibt?', zh: '乙酸给出一个质子后生成什么粒子？', en: 'Which particle forms when acetic acid gives away a proton?' },
          options: [{ de: 'das Acetat-Ion CH₃COO⁻', zh: '乙酸根离子 CH₃COO⁻', en: 'the acetate ion CH₃COO⁻' }, { de: 'das Hydroxid-Ion OH⁻', zh: '氢氧根离子 OH⁻', en: 'the hydroxide ion OH⁻' }, { de: 'das Methyl-Kation CH₃⁺', zh: '甲基阳离子 CH₃⁺', en: 'the methyl cation CH₃⁺' }],
          answer: 0,
          explain: { de: 'CH₃COOH → CH₃COO⁻ + H⁺; das Proton geht an ein Wassermolekül (H₃O⁺).', zh: 'CH₃COOH → CH₃COO⁻ + H⁺；质子交给一个水分子（H₃O⁺）。', en: 'CH₃COOH → CH₃COO⁻ + H⁺; the proton goes to a water molecule (H₃O⁺).' }
        },
        {
          q: { de: 'Warum ist Hexansäure in Wasser schlecht löslich, Ethansäure aber nicht?', zh: '为什么己酸难溶于水，而乙酸不是？', en: 'Why is hexanoic acid poorly soluble in water but ethanoic acid is not?' },
          options: [{ de: 'Hexansäure hat keine Carboxylgruppe.', zh: '己酸没有羧基。', en: 'Hexanoic acid has no carboxyl group.' }, { de: 'Der lange unpolare Alkylrest überwiegt die polare Carboxylgruppe.', zh: '长的非极性烷基压过了极性的羧基。', en: 'The long non-polar alkyl part outweighs the polar carboxyl group.' }, { de: 'Hexansäure ist eine stärkere Säure.', zh: '己酸是更强的酸。', en: 'Hexanoic acid is a stronger acid.' }],
          answer: 1,
          explain: { de: 'Beide Säuren haben eine Carboxylgruppe; bei Hexansäure ist der unpolare Teil aber fünf C-Atome lang.', zh: '两种酸都有羧基；但己酸的非极性部分长达五个碳原子。', en: 'Both acids have a carboxyl group, but in hexanoic acid the non-polar part is five C atoms long.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { view: 'dimer', n: 2, hideBp: false, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[carbonsaeure]]n tragen die Carboxylgruppe –COOH; Namen auf -säure (Methan-, Ethan-, Propan-, Butansäure …).</li><li>Je zwei Moleküle bilden zwei [[wasserstoffbruecke]]n (Dimer) → höhere Siedetemperaturen als Alkohole gleicher Masse.</li><li>Kurze Säuren mischen sich mit Wasser, lange kaum (unpolarer Rest).</li><li>Die Carboxylgruppe gibt ihr Proton ab: R–COOH + H₂O ⇌ R–COO⁻ + H₃O⁺; im Anion ist die Ladung auf beide O-Atome verteilt.</li><li>Carbonsäuren sind schwache Säuren.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[carbonsaeure]]带有羧基 –COOH；按碳原子数命名（甲酸、乙酸、丙酸、丁酸……）。</li><li>每两个分子形成两个[[wasserstoffbruecke]]（二聚体）→ 沸点比质量相同的醇更高。</li><li>短链羧酸能与水互溶，长链羧酸几乎不溶（非极性的烃基）。</li><li>羧基会给出质子：R–COOH + H₂O ⇌ R–COO⁻ + H₃O⁺；在酸根离子中，电荷分布在两个氧原子上。</li><li>羧酸是弱酸。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[carbonsaeure]]s carry the carboxyl group –COOH; names end in -oic acid (methanoic, ethanoic, propanoic, butanoic acid …).</li><li>Pairs of molecules form two [[wasserstoffbruecke]]s (dimer) → higher boiling points than alcohols of the same mass.</li><li>Short acids mix with water, long ones hardly (non-polar part).</li><li>The carboxyl group gives away its proton: R–COOH + H₂O ⇌ R–COO⁻ + H₃O⁺; in the anion the charge is spread over both O atoms.</li><li>Carboxylic acids are weak acids.</li></ul>'
      }
    }
  ]
});
