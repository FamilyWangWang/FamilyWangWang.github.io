/* H-C07 · Wie hart ist unser Wasser? Titration mit EDTA / 我们的水有多硬？EDTA 滴定 / How hard is our water? Titration with EDTA */
Lab.lesson({
  id: 'H-C07',
  requires: [{ src: 'sims/haerte3d.js', module: true }],
  sim: () => Sims.haerte3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { pr: 'leitung', v: 0, d: 0, reset: true, locked: ['pr', 'v', 'd'] },
      text: {
        de: '„Hartes“ Wasser enthält viele gelöste **Calcium**- und Magnesium-Ionen. Sie machen Kalkflecken im Wasserkocher und schwächen Seife.\n\nMessen kann man sie mit **EDTA**. Dieses Molekül greift ein Calcium-Ion wie eine Zange mit sechs Armen: immer **eins zu eins**. Ein Farbstoff zeigt an, wann das letzte freie Ion gefangen ist. Dann schlägt die Farbe von Weinrot nach Blau um.',
        zh: '“硬”水里溶有许多**钙离子**和镁离子。它们使水壶结垢，也使肥皂失效。\n\n用 **EDTA** 可以测出它们。这种分子像有六只手臂的钳子一样夹住一个钙离子，总是**一对一**。一种染料能指示最后一个游离的离子何时被抓住：颜色由酒红变成蓝色。',
        en: '“Hard” water contains many dissolved **calcium** and magnesium ions. They make lime stains in the kettle and weaken soap.\n\nThey can be measured with **EDTA**. This molecule grips a calcium ion like tongs with six arms: always **one to one**. A dye shows when the last free ion has been caught. Then the colour changes from wine red to blue.'
      }
    },
    {
      type: 'predict',
      sim: { pr: 'leitung', v: 0, d: 0, hide: true, reset: true, locked: ['pr', 'v', 'd'] },
      text: {
        de: 'Zwei gleich große Wasserproben: Probe A braucht 15 mL EDTA bis zum Umschlag, Probe B nur 5 mL. Was folgt daraus?',
        zh: '两份同样多的水样：A 用 15 mL EDTA 变色，B 只用 5 mL。这说明什么？',
        en: 'Two water samples of equal size: sample A needs 15 mL of EDTA until the change, sample B only 5 mL. What follows?'
      },
      options: [
        { de: 'A enthält dreimal so viele Calcium- und Magnesium-Ionen.', zh: 'A 含有的钙、镁离子是 B 的三倍。', en: 'A contains three times as many calcium and magnesium ions.' },
        { de: 'B enthält dreimal so viele.', zh: 'B 含有三倍。', en: 'B contains three times as many.' },
        { de: 'Beide enthalten gleich viele, A reagiert nur langsamer.', zh: '两者一样多，只是 A 反应慢。', en: 'Both contain the same, A only reacts more slowly.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { pr: 'leitung', v: 0, d: 0, reset: true, locked: ['pr', 'd'] },
      text: {
        de: 'Titriere 50 mL **Leitungswasser**, bis die Farbe gerade nach **Blau** umschlägt.',
        zh: '滴定 50 mL **自来水**，直到颜色刚好变成**蓝色**。',
        en: 'Titrate 50 mL of **tap water** until the colour just changes to **blue**.'
      },
      goal: s => s.pr === 'leitung' && s.v >= 15 && s.v <= 16,
      done: {
        de: '15,0 mL. Kurz vorher wird es violett: ab dort nur noch einzelne Tropfen! Die Farbe des letzten Tropfens entscheidet.',
        zh: '15.0 mL。快到时会先变紫：从那里起只能一滴一滴地加！决定结果的是最后一滴。',
        en: '15.0 mL. Shortly before, it turns violet: from there on only single drops! The last drop decides.'
      }
    },
    {
      type: 'explain',
      sim: { pr: 'leitung', v: 15, d: 0, reset: true, locked: ['pr', 'v', 'd'] },
      text: {
        de: '**Jetzt rechnen.** EDTA-Lösung: 0,010 mol/L. In 15,0 mL stecken\n\n0,010 mol/L · 0,0150 L = 0,00015 mol = **0,15 mmol**.\n\nEins zu eins gefangen: also 0,15 mmol Calcium in 50 mL Wasser. In einem Liter ist es 20-mal so viel: **3,0 mmol/L**. In Deutschland gibt man die Härte oft in °dH an: 1 mmol/L entspricht **5,6 °dH**.',
        zh: '**现在计算。** EDTA 溶液：0.010 mol/L。15.0 mL 中有\n\n0.010 mol/L × 0.0150 L = 0.00015 mol = **0.15 mmol**。\n\n一对一地抓住：所以 50 mL 水里有 0.15 mmol 钙。一升是它的 20 倍：**3.0 mmol/L**。德国常用 °dH 表示硬度：1 mmol/L 相当于 **5.6 °dH**。',
        en: '**Now calculate.** EDTA solution: 0.010 mol/L. In 15.0 mL there are\n\n0.010 mol/L · 0.0150 L = 0.00015 mol = **0.15 mmol**.\n\nCaught one to one: so 0.15 mmol of calcium in 50 mL of water. In one litre it is 20 times as much: **3.0 mmol/L**. In Germany hardness is often given in °dH: 1 mmol/L corresponds to **5.6 °dH**.'
      }
    },
    {
      type: 'task',
      sim: { pr: 'leitung', v: 15, d: 0, reset: true, locked: ['pr', 'v'] },
      text: { de: 'Wie hart ist dieses Leitungswasser in °dH?', zh: '这种自来水的硬度是多少 °dH？', en: 'How hard is this tap water in °dH?' },
      goal: s => s.d === 16.8,
      done: {
        de: '3,0 · 5,6 = 16,8 °dH. Ab 14 °dH gilt Wasser als hart. Da freut sich der Wasserkocher nicht.',
        zh: '3.0 × 5.6 = 16.8 °dH。14 °dH 以上就算硬水。水壶可不会高兴。',
        en: '3.0 · 5.6 = 16.8 °dH. Above 14 °dH water counts as hard. The kettle will not be pleased.'
      }
    },
    {
      type: 'predict',
      sim: { pr: 'gekocht', v: 0, d: 0, hide: true, reset: true, locked: ['pr', 'v', 'd'] },
      text: {
        de: 'Beim Kochen setzt sich weißer Kalk ab. Du filterst das abgekühlte Wasser und titrierst wieder 50 mL. Was erwartest du?',
        zh: '煮沸时析出白色水垢。把冷却的水过滤，再滴定 50 mL。你预计怎样？',
        en: 'On boiling, white lime settles. You filter the cooled water and titrate 50 mL again. What do you expect?'
      },
      options: [
        { de: 'mehr EDTA als vorher', zh: '需要更多 EDTA', en: 'more EDTA than before' },
        { de: 'weniger EDTA als vorher', zh: '需要更少 EDTA', en: 'less EDTA than before' },
        { de: 'genauso viel EDTA', zh: '一样多的 EDTA', en: 'just as much EDTA' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { pr: 'gekocht', v: 0, d: 0, reset: true, locked: ['d'] },
      text: {
        de: 'Titriere **abgekochtes Leitungswasser** und **Regenwasser**. Vorsicht beim Regenwasser!',
        zh: '滴定**煮沸过的自来水**和**雨水**。滴雨水时要小心！',
        en: 'Titrate **boiled tap water** and **rainwater**. Careful with the rainwater!'
      },
      goal: s => s.seen.includes('u:gekocht') && s.seen.includes('u:regen'),
      done: {
        de: '5,0 mL und 0,5 mL. Zwei Drittel der Härte verschwinden beim Kochen als Kalk. Der Rest bleibt gelöst. Regenwasser ist fast frei von Calcium.',
        zh: '5.0 mL 和 0.5 mL。煮沸时，三分之二的硬度变成水垢析出，其余仍溶在水里。雨水几乎不含钙。',
        en: '5.0 mL and 0.5 mL. Two thirds of the hardness disappear as lime on boiling. The rest stays dissolved. Rainwater is almost free of calcium.'
      }
    },
    {
      type: 'task',
      sim: { pr: 'x', v: 0, d: 0, reset: true, locked: ['pr'] },
      text: { de: '**Probe X**, 50 mL: Titriere und gib die Härte an.', zh: '**样品 X**，50 mL：滴定并给出硬度。', en: '**Sample X**, 50 mL: titrate and state the hardness.' },
      goal: s => s.seen.includes('u:x') && s.d === 11.2,
      done: {
        de: '10,0 mL, das sind 0,10 mmol in 50 mL, also 2,0 mmol/L und 11,2 °dH: mittelhart.',
        zh: '10.0 mL，即 50 mL 中有 0.10 mmol，也就是 2.0 mmol/L，11.2 °dH：中等硬度。',
        en: '10.0 mL, that is 0.10 mmol in 50 mL, so 2.0 mmol/L and 11.2 °dH: medium hard.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Du nimmst versehentlich nur 25 mL desselben Leitungswassers. Wie viel EDTA brauchst du?',
            zh: '你不小心只取了 25 mL 同样的自来水。需要多少 EDTA？',
            en: 'By mistake you take only 25 mL of the same tap water. How much EDTA do you need?'
          },
          options: [{ de: '30,0 mL', zh: '30.0 mL', en: '30.0 mL' }, { de: '7,5 mL', zh: '7.5 mL', en: '7.5 mL' }, { de: '15,0 mL', zh: '15.0 mL', en: '15.0 mL' }],
          answer: 1,
          explain: { de: 'Halbe Probe, halb so viele Ionen.', zh: '样品减半，离子也减半。', en: 'Half the sample, half as many ions.' }
        },
        {
          q: {
            de: 'Die Farbe ist längst blau, und du hast weiter zugegeben. Was wird dein Ergebnis?',
            zh: '颜色早就变蓝了，你却继续加。结果会怎样？',
            en: 'The colour has long been blue and you have kept adding. What will your result be?'
          },
          options: [{ de: 'zu groß', zh: '偏大', en: 'too large' }, { de: 'zu klein', zh: '偏小', en: 'too small' }, { de: 'immer noch richtig', zh: '仍然正确', en: 'still right' }],
          answer: 0,
          explain: {
            de: 'Überschüssiges EDTA hat kein Calcium mehr gefangen, wird aber mitgerechnet.',
            zh: '多余的 EDTA 没有抓到钙，却被算了进去。',
            en: 'Surplus EDTA has caught no more calcium but is counted in.'
          }
        },
        {
          q: {
            de: 'Warum gibt man vor der Titration einen Puffer mit pH 10 dazu?',
            zh: '滴定前为什么要加 pH 10 的缓冲液？',
            en: 'Why does one add a buffer of pH 10 before the titration?'
          },
          options: [
            { de: 'damit das Wasser weicher wird', zh: '为了让水变软', en: 'so that the water gets softer' },
            { de: 'damit die Lösung wärmer wird', zh: '为了让溶液变热', en: 'so that the solution gets warmer' },
            { de: 'damit EDTA fest bindet und der Farbstoff richtig umschlägt', zh: '使 EDTA 结合牢固，染料变色准确', en: 'so that EDTA binds firmly and the dye changes properly' }
          ],
          answer: 2,
          explain: { de: 'In saurer Lösung hält EDTA das Calcium nur schwach.', zh: '在酸性溶液中，EDTA 对钙抓得不牢。', en: 'In acidic solution EDTA holds calcium only weakly.' }
        }
      ]
    }
  ]
});
