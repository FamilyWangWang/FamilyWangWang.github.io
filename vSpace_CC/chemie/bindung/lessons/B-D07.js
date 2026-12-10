/* B-D07 · Ligandenaustausch und Komplexstabilität / 配体交换与配合物稳定性 / Ligand exchange and complex stability */
Lab.lesson({
  id: 'B-D07',
  requires: [{ src: 'sims/complex3d.js', module: true }],
  sim: () => Sims.complex3d({ mode: 'exch', list: ['cuw'], cx: 'cuw' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'exch', n: 0, edta: false, reset: true, locked: ['add'] },
      text: {
        de: 'Löst man Kupfersulfat in Wasser, ist jedes Cu²⁺-Ion von sechs Wasser-Molekülen umgeben: [Cu(H₂O)₆]²⁺ – die Lösung ist hellblau. Vier Wasser-Moleküle sitzen in einer Ebene (äquatorial), zwei weiter entfernt oben und unten (axial).\n\nAuch Wasser ist ein Ligand. Gibt man einen anderen Liganden dazu, kann er die Wasser-Moleküle verdrängen: ein **Ligandenaustausch**. Er ist eine Gleichgewichtsreaktion.',
        zh: '把硫酸铜溶于水，每个 Cu²⁺ 离子被六个水分子包围：[Cu(H₂O)₆]²⁺——溶液呈浅蓝色。四个水分子位于同一平面上（赤道位置），两个在上下方，离得较远（轴向位置）。\n\n水也是配体。加入另一种配体时，它可以取代水分子：这就是**配体交换**。它是一个平衡反应。',
        en: 'If copper sulfate is dissolved in water, each Cu²⁺ ion is surrounded by six water molecules: [Cu(H₂O)₆]²⁺ – the solution is light blue. Four water molecules sit in one plane (equatorial), two further away above and below (axial).\n\nWater is a ligand too. If another ligand is added, it can push the water molecules out: a **ligand exchange**. It is an equilibrium reaction.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'exch', n: 0, edta: false, locked: [] },
      text: {
        de: 'Gib schrittweise Ammoniak dazu, bis vier NH₃ gebunden sind.',
        zh: '逐步加入氨，直到结合了四个 NH₃。',
        en: 'Add ammonia step by step until four NH₃ are bound.'
      },
      goal: s => s.seen.includes('n:4'),
      done: {
        de: 'NH₃ verdrängt nacheinander die vier äquatorialen Wasser-Moleküle. Es entsteht der tiefblaue Kupfer-Tetrammin-Komplex [Cu(NH₃)₄(H₂O)₂]²⁺, oft kurz [Cu(NH₃)₄]²⁺ geschrieben. Die tiefblaue Farbe dient als **Nachweis für Cu²⁺-Ionen**. (Im Reagenzglas fällt bei wenig Ammoniak zuerst hellblaues Kupferhydroxid aus, das sich im Überschuss mit tiefblauer Farbe löst.)\n\nFür das Gesamtgleichgewicht gilt das Massenwirkungsgesetz (Wasser wird nicht mitgeschrieben):\n\n<span class="formula">β₄ = c([Cu(NH₃)₄]²⁺) / ( c(Cu²⁺) · c⁴(NH₃) ) ≈ 10¹³ L⁴/mol⁴</span>',
        zh: 'NH₃ 依次取代四个赤道位置的水分子，生成深蓝色的四氨合铜配合物 [Cu(NH₃)₄(H₂O)₂]²⁺，常简写为 [Cu(NH₃)₄]²⁺。这种深蓝色可用来**检验 Cu²⁺ 离子**。（在试管中，氨水少量时先生成浅蓝色的氢氧化铜沉淀，氨水过量时沉淀溶解，溶液变成深蓝色。）\n\n总平衡遵循质量作用定律（水不写入）：\n\n<span class="formula">β₄ = c([Cu(NH₃)₄]²⁺) / ( c(Cu²⁺) · c⁴(NH₃) ) ≈ 10¹³ L⁴/mol⁴</span>',
        en: 'NH₃ pushes out the four equatorial water molecules one after the other. The deep-blue copper tetrammine complex [Cu(NH₃)₄(H₂O)₂]²⁺ forms, often written as [Cu(NH₃)₄]²⁺ for short. The deep-blue colour is used as a **test for Cu²⁺ ions**. (In the test tube a little ammonia first precipitates light-blue copper hydroxide, which dissolves in excess with a deep-blue colour.)\n\nThe overall equilibrium follows the law of mass action (water is not written):\n\n<span class="formula">β₄ = c([Cu(NH₃)₄]²⁺) / ( c(Cu²⁺) · c⁴(NH₃) ) ≈ 10¹³ L⁴/mol⁴</span>'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'exch', n: 4, edta: false, locked: ['add'] },
      text: {
        de: 'Zur tiefblauen Lösung gibt man EDTA (sechszähnig). Für [Cu(edta)]²⁻ ist K ≈ 10¹⁹, für den Tetrammin-Komplex β₄ ≈ 10¹³. Was passiert?',
        zh: '向深蓝色溶液中加入 EDTA（六齿配体）。[Cu(edta)]²⁻ 的 K ≈ 10¹⁹，四氨合铜配合物的 β₄ ≈ 10¹³。会发生什么？',
        en: 'EDTA (hexadentate) is added to the deep-blue solution. For [Cu(edta)]²⁻, K ≈ 10¹⁹; for the tetrammine complex, β₄ ≈ 10¹³. What happens?'
      },
      options: [
        { de: 'EDTA verdrängt alle Liganden; die Farbe wird heller blau.', zh: 'EDTA 取代所有配体；颜色变成较浅的蓝色。', en: 'EDTA pushes out all ligands; the colour turns a lighter blue.' },
        { de: 'Nichts – die NH₃-Liganden bleiben gebunden.', zh: '什么也不发生——NH₃ 配体仍然结合着。', en: 'Nothing – the NH₃ ligands stay bound.' },
        { de: 'EDTA ersetzt nur die beiden axialen Wasser-Moleküle.', zh: 'EDTA 只取代两个轴向水分子。', en: 'EDTA replaces only the two axial water molecules.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'exch', n: 4, edta: false, locked: [] },
      text: {
        de: 'Gib EDTA dazu.',
        zh: '加入 EDTA。',
        en: 'Add EDTA.'
      },
      goal: s => s.seen.includes('edta'),
      done: {
        de: '<span class="formula">[Cu(NH₃)₄(H₂O)₂]²⁺ + edta⁴⁻ → [Cu(edta)]²⁻ + 4 NH₃ + 2 H₂O</span>\n\nDer Ligandenaustausch läuft in Richtung des **stabileren Komplexes** – des Komplexes mit der größeren Stabilitätskonstante. Aus 2 Teilchen werden 7: Der Chelateffekt treibt die Reaktion an.',
        zh: '<span class="formula">[Cu(NH₃)₄(H₂O)₂]²⁺ + edta⁴⁻ → [Cu(edta)]²⁻ + 4 NH₃ + 2 H₂O</span>\n\n配体交换朝着**更稳定的配合物**——稳定常数更大的配合物——方向进行。2 个粒子变成 7 个：螯合效应推动了反应。',
        en: '<span class="formula">[Cu(NH₃)₄(H₂O)₂]²⁺ + edta⁴⁻ → [Cu(edta)]²⁻ + 4 NH₃ + 2 H₂O</span>\n\nLigand exchange runs towards the **more stable complex** – the one with the larger stability constant. 2 particles become 7: the chelate effect drives the reaction.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wohin verschiebt ein großer Überschuss an NH₃ das Gleichgewicht [Cu(H₂O)₆]²⁺ + 4 NH₃ ⇌ [Cu(NH₃)₄(H₂O)₂]²⁺ + 4 H₂O?', zh: '大量过量的 NH₃ 使平衡 [Cu(H₂O)₆]²⁺ + 4 NH₃ ⇌ [Cu(NH₃)₄(H₂O)₂]²⁺ + 4 H₂O 向哪边移动？', en: 'Where does a large excess of NH₃ shift the equilibrium [Cu(H₂O)₆]²⁺ + 4 NH₃ ⇌ [Cu(NH₃)₄(H₂O)₂]²⁺ + 4 H₂O?' },
          options: [{ de: 'nach rechts, zum Tetrammin-Komplex', zh: '向右，生成四氨合铜配合物', en: 'to the right, towards the tetrammine complex' }, { de: 'nach links', zh: '向左', en: 'to the left' }, { de: 'gar nicht', zh: '不移动', en: 'not at all' }],
          answer: 0,
          explain: { de: 'Nach Le Chatelier wird zugegebenes NH₃ verbraucht: Das Gleichgewicht verschiebt sich zum Tetrammin-Komplex.', zh: '根据勒夏特列原理，加入的 NH₃ 会被消耗：平衡向四氨合铜配合物方向移动。', en: 'By Le Chatelier, added NH₃ is used up: the equilibrium shifts towards the tetrammine complex.' }
        },
        {
          q: { de: 'Komplex A hat lg K = 8, Komplex B mit demselben Metall-Ion lg K = 15. Welcher Ligand verdrängt den anderen?', zh: '配合物 A 的 lg K = 8，同一金属离子的配合物 B 的 lg K = 15。哪种配体会取代另一种？', en: 'Complex A has lg K = 8, complex B with the same metal ion lg K = 15. Which ligand pushes out the other?' },
          options: [{ de: 'der Ligand von B', zh: 'B 的配体', en: 'the ligand of B' }, { de: 'der Ligand von A', zh: 'A 的配体', en: 'the ligand of A' }, { de: 'keiner', zh: '都不会', en: 'neither' }],
          answer: 0,
          explain: { de: 'Der Austausch läuft zum Komplex mit der größeren Stabilitätskonstante – hier B, 10⁷-mal stabiler.', zh: '交换朝稳定常数更大的配合物方向进行——这里是 B，稳定 10⁷ 倍。', en: 'The exchange runs towards the complex with the larger stability constant – here B, 10⁷ times more stable.' }
        },
        {
          q: { de: 'Woran erkennt man Cu²⁺-Ionen in einer Lösung?', zh: '怎样检验溶液中的 Cu²⁺ 离子？', en: 'How can you detect Cu²⁺ ions in a solution?' },
          options: [{ de: 'Mit Ammoniak entsteht eine tiefblaue Farbe.', zh: '加入氨水后出现深蓝色。', en: 'With ammonia a deep-blue colour appears.' }, { de: 'Mit Wasser entsteht ein weißer Niederschlag.', zh: '加水后产生白色沉淀。', en: 'With water a white precipitate forms.' }, { de: 'Mit EDTA wird die Lösung rot.', zh: '加入 EDTA 后溶液变红。', en: 'With EDTA the solution turns red.' }],
          answer: 0,
          explain: { de: 'Der Tetrammin-Komplex [Cu(NH₃)₄(H₂O)₂]²⁺ ist intensiv tiefblau – ein empfindlicher Nachweis.', zh: '四氨合铜配合物 [Cu(NH₃)₄(H₂O)₂]²⁺ 呈浓烈的深蓝色——这是灵敏的检验方法。', en: 'The tetrammine complex [Cu(NH₃)₄(H₂O)₂]²⁺ is intensely deep blue – a sensitive test.' }
        }
      ]
    }
  ]
});
