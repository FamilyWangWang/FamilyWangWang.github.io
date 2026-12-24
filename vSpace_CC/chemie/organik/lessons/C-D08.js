/* C-D08 · Radikalische Substitution / 自由基取代 / Radical substitution */
Lab.lesson({
  id: 'C-D08',
  requires: [{ src: 'sims/mech3d.js', module: true }],
  sim: () => Sims.mech3d({ scheme: 'radsub' }),
  steps: [
    {
      type: 'explain',
      sim: { scheme: 'radsub', f: 0, light: false, reset: true, noArrows: true, locked: ['nav', 'light'] },
      text: {
        de: 'Alkane gelten als reaktionsträge. Mit Chlor reagieren sie aber doch – Methan zum Beispiel zu Chlormethan und Chlorwasserstoff:\n\n<span class="formula">CH₄ + Cl₂ → CH₃Cl + HCl</span>\n\nEin H-Atom wird gegen ein Cl-Atom ausgetauscht: eine **[[substitution]]**. Im Modell siehst du ein Methan-Molekül und zwei Chlor-Moleküle. Wie die Reaktion Schritt für Schritt abläuft, nennt man den **Reaktionsmechanismus**.',
        zh: '烷烃通常被认为不活泼。但它们确实能和氯气反应——例如甲烷生成一氯甲烷和氯化氢：\n\n<span class="formula">CH₄ + Cl₂ → CH₃Cl + HCl</span>\n\n一个 H 原子被一个 Cl 原子替换：这是**[[substitution]]**。模型中有一个甲烷分子和两个氯分子。反应一步一步进行的过程叫做**反应机理**。',
        en: 'Alkanes count as unreactive. Yet they do react with chlorine – methane, for example, gives chloromethane and hydrogen chloride:\n\n<span class="formula">CH₄ + Cl₂ → CH₃Cl + HCl</span>\n\nAn H atom is swapped for a Cl atom: a **[[substitution]]**. The model shows one methane molecule and two chlorine molecules. How the reaction runs step by step is called the **reaction mechanism**.'
      }
    },
    {
      type: 'predict',
      sim: { scheme: 'radsub', f: 0, light: false, noArrows: true, locked: ['nav', 'light'] },
      text: {
        de: 'Man mischt Methan und Chlor bei Raumtemperatur im Dunkeln. Was passiert?',
        zh: '在室温和黑暗中把甲烷和氯气混合。会发生什么？',
        en: 'Methane and chlorine are mixed at room temperature in the dark. What happens?'
      },
      options: [
        { de: 'Das Gemisch explodiert sofort.', zh: '混合物立即爆炸。', en: 'The mixture explodes at once.' },
        { de: 'Praktisch nichts – das Gemisch bleibt unverändert.', zh: '几乎什么也不发生——混合物保持不变。', en: 'Practically nothing – the mixture stays unchanged.' },
        { de: 'Es bildet sich sofort Chlormethan, nur ohne Licht etwas langsamer.', zh: '立即生成一氯甲烷，只是没有光时稍慢。', en: 'Chloromethane forms at once, just a little more slowly without light.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { scheme: 'radsub', f: 0, light: false, locked: [] },
      text: {
        de: 'Versuche weiterzuschalten. Schalte dann das UV-Licht ein und gehe zum ersten Schritt.',
        zh: '先试试点“下一步”。然后打开紫外光，进入第一步。',
        en: 'Try going on. Then switch the UV light on and go to the first step.'
      },
      goal: s => s.seen.includes('radsub:1'),
      done: {
        de: 'Im Dunkeln passiert nichts. Licht liefert die Energie, um die Cl–Cl-Bindung zu spalten (243 kJ/mol – viel weniger als eine C–H-Bindung mit 435 kJ/mol). Das Elektronenpaar wird dabei geteilt: Jedes Cl-Atom behält ein Elektron.\n\nTeilchen mit einem ungepaarten Elektron (gelber Punkt) heißen **[[radikal]]e**. Sie sind sehr reaktionsfreudig. Die halben Pfeilspitzen zeigen: Hier wandert jeweils nur **ein** Elektron. Dieser Schritt heißt **Kettenstart**.',
        zh: '在黑暗中什么也不发生。光提供了断裂 Cl–Cl 键的能量（243 kJ/mol——比 C–H 键的 435 kJ/mol 小得多）。在这个过程中电子对被平分：每个 Cl 原子各保留一个电子。\n\n带有一个未成对电子（黄点）的粒子叫做**[[radikal]]**。它们非常活泼。半箭头表示：这里每次只移动**一个**电子。这一步叫做**链引发**。',
        en: 'In the dark nothing happens. Light supplies the energy to split the Cl–Cl bond (243 kJ/mol – far less than a C–H bond with 435 kJ/mol). The electron pair is shared out: each Cl atom keeps one electron.\n\nParticles with an unpaired electron (yellow dot) are called **[[radikal]]s**. They are very reactive. The half arrowheads show that only **one** electron moves each time. This step is the **chain initiation**.'
      }
    },
    {
      type: 'task',
      sim: { scheme: 'radsub', f: 1, light: true, locked: ['light'] },
      text: {
        de: 'Gehe durch die nächsten beiden Schritte. Achte darauf, welches Teilchen am Ende von Schritt 4 übrig bleibt.',
        zh: '完成接下来的两步。注意第 4 步结束时剩下的是什么粒子。',
        en: 'Go through the next two steps. Watch which particle is left over at the end of step 4.'
      },
      goal: s => s.seen.includes('radsub:3'),
      done: {
        de: '**Kettenfortpflanzung:** Das Cl-Radikal holt sich ein H-Atom vom Methan – es entsteht HCl und ein Methyl-Radikal •CH₃ (eben gebaut). Dieses reißt aus einem zweiten Chlor-Molekül ein Cl-Atom heraus: CH₃Cl entsteht – und wieder ein Cl-Radikal.\n\nDas neue Cl• kann das nächste Methan-Molekül angreifen. So läuft eine **Kettenreaktion**: Ein einziges Lichtquant kann Tausende Moleküle umsetzen.',
        zh: '**链增长：**氯自由基从甲烷夺取一个 H 原子——生成 HCl 和一个甲基自由基 •CH₃（平面结构）。甲基自由基又从第二个氯分子中夺取一个 Cl 原子：生成 CH₃Cl——同时又产生一个氯自由基。\n\n新的 Cl• 可以进攻下一个甲烷分子。这样就形成了**链反应**：一个光量子就能使成千上万个分子发生反应。',
        en: '**Chain propagation:** the Cl radical takes an H atom from methane – HCl forms and a methyl radical •CH₃ (flat). This pulls a Cl atom out of a second chlorine molecule: CH₃Cl forms – and a Cl radical again.\n\nThe new Cl• can attack the next methane molecule. That is a **chain reaction**: a single light quantum can convert thousands of molecules.'
      }
    },
    {
      type: 'predict',
      sim: { scheme: 'radsub', f: 3, light: true, noArrows: true, locked: ['nav', 'light'] },
      text: {
        de: 'Wodurch endet eine einzelne Reaktionskette?',
        zh: '单条反应链是如何终止的？',
        en: 'What ends a single reaction chain?'
      },
      options: [
        { de: 'Ein Cl-Radikal zerfällt in kleinere Teilchen.', zh: '氯自由基分解成更小的粒子。', en: 'A Cl radical falls apart into smaller particles.' },
        { de: 'Ein Chlor-Molekül nimmt ein zusätzliches Elektron auf.', zh: '氯分子得到一个额外的电子。', en: 'A chlorine molecule takes up an extra electron.' },
        { de: 'Zwei Radikale treffen aufeinander und verbinden sich.', zh: '两个自由基相遇并结合。', en: 'Two radicals meet and join up.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { scheme: 'radsub', f: 3, light: true, locked: ['light'] },
      text: {
        de: 'Gehe zum letzten Schritt.',
        zh: '进入最后一步。',
        en: 'Go to the last step.'
      },
      goal: s => s.seen.includes('radsub:4'),
      done: {
        de: '**Kettenabbruch:** Treffen zwei Radikale aufeinander, bilden ihre beiden ungepaarten Elektronen eine Bindung – hier Cl• + •Cl → Cl₂. Möglich sind auch •CH₃ + •Cl → CH₃Cl und •CH₃ + •CH₃ → C₂H₆ (Ethan als Nebenprodukt).\n\nIn Wirklichkeit entsteht ein Gemisch: Auch CH₃Cl wird weiter chloriert zu CH₂Cl₂, CHCl₃ und CCl₄. Mit viel Methan und wenig Chlor erhält man vor allem CH₃Cl.',
        zh: '**链终止：**两个自由基相遇时，它们的两个未成对电子形成一个化学键——这里是 Cl• + •Cl → Cl₂。也可能是 •CH₃ + •Cl → CH₃Cl 和 •CH₃ + •CH₃ → C₂H₆（副产物乙烷）。\n\n实际上得到的是混合物：CH₃Cl 也会进一步氯代，生成 CH₂Cl₂、CHCl₃ 和 CCl₄。甲烷多、氯气少时，主要得到 CH₃Cl。',
        en: '**Chain termination:** when two radicals meet, their two unpaired electrons form a bond – here Cl• + •Cl → Cl₂. Also possible are •CH₃ + •Cl → CH₃Cl and •CH₃ + •CH₃ → C₂H₆ (ethane as a by-product).\n\nIn reality a mixture forms: CH₃Cl is chlorinated further to CH₂Cl₂, CHCl₃ and CCl₄. With a lot of methane and little chlorine you get mainly CH₃Cl.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wozu braucht die Chlorierung von Methan Licht?', zh: '甲烷的氯代反应为什么需要光？', en: 'Why does the chlorination of methane need light?' },
          options: [{ de: 'um Methan-Moleküle in C und H zu spalten', zh: '把甲烷分子分解成 C 和 H', en: 'to split methane molecules into C and H' }, { de: 'um Chlor-Moleküle in Radikale zu spalten', zh: '把氯分子分解成自由基', en: 'to split chlorine molecules into radicals' }, { de: 'um das entstehende HCl zu zersetzen', zh: '分解生成的 HCl', en: 'to break down the HCl that forms' }],
          answer: 1,
          explain: { de: 'Die Cl–Cl-Bindung ist die schwächste Bindung im Gemisch. Licht spaltet sie in zwei Cl-Radikale – das startet die Kette.', zh: 'Cl–Cl 键是混合物中最弱的键。光把它断裂成两个氯自由基——从而引发链反应。', en: 'The Cl–Cl bond is the weakest bond in the mixture. Light splits it into two Cl radicals – that starts the chain.' }
        },
        {
          q: { de: 'Welches anorganische Produkt entsteht bei jedem Substitutionsschritt?', zh: '每一步取代反应都会生成哪种无机产物？', en: 'Which inorganic product forms in every substitution step?' },
          options: [{ de: 'Chlorwasserstoff HCl', zh: '氯化氢 HCl', en: 'hydrogen chloride HCl' }, { de: 'Wasserstoff H₂', zh: '氢气 H₂', en: 'hydrogen H₂' }, { de: 'Chlorid-Ionen Cl⁻', zh: '氯离子 Cl⁻', en: 'chloride ions Cl⁻' }],
          answer: 0,
          explain: { de: 'Das Cl-Radikal nimmt ein H-Atom mit: Cl• + H–CH₃ → H–Cl + •CH₃. Ionen entstehen bei diesem Mechanismus nicht.', zh: '氯自由基夺走一个 H 原子：Cl• + H–CH₃ → H–Cl + •CH₃。这个机理中不生成离子。', en: 'The Cl radical takes an H atom: Cl• + H–CH₃ → H–Cl + •CH₃. No ions form in this mechanism.' }
        },
        {
          q: { de: 'Warum setzt ein einziges Lichtquant sehr viele Moleküle um?', zh: '为什么一个光量子就能使很多分子发生反应？', en: 'Why does a single light quantum convert a great many molecules?' },
          options: [{ de: 'weil Licht sich im Gefäß immer weiter vermehrt', zh: '因为光在容器中不断增多', en: 'because light keeps multiplying in the vessel' }, { de: 'weil Methan von selbst in Radikale zerfällt', zh: '因为甲烷会自发分解成自由基', en: 'because methane falls apart into radicals by itself' }, { de: 'weil im zweiten Fortpflanzungsschritt wieder ein Cl-Radikal entsteht', zh: '因为第二步链增长中又生成了一个氯自由基', en: 'because a Cl radical forms again in the second propagation step' }],
          answer: 2,
          explain: { de: 'Das Cl-Radikal wird ständig neu gebildet und startet den nächsten Durchgang – bis zwei Radikale sich treffen.', zh: '氯自由基不断重新生成，并开始下一轮反应——直到两个自由基相遇。', en: 'The Cl radical keeps being formed again and starts the next round – until two radicals meet.' }
        }
      ]
    }
  ]
});
