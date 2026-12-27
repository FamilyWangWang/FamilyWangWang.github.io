/* K-C01 · Atommodelle / 原子模型 / Atomic models */
Lab.lesson({
  id: 'K-C01',
  requires: ['sims/nuclear.js', { src: 'sims/nuclear3d.js', module: true }],
  sim: () => Sims.nuclear3d({ mode: 'ruth', modes: ['ruth'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'ruth', modes: ['ruth'], theta: 10, gate: 1, records: [], locked: ['theta', 'gate', 'measure', 'record'] },
      text: {
        de: 'Um 1900 wusste man: Atome enthalten negativ geladene Elektronen, sind aber insgesamt neutral. Joseph J. Thomson stellte sich das Atom als positiv geladene Kugel vor, in der die Elektronen wie Rosinen in einem Kuchen stecken.\n\nErnest Rutherford ließ das 1909–1911 von Hans Geiger und Ernest Marsden prüfen: Sie schossen α-Teilchen – schnelle, positiv geladene Heliumkerne – auf eine hauchdünne Goldfolie (etwa 0,4 µm dick). Ein Detektor auf einem schwenkbaren Arm zählt, wie viele Teilchen unter dem Winkel θ abgelenkt werden. Damit die Teilchen nicht schon von Luftmolekülen gebremst werden, ist die Kammer luftleer gepumpt.',
        zh: '大约在 1900 年，人们已经知道：原子中含有带负电的电子，但原子整体是中性的。约瑟夫·汤姆孙设想原子是一个带正电的球，电子像葡萄干嵌在蛋糕里一样嵌在球中。\n\n1909—1911 年，欧内斯特·卢瑟福让汉斯·盖革和欧内斯特·马斯登来检验这一模型：他们用 α 粒子——高速运动、带正电的氦原子核——轰击一片极薄的金箔（厚度约 0.4 µm）。装在可转动臂上的探测器统计在角度 θ 处被偏转的粒子数。为了不让粒子被空气分子减速，实验腔室抽成了真空。',
        en: 'Around 1900 it was known that atoms contain negatively charged electrons but are neutral overall. Joseph J. Thomson imagined the atom as a positively charged sphere in which the electrons sit like raisins in a cake.\n\nIn 1909–1911 Ernest Rutherford had this tested by Hans Geiger and Ernest Marsden: they fired α particles – fast, positively charged helium nuclei – at a very thin gold foil (about 0.4 µm thick). A detector on a swivel arm counts how many particles are deflected through the angle θ. So that the particles are not slowed down by air molecules, the chamber is pumped empty.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['theta', 'gate', 'measure', 'record'] },
      text: {
        de: 'Was müsste man nach Thomsons Modell erwarten? Im „Rosinenkuchen“ ist die positive Ladung gleichmäßig über das ganze Atom verteilt, die Elektronen sind sehr leicht.',
        zh: '按照汤姆孙的模型，应该观察到什么？在“葡萄干蛋糕”中，正电荷均匀地分布在整个原子中，电子非常轻。',
        en: 'What should you expect according to Thomson’s model? In the “raisin cake” the positive charge is spread evenly over the whole atom, and the electrons are very light.'
      },
      options: [
        { de: 'Alle α-Teilchen gehen durch und werden höchstens um wenige Grad abgelenkt.', zh: '所有 α 粒子都穿过金箔，最多只偏转几度。', en: 'All α particles go through and are deflected by a few degrees at most.' },
        { de: 'Viele α-Teilchen prallen zurück.', zh: '许多 α 粒子被反弹回来。', en: 'Many α particles bounce back.' },
        { de: 'Kein α-Teilchen kommt durch die Folie.', zh: '没有一个 α 粒子能穿过金箔。', en: 'No α particle gets through the foil.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cols: ['theta', 'gate', 'N', 'perMin'], locked: ['gate'] },
      text: {
        de: 'Nun das Experiment. Miss jeweils eine Minute lang bei **θ = 10°, 30° und 60°** und trage die Zählungen ein.',
        zh: '现在来做实验。分别在 **θ = 10°、30° 和 60°** 处测量 1 分钟，并记录计数。',
        en: 'Now the experiment. Measure for one minute each at **θ = 10°, 30° and 60°** and record the counts.'
      },
      goal: s => [10, 30, 60].every(t => s.records.some(r => r.mode === 'ruth' && r.theta === t)),
      done: {
        de: 'Bei 10° sind es Tausende pro Minute, bei 30° nur noch etwa 60, bei 60° nur noch einige wenige. Die allermeisten α-Teilchen fliegen fast ungestört durch die Folie – obwohl sie über tausend Atomlagen durchqueren.',
        zh: '在 10° 处每分钟有几千个，在 30° 处只有约 60 个，在 60° 处只剩寥寥几个。绝大多数 α 粒子几乎不受干扰地穿过了金箔——尽管它们穿过了一千多层原子。',
        en: 'At 10° there are thousands per minute, at 30° only about 60, at 60° just a few. By far most α particles fly through the foil almost undisturbed – although they cross more than a thousand layers of atoms.'
      }
    },
    {
      type: 'task',
      sim: { gate: 10, cols: ['theta', 'gate', 'N', 'perMin'], locked: [] },
      text: {
        de: 'Jetzt der entscheidende Test: Stelle **θ = 120°** oder mehr ein (die Teilchen müssten also umkehren) und miss **10 Minuten** lang. Kommt kein einziges Teilchen an, miss noch einmal.',
        zh: '现在是关键的检验：把角度调到 **θ = 120°** 或更大（粒子必须掉头才能到达），测量 **10 分钟**。如果一个粒子也没有到达，就再测一次。',
        en: 'Now the decisive test: set **θ = 120°** or more (so the particles would have to turn back) and measure for **10 minutes**. If not a single particle arrives, measure again.'
      },
      goal: s => s.records.some(r => r.mode === 'ruth' && r.theta >= 120 && r.gate === 10 && r.N >= 1),
      done: {
        de: 'Einige wenige α-Teilchen werden tatsächlich **zurückgeworfen**! Rutherford sagte später, das sei so unglaublich gewesen, als hätte man eine Granate auf ein Seidenpapier geschossen und sie wäre zurückgekommen. Mit Thomsons Modell ist das unmöglich.',
        zh: '确实有少数 α 粒子被**反弹回来**了！卢瑟福后来说，这简直难以置信，就好像向一张薄纸发射一枚炮弹，炮弹却被弹了回来。用汤姆孙的模型无法解释这一点。',
        en: 'A few α particles really are **thrown back**! Rutherford later said it was as incredible as if you fired a shell at a piece of tissue paper and it came back. With Thomson’s model this is impossible.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'Rutherfords Erklärung (1911): Fast die ganze Masse und die ganze positive Ladung des Atoms sitzen in einem winzigen [[atomkern]]. Nur die wenigen α-Teilchen, die einem Kern sehr nahe kommen, werden von seiner Ladung stark abgestoßen und weit abgelenkt. Die gelbe Kurve (Rutherfords Formel) passt genau zu den Messwerten.\n\n<ul><li>Atom: Durchmesser etwa 10⁻¹⁰ m. Kern: etwa 10⁻¹⁴ m – rund 10 000-mal kleiner. Wäre das Atom so groß wie ein Fußballstadion, wäre der Kern eine Erbse in der Mitte.</li><li>Um den Kern bewegen sich die Elektronen in der [[atomhuelle]]. Der Raum dazwischen ist leer.</li><li>Der Kern besteht aus positiven Protonen ([[proton]]) und neutralen Neutronen ([[neutron]]). Die Zahl der Protonen bestimmt das Element (Gold: 79). Atome desselben Elements mit verschieden vielen Neutronen heißen Isotope ([[isotop]]).</li></ul>',
        zh: '卢瑟福的解释（1911 年）：原子几乎全部的质量和全部的正电荷都集中在一个极小的[[atomkern]]里。只有极少数离原子核很近的 α 粒子会受到它的电荷的强烈排斥而发生大角度偏转。黄色曲线（卢瑟福公式）与测量值完全吻合。\n\n<ul><li>原子：直径约 10⁻¹⁰ m。原子核：约 10⁻¹⁴ m——小约 10 000 倍。如果原子像一个足球场那么大，原子核就是场地中央的一粒豌豆。</li><li>电子在原子核周围的[[atomhuelle]]中运动。中间的空间是空的。</li><li>原子核由带正电的[[proton]]和不带电的[[neutron]]组成。质子数决定元素的种类（金：79）。质子数相同而中子数不同的原子互为[[isotop]]。</li></ul>',
        en: 'Rutherford’s explanation (1911): almost all the mass and all the positive charge of the atom sit in a tiny [[atomkern]]. Only the few α particles that come very close to a nucleus are strongly repelled by its charge and deflected through large angles. The yellow curve (Rutherford’s formula) fits the readings exactly.\n\n<ul><li>Atom: diameter about 10⁻¹⁰ m. Nucleus: about 10⁻¹⁴ m – some 10 000 times smaller. If the atom were as big as a football stadium, the nucleus would be a pea in the middle.</li><li>The electrons move around the nucleus in the [[atomhuelle]]. The space in between is empty.</li><li>The nucleus consists of positive protons ([[proton]]) and neutral neutrons ([[neutron]]). The number of protons decides the element (gold: 79). Atoms of the same element with different numbers of neutrons are called isotopes ([[isotop]]).</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum fliegen fast alle α-Teilchen ungestört durch die Goldfolie?', zh: '为什么几乎所有 α 粒子都能不受干扰地穿过金箔？', en: 'Why do almost all α particles fly through the gold foil undisturbed?' },
          options: [{ de: 'Ein Atom besteht fast nur aus leerem Raum; die Kerne sind winzig.', zh: '原子里几乎全是空的；原子核极小。', en: 'An atom is almost entirely empty space; the nuclei are tiny.' }, { de: 'Die Goldfolie hat Löcher.', zh: '金箔上有洞。', en: 'The gold foil has holes.' }, { de: 'α-Teilchen sind ungeladen.', zh: 'α 粒子不带电。', en: 'α particles have no charge.' }],
          answer: 0,
          explain: { de: 'Der Kern ist rund 10 000-mal kleiner als das Atom. Fast alle α-Teilchen fliegen weit an den Kernen vorbei, und die leichten Elektronen können sie kaum ablenken. Löcher hat die Folie nicht, und α-Teilchen sind positiv geladen.', zh: '原子核比原子小约 10 000 倍。几乎所有 α 粒子都从离原子核很远的地方飞过，而很轻的电子几乎不能使它们偏转。金箔上没有洞，α 粒子也是带正电的。', en: 'The nucleus is about 10 000 times smaller than the atom. Almost all α particles pass far away from any nucleus, and the light electrons can hardly deflect them. The foil has no holes, and α particles are positively charged.' }
        },
        {
          q: { de: 'Wie viel kleiner ist der Durchmesser eines Atomkerns ungefähr als der des ganzen Atoms?', zh: '原子核的直径大约比整个原子的直径小多少倍？', en: 'Roughly how much smaller is the diameter of a nucleus than that of the whole atom?' },
          options: [{ de: 'etwa 10 000-mal', zh: '约 10 000 倍', en: 'about 10 000 times' }, { de: 'etwa 10-mal', zh: '约 10 倍', en: 'about 10 times' }, { de: 'etwa 2-mal', zh: '约 2 倍', en: 'about 2 times' }],
          answer: 0,
          explain: { de: 'Atom etwa 10⁻¹⁰ m, Kern etwa 10⁻¹⁴ m: 10⁻¹⁰ : 10⁻¹⁴ = 10⁴ = 10 000. Wie eine Erbse in der Mitte eines Fußballstadions.', zh: '原子约 10⁻¹⁰ m，原子核约 10⁻¹⁴ m：10⁻¹⁰ ÷ 10⁻¹⁴ = 10⁴ = 10 000。就像足球场中央的一颗豌豆。', en: 'Atom about 10⁻¹⁰ m, nucleus about 10⁻¹⁴ m: 10⁻¹⁰ ÷ 10⁻¹⁴ = 10⁴ = 10 000. Like a pea in the middle of a football stadium.' }
        },
        {
          q: { de: 'Was haben zwei Isotope desselben Elements gemeinsam?', zh: '同一种元素的两种同位素有什么相同之处？', en: 'What do two isotopes of the same element have in common?' },
          options: [{ de: 'die Zahl der Protonen im Kern', zh: '原子核中的质子数', en: 'the number of protons in the nucleus' }, { de: 'die Zahl der Neutronen im Kern', zh: '原子核中的中子数', en: 'the number of neutrons in the nucleus' }, { de: 'die Masse des Kerns', zh: '原子核的质量', en: 'the mass of the nucleus' }],
          answer: 0,
          explain: { de: 'Die Zahl der Protonen legt das Element fest. Isotope desselben Elements unterscheiden sich in der Zahl der Neutronen – und deshalb auch in der Masse des Kerns.', zh: '质子数决定是哪种元素。同一元素的同位素中子数不同——因此原子核的质量也不同。', en: 'The number of protons decides the element. Isotopes of the same element differ in the number of neutrons – and therefore also in the mass of the nucleus.' }
        }
      ]
    }
  ]
});
