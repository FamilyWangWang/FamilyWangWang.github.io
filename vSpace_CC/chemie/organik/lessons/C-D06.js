/* C-D06 · Kohlenhydrate: Glucose / 碳水化合物：葡萄糖 / Carbohydrates: glucose */
Lab.lesson({
  id: 'C-D06',
  requires: [{ src: 'sims/sugar3d.js', module: true }],
  sim: () => Sims.sugar3d({ closed: false, an: 'b' }),
  steps: [
    {
      type: 'explain',
      sim: { closed: false, an: 'b', hideEq: true, reset: true, locked: ['close', 'an'] },
      text: {
        de: 'Pflanzen bauen bei der Fotosynthese aus Kohlenstoffdioxid und Wasser **Glucose** (Traubenzucker) auf: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂. Glucose ist das wichtigste [[kohlenhydrat]] – Stärke und Cellulose sind aus ihr gebaut.\n\nIm Modell siehst du die offene Kette: sechs C-Atome, am C1 eine **Aldehydgruppe –CHO** (gelb markiert), an den anderen fünf C-Atomen je eine OH-Gruppe. Glucose ist also ein Aldehyd und ein Alkohol zugleich.',
        zh: '植物在光合作用中由二氧化碳和水合成**葡萄糖**：6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂。葡萄糖是最重要的[[kohlenhydrat]]——淀粉和纤维素都是由它构成的。\n\n模型中是开链形式：六个碳原子，C1 上是一个**醛基 –CHO**（黄色标记），其余五个碳原子上各有一个 OH 基团。所以葡萄糖既是醛，又是醇。',
        en: 'In photosynthesis plants build **glucose** from carbon dioxide and water: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂. Glucose is the most important [[kohlenhydrat]] – starch and cellulose are built from it.\n\nThe model shows the open chain: six C atoms, an **aldehyde group –CHO** at C1 (marked yellow) and one OH group on each of the other five C atoms. So glucose is an aldehyde and an alcohol at the same time.'
      }
    },
    {
      type: 'task',
      sim: { closed: false, an: 'b', hideEq: true, locked: ['an'] },
      text: {
        de: 'Die OH-Gruppe am C5 kann die Aldehydgruppe am C1 erreichen. Schließe den Ring und drehe das Molekül.',
        zh: 'C5 上的 OH 基团能够够到 C1 上的醛基。让分子成环，然后转动分子。',
        en: 'The OH group at C5 can reach the aldehyde group at C1. Close the ring and turn the molecule.'
      },
      goal: s => s.seen.some(x => x.startsWith('close:')),
      done: {
        de: 'Das O-Atom der OH-Gruppe am C5 bindet an das C1-Atom, das H-Atom wandert an das O-Atom der Aldehydgruppe. Aus C=O wird eine neue OH-Gruppe am C1. Es entsteht ein **Sechsring aus fünf C-Atomen und einem O-Atom** – ein [[halbacetal]].\n\nDer Ring ist nicht eben: Er hat wie Cyclohexan die gewinkelte **Sesselform**. In Wasser liegt Glucose fast vollständig als Ring vor.',
        zh: 'C5 上 OH 基团的氧原子与 C1 原子成键，氢原子转移到醛基的氧原子上。C=O 变成了 C1 上一个新的 OH 基团。生成了一个**由五个碳原子和一个氧原子组成的六元环**——一种[[halbacetal]]。\n\n这个环不是平面的：它和环己烷一样是弯折的**椅式构象**。在水中，葡萄糖几乎全部以环状形式存在。',
        en: 'The O atom of the OH group at C5 bonds to the C1 atom, and the H atom moves to the O atom of the aldehyde group. C=O becomes a new OH group at C1. A **six-membered ring of five C atoms and one O atom** forms – a [[halbacetal]].\n\nThe ring is not flat: like cyclohexane it has the puckered **chair form**. In water glucose is almost entirely in the ring form.'
      }
    },
    {
      type: 'predict',
      sim: { closed: true, an: 'b', hideEq: true, locked: ['close', 'an'] },
      text: {
        de: 'Die Aldehydgruppe ist eben (trigonal). Das O-Atom vom C5 kann sie von der einen oder von der anderen Seite angreifen. Wie viele verschiedene Ringformen der D-Glucose entstehen dadurch?',
        zh: '醛基是平面（三角形）结构。C5 的氧原子可以从醛基的一侧或另一侧进攻。由此可以生成几种不同的 D-葡萄糖环状结构？',
        en: 'The aldehyde group is flat (trigonal). The O atom from C5 can attack it from one side or from the other. How many different ring forms of D-glucose result?'
      },
      options: [
        { de: 'eine – beide Wege führen zum selben Ring', zh: '一种——两条途径得到同一个环', en: 'one – both ways lead to the same ring' },
        { de: 'zwei – sie unterscheiden sich in der Stellung der OH-Gruppe am C1', zh: '两种——它们的区别在于 C1 上 OH 基团的位置', en: 'two – they differ in the position of the OH group at C1' },
        { de: 'zwei – eine mit Fünfring und eine mit Sechsring', zh: '两种——一种是五元环，一种是六元环', en: 'two – one with a five-membered and one with a six-membered ring' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { closed: true, an: 'b', hideEq: true, locked: ['close'] },
      text: {
        de: 'Vergleiche α- und β-Glucose. Wohin zeigt jeweils die OH-Gruppe am C1 (gelb)?',
        zh: '比较 α-葡萄糖和 β-葡萄糖。C1（黄色）上的 OH 基团分别指向哪里？',
        en: 'Compare α- and β-glucose. Where does the OH group at C1 (yellow) point in each?'
      },
      goal: s => s.seen.includes('ring:a') && s.seen.includes('ring:b'),
      done: {
        de: 'Am C1 ist ein neues Stereozentrum entstanden. **α-Glucose**: Die OH-Gruppe am C1 steht **axial** (senkrecht zum Ring, in der Haworth-Formel unten). **β-Glucose**: Sie steht **äquatorial** (seitlich vom Ring weg, in der Haworth-Formel oben, auf derselben Seite wie die CH₂OH-Gruppe).\n\nIn der β-Glucose stehen damit alle großen Gruppen – vier OH-Gruppen und CH₂OH – äquatorial. Keine Glucose-Form hat weniger Gedränge.',
        zh: 'C1 上生成了一个新的手性中心。**α-葡萄糖**：C1 上的 OH 基团位于**直立键**（垂直于环，在哈沃斯式中朝下）。**β-葡萄糖**：它位于**平伏键**（从环的侧面伸出，在哈沃斯式中朝上，与 CH₂OH 基团在同一侧）。\n\n因此在 β-葡萄糖中，所有较大的基团——四个 OH 基团和 CH₂OH——都在平伏键上。没有哪种葡萄糖形式比它更不拥挤。',
        en: 'A new stereocentre has formed at C1. **α-glucose**: the OH group at C1 is **axial** (perpendicular to the ring, down in the Haworth formula). **β-glucose**: it is **equatorial** (pointing sideways away from the ring, up in the Haworth formula, on the same side as the CH₂OH group).\n\nSo in β-glucose all the large groups – four OH groups and CH₂OH – are equatorial. No glucose form is less crowded.'
      }
    },
    {
      type: 'predict',
      sim: { closed: true, an: 'b', hideEq: true, locked: ['close', 'an'] },
      text: {
        de: 'In Wasser öffnen und schließen sich die Ringe ständig, bis sich ein Gleichgewicht einstellt. Welche Form hat dann den größten Anteil?',
        zh: '在水中，环不断地打开和闭合，直到达到平衡。届时哪种形式所占比例最大？',
        en: 'In water the rings keep opening and closing until an equilibrium is reached. Which form then has the largest share?'
      },
      options: [
        { de: 'α-Glucose', zh: 'α-葡萄糖', en: 'α-glucose' },
        { de: 'β-Glucose', zh: 'β-葡萄糖', en: 'β-glucose' },
        { de: 'die offene Kette', zh: '开链形式', en: 'the open chain' }
      ],
      answer: 1
    },
    {
      type: 'explain',
      sim: { closed: true, an: 'b', hideEq: false, locked: [] },
      text: {
        de: 'Im Gleichgewicht (25 °C) liegen etwa **64 % β-Glucose**, 36 % α-Glucose und weniger als 0,1 % offene Kette vor. Löst man reine α-Glucose, ändert sich die Zusammensetzung, bis dieses Gleichgewicht erreicht ist (**Mutarotation**) – immer über die offene Kette.\n\nProbiere es aus: Öffne den Ring, wähle α oder β und schließe ihn wieder.',
        zh: '平衡时（25 °C）约有 **64 % β-葡萄糖**、36 % α-葡萄糖，开链形式不到 0.1 %。把纯 α-葡萄糖溶于水后，组成会不断变化，直到达到这个平衡（**变旋现象**）——始终经过开链形式。\n\n试一试：打开环，选择 α 或 β，再让它闭合。',
        en: 'At equilibrium (25 °C) there is about **64 % β-glucose**, 36 % α-glucose and less than 0.1 % open chain. If you dissolve pure α-glucose, the composition changes until this equilibrium is reached (**mutarotation**) – always via the open chain.\n\nTry it: open the ring, choose α or β and close it again.'
      }
    },
    {
      type: 'explain',
      sim: { closed: true, an: 'a', hideEq: false, locked: ['close'] },
      text: {
        de: 'Glucose-Ringe können sich über ein O-Atom verknüpfen (unter Abspaltung von Wasser). So entstehen Zweifachzucker wie Maltose und lange Ketten:\n\n• **Stärke** besteht aus **α-Glucose** (Verknüpfung C1–O–C4). Die Ketten winden sich zu Spiralen. Unsere Enzyme können sie spalten – Stärke ist ein Nährstoff.\n• **Cellulose** besteht aus **β-Glucose**. Die Ketten sind gestreckt und durch Wasserstoffbrücken zu festen Fasern verbunden (Holz, Baumwolle, Papier). Wir können sie nicht verdauen.\n\nDer Unterschied liegt nur in der Stellung einer einzigen OH-Gruppe am C1.',
        zh: '葡萄糖环可以通过一个氧原子相互连接（同时脱去水）。这样就形成了麦芽糖等二糖以及长链：\n\n• **淀粉**由 **α-葡萄糖**构成（C1–O–C4 连接）。链盘绕成螺旋。我们的酶能把它分解——淀粉是营养物质。\n• **纤维素**由 **β-葡萄糖**构成。链是伸展的，并通过氢键结合成坚固的纤维（木材、棉花、纸）。我们无法消化它。\n\n区别仅在于 C1 上一个 OH 基团的位置。',
        en: 'Glucose rings can link via an O atom (giving off water). This makes disaccharides such as maltose and long chains:\n\n• **Starch** is made of **α-glucose** (link C1–O–C4). The chains wind into spirals. Our enzymes can split them – starch is a nutrient.\n• **Cellulose** is made of **β-glucose**. The chains are stretched and joined by hydrogen bonds into strong fibres (wood, cotton, paper). We cannot digest it.\n\nThe difference lies only in the position of a single OH group at C1.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'In welcher Glucose-Form steht die OH-Gruppe am C1 axial?', zh: '在哪种葡萄糖形式中，C1 上的 OH 基团位于直立键？', en: 'In which glucose form is the OH group at C1 axial?' },
          options: [{ de: 'α-Glucose', zh: 'α-葡萄糖', en: 'α-glucose' }, { de: 'β-Glucose', zh: 'β-葡萄糖', en: 'β-glucose' }, { de: 'in der offenen Kette', zh: '开链形式', en: 'the open chain' }],
          answer: 0,
          explain: { de: 'In der α-Glucose steht die OH-Gruppe am C1 axial, in der β-Glucose äquatorial. Die offene Kette hat am C1 keine OH-Gruppe, sondern eine Aldehydgruppe.', zh: 'α-葡萄糖中 C1 上的 OH 基团位于直立键，β-葡萄糖中位于平伏键。开链形式的 C1 上没有 OH 基团，而是醛基。', en: 'In α-glucose the OH group at C1 is axial, in β-glucose equatorial. The open chain has no OH group at C1 but an aldehyde group.' }
        },
        {
          q: { de: 'Glucose-Lösung gibt eine positive [[fehling_probe]] (roter Niederschlag), obwohl weniger als 0,1 % der Moleküle eine Aldehydgruppe haben. Warum?', zh: '葡萄糖溶液的[[fehling_probe]]呈阳性（生成红色沉淀），尽管只有不到 0.1 % 的分子带有醛基。为什么？', en: 'A glucose solution gives a positive [[fehling_probe]] (red precipitate), although less than 0.1 % of the molecules have an aldehyde group. Why?' },
          options: [{ de: 'Die Fehling-Lösung oxidiert jede OH-Gruppe.', zh: '斐林试剂能氧化任何 OH 基团。', en: 'Fehling’s solution oxidises every OH group.' }, { de: 'Die verbrauchte offene Form wird aus den Ringen ständig nachgebildet.', zh: '被消耗的开链形式会不断地由环状形式重新生成。', en: 'The open form that is used up keeps being re-formed from the rings.' }, { de: 'Das O-Atom im Ring wird oxidiert.', zh: '环上的氧原子被氧化。', en: 'The O atom in the ring is oxidised.' }],
          answer: 1,
          explain: { de: 'Die Fehling-Lösung oxidiert die Aldehydgruppe der offenen Form. Dadurch wird das Gleichgewicht gestört, und Ringe öffnen sich nach – bis fast alle Glucose umgesetzt ist. Einfache Alkohole wie Ethanol reagieren mit Fehling-Lösung nicht.', zh: '斐林试剂氧化开链形式的醛基。平衡因此被打破，环状分子不断开环补充——直到几乎所有葡萄糖都反应完。乙醇等普通醇不与斐林试剂反应。', en: 'Fehling’s solution oxidises the aldehyde group of the open form. This disturbs the equilibrium, and more rings open – until almost all the glucose has reacted. Simple alcohols such as ethanol do not react with Fehling’s solution.' }
        },
        {
          q: { de: 'Kühe können Gras verdauen, weil Mikroorganismen in ihrem Magen ein Enzym besitzen, das uns fehlt. Welche Bindung spaltet dieses Enzym?', zh: '牛能消化草，因为它们胃里的微生物有一种我们没有的酶。这种酶分解的是哪种连接？', en: 'Cows can digest grass because microorganisms in their stomach have an enzyme that we lack. Which link does this enzyme split?' },
          options: [{ de: 'die Verknüpfung zwischen α-Glucose-Einheiten in der Stärke', zh: '淀粉中 α-葡萄糖单元之间的连接', en: 'the link between α-glucose units in starch' }, { de: 'die C–C-Bindungen innerhalb des Glucose-Rings', zh: '葡萄糖环内部的 C–C 键', en: 'the C–C bonds inside the glucose ring' }, { de: 'die Verknüpfung zwischen β-Glucose-Einheiten in der Cellulose', zh: '纤维素中 β-葡萄糖单元之间的连接', en: 'the link between β-glucose units in cellulose' }],
          answer: 2,
          explain: { de: 'Gras besteht zum großen Teil aus Cellulose. Stärke können wir selbst verdauen; die Mikroorganismen im Pansen liefern das Enzym (Cellulase), das die Verknüpfung der β-Glucose-Einheiten spaltet.', zh: '草的主要成分是纤维素。淀粉我们自己就能消化；瘤胃中的微生物提供能分解 β-葡萄糖单元之间连接的酶（纤维素酶）。', en: 'Grass is largely cellulose. We can digest starch ourselves; the microorganisms in the rumen supply the enzyme (cellulase) that splits the links between the β-glucose units.' }
        }
      ]
    }
  ]
});
