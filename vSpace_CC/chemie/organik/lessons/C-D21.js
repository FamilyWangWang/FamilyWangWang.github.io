/* C-D21 · Polymerisation: der Mechanismus / 聚合反应的机理 / Polymerisation: the mechanism */
Lab.lesson({
  id: 'C-D21',
  requires: [{ src: 'sims/mech3d.js', module: true }],
  sim: () => Sims.mech3d({ scheme: 'radpol', schemes: ['radpol'] }),
  steps: [
    {
      type: 'explain',
      sim: { scheme: 'radpol', f: 0, reset: true, noArrows: true, locked: ['nav', 'scheme'] },
      text: {
        de: 'Polyethen entsteht aus Tausenden Ethen-Molekülen (**Monomeren**). Damit die Reaktion startet, gibt man einen **Radikalstarter** zu, z. B. ein Peroxid R–O–O–R. Seine schwache O–O-Bindung zerfällt beim Erwärmen in zwei Radikale R–O•.\n\nIm Modell steht R• für ein solches Startradikal (als CH₃-Gruppe gezeichnet). Ein **Radikal** hat ein ungepaartes Elektron (gelber Punkt) und ist sehr reaktionsfreudig.',
        zh: '聚乙烯由成千上万个乙烯分子（**单体**）生成。为了引发反应，需要加入**自由基引发剂**，例如过氧化物 R–O–O–R。加热时它较弱的 O–O 键断裂，生成两个自由基 R–O•。\n\n模型中 R• 代表这样一个引发自由基（画成 CH₃ 基团）。**自由基**带有一个未成对电子（黄点），非常活泼。',
        en: 'Polyethene is made from thousands of ethene molecules (**monomers**). To start the reaction a **radical initiator** is added, e.g. a peroxide R–O–O–R. Its weak O–O bond breaks on warming into two radicals R–O•.\n\nIn the model R• stands for such a start radical (drawn as a CH₃ group). A **radical** has an unpaired electron (yellow dot) and is very reactive.'
      }
    },
    {
      type: 'task',
      sim: { scheme: 'radpol', f: 0, noArrows: false, locked: ['scheme'] },
      text: {
        de: 'Verfolge Kettenstart und Kettenwachstum (zwei Schritte). Achte auf die Halbpfeile: Jeder steht für **ein** Elektron.',
        zh: '跟踪链引发和链增长（两步）。注意半箭头：每个代表**一个**电子。',
        en: 'Follow chain initiation and chain growth (two steps). Watch the half-arrows: each stands for **one** electron.'
      },
      goal: s => s.seen.includes('radpol:2'),
      done: {
        de: '**Kettenstart:** Das Startradikal bildet mit einem Elektron der π-Bindung eine neue Elektronenpaarbindung. Das andere π-Elektron bleibt am zweiten C-Atom zurück – das Radikal sitzt jetzt am **Kettenende**.\n\n**Kettenwachstum:** Das Kettenende-Radikal addiert das nächste Ethen-Molekül, das Radikal wandert weiter. Dieser Schritt wiederholt sich tausendfach in Sekundenbruchteilen:\n\n<span class="formula">R–(CH₂–CH₂)ₙ• + CH₂=CH₂ → R–(CH₂–CH₂)ₙ₊₁•</span>',
        zh: '**链引发：**引发自由基与 π 键中的一个电子形成新的共价键。另一个 π 电子留在第二个 C 原子上——自由基现在位于**链端**。\n\n**链增长：**链端自由基加成下一个乙烯分子，自由基继续向前移动。这一步在瞬间重复数千次：\n\n<span class="formula">R–(CH₂–CH₂)ₙ• + CH₂=CH₂ → R–(CH₂–CH₂)ₙ₊₁•</span>',
        en: '**Chain initiation:** the start radical forms a new covalent bond with one electron of the π bond. The other π electron stays behind on the second C atom – the radical now sits at the **chain end**.\n\n**Chain growth:** the chain-end radical adds the next ethene molecule and the radical moves on. This step repeats thousands of times in a fraction of a second:\n\n<span class="formula">R–(CH₂–CH₂)ₙ• + CH₂=CH₂ → R–(CH₂–CH₂)ₙ₊₁•</span>'
      }
    },
    {
      type: 'predict',
      sim: { scheme: 'radpol', f: 2, noArrows: true, locked: ['nav', 'scheme'] },
      text: {
        de: 'Am Kettenende sitzt ein Radikal, und von rechts nähert sich ein weiteres Radikal R•. Was passiert, wenn die beiden zusammenstoßen?',
        zh: '链端有一个自由基，另一个自由基 R• 从右边靠近。两者相撞时会发生什么？',
        en: 'There is a radical at the chain end, and another radical R• is approaching from the right. What happens when the two collide?'
      },
      options: [
        { de: 'Die beiden ungepaarten Elektronen bilden eine Bindung – die Kette hört auf zu wachsen.', zh: '两个未成对电子形成一个键——链停止增长。', en: 'The two unpaired electrons form a bond – the chain stops growing.' },
        { de: 'Die Kette wächst danach doppelt so schnell weiter.', zh: '之后链以两倍的速度继续增长。', en: 'The chain then grows twice as fast.' },
        { de: 'Die Kette zerfällt wieder in Ethen-Moleküle.', zh: '链重新分解为乙烯分子。', en: 'The chain falls apart into ethene molecules again.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { scheme: 'radpol', f: 2, noArrows: false, locked: ['scheme'] },
      text: {
        de: 'Führe den letzten Schritt aus.',
        zh: '执行最后一步。',
        en: 'Carry out the last step.'
      },
      goal: s => s.seen.includes('radpol:3'),
      done: {
        de: '**Kettenabbruch:** Treffen zwei Radikale aufeinander, bilden ihre ungepaarten Elektronen eine Bindung. Es entsteht ein stabiles Molekül ohne Radikal – die Kette ist fertig.\n\nDie Kettenlänge lässt sich steuern: Gibt man **mehr Starter** zu, wachsen gleichzeitig mehr Ketten, die Radikale treffen sich öfter, und die Ketten werden **kürzer**.',
        zh: '**链终止：**两个自由基相遇时，它们的未成对电子形成一个键。生成一个不含自由基的稳定分子——这条链就完成了。\n\n链长可以控制：加入**更多引发剂**时，同时增长的链更多，自由基相遇得更频繁，链就变得**更短**。',
        en: '**Chain termination:** when two radicals meet, their unpaired electrons form a bond. A stable molecule without a radical forms – the chain is finished.\n\nThe chain length can be controlled: if **more initiator** is added, more chains grow at the same time, the radicals meet more often, and the chains become **shorter**.'
      }
    },
    {
      type: 'explain',
      sim: { scheme: 'radpol', f: 3, noArrows: false, locked: [] },
      text: {
        de: '**Drei Wege zum Kunststoff:**\n\n• **Polymerisation** (Kettenreaktion): Monomere mit C=C-Doppelbindung lagern sich aneinander, ohne dass ein Nebenprodukt entsteht. Sie kann radikalisch, kationisch (Start mit H⁺) oder anionisch verlaufen. Beispiele: Polyethen, Polypropen, PVC, Polystyrol.\n• **Polykondensation:** Monomere mit **zwei funktionellen Gruppen** verknüpfen sich unter Abspaltung kleiner Moleküle, meist Wasser. Beispiele: Polyester (PET) aus Diol + Dicarbonsäure, Polyamide (Nylon).\n• **Polyaddition:** Monomere mit zwei funktionellen Gruppen verknüpfen sich ohne Nebenprodukt, durch Wanderung eines H-Atoms. Beispiel: Polyurethane aus Diol + Diisocyanat.',
        zh: '**生成塑料的三种途径：**\n\n• **加聚反应**（链式反应）：含 C=C 双键的单体相互加成，不生成副产物。可以按自由基、阳离子（由 H⁺ 引发）或阴离子机理进行。例如：聚乙烯、聚丙烯、PVC、聚苯乙烯。\n• **缩聚反应：**含有**两个官能团**的单体相互连接，同时脱去小分子，通常是水。例如：由二元醇 + 二元羧酸生成的聚酯（PET）、聚酰胺（尼龙）。\n• **聚加成（逐步加成聚合）：**含两个官能团的单体通过一个 H 原子的转移相互连接，不生成副产物。例如：由二元醇 + 二异氰酸酯生成的聚氨酯。',
        en: '**Three routes to a plastic:**\n\n• **Polymerisation** (chain reaction): monomers with a C=C double bond add onto each other without any by-product. It can be radical, cationic (started with H⁺) or anionic. Examples: polyethene, polypropene, PVC, polystyrene.\n• **Polycondensation:** monomers with **two functional groups** link up, splitting off small molecules, usually water. Examples: polyester (PET) from diol + dicarboxylic acid, polyamides (nylon).\n• **Polyaddition:** monomers with two functional groups link up without a by-product, through the shift of an H atom. Example: polyurethanes from diol + diisocyanate.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welches Monomer kann durch radikalische Polymerisation einen Kunststoff bilden?', zh: '哪种单体能通过自由基聚合生成塑料？', en: 'Which monomer can form a plastic by radical polymerisation?' },
          options: [{ de: 'Chlorethen CH₂=CHCl', zh: '氯乙烯 CH₂=CHCl', en: 'chloroethene CH₂=CHCl' }, { de: 'Ethanol', zh: '乙醇', en: 'ethanol' }, { de: 'Ethan', zh: '乙烷', en: 'ethane' }],
          answer: 0,
          explain: { de: 'Für die Polymerisation braucht das Monomer eine C=C-Doppelbindung. Aus Chlorethen (Vinylchlorid) entsteht PVC.', zh: '加聚反应要求单体含有 C=C 双键。氯乙烯聚合生成 PVC。', en: 'Polymerisation needs a monomer with a C=C double bond. Chloroethene (vinyl chloride) gives PVC.' }
        },
        {
          q: { de: 'Wie ändert sich die mittlere Kettenlänge, wenn man doppelt so viel Radikalstarter zugibt (sonst gleiche Bedingungen)?', zh: '在其他条件不变时，加入两倍量的自由基引发剂，平均链长如何变化？', en: 'How does the average chain length change if twice as much radical initiator is added (other conditions the same)?' },
          options: [{ de: 'Sie wird kleiner.', zh: '变短。', en: 'It gets shorter.' }, { de: 'Sie wird größer.', zh: '变长。', en: 'It gets longer.' }, { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }],
          answer: 0,
          explain: { de: 'Mehr Startradikale → mehr gleichzeitig wachsende Ketten, die sich das Monomer teilen und häufiger durch Kettenabbruch enden.', zh: '引发自由基越多 → 同时增长的链越多，它们共享单体，并且更频繁地发生链终止。', en: 'More start radicals → more chains growing at once, sharing the monomer and ending more often by termination.' }
        },
        {
          q: { de: 'Worin unterscheidet sich eine Polykondensation von einer Polymerisation?', zh: '缩聚反应与加聚反应有什么区别？', en: 'How does a polycondensation differ from a polymerisation?' },
          options: [{ de: 'Bei der Polykondensation wird ein kleines Molekül wie Wasser abgespalten.', zh: '缩聚反应中会脱去水等小分子。', en: 'In a polycondensation a small molecule such as water is split off.' }, { de: 'Bei der Polykondensation braucht man Monomere mit C=C-Doppelbindung.', zh: '缩聚反应需要含 C=C 双键的单体。', en: 'A polycondensation needs monomers with a C=C double bond.' }, { de: 'Die Polykondensation verläuft immer über Radikale.', zh: '缩聚反应总是经过自由基进行。', en: 'A polycondensation always goes via radicals.' }],
          answer: 0,
          explain: { de: 'Bei der Polykondensation reagieren funktionelle Gruppen (z. B. –OH und –COOH) unter Wasserabspaltung; bei der Polymerisation wird nur die Doppelbindung geöffnet, ohne Nebenprodukt.', zh: '缩聚反应中官能团（如 –OH 和 –COOH）反应并脱水；加聚反应只是打开双键，不生成副产物。', en: 'In a polycondensation functional groups (e.g. –OH and –COOH) react with loss of water; in a polymerisation only the double bond opens, with no by-product.' }
        }
      ]
    }
  ]
});
