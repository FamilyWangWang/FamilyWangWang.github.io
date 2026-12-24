/* B-D06 · Warum Komplexe farbig sind / 配合物为什么有颜色 / Why complexes are coloured */
Lab.lesson({
  id: 'B-D06',
  requires: [{ src: 'sims/complex3d.js', module: true }],
  sim: () => Sims.complex3d({ mode: 'split', list: ['ti', 'cuw', 'cua'], cx: 'ti' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'split', cx: 'ti', orb: 'none', exc: false, reset: true, locked: ['cx', 'orb', 'exc'] },
      text: {
        de: 'Viele Komplexe der Übergangsmetalle sind farbig: Kupfersulfat-Lösung ist blau, Nickelsalze sind grün. Woher kommt die Farbe?\n\nDas Zentralion hat fünf **d-Orbitale**. Im freien Ion haben sie alle dieselbe Energie. Im Komplex nähern sich die Liganden mit ihren Elektronenpaaren entlang der drei Achsen. d-Orbitale, die genau auf die Liganden zeigen, werden stärker abgestoßen als die anderen – ihre Energie steigt. Man nennt das **Ligandenfeld-Aufspaltung**.',
        zh: '许多过渡金属配合物有颜色：硫酸铜溶液是蓝色的，镍盐是绿色的。颜色从哪里来？\n\n中心离子有五个 **d 轨道**。在自由离子中它们能量相同。在配合物中，配体带着电子对沿三个坐标轴靠近。正好指向配体的 d 轨道比其他轨道受到更强的排斥——能量升高。这叫做**配体场分裂**。',
        en: 'Many complexes of the transition metals are coloured: copper sulfate solution is blue, nickel salts are green. Where does the colour come from?\n\nThe central ion has five **d orbitals**. In the free ion they all have the same energy. In a complex the ligands approach with their electron pairs along the three axes. d orbitals that point straight at the ligands are repelled more strongly than the others – their energy rises. This is called **ligand field splitting**.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'split', cx: 'ti', orb: 'none', exc: false, locked: ['cx', 'exc'] },
      text: {
        de: 'Zeige die e_g-Orbitale an.',
        zh: '显示 e_g 轨道。',
        en: 'Show the e_g orbitals.'
      },
      goal: s => s.seen.includes('orb:eg'),
      done: {
        de: 'Die beiden e_g-Orbitale d(z²) und d(x²−y²) zeigen mit ihren Lappen direkt auf die sechs Liganden. Ein Elektron in diesen Orbitalen wird stark abgestoßen – sie liegen energetisch höher.',
        zh: '两个 e_g 轨道 d(z²) 和 d(x²−y²) 的波瓣正好指向六个配体。这些轨道中的电子受到强烈排斥——它们的能量较高。',
        en: 'The two e_g orbitals d(z²) and d(x²−y²) point with their lobes straight at the six ligands. An electron in these orbitals is strongly repelled – they lie higher in energy.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'split', cx: 'ti', orb: 'eg', exc: false, locked: ['cx', 'exc'] },
      text: {
        de: 'Und jetzt die t₂g-Orbitale.',
        zh: '现在显示 t₂g 轨道。',
        en: 'And now the t₂g orbitals.'
      },
      goal: s => s.seen.includes('orb:t2g'),
      done: {
        de: 'Die drei t₂g-Orbitale d(xy), d(xz) und d(yz) zeigen zwischen die Liganden – sie werden weniger abgestoßen und liegen tiefer. Der Energieabstand zwischen den beiden Gruppen ist die **Aufspaltungsenergie Δ**.',
        zh: '三个 t₂g 轨道 d(xy)、d(xz) 和 d(yz) 指向配体之间——受到的排斥较小，能量较低。两组轨道之间的能量差就是**分裂能 Δ**。',
        en: 'The three t₂g orbitals d(xy), d(xz) and d(yz) point between the ligands – they are repelled less and lie lower. The energy gap between the two groups is the **splitting energy Δ**.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'split', cx: 'ti', orb: 't2g', exc: false, locked: ['cx', 'orb'] },
      text: {
        de: '[Ti(H₂O)₆]³⁺ hat nur ein d-Elektron. Strahle Licht ein.',
        zh: '[Ti(H₂O)₆]³⁺ 只有一个 d 电子。照射光。',
        en: '[Ti(H₂O)₆]³⁺ has only one d electron. Shine light on it.'
      },
      goal: s => s.seen.includes('exc:ti'),
      done: {
        de: 'Das Elektron springt vom t₂g- in ein e_g-Orbital. Dazu nimmt es genau die Energie Δ ≈ 239 kJ/mol auf – das entspricht Licht der Wellenlänge 500 nm (blaugrün). Die Absorption ist breit und reicht bis ins Gelbe. Dieser Teil fehlt im durchgelassenen Licht. Das übrige Licht – vor allem Rot und Blau – sehen wir zusammen als **Violett**, die Komplementärfarbe.',
        zh: '电子从 t₂g 轨道跃迁到 e_g 轨道。为此它正好吸收能量 Δ ≈ 239 kJ/mol——相当于波长 500 nm 的光（蓝绿色）。这个吸收带很宽，一直延伸到黄光。透过的光中缺少这一部分。剩下的光——主要是红光和蓝光——在我们看来合起来是**紫色**，即互补色。',
        en: 'The electron jumps from a t₂g into an e_g orbital. For this it takes up exactly the energy Δ ≈ 239 kJ/mol – which corresponds to light of wavelength 500 nm (blue-green). The absorption band is broad and reaches into the yellow. This part is missing from the light that passes through. We see the rest – mainly red and blue – together as **violet**, the complementary colour.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'split', cx: 'cuw', orb: 'none', exc: false, locked: ['cx', 'orb', 'exc'] },
      text: {
        de: 'Ammoniak-Liganden spalten die d-Orbitale stärker auf als Wasser-Liganden (Δ wird größer). Gibt man zu hellblauer [Cu(H₂O)₆]²⁺-Lösung Ammoniak, ersetzen vier NH₃ vier H₂O. Wie ändert sich das absorbierte Licht?',
        zh: '氨配体使 d 轨道的分裂比水配体更大（Δ 变大）。向浅蓝色的 [Cu(H₂O)₆]²⁺ 溶液中加入氨水，四个 NH₃ 取代四个 H₂O。被吸收的光会怎样变化？',
        en: 'Ammonia ligands split the d orbitals more strongly than water ligands (Δ gets larger). If ammonia is added to light-blue [Cu(H₂O)₆]²⁺ solution, four NH₃ replace four H₂O. How does the absorbed light change?'
      },
      options: [
        { de: 'Es wird Licht kürzerer Wellenlänge (höherer Energie) absorbiert.', zh: '吸收波长更短（能量更高）的光。', en: 'Light of shorter wavelength (higher energy) is absorbed.' },
        { de: 'Es wird Licht längerer Wellenlänge absorbiert.', zh: '吸收波长更长的光。', en: 'Light of longer wavelength is absorbed.' },
        { de: 'Es ändert sich nichts, das Zentralion bleibt ja Cu²⁺.', zh: '没有变化，因为中心离子仍是 Cu²⁺。', en: 'Nothing changes, the central ion is still Cu²⁺.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'split', cx: 'cuw', orb: 'none', exc: false, locked: ['orb'] },
      text: {
        de: 'Strahle Licht auf beide Kupfer-Komplexe ein und vergleiche.',
        zh: '分别照射两种铜配合物并进行比较。',
        en: 'Shine light on both copper complexes and compare.'
      },
      goal: s => s.seen.includes('exc:cuw') && s.seen.includes('exc:cua'),
      done: {
        de: '[Cu(H₂O)₆]²⁺: Δ ≈ 150 kJ/mol, absorbiert wird rotes und infrarotes Licht um 800 nm → hellblau.\n[Cu(NH₃)₄(H₂O)₂]²⁺: Δ ≈ 199 kJ/mol, absorbiert wird orangefarbenes Licht um 600 nm → tiefblau.\n\nLiganden kann man nach der Größe von Δ ordnen (**spektrochemische Reihe**): Cl⁻ < H₂O < NH₃ < en < CN⁻. Dass bei Cu²⁺ die beiden axialen Liganden weiter entfernt sind, ist im Modell zu sehen.',
        zh: '[Cu(H₂O)₆]²⁺：Δ ≈ 150 kJ/mol，吸收约 800 nm 的红光和红外线 → 浅蓝色。\n[Cu(NH₃)₄(H₂O)₂]²⁺：Δ ≈ 199 kJ/mol，吸收约 600 nm 的橙光 → 深蓝色。\n\n配体可以按 Δ 的大小排序（**光谱化学序列**）：Cl⁻ < H₂O < NH₃ < en < CN⁻。在模型中可以看到 Cu²⁺ 的两个轴向配体离得更远。',
        en: '[Cu(H₂O)₆]²⁺: Δ ≈ 150 kJ/mol, red and infrared light around 800 nm is absorbed → light blue.\n[Cu(NH₃)₄(H₂O)₂]²⁺: Δ ≈ 199 kJ/mol, orange light around 600 nm is absorbed → deep blue.\n\nLigands can be ordered by the size of Δ (**spectrochemical series**): Cl⁻ < H₂O < NH₃ < en < CN⁻. The model shows that for Cu²⁺ the two axial ligands are further away.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum sind Komplexe des Zn²⁺ (d¹⁰) farblos?', zh: '为什么 Zn²⁺（d¹⁰）的配合物是无色的？', en: 'Why are complexes of Zn²⁺ (d¹⁰) colourless?' },
          options: [{ de: 'Alle d-Orbitale sind voll besetzt – kein Elektron kann von t₂g nach e_g springen.', zh: '所有 d 轨道都已填满——没有电子能从 t₂g 跃迁到 e_g。', en: 'All d orbitals are full – no electron can jump from t₂g to e_g.' }, { de: 'Zn²⁺ bildet keine Komplexe.', zh: 'Zn²⁺ 不形成配合物。', en: 'Zn²⁺ forms no complexes.' }, { de: 'Zn²⁺ absorbiert das ganze sichtbare Licht.', zh: 'Zn²⁺ 吸收所有可见光。', en: 'Zn²⁺ absorbs all visible light.' }],
          answer: 0,
          explain: { de: 'Für einen d-d-Übergang braucht man ein Elektron in t₂g und einen freien Platz in e_g. Bei d¹⁰ ist e_g voll.', zh: 'd-d 跃迁需要 t₂g 中有电子、e_g 中有空位。d¹⁰ 的 e_g 已满。', en: 'A d–d transition needs an electron in t₂g and a free place in e_g. With d¹⁰, e_g is full.' }
        },
        {
          q: { de: 'Eine Lösung absorbiert vor allem orangefarbenes Licht. Welche Farbe hat sie?', zh: '某溶液主要吸收橙光。它是什么颜色？', en: 'A solution mainly absorbs orange light. What colour is it?' },
          options: [{ de: 'blau', zh: '蓝色', en: 'blue' }, { de: 'orange', zh: '橙色', en: 'orange' }, { de: 'rot', zh: '红色', en: 'red' }],
          answer: 0,
          explain: { de: 'Man sieht die Komplementärfarbe des absorbierten Lichts: zu Orange ist das Blau.', zh: '我们看到的是被吸收光的互补色：橙色的互补色是蓝色。', en: 'You see the complementary colour of the absorbed light: for orange that is blue.' }
        },
        {
          q: { de: 'Was bewirkt ein Ligand mit großer Aufspaltung Δ?', zh: '分裂能 Δ 大的配体会产生什么效果？', en: 'What does a ligand with a large splitting Δ do?' },
          options: [{ de: 'Der Komplex absorbiert Licht kürzerer Wellenlänge.', zh: '配合物吸收波长更短的光。', en: 'The complex absorbs light of shorter wavelength.' }, { de: 'Der Komplex absorbiert Licht längerer Wellenlänge.', zh: '配合物吸收波长更长的光。', en: 'The complex absorbs light of longer wavelength.' }, { de: 'Der Komplex wird farblos.', zh: '配合物变成无色。', en: 'The complex becomes colourless.' }],
          answer: 0,
          explain: { de: 'Größeres Δ bedeutet: Das Licht muss mehr Energie liefern. Energiereicheres Licht hat eine kürzere Wellenlänge (E = h·c/λ).', zh: 'Δ 越大，光必须提供的能量越多。能量越高的光波长越短（E = h·c/λ）。', en: 'A larger Δ means the light has to supply more energy. Light with more energy has a shorter wavelength (E = h·c/λ).' }
        }
      ]
    }
  ]
});
