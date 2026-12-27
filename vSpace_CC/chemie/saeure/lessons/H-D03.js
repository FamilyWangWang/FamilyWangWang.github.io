/* H-D03 · Säurestärke und Molekülbau / 酸性强弱与分子结构 / Acid strength and molecular structure */
Lab.lesson({
  id: 'H-D03',
  requires: [{ src: 'sims/induct3d.js', module: true }],
  sim: () => Sims.induct3d({ series: 'cl', idx: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { series: 'cl', idx: 0, hide: true, reset: true, locked: ['series', 'mol'] },
      text: {
        de: 'Essigsäure ist eine schwache Säure: Ihr [[pks_wert]] beträgt 4,76. In einer Lösung mit c = 0,1 mol/L hat nur etwa jedes 75. Molekül sein H⁺ abgegeben.\n\n<span class="formula">CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺</span>\n\nAndere [[carbonsaeure]]n haben dieselbe COOH-Gruppe – und trotzdem kann ihre Säurekonstante mehr als zehntausendmal so groß sein. Entscheidend ist, was am Rest des Moleküls hängt.',
        zh: '乙酸是一种弱酸：它的[[pks_wert]]是 4.76。在 c = 0.1 mol/L 的溶液中，大约每 75 个分子中只有一个放出了 H⁺。\n\n<span class="formula">CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺</span>\n\n其他[[carbonsaeure]]也有同样的 COOH 基团——却可以强上万倍。关键在于分子其余部分连着什么。',
        en: 'Acetic acid is a weak acid: its [[pks_wert]] is 4.76. In a solution with c = 0.1 mol/L only about one molecule in 75 has given away its H⁺.\n\n<span class="formula">CH₃COOH + H₂O ⇌ CH₃COO⁻ + H₃O⁺</span>\n\nOther [[carbonsaeure]]s have the same COOH group – and yet their acid constant can be more than ten thousand times as large. What matters is what hangs on the rest of the molecule.'
      }
    },
    {
      type: 'predict',
      sim: { series: 'cl', idx: 0, hide: true, locked: ['series', 'mol'] },
      text: {
        de: 'Ersetzt man in der CH₃-Gruppe der Essigsäure H-Atome durch Cl-Atome, entstehen Chlor-, Dichlor- und Trichloressigsäure. Wie ändert sich der pKs-Wert von Stufe zu Stufe?',
        zh: '把乙酸 CH₃ 基团中的 H 原子换成 Cl 原子，得到氯乙酸、二氯乙酸和三氯乙酸。pKa 值逐级如何变化？',
        en: 'Replacing H atoms in the CH₃ group of acetic acid by Cl atoms gives chloro-, dichloro- and trichloroacetic acid. How does the pKa change from step to step?'
      },
      options: [
        { de: 'Er wird mit jedem Cl kleiner – die Säure wird stärker.', zh: '每多一个 Cl 就变小——酸变强。', en: 'It gets smaller with each Cl – the acid gets stronger.' },
        { de: 'Er wird mit jedem Cl größer – die Säure wird schwächer.', zh: '每多一个 Cl 就变大——酸变弱。', en: 'It gets larger with each Cl – the acid gets weaker.' },
        { de: 'Er bleibt gleich – das saure H-Atom sitzt ja an der COOH-Gruppe.', zh: '保持不变——酸性 H 原子毕竟在 COOH 基团上。', en: 'It stays the same – the acidic H atom sits on the COOH group after all.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { series: 'cl', idx: 0, hide: false, locked: ['series'] },
      text: {
        de: 'Gehe die Reihe durch: Essigsäure, Chlor-, Dichlor- und Trichloressigsäure. Achte auf die orangefarbenen Kegel und das Leuchten am sauren H-Atom.',
        zh: '依次查看：乙酸、氯乙酸、二氯乙酸和三氯乙酸。注意橙色锥体和酸性 H 原子周围的光晕。',
        en: 'Go through the series: acetic, chloro-, dichloro- and trichloroacetic acid. Watch the orange cones and the glow at the acidic H atom.'
      },
      goal: s => ['cl1', 'cl2', 'cl3'].every(k => s.seen.includes('m:' + k)),
      done: {
        de: 'Chlor ist stärker elektronegativ als Kohlenstoff ([[elektronegativitaet]] 3,2 gegenüber 2,6). Jedes Cl-Atom zieht Bindungselektronen zu sich – über die σ-Bindungen hinweg bis zur COOH-Gruppe. Das ist der **[[induktiver_effekt|induktive Effekt]] (−I-Effekt)**.\n\nZwei Folgen: Die O–H-Bindung wird noch polarer, und vor allem wird die negative Ladung im Anion R–COO⁻ teilweise vom Cl „mitgetragen“ – das Anion wird stabiler. Darum liegt das Gleichgewicht weiter rechts: pKs 4,76 → 2,86 → 1,29 → 0,66. Trichloressigsäure ist bei 0,1 mol/L schon zu etwa drei Vierteln protolysiert.',
        zh: '氯的电负性比碳强（[[elektronegativitaet]] 3.2 对 2.6）。每个 Cl 原子都把成键电子拉向自己——经过 σ 键一直影响到 COOH 基团。这就是**[[induktiver_effekt]]（−I 效应）**。\n\n两个结果：O–H 键更加极性；更重要的是，阴离子 R–COO⁻ 的负电荷部分由 Cl“分担”——阴离子更稳定。所以平衡更偏右：pKa 4.76 → 2.86 → 1.29 → 0.66。在 0.1 mol/L 时，三氯乙酸已经约有四分之三电离。',
        en: 'Chlorine is more electronegative than carbon ([[elektronegativitaet]] 3.2 against 2.6). Every Cl atom pulls bonding electrons towards itself – across the σ bonds all the way to the COOH group. This is the **[[induktiver_effekt]] (−I effect)**.\n\nTwo consequences: the O–H bond becomes even more polar, and above all the negative charge in the anion R–COO⁻ is partly “carried” by the Cl – the anion becomes more stable. So the equilibrium lies further to the right: pKa 4.76 → 2.86 → 1.29 → 0.66. At 0.1 mol/L trichloroacetic acid is already about three quarters protolysed.'
      }
    },
    {
      type: 'task',
      sim: { series: 'hal', idx: 0, hide: false, locked: ['series'] },
      text: {
        de: 'Jetzt trägt die Methylgruppe jeweils ein einziges Halogen-Atom: Brom, Chlor oder Fluor. Vergleiche Brom- und Fluoressigsäure.',
        zh: '现在甲基上各只有一个卤素原子：溴、氯或氟。比较溴乙酸和氟乙酸。',
        en: 'Now the methyl group carries a single halogen atom each time: bromine, chlorine or fluorine. Compare bromo- and fluoroacetic acid.'
      },
      goal: s => s.seen.includes('m:br1') && s.seen.includes('m:f1'),
      done: {
        de: 'Je elektronegativer das Halogen, desto stärker der −I-Effekt: Fluor (4,0) zieht am stärksten, dann Chlor (3,2), dann Brom (3,0). Fluoressigsäure ist mit pKs 2,59 die stärkste der drei. Die Unterschiede sind aber kleiner als beim Hinzufügen weiterer Cl-Atome.',
        zh: '卤素电负性越强，−I 效应越强：氟（4.0）拉电子最强，其次是氯（3.2），然后是溴（3.0）。氟乙酸 pKa 为 2.59，是三者中最强的酸。但这些差别比增加 Cl 原子数目时小。',
        en: 'The more electronegative the halogen, the stronger the −I effect: fluorine (4.0) pulls hardest, then chlorine (3.2), then bromine (3.0). With pKa 2.59 fluoroacetic acid is the strongest of the three. But the differences are smaller than when more Cl atoms are added.'
      }
    },
    {
      type: 'predict',
      sim: { series: 'pos', idx: 0, hide: true, locked: ['series', 'mol'] },
      text: {
        de: 'Butansäure CH₃CH₂CH₂COOH hat drei C-Atome im Rest. Ein Cl-Atom kann am 2., 3. oder 4. C-Atom sitzen (gezählt ab dem C der COOH-Gruppe). Welche Chlorbutansäure ist die stärkste Säure?',
        zh: '丁酸 CH₃CH₂CH₂COOH 的烃基有三个 C 原子。一个 Cl 原子可以连在第 2、3 或 4 个 C 原子上（从 COOH 的 C 开始数）。哪种氯丁酸酸性最强？',
        en: 'Butanoic acid CH₃CH₂CH₂COOH has three C atoms in its chain. A Cl atom can sit on the 2nd, 3rd or 4th C atom (counted from the C of the COOH group). Which chlorobutanoic acid is the strongest acid?'
      },
      options: [
        { de: '2-Chlorbutansäure – Cl direkt neben der COOH-Gruppe', zh: '2-氯丁酸——Cl 紧挨着 COOH 基团', en: '2-chlorobutanoic acid – Cl right next to the COOH group' },
        { de: '4-Chlorbutansäure – Cl am Kettenende', zh: '4-氯丁酸——Cl 在链的末端', en: '4-chlorobutanoic acid – Cl at the end of the chain' },
        { de: 'alle drei gleich stark – es ist ja immer ein Cl-Atom', zh: '三者一样强——毕竟都只有一个 Cl 原子', en: 'all three equally strong – it is always one Cl atom' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { series: 'pos', idx: 0, hide: false, locked: ['series'] },
      text: {
        de: 'Vergleiche Butansäure und die drei Chlorbutansäuren.',
        zh: '比较丁酸和三种氯丁酸。',
        en: 'Compare butanoic acid and the three chlorobutanoic acids.'
      },
      goal: s => ['cb2', 'cb3', 'cb4'].every(k => s.seen.includes('m:' + k)),
      done: {
        de: 'Der induktive Effekt wird über jede σ-Bindung weitergereicht – und dabei stark abgeschwächt. Direkt neben der COOH-Gruppe senkt das Cl den pKs von 4,82 auf 2,86; eine Stelle weiter nur noch auf 4,05, am Kettenende auf 4,52. Nach drei bis vier Bindungen ist vom −I-Effekt kaum noch etwas übrig.',
        zh: '诱导效应沿每个 σ 键传递——同时迅速减弱。Cl 紧挨着 COOH 时把 pKa 从 4.82 降到 2.86；远一个位置时只降到 4.05，在链末端时为 4.52。经过三到四个键后，−I 效应几乎消失。',
        en: 'The inductive effect is passed on across each σ bond – and weakens strongly on the way. Right next to the COOH group the Cl lowers the pKa from 4.82 to 2.86; one position further only to 4.05, at the end of the chain to 4.52. After three or four bonds hardly anything is left of the −I effect.'
      }
    },
    {
      type: 'task',
      sim: { series: 'alk', idx: 0, hide: false, locked: ['series'] },
      text: {
        de: 'Zum Schluss ohne Halogen: Ameisensäure, Essigsäure, Propansäure. Achte auf die blauen Kegel.',
        zh: '最后看不含卤素的酸：甲酸、乙酸、丙酸。注意蓝色锥体。',
        en: 'Finally without halogen: formic, acetic and propanoic acid. Watch the blue cones.'
      },
      goal: s => s.seen.includes('m:fo') && s.seen.includes('m:pr'),
      done: {
        de: 'Alkylgruppen wirken umgekehrt: Sie schieben etwas Elektronendichte zur COOH-Gruppe (**+I-Effekt**). Die negative Ladung des Anions wird dadurch eher verstärkt als verteilt – die Säure wird schwächer. Ameisensäure (ohne Alkylgruppe, pKs 3,75) ist deutlich stärker als Essigsäure (4,76) und Propansäure (4,87).',
        zh: '烷基的作用相反：它们向 COOH 基团推送一些电子密度（**+I 效应**）。阴离子的负电荷因此被加强而不是分散——酸变弱。甲酸（没有烷基，pKa 3.75）明显比乙酸（4.76）和丙酸（4.87）强。',
        en: 'Alkyl groups work the other way: they push some electron density towards the COOH group (**+I effect**). The negative charge of the anion is strengthened rather than spread – the acid becomes weaker. Formic acid (no alkyl group, pKa 3.75) is clearly stronger than acetic acid (4.76) and propanoic acid (4.87).'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Säure ist die stärkste?', zh: '哪种酸最强？', en: 'Which acid is the strongest?' },
          options: [{ de: 'CH₃COOH', zh: 'CH₃COOH', en: 'CH₃COOH' }, { de: 'ClCH₂COOH', zh: 'ClCH₂COOH', en: 'ClCH₂COOH' }, { de: 'Cl₃CCOOH', zh: 'Cl₃CCOOH', en: 'Cl₃CCOOH' }],
          answer: 2,
          explain: { de: 'Drei Cl-Atome ziehen zusammen am stärksten Elektronen ab und stabilisieren das Anion am besten: pKs 0,66.', zh: '三个 Cl 原子合起来拉电子最强，最能稳定阴离子：pKa 0.66。', en: 'Three Cl atoms together pull electrons away most strongly and stabilise the anion best: pKa 0.66.' }
        },
        {
          q: { de: 'Welche der beiden Säuren hat den größeren pKs-Wert?', zh: '这两种酸中哪一种的 pKa 值更大？', en: 'Which of the two acids has the larger pKa?' },
          options: [{ de: 'Fluoressigsäure', zh: '氟乙酸', en: 'fluoroacetic acid' }, { de: 'Chloressigsäure', zh: '氯乙酸', en: 'chloroacetic acid' }, { de: 'Beide haben denselben pKs-Wert.', zh: '两者 pKa 值相同。', en: 'Both have the same pKa.' }],
          answer: 1,
          explain: { de: 'Fluor ist elektronegativer und zieht stärker: Fluoressigsäure ist die stärkere Säure und hat den kleineren pKs (2,59 gegenüber 2,86). Ein größerer pKs bedeutet eine schwächere Säure.', zh: '氟的电负性更强，拉电子更强：氟乙酸是更强的酸，pKa 更小（2.59 对 2.86）。pKa 越大，酸越弱。', en: 'Fluorine is more electronegative and pulls harder: fluoroacetic acid is the stronger acid with the smaller pKa (2.59 against 2.86). A larger pKa means a weaker acid.' }
        },
        {
          q: { de: 'Warum ist Trichloressigsäure eine viel stärkere Säure als Essigsäure?', zh: '为什么三氯乙酸比乙酸强得多？', en: 'Why is trichloroacetic acid a much stronger acid than acetic acid?' },
          options: [{ de: 'Die Cl-Atome ziehen Elektronen ab und verteilen die negative Ladung des Anions.', zh: 'Cl 原子吸引电子，使阴离子的负电荷分散。', en: 'The Cl atoms pull electrons away and spread the negative charge of the anion.' }, { de: 'Die Cl-Atome geben selbst H⁺-Ionen ab.', zh: 'Cl 原子本身放出 H⁺ 离子。', en: 'The Cl atoms give off H⁺ ions themselves.' }, { de: 'Trichloressigsäure enthält mehr H-Atome als Essigsäure.', zh: '三氯乙酸含有的 H 原子比乙酸多。', en: 'Trichloroacetic acid contains more H atoms than acetic acid.' }],
          answer: 0,
          explain: { de: 'Das saure H-Atom ist in beiden Säuren das H der COOH-Gruppe. Der −I-Effekt der Cl-Atome macht das Anion stabiler, darum wird das H⁺ leichter abgegeben.', zh: '两种酸中的酸性 H 原子都是 COOH 基团上的 H。Cl 原子的 −I 效应使阴离子更稳定，所以 H⁺ 更容易放出。', en: 'In both acids the acidic H atom is the H of the COOH group. The −I effect of the Cl atoms makes the anion more stable, so the H⁺ is given off more easily.' }
        },
        {
          q: { de: 'Welche Säure ist die schwächste?', zh: '哪种酸最弱？', en: 'Which acid is the weakest?' },
          options: [{ de: 'HCOOH', zh: 'HCOOH', en: 'HCOOH' }, { de: 'CH₃COOH', zh: 'CH₃COOH', en: 'CH₃COOH' }, { de: 'CH₃CH₂COOH', zh: 'CH₃CH₂COOH', en: 'CH₃CH₂COOH' }],
          answer: 2,
          explain: { de: 'Alkylgruppen schieben Elektronen (+I). Die Ethylgruppe tut das etwas stärker als die Methylgruppe, Ameisensäure hat gar keine: pKs 4,87 > 4,76 > 3,75.', zh: '烷基推电子（+I）。乙基比甲基稍强，甲酸则没有烷基：pKa 4.87 > 4.76 > 3.75。', en: 'Alkyl groups push electrons (+I). The ethyl group does so a little more than the methyl group, and formic acid has none: pKa 4.87 > 4.76 > 3.75.' }
        }
      ]
    }
  ]
});
