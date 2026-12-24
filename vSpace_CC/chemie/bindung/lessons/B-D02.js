/* B-D02 · Elementarzellen: Metall- und Salzkristalle / 晶胞：金属晶体与盐晶体 / Unit cells: metal and salt crystals */
Lab.lesson({
  id: 'B-D02',
  requires: [{ src: 'sims/ucell3d.js', module: true }],
  sim: () => Sims.ucell3d({ type: 'sc' }),
  steps: [
    {
      type: 'explain',
      sim: { type: 'sc', view: 'lattice', parts: false, nb: false, hideCount: true, reset: true, locked: ['type', 'view', 'parts', 'nb'] },
      text: {
        de: 'Ein Kristall ist aus immer gleichen Bausteinen zusammengesetzt, wie eine Mauer aus Ziegeln. Einen möglichst kleinen Baustein, der die Symmetrie des Kristalls zeigt und aus dem man ihn durch Aneinanderreihen ganz aufbauen kann, nennt man [[elementarzelle]].\n\nBei vielen Metallen ist die Elementarzelle ein Würfel. Es gibt drei kubische Möglichkeiten: Teilchen nur an den Ecken (**kubisch-primitiv**), zusätzlich eines in der Würfelmitte (**kubisch-raumzentriert**) oder zusätzlich je eines in jeder Würfelfläche (**kubisch-flächenzentriert**). Du siehst jeweils 2 × 2 × 2 Zellen.',
        zh: '晶体是由完全相同的基本单元组成的，就像墙是由砖砌成的一样。把它一个接一个地排列起来就能构成整个晶体、又能体现晶体对称性的尽可能小的单元，叫做[[elementarzelle]]。\n\n许多金属的晶胞是立方体。立方晶胞有三种：粒子只在顶点上（**简单立方**），体心再加一个（**体心立方**），或者每个面的中心再各加一个（**面心立方**）。图中每次显示 2 × 2 × 2 个晶胞。',
        en: 'A crystal is built from identical building blocks, like a wall from bricks. A block that is as small as possible, shows the symmetry of the crystal and builds the whole crystal by stacking copies is called the [[elementarzelle]].\n\nFor many metals the unit cell is a cube. There are three cubic options: particles only at the corners (**simple cubic**), one extra in the centre of the cube (**body-centred cubic**), or one extra in the middle of each face (**face-centred cubic**). You see 2 × 2 × 2 cells each time.'
      }
    },
    {
      type: 'task',
      sim: { type: 'sc', view: 'lattice', parts: false, nb: false, hideCount: true, locked: ['view', 'parts', 'nb'] },
      text: {
        de: 'Sieh dir alle drei kubischen Metallgitter an. Drehe das Modell, um die Würfel zu erkennen.',
        zh: '看一看三种立方金属晶格。转动模型，认出其中的立方体。',
        en: 'Look at all three cubic metal lattices. Turn the model to recognise the cubes.'
      },
      goal: s => ['sc', 'bcc', 'fcc'].every(t => s.seen.includes('type:' + t)),
      done: {
        de: 'In allen drei Gittern berühren sich die Kugeln – aber auf verschiedenen Linien: kubisch-primitiv entlang der Würfelkanten, raumzentriert entlang der Raumdiagonalen, flächenzentriert entlang der Flächendiagonalen.',
        zh: '在三种晶格中，球都是相互接触的——但沿着不同的方向：简单立方沿着立方体的棱，体心立方沿着体对角线，面心立方沿着面对角线。',
        en: 'In all three lattices the spheres touch – but along different lines: simple cubic along the cube edges, body-centred along the body diagonal, face-centred along the face diagonal.'
      }
    },
    {
      type: 'predict',
      sim: { type: 'fcc', view: 'lattice', parts: false, nb: false, hideCount: true, locked: ['type', 'view', 'parts', 'nb'] },
      text: {
        de: 'In einer kubisch-flächenzentrierten Elementarzelle sitzen Teilchen an 8 Ecken und in 6 Flächen. Wie viele Teilchen gehören **insgesamt** zu einer Elementarzelle?',
        zh: '面心立方晶胞的 8 个顶点和 6 个面上都有粒子。一个晶胞**总共**拥有几个粒子？',
        en: 'In a face-centred cubic unit cell there are particles at 8 corners and in 6 faces. How many particles belong to one unit cell **in total**?'
      },
      options: [
        { de: '14', zh: '14', en: '14' },
        { de: '4', zh: '4', en: '4' },
        { de: '2', zh: '2', en: '2' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { type: 'fcc', view: 'lattice', parts: false, nb: false, hideCount: true, locked: ['type', 'nb'] },
      text: {
        de: 'Schalte auf „eine Elementarzelle“ und lass die Anteile färben. Jetzt siehst du nur die Teile der Kugeln, die wirklich in der Zelle liegen.',
        zh: '切换到“一个晶胞”，并按位置着色。现在你只能看到真正位于晶胞内部的那部分球。',
        en: 'Switch to “one unit cell” and colour the parts. Now you only see the parts of the spheres that really lie inside the cell.'
      },
      goal: s => s.type === 'fcc' && s.view === 'cell' && s.parts,
      done: {
        de: 'Ein Eckteilchen gehört zu 8 Zellen gleichzeitig – in jeder Zelle liegt nur ein Achtel davon. Ein Flächenteilchen teilen sich 2 Zellen.\n\n8 × ⅛ + 6 × ½ = 1 + 3 = **4 Teilchen** pro Elementarzelle.\n\nZum Vergleich: kubisch-primitiv 8 × ⅛ = 1, kubisch-raumzentriert 8 × ⅛ + 1 = 2.',
        zh: '一个顶点上的粒子同时属于 8 个晶胞——每个晶胞只占它的八分之一。面上的粒子由 2 个晶胞共有。\n\n8 × ⅛ + 6 × ½ = 1 + 3 = 每个晶胞 **4 个粒子**。\n\n比较：简单立方 8 × ⅛ = 1，体心立方 8 × ⅛ + 1 = 2。',
        en: 'A corner particle belongs to 8 cells at once – only an eighth of it lies in each cell. A face particle is shared by 2 cells.\n\n8 × ⅛ + 6 × ½ = 1 + 3 = **4 particles** per unit cell.\n\nFor comparison: simple cubic 8 × ⅛ = 1, body-centred cubic 8 × ⅛ + 1 = 2.'
      }
    },
    {
      type: 'task',
      sim: { type: 'bcc', view: 'lattice', parts: false, nb: false, hideCount: false, locked: ['view', 'parts'] },
      text: {
        de: 'Lass dir die nächsten Nachbarn eines Teilchens anzeigen – im raumzentrierten und im flächenzentrierten Gitter.',
        zh: '显示一个粒子的最近相邻粒子——分别在体心立方和面心立方晶格中。',
        en: 'Show the nearest neighbours of a particle – in the body-centred and in the face-centred lattice.'
      },
      goal: s => s.seen.includes('nb:bcc:8') && s.seen.includes('nb:fcc:12'),
      done: {
        de: 'Kubisch-raumzentriert: [[koordinationszahl]] 8, Raumerfüllung 68 %. Kubisch-flächenzentriert: Koordinationszahl 12, Raumerfüllung 74 % – das ist genau die kubisch dichteste Packung A B C A B C … (die Schichten liegen senkrecht zur Raumdiagonalen des Würfels). Kubisch-primitiv mit nur 6 Nachbarn und 52 % ist so locker, dass fast kein Metall diese Struktur hat.',
        zh: '体心立方：[[koordinationszahl]]为 8，空间利用率 68%。面心立方：配位数为 12，空间利用率 74%——这正是立方最密堆积 A B C A B C …（这些层垂直于立方体的体对角线）。简单立方只有 6 个相邻粒子，空间利用率 52%，太松散了，几乎没有金属采用这种结构。',
        en: 'Body-centred cubic: [[koordinationszahl]] 8, space filling 68 %. Face-centred cubic: coordination number 12, space filling 74 % – this is exactly the cubic close packing A B C A B C … (the layers lie perpendicular to the body diagonal of the cube). Simple cubic, with only 6 neighbours and 52 %, is so loose that hardly any metal has this structure.'
      }
    },
    {
      type: 'predict',
      sim: { type: 'nacl', view: 'lattice', parts: false, nb: false, hideCount: true, locked: ['type', 'view', 'parts', 'nb'] },
      text: {
        de: 'Im Kochsalz bilden die großen Cl⁻-Ionen ein kubisch-flächenzentriertes Gitter. Die kleinen Na⁺-Ionen sitzen auf allen 12 Kantenmitten und in der Würfelmitte. Wie viele Na⁺-Ionen gehören zu einer Elementarzelle?',
        zh: '在食盐中，大的 Cl⁻ 离子构成面心立方晶格。小的 Na⁺ 离子位于 12 条棱的中点和立方体的体心。一个晶胞拥有几个 Na⁺ 离子？',
        en: 'In table salt the large Cl⁻ ions form a face-centred cubic lattice. The small Na⁺ ions sit on all 12 edge midpoints and in the centre of the cube. How many Na⁺ ions belong to one unit cell?'
      },
      options: [
        { de: '13', zh: '13', en: '13' },
        { de: '4', zh: '4', en: '4' },
        { de: '1', zh: '1', en: '1' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { type: 'nacl', view: 'lattice', parts: false, nb: false, hideCount: true, locked: ['type', 'nb'] },
      text: {
        de: 'Prüfe es: Zeige eine einzelne NaCl-Elementarzelle mit gefärbten Anteilen.',
        zh: '验证一下：显示一个 NaCl 晶胞，并按位置着色。',
        en: 'Check it: show a single NaCl unit cell with coloured parts.'
      },
      goal: s => s.type === 'nacl' && s.view === 'cell' && s.parts,
      done: {
        de: 'Na⁺: 12 × ¼ + 1 = 4. Cl⁻: 8 × ⅛ + 6 × ½ = 4. Eine Elementarzelle enthält also 4 Na⁺ und 4 Cl⁻ – das Verhältnis 1 : 1 der Formel NaCl. Jedes Ion hat 6 Gegenionen als nächste Nachbarn (Koordinationszahl 6).',
        zh: 'Na⁺：12 × ¼ + 1 = 4。Cl⁻：8 × ⅛ + 6 × ½ = 4。所以一个晶胞含有 4 个 Na⁺ 和 4 个 Cl⁻——正好是化学式 NaCl 中的 1 : 1。每个离子有 6 个带相反电荷的离子作为最近的相邻离子（配位数 6）。',
        en: 'Na⁺: 12 × ¼ + 1 = 4. Cl⁻: 8 × ⅛ + 6 × ½ = 4. So one unit cell holds 4 Na⁺ and 4 Cl⁻ – the 1 : 1 ratio of the formula NaCl. Each ion has 6 counter-ions as nearest neighbours (coordination number 6).'
      }
    },
    {
      type: 'explain',
      sim: { type: 'cscl', view: 'lattice', parts: false, nb: true, hideCount: false, locked: [] },
      text: {
        de: 'Caesiumchlorid hat eine andere Struktur: Cl⁻ an den Ecken, ein Cs⁺ in der Würfelmitte – jedes Ion hat **8** Gegenionen als Nachbarn.\n\nWarum nicht wie Kochsalz? Es kommt auf das **Radienverhältnis** an. Cs⁺ (167 pm) ist fast so groß wie Cl⁻ (181 pm); um ein großes Kation passen 8 Anionen. Um das kleine Na⁺ (102 pm) passen nur 6 Cl⁻, sonst würden sich die Cl⁻-Ionen gegenseitig berühren und abstoßen.\n\nAchtung: Das CsCl-Gitter ist **nicht** kubisch-raumzentriert, denn Ecke und Mitte sind mit verschiedenen Ionen besetzt.',
        zh: '氯化铯的结构不同：Cl⁻ 在顶点上，一个 Cs⁺ 在体心——每个离子有 **8** 个带相反电荷的相邻离子。\n\n为什么和食盐不一样？关键在于**半径比**。Cs⁺（167 pm）几乎和 Cl⁻（181 pm）一样大；一个大的阳离子周围能容纳 8 个阴离子。小的 Na⁺（102 pm）周围只能容纳 6 个 Cl⁻，否则 Cl⁻ 离子之间会互相接触并排斥。\n\n注意：CsCl 晶格**不是**体心立方，因为顶点和体心上是不同的离子。',
        en: 'Caesium chloride has a different structure: Cl⁻ at the corners, one Cs⁺ in the centre of the cube – each ion has **8** counter-ions as neighbours.\n\nWhy not like table salt? It depends on the **radius ratio**. Cs⁺ (167 pm) is almost as large as Cl⁻ (181 pm); 8 anions fit round a large cation. Only 6 Cl⁻ fit round the small Na⁺ (102 pm); otherwise the Cl⁻ ions would touch and repel each other.\n\nCareful: the CsCl lattice is **not** body-centred cubic, because corner and centre are occupied by different ions.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie viele Atome gehören zu einer kubisch-raumzentrierten Elementarzelle?', zh: '一个体心立方晶胞拥有几个原子？', en: 'How many atoms belong to a body-centred cubic unit cell?' },
          options: [{ de: '1', zh: '1', en: '1' }, { de: '2', zh: '2', en: '2' }, { de: '9', zh: '9', en: '9' }],
          answer: 1,
          explain: { de: '8 Ecken × ⅛ + 1 in der Mitte = 2.', zh: '8 个顶点 × ⅛ + 体心 1 个 = 2。', en: '8 corners × ⅛ + 1 in the centre = 2.' }
        },
        {
          q: { de: 'Zu wie vielen Elementarzellen gehört ein Teilchen auf einer Kantenmitte?', zh: '位于棱中点的粒子同时属于几个晶胞？', en: 'To how many unit cells does a particle on an edge midpoint belong?' },
          options: [{ de: '2', zh: '2', en: '2' }, { de: '4', zh: '4', en: '4' }, { de: '8', zh: '8', en: '8' }],
          answer: 1,
          explain: { de: 'An einer Kante stoßen 4 Würfel zusammen – jeder bekommt ein Viertel.', zh: '一条棱上有 4 个立方体相交——每个立方体占四分之一。', en: '4 cubes meet at an edge – each gets a quarter.' }
        },
        {
          q: { de: 'Welches Gitter hat die größte Raumerfüllung?', zh: '哪种晶格的空间利用率最大？', en: 'Which lattice has the largest space filling?' },
          options: [{ de: 'kubisch-primitiv', zh: '简单立方', en: 'simple cubic' }, { de: 'kubisch-raumzentriert', zh: '体心立方', en: 'body-centred cubic' }, { de: 'kubisch-flächenzentriert', zh: '面心立方', en: 'face-centred cubic' }],
          answer: 2,
          explain: { de: 'Kubisch-flächenzentriert = kubisch dichteste Packung mit 74 %; raumzentriert 68 %, primitiv 52 %.', zh: '面心立方 = 立方最密堆积，74%；体心立方 68%，简单立方 52%。', en: 'Face-centred cubic = cubic close packing with 74 %; body-centred 68 %, simple 52 %.' }
        },
        {
          q: { de: 'Welche Koordinationszahl haben die Ionen im Natriumchlorid-Gitter?', zh: '氯化钠晶格中离子的配位数是多少？', en: 'What coordination number do the ions in the sodium chloride lattice have?' },
          options: [{ de: '4', zh: '4', en: '4' }, { de: '6', zh: '6', en: '6' }, { de: '8', zh: '8', en: '8' }],
          answer: 1,
          explain: { de: 'Jedes Na⁺ ist von 6 Cl⁻ umgeben und umgekehrt (oktaedrisch). 8 hat das CsCl-Gitter.', zh: '每个 Na⁺ 被 6 个 Cl⁻ 包围，反之亦然（八面体）。配位数为 8 的是 CsCl 晶格。', en: 'Each Na⁺ is surrounded by 6 Cl⁻ and vice versa (octahedral). 8 is the CsCl lattice.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { type: 'nacl', view: 'cell', parts: true, nb: false, hideCount: false, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Die [[elementarzelle]] ist ein möglichst kleiner Baustein, der die Symmetrie des Kristalls zeigt und ihn durch Aneinanderreihen aufbaut.</li><li>Anteile: Ecke ⅛, Kante ¼, Fläche ½, Mitte 1.</li><li>Metalle: kubisch-primitiv (1 Atom, [[koordinationszahl]] 6, 52 %), kubisch-raumzentriert (2, 8, 68 %), kubisch-flächenzentriert (4, 12, 74 % = kubisch dichteste Packung).</li><li>Salze: NaCl-Typ (4 Na⁺ + 4 Cl⁻, KZ 6), CsCl-Typ (1 Cs⁺ + 1 Cl⁻, KZ 8) – welcher Typ entsteht, hängt vom Radienverhältnis ab.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[elementarzelle]]是能体现晶体对称性的尽可能小的基本单元，把它一个接一个地排列起来就构成了晶体。</li><li>占有份额：顶点 ⅛，棱 ¼，面 ½，体心 1。</li><li>金属：简单立方（1 个原子，[[koordinationszahl]] 6，52%），体心立方（2，8，68%），面心立方（4，12，74% = 立方最密堆积）。</li><li>盐：NaCl 型（4 个 Na⁺ + 4 个 Cl⁻，配位数 6），CsCl 型（1 个 Cs⁺ + 1 个 Cl⁻，配位数 8）——形成哪种类型取决于半径比。</li></ul>',
        en: '**Summary**\n\n<ul><li>The [[elementarzelle]] is a building block that is as small as possible, shows the symmetry of the crystal and builds it by stacking copies.</li><li>Shares: corner ⅛, edge ¼, face ½, centre 1.</li><li>Metals: simple cubic (1 atom, [[koordinationszahl]] 6, 52 %), body-centred cubic (2, 8, 68 %), face-centred cubic (4, 12, 74 % = cubic close packing).</li><li>Salts: NaCl type (4 Na⁺ + 4 Cl⁻, CN 6), CsCl type (1 Cs⁺ + 1 Cl⁻, CN 8) – which type forms depends on the radius ratio.</li></ul>'
      }
    }
  ]
});
