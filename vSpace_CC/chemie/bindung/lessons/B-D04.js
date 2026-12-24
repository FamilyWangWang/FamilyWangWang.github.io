/* B-D04 · Komplexverbindungen: Aufbau und Gestalt / 配位化合物：组成与构型 / Coordination compounds: structure and shape */
Lab.lesson({
  id: 'B-D04',
  requires: [{ src: 'sims/complex3d.js', module: true }],
  sim: () => Sims.complex3d({ mode: 'geo', list: ['ag', 'zn', 'pt', 'co', 'fe'], cx: 'co' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'geo', cx: 'co', poly: false, reset: true, locked: ['cx', 'poly'] },
      text: {
        de: 'Viele Metall-Ionen binden Moleküle oder Ionen an sich – es entsteht ein **Komplex**. Im Modell: ein Cobalt(III)-Ion Co³⁺ mit sechs Ammoniak-Molekülen, [Co(NH₃)₆]³⁺.\n\n• Das **Zentralion** hat freie Orbitale und nimmt Elektronenpaare auf – es ist eine Lewis-Säure.\n• Die **Liganden** besitzen ein freies Elektronenpaar und stellen es zur Verfügung – sie sind Lewis-Basen. Beim NH₃ ist das Elektronenpaar am N-Atom.\n• Beide Elektronen der Bindung stammen vom Liganden: eine **koordinative Bindung** (gelb).\n\nDie Zahl der Bindungen zum Zentralion heißt **Koordinationszahl** (KZ).',
        zh: '许多金属离子能结合分子或离子——形成**配合物**。模型中是一个钴(III)离子 Co³⁺ 与六个氨分子：[Co(NH₃)₆]³⁺。\n\n• **中心离子**有空轨道，能接受电子对——它是路易斯酸。\n• **配体**有孤电子对并提供出来——它们是路易斯碱。NH₃ 的孤电子对在 N 原子上。\n• 这种键的两个电子都来自配体：**配位键**（黄色）。\n\n中心离子所形成的键数叫做**配位数**（KZ）。',
        en: 'Many metal ions bind molecules or ions to themselves – a **complex** forms. In the model: a cobalt(III) ion Co³⁺ with six ammonia molecules, [Co(NH₃)₆]³⁺.\n\n• The **central ion** has empty orbitals and accepts electron pairs – it is a Lewis acid.\n• The **ligands** have a lone pair and donate it – they are Lewis bases. In NH₃ the lone pair is on the N atom.\n• Both electrons of the bond come from the ligand: a **coordinate bond** (yellow).\n\nThe number of bonds to the central ion is the **coordination number** (KZ).'
      }
    },
    {
      type: 'task',
      sim: { mode: 'geo', cx: 'co', poly: false, locked: ['cx'] },
      text: {
        de: 'Lass das Polyeder anzeigen, das die sechs Donor-Atome bilden.',
        zh: '显示由六个配位原子构成的多面体。',
        en: 'Show the polyhedron formed by the six donor atoms.'
      },
      goal: s => s.seen.includes('poly'),
      done: {
        de: 'Die sechs N-Atome bilden ein **Oktaeder** – das ist die häufigste Gestalt bei Koordinationszahl 6. Die Liganden stoßen sich gegenseitig ab und ordnen sich so weit wie möglich voneinander entfernt an.',
        zh: '六个 N 原子构成一个**八面体**——这是配位数为 6 时最常见的构型。配体相互排斥，尽可能彼此远离。',
        en: 'The six N atoms form an **octahedron** – the most common shape for coordination number 6. The ligands repel each other and arrange themselves as far apart as possible.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'geo', cx: 'co', poly: true, locked: [] },
      text: {
        de: 'Sieh dir die Komplexe mit Silber, Zink und Platin an.',
        zh: '看看银、锌和铂的配合物。',
        en: 'Look at the complexes of silver, zinc and platinum.'
      },
      goal: s => s.seen.includes('cx:ag') && s.seen.includes('cx:zn') && s.seen.includes('cx:pt'),
      done: {
        de: '• KZ 2: [Ag(NH₃)₂]⁺ ist **linear**.\n• KZ 4: [Zn(NH₃)₄]²⁺ ist **tetraedrisch**, [PtCl₄]²⁻ dagegen **quadratisch-planar**. Welche der beiden Formen entsteht, hängt vom Zentralion und von den Liganden ab (Pt²⁺, Pd²⁺ und Ni²⁺ mit CN⁻ bilden quadratisch-planare Komplexe).\n• KZ 6: oktaedrisch.',
        zh: '• 配位数 2：[Ag(NH₃)₂]⁺ 是**直线形**。\n• 配位数 4：[Zn(NH₃)₄]²⁺ 是**正四面体**，而 [PtCl₄]²⁻ 是**平面正方形**。形成哪种构型取决于中心离子和配体（Pt²⁺、Pd²⁺ 以及 Ni²⁺ 与 CN⁻ 形成平面正方形配合物）。\n• 配位数 6：八面体。',
        en: '• KZ 2: [Ag(NH₃)₂]⁺ is **linear**.\n• KZ 4: [Zn(NH₃)₄]²⁺ is **tetrahedral**, but [PtCl₄]²⁻ is **square planar**. Which of the two shapes forms depends on the central ion and the ligands (Pt²⁺, Pd²⁺ and Ni²⁺ with CN⁻ form square planar complexes).\n• KZ 6: octahedral.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'geo', cx: 'fe', poly: false, hideQ: ['fe'], locked: ['cx', 'poly'] },
      text: {
        de: 'Ein Eisen(II)-Ion Fe²⁺ bindet sechs Cyanid-Ionen CN⁻. Welche Ladung hat der Komplex?',
        zh: '一个铁(II)离子 Fe²⁺ 结合六个氰根离子 CN⁻。这个配合物带什么电荷？',
        en: 'An iron(II) ion Fe²⁺ binds six cyanide ions CN⁻. What charge does the complex carry?'
      },
      options: [
        { de: '4−', zh: '4−', en: '4−' },
        { de: '2+', zh: '2+', en: '2+' },
        { de: '8−', zh: '8−', en: '8−' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { mode: 'geo', cx: 'fe', poly: false, locked: ['cx'] },
      text: {
        de: 'Die Ladung des Komplexes ist die Summe der Ladungen: +2 + 6 · (−1) = −4, also [Fe(CN)₆]⁴⁻ (Hexacyanidoferrat(II)). Als Kaliumsalz K₄[Fe(CN)₆] ist es das gelbe Blutlaugensalz.\n\nIm Komplex ist das Cyanid fest gebunden. Darum ist dieses Salz – anders als freie Cyanide – nur wenig giftig.',
        zh: '配合物的电荷等于各部分电荷之和：+2 + 6 · (−1) = −4，所以是 [Fe(CN)₆]⁴⁻（六氰合铁(II)酸根）。它的钾盐 K₄[Fe(CN)₆] 就是黄血盐。\n\n在配合物中氰根被牢牢结合。所以这种盐——与游离的氰化物不同——毒性很低。',
        en: 'The charge of the complex is the sum of the charges: +2 + 6 · (−1) = −4, so [Fe(CN)₆]⁴⁻ (hexacyanidoferrate(II)). As the potassium salt K₄[Fe(CN)₆] it is yellow prussiate of potash.\n\nIn the complex the cyanide is held tightly. That is why this salt – unlike free cyanides – is only slightly toxic.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Mit welchem Atom bindet ein NH₃-Ligand an das Zentralion?', zh: 'NH₃ 配体用哪个原子与中心离子结合？', en: 'With which atom does an NH₃ ligand bind to the central ion?' },
          options: [{ de: 'mit dem N-Atom (freies Elektronenpaar)', zh: '用 N 原子（孤电子对）', en: 'with the N atom (lone pair)' }, { de: 'mit einem H-Atom', zh: '用一个 H 原子', en: 'with an H atom' }, { de: 'mit allen vier Atomen', zh: '用全部四个原子', en: 'with all four atoms' }],
          answer: 0,
          explain: { de: 'Nur das N-Atom hat ein freies Elektronenpaar, das es dem Zentralion zur Verfügung stellen kann.', zh: '只有 N 原子有可以提供给中心离子的孤电子对。', en: 'Only the N atom has a lone pair that it can donate to the central ion.' }
        },
        {
          q: { de: 'Welche Ladung hat der Komplex aus Co³⁺, fünf NH₃ und einem Cl⁻?', zh: '由 Co³⁺、五个 NH₃ 和一个 Cl⁻ 组成的配合物带什么电荷？', en: 'What charge does the complex of Co³⁺, five NH₃ and one Cl⁻ carry?' },
          options: [{ de: '2+', zh: '2+', en: '2+' }, { de: '3+', zh: '3+', en: '3+' }, { de: '4+', zh: '4+', en: '4+' }],
          answer: 0,
          explain: { de: '+3 + 5 · 0 + (−1) = +2: [CoCl(NH₃)₅]²⁺. NH₃ ist ungeladen.', zh: '+3 + 5 · 0 + (−1) = +2：[CoCl(NH₃)₅]²⁺。NH₃ 不带电荷。', en: '+3 + 5 · 0 + (−1) = +2: [CoCl(NH₃)₅]²⁺. NH₃ is uncharged.' }
        },
        {
          q: { de: 'Welche Rolle spielen die Liganden im Sinne von Lewis?', zh: '按路易斯理论，配体起什么作用？', en: 'What role do the ligands play in Lewis terms?' },
          options: [{ de: 'Lewis-Basen: Sie geben ein Elektronenpaar.', zh: '路易斯碱：它们提供电子对。', en: 'Lewis bases: they donate an electron pair.' }, { de: 'Lewis-Säuren: Sie nehmen ein Elektronenpaar auf.', zh: '路易斯酸：它们接受电子对。', en: 'Lewis acids: they accept an electron pair.' }, { de: 'Sie geben Protonen ab.', zh: '它们给出质子。', en: 'They give off protons.' }],
          answer: 0,
          explain: { de: 'Der Ligand ist Elektronenpaar-Donator (Lewis-Base), das Zentralion Elektronenpaar-Akzeptor (Lewis-Säure).', zh: '配体是电子对给予体（路易斯碱），中心离子是电子对接受体（路易斯酸）。', en: 'The ligand is the electron-pair donor (Lewis base), the central ion the electron-pair acceptor (Lewis acid).' }
        }
      ]
    }
  ]
});
