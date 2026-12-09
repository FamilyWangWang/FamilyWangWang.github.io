/* R-D03 · Ammoniaksynthese: das Haber-Bosch-Verfahren / 合成氨：哈伯-博施法 / Ammonia synthesis: the Haber–Bosch process */
Lab.lesson({
  id: 'R-D03',
  requires: [{ src: 'sims/haber3d.js', module: true }],
  sim: () => Sims.haber3d({ p: 100, T: 400, cat: true }),
  steps: [
    {
      type: 'explain',
      sim: { p: 10, T: 400, cat: true, hideY: true, reset: true, locked: ['p', 'T', 'cat'] },
      text: {
        de: 'Pflanzen brauchen Stickstoff, können aber den Stickstoff N₂ der Luft nicht nutzen. Seit etwa 1913 stellt man daraus mit dem **Haber-Bosch-Verfahren** Ammoniak her – den Grundstoff für fast allen Mineraldünger. Etwa die Hälfte des Stickstoffs in unserer Nahrung ist so schon einmal durch eine Fabrik gegangen.\n\n<span class="formula">N₂ + 3 H₂ ⇌ 2 NH₃   ΔH = −92 kJ/mol</span>\n\nIm Modell: Der Verdichter presst das Gasgemisch in den Reaktor. Im Kühler wird Ammoniak flüssig (Siedetemperatur −33 °C) und abgetrennt; das übrige Gas läuft zurück.',
        zh: '植物需要氮，但不能利用空气中的氮气 N₂。大约从 1913 年起，人们用**哈伯-博施法**把它转化为氨——几乎所有化肥的原料。我们食物中大约一半的氮都曾经经过这样的工厂。\n\n<span class="formula">N₂ + 3 H₂ ⇌ 2 NH₃   ΔH = −92 kJ/mol</span>\n\n模型中：压缩机把混合气体压入反应器。在冷却器中氨变为液体（沸点 −33 °C）并被分离出来；其余气体返回循环。',
        en: 'Plants need nitrogen but cannot use the nitrogen N₂ in the air. Since about 1913 it has been turned into ammonia by the **Haber–Bosch process** – the raw material for almost all mineral fertiliser. About half of the nitrogen in our food has passed through such a plant.\n\n<span class="formula">N₂ + 3 H₂ ⇌ 2 NH₃   ΔH = −92 kJ/mol</span>\n\nIn the model the compressor presses the gas mixture into the reactor. In the cooler ammonia turns liquid (boiling point −33 °C) and is separated; the rest of the gas goes back round.'
      }
    },
    {
      type: 'predict',
      sim: { p: 10, T: 400, cat: true, hideY: true, locked: ['p', 'T', 'cat'] },
      text: {
        de: 'Wie wirkt sich ein höherer Druck auf den Ammoniak-Anteil im Gleichgewicht aus?',
        zh: '提高压强对平衡时氨的含量有什么影响？',
        en: 'How does a higher pressure affect the share of ammonia at equilibrium?'
      },
      options: [
        { de: 'Er steigt – rechts stehen weniger Gasteilchen als links.', zh: '升高——右边的气体粒子比左边少。', en: 'It rises – there are fewer gas particles on the right than on the left.' },
        { de: 'Er sinkt – Druck drückt die NH₃-Moleküle auseinander.', zh: '降低——压强把 NH₃ 分子压散了。', en: 'It falls – pressure pushes the NH₃ molecules apart.' },
        { de: 'Er bleibt gleich – Druck ändert nur die Geschwindigkeit.', zh: '不变——压强只改变速率。', en: 'It stays the same – pressure only changes the rate.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { p: 10, T: 400, cat: true, hideY: 'row', locked: ['T', 'cat'] },
      text: {
        de: 'Erhöhe den Druck bei 400 °C schrittweise bis 600 bar. Beobachte die Tabelle.',
        zh: '在 400 °C 下把压强逐步提高到 600 bar。观察表格。',
        en: 'At 400 °C raise the pressure step by step to 600 bar. Watch the table.'
      },
      goal: s => s.p === 600 && s.T === 400,
      done: {
        de: 'Von 4 % bei 10 bar auf 65 % bei 600 bar: 4 Gasteilchen (1 N₂ + 3 H₂) werden zu 2 NH₃ – hoher Druck verschiebt das Gleichgewicht nach rechts.\n\nAber hoher Druck ist teuer: dickwandige Stahlbehälter, viel Energie für die Verdichter. Technisch nutzt man meist **150 bis 300 bar**.',
        zh: '从 10 bar 时的 4 % 升到 600 bar 时的 65 %：4 个气体粒子（1 个 N₂ + 3 个 H₂）变成 2 个 NH₃——高压使平衡向右移动。\n\n但高压代价很高：需要厚壁钢制容器，压缩机耗能很多。工业上通常使用 **150 到 300 bar**。',
        en: 'From 4 % at 10 bar to 65 % at 600 bar: 4 gas particles (1 N₂ + 3 H₂) become 2 NH₃ – high pressure shifts the equilibrium to the right.\n\nBut high pressure is expensive: thick-walled steel vessels, a lot of energy for the compressors. Industry mostly uses **150 to 300 bar**.'
      }
    },
    {
      type: 'predict',
      sim: { p: 300, T: 400, cat: true, hideY: true, locked: ['p', 'T', 'cat'] },
      text: {
        de: 'Die Bildung von Ammoniak ist exotherm. Bei welcher Temperatur ist der Ammoniak-Anteil im Gleichgewicht am größten?',
        zh: '生成氨的反应是放热的。在什么温度下，平衡时氨的含量最高？',
        en: 'The formation of ammonia is exothermic. At which temperature is the share of ammonia at equilibrium largest?'
      },
      options: [
        { de: 'bei 600 °C', zh: '600 °C 时', en: 'at 600 °C' },
        { de: 'bei 400 °C', zh: '400 °C 时', en: 'at 400 °C' },
        { de: 'bei 200 °C', zh: '200 °C 时', en: 'at 200 °C' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { p: 300, T: 400, cat: true, hideY: false, locked: ['p'] },
      text: {
        de: 'Stelle bei 300 bar 200 °C ein – mit Katalysator. Wie viel Ammoniak sammelt sich im Kolben?',
        zh: '在 300 bar 下把温度调到 200 °C——使用催化剂。烧瓶中收集到多少氨？',
        en: 'At 300 bar set 200 °C – with the catalyst. How much ammonia collects in the flask?'
      },
      goal: s => s.T === 200 && s.cat,
      done: {
        de: 'Im Gleichgewicht wären es 90 % – aber es kommt fast nichts an. Bei 200 °C reagieren die Moleküle so langsam, dass sich das Gleichgewicht praktisch nie einstellt; selbst der Katalysator hilft hier nicht. Die N≡N-Dreifachbindung ist sehr stabil, die [[aktivierungsenergie]] hoch.\n\nDas ist das Dilemma: **Tiefe Temperatur** gibt eine günstige Gleichgewichtslage, aber eine **zu langsame** Reaktion.',
        zh: '平衡时本应有 90 %——但几乎什么也没有得到。在 200 °C 下分子反应得太慢，平衡实际上永远建立不起来；即使有催化剂也无济于事。N≡N 三键非常稳定，[[aktivierungsenergie]]很高。\n\n这就是两难之处：**低温**使平衡位置有利，但反应**太慢**。',
        en: 'At equilibrium it would be 90 % – but almost nothing arrives. At 200 °C the molecules react so slowly that equilibrium is practically never reached; even the catalyst does not help here. The N≡N triple bond is very stable, the [[aktivierungsenergie]] high.\n\nThat is the dilemma: **low temperature** gives a favourable position of equilibrium, but a reaction that is **too slow**.'
      }
    },
    {
      type: 'task',
      sim: { p: 300, T: 200, cat: true, hideY: false, locked: [] },
      text: {
        de: 'Finde Bedingungen, unter denen im Kolben zügig Ammoniak entsteht und das Gleichgewicht trotzdem mindestens 25 % NH₃ liefert. Probiere auch, den Katalysator auszuschalten.',
        zh: '找出这样的条件：烧瓶中能较快地生成氨，同时平衡时 NH₃ 的含量至少为 25 %。也试试关掉催化剂。',
        en: 'Find conditions under which ammonia forms quickly in the flask and equilibrium still gives at least 25 % NH₃. Also try switching the catalyst off.'
      },
      goal: s => s.cat && s.T >= 400 && s.T <= 500 && s.yield >= 25 && s.seen.some(x => /:0$/.test(x)),
      done: {
        de: 'Der Kompromiss: **400 bis 500 °C** – warm genug, dass der **Eisen-Katalysator** die Reaktion schnell macht – und **150 bis 300 bar**. Ohne Katalysator reagiert Stickstoff bei diesen Temperaturen praktisch gar nicht.\n\nIn einem Durchgang durch den Reaktor entstehen nur etwa 15–20 % Ammoniak, weil das Gas nicht lange genug bleibt, um das Gleichgewicht ganz zu erreichen. Deshalb kühlt man das NH₃ heraus und führt den Rest zurück – im Kreislauf wird am Ende fast alles umgesetzt. Durch das Entfernen des Produkts kann sich das Gleichgewicht immer wieder neu einstellen.',
        zh: '折中方案：**400 到 500 °C**——足够热，使**铁催化剂**能让反应快速进行——以及 **150 到 300 bar**。没有催化剂时，氮气在这些温度下几乎完全不反应。\n\n气体每次通过反应器只生成约 15–20 % 的氨，因为气体停留的时间不足以完全达到平衡。所以要把 NH₃ 冷却分离出来，其余气体送回——通过循环，最终几乎全部转化。由于产物被不断移走，平衡可以一次又一次地重新建立。',
        en: 'The compromise: **400 to 500 °C** – warm enough for the **iron catalyst** to make the reaction fast – and **150 to 300 bar**. Without the catalyst nitrogen practically does not react at these temperatures.\n\nOne pass through the reactor gives only about 15–20 % ammonia, because the gas does not stay long enough to reach equilibrium fully. So the NH₃ is cooled out and the rest is sent back – in the loop almost everything is converted in the end. Because the product is removed, the equilibrium can keep setting up again.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum arbeitet man nicht bei 200 °C, obwohl dort der NH₃-Anteil im Gleichgewicht am größten ist?', zh: '既然 200 °C 时平衡中 NH₃ 的含量最高，为什么不在 200 °C 下生产？', en: 'Why is the process not run at 200 °C, although the NH₃ share at equilibrium is largest there?' },
          options: [{ de: 'Bei 200 °C zerfällt der Katalysator.', zh: '在 200 °C 时催化剂会分解。', en: 'The catalyst decomposes at 200 °C.' }, { de: 'Die Reaktion wäre viel zu langsam.', zh: '反应会太慢。', en: 'The reaction would be far too slow.' }, { de: 'Bei 200 °C ist Ammoniak nicht stabil.', zh: '在 200 °C 时氨不稳定。', en: 'Ammonia is not stable at 200 °C.' }],
          answer: 1,
          explain: { de: 'Die Lage des Gleichgewichts ist günstig, aber es stellt sich nicht in brauchbarer Zeit ein.', zh: '平衡位置有利，但在可用的时间内无法建立平衡。', en: 'The position of equilibrium is favourable, but it is not reached in a useful time.' }
        },
        {
          q: { de: 'Was bewirkt der Eisen-Katalysator?', zh: '铁催化剂起什么作用？', en: 'What does the iron catalyst do?' },
          options: [{ de: 'Er erhöht den NH₃-Anteil im Gleichgewicht.', zh: '它提高了平衡时 NH₃ 的含量。', en: 'It raises the NH₃ share at equilibrium.' }, { de: 'Er senkt die Reaktionsenergie ΔH.', zh: '它降低了反应热 ΔH。', en: 'It lowers the reaction energy ΔH.' }, { de: 'Das Gleichgewicht stellt sich schneller ein; seine Lage bleibt gleich.', zh: '平衡建立得更快；平衡位置不变。', en: 'Equilibrium is reached faster; its position stays the same.' }],
          answer: 2,
          explain: { de: 'Ein Katalysator beschleunigt Hin- und Rückreaktion gleichermaßen. Die Tabelle gilt mit und ohne Katalysator.', zh: '催化剂同等程度地加快正反应和逆反应。无论有无催化剂，表中的数值都适用。', en: 'A catalyst speeds up the forward and back reactions equally. The table holds with and without the catalyst.' }
        },
        {
          q: { de: 'Warum kühlt man das Gas nach dem Reaktor ab?', zh: '为什么在反应器之后要冷却气体？', en: 'Why is the gas cooled after the reactor?' },
          options: [{ de: 'Ammoniak wird flüssig und lässt sich abtrennen; N₂ und H₂ bleiben gasförmig.', zh: '氨变成液体，可以分离出来；N₂ 和 H₂ 仍为气体。', en: 'Ammonia turns liquid and can be separated; N₂ and H₂ stay gaseous.' }, { de: 'damit der Reaktor nicht schmilzt', zh: '为了不让反应器熔化', en: 'so that the reactor does not melt' }, { de: 'Kälte beschleunigt die Reaktion.', zh: '低温能加快反应。', en: 'Cold speeds up the reaction.' }],
          answer: 0,
          explain: { de: 'NH₃ siedet bei −33 °C, N₂ bei −196 °C und H₂ bei −253 °C. Unter Druck kondensiert NH₃ schon bei mäßiger Kühlung.', zh: 'NH₃ 的沸点是 −33 °C，N₂ 是 −196 °C，H₂ 是 −253 °C。在加压条件下，NH₃ 只需适度冷却就会液化。', en: 'NH₃ boils at −33 °C, N₂ at −196 °C and H₂ at −253 °C. Under pressure NH₃ condenses with only moderate cooling.' }
        }
      ]
    }
  ]
});
