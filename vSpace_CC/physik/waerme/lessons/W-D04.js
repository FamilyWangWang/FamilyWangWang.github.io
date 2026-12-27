/* W-D04 · Wärmekraftmaschinen / 热机 / Heat engines */
Lab.lesson({
  id: 'W-D04',
  requires: ['sims/thermodyn.js', { src: 'sims/thermodyn3d.js', module: true }],
  sim: () => Sims.thermodyn3d({ mode: 'stirling', modes: ['stirling'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'stirling', modes: ['stirling'], Th: 600, Tc: 300, reg: true, run: false, records: [], locked: ['Th', 'Tc', 'reg', 'run', 'record'] },
      text: {
        de: 'Eine [[waermekraftmaschine]] wandelt Wärme in Arbeit um – in einem [[kreisprozess]], der sich immer wiederholt. Der Heißluftmotor (Stirlingmotor) ist ein besonders übersichtliches Beispiel. Im Zylinder sind wieder 0,04 mol Luft (ideales Gas). Ein Umlauf hat vier Schritte:\n\n<ol><li>isotherme Ausdehnung bei der hohen Temperatur T_h (0,5 → 1,0 L): Das Gas nimmt Wärme auf und verrichtet Arbeit.</li><li>isochore Abkühlung auf T_k</li><li>isotherme Kompression bei T_k: Das Gas gibt Wärme ab, am Gas wird Arbeit verrichtet.</li><li>isochore Erwärmung zurück auf T_h</li></ol>Ein **Regenerator** (ein Metallgeflecht) speichert die Wärme aus Schritt 2 und gibt sie in Schritt 4 wieder ab.',
        zh: '[[waermekraftmaschine]]在不断重复的[[kreisprozess]]中把热转化为功。热气机（斯特林发动机）是一个特别清楚的例子。气缸中仍是 0.04 mol 空气（理想气体）。一个循环有四步：\n\n<ol><li>在高温 T_h 下等温膨胀（0.5 → 1.0 L）：气体吸热并对外做功。</li><li>等容冷却到 T_c</li><li>在 T_c 下等温压缩：气体放热，外界对气体做功。</li><li>等容加热回到 T_h</li></ol>**回热器**（一团金属丝网）储存第 2 步放出的热量，并在第 4 步中再把它还给气体。',
        en: 'A [[waermekraftmaschine]] turns heat into work – in a [[kreisprozess]] that repeats again and again. The hot-air (Stirling) engine is a particularly clear example. The cylinder again holds 0.04 mol of air (ideal gas). One cycle has four steps:\n\n<ol><li>isothermal expansion at the high temperature T_h (0.5 → 1.0 L): the gas takes in heat and does work.</li><li>isochoric cooling to T_c</li><li>isothermal compression at T_c: the gas gives off heat, work is done on the gas.</li><li>isochoric heating back to T_h</li></ol>A **regenerator** (a mesh of metal wire) stores the heat from step 2 and gives it back in step 4.'
      }
    },
    {
      type: 'task',
      sim: { records: [], cols: ['Th', 'Tc', 'reg', 'Wc', 'Qin', 'eta'], locked: ['Th', 'Tc', 'reg'] },
      text: {
        de: 'Starte den Motor (T_h = 600 K, T_k = 300 K, mit Regenerator). Lass ihn mindestens eine volle Umdrehung laufen und trage dann die Werte ein. W ist die Arbeit pro Umlauf (die Fläche im p-V-Diagramm), Q_zu die bei T_h aufgenommene Wärme.',
        zh: '启动发动机（T_h = 600 K，T_c = 300 K，带回热器）。让它至少运转一整圈，然后记录数值。W 是每个循环所做的功（p-V 图中围成的面积），Q_吸 是在 T_h 下吸收的热量。',
        en: 'Start the engine (T_h = 600 K, T_c = 300 K, with regenerator). Let it run for at least one full turn, then record the values. W is the work per cycle (the area in the p-V diagram), Q_in the heat taken in at T_h.'
      },
      goal: s => s.records.some(r => r.Th === 600 && r.Tc === 300 && r.reg),
      done: {
        de: 'W = 69,2 J, Q_zu = 138,3 J. Der [[wirkungsgrad]] ist\n\n<span class="formula">η = W / Q_zu = 50 %</span>\n\nDie andere Hälfte der Wärme (69,2 J) wird bei der Kompression an die kalte Seite abgegeben. Das ist kein Konstruktionsfehler – der zweite Hauptsatz verlangt es.',
        zh: 'W = 69.2 J，Q_吸 = 138.3 J。[[wirkungsgrad]]为\n\n<span class="formula">η = W / Q_吸 = 50 %</span>\n\n另一半热量（69.2 J）在压缩时放给了冷端。这不是设计上的缺陷——这是热力学第二定律所要求的。',
        en: 'W = 69.2 J, Q_in = 138.3 J. The [[wirkungsgrad]] is\n\n<span class="formula">η = W / Q_in = 50 %</span>\n\nThe other half of the heat (69.2 J) is given off to the cold side during compression. This is not a design fault – the second law requires it.'
      }
    },
    {
      type: 'predict',
      sim: { run: false, locked: ['Th', 'Tc', 'reg', 'run', 'record'] },
      text: {
        de: 'Die heiße Seite wird auf T_h = 800 K erhitzt, die kalte bleibt bei 300 K (mit Regenerator). Was passiert mit dem Wirkungsgrad?',
        zh: '把热端加热到 T_h = 800 K，冷端仍为 300 K（带回热器）。效率会怎样？',
        en: 'The hot side is heated to T_h = 800 K, the cold side stays at 300 K (with regenerator). What happens to the efficiency?'
      },
      options: [
        { de: 'Er steigt.', zh: '提高。', en: 'It rises.' },
        { de: 'Er bleibt bei 50 %.', zh: '仍为 50 %。', en: 'It stays at 50 %.' },
        { de: 'Er sinkt.', zh: '降低。', en: 'It falls.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cols: ['Th', 'Tc', 'Wc', 'Qin', 'eta', 'carnot'], locked: ['reg'] },
      text: {
        de: 'Miss den Wirkungsgrad (mit Regenerator) für **T_h = 800 K / T_k = 300 K**, **500 K / 300 K** und **600 K / 400 K**. Zum Ändern der Temperaturen den Motor anhalten.',
        zh: '测量以下情况的效率（带回热器）：**T_h = 800 K / T_c = 300 K**、**500 K / 300 K** 和 **600 K / 400 K**。要改变温度，请先停止发动机。',
        en: 'Measure the efficiency (with regenerator) for **T_h = 800 K / T_c = 300 K**, **500 K / 300 K** and **600 K / 400 K**. Stop the engine to change the temperatures.'
      },
      goal: s => [[800, 300], [500, 300], [600, 400]].every(([h, c]) => s.records.some(r => r.Th === h && r.Tc === c && r.reg)),
      done: {
        de: '62,5 %, 40 % und 33,3 %. Die letzte Tabellenzeile zeigt: Es gilt genau\n\n<span class="formula">η = 1 − T_k / T_h</span>\n\nDas ist der [[carnot_wirkungsgrad|carnotsche Wirkungsgrad]]. **Keine** Wärmekraftmaschine zwischen diesen beiden Temperaturen kann mehr erreichen (zweiter Hauptsatz). Je heißer die heiße und je kälter die kalte Seite, desto besser. 100 % ginge nur mit T_k = 0 K.',
        zh: '62.5 %、40 % 和 33.3 %。表格最后一行表明，正好有\n\n<span class="formula">η = 1 − T_c / T_h</span>\n\n这就是[[carnot_wirkungsgrad]]。在这两个温度之间工作的热机，**没有一个**能超过它（热力学第二定律）。热端越热、冷端越冷，效率越高。只有 T_c = 0 K 才能达到 100 %。',
        en: '62.5 %, 40 % and 33.3 %. The last row of the table shows that exactly\n\n<span class="formula">η = 1 − T_c / T_h</span>\n\nThis is the [[carnot_wirkungsgrad]]. **No** heat engine working between these two temperatures can do better (second law). The hotter the hot side and the colder the cold side, the better. 100 % would only be possible with T_c = 0 K.'
      }
    },
    {
      type: 'predict',
      sim: { Th: 600, Tc: 300, run: false, locked: ['Th', 'Tc', 'reg', 'run', 'record'] },
      text: {
        de: 'T_h = 600 K, T_k = 300 K. Jetzt wird der Regenerator ausgebaut: Die Wärme für Schritt 4 muss dann ebenfalls die Heizung liefern. Wie ändert sich der Wirkungsgrad?',
        zh: 'T_h = 600 K，T_c = 300 K。现在拆掉回热器：第 4 步所需的热量也必须由加热器提供。效率怎样变化？',
        en: 'T_h = 600 K, T_c = 300 K. Now the regenerator is removed: the heater then also has to supply the heat for step 4. How does the efficiency change?'
      },
      options: [
        { de: 'Er sinkt deutlich.', zh: '明显降低。', en: 'It falls considerably.' },
        { de: 'Er bleibt bei 50 %.', zh: '仍为 50 %。', en: 'It stays at 50 %.' },
        { de: 'Er steigt.', zh: '提高。', en: 'It rises.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cols: ['Th', 'Tc', 'reg', 'Wc', 'Qin', 'eta'], locked: ['Th', 'Tc'] },
      text: {
        de: 'Schalte den Regenerator aus, lass den Motor laufen und trage die Werte ein.',
        zh: '关闭回热器，让发动机运转，并记录数值。',
        en: 'Switch the regenerator off, let the engine run and record the values.'
      },
      goal: s => s.records.some(r => r.Th === 600 && r.Tc === 300 && !r.reg),
      done: {
        de: 'Die Arbeit bleibt 69,2 J, aber die Heizung muss 387,7 J liefern: η = 17,8 %. Reale Maschinen bleiben wegen solcher Verluste (und wegen Reibung) deutlich unter dem Carnot-Wirkungsgrad: Automotoren erreichen etwa 25–40 %, moderne Kraftwerke etwa 45–60 %.',
        zh: '功仍是 69.2 J，但加热器必须提供 387.7 J：η = 17.8 %。由于这类损失（以及摩擦），实际的热机远远达不到卡诺效率：汽车发动机约 25–40 %，现代发电厂约 45–60 %。',
        en: 'The work stays 69.2 J, but the heater has to supply 387.7 J: η = 17.8 %. Because of such losses (and friction), real engines stay well below the Carnot efficiency: car engines reach about 25–40 %, modern power stations about 45–60 %.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'Lässt man den Kreisprozess **rückwärts** laufen, wird Arbeit hineingesteckt und Wärme von der kalten zur warmen Seite gepumpt: So arbeiten Kühlschrank und [[waermepumpe]]. Das verletzt den zweiten Hauptsatz nicht – es geschieht ja nicht von selbst, sondern mit Arbeit.\n\n**Zusammenfassung**\n\n<ul><li>[[waermekraftmaschine]]: Kreisprozess, nimmt bei T_h Wärme auf, gibt bei T_k Wärme ab, verrichtet die Differenz als Arbeit.</li><li>[[wirkungsgrad]] η = W / Q_zu.</li><li>Obergrenze: [[carnot_wirkungsgrad]] η = 1 − T_k / T_h (Temperaturen in Kelvin).</li><li>Reale Maschinen liegen darunter (Wärmeverluste, Reibung).</li></ul>',
        zh: '如果让循环**反向**进行，就要输入功，热量从冷端被“泵”到热端：冰箱和[[waermepumpe]]就是这样工作的。这并不违背热力学第二定律——因为这不是自发进行的，而是靠做功实现的。\n\n**小结**\n\n<ul><li>[[waermekraftmaschine]]：在循环过程中，在 T_h 吸热，在 T_c 放热，两者之差转化为功。</li><li>[[wirkungsgrad]] η = W / Q_吸。</li><li>上限：[[carnot_wirkungsgrad]] η = 1 − T_c / T_h（温度用开尔文）。</li><li>实际的热机低于这个值（热损失、摩擦）。</li></ul>',
        en: 'If the cycle is run **backwards**, work is put in and heat is pumped from the cold side to the warm side: this is how a fridge and a [[waermepumpe]] work. This does not break the second law – it does not happen by itself, but with work.\n\n**Summary**\n\n<ul><li>[[waermekraftmaschine]]: a cycle that takes in heat at T_h, gives off heat at T_c and does the difference as work.</li><li>[[wirkungsgrad]] η = W / Q_in.</li><li>Upper limit: [[carnot_wirkungsgrad]] η = 1 − T_c / T_h (temperatures in kelvin).</li><li>Real engines stay below it (heat losses, friction).</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine Wärmekraftmaschine arbeitet zwischen 500 K und 300 K. Welcher Wirkungsgrad ist höchstens möglich?', zh: '一台热机在 500 K 和 300 K 之间工作。它的效率最高可能是多少？', en: 'A heat engine works between 500 K and 300 K. What is the highest possible efficiency?' },
          options: [{ de: '40 %', zh: '40 %', en: '40 %' }, { de: '60 %', zh: '60 %', en: '60 %' }, { de: '100 %', zh: '100 %', en: '100 %' }],
          answer: 0,
          explain: { de: 'η = 1 − 300 K / 500 K = 0,40.', zh: 'η = 1 − 300 K / 500 K = 0.40。', en: 'η = 1 − 300 K / 500 K = 0.40.' }
        },
        {
          q: { de: 'Warum kann keine Wärmekraftmaschine (mit T_k über 0 K) einen Wirkungsgrad von 100 % erreichen?', zh: '为什么任何热机（T_c 高于 0 K）的效率都不可能达到 100 %？', en: 'Why can no heat engine (with T_c above 0 K) reach an efficiency of 100 %?' },
          options: [{ de: 'Sie muss nach dem zweiten Hauptsatz einen Teil der Wärme an die kalte Seite abgeben.', zh: '按照热力学第二定律，它必须把一部分热量放给冷端。', en: 'By the second law it must give off part of the heat to the cold side.' }, { de: 'Weil bei jeder Maschine Energie vernichtet wird.', zh: '因为每台机器都会消灭能量。', en: 'Because every machine destroys energy.' }, { de: 'Nur wegen der Reibung – ohne Reibung wären 100 % möglich.', zh: '仅仅是因为摩擦——没有摩擦就能达到 100 %。', en: 'Only because of friction – without friction 100 % would be possible.' }],
          answer: 0,
          explain: { de: 'Nach dem zweiten Hauptsatz kann Wärme nicht vollständig in Arbeit umgewandelt werden: Ein Teil muss an das kalte Reservoir abgegeben werden. Selbst eine reibungsfreie Maschine erreicht höchstens η = 1 − T_k / T_h < 1. Vernichtet wird dabei keine Energie.', zh: '根据热力学第二定律，热量不能全部转化为功：必须有一部分传给低温热源。即使没有摩擦，热机的效率最多也只有 η = 1 − T_k / T_h < 1。在这个过程中能量并没有消失。', en: 'According to the second law, heat cannot be converted completely into work: part of it must be given off to the cold reservoir. Even a frictionless engine reaches at most η = 1 − T_k / T_h < 1. No energy is destroyed in the process.' }
        },
        {
          q: { de: 'Ein Kraftwerk arbeitet mit Dampf von 800 K; das Kühlwasser hat 300 K. Wie groß ist der Carnot-Wirkungsgrad?', zh: '一座发电厂使用 800 K 的蒸汽；冷却水为 300 K。卡诺效率是多少？', en: 'A power station works with steam at 800 K; the cooling water is at 300 K. What is the Carnot efficiency?' },
          options: [{ de: '62,5 %', zh: '62.5 %', en: '62.5 %' }, { de: '37,5 %', zh: '37.5 %', en: '37.5 %' }, { de: '27 %', zh: '27 %', en: '27 %' }],
          answer: 0,
          explain: { de: 'η = 1 − 300 / 800 = 0,625. Wirkliche Kraftwerke erreichen deutlich weniger.', zh: 'η = 1 − 300 / 800 = 0.625。实际的发电厂达到的效率要低得多。', en: 'η = 1 − 300 / 800 = 0.625. Real power stations reach considerably less.' }
        }
      ]
    }
  ]
});
