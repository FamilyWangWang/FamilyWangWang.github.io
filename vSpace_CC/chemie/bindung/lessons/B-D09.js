/* B-D09 · Elektronenkonfiguration und Ionisierungsenergien / 电子排布与逐级电离能 / Electron configuration and ionisation energies */
Lab.lesson({
  id: 'B-D09',
  requires: [{ src: 'sims/orbit3d.js', module: true }],
  sim: () => Sims.orbit3d({ mode: 'config', Z: 6 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'config', Z: 6, locked: ['Z'] },
      text: {
        de: 'Die [[elektronenkonfiguration]] gibt an, wie die Elektronen eines Atoms auf die Orbitale verteilt sind. Jedes Kästchen ist ein Orbital, jeder Pfeil ein Elektron. Drei Regeln:\n\n1. **Energieprinzip**: Die Orbitale werden nach steigender Energie besetzt: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.\n2. **[[pauli_prinzip]]**: In ein Orbital passen höchstens zwei Elektronen, mit entgegengesetztem Spin (↑↓).\n3. **[[hundsche_regel]]**: Gleichwertige Orbitale (z. B. die drei 2p) werden erst einzeln mit parallelem Spin besetzt.\n\nKohlenstoff (Z = 6): 1s² 2s² 2p², mit zwei ungepaarten Elektronen in zwei verschiedenen 2p-Orbitalen.',
        zh: '[[elektronenkonfiguration]]表示一个原子的电子在各轨道中如何分布。每个方框是一个轨道，每个箭头是一个电子。三条规则：\n\n1. **能量最低原理**：按能量升高的顺序填充轨道：1s、2s、2p、3s、3p、4s、3d、4p。\n2. **[[pauli_prinzip]]**：一个轨道最多容纳两个电子，且自旋相反（↑↓）。\n3. **[[hundsche_regel]]**：能量相同的轨道（例如三个 2p）先以平行自旋各填一个电子。\n\n碳（Z = 6）：1s² 2s² 2p²，在两个不同的 2p 轨道中有两个未成对电子。',
        en: 'The [[elektronenkonfiguration]] tells how the electrons of an atom are distributed over the orbitals. Each box is an orbital, each arrow an electron. Three rules:\n\n1. **Aufbau principle**: orbitals are filled in order of increasing energy: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.\n2. **[[pauli_prinzip]]**: an orbital holds at most two electrons, with opposite spin (↑↓).\n3. **[[hundsche_regel]]**: equivalent orbitals (e.g. the three 2p) are first filled singly with parallel spin.\n\nCarbon (Z = 6): 1s² 2s² 2p², with two unpaired electrons in two different 2p orbitals.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'config', Z: 6, reset: true },
      text: {
        de: 'Gehe zu Stickstoff (Z = 7). Wo landet das siebte Elektron?',
        zh: '调到氮（Z = 7）。第七个电子到哪里去了？',
        en: 'Go to nitrogen (Z = 7). Where does the seventh electron go?'
      },
      goal: s => s.seen.includes('Z:7'),
      done: {
        de: 'Nach der Hundschen Regel in das noch leere dritte 2p-Orbital: 1s² 2s² 2p³ mit drei ungepaarten Elektronen. Erst Sauerstoff (Z = 8) bringt das erste Elektronenpaar in einem 2p-Orbital.',
        zh: '根据洪特规则，进入仍空着的第三个 2p 轨道：1s² 2s² 2p³，有三个未成对电子。到了氧（Z = 8），2p 轨道中才出现第一对电子。',
        en: 'By Hund\'s rule into the still empty third 2p orbital: 1s² 2s² 2p³ with three unpaired electrons. Only oxygen (Z = 8) brings the first electron pair into a 2p orbital.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'config', Z: 18, hide: true, locked: ['Z'] },
      text: {
        de: 'Argon (Z = 18) hat 1s² 2s² 2p⁶ 3s² 3p⁶. Die 3d-Orbitale sind noch leer. In welches Orbital kommt beim Kalium (Z = 19) das neue Elektron? Benutze die Reihenfolge des Energieprinzips.',
        zh: '氩（Z = 18）的电子排布是 1s² 2s² 2p⁶ 3s² 3p⁶，3d 轨道还空着。钾（Z = 19）的新电子进入哪个轨道？请按照能量最低原理的顺序判断。',
        en: 'Argon (Z = 18) has 1s² 2s² 2p⁶ 3s² 3p⁶. The 3d orbitals are still empty. Into which orbital does the new electron go for potassium (Z = 19)? Use the order of the Aufbau principle.'
      },
      options: [
        { de: '4s', zh: '4s', en: '4s' },
        { de: '3d', zh: '3d', en: '3d' },
        { de: '4p', zh: '4p', en: '4p' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'config', Z: 18, reset: true },
      text: {
        de: 'Überprüfe: Gehe zu Kalium (Z = 19).',
        zh: '检验一下：调到钾（Z = 19）。',
        en: 'Check: go to potassium (Z = 19).'
      },
      goal: s => s.seen.includes('Z:19'),
      done: {
        de: 'Kalium: [Ar] 4s¹. Das 4s-Orbital liegt energetisch etwas tiefer als 3d und wird zuerst besetzt. Darum beginnt mit Kalium die 4. Periode, und es ist wie Natrium ein Alkalimetall mit einem Valenzelektron.',
        zh: '钾：[Ar] 4s¹。4s 轨道的能量比 3d 略低，所以先被填充。因此第 4 周期从钾开始，钾和钠一样是有一个价电子的碱金属。',
        en: 'Potassium: [Ar] 4s¹. The 4s orbital is slightly lower in energy than 3d and is filled first. That is why the 4th period starts with potassium, an alkali metal with one valence electron like sodium.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'config', Z: 20, hide: true, locked: ['Z'] },
      text: {
        de: 'Ab Scandium (Z = 21) werden nach 4s² die fünf 3d-Orbitale gefüllt. Wie viele ungepaarte Elektronen hat Mangan (Z = 25, [Ar] 3d⁵ 4s²)?',
        zh: '从钪（Z = 21）开始，在 4s² 之后填充五个 3d 轨道。锰（Z = 25，[Ar] 3d⁵ 4s²）有几个未成对电子？',
        en: 'From scandium (Z = 21) on, the five 3d orbitals are filled after 4s². How many unpaired electrons does manganese (Z = 25, [Ar] 3d⁵ 4s²) have?'
      },
      options: [
        { de: '5', zh: '5', en: '5' },
        { de: '1', zh: '1', en: '1' },
        { de: '7', zh: '7', en: '7' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'config', Z: 23, reset: true },
      text: {
        de: 'Überprüfe: Gehe von Vanadium (Z = 23) zu Mangan (Z = 25). Achte unterwegs auf Chrom (Z = 24).',
        zh: '检验一下：从钒（Z = 23）调到锰（Z = 25）。途中注意铬（Z = 24）。',
        en: 'Check: go from vanadium (Z = 23) to manganese (Z = 25). Watch chromium (Z = 24) on the way.'
      },
      goal: s => s.seen.includes('Z:25'),
      done: {
        de: 'Mangan: fünf 3d-Orbitale mit je einem Elektron, alle parallel: 5 ungepaarte. Chrom ist eine Ausnahme: gemessen wird [Ar] 3d⁵ 4s¹ statt 3d⁴ 4s², weil eine halb gefüllte d-Unterschale besonders stabil ist (6 ungepaarte Elektronen). Ebenso Kupfer: [Ar] 3d¹⁰ 4s¹.',
        zh: '锰：五个 3d 轨道各有一个电子，自旋全部平行：5 个未成对电子。铬是一个例外：实测为 [Ar] 3d⁵ 4s¹，而不是 3d⁴ 4s²，因为半充满的 d 亚层特别稳定（6 个未成对电子）。铜也一样：[Ar] 3d¹⁰ 4s¹。',
        en: 'Manganese: five 3d orbitals with one electron each, all parallel: 5 unpaired. Chromium is an exception: measured is [Ar] 3d⁵ 4s¹ instead of 3d⁴ 4s², because a half-filled d subshell is especially stable (6 unpaired electrons). Likewise copper: [Ar] 3d¹⁰ 4s¹.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'ie', el: 'Na', locked: ['el'] },
      text: {
        de: 'Die Konfiguration lässt sich messen. Man entfernt die Elektronen eines Atoms nacheinander und misst jedes Mal die nötige Energie: die 1., 2., 3. … [[ionisierungsenergie]] I₁, I₂, I₃ …\n\nNatrium (1s² 2s² 2p⁶ 3s¹): I₁ = 496 kJ/mol ist klein, das 3s-Elektron ist weit vom Kern entfernt. Für I₂ muss ein Elektron aus der vollen 2. Schale heraus, die viel näher am Kern liegt: 4562 kJ/mol, mehr als das Neunfache. Die Säulen sind logarithmisch skaliert; rot sind die Elektronen der inneren Schalen.',
        zh: '电子排布是可以测量的。把一个原子的电子一个一个地移走，每次测量所需的能量：第 1、2、3……[[ionisierungsenergie]] I₁、I₂、I₃……\n\n钠（1s² 2s² 2p⁶ 3s¹）：I₁ = 496 kJ/mol 很小，3s 电子离核很远。要得到 I₂，必须从已充满的第 2 层中移走一个电子，而第 2 层离核近得多：4562 kJ/mol，是原来的九倍多。柱子按对数刻度绘制；红色表示内层的电子。',
        en: 'The configuration can be measured. One removes the electrons of an atom one after another and measures the energy needed each time: the 1st, 2nd, 3rd … [[ionisierungsenergie]] I₁, I₂, I₃ …\n\nSodium (1s² 2s² 2p⁶ 3s¹): I₁ = 496 kJ/mol is small, the 3s electron is far from the nucleus. For I₂ an electron must leave the full 2nd shell, which is much closer to the nucleus: 4562 kJ/mol, more than nine times as much. The columns use a logarithmic scale; red marks the electrons of the inner shells.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'ie', el: 'Na', hide: true, locked: ['el'] },
      text: {
        de: 'Magnesium hat die Konfiguration 1s² 2s² 2p⁶ 3s². Zwischen welchen Ionisierungsenergien liegt der größte Sprung?',
        zh: '镁的电子排布是 1s² 2s² 2p⁶ 3s²。最大的跃升出现在哪两级电离能之间？',
        en: 'Magnesium has the configuration 1s² 2s² 2p⁶ 3s². Between which ionisation energies is the largest jump?'
      },
      options: [
        { de: 'Zwischen I₂ und I₃', zh: 'I₂ 和 I₃ 之间', en: 'Between I₂ and I₃' },
        { de: 'Zwischen I₁ und I₂', zh: 'I₁ 和 I₂ 之间', en: 'Between I₁ and I₂' },
        { de: 'Zwischen I₃ und I₄', zh: 'I₃ 和 I₄ 之间', en: 'Between I₃ and I₄' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'ie', el: 'Na', reset: true },
      text: {
        de: 'Überprüfe: Wähle Magnesium.',
        zh: '检验一下：选择镁。',
        en: 'Check: choose magnesium.'
      },
      goal: s => s.seen.includes('el:Mg'),
      done: {
        de: 'I₂ = 1451, I₃ = 7733 kJ/mol: Faktor 5,3. Die beiden 3s-Elektronen sind Valenzelektronen, das dritte kommt aus der 2. Schale. Darum bildet Magnesium Mg²⁺-Ionen.',
        zh: 'I₂ = 1451，I₃ = 7733 kJ/mol：5.3 倍。两个 3s 电子是价电子，第三个来自第 2 层。所以镁形成 Mg²⁺ 离子。',
        en: 'I₂ = 1451, I₃ = 7733 kJ/mol: factor 5.3. The two 3s electrons are valence electrons, the third comes from the 2nd shell. That is why magnesium forms Mg²⁺ ions.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'ie', el: 'Mg', reset: true },
      text: {
        de: 'Welches der Elemente hat genau **drei** [[valenzelektron|Valenzelektronen]]? Finde es an den Ionisierungsenergien.',
        zh: '哪种元素恰好有**三个**[[valenzelektron|价电子]]？根据电离能找出来。',
        en: 'Which of the elements has exactly **three** [[valenzelektron|valence electrons]]? Find it from the ionisation energies.'
      },
      goal: s => s.seen.includes('el:Al'),
      done: {
        de: 'Aluminium: I₃ = 2745, I₄ = 11 577 kJ/mol, der größte Sprung (Faktor 4,2) liegt zwischen I₃ und I₄. Aluminium steht in der 3. Hauptgruppe (Gruppe 13) und bildet Al³⁺. Bei Silicium liegt der Sprung nach I₄, bei Phosphor nach I₅.',
        zh: '铝：I₃ = 2745，I₄ = 11 577 kJ/mol，最大的跃升（4.2 倍）在 I₃ 和 I₄ 之间。铝位于第 3 主族（第 13 族），形成 Al³⁺。硅的跃升在 I₄ 之后，磷的在 I₅ 之后。',
        en: 'Aluminium: I₃ = 2745, I₄ = 11 577 kJ/mol, the largest jump (factor 4.2) lies between I₃ and I₄. Aluminium is in main group 3 (group 13) and forms Al³⁺. For silicon the jump comes after I₄, for phosphorus after I₅.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Elektronenkonfiguration hat Schwefel (Z = 16)?', zh: '硫（Z = 16）的电子排布是什么？', en: 'What is the electron configuration of sulfur (Z = 16)?' },
          options: [{ de: '1s² 2s² 2p⁶ 3s² 3p⁴', zh: '1s² 2s² 2p⁶ 3s² 3p⁴', en: '1s² 2s² 2p⁶ 3s² 3p⁴' }, { de: '1s² 2s² 2p⁶ 3s² 3p⁶', zh: '1s² 2s² 2p⁶ 3s² 3p⁶', en: '1s² 2s² 2p⁶ 3s² 3p⁶' }, { de: '1s² 2s² 2p⁶ 3p⁶', zh: '1s² 2s² 2p⁶ 3p⁶', en: '1s² 2s² 2p⁶ 3p⁶' }],
          answer: 0,
          explain: { de: '2 + 2 + 6 + 2 + 4 = 16.', zh: '2 + 2 + 6 + 2 + 4 = 16。', en: '2 + 2 + 6 + 2 + 4 = 16.' }
        },
        {
          q: { de: 'Wie viele ungepaarte Elektronen hat Sauerstoff (1s² 2s² 2p⁴)?', zh: '氧（1s² 2s² 2p⁴）有几个未成对电子？', en: 'How many unpaired electrons does oxygen (1s² 2s² 2p⁴) have?' },
          options: [{ de: '2', zh: '2', en: '2' }, { de: '4', zh: '4', en: '4' }, { de: '0', zh: '0', en: '0' }],
          answer: 0,
          explain: { de: 'Hund: drei 2p-Orbitale, 4 Elektronen: ↑↓ ↑ ↑.', zh: '洪特规则：三个 2p 轨道、4 个电子：↑↓ ↑ ↑。', en: 'Hund: three 2p orbitals, 4 electrons: ↑↓ ↑ ↑.' }
        },
        {
          q: { de: 'Ein Element hat I₁ = 580, I₂ = 1820, I₃ = 2740, I₄ = 11 600 kJ/mol. Welches Ion bildet es am ehesten?', zh: '某元素的 I₁ = 580、I₂ = 1820、I₃ = 2740、I₄ = 11 600 kJ/mol。它最可能形成哪种离子？', en: 'An element has I₁ = 580, I₂ = 1820, I₃ = 2740, I₄ = 11 600 kJ/mol. Which ion does it most likely form?' },
          options: [{ de: 'X³⁺', zh: 'X³⁺', en: 'X³⁺' }, { de: 'X⁺', zh: 'X⁺', en: 'X⁺' }, { de: 'X⁴⁺', zh: 'X⁴⁺', en: 'X⁴⁺' }],
          answer: 0,
          explain: { de: 'Der große Sprung liegt nach I₃: drei Valenzelektronen.', zh: '大的跃升出现在 I₃ 之后：有三个价电子。', en: 'The big jump comes after I₃: three valence electrons.' }
        },
        {
          q: { de: 'Was besagt das Pauli-Prinzip?', zh: '泡利原理说的是什么？', en: 'What does the Pauli principle say?' },
          options: [{ de: 'Ein Orbital fasst höchstens zwei Elektronen mit entgegengesetztem Spin.', zh: '一个轨道最多容纳两个自旋相反的电子。', en: 'An orbital holds at most two electrons with opposite spin.' }, { de: 'Gleichwertige Orbitale werden zuerst einzeln besetzt.', zh: '能量相同的轨道先各填一个电子。', en: 'Equivalent orbitals are first filled singly.' }, { de: '4s wird vor 3d besetzt.', zh: '4s 先于 3d 被填充。', en: '4s is filled before 3d.' }],
          answer: 0,
          explain: { de: 'Die zweite Aussage ist die Hundsche Regel, die dritte folgt aus dem Energieprinzip.', zh: '第二句是洪特规则，第三句来自能量最低原理。', en: 'The second statement is Hund\'s rule, the third follows from the Aufbau principle.' }
        }
      ]
    }
  ]
});
