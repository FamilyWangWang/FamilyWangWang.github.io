/* B-D10 · Kohlenstoff: Diamant, Graphit, Fulleren / 碳的同素异形体 / Carbon: diamond, graphite, fullerene */
Lab.lesson({
  id: 'B-D10',
  requires: [{ src: 'sims/solid3d.js', module: true }],
  sim: () => Sims.solid3d({ mode: 'carbon', form: 'diamond', nb: true }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'carbon', form: 'diamond', nb: true, locked: ['form', 'nb'] },
      text: {
        de: 'Diamant und Graphit bestehen beide nur aus Kohlenstoffatomen, und doch ist das eine der härteste natürliche Stoff, das andere so weich, dass es auf Papier abfärbt. Verschiedene Formen desselben Elements heißen [[modifikation|Modifikationen]].\n\nIm Diamant ist jedes C-Atom (rot) mit **vier** Nachbarn (gelb) verbunden, die in den Ecken eines Tetraeders sitzen. So entsteht ein lückenloses räumliches Netz aus Elektronenpaarbindungen: Der ganze Kristall ist ein einziges Riesenmolekül.',
        zh: '金刚石和石墨都只由碳原子组成，然而前者是天然最硬的物质，后者却软到能在纸上留下痕迹。同一种元素的不同形态叫做[[modifikation|同素异形体]]。\n\n在金刚石中，每个 C 原子（红色）与**四个**相邻原子（黄色）相连，它们位于正四面体的顶点上。这样形成了由共价键构成的连续空间网络：整块晶体就是一个巨大的分子。',
        en: 'Diamond and graphite both consist only of carbon atoms, and yet one is the hardest natural substance while the other is so soft that it rubs off on paper. Different forms of the same element are called [[modifikation|allotropes]].\n\nIn diamond every C atom (red) is bonded to **four** neighbours (yellow) sitting at the corners of a tetrahedron. This gives an unbroken 3D network of covalent bonds: the whole crystal is one giant molecule.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'carbon', form: 'diamond', nb: false, reset: true },
      text: {
        de: 'Wähle Graphit und markiere die Nachbarn eines Atoms.',
        zh: '选择石墨，并标出一个原子的相邻原子。',
        en: 'Choose graphite and mark the neighbours of one atom.'
      },
      goal: s => s.seen.includes('cn:graphite'),
      done: {
        de: 'Im Graphit hat jedes C-Atom nur **drei** Bindungspartner, alle in derselben Ebene. Die Atome bilden ebene Sechseckschichten (wie Bienenwaben), die übereinander gestapelt sind. Zwischen den Schichten gibt es keine Elektronenpaarbindungen.',
        zh: '在石墨中，每个 C 原子只有**三个**成键伙伴，而且都在同一平面内。原子组成平面的六边形层（像蜂巢），层层堆叠。层与层之间没有共价键。',
        en: 'In graphite every C atom has only **three** bond partners, all in the same plane. The atoms form flat hexagonal layers (like honeycombs) stacked on top of each other. There are no covalent bonds between the layers.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'carbon', form: 'graphite', nb: false, hide: true, locked: ['form', 'nb'] },
      text: {
        de: 'Ein C-Atom hat vier Valenzelektronen. Im Graphit braucht es nur drei davon für Bindungen. Welche der beiden Modifikationen leitet deshalb den elektrischen Strom?',
        zh: 'C 原子有四个价电子。在石墨中，成键只用到其中三个。因此，两种同素异形体中哪一种能导电？',
        en: 'A C atom has four valence electrons. In graphite it needs only three of them for bonds. Which of the two allotropes therefore conducts electricity?'
      },
      options: [
        { de: 'Nur Graphit', zh: '只有石墨', en: 'Only graphite' },
        { de: 'Nur Diamant', zh: '只有金刚石', en: 'Only diamond' },
        { de: 'Beide', zh: '两者都能', en: 'Both' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'carbon', form: 'diamond', nb: false, reset: true },
      text: {
        de: 'Überprüfe: Vergleiche die Übersicht für Diamant und Graphit. Wähle dazu Graphit.',
        zh: '检验一下：比较概览中金刚石和石墨的数据。为此请选择石墨。',
        en: 'Check: compare the overview for diamond and graphite. To do so, choose graphite.'
      },
      goal: s => s.seen.includes('c:graphite'),
      done: {
        de: 'Das vierte Elektron jedes C-Atoms ist im Graphit über die ganze Schicht verteilt (delokalisiert). Diese Elektronen sind beweglich: Graphit leitet Strom entlang der Schichten, deshalb nutzt man ihn für Elektroden. Im Diamant sind alle vier Elektronen in Bindungen festgelegt.',
        zh: '在石墨中，每个 C 原子的第四个电子分布在整个层上（离域）。这些电子可以移动：石墨能沿层导电，所以被用作电极。在金刚石中，四个电子全部固定在键里。',
        en: 'In graphite the fourth electron of every C atom is spread over the whole layer (delocalised). These electrons are mobile: graphite conducts along the layers, which is why it is used for electrodes. In diamond all four electrons are fixed in bonds.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'carbon', form: 'graphite', nb: false, locked: ['form', 'nb'] },
      text: {
        de: 'Der Abstand zwischen den Schichten (335 pm) ist mehr als doppelt so groß wie eine C–C-Bindung in der Schicht (142 pm). Die Schichten halten nur durch schwache Kräfte zusammen und lassen sich leicht gegeneinander verschieben.\n\nDarum ist Graphit weich und schmiert: Beim Schreiben mit dem Bleistift bleiben dünne Schichtpakete auf dem Papier zurück. Eine einzelne Schicht heißt **Graphen**.',
        zh: '层间距（335 pm）是层内 C–C 键长（142 pm）的两倍多。层与层之间只靠微弱的作用力维系，很容易相互滑动。\n\n所以石墨很软，有润滑性：用铅笔写字时，薄薄的层片留在了纸上。单独的一层叫做**石墨烯**。',
        en: 'The distance between the layers (335 pm) is more than twice a C–C bond within a layer (142 pm). The layers are held together only by weak forces and slide easily against each other.\n\nThat is why graphite is soft and slippery: when you write with a pencil, thin stacks of layers stay on the paper. A single layer is called **graphene**.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'carbon', form: 'c60', nb: false, hide: true, locked: ['form', 'nb'] },
      text: {
        de: '1985 entdeckte man eine dritte Modifikation: das Fulleren C₆₀, ein Hohlkugel-Molekül aus Fünf- und Sechsecken. Wie viele Bindungspartner hat jedes C-Atom darin?',
        zh: '1985 年人们发现了第三种同素异形体：富勒烯 C₆₀，一种由五边形和六边形组成的空心球形分子。其中每个 C 原子有几个成键伙伴？',
        en: 'In 1985 a third allotrope was discovered: fullerene C₆₀, a hollow ball-shaped molecule made of pentagons and hexagons. How many bond partners does each C atom have in it?'
      },
      options: [
        { de: '3', zh: '3', en: '3' },
        { de: '4', zh: '4', en: '4' },
        { de: '5 oder 6, je nach Ring', zh: '5 或 6，取决于所在的环', en: '5 or 6, depending on the ring' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'carbon', form: 'c60', nb: false, reset: true, locked: ['form'] },
      text: {
        de: 'Überprüfe: Markiere die Nachbarn eines Atoms im C₆₀.',
        zh: '检验一下：标出 C₆₀ 中一个原子的相邻原子。',
        en: 'Check: mark the neighbours of one atom in C₆₀.'
      },
      goal: s => s.seen.includes('cn:c60'),
      done: {
        de: 'Wie im Graphit hat jedes Atom drei Partner; jedes C-Atom gehört zu einem Fünfeck und zwei Sechsecken. Die Fünfecke krümmen das Netz zur Kugel. Im Gegensatz zu Diamant und Graphit besteht festes C₆₀ aus einzelnen Molekülen, es löst sich sogar in Toluol.',
        zh: '和石墨一样，每个原子有三个伙伴；每个 C 原子都属于一个五边形和两个六边形。五边形使网络弯曲成球。与金刚石和石墨不同，固态 C₆₀ 由一个个分子组成，它甚至能溶于甲苯。',
        en: 'As in graphite, every atom has three partners; each C atom belongs to one pentagon and two hexagons. The pentagons curve the network into a ball. Unlike diamond and graphite, solid C₆₀ consists of separate molecules; it even dissolves in toluene.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum ist Diamant so hart?', zh: '金刚石为什么这么硬？', en: 'Why is diamond so hard?' },
          options: [{ de: 'Jedes C-Atom ist durch Elektronenpaarbindungen in alle Raumrichtungen fest mit 4 Nachbarn verbunden.', zh: '每个 C 原子通过共价键在各个方向上与 4 个相邻原子牢固相连。', en: 'Every C atom is firmly bonded to 4 neighbours by covalent bonds in all directions.' }, { de: 'Diamant enthält Metallatome.', zh: '金刚石中含有金属原子。', en: 'Diamond contains metal atoms.' }, { de: 'Zwischen den Schichten wirken starke Ionenbindungen.', zh: '层与层之间有很强的离子键。', en: 'Strong ionic bonds act between the layers.' }],
          answer: 0,
          explain: { de: 'Um Diamant zu zerkratzen, müsste man Elektronenpaarbindungen brechen, und zwar in jeder Richtung.', zh: '要划伤金刚石，就必须打断共价键，而且是在每个方向上。', en: 'To scratch diamond you would have to break covalent bonds, in every direction.' }
        },
        {
          q: { de: 'Warum kann man mit Graphit schreiben?', zh: '为什么石墨能用来写字？', en: 'Why can you write with graphite?' },
          options: [{ de: 'Die Schichten werden nur schwach zusammengehalten und gleiten leicht ab.', zh: '层与层之间结合很弱，容易滑落。', en: 'The layers are held together only weakly and slide off easily.' }, { de: 'Graphit ist ein Metall.', zh: '石墨是一种金属。', en: 'Graphite is a metal.' }, { de: 'Graphit schmilzt beim Schreiben.', zh: '石墨在写字时会熔化。', en: 'Graphite melts while writing.' }],
          answer: 0,
          explain: { de: 'Innerhalb der Schicht sind die Bindungen sehr stark, zwischen den Schichten schwach.', zh: '层内的键很强，层间的作用很弱。', en: 'Within a layer the bonds are very strong; between layers they are weak.' }
        },
        {
          q: { de: 'Was unterscheidet Modifikationen eines Elements?', zh: '一种元素的同素异形体之间有什么不同？', en: 'What distinguishes allotropes of an element?' },
          options: [{ de: 'Die Anordnung und Verknüpfung der Atome', zh: '原子的排列和连接方式', en: 'The arrangement and linking of the atoms' }, { de: 'Die Zahl der Protonen im Kern', zh: '原子核中的质子数', en: 'The number of protons in the nucleus' }, { de: 'Die Art der Atome', zh: '原子的种类', en: 'The kind of atoms' }],
          answer: 0,
          explain: { de: 'Diamant, Graphit und C₆₀ bestehen alle aus denselben C-Atomen, nur anders verbunden.', zh: '金刚石、石墨和 C₆₀ 都由同样的 C 原子组成，只是连接方式不同。', en: 'Diamond, graphite and C₆₀ all consist of the same C atoms, just linked differently.' }
        },
        {
          q: { de: 'Wie viele Fünfecke hat ein C₆₀-Molekül?', zh: '一个 C₆₀ 分子有几个五边形？', en: 'How many pentagons does a C₆₀ molecule have?' },
          options: [{ de: '12', zh: '12', en: '12' }, { de: '20', zh: '20', en: '20' }, { de: '60', zh: '60', en: '60' }],
          answer: 0,
          explain: { de: '12 Fünfecke und 20 Sechsecke, genau wie die Flicken eines klassischen Fußballs.', zh: '12 个五边形和 20 个六边形，正如经典足球上的拼块。', en: '12 pentagons and 20 hexagons, exactly like the patches of a classic football.' }
        }
      ]
    }
  ]
});
