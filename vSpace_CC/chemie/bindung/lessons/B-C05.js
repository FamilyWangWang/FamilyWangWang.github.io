/* B-C05 · Kohlenwasserstoffe: die Alkane / 烃：烷烃 / Hydrocarbons: the alkanes */
Lab.lesson({
  id: 'B-C05',
  requires: ['sims/alkane.js', { src: 'sims/alkane3d.js', module: true }],
  sim: () => Sims.alkane3d({ n: 1 }),
  steps: [
    {
      type: 'explain',
      sim: { n: 1, iso: false, reset: true, locked: ['n', 'iso'] },
      text: {
        de: '[[kohlenwasserstoff]]e bestehen nur aus Kohlenstoff und Wasserstoff. Der einfachste ist Methan, CH₄: Das C-Atom hat 4 Außenelektronen und bildet 4 Elektronenpaarbindungen in Tetraederrichtungen.\n\nKohlenstoffatome können sich auch untereinander binden – zu Ketten. Kohlenwasserstoffe, in denen alle Bindungen Einfachbindungen sind, heißen [[alkan]]e.',
        zh: '[[kohlenwasserstoff]]只由碳和氢组成。最简单的是甲烷 CH₄：C 原子最外层有 4 个电子，朝正四面体的四个方向形成 4 个共价键。\n\n碳原子之间也可以互相连接——连成链。所有化学键都是单键的烃叫[[alkan]]。',
        en: '[[kohlenwasserstoff]]s consist only of carbon and hydrogen. The simplest is methane, CH₄: the C atom has 4 outer electrons and forms 4 covalent bonds in tetrahedral directions.\n\nCarbon atoms can also bond to each other – into chains. Hydrocarbons in which all bonds are single bonds are called [[alkan]]s.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['iso'] },
      text: {
        de: 'Verlängere die Kette Schritt für Schritt bis zum Butan (n = 4). Achte auf die Namen und Formeln.',
        zh: '把碳链一步一步加长，直到丁烷（n = 4）。注意名称和化学式。',
        en: 'Lengthen the chain step by step up to butane (n = 4). Watch the names and formulas.'
      },
      goal: s => [2, 3, 4].every(n => s.seen.includes('n|' + n)),
      done: {
        de: 'Methan CH₄, Ethan C₂H₆, Propan C₃H₈, Butan C₄H₁₀ – ab fünf C-Atomen kommen die Namen von griechischen Zahlwörtern: Pentan, Hexan, Heptan, Octan. Jedes Glied hat eine CH₂-Gruppe mehr als das vorige; so eine Folge heißt [[homologe_reihe]]. Die Kette ist übrigens nicht gerade, sondern zickzackförmig: An jedem C-Atom stehen die Bindungen im Tetraederwinkel.',
        zh: '甲烷 CH₄、乙烷 C₂H₆、丙烷 C₃H₈、丁烷 C₄H₁₀——从五个碳原子开始，德语名字来自希腊数词：Pentan、Hexan、Heptan、Octan（中文用天干：戊、己、庚、辛）。每一个都比前一个多一个 CH₂ 基团；这样的一系列化合物叫[[homologe_reihe]]。另外，碳链不是直的，而是锯齿形：每个 C 原子上的键都成四面体角。',
        en: 'Methane CH₄, ethane C₂H₆, propane C₃H₈, butane C₄H₁₀ – from five C atoms the names come from Greek numerals: pentane, hexane, heptane, octane. Each member has one CH₂ group more than the one before; such a series is called a [[homologe_reihe]]. By the way, the chain is not straight but zigzag: at every C atom the bonds are at the tetrahedral angle.'
      }
    },
    {
      type: 'predict',
      sim: { n: 4, reset: true, locked: ['n', 'iso'] },
      text: {
        de: 'Welche Summenformel hat Octan (8 C-Atome)?',
        zh: '辛烷（8 个碳原子）的分子式是什么？',
        en: 'What is the molecular formula of octane (8 C atoms)?'
      },
      options: [
        { de: 'C₈H₁₆', zh: 'C₈H₁₆', en: 'C₈H₁₆' },
        { de: 'C₈H₁₈', zh: 'C₈H₁₈', en: 'C₈H₁₈' },
        { de: 'C₈H₂₀', zh: 'C₈H₂₀', en: 'C₈H₂₀' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['iso'] },
      text: {
        de: 'Baue Octan (n = 8) und zähle nach.',
        zh: '搭出辛烷（n = 8），数一数。',
        en: 'Build octane (n = 8) and count.'
      },
      goal: s => s.seen.includes('n|8'),
      done: {
        de: 'C₈H₁₈. Jedes C-Atom trägt 2 H, die beiden Enden je eines mehr: 2 · 8 + 2 = 18. Allgemein:\n\n<span class="formula">Alkane: C<sub>n</sub>H<sub>2n+2</sub></span>',
        zh: 'C₈H₁₈。每个 C 原子带 2 个 H，两端的 C 原子各多一个：2 × 8 + 2 = 18。一般地：\n\n<span class="formula">烷烃：C<sub>n</sub>H<sub>2n+2</sub></span>',
        en: 'C₈H₁₈. Every C atom carries 2 H, the two ends one more each: 2 · 8 + 2 = 18. In general:\n\n<span class="formula">Alkanes: C<sub>n</sub>H<sub>2n+2</sub></span>'
      }
    },
    {
      type: 'predict',
      sim: { n: 1, reset: true, locked: ['n', 'iso'] },
      text: {
        de: 'Wie ändert sich die Siedetemperatur, wenn die Kette länger wird?',
        zh: '碳链变长时，沸点怎样变化？',
        en: 'How does the boiling point change as the chain gets longer?'
      },
      options: [
        { de: 'Sie steigt.', zh: '升高。', en: 'It rises.' },
        { de: 'Sie sinkt.', zh: '降低。', en: 'It falls.' },
        { de: 'Sie bleibt ungefähr gleich.', zh: '大致不变。', en: 'It stays about the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['iso'] },
      text: {
        de: 'Geh von Methan bis Octan und beobachte die Siedetemperatur in der Grafik. Wo liegt die Grenze zwischen Gasen und Flüssigkeiten bei 20 °C?',
        zh: '从甲烷走到辛烷，观察图中的沸点。在 20 °C 时，气体和液体的分界在哪里？',
        en: 'Go from methane to octane and watch the boiling point in the chart. Where is the line between gases and liquids at 20 °C?'
      },
      goal: s => [4, 5, 8].every(n => s.seen.includes('n|' + n)),
      done: {
        de: 'Von −162 °C (Methan) bis 126 °C (Octan). Methan bis Butan sind bei Zimmertemperatur Gase (Erdgas, Campinggas), ab Pentan Flüssigkeiten (Benzin). Unpolare Moleküle ziehen sich nur schwach an ([[van_der_waals]]); je länger die Kette, desto größer die Berührungsfläche und desto stärker die Anziehung.',
        zh: '从 −162 °C（甲烷）到 126 °C（辛烷）。甲烷到丁烷在室温下是气体（天然气、野营用的燃气罐），从戊烷开始是液体（汽油）。非极性分子之间只有很弱的吸引（[[van_der_waals]]）；碳链越长，接触面越大，吸引就越强。',
        en: 'From −162 °C (methane) to 126 °C (octane). Methane to butane are gases at room temperature (natural gas, camping gas), from pentane on liquids (petrol). Non-polar molecules attract each other only weakly ([[van_der_waals]]); the longer the chain, the larger the contact area and the stronger the attraction.'
      }
    },
    {
      type: 'task',
      sim: { n: 5, reset: true, locked: [] },
      text: {
        de: 'Mit 5 C-Atomen geht es auch anders: Schalte das **verzweigte Isomer** ein. Vergleiche Form und Siedetemperatur.',
        zh: '5 个碳原子还可以有别的连法：打开**支链异构体**。比较形状和沸点。',
        en: 'With 5 C atoms there is another way: switch on the **branched isomer**. Compare shape and boiling point.'
      },
      goal: s => s.seen.includes('iso|5'),
      done: {
        de: 'Beide haben die Formel C₅H₁₂, sind aber verschiedene Stoffe: [[isomer]]e. Pentan ist eine lange Kette (Siedetemperatur 36 °C), 2,2-Dimethylpropan fast eine Kugel (9,5 °C) – weniger Berührungsfläche, schwächere Anziehung. Bei Butan ist es genauso (−0,5 °C gegen −11,7 °C).',
        zh: '两者的分子式都是 C₅H₁₂，却是不同的物质：[[isomer]]。戊烷是一条长链（沸点 36 °C），2,2-二甲基丙烷几乎是个球（9.5 °C）——接触面更小，吸引更弱。丁烷也一样（−0.5 °C 对 −11.7 °C）。',
        en: 'Both have the formula C₅H₁₂ but are different substances: [[isomer]]s. Pentane is a long chain (boiling point 36 °C), 2,2-dimethylpropane almost a ball (9.5 °C) – less contact area, weaker attraction. It is the same for butane (−0.5 °C vs −11.7 °C).'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie heißt das Alkan C₆H₁₄?', zh: 'C₆H₁₄ 是哪种烷烃？', en: 'What is the name of the alkane C₆H₁₄?' },
          options: [{ de: 'Hexan', zh: '己烷', en: 'hexane' }, { de: 'Pentan', zh: '戊烷', en: 'pentane' }, { de: 'Heptan', zh: '庚烷', en: 'heptane' }],
          answer: 0,
          explain: { de: '6 C-Atome: Hexan. Probe: 2 · 6 + 2 = 14 H-Atome.', zh: '6 个碳原子：己烷。验算：2 × 6 + 2 = 14 个氢原子。', en: '6 C atoms: hexane. Check: 2 · 6 + 2 = 14 H atoms.' }
        },
        {
          q: { de: 'Wie viele H-Atome hat ein Alkan mit 10 C-Atomen (Decan)?', zh: '含 10 个碳原子的烷烃（癸烷）有几个氢原子？', en: 'How many H atoms does an alkane with 10 C atoms (decane) have?' },
          options: [{ de: '20', zh: '20 个', en: '20' }, { de: '22', zh: '22 个', en: '22' }, { de: '24', zh: '24 个', en: '24' }],
          answer: 1,
          explain: { de: 'C<sub>n</sub>H<sub>2n+2</sub>: 2 · 10 + 2 = 22, also C₁₀H₂₂.', zh: 'C<sub>n</sub>H<sub>2n+2</sub>：2 × 10 + 2 = 22，即 C₁₀H₂₂。', en: 'C<sub>n</sub>H<sub>2n+2</sub>: 2 · 10 + 2 = 22, so C₁₀H₂₂.' }
        },
        {
          q: { de: 'Welcher Stoff hat die höhere Siedetemperatur?', zh: '哪种物质的沸点更高？', en: 'Which substance has the higher boiling point?' },
          options: [{ de: 'Propan', zh: '丙烷', en: 'propane' }, { de: 'Butan', zh: '丁烷', en: 'butane' }, { de: 'Beide sieden gleich, weil sie Alkane sind.', zh: '一样高，因为它们都是烷烃。', en: 'Both boil at the same temperature because they are alkanes.' }],
          answer: 1,
          explain: { de: 'Längere Kette, stärkere Anziehung: Butan −0,5 °C, Propan −42 °C.', zh: '链更长，吸引更强：丁烷 −0.5 °C，丙烷 −42 °C。', en: 'Longer chain, stronger attraction: butane −0.5 °C, propane −42 °C.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { n: 8, iso: false, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[alkan]]e sind [[kohlenwasserstoff]]e mit nur Einfachbindungen: C<sub>n</sub>H<sub>2n+2</sub>.</li><li>Sie bilden eine [[homologe_reihe]]: Methan, Ethan, Propan, Butan, Pentan, Hexan, Heptan, Octan …</li><li>Die Ketten sind zickzackförmig, an jedem C-Atom Tetraederwinkel.</li><li>Längere Ketten → stärkere [[van_der_waals]] → höhere Siedetemperatur.</li><li>Gleiche Formel, andere Struktur: [[isomer]]e; verzweigte sieden niedriger.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[alkan]]是只含单键的[[kohlenwasserstoff]]：C<sub>n</sub>H<sub>2n+2</sub>。</li><li>它们组成一个[[homologe_reihe]]：甲烷、乙烷、丙烷、丁烷、戊烷、己烷、庚烷、辛烷……</li><li>碳链呈锯齿形，每个 C 原子处都是四面体角。</li><li>碳链越长 → [[van_der_waals]]越强 → 沸点越高。</li><li>分子式相同、结构不同：[[isomer]]；有支链的沸点更低。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[alkan]]s are [[kohlenwasserstoff]]s with only single bonds: C<sub>n</sub>H<sub>2n+2</sub>.</li><li>They form a [[homologe_reihe]]: methane, ethane, propane, butane, pentane, hexane, heptane, octane …</li><li>The chains are zigzag, with tetrahedral angles at every C atom.</li><li>Longer chains → stronger [[van_der_waals]] → higher boiling point.</li><li>Same formula, different structure: [[isomer]]s; branched ones boil lower.</li></ul>'
      }
    }
  ]
});
