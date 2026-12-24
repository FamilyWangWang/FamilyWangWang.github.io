/* C-D22 · IR-Spektroskopie / 红外光谱 / IR spectroscopy */
Lab.lesson({
  id: 'C-D22',
  requires: [{ src: 'sims/ir3d.js', module: true }],
  sim: () => Sims.ir3d({ mode: 'vib', bond: 'CH' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'vib', bond: 'CH', locked: ['bond'] },
      text: {
        de: 'Bindungen in Molekülen schwingen wie zwei Kugeln an einer Feder. Infrarotlicht kann eine solche Schwingung anregen, aber nur bei der passenden Frequenz: Genau diese Strahlung wird absorbiert. Das ist die Grundlage der [[ir_spektroskopie]].\n\nStatt der Frequenz gibt man meist die [[wellenzahl]] ν̃ = 1/λ in cm⁻¹ an. Für eine Feder mit Federkonstante k (Bindungsstärke) und reduzierter Masse μ = m₁m₂/(m₁ + m₂) gilt:\n\n<span class="formula">ν̃ = 1/(2πc) · √(k/μ)   ⇒   ν̃ ≈ 1302 · √(k/μ) cm⁻¹</span>\n\n(k in N/cm, μ in u). Für C–H: k = 5,0 N/cm, μ = 12 · 1/13 = 0,92 u, ν̃ ≈ 3030 cm⁻¹.',
        zh: '分子中的化学键像连在弹簧上的两个球一样振动。红外光可以激发这种振动，但只有频率合适才行：恰好这种辐射被吸收。这就是[[ir_spektroskopie]]的基础。\n\n通常不用频率，而用[[wellenzahl]] ν̃ = 1/λ，单位 cm⁻¹。对于劲度系数为 k（键的强度）、约化质量为 μ = m₁m₂/(m₁ + m₂) 的弹簧：\n\n<span class="formula">ν̃ = 1/(2πc) · √(k/μ)   ⇒   ν̃ ≈ 1302 · √(k/μ) cm⁻¹</span>\n\n（k 以 N/cm 为单位，μ 以 u 为单位）。对于 C–H：k = 5.0 N/cm，μ = 12 × 1/13 = 0.92 u，ν̃ ≈ 3030 cm⁻¹。',
        en: 'Bonds in molecules vibrate like two balls on a spring. Infrared light can excite such a vibration, but only at the matching frequency: exactly this radiation is absorbed. That is the basis of [[ir_spektroskopie]].\n\nInstead of the frequency one usually gives the [[wellenzahl]] ν̃ = 1/λ in cm⁻¹. For a spring with spring constant k (bond strength) and reduced mass μ = m₁m₂/(m₁ + m₂):\n\n<span class="formula">ν̃ = 1/(2πc) · √(k/μ)   ⇒   ν̃ ≈ 1302 · √(k/μ) cm⁻¹</span>\n\n(k in N/cm, μ in u). For C–H: k = 5.0 N/cm, μ = 12 · 1/13 = 0.92 u, ν̃ ≈ 3030 cm⁻¹.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'vib', bond: 'CH', hide: true, locked: ['bond'] },
      text: {
        de: 'Ersetzt man H durch Deuterium D (doppelt so schwer, gleiche Bindungsstärke k = 5,0 N/cm), wie ändert sich die Wellenzahl der Schwingung?',
        zh: '如果把 H 换成氘 D（质量是 H 的两倍，键强度相同，k = 5.0 N/cm），振动的波数会怎样变化？',
        en: 'If H is replaced by deuterium D (twice as heavy, same bond strength k = 5.0 N/cm), how does the wavenumber of the vibration change?'
      },
      options: [
        { de: 'Sie wird kleiner.', zh: '变小。', en: 'It gets smaller.' },
        { de: 'Sie wird größer.', zh: '变大。', en: 'It gets larger.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'vib', bond: 'CH', reset: true },
      text: {
        de: 'Überprüfe: Wähle die Bindung C–D.',
        zh: '检验一下：选择 C–D 键。',
        en: 'Check: choose the C–D bond.'
      },
      goal: s => s.seen.includes('b:CD'),
      done: {
        de: 'μ steigt von 0,92 auf 1,71 u, ν̃ sinkt von 3030 auf 2220 cm⁻¹. Schwerere Atome schwingen langsamer. Darum liegen alle Streckschwingungen mit dem leichten H-Atom (C–H, O–H, N–H) ganz links im Spektrum, oberhalb von 2500 cm⁻¹.',
        zh: 'μ 从 0.92 u 增至 1.71 u，ν̃ 从 3030 降至 2220 cm⁻¹。原子越重，振动越慢。所以所有含轻原子 H 的伸缩振动（C–H、O–H、N–H）都位于光谱最左边，在 2500 cm⁻¹ 以上。',
        en: 'μ rises from 0.92 to 1.71 u, ν̃ falls from 3030 to 2220 cm⁻¹. Heavier atoms vibrate more slowly. That is why all stretching vibrations involving the light H atom (C–H, O–H, N–H) lie at the far left of the spectrum, above 2500 cm⁻¹.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'vib', bond: 'CO', hide: true, locked: ['bond'] },
      text: {
        de: 'C–O und C=O verbinden dieselben Atome, also ist μ gleich. Die Doppelbindung ist aber viel stärker: k = 12,0 statt 5,0 N/cm. Wo liegt die C=O-Schwingung im Vergleich zur C–O-Schwingung (1110 cm⁻¹)?',
        zh: 'C–O 和 C=O 连接的是相同的原子，所以 μ 相同。但双键强得多：k = 12.0 而不是 5.0 N/cm。与 C–O 振动（1110 cm⁻¹）相比，C=O 振动在哪里？',
        en: 'C–O and C=O join the same atoms, so μ is the same. But the double bond is much stronger: k = 12.0 instead of 5.0 N/cm. Where is the C=O vibration compared with the C–O vibration (1110 cm⁻¹)?'
      },
      options: [
        { de: 'Bei höherer Wellenzahl, etwa 1720 cm⁻¹', zh: '在更高的波数处，约 1720 cm⁻¹', en: 'At a higher wavenumber, about 1720 cm⁻¹' },
        { de: 'Bei niedrigerer Wellenzahl, etwa 720 cm⁻¹', zh: '在更低的波数处，约 720 cm⁻¹', en: 'At a lower wavenumber, about 720 cm⁻¹' },
        { de: 'Bei derselben Wellenzahl', zh: '在相同的波数处', en: 'At the same wavenumber' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'vib', bond: 'CO', reset: true },
      text: {
        de: 'Überprüfe: Wähle C=O. Vergleiche danach auch C–C und C≡C.',
        zh: '检验一下：选择 C=O。然后再比较一下 C–C 和 C≡C。',
        en: 'Check: choose C=O. Then also compare C–C and C≡C.'
      },
      goal: s => s.seen.includes('b:C2O'),
      done: {
        de: '√(12/5) ≈ 1,55: ν̃(C=O) ≈ 1720 cm⁻¹. Ebenso C–C 1130, C≡C 2100 cm⁻¹. Je stärker die Bindung, desto höher die Wellenzahl. Die C=O-Bande bei etwa 1700 cm⁻¹ ist meist die stärkste im Spektrum und verrät Carbonylverbindungen sofort.',
        zh: '√(12/5) ≈ 1.55：ν̃(C=O) ≈ 1720 cm⁻¹。同样，C–C 为 1130，C≡C 为 2100 cm⁻¹。键越强，波数越高。约 1700 cm⁻¹ 处的 C=O 吸收带通常是光谱中最强的，一眼就能认出羰基化合物。',
        en: '√(12/5) ≈ 1.55: ν̃(C=O) ≈ 1720 cm⁻¹. Likewise C–C 1130, C≡C 2100 cm⁻¹. The stronger the bond, the higher the wavenumber. The C=O band at about 1700 cm⁻¹ is usually the strongest in the spectrum and gives away carbonyl compounds at once.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'spec', mol: 'hexane', locked: ['mol'] },
      text: {
        de: 'Ein IR-Spektrum zeigt die Transmission (durchgelassenes Licht) über der Wellenzahl, traditionell von 4000 cm⁻¹ links nach 500 cm⁻¹ rechts. Jede Absorption ist eine Bande nach unten.\n\nDie Skizze zeigt die Bereiche: X–H-Schwingungen (über 2500), Dreifachbindungen (um 2100), Doppelbindungen (1600–1850) und unterhalb von 1500 den **Fingerabdruckbereich** mit vielen, für jedes Molekül typischen Banden.\n\nHexan hat nur C–H- und C–C-Bindungen: starke C–H-Bande knapp unter 3000 cm⁻¹, sonst nur schwächere Banden unterhalb von 1500.',
        zh: '红外光谱显示透过率（透过的光）随波数的变化，习惯上从左边的 4000 cm⁻¹ 到右边的 500 cm⁻¹。每一处吸收都是一个向下的吸收带。\n\n示意图标出了各区域：X–H 振动（2500 以上）、三键（2100 左右）、双键（1600–1850），以及 1500 以下的**指纹区**，那里有许多每种分子特有的吸收带。\n\n己烷只有 C–H 键和 C–C 键：在略低于 3000 cm⁻¹ 处有很强的 C–H 吸收带，此外只有 1500 以下较弱的吸收带。',
        en: 'An IR spectrum shows the transmission (light let through) against the wavenumber, traditionally from 4000 cm⁻¹ on the left to 500 cm⁻¹ on the right. Every absorption is a band pointing down.\n\nThe sketch shows the regions: X–H vibrations (above 2500), triple bonds (around 2100), double bonds (1600–1850) and below 1500 the **fingerprint region** with many bands typical of each molecule.\n\nHexane has only C–H and C–C bonds: a strong C–H band just below 3000 cm⁻¹, otherwise only weaker bands below 1500.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'spec', mol: 'hexane', reset: true },
      text: {
        de: 'Betrachte das Spektrum von Ethanol (CH₃–CH₂–OH). Welche Banden kommen gegenüber Hexan hinzu?',
        zh: '观察乙醇（CH₃–CH₂–OH）的光谱。与己烷相比多了哪些吸收带？',
        en: 'Look at the spectrum of ethanol (CH₃–CH₂–OH). Which bands are added compared with hexane?'
      },
      goal: s => s.seen.includes('m:ethanol'),
      done: {
        de: 'Eine breite O–H-Bande um 3350 cm⁻¹ und eine starke C–O-Bande bei 1050 cm⁻¹. Die O–H-Bande ist breit, weil die Moleküle über Wasserstoffbrücken verbunden sind: Sie schwächen jede O–H-Bindung verschieden stark, die Wellenzahlen streuen.',
        zh: '约 3350 cm⁻¹ 处有一个宽的 O–H 吸收带，1050 cm⁻¹ 处有一个强的 C–O 吸收带。O–H 带很宽，是因为分子之间通过氢键相连：氢键使各个 O–H 键减弱的程度不同，所以波数分散。',
        en: 'A broad O–H band around 3350 cm⁻¹ and a strong C–O band at 1050 cm⁻¹. The O–H band is broad because the molecules are linked by hydrogen bonds: they weaken each O–H bond to a different degree, so the wavenumbers spread.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'spec', mol: 'ethanol', hide: true, locked: ['mol'] },
      text: {
        de: 'Ein Spektrum zeigt eine sehr starke Bande bei 1715 cm⁻¹ und keine Bande oberhalb von 3100 cm⁻¹. Welcher der drei Stoffe ist es?',
        zh: '某光谱在 1715 cm⁻¹ 处有一个很强的吸收带，在 3100 cm⁻¹ 以上没有吸收带。是下面三种物质中的哪一种？',
        en: 'A spectrum shows a very strong band at 1715 cm⁻¹ and no band above 3100 cm⁻¹. Which of the three substances is it?'
      },
      options: [
        { de: 'Propanon (CH₃–CO–CH₃)', zh: '丙酮（CH₃–CO–CH₃）', en: 'Propanone (CH₃–CO–CH₃)' },
        { de: 'Ethanol (CH₃–CH₂–OH)', zh: '乙醇（CH₃–CH₂–OH）', en: 'Ethanol (CH₃–CH₂–OH)' },
        { de: 'Ethansäure (CH₃–COOH)', zh: '乙酸（CH₃–COOH）', en: 'Ethanoic acid (CH₃–COOH)' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'spec', mol: 'ethanol', reset: true },
      text: {
        de: 'Überprüfe: Vergleiche die Spektren von Propanon und Ethansäure.',
        zh: '检验一下：比较丙酮和乙酸的光谱。',
        en: 'Check: compare the spectra of propanone and ethanoic acid.'
      },
      goal: s => s.seen.includes('m:propanone') && s.seen.includes('m:acid'),
      done: {
        de: 'Beide haben die starke C=O-Bande um 1710 cm⁻¹. Nur Ethansäure hat zusätzlich die sehr breite O–H-Bande der Carboxygruppe (2500–3300 cm⁻¹), Ethanol hat keine C=O-Bande. So erkennt man funktionelle Gruppen am Spektrum: zuerst um 1700 nach C=O suchen, dann über 3000 nach O–H.',
        zh: '两者都在约 1710 cm⁻¹ 处有强的 C=O 吸收带。只有乙酸还有羧基的很宽的 O–H 吸收带（2500–3300 cm⁻¹），而乙醇没有 C=O 吸收带。这就是从光谱识别官能团的方法：先在 1700 附近找 C=O，再在 3000 以上找 O–H。',
        en: 'Both have the strong C=O band around 1710 cm⁻¹. Only ethanoic acid also has the very broad O–H band of the carboxyl group (2500–3300 cm⁻¹); ethanol has no C=O band. This is how functional groups are recognised in a spectrum: first look for C=O around 1700, then for O–H above 3000.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Bindung schwingt bei der höchsten Wellenzahl?', zh: '哪种键的振动波数最高？', en: 'Which bond vibrates at the highest wavenumber?' },
          options: [{ de: 'O–H', zh: 'O–H', en: 'O–H' }, { de: 'C=O', zh: 'C=O', en: 'C=O' }, { de: 'C–O', zh: 'C–O', en: 'C–O' }],
          answer: 0,
          explain: { de: 'Das leichte H-Atom macht μ klein (0,94 u): ν̃ ≈ 3550 cm⁻¹ im Modell.', zh: '轻的 H 原子使 μ 很小（0.94 u）：模型中 ν̃ ≈ 3550 cm⁻¹。', en: 'The light H atom makes μ small (0.94 u): ν̃ ≈ 3550 cm⁻¹ in the model.' }
        },
        {
          q: { de: 'Wodurch steigt die Wellenzahl einer Streckschwingung?', zh: '什么会使伸缩振动的波数升高？', en: 'What raises the wavenumber of a stretching vibration?' },
          options: [{ de: 'Stärkere Bindung und leichtere Atome', zh: '更强的键和更轻的原子', en: 'A stronger bond and lighter atoms' }, { de: 'Schwächere Bindung und schwerere Atome', zh: '更弱的键和更重的原子', en: 'A weaker bond and heavier atoms' }, { de: 'Nur eine höhere Temperatur', zh: '只有更高的温度', en: 'Only a higher temperature' }],
          answer: 0,
          explain: { de: 'ν̃ ∝ √(k/μ): k groß, μ klein.', zh: 'ν̃ ∝ √(k/μ)：k 大，μ 小。', en: 'ν̃ ∝ √(k/μ): k large, μ small.' }
        },
        {
          q: { de: 'Ein Spektrum zeigt eine breite Bande bei 3350 cm⁻¹ und keine Bande bei 1700 cm⁻¹. Was liegt am ehesten vor?', zh: '某光谱在 3350 cm⁻¹ 处有一个宽吸收带，在 1700 cm⁻¹ 处没有吸收带。最可能是什么物质？', en: 'A spectrum shows a broad band at 3350 cm⁻¹ and no band at 1700 cm⁻¹. What is it most likely?' },
          options: [{ de: 'Ein Alkohol', zh: '醇', en: 'An alcohol' }, { de: 'Ein Keton', zh: '酮', en: 'A ketone' }, { de: 'Ein Alkan', zh: '烷烃', en: 'An alkane' }],
          answer: 0,
          explain: { de: 'Breite O–H-Bande ohne C=O: Hydroxygruppe, keine Carbonyl- oder Carboxygruppe.', zh: '有宽的 O–H 带而没有 C=O：含羟基，不含羰基或羧基。', en: 'Broad O–H band without C=O: hydroxy group, no carbonyl or carboxyl group.' }
        },
        {
          q: { de: 'Warum ist die O–H-Bande von Alkoholen breit?', zh: '为什么醇的 O–H 吸收带很宽？', en: 'Why is the O–H band of alcohols broad?' },
          options: [{ de: 'Wegen der Wasserstoffbrücken zwischen den Molekülen', zh: '因为分子之间有氢键', en: 'Because of hydrogen bonds between the molecules' }, { de: 'Weil O schwerer ist als C', zh: '因为 O 比 C 重', en: 'Because O is heavier than C' }, { de: 'Weil Alkohole farbig sind', zh: '因为醇是有颜色的', en: 'Because alcohols are coloured' }],
          answer: 0,
          explain: { de: 'Unterschiedlich starke H-Brücken verschieben die O–H-Wellenzahl verschieden weit.', zh: '强弱不同的氢键使 O–H 的波数移动的程度各不相同。', en: 'H bonds of different strength shift the O–H wavenumber by different amounts.' }
        }
      ]
    }
  ]
});
