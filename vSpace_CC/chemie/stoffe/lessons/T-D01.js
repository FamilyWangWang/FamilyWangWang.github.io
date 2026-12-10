/* T-D01 · Massenspektrometrie und Isotope / 质谱法与同位素 / Mass spectrometry and isotopes */
Lab.lesson({
  id: 'T-D01',
  requires: [{ src: 'sims/analyt3d.js', module: true }],
  sim: () => Sims.analyt3d({ mode: 'ms', sub: 'ethanol' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'ms', sub: 'ethanol', locked: ['sub'] },
      text: {
        de: 'Im [[massenspektrometer|Massenspektrometer]] werden Moleküle ionisiert, die Ionen beschleunigt und in einem Magnetfeld auf Kreisbahnen gelenkt. Leichte Ionen werden stärker abgelenkt als schwere. So trennt das Gerät die Ionen nach dem Verhältnis Masse zu Ladung m/z. (Im Modell sind die Auftreffpunkte zur Deutlichkeit auseinandergezogen.)\n\nBeim Ethanol (M = 46 g/mol) erscheint das Molekül-Ion bei m/z = 46. Beim Ionisieren zerbrechen viele Moleküle; der höchste Peak, der Basispeak bei m/z = 31, gehört zum Bruchstück CH₂OH⁺.',
        zh: '在[[massenspektrometer|质谱仪]]中，分子被电离，离子被加速，再在磁场中偏转成圆周运动。轻离子比重离子偏转得更厉害。这样仪器按质荷比 m/z 把离子分开。（模型中为了清楚起见，落点间距被拉大了。）\n\n乙醇（M = 46 g/mol）的分子离子出现在 m/z = 46。电离时许多分子会碎裂；最高的峰，即 m/z = 31 处的基峰，属于碎片 CH₂OH⁺。',
        en: 'In the [[massenspektrometer|mass spectrometer]] molecules are ionised, the ions accelerated and bent onto circular paths in a magnetic field. Light ions are deflected more than heavy ones. In this way the instrument separates the ions by their mass-to-charge ratio m/z. (In the model the landing points are spread out for clarity.)\n\nFor ethanol (M = 46 g/mol) the molecular ion appears at m/z = 46. During ionisation many molecules break apart; the highest peak, the base peak at m/z = 31, belongs to the fragment CH₂OH⁺.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'ms', sub: 'ethanol', reset: true },
      text: {
        de: 'Wähle Chlorwasserstoff HCl.',
        zh: '选择氯化氢 HCl。',
        en: 'Choose hydrogen chloride HCl.'
      },
      goal: s => s.seen.includes('m:HCl'),
      done: {
        de: 'Zwei Molekül-Ionen: m/z = 36 und 38 im Verhältnis etwa 3 : 1. Chlor besteht aus zwei [[isotop|Isotopen]]: ³⁵Cl (75,8 %) und ³⁷Cl (24,2 %). Daraus ergibt sich die mittlere Atommasse 35,45 u im Periodensystem. (Gezeigt werden nur die Molekül-Ionen, ohne Bruchstücke.)',
        zh: '两个分子离子：m/z = 36 和 38，比例约为 3 : 1。氯由两种[[isotop|同位素]]组成：³⁵Cl（75.8 %）和 ³⁷Cl（24.2 %）。由此得到元素周期表中的平均原子质量 35.45 u。（图中只显示分子离子，不含碎片。）',
        en: 'Two molecular ions: m/z = 36 and 38 in a ratio of about 3 : 1. Chlorine consists of two [[isotop|isotopes]]: ³⁵Cl (75.8 %) and ³⁷Cl (24.2 %). This gives the average atomic mass of 35.45 u in the periodic table. (Only the molecular ions are shown, without fragments.)'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'ms', sub: 'HCl', hide: true, locked: ['sub'] },
      text: {
        de: 'Ein Cl₂-Molekül enthält zwei Chloratome, jedes kann ³⁵Cl oder ³⁷Cl sein. Wie viele Peaks für das Molekül-Ion zeigt das Spektrum von Cl₂?',
        zh: '一个 Cl₂ 分子含两个氯原子，每个都可能是 ³⁵Cl 或 ³⁷Cl。Cl₂ 的质谱中分子离子有几个峰？',
        en: 'A Cl₂ molecule contains two chlorine atoms, each of which can be ³⁵Cl or ³⁷Cl. How many molecular-ion peaks does the spectrum of Cl₂ show?'
      },
      options: [
        { de: 'Drei: 70, 72 und 74', zh: '三个：70、72 和 74', en: 'Three: 70, 72 and 74' },
        { de: 'Zwei: 70 und 74', zh: '两个：70 和 74', en: 'Two: 70 and 74' },
        { de: 'Einen bei 71', zh: '一个，在 71', en: 'One at 71' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'ms', sub: 'HCl', reset: true },
      text: {
        de: 'Überprüfe: Wähle Cl₂.',
        zh: '检验一下：选择 Cl₂。',
        en: 'Check: choose Cl₂.'
      },
      goal: s => s.seen.includes('m:Cl2'),
      done: {
        de: '³⁵Cl–³⁵Cl (70), ³⁵Cl–³⁷Cl oder ³⁷Cl–³⁵Cl (72), ³⁷Cl–³⁷Cl (74). Die Wahrscheinlichkeiten: 0,758² : 2 · 0,758 · 0,242 : 0,242² ≈ 9 : 6 : 1. Der mittlere Peak bekommt den Faktor 2, weil es zwei Kombinationen gibt.',
        zh: '³⁵Cl–³⁵Cl（70），³⁵Cl–³⁷Cl 或 ³⁷Cl–³⁵Cl（72），³⁷Cl–³⁷Cl（74）。概率之比：0.758² : 2 × 0.758 × 0.242 : 0.242² ≈ 9 : 6 : 1。中间的峰有因子 2，因为有两种组合。',
        en: '³⁵Cl–³⁵Cl (70), ³⁵Cl–³⁷Cl or ³⁷Cl–³⁵Cl (72), ³⁷Cl–³⁷Cl (74). The probabilities: 0.758² : 2 · 0.758 · 0.242 : 0.242² ≈ 9 : 6 : 1. The middle peak gets the factor 2 because there are two combinations.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'ms', sub: 'Cl2', hide: true, locked: ['sub'] },
      text: {
        de: 'Brom besteht zu fast gleichen Teilen aus ⁷⁹Br und ⁸¹Br. In welchem Verhältnis stehen die Peaks von Br₂ bei m/z = 158, 160 und 162 ungefähr?',
        zh: '溴由几乎等量的 ⁷⁹Br 和 ⁸¹Br 组成。Br₂ 在 m/z = 158、160 和 162 处的峰之比约为多少？',
        en: 'Bromine consists of almost equal parts ⁷⁹Br and ⁸¹Br. In what ratio are the peaks of Br₂ at m/z = 158, 160 and 162 approximately?'
      },
      options: [
        { de: '1 : 2 : 1', zh: '1 : 2 : 1', en: '1 : 2 : 1' },
        { de: '1 : 1 : 1', zh: '1 : 1 : 1', en: '1 : 1 : 1' },
        { de: '9 : 6 : 1', zh: '9 : 6 : 1', en: '9 : 6 : 1' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'ms', sub: 'Cl2', reset: true },
      text: {
        de: 'Überprüfe: Wähle Br₂.',
        zh: '检验一下：选择 Br₂。',
        en: 'Check: choose Br₂.'
      },
      goal: s => s.seen.includes('m:Br2'),
      done: {
        de: '½ · ½ : 2 · ½ · ½ : ½ · ½ = 1 : 2 : 1. Solche Isotopenmuster verraten sofort, wie viele Cl- oder Br-Atome ein Molekül enthält.',
        zh: '½ × ½ : 2 × ½ × ½ : ½ × ½ = 1 : 2 : 1。这种同位素峰型能立即显示一个分子含有几个 Cl 或 Br 原子。',
        en: '½ · ½ : 2 · ½ · ½ : ½ · ½ = 1 : 2 : 1. Such isotope patterns reveal at once how many Cl or Br atoms a molecule contains.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'ms', sub: 'Br2', reset: true },
      text: {
        de: 'Ein unbekannter Stoff zeigt zwei fast gleich hohe Molekül-Ionen-Peaks bei m/z = 94 und 96. Wähle den passenden Stoff.',
        zh: '某未知物质在 m/z = 94 和 96 处有两个几乎等高的分子离子峰。选出相符的物质。',
        en: 'An unknown substance shows two almost equally high molecular-ion peaks at m/z = 94 and 96. Choose the matching substance.'
      },
      goal: s => s.seen.includes('m:CH3Br'),
      done: {
        de: 'Zwei gleich hohe Peaks im Abstand 2: genau ein Bromatom. 94 − 79 = 15, das ist eine CH₃-Gruppe: Brommethan CH₃Br.',
        zh: '两个间隔为 2 的等高峰：恰好一个溴原子。94 − 79 = 15，这是一个 CH₃ 基团：溴甲烷 CH₃Br。',
        en: 'Two equally high peaks 2 apart: exactly one bromine atom. 94 − 79 = 15, that is a CH₃ group: bromomethane CH₃Br.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Ionen werden im Magnetfeld am stärksten abgelenkt (bei gleicher Ladung und Beschleunigungsspannung)?', zh: '（电荷和加速电压相同时）哪些离子在磁场中偏转最大？', en: 'Which ions are deflected most in the magnetic field (at equal charge and accelerating voltage)?' },
          options: [{ de: 'Die leichtesten', zh: '最轻的', en: 'The lightest' }, { de: 'Die schwersten', zh: '最重的', en: 'The heaviest' }, { de: 'Alle gleich stark', zh: '都一样', en: 'All equally' }],
          answer: 0,
          explain: { de: 'Der Bahnradius wächst mit √m: Leichte Ionen fliegen engere Kreise.', zh: '轨道半径随 √m 增大：轻离子的圆周更小。', en: 'The path radius grows with √m: light ions fly tighter circles.' }
        },
        {
          q: { de: 'Was zeigt der Peak des Molekül-Ions M⁺?', zh: '分子离子峰 M⁺ 表示什么？', en: 'What does the molecular-ion peak M⁺ show?' },
          options: [{ de: 'Die Molekülmasse', zh: '分子质量', en: 'The molecular mass' }, { de: 'Das häufigste Bruchstück', zh: '最常见的碎片', en: 'The most common fragment' }, { de: 'Die Zahl der H-Atome', zh: 'H 原子数', en: 'The number of H atoms' }],
          answer: 0,
          explain: { de: 'Das häufigste Bruchstück ist der Basispeak; er muss nicht das Molekül-Ion sein.', zh: '最常见的碎片是基峰；它不一定是分子离子。', en: 'The most common fragment is the base peak; it need not be the molecular ion.' }
        },
        {
          q: { de: 'Warum hat Chlor die mittlere Atommasse 35,45 u statt einer ganzen Zahl?', zh: '为什么氯的平均原子质量是 35.45 u，而不是整数？', en: 'Why does chlorine have an average atomic mass of 35.45 u instead of a whole number?' },
          options: [{ de: 'Es ist ein Gemisch der Isotope ³⁵Cl und ³⁷Cl.', zh: '它是同位素 ³⁵Cl 和 ³⁷Cl 的混合物。', en: 'It is a mixture of the isotopes ³⁵Cl and ³⁷Cl.' }, { de: 'Ein Chloratom hat 35,45 Neutronen.', zh: '一个氯原子有 35.45 个中子。', en: 'A chlorine atom has 35.45 neutrons.' }, { de: 'Messfehler', zh: '测量误差', en: 'Measurement error' }],
          answer: 0,
          explain: { de: '0,758 · 35 + 0,242 · 37 ≈ 35,5 (mit genauen Isotopenmassen 35,45).', zh: '0.758 × 35 + 0.242 × 37 ≈ 35.5（用精确同位素质量得 35.45）。', en: '0.758 · 35 + 0.242 · 37 ≈ 35.5 (35.45 with exact isotope masses).' }
        },
        {
          q: { de: 'Ein Molekül zeigt Molekül-Ionen-Peaks im Verhältnis 3 : 1 im Abstand von 2. Was enthält es wahrscheinlich?', zh: '某分子的分子离子峰间隔为 2，比例为 3 : 1。它很可能含有什么？', en: 'A molecule shows molecular-ion peaks in a 3 : 1 ratio, 2 apart. What does it probably contain?' },
          options: [{ de: 'Ein Chloratom', zh: '一个氯原子', en: 'One chlorine atom' }, { de: 'Ein Bromatom', zh: '一个溴原子', en: 'One bromine atom' }, { de: 'Zwei Chloratome', zh: '两个氯原子', en: 'Two chlorine atoms' }],
          answer: 0,
          explain: { de: 'Ein Br gäbe 1 : 1, zwei Cl gäben drei Peaks 9 : 6 : 1.', zh: '一个 Br 是 1 : 1，两个 Cl 是三个峰 9 : 6 : 1。', en: 'One Br would give 1 : 1, two Cl would give three peaks 9 : 6 : 1.' }
        }
      ]
    }
  ]
});
