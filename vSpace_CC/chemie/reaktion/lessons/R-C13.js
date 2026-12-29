/* R-C13 · Genau verdünnen: vom Messkolben zur Verdünnungsreihe / 精确稀释：从容量瓶到稀释系列 / Diluting exactly: from the flask to the dilution series */
Lab.lesson({
  id: 'R-C13',
  requires: [{ src: 'sims/verduennen3d.js', module: true }],
  sim: () => Sims.verduennen3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kolben', v: 10, kv: 100, art: 'auf', reset: true, locked: ['v', 'kv', 'art', 'q', 'n', 'f'] },
      text: {
        de: 'Im Labor steht eine blaue **Stammlösung** mit der [[konzentration_chem|Konzentration]] 1,0 mol/L. Für Versuche brauchst du schwächere Lösungen, und zwar **genau** bekannte.\n\nDazu gibt es zwei Geräte: Die **Pipette** misst eine kleine Portion ab. Der **Messkolben** hat am dünnen Hals eine Marke. Bis dorthin gefüllt, enthält er genau 50, 100 oder 250 mL.',
        zh: '实验室里有一瓶蓝色的**母液**，[[konzentration_chem|浓度]]为 1.0 mol/L。做实验需要更稀的溶液，而且浓度必须**精确**已知。\n\n这要用两种器具：**移液管**量取一小份液体；**容量瓶**细细的瓶颈上有一条刻度线，加到这条线，正好是 50、100 或 250 mL。',
        en: 'In the lab there is a blue **stock solution** with the [[konzentration_chem|concentration]] 1.0 mol/L. For experiments you need weaker solutions, and they must be known **exactly**.\n\nThere are two tools for this: the **pipette** measures out a small portion. The **volumetric flask** has a mark on its thin neck. Filled up to there it holds exactly 50, 100 or 250 mL.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kolben', v: 10, kv: 100, art: 'dazu', hide: true, locked: ['v', 'kv', 'art', 'q', 'n', 'f'] },
      text: {
        de: 'Du willst 0,1 mol/L herstellen. Jemand gibt zu 10 mL Stammlösung **100 mL Wasser dazu**. Was kommt heraus?',
        zh: '你想配 0.1 mol/L 的溶液。有人在 10 mL 母液里**再加 100 mL 水**。结果是什么？',
        en: 'You want to make 0.1 mol/L. Someone **adds 100 mL of water** to 10 mL of stock solution. What is the result?'
      },
      options: [
        { de: 'genau 0,1 mol/L', zh: '正好 0.1 mol/L', en: 'exactly 0.1 mol/L' },
        { de: 'etwas weniger als 0,1 mol/L', zh: '略低于 0.1 mol/L', en: 'a little less than 0.1 mol/L' },
        { de: 'etwas mehr als 0,1 mol/L', zh: '略高于 0.1 mol/L', en: 'a little more than 0.1 mol/L' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'kolben', v: 10, kv: 100, art: 'dazu', reset: true, locked: ['kv', 'v', 'q', 'n', 'f'] },
      text: {
        de: 'Zusammen sind es 110 mL, deshalb nur 0,091 mol/L. Mach es richtig: Stelle **genau 0,1 mol/L** her.',
        zh: '总共是 110 mL，所以只有 0.091 mol/L。用正确的方法配出**正好 0.1 mol/L**。',
        en: 'Together that is 110 mL, so only 0.091 mol/L. Do it correctly: make **exactly 0.1 mol/L**.'
      },
      goal: s => s.seen.includes('k:10:100:auf'),
      done: {
        de: 'Erst 10 mL Stammlösung in den Kolben, dann Wasser **bis zur Marke**. Nicht das Wasser wird abgemessen, sondern die fertige Lösung. 10 mL von 100 mL sind ein Zehntel.',
        zh: '先把 10 mL 母液放进容量瓶，再加水**到刻度线**。要量准的不是水，而是配好的溶液。100 mL 中的 10 mL 是十分之一。',
        en: 'First 10 mL of stock into the flask, then water **up to the mark**. It is not the water that is measured but the finished solution. 10 mL out of 100 mL is one tenth.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'kolben', v: 10, kv: 250, art: 'auf', reset: true, locked: ['kv', 'art', 'q', 'n', 'f'] },
      text: {
        de: 'Du brauchst **250 mL** Lösung mit **0,2 mol/L**. Wie viel Stammlösung kommt in den Kolben?',
        zh: '你需要 **250 mL**、**0.2 mol/L** 的溶液。要往容量瓶里放多少母液？',
        en: 'You need **250 mL** of solution with **0.2 mol/L**. How much stock goes into the flask?'
      },
      goal: s => s.kv === 250 && s.v === 50,
      done: {
        de: '50 mL. Rechnung: 0,2 ist ein Fünftel von 1,0, also ein Fünftel von 250 mL. Kurz: **c₁ · V₁ = c₂ · V₂**, denn beim Verdünnen kommt kein Stoff dazu und keiner geht weg.',
        zh: '50 mL。计算：0.2 是 1.0 的五分之一，所以取 250 mL 的五分之一。写成公式：**c₁ · V₁ = c₂ · V₂**，因为稀释时溶质既不增加也不减少。',
        en: '50 mL. Calculation: 0.2 is one fifth of 1.0, so one fifth of 250 mL. In short: **c₁ · V₁ = c₂ · V₂**, because during diluting no substance is added and none is lost.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'reihe', q: 2, n: 0, f: false, hide: true, reset: true, locked: ['v', 'kv', 'art', 'q', 'n', 'f'] },
      text: {
        de: 'Jetzt eine **Verdünnungsreihe**. In Glas 1 bis 5 steht gleich viel Wasser. Du gibst ebenso viel aus Glas 0 in Glas 1, mischst und gehst mit dieser Mischung weiter zu Glas 2, dann zu Glas 3. Jedes Mal halbiert sich die Konzentration. Glas 0 hat 1,0 mol/L. Was steht in Glas 3?',
        zh: '现在做**稀释系列**。1 到 5 号试管里有同样多的水。你从 0 号管取同样多的溶液加进 1 号管，混匀，再用这份混合液继续加到 2 号管，然后 3 号管。每一步浓度都减半。0 号管是 1.0 mol/L，3 号管是多少？',
        en: 'Now a **dilution series**. Tubes 1 to 5 contain equal amounts of water. You put the same amount from tube 0 into tube 1, mix, and go on with this mixture to tube 2, then to tube 3. Each time the concentration is halved. Tube 0 has 1.0 mol/L. What is in tube 3?'
      },
      options: [
        { de: '0,33 mol/L', zh: '0.33 mol/L', en: '0.33 mol/L' },
        { de: '0,167 mol/L', zh: '0.167 mol/L', en: '0.167 mol/L' },
        { de: '0,125 mol/L', zh: '0.125 mol/L', en: '0.125 mol/L' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'reihe', q: 2, n: 0, f: false, reset: true, locked: ['v', 'kv', 'art', 'q', 'f'] },
      text: {
        de: 'Führe die Reihe aus. Nach wie vielen Schritten liegt die Konzentration zum ersten Mal **unter 0,1 mol/L**? Bleib dort stehen.',
        zh: '做一做这个系列。第几步之后浓度第一次**低于 0.1 mol/L**？停在那里。',
        en: 'Carry out the series. After how many steps is the concentration **below 0.1 mol/L** for the first time? Stop there.'
      },
      goal: s => s.teil === 'reihe' && s.q === 2 && s.n === 4,
      done: {
        de: 'Nach 4 Schritten: ½ · ½ · ½ · ½ = 1/16, also rund 0,063 mol/L. Die Schritte werden **malgenommen**, nicht zusammengezählt.',
        zh: '4 步之后：½ × ½ × ½ × ½ = 1/16，约 0.063 mol/L。各步是**相乘**，不是相加。',
        en: 'After 4 steps: ½ · ½ · ½ · ½ = 1/16, so about 0.063 mol/L. The steps are **multiplied**, not added.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'reihe', q: 2, n: 0, f: false, reset: true, locked: ['v', 'kv', 'art', 'f'] },
      text: {
        de: 'Eine Lösung mit **0,001 mol/L** wird gesucht. Direkt müsste man 0,1 mL in 100 mL geben, und so wenig lässt sich kaum genau abmessen. Schaffe es mit einer Reihe.',
        zh: '需要 **0.001 mol/L** 的溶液。直接配要把 0.1 mL 加到 100 mL 里，这么少很难量准。用稀释系列来完成。',
        en: 'A solution with **0.001 mol/L** is wanted. Directly one would have to put 0.1 mL into 100 mL, and so little can hardly be measured exactly. Do it with a series.'
      },
      goal: s => s.teil === 'reihe' && s.q === 10 && s.n === 3,
      done: {
        de: 'Dreimal 1 : 10 ergibt 1 : 1000. In jedem Schritt misst man bequeme Mengen, zum Beispiel 10 mL in 100 mL. Schon nach 3 Schritten ist von der blauen Farbe fast nichts mehr zu sehen.',
        zh: '三次 1 : 10 就是 1 : 1000。每一步都量方便的体积，比如 10 mL 配成 100 mL。才 3 步，蓝色就几乎看不见了。',
        en: 'Three times 1 : 10 gives 1 : 1000. In each step one measures convenient amounts, for example 10 mL in 100 mL. After only 3 steps almost nothing of the blue colour can be seen.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'reihe', q: 2, n: 5, f: true, hide: true, reset: true, locked: ['v', 'kv', 'art', 'q', 'n', 'f'] },
      text: {
        de: 'Beim **ersten** Schritt gerät 20 % zu viel Stoff in Glas 1. Danach arbeitest du fehlerlos. Welche Gläser haben eine falsche Konzentration?',
        zh: '在**第一步**，进入 1 号管的溶质多了 20 %。之后你操作完全正确。哪些试管的浓度是错的？',
        en: 'In the **first** step 20 % too much substance gets into tube 1. After that you work without mistakes. Which tubes have a wrong concentration?'
      },
      options: [
        { de: 'nur Glas 1', zh: '只有 1 号管', en: 'only tube 1' },
        { de: 'alle Gläser von 1 bis 5', zh: '1 到 5 号全部', en: 'all tubes from 1 to 5' },
        { de: 'nur Glas 5', zh: '只有 5 号管', en: 'only tube 5' }
      ],
      answer: 1
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Wie viel Stammlösung (1,0 mol/L) brauchst du für 50 mL Lösung mit 0,1 mol/L?',
            zh: '配 50 mL、0.1 mol/L 的溶液，需要多少 1.0 mol/L 的母液？',
            en: 'How much stock solution (1.0 mol/L) do you need for 50 mL of solution with 0.1 mol/L?'
          },
          options: [{ de: '5 mL', zh: '5 mL', en: '5 mL' }, { de: '10 mL', zh: '10 mL', en: '10 mL' }, { de: '45 mL', zh: '45 mL', en: '45 mL' }],
          answer: 0,
          explain: { de: 'Ein Zehntel von 50 mL.', zh: '50 mL 的十分之一。', en: 'One tenth of 50 mL.' }
        },
        {
          q: { de: 'Zwei Schritte 1 : 10 nacheinander ergeben zusammen …', zh: '连续两步 1 : 10，合起来是……', en: 'Two steps of 1 : 10 one after the other together give …' },
          options: [{ de: '1 : 20', zh: '1 : 20', en: '1 : 20' }, { de: '1 : 100', zh: '1 : 100', en: '1 : 100' }, { de: '1 : 1000', zh: '1 : 1000', en: '1 : 1000' }],
          answer: 1,
          explain: { de: '10 · 10 = 100', zh: '10 × 10 = 100', en: '10 · 10 = 100' }
        },
        {
          q: {
            de: 'Du hast im Messkolben Wasser über die Marke hinaus gefüllt. Was tun?',
            zh: '容量瓶里的水加过了刻度线。该怎么办？',
            en: 'You have filled water above the mark in the volumetric flask. What to do?'
          },
          options: [
            { de: 'den Überschuss abgießen', zh: '把多出的倒掉', en: 'pour off the excess' },
            { de: 'etwas Stammlösung nachgeben', zh: '再补一点母液', en: 'add a little stock solution' },
            { de: 'neu ansetzen', zh: '重新配', en: 'start again' }
          ],
          answer: 2,
          explain: {
            de: 'Beim Abgießen ginge Stoff verloren. Die Konzentration wäre trotzdem falsch.',
            zh: '倒掉会损失溶质，而浓度仍然是错的。',
            en: 'Pouring off would lose substance. The concentration would still be wrong.'
          }
        }
      ]
    }
  ]
});
