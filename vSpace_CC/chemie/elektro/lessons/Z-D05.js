/* Z-D05 · Der Lithium-Ionen-Akku / 锂离子电池 / The lithium-ion battery */
Lab.lesson({
  id: 'Z-D05',
  requires: [{ src: 'sims/echem3d.js', module: true }],
  sim: () => Sims.echem3d({ mode: 'liion', soc: 1 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'liion', soc: 1, act: null, reset: true, locked: ['act'] },
      text: {
        de: 'Handy, Laptop, E-Auto: Fast alle tragbaren Geräte nutzen **Lithium-Ionen-Akkus**. Ein Akku ist eine galvanische Zelle, die man wieder aufladen kann.\n\n• Minuspol: **Graphit**. Zwischen seinen Kohlenstoff-Schichten sind im geladenen Zustand Lithium-Atome eingelagert (LiC₆).\n• Pluspol: **Lithiumcobaltoxid** LiCoO₂, ebenfalls aus Schichten aufgebaut.\n• Dazwischen: ein Elektrolyt in einem organischen Lösungsmittel und ein **Separator**, der nur Ionen durchlässt.\n\nDer Akku im Modell ist voll geladen: Die Lithium-Ionen (violett) sitzen im Graphit.',
        zh: '手机、笔记本电脑、电动汽车：几乎所有便携设备都使用**锂离子电池**。蓄电池是一种可以重新充电的原电池。\n\n• 负极：**石墨**。充电状态下锂原子嵌在它的碳层之间（LiC₆）。\n• 正极：**钴酸锂** LiCoO₂，同样是层状结构。\n• 两极之间：溶于有机溶剂的电解质，以及只让离子通过的**隔膜**。\n\n模型中的电池已充满：锂离子（紫色）位于石墨中。',
        en: 'Phone, laptop, electric car: almost all portable devices use **lithium-ion batteries**. A rechargeable battery is a galvanic cell that can be charged again.\n\n• Negative pole: **graphite**. In the charged state lithium atoms are stored between its carbon layers (LiC₆).\n• Positive pole: **lithium cobalt oxide** LiCoO₂, also built from layers.\n• In between: an electrolyte in an organic solvent and a **separator** that only lets ions through.\n\nThe battery in the model is fully charged: the lithium ions (violet) sit in the graphite.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'liion', soc: 1, act: null, locked: [] },
      text: {
        de: 'Entlade den Akku über die Lampe vollständig.',
        zh: '通过灯泡把电池完全放电。',
        en: 'Discharge the battery completely through the lamp.'
      },
      goal: s => s.seen.includes('soc:0'),
      done: {
        de: 'Beim **Entladen** geben die Lithium-Atome im Graphit je ein Elektron ab. Die Elektronen fließen durch den Draht und die Lampe zum Pluspol, die Li⁺-Ionen wandern durch den Elektrolyten dorthin:\n\n<span class="formula">Minuspol (Oxidation): LiC₆ → C₆ + Li⁺ + e⁻\nPluspol (Reduktion): CoO₂ + Li⁺ + e⁻ → LiCoO₂</span>\n\n(vereinfacht; das Cobalt wird dabei von +IV zu +III reduziert). Die Spannung sinkt von etwa 4,2 V auf 3,0 V.',
        zh: '**放电**时，石墨中的每个锂原子失去一个电子。电子通过导线和灯泡流向正极，Li⁺ 离子则穿过电解质移向正极：\n\n<span class="formula">负极（氧化）：LiC₆ → C₆ + Li⁺ + e⁻\n正极（还原）：CoO₂ + Li⁺ + e⁻ → LiCoO₂</span>\n\n（简化；钴在此过程中从 +IV 被还原为 +III。）电压从约 4.2 V 降到 3.0 V。',
        en: 'On **discharging** each lithium atom in the graphite gives up one electron. The electrons flow through the wire and the lamp to the positive pole, the Li⁺ ions migrate there through the electrolyte:\n\n<span class="formula">negative pole (oxidation): LiC₆ → C₆ + Li⁺ + e⁻\npositive pole (reduction): CoO₂ + Li⁺ + e⁻ → LiCoO₂</span>\n\n(simplified; the cobalt is reduced from +IV to +III). The voltage falls from about 4.2 V to 3.0 V.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'liion', soc: 0, act: null, locked: ['act'] },
      text: {
        de: 'Jetzt schließt man ein Ladegerät an. Was passiert beim Laden?',
        zh: '现在接上充电器。充电时会发生什么？',
        en: 'Now a charger is connected. What happens on charging?'
      },
      options: [
        { de: 'Die Li⁺-Ionen wandern aus dem LiCoO₂ zurück in den Graphit; das Ladegerät drückt die Elektronen zum Graphit.', zh: 'Li⁺ 离子从 LiCoO₂ 移回石墨；充电器把电子推向石墨。', en: 'The Li⁺ ions move from the LiCoO₂ back into the graphite; the charger pushes the electrons to the graphite.' },
        { de: 'Die Li⁺-Ionen wandern weiter zum LiCoO₂.', zh: 'Li⁺ 离子继续移向 LiCoO₂。', en: 'The Li⁺ ions keep moving to the LiCoO₂.' },
        { de: 'Die Elektronen wandern durch den Separator.', zh: '电子穿过隔膜移动。', en: 'The electrons move through the separator.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { mode: 'liion', soc: 0, act: null, locked: [] },
      text: {
        de: 'Lade den Akku vollständig auf.',
        zh: '把电池完全充满。',
        en: 'Charge the battery completely.'
      },
      goal: s => s.seen.includes('soc:100'),
      done: {
        de: 'Beim Laden laufen beide Reaktionen rückwärts – erzwungen durch die Spannung des Ladegeräts (eine Elektrolyse). Die Lithium-Ionen werden wieder zwischen die Graphit-Schichten eingelagert. Weil dabei nur Lithium-Ionen ein- und ausgelagert werden und die Schichtgerüste der Elektroden erhalten bleiben, übersteht ein Akku viele hundert Ladezyklen.',
        zh: '充电时两个反应都逆向进行——由充电器的电压强制驱动（一种电解）。锂离子重新嵌入石墨层之间。由于过程中只是锂离子嵌入和脱出，电极的层状骨架保持不变，所以电池能承受数百次充放电循环。',
        en: 'On charging both reactions run backwards – forced by the voltage of the charger (an electrolysis). The lithium ions are stored between the graphite layers again. Because only lithium ions move in and out and the layered frameworks of the electrodes stay intact, a battery survives many hundreds of charging cycles.'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'liion', soc: 0.6, act: null, locked: [] },
      text: {
        de: '**Warum gerade Lithium?**\n\n• Lithium ist das leichteste Metall – pro Kilogramm lässt sich viel Energie speichern.\n• Es hat das negativste Standardpotential aller Metalle, E⁰(Li/Li⁺) = −3,04 V. Daher die hohe Zellspannung von rund 3,7 V (zum Vergleich: Alkali-Mangan-Batterie 1,5 V).\n\nWeil Lithium heftig mit Wasser reagiert und Wasser bei über 1,23 V zersetzt würde, braucht man einen wasserfreien Elektrolyten. Wird ein Akku beschädigt oder überladen, kann er sich stark erhitzen und brennen.',
        zh: '**为什么偏偏用锂？**\n\n• 锂是最轻的金属——每千克能储存很多能量。\n• 它的标准电极电势是所有金属中最负的，E⁰(Li/Li⁺) = −3.04 V。因此电池电压高达约 3.7 V（作为比较：碱性锌锰电池为 1.5 V）。\n\n由于锂与水剧烈反应，而且水在超过 1.23 V 时会被分解，所以需要无水电解质。电池受损或过充时可能剧烈发热甚至起火。',
        en: '**Why lithium?**\n\n• Lithium is the lightest metal – a lot of energy can be stored per kilogram.\n• It has the most negative standard potential of all metals, E⁰(Li/Li⁺) = −3.04 V. Hence the high cell voltage of around 3.7 V (for comparison: alkaline battery 1.5 V).\n\nBecause lithium reacts violently with water and water would be decomposed above 1.23 V, a water-free electrolyte is needed. If a battery is damaged or overcharged, it can heat up strongly and catch fire.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Teilchen wandern beim Entladen durch den Elektrolyten?', zh: '放电时哪种粒子穿过电解质移动？', en: 'Which particles move through the electrolyte on discharging?' },
          options: [{ de: 'Li⁺-Ionen vom Graphit zum LiCoO₂', zh: 'Li⁺ 离子从石墨移向 LiCoO₂', en: 'Li⁺ ions from the graphite to the LiCoO₂' }, { de: 'Elektronen vom Graphit zum LiCoO₂', zh: '电子从石墨移向 LiCoO₂', en: 'electrons from the graphite to the LiCoO₂' }, { de: 'Co³⁺-Ionen', zh: 'Co³⁺ 离子', en: 'Co³⁺ ions' }],
          answer: 0,
          explain: { de: 'Im Elektrolyten wandern Ionen, im Draht Elektronen. Der Separator lässt keine Elektronen durch – sonst gäbe es einen Kurzschluss.', zh: '在电解质中移动的是离子，在导线中移动的是电子。隔膜不让电子通过——否则就会短路。', en: 'Ions move in the electrolyte, electrons in the wire. The separator lets no electrons through – otherwise there would be a short circuit.' }
        },
        {
          q: { de: 'Was geschieht beim Entladen mit dem Cobalt im Pluspol?', zh: '放电时正极中的钴发生了什么？', en: 'What happens to the cobalt in the positive pole on discharging?' },
          options: [{ de: 'Es wird reduziert (+IV → +III).', zh: '被还原（+IV → +III）。', en: 'It is reduced (+IV → +III).' }, { de: 'Es wird oxidiert (+III → +IV).', zh: '被氧化（+III → +IV）。', en: 'It is oxidised (+III → +IV).' }, { de: 'Seine Oxidationszahl bleibt gleich.', zh: '氧化数不变。', en: 'Its oxidation number stays the same.' }],
          answer: 0,
          explain: { de: 'Am Pluspol werden Elektronen aufgenommen: CoO₂ + Li⁺ + e⁻ → LiCoO₂. Das ist eine Reduktion des Cobalts.', zh: '正极接受电子：CoO₂ + Li⁺ + e⁻ → LiCoO₂。这是钴的还原。', en: 'Electrons are taken up at the positive pole: CoO₂ + Li⁺ + e⁻ → LiCoO₂. That is a reduction of the cobalt.' }
        },
        {
          q: { de: 'Warum enthält ein Lithium-Ionen-Akku keinen wässrigen Elektrolyten?', zh: '为什么锂离子电池不用水溶液电解质？', en: 'Why does a lithium-ion battery contain no aqueous electrolyte?' },
          options: [{ de: 'Lithium reagiert mit Wasser, und Wasser würde bei der hohen Spannung zersetzt.', zh: '锂与水反应，而且水在这么高的电压下会被分解。', en: 'Lithium reacts with water, and water would be decomposed at the high voltage.' }, { de: 'Wasser leitet keine Ionen.', zh: '水不能传导离子。', en: 'Water does not conduct ions.' }, { de: 'Wasser ist zu schwer.', zh: '水太重了。', en: 'Water is too heavy.' }],
          answer: 0,
          explain: { de: 'Die Zellspannung von 3–4 V liegt weit über 1,23 V, der Zersetzungsspannung von Wasser; außerdem reagiert Lithium heftig mit Wasser.', zh: '3–4 V 的电池电压远高于水的分解电压 1.23 V；此外锂与水剧烈反应。', en: 'The cell voltage of 3–4 V is far above 1.23 V, the decomposition voltage of water; besides, lithium reacts violently with water.' }
        }
      ]
    }
  ]
});
