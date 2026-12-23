/* B-B02 · Das Periodensystem / 元素周期表 / The periodic table */
Lab.lesson({
  id: 'B-B02',
  requires: ['../shared/elements.js', 'sims/pse.js', { src: 'sims/pse3d.js', module: true }],
  sim: () => Sims.pse3d({ prop: 'rcov', props: ['rcov'] }),
  steps: [
    {
      type: 'explain',
      sim: { prop: 'rcov', props: ['rcov'], pick: null, reset: true, locked: ['prop', 'pick'] },
      text: {
        de: 'Im [[periodensystem]] stehen die Elemente nach der [[ordnungszahl]] geordnet: Jede Zeile (Periode) ist eine neue Schale, jede Spalte (Hauptgruppe) hat gleich viele Außenelektronen. Elemente einer Hauptgruppe verhalten sich darum ähnlich. Einige Gruppen haben Namen: I [[alkalimetall]]e (Li, Na, K – Wasserstoff gehört nicht dazu), II Erdalkalimetalle, VII [[halogen]]e, VIII [[edelgas]]e.\n\nHier ist jedes Element eine Säule. Ihre Höhe zeigt den [[atomradius]].',
        zh: '[[periodensystem]]中，元素按[[ordnungszahl]]排列：每一行（周期）多一个电子层，每一列（主族）最外层电子数相同。所以同一主族的元素性质相似。有些族有名字：I [[alkalimetall]]（Li、Na、K——氢不算），II 碱土金属，VII [[halogen]]，VIII [[edelgas]]。\n\n这里每种元素是一根柱子，柱子的高度表示[[atomradius]]。',
        en: 'In the [[periodensystem]] the elements are ordered by [[ordnungszahl]]: each row (period) is a new shell, each column (main group) has the same number of outer electrons. So elements in one main group behave alike. Some groups have names: I [[alkalimetall]]s (Li, Na, K – hydrogen does not count), II alkaline earth metals, VII [[halogen]]s, VIII [[edelgas]]es.\n\nHere every element is a column. Its height shows the [[atomradius]].'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Wie ändert sich der Atomradius innerhalb einer Periode von links nach rechts, also von Lithium bis Fluor?',
        zh: '在同一周期中从左到右，也就是从锂到氟，原子半径怎样变化？',
        en: 'How does the atomic radius change within a period from left to right, i.e. from lithium to fluorine?'
      },
      options: [
        { de: 'Er wird größer, weil mehr Elektronen dazukommen.', zh: '变大，因为电子变多了。', en: 'It grows, because more electrons are added.' },
        { de: 'Er wird kleiner.', zh: '变小。', en: 'It shrinks.' },
        { de: 'Er bleibt gleich, weil die Zahl der Schalen gleich bleibt.', zh: '不变，因为电子层数不变。', en: 'It stays the same, because the number of shells stays the same.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['prop'] },
      text: {
        de: 'Klicke auf Lithium und auf Fluor und vergleiche ihre Radien.',
        zh: '点击锂和氟，比较它们的半径。',
        en: 'Click lithium and fluorine and compare their radii.'
      },
      goal: s => ['3', '9'].every(z => s.seen.includes('pick|rcov|' + z)),
      done: {
        de: 'Li 128 pm, F 57 pm. Beide haben 2 Schalen, aber der Kern von Fluor hat 9 statt 3 Protonen und zieht die Elektronen stärker heran. Innerhalb einer Hauptgruppe wird der Radius nach unten größer, weil jedes Mal eine Schale dazukommt: Li 128, Na 166, K 203 pm.',
        zh: 'Li 128 pm，F 57 pm。两者都有 2 个电子层，但氟原子核有 9 个质子而不是 3 个，对电子的吸引更强。在同一主族中从上往下半径变大，因为每往下一行就多一个电子层：Li 128、Na 166、K 203 pm。',
        en: 'Li 128 pm, F 57 pm. Both have 2 shells, but the fluorine nucleus has 9 protons instead of 3 and pulls the electrons in harder. Within a main group the radius grows downwards, because each time a shell is added: Li 128, Na 166, K 203 pm.'
      }
    },
    {
      type: 'predict',
      sim: { pick: null, reset: true, locked: ['prop', 'pick'] },
      text: {
        de: 'Die [[ionisierungsenergie]] ist die Energie, die man braucht, um einem Atom sein äußerstes Elektron wegzunehmen. Wo ist sie in der 2. und 3. Periode jeweils am kleinsten?',
        zh: '[[ionisierungsenergie]]是从原子上拿走最外层一个电子所需要的能量。在第 2、第 3 周期中，它各在哪里最小？',
        en: 'The [[ionisierungsenergie]] is the energy needed to take the outermost electron away from an atom. Where is it smallest in period 2 and in period 3?'
      },
      options: [
        { de: 'beim Alkalimetall ganz links', zh: '在最左边的碱金属', en: 'at the alkali metal on the far left' },
        { de: 'beim Halogen', zh: '在卤素', en: 'at the halogen' },
        { de: 'beim Edelgas ganz rechts', zh: '在最右边的稀有气体', en: 'at the noble gas on the far right' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { props: ['rcov', 'ie'], locked: [] },
      text: {
        de: 'Stelle die Säulenhöhe auf **Ionisierungsenergie** und klicke die niedrigste und die höchste Säule an.',
        zh: '把柱子高度换成**电离能**，点击最低和最高的柱子。',
        en: 'Set the column height to **ionisation energy** and click the lowest and the highest column.'
      },
      goal: s => s.seen.includes('pick|ie|19') && s.seen.includes('pick|ie|2'),
      done: {
        de: 'Am niedrigsten: Kalium, 419 kJ/mol – die Alkalimetalle bilden die Täler (Li 520, Na 496). Ihr einzelnes Außenelektron sitzt allein auf einer neuen Schale, weit vom Kern: Darum geben sie es leicht ab und werden zu Kationen. Am höchsten: Helium, 2372 kJ/mol – die Edelgase bilden die Gipfel.',
        zh: '最低：钾，419 kJ/mol——碱金属是一个个“山谷”（Li 520、Na 496）。它们唯一的最外层电子单独在一个新的电子层上，离原子核很远：所以很容易失去它，变成阳离子。最高：氦，2372 kJ/mol——稀有气体是一个个“山峰”。',
        en: 'Lowest: potassium, 419 kJ/mol – the alkali metals form the valleys (Li 520, Na 496). Their single outer electron sits alone on a new shell, far from the nucleus: so they give it away easily and become cations. Highest: helium, 2372 kJ/mol – the noble gases form the peaks.'
      }
    },
    {
      type: 'explain',
      sim: { prop: 'en', props: ['rcov', 'ie', 'en'], pick: null, locked: ['prop', 'pick'] },
      text: {
        de: 'Die [[elektronegativitaet]] (EN) gibt an, wie stark ein Atom in einer Bindung die Bindungselektronen zu sich zieht. Die übliche Skala stammt von Linus Pauling und geht bis 4. Die Edelgase bis Z = 20 (He, Ne, Ar) haben keinen Wert, weil sie praktisch keine Bindungen eingehen.',
        zh: '[[elektronegativitaet]]（EN）表示一个原子在化学键中把成键电子拉向自己的能力有多强。常用的标度是鲍林提出的，最大约为 4。原子序数 20 以内的稀有气体（He、Ne、Ar）没有数值，因为它们几乎不成键。',
        en: 'The [[elektronegativitaet]] (EN) tells how strongly an atom pulls the bonding electrons towards itself in a bond. The usual scale is Linus Pauling\'s and goes up to 4. The noble gases up to Z = 20 (He, Ne, Ar) have no value because they practically form no bonds.'
      }
    },
    {
      type: 'task',
      sim: { reset: true, locked: [] },
      text: {
        de: 'Welches Element hat die höchste Elektronegativität? Klicke es an.',
        zh: '哪种元素的电负性最高？点击它。',
        en: 'Which element has the highest electronegativity? Click it.'
      },
      goal: s => s.seen.includes('pick|en|9'),
      done: {
        de: 'Fluor, 3,98. Die EN nimmt in einer Periode nach rechts zu und in einer Gruppe nach oben. Der Unterschied ΔEN zweier Bindungspartner entscheidet über die Art der Bindung: Na und Cl (ΔEN = 3,16 − 0,93 = 2,23) bilden Ionen; bei kleinem ΔEN teilen sich die Atome ein Elektronenpaar – mehr dazu in den Lektionen über Bindungen.',
        zh: '氟，3.98。在同一周期中电负性从左到右增大，在同一族中从下到上增大。两个成键原子的电负性差 ΔEN 决定了化学键的类型：Na 和 Cl（ΔEN = 3.16 − 0.93 = 2.23）形成离子；ΔEN 小时原子共用电子对——后面关于化学键的课会详细讲。',
        en: 'Fluorine, 3.98. EN increases to the right within a period and upwards within a group. The difference ΔEN between two bonding partners decides the kind of bond: Na and Cl (ΔEN = 3.16 − 0.93 = 2.23) form ions; with a small ΔEN the atoms share an electron pair – more in the lessons on bonding.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welches Atom ist größer: Natrium oder Chlor?', zh: '钠原子和氯原子，哪个更大？', en: 'Which atom is larger: sodium or chlorine?' },
          options: [{ de: 'Natrium', zh: '钠', en: 'sodium' }, { de: 'Chlor', zh: '氯', en: 'chlorine' }, { de: 'Beide sind gleich groß, weil sie in derselben Periode stehen.', zh: '一样大，因为它们在同一周期。', en: 'Both are the same size because they are in the same period.' }],
          answer: 0,
          explain: { de: 'Beide haben 3 Schalen, aber Chlor hat 17 statt 11 Protonen und zieht die Hülle stärker zusammen: Na 166 pm, Cl 102 pm.', zh: '两者都有 3 个电子层，但氯有 17 个质子而不是 11 个，把电子拉得更紧：Na 166 pm，Cl 102 pm。', en: 'Both have 3 shells, but chlorine has 17 protons instead of 11 and pulls the electrons in more: Na 166 pm, Cl 102 pm.' }
        },
        {
          q: { de: 'In welcher Hauptgruppe stehen die Halogene (F, Cl, …)?', zh: '卤素（F、Cl……）在第几主族？', en: 'Which main group are the halogens (F, Cl, …) in?' },
          options: [{ de: 'I', zh: 'I', en: 'I' }, { de: 'VII', zh: 'VII', en: 'VII' }, { de: 'VIII', zh: 'VIII', en: 'VIII' }],
          answer: 1,
          explain: { de: 'Halogene haben 7 Außenelektronen; ihnen fehlt eines zur Edelgaskonfiguration.', zh: '卤素最外层有 7 个电子；离稀有气体电子构型还差一个。', en: 'Halogens have 7 outer electrons; they lack one for a noble-gas configuration.' }
        },
        {
          q: { de: 'Bei welchem Paar ist der Unterschied der Elektronegativität am größten – welches bildet also am ehesten Ionen?', zh: '哪一对原子的电负性差最大——也就是说最容易形成离子？', en: 'Which pair has the largest electronegativity difference – so which most likely forms ions?' },
          options: [{ de: 'Kohlenstoff und Wasserstoff', zh: '碳和氢', en: 'carbon and hydrogen' }, { de: 'Sauerstoff und Sauerstoff', zh: '氧和氧', en: 'oxygen and oxygen' }, { de: 'Kalium und Fluor', zh: '钾和氟', en: 'potassium and fluorine' }],
          answer: 2,
          explain: { de: 'K 0,82 und F 3,98: ΔEN = 3,16. C und H: 2,55 − 2,20 = 0,35. O und O: 0.', zh: 'K 0.82 和 F 3.98：ΔEN = 3.16。C 和 H：2.55 − 2.20 = 0.35。O 和 O：0。', en: 'K 0.82 and F 3.98: ΔEN = 3.16. C and H: 2.55 − 2.20 = 0.35. O and O: 0.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { prop: 'ie', props: ['rcov', 'ie', 'en'], pick: null, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Periode = Zahl der Schalen, Hauptgruppe = Zahl der Außenelektronen; Elemente einer Gruppe sind sich ähnlich.</li><li>[[atomradius]]: in der Periode nach rechts kleiner (mehr Kernladung), in der Gruppe nach unten größer (mehr Schalen).</li><li>[[ionisierungsenergie]]: bei Alkalimetallen klein, bei Edelgasen groß.</li><li>[[elektronegativitaet]]: nach rechts oben größer, Fluor am größten (3,98); ΔEN bestimmt die Bindungsart.</li></ul>',
        zh: '**小结**\n\n<ul><li>周期数 = 电子层数，主族序数 = 最外层电子数；同一族的元素性质相似。</li><li>[[atomradius]]：同周期从左到右变小（核电荷增大），同族从上到下变大（电子层增多）。</li><li>[[ionisierungsenergie]]：碱金属小，稀有气体大。</li><li>[[elektronegativitaet]]：越往右上越大，氟最大（3.98）；ΔEN 决定化学键的类型。</li></ul>',
        en: '**Summary**\n\n<ul><li>Period = number of shells, main group = number of outer electrons; elements in one group are alike.</li><li>[[atomradius]]: smaller to the right in a period (more nuclear charge), larger downwards in a group (more shells).</li><li>[[ionisierungsenergie]]: small for alkali metals, large for noble gases.</li><li>[[elektronegativitaet]]: larger towards the top right, fluorine the largest (3.98); ΔEN decides the kind of bond.</li></ul>'
      }
    }
  ]
});
