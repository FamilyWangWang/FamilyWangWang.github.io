/* K-D04 · Isobare und β-Zerfall / 同量异位素与 β 衰变 / Isobars and beta decay */
Lab.lesson({
  id: 'K-D04',
  requires: [{ src: 'sims/nuclide3d.js', module: true }],
  sim: () => Sims.nuclide3d({ mode: 'valley', A: 27, Z: 13 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'valley', A: 27, Z: 13, locked: ['A', 'Z'] },
      text: {
        de: 'Hell hervorgehoben ist eine Reihe von **Isobaren**: alle Kerne mit A = 27. Das Diagramm zeigt ihre Energie über dem tiefsten Isobar: Die Punkte liegen auf einer Parabel.\n\nEin β-Zerfall ändert A nicht. Er führt also immer zum Nachbarn in derselben Reihe – aber nur, wenn dieser tiefer liegt. Die frei werdende Energie heißt Q-Wert; beim β⁻-Zerfall steckt sie in der Bewegung von Elektron und Antineutrino. (Beim β⁺-Zerfall gehen davon 1,02 MeV ab, weil auch ein Positron entsteht und ein Hüllenelektron übrig bleibt.)',
        zh: '高亮显示的是一行**同量异位素**：所有 A = 27 的核。图表示它们比最低的同量异位素高出的能量：这些点落在一条抛物线上。\n\nβ 衰变不改变 A。因此它总是通向同一行中的相邻核——但前提是相邻核的能量更低。释放的能量叫 Q 值；在 β⁻ 衰变中，它变成电子和反中微子的动能。（在 β⁺ 衰变中要从中扣除 1.02 MeV，因为还要产生一个正电子，并且多出一个核外电子。）',
        en: 'A row of **isobars** is highlighted: all nuclei with A = 27. The diagram shows their energy above the lowest isobar: the points lie on a parabola.\n\nA β decay does not change A. So it always leads to the neighbour in the same row – but only if that neighbour lies lower. The energy released is called the Q value; in β⁻ decay it goes into the motion of the electron and the antineutrino. (In β⁺ decay 1.02 MeV of it is used up, because a positron is created and one shell electron is left over.)'
      }
    },
    {
      type: 'task',
      sim: { mode: 'valley', A: 27, Z: 13, reset: true, locked: ['A'] },
      text: {
        de: 'Gehe die Reihe A = 27 ab: Sieh dir Z = 11 (Na), Z = 12 (Mg) und Z = 14 (Si) an.',
        zh: '沿 A = 27 这一行看一遍：依次查看 Z = 11（Na）、Z = 12（Mg）和 Z = 14（Si）。',
        en: 'Walk along the row A = 27: look at Z = 11 (Na), Z = 12 (Mg) and Z = 14 (Si).'
      },
      goal: s => ['v:27:11', 'v:27:12', 'v:27:14'].every(k => s.seen.includes(k)),
      done: {
        de: '²⁷Na zerfällt β⁻ zu ²⁷Mg, dieses β⁻ zu ²⁷Al. Von der anderen Seite zerfällt ²⁷Si durch β⁺ zu ²⁷Al. Alle Wege enden im Tiefpunkt der Parabel: ²⁷Al ist das einzige stabile Isobar mit A = 27.',
        zh: '²⁷Na 经 β⁻ 衰变为 ²⁷Mg，后者再经 β⁻ 衰变为 ²⁷Al。从另一侧，²⁷Si 经 β⁺ 衰变为 ²⁷Al。所有路径都终止于抛物线的最低点：²⁷Al 是 A = 27 唯一稳定的同量异位素。',
        en: '²⁷Na decays β⁻ to ²⁷Mg, which decays β⁻ to ²⁷Al. From the other side ²⁷Si decays by β⁺ to ²⁷Al. All paths end at the bottom of the parabola: ²⁷Al is the only stable isobar with A = 27.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'valley', A: 64, Z: 29, hide: true, locked: ['A', 'Z'] },
      text: {
        de: 'Bei gerader Massenzahl kommt der Paarungseffekt dazu: Kerne mit gerader Protonen- und gerader Neutronenzahl sind etwas stärker gebunden, Kerne mit ungeraden Zahlen etwas schwächer. Was erwartest du für die Reihe A = 64?',
        zh: '质量数为偶数时还要考虑对效应：质子数和中子数都为偶数的核结合得更紧一些，都为奇数的核则松一些。你预计 A = 64 这一行会怎样？',
        en: 'For an even mass number the pairing effect comes in: nuclei with an even number of protons and an even number of neutrons are bound a little more strongly, those with odd numbers a little less. What do you expect for the row A = 64?'
      },
      options: [
        { de: 'Die Punkte liegen abwechselnd auf zwei Parabeln; es kann mehr als ein stabiles Isobar geben.', zh: '点交替落在两条抛物线上；可能有不止一个稳定的同量异位素。', en: 'The points alternate between two parabolas; there can be more than one stable isobar.' },
        { de: 'Wie bei A = 27: eine Parabel, genau ein stabiles Isobar.', zh: '和 A = 27 一样：一条抛物线，恰好一个稳定的同量异位素。', en: 'As for A = 27: one parabola, exactly one stable isobar.' },
        { de: 'Bei geradem A ist kein Isobar stabil.', zh: 'A 为偶数时没有稳定的同量异位素。', en: 'For even A no isobar is stable.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'valley', A: 27, Z: 13, reset: true },
      text: {
        de: 'Prüfe es: Stelle A = 64 ein und sieh dir Z = 28 (Ni), Z = 29 (Cu) und Z = 30 (Zn) an.',
        zh: '验证：设定 A = 64，依次查看 Z = 28（Ni）、Z = 29（Cu）和 Z = 30（Zn）。',
        en: 'Check it: set A = 64 and look at Z = 28 (Ni), Z = 29 (Cu) and Z = 30 (Zn).'
      },
      goal: s => ['v:64:28', 'v:64:29', 'v:64:30'].every(k => s.seen.includes(k)),
      done: {
        de: 'Die gerade-geraden Kerne (blau) liegen auf der unteren Parabel, die ungerade-ungeraden (rot) auf der oberen. ⁶⁴Ni und ⁶⁴Zn sind beide stabil – ein β-Zerfall zwischen ihnen wäre nur über ⁶⁴Cu möglich, und das liegt höher. ⁶⁴Cu selbst liegt über beiden Nachbarn und kann in beide Richtungen zerfallen. Das stimmt mit der Messung überein: ⁶⁴Cu zerfällt zu etwa 39 % durch β⁻ und zu 61 % durch β⁺ oder Elektroneneinfang.',
        zh: '偶偶核（蓝色）在下面的抛物线上，奇奇核（红色）在上面的抛物线上。⁶⁴Ni 和 ⁶⁴Zn 都是稳定的——它们之间的 β 衰变只能经过 ⁶⁴Cu，而 ⁶⁴Cu 的能量更高。⁶⁴Cu 本身比两个相邻核都高，可以向两个方向衰变。这与测量相符：⁶⁴Cu 约 39 % 发生 β⁻ 衰变，61 % 发生 β⁺ 衰变或电子俘获。',
        en: 'The even-even nuclei (blue) lie on the lower parabola, the odd-odd ones (red) on the upper. ⁶⁴Ni and ⁶⁴Zn are both stable – a β decay between them would have to pass through ⁶⁴Cu, which lies higher. ⁶⁴Cu itself lies above both neighbours and can decay either way. This agrees with measurement: ⁶⁴Cu decays about 39 % by β⁻ and 61 % by β⁺ or electron capture.'
      }
    },
    {
      type: 'quiz',
      sim: { mode: 'valley', A: 64, Z: 29, locked: ['A', 'Z'] },
      questions: [
        {
          q: { de: 'Wovon hängt ab, ob ein β⁻-Zerfall von (Z, A) nach (Z + 1, A) möglich ist?', zh: '从 (Z, A) 到 (Z + 1, A) 的 β⁻ 衰变是否可能，取决于什么？', en: 'What decides whether a β⁻ decay from (Z, A) to (Z + 1, A) is possible?' },
          options: [{ de: 'Die Atommasse des Tochterkerns muss kleiner sein: Q = (M(Mutter) − M(Tochter))·c² muss positiv sein.', zh: '子核的原子质量必须更小：Q = (M母 − M子)·c² 必须为正。', en: 'The atomic mass of the daughter must be smaller: Q = (M(parent) − M(daughter))·c² must be positive.' }, { de: 'Der Tochterkern muss mehr Neutronen haben.', zh: '子核必须有更多中子。', en: 'The daughter must have more neutrons.' }, { de: 'A muss ungerade sein.', zh: 'A 必须为奇数。', en: 'A must be odd.' }],
          answer: 0,
          explain: { de: 'Nur wenn Energie frei wird, läuft der Zerfall von selbst ab. Diese Energie ist der Massenunterschied mal c².', zh: '只有释放能量时衰变才会自发进行。这份能量就是质量差乘以 c²。', en: 'The decay only happens by itself if energy is released. That energy is the mass difference times c².' }
        },
        {
          q: { de: 'Warum gibt es bei geradem A manchmal zwei stabile Isobare, bei ungeradem A aber nur eines?', zh: '为什么 A 为偶数时有时有两个稳定的同量异位素，而 A 为奇数时只有一个？', en: 'Why are there sometimes two stable isobars for even A but only one for odd A?' },
          options: [{ de: 'Wegen der Paarungsenergie: Bei geradem A liegen die Kerne auf zwei Parabeln, die Zwischenstufe ist energetisch höher.', zh: '因为对能：A 为偶数时核分布在两条抛物线上，中间的核能量更高。', en: 'Because of the pairing energy: for even A the nuclei lie on two parabolas and the step in between is higher in energy.' }, { de: 'Weil gerade Zahlen stabiler sind als ungerade.', zh: '因为偶数比奇数更稳定。', en: 'Because even numbers are more stable than odd ones.' }, { de: 'Weil bei geradem A kein β⁺-Zerfall möglich ist.', zh: '因为 A 为偶数时不可能发生 β⁺ 衰变。', en: 'Because β⁺ decay is impossible for even A.' }],
          answer: 0,
          explain: { de: 'Ein direkter Sprung um zwei Schritte (doppelter β-Zerfall) ist extrem selten – so selten, dass solche Kerne praktisch stabil sind.', zh: '一次跨两步（双 β 衰变）极为罕见——罕见到这类核实际上可以看作稳定。', en: 'A direct jump by two steps (double β decay) is extremely rare – so rare that such nuclei are practically stable.' }
        },
        {
          q: { de: 'Ein Kern zerfällt durch β⁺. Was entsteht außer dem Tochterkern?', zh: '一个核发生 β⁺ 衰变。除子核外还产生什么？', en: 'A nucleus decays by β⁺. What is produced besides the daughter nucleus?' },
          options: [{ de: 'ein Positron und ein Neutrino', zh: '一个正电子和一个中微子', en: 'a positron and a neutrino' }, { de: 'ein Elektron und ein Antineutrino', zh: '一个电子和一个反中微子', en: 'an electron and an antineutrino' }, { de: 'ein Heliumkern', zh: '一个氦核', en: 'a helium nucleus' }],
          answer: 0,
          explain: { de: 'Beim β⁺-Zerfall wird ein Proton zu einem Neutron; dabei werden ein Positron e⁺ und ein Neutrino ν frei.', zh: 'β⁺ 衰变中一个质子变成中子，同时放出一个正电子 e⁺ 和一个中微子 ν。', en: 'In β⁺ decay a proton becomes a neutron, releasing a positron e⁺ and a neutrino ν.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'valley', A: 120, Z: 50 },
      text: {
        de: '**Zusammenfassung**\n\n• Isobare (gleiches A) liegen auf einer Energieparabel; β-Zerfälle führen schrittweise zu ihrem Tiefpunkt.\n• Q-Wert = Massenunterschied · c²; nur bei Q > 0 ist der Zerfall möglich.\n• Ungerades A: eine Parabel, ein stabiles Isobar. Gerades A: zwei Parabeln (Paarung), oft zwei stabile Isobare – z. B. ¹²⁰Sn und ¹²⁰Te.',
        zh: '**小结**\n\n• 同量异位素（A 相同）落在一条能量抛物线上；β 衰变逐步通向其最低点。\n• Q 值 = 质量差 · c²；只有 Q > 0 时衰变才可能发生。\n• A 为奇数：一条抛物线，一个稳定的同量异位素。A 为偶数：两条抛物线（对效应），常有两个稳定的同量异位素——例如 ¹²⁰Sn 和 ¹²⁰Te。',
        en: '**Summary**\n\n• Isobars (same A) lie on an energy parabola; β decays lead step by step to its lowest point.\n• Q value = mass difference · c²; the decay is only possible if Q > 0.\n• Odd A: one parabola, one stable isobar. Even A: two parabolas (pairing), often two stable isobars – e.g. ¹²⁰Sn and ¹²⁰Te.'
      }
    }
  ]
});
