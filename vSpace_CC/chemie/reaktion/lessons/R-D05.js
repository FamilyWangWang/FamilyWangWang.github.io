/* R-D05 · Reaktionsenthalpie und der Satz von Hess / 反应焓与盖斯定律 / Enthalpy of reaction and Hess's law */
Lab.lesson({
  id: 'R-D05',
  requires: [{ src: 'sims/hess3d.js', module: true }],
  sim: () => Sims.hess3d({ ex: 'c' }),
  steps: [
    {
      type: 'explain',
      sim: { ex: 'c', ask: false, reset: true, locked: ['ex', 'A', 'B'] },
      text: {
        de: 'Verbrennt Kohlenstoff zu Kohlenstoffdioxid, wird Wärme frei. Bei konstantem Druck heißt diese Wärme **[[reaktionsenthalpie]] ΔH**. Für 1 mol Kohlenstoff misst man im Kalorimeter:\n\n<span class="formula">C(s) + O₂(g) → CO₂(g)   ΔH = −393,5 kJ/mol</span>\n\nDas Minuszeichen bedeutet: Die Produkte liegen energetisch tiefer, die Energie wurde an die Umgebung abgegeben – die Reaktion ist [[exotherm]]. Im Modell ist jede Ebene ein Zustand, ihre Höhe ist die Enthalpie.',
        zh: '碳燃烧生成二氧化碳时放出热量。在恒压下，这个热量叫做**[[reaktionsenthalpie]] ΔH**。用量热计测得 1 mol 碳：\n\n<span class="formula">C(s) + O₂(g) → CO₂(g)   ΔH = −393.5 kJ/mol</span>\n\n负号表示：生成物的能量更低，能量已释放到环境中——反应是[[exotherm]]的。模型中每个平台代表一个状态，平台的高度就是焓。',
        en: 'When carbon burns to carbon dioxide, heat is given off. At constant pressure this heat is called the **[[reaktionsenthalpie]] ΔH**. For 1 mol of carbon a calorimeter gives:\n\n<span class="formula">C(s) + O₂(g) → CO₂(g)   ΔH = −393.5 kJ/mol</span>\n\nThe minus sign means: the products lie lower in energy, the energy was given to the surroundings – the reaction is [[exotherm]]. In the model each level is a state, its height is the enthalpy.'
      }
    },
    {
      type: 'task',
      sim: { ex: 'c', ask: false, locked: ['ex', 'B'] },
      text: {
        de: 'Lass die Kugel den direkten Weg A von oben nach unten laufen.',
        zh: '让小球沿直接途径 A 从上往下走。',
        en: 'Let the ball run the direct route A from top to bottom.'
      },
      goal: s => s.seen.includes('c:A'),
      done: {
        de: 'Weg A ist die vollständige Verbrennung: 393,5 kJ werden pro Mol Kohlenstoff frei.',
        zh: '途径 A 是完全燃烧：每摩尔碳放出 393.5 kJ。',
        en: 'Route A is complete combustion: 393.5 kJ are given off per mole of carbon.'
      }
    },
    {
      type: 'predict',
      sim: { ex: 'c', ask: true, locked: ['ex', 'A', 'B'] },
      text: {
        de: 'Die Reaktion C + ½ O₂ → CO kann man nicht direkt messen: Beim Verbrennen entsteht immer auch etwas CO₂. Messen kann man aber die Verbrennung von CO: CO + ½ O₂ → CO₂, ΔH₂ = −283,0 kJ/mol. Wie groß ist ΔH₁ für die Bildung von CO?',
        zh: '反应 C + ½ O₂ → CO 无法直接测量：燃烧时总会同时生成一些 CO₂。但可以测量 CO 的燃烧：CO + ½ O₂ → CO₂，ΔH₂ = −283.0 kJ/mol。生成 CO 的 ΔH₁ 是多少？',
        en: 'The reaction C + ½ O₂ → CO cannot be measured directly: burning always gives some CO₂ as well. But the combustion of CO can be measured: CO + ½ O₂ → CO₂, ΔH₂ = −283.0 kJ/mol. How large is ΔH₁ for the formation of CO?'
      },
      options: [
        { de: 'ΔH₁ = −110,5 kJ/mol', zh: 'ΔH₁ = −110.5 kJ/mol', en: 'ΔH₁ = −110.5 kJ/mol' },
        { de: 'ΔH₁ = −676,5 kJ/mol', zh: 'ΔH₁ = −676.5 kJ/mol', en: 'ΔH₁ = −676.5 kJ/mol' },
        { de: 'ΔH₁ = +110,5 kJ/mol', zh: 'ΔH₁ = +110.5 kJ/mol', en: 'ΔH₁ = +110.5 kJ/mol' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { ex: 'c', ask: false, locked: ['ex'] },
      text: {
        de: 'Lass die Kugel jetzt Weg B über CO laufen.',
        zh: '现在让小球走经过 CO 的途径 B。',
        en: 'Now let the ball run route B via CO.'
      },
      goal: s => s.seen.includes('c:B'),
      done: {
        de: 'Beide Wege beginnen auf derselben Ebene und enden auf derselben Ebene – also ist der Höhenunterschied gleich:\n\n<span class="formula">ΔH = ΔH₁ + ΔH₂   →   −393,5 = ΔH₁ + (−283,0)   →   ΔH₁ = −110,5 kJ/mol</span>\n\nDas ist der **[[satz_von_hess]]**: Die Reaktionsenthalpie hängt nur vom Anfangs- und Endzustand ab, nicht vom Weg dazwischen. So kann man Reaktionsenthalpien berechnen, die sich nicht messen lassen.',
        zh: '两条途径从同一个平台出发，到达同一个平台——所以高度差相同：\n\n<span class="formula">ΔH = ΔH₁ + ΔH₂   →   −393.5 = ΔH₁ + (−283.0)   →   ΔH₁ = −110.5 kJ/mol</span>\n\n这就是**[[satz_von_hess]]**：反应焓只取决于始态和终态，与中间的途径无关。这样就能计算无法直接测量的反应焓。',
        en: 'Both routes start on the same level and end on the same level – so the difference in height is the same:\n\n<span class="formula">ΔH = ΔH₁ + ΔH₂   →   −393.5 = ΔH₁ + (−283.0)   →   ΔH₁ = −110.5 kJ/mol</span>\n\nThis is **[[satz_von_hess]]**: the enthalpy of reaction depends only on the initial and final states, not on the route in between. This lets you calculate enthalpies of reaction that cannot be measured.'
      }
    },
    {
      type: 'task',
      sim: { ex: 'w', ask: false, locked: [] },
      text: {
        de: 'Zweites Beispiel: Wasserstoff verbrennt zu flüssigem Wasser – direkt (A) oder über Wasserdampf (B). Lass beide Wege laufen.',
        zh: '第二个例子：氢气燃烧生成液态水——直接生成（A）或经过水蒸气（B）。让两条途径都走一遍。',
        en: 'Second example: hydrogen burns to liquid water – directly (A) or via steam (B). Run both routes.'
      },
      goal: s => s.seen.includes('w:A') && s.seen.includes('w:B'),
      done: {
        de: 'Entsteht zuerst Wasserdampf, werden 241,8 kJ/mol frei. Kondensiert der Dampf, kommen noch 44,0 kJ/mol dazu – zusammen wieder 285,8 kJ/mol. Darum ist es wichtig, bei ΔH-Werten den Aggregatzustand anzugeben: (s), (l) oder (g).',
        zh: '先生成水蒸气时放出 241.8 kJ/mol。水蒸气冷凝时再放出 44.0 kJ/mol——合计仍是 285.8 kJ/mol。所以给出 ΔH 值时必须注明聚集状态：(s)、(l) 或 (g)。',
        en: 'If steam forms first, 241.8 kJ/mol are given off. When the steam condenses, another 44.0 kJ/mol come out – together again 285.8 kJ/mol. That is why ΔH values must state the state of matter: (s), (l) or (g).'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie groß ist ΔH für CO₂(g) → C(s) + O₂(g)?', zh: 'CO₂(g) → C(s) + O₂(g) 的 ΔH 是多少？', en: 'What is ΔH for CO₂(g) → C(s) + O₂(g)?' },
          options: [{ de: '+393,5 kJ/mol', zh: '+393.5 kJ/mol', en: '+393.5 kJ/mol' }, { de: '−393,5 kJ/mol', zh: '−393.5 kJ/mol', en: '−393.5 kJ/mol' }, { de: '0 kJ/mol', zh: '0 kJ/mol', en: '0 kJ/mol' }],
          answer: 0,
          explain: { de: 'Die Rückreaktion führt von der unteren auf die obere Ebene: gleicher Betrag, umgekehrtes Vorzeichen. Sie ist endotherm.', zh: '逆反应从下面的平台回到上面的平台：数值相同，符号相反。它是吸热的。', en: 'The reverse reaction leads from the lower level to the upper one: same size, opposite sign. It is endothermic.' }
        },
        {
          q: { de: 'S + O₂ → SO₂: ΔH = −297 kJ/mol. SO₂ + ½ O₂ → SO₃: ΔH = −99 kJ/mol. Wie groß ist ΔH für S + 1½ O₂ → SO₃?', zh: 'S + O₂ → SO₂：ΔH = −297 kJ/mol。SO₂ + ½ O₂ → SO₃：ΔH = −99 kJ/mol。S + 1½ O₂ → SO₃ 的 ΔH 是多少？', en: 'S + O₂ → SO₂: ΔH = −297 kJ/mol. SO₂ + ½ O₂ → SO₃: ΔH = −99 kJ/mol. What is ΔH for S + 1½ O₂ → SO₃?' },
          options: [{ de: '−396 kJ/mol', zh: '−396 kJ/mol', en: '−396 kJ/mol' }, { de: '−198 kJ/mol', zh: '−198 kJ/mol', en: '−198 kJ/mol' }, { de: '+396 kJ/mol', zh: '+396 kJ/mol', en: '+396 kJ/mol' }],
          answer: 0,
          explain: { de: 'Die beiden Teilreaktionen ergeben zusammen die Gesamtreaktion, also addiert man: −297 + (−99) = −396 kJ/mol.', zh: '两个分步反应相加就是总反应，所以把 ΔH 相加：−297 + (−99) = −396 kJ/mol。', en: 'The two partial reactions add up to the overall reaction, so you add: −297 + (−99) = −396 kJ/mol.' }
        },
        {
          q: { de: 'Wozu ist der Satz von Hess besonders nützlich?', zh: '盖斯定律特别有什么用？', en: 'What is Hess’s law especially useful for?' },
          options: [{ de: 'um Reaktionsenthalpien zu berechnen, die man nicht direkt messen kann', zh: '计算无法直接测量的反应焓', en: 'to calculate enthalpies of reaction that cannot be measured directly' }, { de: 'um Reaktionen zu beschleunigen', zh: '加快反应', en: 'to speed up reactions' }, { de: 'um die Aktivierungsenergie zu bestimmen', zh: '确定活化能', en: 'to find the activation energy' }],
          answer: 0,
          explain: { de: 'Hess sagt nur etwas über Anfangs- und Endzustand. Über die Geschwindigkeit und die Aktivierungsenergie – also den Weg „über den Berg“ – sagt er nichts.', zh: '盖斯定律只涉及始态和终态。它对反应速率和活化能——也就是“翻山”的过程——什么也没说。', en: 'Hess only says something about the initial and final states. It says nothing about the rate or the activation energy – the path “over the hill”.' }
        }
      ]
    }
  ]
});
