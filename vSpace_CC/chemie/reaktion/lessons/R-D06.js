/* R-D06 · Reaktionsenthalpie aus Bindungsenthalpien / 由键焓计算反应焓 / Enthalpy of reaction from bond enthalpies */
Lab.lesson({
  id: 'R-D06',
  requires: [{ src: 'sims/bond3d.js', module: true }],
  sim: () => Sims.bond3d({ ex: 'hcl' }),
  steps: [
    {
      type: 'explain',
      sim: { ex: 'hcl', k: 0, reset: true, locked: ['ex', 'step'] },
      text: {
        de: 'Woher kommt die Energie, die bei einer Reaktion frei wird? Bei einer Reaktion werden Bindungen gespalten und neue geknüpft.\n\n• Eine Bindung zu **spalten**, kostet Energie.\n• Beim **Knüpfen** einer Bindung wird genau so viel Energie frei.\n\nDie Energie für 1 mol einer Bindungsart heißt **mittlere [[bindungsenergie_chem]]** (Bindungsenthalpie), z. B. H–H: 436 kJ/mol, Cl–Cl: 242 kJ/mol, H–Cl: 431 kJ/mol.',
        zh: '反应中放出的能量从哪里来？反应时旧键断开，新键形成。\n\n• **断开**一个键需要能量。\n• **形成**一个键时放出同样多的能量。\n\n1 mol 某种键所对应的能量叫做**平均[[bindungsenergie_chem]]**（键焓），例如 H–H：436 kJ/mol，Cl–Cl：242 kJ/mol，H–Cl：431 kJ/mol。',
        en: 'Where does the energy given off in a reaction come from? In a reaction bonds are broken and new ones are formed.\n\n• **Breaking** a bond costs energy.\n• **Forming** a bond gives off exactly as much energy.\n\nThe energy for 1 mol of one kind of bond is the **mean [[bindungsenergie_chem]]** (bond enthalpy), e.g. H–H: 436 kJ/mol, Cl–Cl: 242 kJ/mol, H–Cl: 431 kJ/mol.'
      }
    },
    {
      type: 'task',
      sim: { ex: 'hcl', k: 0, locked: ['ex'] },
      text: {
        de: 'H₂ + Cl₂ → 2 HCl: Spalte zuerst beide Bindungen der Ausgangsstoffe.',
        zh: 'H₂ + Cl₂ → 2 HCl：先断开反应物中的两个键。',
        en: 'H₂ + Cl₂ → 2 HCl: first break both bonds of the reactants.'
      },
      goal: s => s.seen.includes('hcl:top'),
      done: {
        de: 'Jetzt liegen nur noch einzelne Atome vor. Dafür musste man 436 + 242 = 678 kJ/mol hineinstecken – im Diagramm geht es steil nach oben.',
        zh: '现在只剩下单个原子了。为此必须投入 436 + 242 = 678 kJ/mol——图中曲线陡然上升。',
        en: 'Now there are only single atoms. For this 436 + 242 = 678 kJ/mol had to be put in – in the diagram the line goes steeply up.'
      }
    },
    {
      type: 'predict',
      sim: { ex: 'hcl', k: 2, locked: ['ex', 'step'] },
      text: {
        de: 'Jetzt entstehen zwei H–Cl-Bindungen zu je 431 kJ/mol. Wie groß ist die Reaktionsenthalpie für H₂ + Cl₂ → 2 HCl?',
        zh: '现在形成两个 H–Cl 键，每个 431 kJ/mol。H₂ + Cl₂ → 2 HCl 的反应焓是多少？',
        en: 'Now two H–Cl bonds of 431 kJ/mol each form. What is the enthalpy of reaction for H₂ + Cl₂ → 2 HCl?'
      },
      options: [
        { de: 'ΔH = −184 kJ/mol', zh: 'ΔH = −184 kJ/mol', en: 'ΔH = −184 kJ/mol' },
        { de: 'ΔH = +247 kJ/mol', zh: 'ΔH = +247 kJ/mol', en: 'ΔH = +247 kJ/mol' },
        { de: 'ΔH = −1540 kJ/mol', zh: 'ΔH = −1540 kJ/mol', en: 'ΔH = −1540 kJ/mol' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { ex: 'hcl', k: 2, locked: ['ex'] },
      text: {
        de: 'Knüpfe die beiden H–Cl-Bindungen.',
        zh: '形成两个 H–Cl 键。',
        en: 'Form the two H–Cl bonds.'
      },
      goal: s => s.seen.includes('hcl:end'),
      done: {
        de: '<span class="formula">ΔH = Σ(gespaltene Bindungen) − Σ(geknüpfte Bindungen) = 678 − 862 = −184 kJ/mol</span>\n\nDie neuen Bindungen sind zusammen stärker als die alten – darum ist die Reaktion exotherm. Gemessen werden −185 kJ/mol: Die Rechnung mit Bindungsenthalpien liefert eine gute Abschätzung.',
        zh: '<span class="formula">ΔH = Σ（断开的键）− Σ（形成的键）= 678 − 862 = −184 kJ/mol</span>\n\n新键合起来比旧键更牢固——所以反应放热。实测值为 −185 kJ/mol：用键焓计算能得到很好的估计。',
        en: '<span class="formula">ΔH = Σ(bonds broken) − Σ(bonds formed) = 678 − 862 = −184 kJ/mol</span>\n\nTogether the new bonds are stronger than the old ones – so the reaction is exothermic. The measured value is −185 kJ/mol: the calculation with bond enthalpies gives a good estimate.'
      }
    },
    {
      type: 'task',
      sim: { ex: 'ch4', k: 0, locked: [] },
      text: {
        de: 'Verbrennung von Methan: CH₄ + 2 O₂ → CO₂ + 2 H₂O. Gehe alle Schritte durch (oder nimm „Alle Schritte“).',
        zh: '甲烷燃烧：CH₄ + 2 O₂ → CO₂ + 2 H₂O。走完所有步骤（或点“全部步骤”）。',
        en: 'Combustion of methane: CH₄ + 2 O₂ → CO₂ + 2 H₂O. Go through all the steps (or use “All steps”).'
      },
      goal: s => s.seen.includes('ch4:end'),
      done: {
        de: 'Gespalten: 4 × C–H (413) + 2 × O=O (498) = 2648 kJ/mol. Geknüpft: 2 × C=O (799) + 4 × O–H (463) = 3450 kJ/mol.\n\n<span class="formula">ΔH = 2648 − 3450 = −802 kJ/mol</span>\n\nDas passt sehr gut zum Messwert für die Verbrennung zu Wasserdampf (−802 kJ/mol). Bei anderen Reaktionen weicht die Rechnung oft um einige Prozent ab: Die Tabellenwerte sind **Mittelwerte** über viele Moleküle, und sie gelten für Gase.',
        zh: '断开：4 × C–H（413）+ 2 × O=O（498）= 2648 kJ/mol。形成：2 × C=O（799）+ 4 × O–H（463）= 3450 kJ/mol。\n\n<span class="formula">ΔH = 2648 − 3450 = −802 kJ/mol</span>\n\n这与燃烧生成水蒸气的实测值（−802 kJ/mol）非常吻合。对其他反应，计算结果常常偏差几个百分点：表中的数值是许多分子的**平均值**，而且只适用于气体。',
        en: 'Broken: 4 × C–H (413) + 2 × O=O (498) = 2648 kJ/mol. Formed: 2 × C=O (799) + 4 × O–H (463) = 3450 kJ/mol.\n\n<span class="formula">ΔH = 2648 − 3450 = −802 kJ/mol</span>\n\nThis matches the measured value for combustion to steam (−802 kJ/mol) very well. For other reactions the calculation is often off by a few per cent: the table values are **averages** over many molecules, and they apply to gases.'
      }
    },
    {
      type: 'task',
      sim: { ex: 'nh3', k: 0, locked: [] },
      text: {
        de: 'Und die Ammoniaksynthese N₂ + 3 H₂ → 2 NH₃? Gehe alle Schritte durch.',
        zh: '那么合成氨 N₂ + 3 H₂ → 2 NH₃ 呢？走完所有步骤。',
        en: 'And ammonia synthesis N₂ + 3 H₂ → 2 NH₃? Go through all the steps.'
      },
      goal: s => s.seen.includes('nh3:end'),
      done: {
        de: 'Die Dreifachbindung N≡N ist mit 945 kJ/mol sehr stark – sie zu spalten, kostet viel. Insgesamt: 945 + 3 · 436 − 6 · 391 = −93 kJ/mol (gemessen: −92 kJ/mol). Die Reaktion ist nur schwach exotherm. Die starke N≡N-Bindung ist auch der Grund für die hohe Aktivierungsenergie – darum braucht das Haber-Bosch-Verfahren einen Katalysator.',
        zh: 'N≡N 三键高达 945 kJ/mol，非常牢固——断开它需要很多能量。合计：945 + 3 · 436 − 6 · 391 = −93 kJ/mol（实测：−92 kJ/mol）。反应只是微弱放热。牢固的 N≡N 键也是活化能很高的原因——所以哈伯-博施法需要催化剂。',
        en: 'At 945 kJ/mol the triple bond N≡N is very strong – breaking it costs a lot. Overall: 945 + 3 · 436 − 6 · 391 = −93 kJ/mol (measured: −92 kJ/mol). The reaction is only weakly exothermic. The strong N≡N bond is also the reason for the high activation energy – which is why the Haber–Bosch process needs a catalyst.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was gilt für das Spalten einer Bindung?', zh: '断开一个键时情况如何？', en: 'What is true of breaking a bond?' },
          options: [{ de: 'Es kostet immer Energie.', zh: '总是需要能量。', en: 'It always costs energy.' }, { de: 'Es setzt immer Energie frei.', zh: '总是放出能量。', en: 'It always gives off energy.' }, { de: 'Das hängt von der Reaktion ab.', zh: '取决于具体反应。', en: 'It depends on the reaction.' }],
          answer: 0,
          explain: { de: 'Atome in einer Bindung sind energieärmer als getrennte Atome. Um sie zu trennen, muss man immer Energie zuführen; beim Knüpfen wird sie wieder frei.', zh: '成键原子的能量比分开的原子低。要把它们分开总得提供能量；成键时又会放出能量。', en: 'Bonded atoms are lower in energy than separate atoms. Separating them always needs energy; forming the bond gives it back.' }
        },
        {
          q: { de: 'H₂ + F₂ → 2 HF mit H–H 436, F–F 158, H–F 568 kJ/mol. Wie groß ist ΔH etwa?', zh: 'H₂ + F₂ → 2 HF，H–H 436，F–F 158，H–F 568 kJ/mol。ΔH 大约是多少？', en: 'H₂ + F₂ → 2 HF with H–H 436, F–F 158, H–F 568 kJ/mol. About how large is ΔH?' },
          options: [{ de: '−542 kJ/mol', zh: '−542 kJ/mol', en: '−542 kJ/mol' }, { de: '+26 kJ/mol', zh: '+26 kJ/mol', en: '+26 kJ/mol' }, { de: '−1730 kJ/mol', zh: '−1730 kJ/mol', en: '−1730 kJ/mol' }],
          answer: 0,
          explain: { de: 'Gespalten: 436 + 158 = 594 kJ/mol. Geknüpft: 2 · 568 = 1136 kJ/mol. ΔH = 594 − 1136 = −542 kJ/mol.', zh: '断开：436 + 158 = 594 kJ/mol。形成：2 · 568 = 1136 kJ/mol。ΔH = 594 − 1136 = −542 kJ/mol。', en: 'Broken: 436 + 158 = 594 kJ/mol. Formed: 2 · 568 = 1136 kJ/mol. ΔH = 594 − 1136 = −542 kJ/mol.' }
        },
        {
          q: { de: 'Wann ist eine Reaktion exotherm?', zh: '什么情况下反应是放热的？', en: 'When is a reaction exothermic?' },
          options: [{ de: 'wenn die neu geknüpften Bindungen zusammen stärker sind als die gespaltenen', zh: '新形成的键合起来比断开的键更牢固时', en: 'when the bonds formed are stronger in total than the bonds broken' }, { de: 'wenn mehr Bindungen gespalten als geknüpft werden', zh: '断开的键比形成的键多时', en: 'when more bonds are broken than formed' }, { de: 'wenn die Ausgangsstoffe gasförmig sind', zh: '反应物是气体时', en: 'when the reactants are gases' }],
          answer: 0,
          explain: { de: 'Entscheidend ist die Energiebilanz, nicht die Zahl der Bindungen: Wird beim Knüpfen mehr frei, als das Spalten gekostet hat, ist ΔH negativ.', zh: '关键是能量收支，而不是键的数目：如果成键放出的能量多于断键所需的能量，ΔH 就为负。', en: 'What counts is the energy balance, not the number of bonds: if forming gives off more than breaking cost, ΔH is negative.' }
        }
      ]
    }
  ]
});
