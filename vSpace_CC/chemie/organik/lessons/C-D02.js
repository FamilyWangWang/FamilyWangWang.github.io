/* C-D02 · Benzol und die aromatischen Verbindungen / 苯与芳香族化合物 / Benzene and aromatic compounds */
Lab.lesson({
  id: 'C-D02',
  requires: [{ src: 'sims/benzene3d.js', module: true }],
  sim: () => Sims.benzene3d({ mol: 'kekule', hide: true, hideE: true }),
  steps: [
    {
      type: 'explain',
      sim: { mol: 'kekule', hide: true, hideE: true, reset: true, locked: ['mol', 'test'] },
      text: {
        de: '[[benzol]] C₆H₆ ist eine farblose Flüssigkeit, die man im 19. Jahrhundert aus Steinkohlenteer gewann. Sechs C-Atome, aber nur sechs H-Atome – wie sind sie verbunden?\n\nAugust Kekulé schlug 1865 einen Ring vor: Jedes C-Atom trägt ein H-Atom, und im Ring wechseln sich Einfach- und Doppelbindungen ab. So kommt jedes C-Atom auf vier Bindungen. Das Modell zeigt diese Kekulé-Formel mit drei π-Bindungen (blau).',
        zh: '[[benzol]] C₆H₆ 是一种无色液体，19 世纪时人们从煤焦油中得到它。六个碳原子，却只有六个氢原子——它们是怎样连接的？\n\n1865 年，凯库勒提出了一个环状结构：每个 C 原子连一个 H 原子，环中单键和双键交替排列。这样每个 C 原子都有四个键。模型展示的就是这个凯库勒式，有三个 π 键（蓝色）。',
        en: '[[benzol]] C₆H₆ is a colourless liquid that in the 19th century was obtained from coal tar. Six C atoms, but only six H atoms – how are they joined?\n\nIn 1865 August Kekulé suggested a ring: each C atom carries one H atom, and single and double bonds alternate around the ring. That way each C atom has four bonds. The model shows this Kekulé formula with three π bonds (blue).'
      }
    },
    {
      type: 'predict',
      sim: { mol: 'kekule', hide: true, hideE: true, locked: ['mol', 'test'] },
      text: {
        de: 'Eine C=C-Doppelbindung ist 134 pm lang, eine C–C-Einfachbindung 154 pm. Mit Röntgenstrahlen hat man die Bindungen im Benzol gemessen. Was kam heraus?',
        zh: 'C=C 双键长 134 pm，C–C 单键长 154 pm。人们用 X 射线测量了苯中的键长。结果如何？',
        en: 'A C=C double bond is 134 pm long, a C–C single bond 154 pm. The bonds in benzene were measured with X-rays. What was found?'
      },
      options: [
        { de: 'drei Bindungen mit 134 pm und drei mit 154 pm, abwechselnd', zh: '三个键长 134 pm，三个键长 154 pm，交替排列', en: 'three bonds of 134 pm and three of 154 pm, alternating' },
        { de: 'alle sechs Bindungen gleich lang, 139 pm', zh: '六个键一样长，都是 139 pm', en: 'all six bonds equally long, 139 pm' },
        { de: 'alle sechs Bindungen gleich lang, 154 pm', zh: '六个键一样长，都是 154 pm', en: 'all six bonds equally long, 154 pm' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { mol: 'kekule', hide: false, hideE: true, locked: ['test'] },
      text: {
        de: 'Vergleiche die Kekulé-Formel mit dem gemessenen Benzol. Achte auf den Ring und auf die blauen π-Elektronen.',
        zh: '把凯库勒式和实测的苯比较一下。注意环的形状和蓝色的 π 电子。',
        en: 'Compare the Kekulé formula with the measured benzene. Look at the ring and at the blue π electrons.'
      },
      goal: s => s.mol === 'benzol',
      done: {
        de: 'Alle sechs C–C-Bindungen sind gleich lang: 139 pm – zwischen Einfach- und Doppelbindung. Der Ring ist ein regelmäßiges Sechseck. Es gibt keine einzelnen Doppelbindungen.',
        zh: '六个 C–C 键一样长：139 pm——介于单键和双键之间。这个环是一个正六边形。苯中没有单独的双键。',
        en: 'All six C–C bonds are equally long: 139 pm – between a single and a double bond. The ring is a regular hexagon. There are no separate double bonds.'
      }
    },
    {
      type: 'explain',
      sim: { mol: 'benzol', hide: false, hideE: true, locked: ['mol', 'test'] },
      text: {
        de: 'Jedes C-Atom im Ring hat ein p-Orbital, das senkrecht zur Ringebene steht. Diese sechs p-Orbitale überlappen nicht paarweise, sondern **rundherum**. Die sechs π-Elektronen gehören deshalb dem ganzen Ring: Sie sind [[delokalisiert]] und bilden je einen Elektronenring über und unter dem Molekül.\n\nMan zeichnet Benzol deshalb oft als Sechseck mit einem Kreis darin. Die beiden Kekulé-Formeln (Doppelbindungen „links herum“ oder „rechts herum“) sind nur Grenzformeln; die Wirklichkeit liegt dazwischen. Das nennt man [[mesomerie]].',
        zh: '环中每个 C 原子都有一个垂直于环平面的 p 轨道。这六个 p 轨道不是两两重叠，而是**首尾相接地连成一圈**重叠。因此六个 π 电子属于整个环：它们是[[delokalisiert|离域]]的，在分子的上方和下方各形成一个电子环。\n\n因此苯常画成内含一个圆圈的六边形。两个凯库勒式（双键位置不同）只是极限式；真实情况介于两者之间。这称为[[mesomerie]]。',
        en: 'Each C atom in the ring has a p orbital standing perpendicular to the ring plane. These six p orbitals do not overlap in pairs but **all the way round**. The six π electrons therefore belong to the whole ring: they are [[delokalisiert]] and form an electron ring above and below the molecule.\n\nThat is why benzene is often drawn as a hexagon with a circle inside. The two Kekulé formulas (double bonds in one position or the other) are only limiting structures; reality lies in between. This is called [[mesomerie]].'
      }
    },
    {
      type: 'predict',
      sim: { mol: 'benzol', hide: false, hideE: true, tested: false, locked: ['mol', 'test'] },
      text: {
        de: 'Alkene entfärben braunes Bromwasser sofort, weil Brom an die Doppelbindung addiert wird. Was passiert, wenn man Benzol mit Bromwasser schüttelt?',
        zh: '烯烃能使棕色的溴水立即褪色，因为溴与双键发生了加成。把苯和溴水一起振荡，会怎样？',
        en: 'Alkenes decolourise brown bromine water at once, because bromine adds to the double bond. What happens when benzene is shaken with bromine water?'
      },
      options: [
        { de: 'Das Bromwasser wird sofort entfärbt, wie bei einem Alken.', zh: '溴水立即褪色，和烯烃一样。', en: 'The bromine water is decolourised at once, as with an alkene.' },
        { de: 'Es wird nicht entfärbt; das Brom reagiert nicht mit Benzol.', zh: '不褪色；溴不与苯反应。', en: 'It is not decolourised; the bromine does not react with benzene.' },
        { de: 'Es bildet sich ein weißer Niederschlag.', zh: '生成白色沉淀。', en: 'A white precipitate forms.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { mol: 'hexen', hide: false, hideE: true, tested: false, reset: true, locked: [] },
      text: {
        de: 'Prüfe nach: Gib Bromwasser zu Cyclohexen und zu Benzol.',
        zh: '验证一下：分别向环己烯和苯中加入溴水。',
        en: 'Check it: add bromine water to cyclohexene and to benzene.'
      },
      goal: s => s.seen.includes('test:hexen') && s.seen.includes('test:benzol'),
      done: {
        de: 'Cyclohexen entfärbt das Bromwasser – Addition an die C=C-Doppelbindung. Benzol nicht: Das Brom löst sich nur besser im Benzol als im Wasser und färbt die obere Benzolschicht orange, reagiert aber nicht. Eine Addition würde den stabilen π-Elektronenring zerstören.\n\nMit einem Katalysator (FeBr₃) reagiert Benzol doch – aber durch **Substitution**: Ein H-Atom wird gegen Br ausgetauscht, der Ring bleibt erhalten: C₆H₆ + Br₂ → C₆H₅Br + HBr.',
        zh: '环己烯使溴水褪色——溴与 C=C 双键发生了加成。苯则不会：溴只是在苯中比在水中更易溶解，使上层的苯变成橙色，但并不反应。加成反应会破坏稳定的 π 电子环。\n\n有催化剂（FeBr₃）时，苯也能反应——不过是**取代反应**：一个 H 原子被 Br 取代，苯环保持不变：C₆H₆ + Br₂ → C₆H₅Br + HBr。',
        en: 'Cyclohexene decolourises the bromine water – addition to the C=C double bond. Benzene does not: the bromine just dissolves better in benzene than in water and colours the upper benzene layer orange, but it does not react. An addition would destroy the stable ring of π electrons.\n\nWith a catalyst (FeBr₃) benzene does react – but by **substitution**: one H atom is swapped for Br and the ring stays intact: C₆H₆ + Br₂ → C₆H₅Br + HBr.'
      }
    },
    {
      type: 'predict',
      sim: { mol: 'kekule', hide: true, hideE: true, locked: ['mol', 'test'] },
      text: {
        de: 'Wie stabil ist der Ring? Lagert man H₂ an Cyclohexen an (Hydrierung), werden 120 kJ/mol frei. Für drei Doppelbindungen nach Kekulé erwartet man also 360 kJ/mol. Wie viel wird bei der Hydrierung von Benzol zu Cyclohexan tatsächlich frei?',
        zh: '这个环有多稳定？环己烯与 H₂ 加成（氢化）时放出 120 kJ/mol 的能量。按凯库勒式有三个双键，所以预期放出 360 kJ/mol。苯氢化成环己烷时实际放出多少能量？',
        en: 'How stable is the ring? Adding H₂ to cyclohexene (hydrogenation) releases 120 kJ/mol. For three double bonds as in Kekulé’s formula you would expect 360 kJ/mol. How much is actually released when benzene is hydrogenated to cyclohexane?'
      },
      options: [
        { de: 'etwa 360 kJ/mol, wie erwartet', zh: '约 360 kJ/mol，与预期相同', en: 'about 360 kJ/mol, as expected' },
        { de: 'deutlich weniger, etwa 208 kJ/mol', zh: '少得多，约 208 kJ/mol', en: 'much less, about 208 kJ/mol' },
        { de: 'deutlich mehr, etwa 500 kJ/mol', zh: '多得多，约 500 kJ/mol', en: 'much more, about 500 kJ/mol' }
      ],
      answer: 1
    },
    {
      type: 'explain',
      sim: { mol: 'benzol', hide: false, hideE: false, locked: ['test'] },
      text: {
        de: 'Gemessen werden nur 208 kJ/mol. Benzol liegt also um rund 150 kJ/mol **tiefer** als ein Ring mit drei einzelnen Doppelbindungen – es ist energieärmer und damit stabiler. Diese Energie heißt Mesomerieenergie; sie kommt von der Delokalisierung der π-Elektronen.\n\nVerbindungen mit einem solchen Ring heißen [[aromat]]en (nach dem Geruch der ersten bekannten Vertreter). Dazu gehören Toluol, Phenol und viele Farb- und Arzneistoffe.',
        zh: '实测只放出 208 kJ/mol。所以苯的能量比含三个独立双键的环**低**约 150 kJ/mol——它的能量更低，因而更稳定。这部分能量叫作共振能（中介能）；它来自 π 电子的离域。\n\n含有这种环的化合物叫作[[aromat]]（得名于最早发现的几种此类物质的气味）。甲苯、苯酚以及许多染料和药物都属于芳香族化合物。',
        en: 'Only 208 kJ/mol are measured. So benzene lies about 150 kJ/mol **lower** than a ring with three separate double bonds – it has less energy and is therefore more stable. This energy is called the resonance energy; it comes from the delocalisation of the π electrons.\n\nCompounds with such a ring are called [[aromat]]s (after the smell of the first ones known). They include toluene, phenol and many dyes and drugs.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie lang sind die C–C-Bindungen im Benzol?', zh: '苯中 C–C 键有多长？', en: 'How long are the C–C bonds in benzene?' },
          options: [{ de: 'abwechselnd 134 pm und 154 pm', zh: '134 pm 和 154 pm 交替', en: 'alternately 134 pm and 154 pm' }, { de: 'alle 139 pm', zh: '都是 139 pm', en: 'all 139 pm' }, { de: 'alle 154 pm', zh: '都是 154 pm', en: 'all 154 pm' }],
          answer: 1,
          explain: { de: 'Die π-Elektronen sind über den ganzen Ring verteilt; alle Bindungen sind gleich und liegen zwischen Einfach- und Doppelbindung.', zh: 'π 电子分布在整个环上；所有的键都相同，介于单键和双键之间。', en: 'The π electrons are spread over the whole ring; all bonds are the same and lie between a single and a double bond.' }
        },
        {
          q: { de: 'Welcher Reaktionstyp ist typisch für Benzol?', zh: '苯的典型反应类型是什么？', en: 'Which type of reaction is typical of benzene?' },
          options: [{ de: 'Addition', zh: '加成反应', en: 'addition' }, { de: 'Substitution', zh: '取代反应', en: 'substitution' }, { de: 'Veresterung', zh: '酯化反应', en: 'esterification' }],
          answer: 1,
          explain: { de: 'Bei einer Substitution bleibt der stabile aromatische Ring erhalten; nur ein H-Atom wird ausgetauscht.', zh: '取代反应中稳定的芳香环保持不变；只是一个 H 原子被替换。', en: 'In a substitution the stable aromatic ring stays intact; only one H atom is swapped.' }
        },
        {
          q: { de: 'Was zeigt die Hydrierenergie von Benzol (208 statt 360 kJ/mol)?', zh: '苯的氢化热（208 而不是 360 kJ/mol）说明了什么？', en: 'What does the energy of hydrogenation of benzene (208 instead of 360 kJ/mol) show?' },
          options: [{ de: 'Benzol ist stabiler als ein Ring mit drei einzelnen Doppelbindungen.', zh: '苯比含三个独立双键的环更稳定。', en: 'Benzene is more stable than a ring with three separate double bonds.' }, { de: 'Benzol hat nur zwei Doppelbindungen.', zh: '苯只有两个双键。', en: 'Benzene has only two double bonds.' }, { de: 'Benzol ist weniger stabil als erwartet.', zh: '苯没有预期的那么稳定。', en: 'Benzene is less stable than expected.' }],
          answer: 0,
          explain: { de: 'Es wird weniger Energie frei, weil Benzol schon energieärmer ist: um etwa 150 kJ/mol (Mesomerieenergie).', zh: '放出的能量较少，因为苯本身的能量就更低：低约 150 kJ/mol（共振能）。', en: 'Less energy is released because benzene already has less energy: about 150 kJ/mol less (resonance energy).' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mol: 'benzol', hide: false, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[benzol]] C₆H₆: ebener Sechsring, alle C–C-Bindungen 139 pm.</li><li>Die sechs π-Elektronen sind über den ganzen Ring [[delokalisiert]]; die Kekulé-Formeln sind nur Grenzformeln ([[mesomerie]]).</li><li>Der Ring ist besonders stabil (Mesomerieenergie ≈ 150 kJ/mol): Benzol entfärbt Bromwasser nicht und reagiert eher durch Substitution als durch Addition.</li><li>Verbindungen mit diesem Ring heißen [[aromat]]en.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[benzol]] C₆H₆：平面六元环，所有 C–C 键长 139 pm。</li><li>六个 π 电子[[delokalisiert|离域]]在整个环上；凯库勒式只是极限式（[[mesomerie]]）。</li><li>这个环特别稳定（共振能 ≈ 150 kJ/mol）：苯不能使溴水褪色，更容易发生取代反应而不是加成反应。</li><li>含有这种环的化合物叫作[[aromat]]。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[benzol]] C₆H₆: flat six-membered ring, all C–C bonds 139 pm.</li><li>The six π electrons are [[delokalisiert]] over the whole ring; the Kekulé formulas are only limiting structures ([[mesomerie]]).</li><li>The ring is particularly stable (resonance energy ≈ 150 kJ/mol): benzene does not decolourise bromine water and reacts by substitution rather than addition.</li><li>Compounds with this ring are called [[aromat]]s.</li></ul>'
      }
    }
  ]
});
