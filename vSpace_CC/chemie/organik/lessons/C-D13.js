/* C-D13 · Substitution oder Eliminierung? / 取代还是消除？ / Substitution or elimination? */
Lab.lesson({
  id: 'C-D13',
  requires: [{ src: 'sims/mech3d.js', module: true }],
  sim: () => Sims.mech3d({ pick: true, sub: 'pr', way: 'S' }),
  steps: [
    {
      type: 'explain',
      sim: { pick: true, sub: 'pr', way: 'S', f: 0, reset: true, noArrows: false, locked: ['pick', 'nav'] },
      text: {
        de: 'Halogenalkan und Hydroxid-Ion – zwei mögliche Wege vom selben Start:\n\n• Das OH⁻ greift als **[[nukleophil]]** das C-Atom mit dem Br an → **Substitution**, ein Alkohol entsteht.\n• Das OH⁻ nimmt als **Base** ein H⁺ vom Nachbar-C-Atom → **[[eliminierung]]**, ein Alken entsteht.\n\nIn dieser Lektion reagiert jedes Halogenalkan mit Kaliumhydroxid KOH, gelöst in Ethanol, unter Erwärmen. Welcher Weg gewinnt, hängt dann vor allem vom Bau des Halogenalkans ab.',
        zh: '卤代烷和氢氧根离子——从同一起点出发有两条可能的途径：\n\n• OH⁻ 作为**[[nukleophil]]**进攻连着 Br 的 C 原子 → **取代**，生成醇。\n• OH⁻ 作为**碱**从相邻 C 原子上夺取 H⁺ → **[[eliminierung]]**，生成烯烃。\n\n本课中，每种卤代烷都与浓氢氧化钾的乙醇溶液在加热下反应。哪条途径占优势，主要取决于卤代烷的结构。',
        en: 'Halogenoalkane and hydroxide ion – two possible routes from the same start:\n\n• The OH⁻ attacks the C atom carrying the Br as a **[[nukleophil]]** → **substitution**, an alcohol forms.\n• The OH⁻ takes an H⁺ from the neighbouring C atom as a **base** → **[[eliminierung]]**, an alkene forms.\n\nIn this lesson each halogenoalkane reacts with concentrated potassium hydroxide KOH in ethanol on warming. Which route wins then depends mainly on how the halogenoalkane is built.'
      }
    },
    {
      type: 'task',
      sim: { pick: true, sub: 'pr', way: 'S', f: 0, noArrows: false, locked: [] },
      text: {
        de: 'Bromethan CH₃CH₂Br ist ein primäres Halogenalkan: Am C-Atom mit dem Br sitzt nur ein weiteres C-Atom. Lass beide Wege bis zum Ende laufen – Substitution und Eliminierung.',
        zh: '溴乙烷 CH₃CH₂Br 是伯卤代烷：连着 Br 的 C 原子上只连有一个其他 C 原子。让两条途径都进行到底——取代和消除。',
        en: 'Bromoethane CH₃CH₂Br is a primary halogenoalkane: the C atom carrying the Br has only one other C atom attached. Run both routes to the end – substitution and elimination.'
      },
      goal: s => s.seen.includes('sn2e:2') && s.seen.includes('e2:2'),
      done: {
        de: 'Beide Wege sind möglich. Weil die Rückseite des C-Atoms frei ist, kommt das OH⁻ dort leicht heran: Die **SN2-Reaktion ist schnell**, es entsteht hauptsächlich Ethanol. Ethen bildet sich nur in kleiner Menge.',
        zh: '两条途径都可能。由于 C 原子的背面是空的，OH⁻ 很容易接近：**SN2 反应很快**，主要生成乙醇。乙烯只少量生成。',
        en: 'Both routes are possible. Because the back of the C atom is free, the OH⁻ gets there easily: the **SN2 reaction is fast**, and mainly ethanol forms. Ethene forms only in a small amount.'
      }
    },
    {
      type: 'predict',
      sim: { pick: false, scheme: 'e2t', schemes: ['e2t'], f: 0, noArrows: true, locked: ['nav', 'scheme'] },
      text: {
        de: 'Jetzt tert-Butylbromid (CH₃)₃C–Br, ein tertiäres Halogenalkan: Das C-Atom mit dem Br trägt drei Methylgruppen. Drehe das Modell. Welches Hauptprodukt entsteht mit KOH in Ethanol beim Erwärmen?',
        zh: '现在是叔丁基溴 (CH₃)₃C–Br，一种叔卤代烷：连着 Br 的 C 原子上有三个甲基。旋转模型。与氢氧化钾的乙醇溶液加热时，主要产物是什么？',
        en: 'Now tert-butyl bromide (CH₃)₃C–Br, a tertiary halogenoalkane: the C atom carrying the Br has three methyl groups. Turn the model. Which main product forms with KOH in ethanol on warming?'
      },
      options: [
        { de: 'tert-Butanol (CH₃)₃C–OH', zh: '叔丁醇 (CH₃)₃C–OH', en: 'tert-butanol (CH₃)₃C–OH' },
        { de: '2-Methylpropen CH₂=C(CH₃)₂', zh: '2-甲基丙烯 CH₂=C(CH₃)₂', en: '2-methylpropene CH₂=C(CH₃)₂' },
        { de: 'Es findet keine Reaktion statt.', zh: '不发生反应。', en: 'No reaction takes place.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { pick: true, sub: 'te', way: 'E', f: 0, noArrows: false, locked: [] },
      text: {
        de: 'Prüfe es: Lass bei (CH₃)₃CBr die Eliminierung bis zum Ende laufen und probiere auch die Substitution.',
        zh: '验证一下：让 (CH₃)₃CBr 的消除反应进行到底，再试一试取代。',
        en: 'Check it: run the elimination of (CH₃)₃CBr to the end, and also try substitution.'
      },
      goal: s => s.seen.includes('e2t:2') && s.seen.includes('pick:te-S'),
      done: {
        de: 'Die drei Methylgruppen versperren die Rückseite des C-Atoms: Ein SN2-Angriff ist praktisch unmöglich. Die H-Atome der Methylgruppen liegen dagegen frei außen – die starke Base OH⁻ erreicht sie leicht. Darum entsteht fast nur **2-Methylpropen (E2)**.',
        zh: '三个甲基挡住了 C 原子的背面：SN2 进攻几乎不可能。而甲基上的 H 原子暴露在外——强碱 OH⁻ 很容易接近它们。所以几乎只生成**2-甲基丙烯（E2）**。',
        en: 'The three methyl groups block the back of the C atom: an SN2 attack is practically impossible. The H atoms of the methyl groups, on the other hand, lie freely on the outside – the strong base OH⁻ reaches them easily. That is why almost only **2-methylpropene (E2)** forms.'
      }
    },
    {
      type: 'task',
      sim: { pick: true, sub: 'te', way: 'E', f: 0, noArrows: false, locked: [] },
      text: {
        de: 'Und Brommethan CH₃Br? Wähle es aus und probiere die Eliminierung.',
        zh: '那么溴甲烷 CH₃Br 呢？选中它，试一试消除反应。',
        en: 'And bromomethane CH₃Br? Choose it and try elimination.'
      },
      goal: s => s.seen.includes('pick:me-E'),
      done: {
        de: 'Bei der Eliminierung muss ein H-Atom vom **Nachbar**-C-Atom kommen. CH₃Br hat nur ein einziges C-Atom – eine Eliminierung ist unmöglich. Brommethan reagiert ausschließlich durch Substitution.',
        zh: '消除反应中，H 原子必须来自**相邻的** C 原子。CH₃Br 只有一个 C 原子——不可能发生消除。溴甲烷只能发生取代。',
        en: 'In an elimination the H atom has to come from the **neighbouring** C atom. CH₃Br has only one C atom – elimination is impossible. Bromomethane reacts only by substitution.'
      }
    },
    {
      type: 'explain',
      sim: { pick: true, sub: 'pr', way: 'E', f: 0, noArrows: false, locked: [] },
      text: {
        de: '**Faustregeln** für Halogenalkan + OH⁻:\n\n• Methyl und primär: Die Rückseite ist frei → **Substitution (SN2)** überwiegt.\n• Tertiär mit starker Base: Rückseite versperrt → **Eliminierung (E2)** überwiegt.\n• Tertiär ohne starke Base (nur Wasser): Carbokation → **SN1** und daneben **E1**.\n\nAußerdem gilt: **Höhere Temperatur** und **große, sperrige Basen** begünstigen die Eliminierung. Bei der Eliminierung entstehen aus zwei Teilchen drei – das ist bei hoher Temperatur besonders günstig.',
        zh: '卤代烷 + OH⁻ 的**经验规则**：\n\n• 甲基和伯卤代烷：背面空出 → **取代（SN2）**占优势。\n• 叔卤代烷与强碱：背面被挡住 → **消除（E2）**占优势。\n• 叔卤代烷没有强碱（只有水）：经过碳正离子 → **SN1**，同时也有**E1**。\n\n此外：**温度升高**和**体积大的碱**有利于消除。消除反应中两个粒子变成三个——这在高温下特别有利。',
        en: '**Rules of thumb** for halogenoalkane + OH⁻:\n\n• Methyl and primary: the back side is free → **substitution (SN2)** dominates.\n• Tertiary with a strong base: back side blocked → **elimination (E2)** dominates.\n• Tertiary without a strong base (water only): carbocation → **SN1** and alongside it **E1**.\n\nAlso: **higher temperature** and **large, bulky bases** favour elimination. In an elimination two particles become three – that is especially favourable at high temperature.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum kann Brommethan CH₃Br keine Eliminierung eingehen?', zh: '为什么溴甲烷 CH₃Br 不能发生消除反应？', en: 'Why can bromomethane CH₃Br not undergo elimination?' },
          options: [{ de: 'Es gibt kein Nachbar-C-Atom, das ein H-Atom abgeben könnte.', zh: '没有能脱去 H 原子的相邻 C 原子。', en: 'There is no neighbouring C atom that could give up an H atom.' }, { de: 'Die C–Br-Bindung ist zu fest.', zh: 'C–Br 键太牢固。', en: 'The C–Br bond is too strong.' }, { de: 'Das OH⁻ ist eine zu schwache Base.', zh: 'OH⁻ 的碱性太弱。', en: 'OH⁻ is too weak a base.' }],
          answer: 0,
          explain: { de: 'Bei der Eliminierung entsteht eine C=C-Doppelbindung zwischen dem C-Atom mit dem Br und seinem Nachbarn. CH₃Br hat nur ein C-Atom.', zh: '消除反应在连着 Br 的 C 原子和它的相邻 C 原子之间形成 C=C 双键。CH₃Br 只有一个 C 原子。', en: 'Elimination forms a C=C double bond between the C atom carrying the Br and its neighbour. CH₃Br has only one C atom.' }
        },
        {
          q: { de: '2-Brompropan reagiert mit KOH in Ethanol zu Propan-2-ol und Propen. Was erhöht den Anteil an Propen?', zh: '2-溴丙烷与氢氧化钾的乙醇溶液反应生成 2-丙醇和丙烯。怎样能提高丙烯的比例？', en: '2-bromopropane reacts with KOH in ethanol to give propan-2-ol and propene. What increases the share of propene?' },
          options: [{ de: 'stärker erhitzen', zh: '加热到更高温度', en: 'heating more strongly' }, { de: 'abkühlen', zh: '冷却', en: 'cooling' }, { de: 'die KOH durch Wasser ersetzen', zh: '用水代替氢氧化钾', en: 'replacing the KOH by water' }],
          answer: 0,
          explain: { de: 'Höhere Temperatur begünstigt die Eliminierung. Ohne die starke Base OH⁻ gäbe es dagegen kaum E2 – die Reaktion würde langsam über SN1/SN2 mit Wasser laufen.', zh: '温度升高有利于消除。而没有强碱 OH⁻，几乎不会发生 E2——反应会慢慢地通过与水的 SN1/SN2 进行。', en: 'Higher temperature favours elimination. Without the strong base OH⁻ there would be hardly any E2 – the reaction would run slowly via SN1/SN2 with water.' }
        },
        {
          q: { de: 'Welches Halogenalkan liefert mit KOH in Ethanol beim Erwärmen hauptsächlich ein Alken?', zh: '哪种卤代烷与氢氧化钾的乙醇溶液加热时主要生成烯烃？', en: 'Which halogenoalkane gives mainly an alkene with KOH in ethanol on warming?' },
          options: [{ de: 'CH₃Br', zh: 'CH₃Br', en: 'CH₃Br' }, { de: 'CH₃CH₂Br', zh: 'CH₃CH₂Br', en: 'CH₃CH₂Br' }, { de: '(CH₃)₃CBr', zh: '(CH₃)₃CBr', en: '(CH₃)₃CBr' }],
          answer: 2,
          explain: { de: 'Beim tertiären Halogenalkan ist der SN2-Weg versperrt, die Base greift die freien H-Atome der Methylgruppen an (E2). CH₃Br kann gar nicht eliminieren, CH₃CH₂Br reagiert hauptsächlich nach SN2.', zh: '叔卤代烷的 SN2 途径被挡住，碱进攻甲基上暴露的 H 原子（E2）。CH₃Br 根本不能消除，CH₃CH₂Br 主要按 SN2 反应。', en: 'For the tertiary halogenoalkane the SN2 route is blocked, and the base attacks the free H atoms of the methyl groups (E2). CH₃Br cannot eliminate at all, and CH₃CH₂Br reacts mainly by SN2.' }
        }
      ]
    }
  ]
});
