/* R-D02 · Das Massenwirkungsgesetz / 质量作用定律 / The law of mass action */
Lab.lesson({
  id: 'R-D02',
  requires: [{ src: 'sims/mwg3d.js', module: true }],
  sim: () => Sims.mwg3d({}),
  steps: [
    {
      type: 'explain',
      sim: { start: null, hideQ: true, reset: true, locked: ['start', 'V'] },
      text: {
        de: 'Distickstofftetroxid N₂O₄ ist farblos. Seine Moleküle zerfallen in je zwei Moleküle braunes Stickstoffdioxid NO₂ – und NO₂-Moleküle verbinden sich auch wieder zu N₂O₄:\n\n<span class="formula">N₂O₄ ⇌ 2 NO₂</span>\n\nIm Modell ist ein geschlossenes Gefäß mit einem Kolben (V = 1 L), die Temperatur bleibt immer gleich. Jedes Molekül im Bild steht für 0,01 mol. Das Diagramm zeigt, wie sich die [[konzentration]]en mit der Zeit ändern.',
        zh: '四氧化二氮 N₂O₄ 是无色的。它的分子会分解成两个棕色的二氧化氮 NO₂ 分子——而 NO₂ 分子也会重新结合成 N₂O₄：\n\n<span class="formula">N₂O₄ ⇌ 2 NO₂</span>\n\n模型中是一个带活塞的密闭容器（V = 1 L），温度始终保持不变。图中每个分子代表 0.01 mol。图表显示了[[konzentration]]随时间的变化。',
        en: 'Dinitrogen tetroxide N₂O₄ is colourless. Its molecules split into two molecules of brown nitrogen dioxide NO₂ each – and NO₂ molecules also join up again to N₂O₄:\n\n<span class="formula">N₂O₄ ⇌ 2 NO₂</span>\n\nThe model is a closed vessel with a piston (V = 1 L); the temperature always stays the same. Each molecule in the picture stands for 0.01 mol. The chart shows how the [[konzentration]]s change with time.'
      }
    },
    {
      type: 'task',
      sim: { start: null, hideQ: true, locked: ['V'] },
      text: {
        de: 'Fülle 0,20 mol N₂O₄ ein und warte, bis sich die Konzentrationen nicht mehr ändern.',
        zh: '充入 0.20 mol N₂O₄，等待浓度不再变化。',
        en: 'Fill in 0.20 mol N₂O₄ and wait until the concentrations no longer change.'
      },
      goal: s => s.seen.includes('eq:A20'),
      done: {
        de: 'Am Anfang zerfällt N₂O₄ schnell, dann immer langsamer – denn je mehr NO₂ entsteht, desto häufiger reagiert es zurück. Schließlich laufen Hin- und Rückreaktion gleich schnell: [[gleichgewicht_chem]] mit c(N₂O₄) ≈ 0,141 mol/L und c(NO₂) ≈ 0,119 mol/L.\n\nAuch jetzt blitzt es im Gefäß weiter: Moleküle zerfallen und bilden sich neu – nur gleich oft.',
        zh: '开始时 N₂O₄ 分解得很快，然后越来越慢——因为生成的 NO₂ 越多，它逆向反应得就越频繁。最终正反应和逆反应一样快：达到[[gleichgewicht_chem]]，c(N₂O₄) ≈ 0.141 mol/L，c(NO₂) ≈ 0.119 mol/L。\n\n即使现在，容器中仍在不断闪烁：分子不断分解又重新生成——只是次数相同。',
        en: 'At first N₂O₄ splits quickly, then more and more slowly – the more NO₂ forms, the more often it reacts back. In the end the forward and back reactions run equally fast: [[gleichgewicht_chem]] with c(N₂O₄) ≈ 0.141 mol/L and c(NO₂) ≈ 0.119 mol/L.\n\nEven now there are flashes in the vessel: molecules split and form again – just equally often.'
      }
    },
    {
      type: 'predict',
      sim: { start: 'A20', settled: true, hideQ: true, locked: ['start', 'V'] },
      text: {
        de: 'Jetzt startet man stattdessen mit 0,40 mol NO₂ – das sind genauso viele N- und O-Atome wie in 0,20 mol N₂O₄. Gleiches Gefäß, gleiche Temperatur. Welches Gleichgewicht stellt sich ein?',
        zh: '现在改为从 0.40 mol NO₂ 开始——其中 N 原子和 O 原子的数目与 0.20 mol N₂O₄ 中的完全相同。容器相同，温度相同。会达到怎样的平衡？',
        en: 'Now you start instead with 0.40 mol NO₂ – exactly as many N and O atoms as in 0.20 mol N₂O₄. Same vessel, same temperature. Which equilibrium is reached?'
      },
      options: [
        { de: 'dasselbe wie vorher', zh: '和之前相同的平衡', en: 'the same as before' },
        { de: 'eines mit mehr NO₂ als vorher', zh: '比之前含更多 NO₂ 的平衡', en: 'one with more NO₂ than before' },
        { de: 'eines mit mehr N₂O₄ als vorher', zh: '比之前含更多 N₂O₄ 的平衡', en: 'one with more N₂O₄ than before' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { start: 'A20', settled: true, hideQ: true, locked: ['V'] },
      text: {
        de: 'Starte mit 0,40 mol NO₂.',
        zh: '从 0.40 mol NO₂ 开始。',
        en: 'Start with 0.40 mol NO₂.'
      },
      goal: s => s.seen.includes('eq:B40'),
      done: {
        de: 'Wieder 0,141 mol/L N₂O₄ und 0,119 mol/L NO₂. Das Gleichgewicht stellt sich **von beiden Seiten** gleich ein – es kommt nur darauf an, welche Atome im Gefäß sind, nicht womit man anfängt.',
        zh: '又是 0.141 mol/L N₂O₄ 和 0.119 mol/L NO₂。平衡**从两个方向**都能同样地建立——只取决于容器中有哪些原子，而与从什么物质开始无关。',
        en: 'Again 0.141 mol/L N₂O₄ and 0.119 mol/L NO₂. The equilibrium is reached in the same way **from both sides** – all that matters is which atoms are in the vessel, not what you start with.'
      }
    },
    {
      type: 'task',
      sim: { start: 'B40', settled: true, hideQ: false, locked: ['V'] },
      text: {
        de: 'Jetzt mit mehr Stoff: Starte mit 0,30 mol N₂O₄. Achte auf den Wert Q im Messfeld – vor und im Gleichgewicht.',
        zh: '现在用更多的物质：从 0.30 mol N₂O₄ 开始。注意测量栏中的 Q 值——在平衡前和平衡时。',
        en: 'Now with more substance: start with 0.30 mol N₂O₄. Watch the value Q in the read-out – before and at equilibrium.'
      },
      goal: s => s.seen.includes('eq:A30'),
      done: {
        de: 'Andere Konzentrationen (0,225 und 0,150 mol/L) – aber Q = c²(NO₂) / c(N₂O₄) erreicht wieder **0,100 mol/L**, genau wie bei den ersten beiden Versuchen.\n\nDas ist das **[[massenwirkungsgesetz]]**: Im Gleichgewicht hat dieser Quotient bei einer bestimmten Temperatur immer denselben Wert, die **Gleichgewichtskonstante K**. Für aA + bB ⇌ cC + dD gilt\n\n<span class="formula">K = cᶜ(C) · cᵈ(D) / (cᵃ(A) · cᵇ(B))</span>\n\nDie Koeffizienten werden zu Exponenten – darum steht hier c²(NO₂). K = 0,10 mol/L ist ein Modellwert (so groß ist K bei etwa 75 °C).',
        zh: '浓度不同了（0.225 和 0.150 mol/L）——但 Q = c²(NO₂) / c(N₂O₄) 又达到了 **0.100 mol/L**，和前两次实验完全一样。\n\n这就是**[[massenwirkungsgesetz]]**：在一定温度下，平衡时这个比值总是相同的，即**平衡常数 K**。对于 aA + bB ⇌ cC + dD：\n\n<span class="formula">K = cᶜ(C) · cᵈ(D) / (cᵃ(A) · cᵇ(B))</span>\n\n化学计量数变成了指数——所以这里是 c²(NO₂)。K = 0.10 mol/L 是一个模型值（大约 75 °C 时 K 就是这么大）。',
        en: 'Different concentrations (0.225 and 0.150 mol/L) – but Q = c²(NO₂) / c(N₂O₄) again reaches **0.100 mol/L**, just as in the first two runs.\n\nThis is the **[[massenwirkungsgesetz]]**: at equilibrium this quotient always has the same value at a given temperature, the **equilibrium constant K**. For aA + bB ⇌ cC + dD\n\n<span class="formula">K = cᶜ(C) · cᵈ(D) / (cᵃ(A) · cᵇ(B))</span>\n\nThe coefficients become exponents – that is why c²(NO₂) appears here. K = 0.10 mol/L is a model value (K is about this large at around 75 °C).'
      }
    },
    {
      type: 'predict',
      sim: { start: 'A20', settled: true, hideQ: false, locked: ['start', 'V'] },
      text: {
        de: 'Das Gemisch ist im Gleichgewicht. Nun drückt man den Kolben hinein: Das Volumen wird halbiert, die Temperatur bleibt gleich. Was passiert danach?',
        zh: '混合物处于平衡状态。现在把活塞推进去：体积减半，温度不变。接下来会发生什么？',
        en: 'The mixture is at equilibrium. Now the piston is pushed in: the volume is halved, the temperature stays the same. What happens next?'
      },
      options: [
        { de: 'Es bildet sich zusätzlich N₂O₄.', zh: '会额外生成 N₂O₄。', en: 'Extra N₂O₄ forms.' },
        { de: 'Es bildet sich zusätzlich NO₂.', zh: '会额外生成 NO₂。', en: 'Extra NO₂ forms.' },
        { de: 'Nichts – die Konzentrationen verdoppeln sich beide, das Verhältnis bleibt im Gleichgewicht.', zh: '什么也不会发生——两种浓度都翻倍，比例保持平衡。', en: 'Nothing – both concentrations double, the ratio stays in equilibrium.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { start: 'A20', settled: true, hideQ: false, locked: ['start'] },
      text: {
        de: 'Halbiere das Volumen und beobachte Farbe, Diagramm und Q.',
        zh: '把体积减半，观察颜色、图表和 Q。',
        en: 'Halve the volume and watch the colour, the chart and Q.'
      },
      goal: s => s.seen.includes('eq:V05'),
      done: {
        de: 'Direkt nach dem Zusammendrücken sind beide Konzentrationen doppelt so groß, das Gas wird dunkler. Dann ist aber Q = 0,237² / 0,282 ≈ 0,20 mol/L größer als K – also reagiert NO₂ zu N₂O₄, bis Q wieder 0,10 mol/L ist. Die Farbe wird wieder etwas heller.\n\nAus 2 Molekülen NO₂ wird 1 Molekül N₂O₄: Die Zahl der Gasteilchen und damit der Druck sinkt. **Druckerhöhung verschiebt ein Gleichgewicht zu der Seite mit weniger Gasteilchen** – so weicht es der Störung aus ([[le_chatelier]]). K selbst ändert sich dabei nicht; nur eine Temperaturänderung ändert K.',
        zh: '刚压缩后，两种浓度都变为原来的两倍，气体颜色变深。但此时 Q = 0.237² / 0.282 ≈ 0.20 mol/L 大于 K——于是 NO₂ 反应生成 N₂O₄，直到 Q 又等于 0.10 mol/L。颜色又变浅了一些。\n\n2 个 NO₂ 分子变成 1 个 N₂O₄ 分子：气体粒子数减少，压强随之降低。**增大压强使平衡向气体粒子较少的一侧移动**——这样平衡就削弱了干扰（[[le_chatelier]]）。K 本身并不改变；只有改变温度才会改变 K。',
        en: 'Right after compressing, both concentrations are twice as large and the gas gets darker. But now Q = 0.237² / 0.282 ≈ 0.20 mol/L is larger than K – so NO₂ reacts to N₂O₄ until Q is 0.10 mol/L again. The colour gets a little lighter again.\n\n2 molecules of NO₂ become 1 molecule of N₂O₄: the number of gas particles and so the pressure falls. **Raising the pressure shifts an equilibrium to the side with fewer gas particles** – that is how it eases the disturbance ([[le_chatelier]]). K itself does not change; only a change of temperature changes K.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Für H₂ + I₂ ⇌ 2 HI lautet das Massenwirkungsgesetz …', zh: '对于 H₂ + I₂ ⇌ 2 HI，质量作用定律的表达式是……', en: 'For H₂ + I₂ ⇌ 2 HI the law of mass action reads …' },
          options: [{ de: 'K = 2·c(HI) / (c(H₂) · c(I₂))', zh: 'K = 2·c(HI) / (c(H₂) · c(I₂))', en: 'K = 2·c(HI) / (c(H₂) · c(I₂))' }, { de: 'K = c(H₂) · c(I₂) / c²(HI)', zh: 'K = c(H₂) · c(I₂) / c²(HI)', en: 'K = c(H₂) · c(I₂) / c²(HI)' }, { de: 'K = c²(HI) / (c(H₂) · c(I₂))', zh: 'K = c²(HI) / (c(H₂) · c(I₂))', en: 'K = c²(HI) / (c(H₂) · c(I₂))' }],
          answer: 2,
          explain: { de: 'Produkte in den Zähler, Edukte in den Nenner, die Koeffizienten als Exponenten.', zh: '生成物放在分子，反应物放在分母，化学计量数作为指数。', en: 'Products in the numerator, reactants in the denominator, coefficients as exponents.' }
        },
        {
          q: { de: 'In einem Gemisch ist Q kleiner als K. In welche Richtung läuft die Reaktion?', zh: '某混合物中 Q 小于 K。反应向哪个方向进行？', en: 'In a mixture Q is smaller than K. Which way does the reaction run?' },
          options: [{ de: 'Sie steht still.', zh: '反应停止。', en: 'It stands still.' }, { de: 'zu den Produkten (nach rechts), bis Q = K', zh: '向生成物方向（向右），直到 Q = K', en: 'towards the products (to the right) until Q = K' }, { de: 'zu den Edukten (nach links), bis Q = 0', zh: '向反应物方向（向左），直到 Q = 0', en: 'towards the reactants (to the left) until Q = 0' }],
          answer: 1,
          explain: { de: 'Q < K heißt: zu wenig Produkte im Zähler. Es bilden sich Produkte, bis Q den Wert K erreicht – wie beim Start mit reinem N₂O₄ (Q = 0).', zh: 'Q < K 意味着分子中的生成物太少。会生成生成物，直到 Q 达到 K——就像从纯 N₂O₄ 开始（Q = 0）时那样。', en: 'Q < K means too few products in the numerator. Products form until Q reaches K – as when starting with pure N₂O₄ (Q = 0).' }
        },
        {
          q: { de: 'Bei welchem Gleichgewicht ändert eine Druckerhöhung die Lage NICHT?', zh: '对于下列哪个平衡，增大压强不会使平衡移动？', en: 'For which equilibrium does raising the pressure NOT shift the position?' },
          options: [{ de: 'N₂ + 3 H₂ ⇌ 2 NH₃', zh: 'N₂ + 3 H₂ ⇌ 2 NH₃', en: 'N₂ + 3 H₂ ⇌ 2 NH₃' }, { de: 'H₂ + I₂ ⇌ 2 HI (alle gasförmig)', zh: 'H₂ + I₂ ⇌ 2 HI（均为气态）', en: 'H₂ + I₂ ⇌ 2 HI (all gaseous)' }, { de: 'N₂O₄ ⇌ 2 NO₂', zh: 'N₂O₄ ⇌ 2 NO₂', en: 'N₂O₄ ⇌ 2 NO₂' }],
          answer: 1,
          explain: { de: 'Links 2 Gasteilchen, rechts 2 Gasteilchen – keine Seite hat weniger. Beim Zusammendrücken steigen Zähler und Nenner im gleichen Maß, Q bleibt gleich K.', zh: '左边 2 个气体粒子，右边也是 2 个——没有哪一侧更少。压缩时分子和分母按相同比例增大，Q 仍等于 K。', en: 'Left 2 gas particles, right 2 gas particles – neither side has fewer. On compressing, numerator and denominator rise by the same factor, Q stays equal to K.' }
        }
      ]
    }
  ]
});
