/* C-D09 · Elektrophile Addition / 亲电加成 / Electrophilic addition */
Lab.lesson({
  id: 'C-D09',
  requires: [{ src: 'sims/mech3d.js', module: true }],
  sim: () => Sims.mech3d({ scheme: 'add' }),
  steps: [
    {
      type: 'explain',
      sim: { scheme: 'add', f: 0, reset: true, locked: ['nav'] },
      text: {
        de: 'Gibt man braunes Bromwasser zu einem Alken, wird es sofort farblos – auch im Dunkeln. Das ist der Nachweis für C=C-Doppelbindungen. Dabei lagert sich Brom an die Doppelbindung an, eine **[[addition]]**:\n\n<span class="formula">CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br</span>\n\nIm Modell: ein Ethen-Molekül (eben gebaut) und darüber ein Brom-Molekül (Br braun). Die Elektronen der Doppelbindung liegen ober- und unterhalb der Molekülebene.',
        zh: '把棕色的溴水加入烯烃中，它会立即褪色——即使在黑暗中也是如此。这是检验 C=C 双键的方法。此时溴加到双键上，这是一种**[[addition]]**：\n\n<span class="formula">CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br</span>\n\n模型中：一个乙烯分子（平面结构），上方是一个溴分子（Br 为棕色）。双键中的电子位于分子平面的上方和下方。',
        en: 'If brown bromine water is added to an alkene, it turns colourless at once – even in the dark. This is the test for C=C double bonds. Bromine adds on to the double bond, an **[[addition]]**:\n\n<span class="formula">CH₂=CH₂ + Br₂ → CH₂Br–CH₂Br</span>\n\nIn the model: an ethene molecule (flat) with a bromine molecule above it (Br brown). The electrons of the double bond lie above and below the plane of the molecule.'
      }
    },
    {
      type: 'task',
      sim: { scheme: 'add', f: 0, locked: [] },
      text: {
        de: 'Schalte weiter bis zum Bromonium-Ion (Schritt 3). Achte in Schritt 2 auf die Zeichen δ+ und δ−.',
        zh: '一直点到溴鎓离子（第 3 步）。注意第 2 步中的 δ+ 和 δ− 符号。',
        en: 'Go on to the bromonium ion (step 3). In step 2 watch the signs δ+ and δ−.'
      },
      goal: s => s.seen.includes('add:2'),
      done: {
        de: '**Polarisierung:** Die Elektronen der Doppelbindung stoßen die Elektronen des Br₂ ab. Das nähere Br-Atom wird dadurch leicht positiv (δ+), das fernere leicht negativ (δ−).\n\nDas positive Ende ist ein **[[elektrophil]]** („elektronenliebend“): Es wird vom Elektronenpaar der Doppelbindung angegriffen (voller Pfeil = ein Elektronenpaar wandert). Gleichzeitig geht das Bindungspaar Br–Br ganz an das fernere Br: Es entsteht ein Bromid-Ion Br⁻ und ein ringförmiges **Bromonium-Ion**, in dem das Br⁺ beide C-Atome überbrückt.',
        zh: '**极化：**双键中的电子排斥 Br₂ 的电子。于是较近的 Br 原子带少量正电（δ+），较远的带少量负电（δ−）。\n\n带正电的一端是**[[elektrophil]]**（“亲电子的”）：双键的电子对进攻它（全箭头 = 一对电子移动）。与此同时，Br–Br 的成键电子对完全归于较远的 Br：生成溴离子 Br⁻ 和环状的**溴鎓离子**，其中 Br⁺ 同时连接两个 C 原子。',
        en: '**Polarisation:** the electrons of the double bond repel the electrons of Br₂. The nearer Br atom becomes slightly positive (δ+), the further one slightly negative (δ−).\n\nThe positive end is an **[[elektrophil]]** (“electron-loving”): it is attacked by the electron pair of the double bond (full arrow = an electron pair moves). At the same time the Br–Br bonding pair goes entirely to the farther Br: a bromide ion Br⁻ forms, and a ring-shaped **bromonium ion** in which Br⁺ bridges both C atoms.'
      }
    },
    {
      type: 'predict',
      sim: { scheme: 'add', f: 2, noArrows: true, locked: ['nav'] },
      text: {
        de: 'Das Br⁻-Ion greift nun eines der beiden C-Atome an. Von welcher Seite der Molekülebene kommt es?',
        zh: '现在 Br⁻ 离子进攻两个 C 原子中的一个。它从分子平面的哪一侧进攻？',
        en: 'The Br⁻ ion now attacks one of the two C atoms. From which side of the molecular plane does it come?'
      },
      options: [
        { de: 'von derselben Seite wie das Br⁺', zh: '和 Br⁺ 在同一侧', en: 'from the same side as the Br⁺' },
        { de: 'von der Seite gegenüber dem Br⁺', zh: '从 Br⁺ 的对侧', en: 'from the side opposite the Br⁺' },
        { de: 'von beiden Seiten gleich oft', zh: '两侧机会相等', en: 'from both sides equally often' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { scheme: 'add', f: 2, locked: [] },
      text: {
        de: 'Schalte bis zum Produkt weiter.',
        zh: '一直点到产物。',
        en: 'Go on to the product.'
      },
      goal: s => s.seen.includes('add:4'),
      done: {
        de: 'Die Oberseite ist durch das Br⁺ versperrt – das Br⁻ greift von der **Rückseite** an. Dabei öffnet sich der Ring: Das Bindungspaar C–Br geht an das obere Br zurück. Die beiden Br-Atome sitzen danach auf entgegengesetzten Seiten: eine **anti-Addition**.\n\nProdukt ist 1,2-Dibromethan – farblos, darum entfärbt sich das Bromwasser. Weil der erste Angriff von einem Elektrophil ausgeht, heißt der Mechanismus **elektrophile Addition**.',
        zh: '上方被 Br⁺ 挡住了——Br⁻ 从**背面**进攻。同时环被打开：C–Br 的成键电子对回到上方的 Br。之后两个 Br 原子位于相反的两侧：这是**反式加成**。\n\n产物是 1,2-二溴乙烷——无色，所以溴水褪色。由于第一步进攻来自亲电试剂，这个机理叫做**亲电加成**。',
        en: 'The top side is blocked by the Br⁺ – the Br⁻ attacks from the **back**. The ring opens: the C–Br bonding pair goes back to the upper Br. Afterwards the two Br atoms sit on opposite sides: an **anti addition**.\n\nThe product is 1,2-dibromoethane – colourless, which is why the bromine water loses its colour. Because the first attack comes from an electrophile, the mechanism is called **electrophilic addition**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was ist ein Elektrophil?', zh: '什么是亲电试剂？', en: 'What is an electrophile?' },
          options: [{ de: 'ein Teilchen, das ein freies Elektronenpaar abgibt', zh: '给出孤对电子的粒子', en: 'a particle that gives away a lone pair' }, { de: 'ein Teilchen mit ungepaartem Elektron', zh: '带有未成对电子的粒子', en: 'a particle with an unpaired electron' }, { de: 'ein positiv (teil)geladenes Teilchen, das von Elektronen angezogen wird', zh: '带正电（或部分正电）、被电子吸引的粒子', en: 'a positively (partly) charged particle that is attracted by electrons' }],
          answer: 2,
          explain: { de: 'Elektrophil heißt „elektronenliebend“ – hier das Brᵟ⁺, das vom Elektronenpaar der Doppelbindung angegriffen wird.', zh: '亲电的意思是“喜欢电子”——这里是被双键电子对进攻的 Brᵟ⁺。', en: 'Electrophile means “electron-loving” – here the Brᵟ⁺ that is attacked by the electron pair of the double bond.' }
        },
        {
          q: { de: 'Was entsteht aus Propen CH₂=CH–CH₃ und Brom?', zh: '丙烯 CH₂=CH–CH₃ 与溴反应生成什么？', en: 'What forms from propene CH₂=CH–CH₃ and bromine?' },
          options: [{ de: '1,2-Dibrompropan CH₂Br–CHBr–CH₃', zh: '1,2-二溴丙烷 CH₂Br–CHBr–CH₃', en: '1,2-dibromopropane CH₂Br–CHBr–CH₃' }, { de: '1,3-Dibrompropan CH₂Br–CH₂–CH₂Br', zh: '1,3-二溴丙烷 CH₂Br–CH₂–CH₂Br', en: '1,3-dibromopropane CH₂Br–CH₂–CH₂Br' }, { de: '1-Brompropen und HBr', zh: '1-溴丙烯和 HBr', en: '1-bromopropene and HBr' }],
          answer: 0,
          explain: { de: 'Die beiden Br-Atome lagern sich an die beiden C-Atome der Doppelbindung an – C1 und C2.', zh: '两个 Br 原子加到双键的两个 C 原子上——即 C1 和 C2。', en: 'The two Br atoms add on to the two C atoms of the double bond – C1 and C2.' }
        },
        {
          q: { de: 'Bromwasser wird im Dunkeln mit Hexen sofort farblos, mit Hexan nicht. Warum?', zh: '在黑暗中，溴水遇己烯立即褪色，遇己烷却不褪色。为什么？', en: 'In the dark, bromine water turns colourless at once with hexene but not with hexane. Why?' },
          options: [{ de: 'Hexan löst sich nicht in Wasser, Hexen schon.', zh: '己烷不溶于水，而己烯溶于水。', en: 'Hexane does not dissolve in water, hexene does.' }, { de: 'Hexen hat eine Doppelbindung, an die Brom addiert wird; Hexan bräuchte Licht für eine radikalische Substitution.', zh: '己烯有双键，溴可以加成上去；己烷需要光才能进行自由基取代。', en: 'Hexene has a double bond to which bromine adds; hexane would need light for a radical substitution.' }, { de: 'Hexan zerstört das Brom nicht, weil es kleiner ist.', zh: '己烷分子较小，所以不会消耗溴。', en: 'Hexane does not use up the bromine because it is smaller.' }],
          answer: 1,
          explain: { de: 'Die Addition an C=C braucht kein Licht. Alkane reagieren mit Brom nur über Radikale – und die entstehen erst durch Licht.', zh: '与 C=C 的加成不需要光。烷烃只能通过自由基与溴反应——而自由基需要光才能产生。', en: 'Addition to C=C needs no light. Alkanes react with bromine only via radicals – and those form only with light.' }
        }
      ]
    }
  ]
});
