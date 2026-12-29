/* H-C06 · Wie viel Säure steckt im Saft? / 果汁里有多少酸？ / How much acid is in the juice? */
Lab.lesson({
  id: 'H-C06',
  requires: [{ src: 'sims/saft3d.js', module: true }],
  sim: () => Sims.saft3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { probe: 'orange', v: 0, reset: true, locked: ['probe', 'ml', 'trop', 'neu'] },
      text: {
        de: 'Zitronensaft schmeckt sauer, Orangensaft weniger. Beide enthalten vor allem **Zitronensäure**. Wie viel genau, zeigt eine [[titration|Titration]]:\n\n- In den Kolben kommen genau **10,0 mL** Probe und ein paar Tropfen Phenolphthalein. Dieser [[indikator|Indikator]] ist in Säure farblos.\n- Aus der Bürette tropft **Natronlauge** und verbraucht die Säure.\n- Ist die Säure weg, färbt der nächste Tropfen alles **rosa**.\n\nIm echten Labor gilt: Schutzbrille auf!',
        zh: '柠檬汁很酸，橙汁没那么酸。两者的酸主要是**柠檬酸**。到底有多少，可以用[[titration|滴定]]测出来：\n\n- 锥形瓶里放正好 **10.0 mL** 样品和几滴酚酞。这种[[indikator|指示剂]]在酸里是无色的。\n- **氢氧化钠溶液**从滴定管滴下来，把酸消耗掉。\n- 酸一用完，再来一滴就全部变成**粉红色**。\n\n在真正的实验室里，一定要戴护目镜！',
        en: 'Lemon juice tastes sour, orange juice less so. Both contain mainly **citric acid**. Exactly how much is shown by a [[titration|titration]]:\n\n- Exactly **10.0 mL** of sample and a few drops of phenolphthalein go into the flask. This [[indikator|indicator]] is colourless in acid.\n- **Sodium hydroxide solution** drips from the burette and uses up the acid.\n- Once the acid is gone, the next drop turns everything **pink**.\n\nIn a real lab: goggles on!'
      }
    },
    {
      type: 'predict',
      sim: { probe: 'oxal', v: 0, hide: true, reset: true, locked: ['probe', 'ml', 'trop', 'neu'] },
      text: {
        de: 'Auf der Lauge steht „0,1 mol/L“. Dafür hat jemand festes Natriumhydroxid genau abgewogen. Die Plätzchen hatten aber vorher **Wasser aus der Luft** gezogen. Wie groß ist die Konzentration wirklich?',
        zh: '碱液瓶上写着“0.1 mol/L”。配制时有人准确称取了固体氢氧化钠，可是这些小片事先已经**从空气中吸了水**。实际浓度如何？',
        en: 'The bottle of alkali says “0.1 mol/L”. For this someone weighed out solid sodium hydroxide exactly. But the pellets had already pulled **water from the air**. What is the concentration really?'
      },
      options: [
        { de: 'kleiner als 0,1 mol/L', zh: '小于 0.1 mol/L', en: 'less than 0.1 mol/L' },
        { de: 'genau 0,1 mol/L', zh: '正好 0.1 mol/L', en: 'exactly 0.1 mol/L' },
        { de: 'größer als 0,1 mol/L', zh: '大于 0.1 mol/L', en: 'more than 0.1 mol/L' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { probe: 'oxal', v: 0, reset: true, locked: ['probe'] },
      text: {
        de: 'Ein Teil des Gewichts war Wasser. Deshalb prüft man die Lauge zuerst selbst. Im Kolben: 10,0 mL **Oxalsäure**, deren Konzentration genau bekannt ist. Bei 0,1 mol/L bräuchte man 10,0 mL Lauge.\n\nTropfe, bis die Lösung **gerade zartrosa** wird. Zu viel? Dann nimm eine neue Probe.',
        zh: '称出的重量里有一部分是水。所以要先检验碱液本身。锥形瓶里是 10.0 mL 浓度精确已知的**草酸**。如果碱液真是 0.1 mol/L，应该用掉 10.0 mL。\n\n一直滴到溶液**刚刚变成淡粉色**。滴过了？那就重新取样。',
        en: 'Part of the weight was water. That is why one first tests the alkali itself. In the flask: 10.0 mL of **oxalic acid**, whose concentration is known exactly. With 0.1 mol/L one would need 10.0 mL of alkali.\n\nAdd drops until the solution **just turns pale pink**. Too much? Then take a new sample.'
      },
      goal: s => s.seen.includes('genau:oxal'),
      done: {
        de: 'Rund **10,5 mL** statt 10,0 mL. Die Lauge ist also schwächer als auf dem Etikett: 0,1 · 10,0 : 10,5 = **0,095 mol/L**.',
        zh: '用了约 **10.5 mL**，而不是 10.0 mL。所以碱液比标签上写的稀：0.1 × 10.0 ÷ 10.5 = **0.095 mol/L**。',
        en: 'About **10.5 mL** instead of 10.0 mL. So the alkali is weaker than on the label: 0.1 · 10.0 : 10.5 = **0.095 mol/L**.'
      }
    },
    {
      type: 'explain',
      sim: { probe: 'zitrone', v: 0, reset: true, locked: ['probe', 'ml', 'trop', 'neu'] },
      text: {
        de: 'Diese Prüfung heißt **Einstellen** der Lauge. Erst jetzt lohnt sich die eigentliche Messung.\n\nZitronensaft enthält so viel Säure, dass die Bürette nicht reichen würde. Darum wird er vorher **1 : 10 verdünnt**: 10 mL Saft kommen in einen Messkolben, der auf 100 mL aufgefüllt wird. In 10,0 mL Probe steckt dann genau **1 mL Saft**.',
        zh: '这一步叫作碱液的**标定**。做完它，正式测量才有意义。\n\n柠檬汁的酸太多，一管碱液都不够用。所以先把它**稀释到 1 : 10**：取 10 mL 果汁放进容量瓶，加水到 100 mL。这样 10.0 mL 样品里正好有 **1 mL 果汁**。',
        en: 'This test is called **standardising** the alkali. Only now is the real measurement worthwhile.\n\nLemon juice contains so much acid that the burette would not be enough. So it is first **diluted 1 : 10**: 10 mL of juice go into a volumetric flask, which is filled up to 100 mL. Then 10.0 mL of sample contain exactly **1 mL of juice**.'
      }
    },
    {
      type: 'task',
      sim: { probe: 'zitrone', v: 0, reset: true, locked: ['probe'] },
      text: { de: 'Titriere den verdünnten **Zitronensaft** bis zum Endpunkt.', zh: '把稀释过的**柠檬汁**滴定到终点。', en: 'Titrate the diluted **lemon juice** to the end point.' },
      goal: s => s.seen.includes('genau:zitrone'),
      done: {
        de: 'Rund 7,9 mL. Das sind 7,9 · 0,095 = 0,75 mmol Lauge. Ein Teilchen Zitronensäure verbraucht **drei** Teilchen Lauge, also sind es 0,25 mmol Säure. Bei 192 mg je mmol macht das 48 mg in 1 mL Saft: **48 g pro Liter**!',
        zh: '约 7.9 mL，也就是 7.9 × 0.095 = 0.75 mmol 碱。一个柠檬酸分子要消耗**三**份碱，所以酸有 0.25 mmol。每 mmol 重 192 mg，1 mL 果汁里就有 48 mg：**每升 48 g**！',
        en: 'About 7.9 mL. That is 7.9 · 0.095 = 0.75 mmol of alkali. One particle of citric acid uses up **three** particles of alkali, so it is 0.25 mmol of acid. At 192 mg per mmol this makes 48 mg in 1 mL of juice: **48 g per litre**!'
      }
    },
    {
      type: 'task',
      sim: { probe: 'orange', v: 0, reset: true, locked: ['probe'] },
      text: {
        de: 'Nun 10,0 mL **Orangensaft**, unverdünnt. Er ist selbst gefärbt, achte also genau auf den Farbwechsel.',
        zh: '现在是 10.0 mL **橙汁**，没有稀释。它本身有颜色，所以要仔细看颜色的变化。',
        en: 'Now 10.0 mL of **orange juice**, undiluted. It is coloured itself, so watch the colour change closely.'
      },
      goal: s => s.seen.includes('genau:orange'),
      done: {
        de: 'Rund 15,8 mL, also 1,5 mmol Lauge und 0,5 mmol Zitronensäure in 10 mL Saft. Das sind 96 mg in 10 mL.',
        zh: '约 15.8 mL，也就是 1.5 mmol 碱，对应 10 mL 果汁中 0.5 mmol 柠檬酸，即 10 mL 中有 96 mg。',
        en: 'About 15.8 mL, so 1.5 mmol of alkali and 0.5 mmol of citric acid in 10 mL of juice. That is 96 mg in 10 mL.'
      }
    },
    {
      type: 'predict',
      sim: { probe: 'orange', v: 0, hide: true, reset: true, locked: ['probe', 'ml', 'trop', 'neu'] },
      text: {
        de: 'Verbrauch: 7,9 mL für den **1 : 10 verdünnten** Zitronensaft, 15,8 mL für den **unverdünnten** Orangensaft, jeweils 10 mL Probe. Welcher Saft enthält pro Liter mehr Säure?',
        zh: '消耗量：**稀释到 1 : 10** 的柠檬汁 7.9 mL，**未稀释**的橙汁 15.8 mL，样品都是 10 mL。哪种果汁每升含酸更多？',
        en: 'Used: 7.9 mL for the lemon juice **diluted 1 : 10**, 15.8 mL for the **undiluted** orange juice, 10 mL of sample each. Which juice contains more acid per litre?'
      },
      options: [
        { de: 'Orangensaft, doppelt so viel', zh: '橙汁，两倍', en: 'orange juice, twice as much' },
        { de: 'beide gleich viel', zh: '一样多', en: 'both the same' },
        { de: 'Zitronensaft, fünfmal so viel', zh: '柠檬汁，五倍', en: 'lemon juice, five times as much' }
      ],
      answer: 2
    },
    {
      type: 'predict',
      sim: { probe: 'zitrone', v: 9, hide: true, reset: true, locked: ['probe', 'ml', 'trop', 'neu'] },
      text: {
        de: 'Jemand titriert Saft und tropft zu weit: Die Lösung ist **kräftig pink**. Er oder sie rechnet mit dem abgelesenen Verbrauch weiter. Was passiert mit dem Ergebnis?',
        zh: '有人滴定果汁时滴过了头，溶液成了**深粉色**，却照样用读出的消耗量计算。结果会怎样？',
        en: 'Someone titrates juice and adds too much: the solution is **deep pink**. They go on calculating with the volume they read. What happens to the result?'
      },
      options: [
        { de: 'Der Säuregehalt kommt zu klein heraus.', zh: '算出的含酸量偏小。', en: 'The acid content comes out too small.' },
        { de: 'Der Säuregehalt kommt zu groß heraus.', zh: '算出的含酸量偏大。', en: 'The acid content comes out too large.' },
        { de: 'Das Ergebnis bleibt richtig.', zh: '结果仍然正确。', en: 'The result stays correct.' }
      ],
      answer: 1
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Warum stellt man die Natronlauge zuerst mit Oxalsäure ein?',
            zh: '为什么要先用草酸标定氢氧化钠溶液？',
            en: 'Why is the sodium hydroxide solution first standardised with oxalic acid?'
          },
          options: [
            { de: 'damit die Bürette sauber wird', zh: '为了把滴定管洗干净', en: 'so that the burette gets clean' },
            { de: 'um ihre wahre Konzentration zu erfahren', zh: '为了知道它的真实浓度', en: 'to find out its true concentration' },
            { de: 'damit der Saft weniger sauer wird', zh: '为了让果汁不那么酸', en: 'so that the juice becomes less sour' }
          ],
          answer: 1,
          explain: { de: 'Das Etikett stimmt bei Natronlauge selten genau.', zh: '氢氧化钠溶液的标签很少完全准确。', en: 'With sodium hydroxide the label is rarely quite right.' }
        },
        {
          q: {
            de: 'Du gibst zu den 10,0 mL Saft im Kolben noch 30 mL destilliertes Wasser, damit man die Farbe besser sieht. Der Verbrauch …',
            zh: '你往锥形瓶中的 10.0 mL 果汁里再加 30 mL 蒸馏水，让颜色更容易看清。消耗量……',
            en: 'You add another 30 mL of distilled water to the 10.0 mL of juice in the flask so that the colour is easier to see. The volume used …'
          },
          options: [
            { de: 'bleibt gleich', zh: '不变', en: 'stays the same' },
            { de: 'wird viermal so groß', zh: '变成四倍', en: 'becomes four times as large' },
            { de: 'wird kleiner', zh: '变小', en: 'gets smaller' }
          ],
          answer: 0,
          explain: { de: 'Die Menge der Säure ändert sich durch Wasser nicht.', zh: '加水不会改变酸的量。', en: 'Water does not change the amount of acid.' }
        },
        {
          q: {
            de: 'Drei Messungen ergeben 7,9 mL, 8,0 mL und 9,6 mL. Was tust du?',
            zh: '三次测量得到 7.9 mL、8.0 mL 和 9.6 mL。你怎么做？',
            en: 'Three measurements give 7.9 mL, 8.0 mL and 9.6 mL. What do you do?'
          },
          options: [
            { de: 'alle drei mitteln', zh: '三个都取平均', en: 'average all three' },
            { de: 'nur 9,6 mL nehmen', zh: '只取 9.6 mL', en: 'take only 9.6 mL' },
            { de: 'noch einmal messen und prüfen, ob 9,6 mL ein Ausreißer ist', zh: '再测一次，检查 9.6 mL 是不是异常值', en: 'measure again and check whether 9.6 mL is an outlier' }
          ],
          answer: 2,
          explain: { de: 'Zwei Werte liegen eng beieinander, der dritte weit weg.', zh: '两个值很接近，第三个差得远。', en: 'Two values lie close together, the third is far off.' }
        }
      ]
    }
  ]
});
