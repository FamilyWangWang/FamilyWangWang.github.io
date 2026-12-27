/* M-B06 · Rollen und Flaschenzug / 滑轮与滑轮组 / Pulleys */
Lab.lesson({
  id: 'M-B06',
  requires: ['sims/pulley.js', { src: 'sims/pulley3d.js', module: true }],
  sim: () => Sims.pulley3d({ setup: 'fixed', n: 2, s: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { setup: 'fixed', n: 2, s: 0, hide: true, records: [], locked: ['setup', 'n', 's', 'record'] },
      text: {
        de: 'Mit Rollen und Seilen hebt man auf Baustellen, an Segelbooten und am Fahnenmast schwere Lasten. Rollen sind – wie Hebel – [[kraftwandler]]: Sie ändern die Richtung oder den Betrag einer Kraft.\n\nAm Stativ hängt eine [[feste_rolle]] (rot): Ihre Achse ist an der Stange befestigt. Über sie läuft ein Seil. An einem Ende hängen 2 Massestücke (G = 0,98 N), am anderen Ende zieht ein Kraftmesser nach unten.\n\nIn diesem Versuch denken wir uns Seil und Rollen **ohne Gewicht und ohne Reibung**.',
        zh: '在工地、帆船和旗杆上，人们用滑轮和绳子来提起重物。滑轮和杠杆一样，都是[[kraftwandler]]：它们能改变力的方向或大小。\n\n支架上挂着一个[[feste_rolle]]（红色）：它的轴固定在横杆上，一根绳子绕过它。绳子一端挂着 2 个钩码（G = 0.98 N），另一端用弹簧测力计向下拉。\n\n在这个实验里，我们假设绳子和滑轮**没有重量，也没有摩擦**。',
        en: 'With pulleys and ropes, heavy loads are lifted on building sites, on sailing boats and on flagpoles. Like levers, pulleys are force converters ([[kraftwandler]]): they change the direction or the size of a force.\n\nA [[feste_rolle]] (red) hangs on the stand: its axle is fixed to the bar. A rope runs over it. On one end hang 2 weights (G = 0.98 N); at the other end a spring balance pulls down.\n\nIn this experiment we imagine rope and pulleys **without weight and without friction**.'
      }
    },
    {
      type: 'predict',
      sim: { hide: true, locked: ['setup', 'n', 's', 'record'] },
      text: {
        de: 'Welche Kraft zeigt der Kraftmesser, wenn er die 2 Massestücke (0,98 N) über die feste Rolle hält?',
        zh: '弹簧测力计通过定滑轮拉住这 2 个钩码（0.98 N）时，读数是多少？',
        en: 'What force does the spring balance show when it holds the 2 weights (0.98 N) over the fixed pulley?'
      },
      options: [
        { de: '0,98 N – genauso viel wie die Last', zh: '0.98 N——和物重一样', en: '0.98 N – as much as the load' },
        { de: '0,49 N – die Hälfte', zh: '0.49 N——一半', en: '0.49 N – half' },
        { de: '1,96 N – das Doppelte', zh: '1.96 N——两倍', en: '1.96 N – double' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['setup', 'n', 'record'] },
      text: {
        de: 'Ziehe das Seil **20 cm** nach unten (Regler „Zugweg s“, oder ziehe im 3D-Bild den Kraftmesser nach unten). Wie hoch steigt die Last?',
        zh: '把绳子向下拉 **20 cm**（用“拉动距离 s”滑块，或者在 3D 画面里把测力计往下拖）。物体升高了多少？',
        en: 'Pull the rope down by **20 cm** (slider "distance s", or drag the spring balance down in the 3D view). How high does the load rise?'
      },
      goal: s => s.setup === 'fixed' && s.s === 20,
      done: {
        de: 'Die Kraft bleibt **0,98 N = G**, und die Last steigt um **20 cm** – genauso weit, wie du ziehst. Eine feste Rolle spart keine Kraft. Sie ändert nur die **Richtung**: Du ziehst bequem nach unten, die Last geht nach oben – wie beim Fahnenmast.',
        zh: '拉力仍然是 **0.98 N = G**，物体升高了 **20 cm**——和你拉的距离一样。定滑轮不省力，它只改变力的**方向**：你可以舒服地向下拉，物体就向上升——就像升旗一样。',
        en: 'The force stays **0.98 N = G**, and the load rises by **20 cm** – exactly as far as you pull. A fixed pulley saves no force. It only changes the **direction**: you pull down comfortably and the load goes up – like on a flagpole.'
      }
    },
    {
      type: 'predict',
      sim: { setup: 'loose', s: 0, hide: true, locked: ['setup', 'n', 's', 'record'] },
      text: {
        de: 'Jetzt hängt die Last an einer [[lose_rolle|losen Rolle]] (blau). Das Seil ist oben an der Stange festgeknotet, läuft unter der Rolle durch, und du ziehst das andere Ende nach **oben**. Die Last hängt also an **zwei** Seilstücken. Welche Kraft brauchst du?',
        zh: '现在物体挂在一个[[lose_rolle]]（蓝色）上。绳子一端系在横杆上，从滑轮下面绕过，你把另一端向**上**拉。所以物体由**两段**绳子吊着。需要多大的拉力？',
        en: 'Now the load hangs on a [[lose_rolle]] (blue). The rope is tied to the bar at the top, runs under the pulley, and you pull the other end **up**. So the load hangs on **two** rope sections. What force do you need?'
      },
      options: [
        { de: '0,49 N – die Hälfte', zh: '0.49 N——一半', en: '0.49 N – half' },
        { de: '0,98 N – wie bei der festen Rolle', zh: '0.98 N——和定滑轮一样', en: '0.98 N – as with the fixed pulley' },
        { de: '1,96 N – das Doppelte', zh: '1.96 N——两倍', en: '1.96 N – double' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['setup', 'n', 'record'] },
      text: {
        de: 'Ziehe das Seil **20 cm** nach oben. Beobachte die Kraft und die Hubhöhe h der Last.',
        zh: '把绳子向上拉 **20 cm**。观察拉力和物体升高的高度 h。',
        en: 'Pull the rope **20 cm** upwards. Watch the force and the lift h of the load.'
      },
      goal: s => s.setup === 'loose' && s.s === 20,
      done: {
        de: 'Nur **0,49 N** – die halbe Kraft, weil sich zwei Seilstücke die Last teilen. Aber die Last steigt nur **10 cm**, obwohl du 20 cm gezogen hast: Beide Seilstücke müssen ja um 10 cm kürzer werden.',
        zh: '只要 **0.49 N**——一半的力，因为两段绳子分担了物重。但你拉了 20 cm，物体只升高了 **10 cm**：因为两段绳子都要各缩短 10 cm。',
        en: 'Only **0.49 N** – half the force, because two rope sections share the load. But the load rises only **10 cm**, although you pulled 20 cm: both rope sections have to get 10 cm shorter.'
      }
    },
    {
      type: 'explain',
      sim: { setup: 'block2', s: 0, locked: ['setup', 'n', 's', 'record'] },
      text: {
        de: 'Nach oben ziehen ist unbequem. Deshalb kombiniert man die lose Rolle mit einer festen: Die lose Rolle halbiert die Kraft, die feste lenkt das Seil um, sodass man wieder nach **unten** zieht.\n\nSo eine Kombination aus festen und losen Rollen heißt [[flaschenzug]]. Entscheidend ist, wie viele [[tragende_seile]] es gibt (**n**): die Seilstücke, an denen die lose Rolle mit der Last hängt (im Bild orange). Das Seilstück zum Kraftmesser zählt hier **nicht** mit, denn es zieht nach unten und trägt nichts.',
        zh: '向上拉不方便。所以人们把动滑轮和定滑轮组合起来：动滑轮把力减半，定滑轮改变绳子的方向，这样又可以向**下**拉了。\n\n定滑轮和动滑轮的这种组合叫做[[flaschenzug]]。关键是[[tragende_seile]] **n**——吊着动滑轮和物体的那几段绳子（图中橙色）。连到测力计的那段绳子在这里**不算**，因为它向下拉，并不承担物重。',
        en: 'Pulling upwards is awkward. So the movable pulley is combined with a fixed one: the movable pulley halves the force, the fixed one turns the rope so you pull **down** again.\n\nSuch a combination of fixed and movable pulleys is called a [[flaschenzug]]. What matters is the number of [[tragende_seile]] **n** – the rope sections on which the movable pulley with the load hangs (orange in the picture). The section to the spring balance does **not** count here, because it pulls down and carries nothing.'
      }
    },
    {
      type: 'predict',
      sim: { setup: 'block4', n: 4, s: 0, hide: true, locked: ['setup', 'n', 's', 'record'] },
      text: {
        de: 'Dieser Flaschenzug hat 2 feste und 2 lose Rollen, die Last hat **4 tragende Seilstücke**. Es hängen 4 Massestücke daran (G = 1,96 N). Welche Zugkraft erwartest du?',
        zh: '这个滑轮组有 2 个定滑轮和 2 个动滑轮，物体由 **4 段绳子**吊着。上面挂着 4 个钩码（G = 1.96 N）。你预计拉力是多少？',
        en: 'This block and tackle has 2 fixed and 2 movable pulleys; the load has **4 supporting rope sections**. 4 weights hang on it (G = 1.96 N). What pulling force do you expect?'
      },
      options: [
        { de: '0,49 N', zh: '0.49 N', en: '0.49 N' },
        { de: '0,98 N', zh: '0.98 N', en: '0.98 N' },
        { de: '1,96 N', zh: '1.96 N', en: '1.96 N' },
        { de: '7,84 N', zh: '7.84 N', en: '7.84 N' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { records: [], locked: ['setup', 'n'] },
      text: {
        de: 'Ziehe das Seil **20 cm** nach unten und trage die Messwerte ein.',
        zh: '把绳子向下拉 **20 cm**，然后记录数据。',
        en: 'Pull the rope down by **20 cm** and record the values.'
      },
      goal: s => s.records.some(r => r.setup === 'block4' && r.s === 20),
      done: {
        de: 'F = 1,96 N : 4 = **0,49 N**, aber die Last steigt nur **h = 20 cm : 4 = 5 cm**. Allgemein gilt beim Flaschenzug mit n tragenden Seilstücken:\n\n<span class="formula">F = G / n  und  s = n · h</span>',
        zh: 'F = 1.96 N ÷ 4 = **0.49 N**，但物体只升高了 **h = 20 cm ÷ 4 = 5 cm**。一般地，对于有 n 段承重绳子的滑轮组：\n\n<span class="formula">F = G / n  且  s = n · h</span>',
        en: 'F = 1.96 N ÷ 4 = **0.49 N**, but the load rises only **h = 20 cm ÷ 4 = 5 cm**. In general, for a block and tackle with n supporting sections:\n\n<span class="formula">F = G / n  and  s = n · h</span>'
      }
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Miss nun auch mit der **festen Rolle** und der **losen Rolle** (beliebige Last, beliebiger Zugweg) und trage beide ein. Vergleiche in der Tabelle die Zeilen **F · s** und **G · h**.',
        zh: '再分别用**定滑轮**和**动滑轮**测量一次（物重和拉动距离随意），都记录下来。比较表格中 **F · s** 和 **G · h** 这两行。',
        en: 'Now measure with the **fixed pulley** and the **movable pulley** as well (any load, any distance) and record both. Compare the rows **F · s** and **G · h** in the table.'
      },
      goal: s => ['fixed', 'loose'].every(k => s.records.some(r => r.setup === k)),
      done: {
        de: 'In jeder Spalte ist **F · s = G · h**. Mit dem Flaschenzug brauchst du weniger Kraft, musst aber entsprechend länger ziehen. Das Produkt aus Kraft und Weg bleibt gleich.',
        zh: '每一列都有 **F · s = G · h**。用滑轮组可以省力，但要相应地多拉一段距离。力和距离的乘积保持不变。',
        en: 'In every column **F · s = G · h**. With the block and tackle you need less force but must pull correspondingly further. The product of force and distance stays the same.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[feste_rolle]]: ändert nur die Richtung der Kraft, F = G.</li><li>[[lose_rolle]]: halbiert die Kraft, aber man muss doppelt so weit ziehen.</li><li>[[flaschenzug]] mit **n** tragenden Seilstücken: **F = G / n** und **s = n · h**.</li><li>[[goldene_regel]]: Was man an Kraft spart, muss man an Weg zusetzen: **F · s = G · h**. Das gilt auch für den Hebel.</li></ul>\n\nEchte Flaschenzüge brauchen etwas mehr Kraft: Die losen Rollen haben selbst ein Gewicht, und es gibt Reibung.',
        zh: '**小结**\n\n<ul><li>[[feste_rolle]]：只改变力的方向，F = G。</li><li>[[lose_rolle]]：省一半力，但要多拉一倍的距离。</li><li>有 n 段承重绳子的[[flaschenzug]]：**F = G / n**，**s = n · h**。</li><li>[[goldene_regel]]：省了力，就要多走距离：**F · s = G · h**。这对杠杆也同样成立。</li></ul>\n\n真实的滑轮组需要的力稍大一些：动滑轮本身有重量，而且还有摩擦。',
        en: '**Summary**\n\n<ul><li>[[feste_rolle]]: only changes the direction of the force, F = G.</li><li>[[lose_rolle]]: halves the force, but you have to pull twice as far.</li><li>[[flaschenzug]] with n supporting rope sections: **F = G / n**, **s = n · h**.</li><li>[[goldene_regel]]: what you save in force you pay in distance: **F · s = G · h**. This also holds for the lever.</li></ul>\n\nReal pulley blocks need a little more force: the movable pulleys have their own weight, and there is friction.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Flaschenzug hat 6 tragende Seilstücke. Die Last ist 600 N. Welche Kraft braucht man (ohne Reibung, Rollen und Seil ohne Gewicht)?', zh: '一个滑轮组有 6 段承重的绳子，物重 600 N。（不计摩擦，滑轮和绳子的重力不计）需要多大的拉力？', en: 'A block and tackle has 6 supporting sections. The load is 600 N. What force is needed (no friction, pulleys and rope weightless)?' },
          options: [{ de: '100 N', zh: '100 N', en: '100 N' }, { de: '600 N', zh: '600 N', en: '600 N' }, { de: '3600 N', zh: '3600 N', en: '3600 N' }],
          answer: 0,
          explain: { de: 'Die Last verteilt sich auf alle tragenden Seilstücke: F = 600 N : 6 = 100 N.', zh: '负载分配在所有承重绳段上：F = 600 N ÷ 6 = 100 N。', en: 'The load is shared by all supporting rope sections: F = 600 N ÷ 6 = 100 N.' }
        },
        {
          q: { de: 'Mit einem Flaschenzug mit 4 tragenden Seilstücken soll eine Last 1 m hoch gehoben werden. Wie viel Seil muss man ziehen?', zh: '用有 4 段承重绳子的滑轮组把物体提高 1 m，要拉多长的绳子？', en: 'A load is to be lifted 1 m with a block and tackle with 4 supporting sections. How much rope must you pull?' },
          options: [{ de: '4 m', zh: '4 m', en: '4 m' }, { de: '1 m', zh: '1 m', en: '1 m' }, { de: '0,25 m', zh: '0.25 m', en: '0.25 m' }],
          answer: 0,
          explain: { de: 'Hebt sich die Last um 1 m, muss jedes der 4 tragenden Seilstücke um 1 m kürzer werden: 4 · 1 m = 4 m Seil. Man braucht ein Viertel der Kraft, aber den vierfachen Weg.', zh: '负载升高 1 m，4 段承重绳每段都要缩短 1 m：4 × 1 m = 4 m 绳子。省了四分之三的力，但要拉四倍的距离。', en: 'If the load rises by 1 m, each of the 4 supporting rope sections must become 1 m shorter: 4 × 1 m = 4 m of rope. You need a quarter of the force but four times the distance.' }
        },
        {
          q: { de: 'Wozu dient die Rolle oben am Fahnenmast?', zh: '旗杆顶上的滑轮有什么用？', en: 'What is the pulley at the top of a flagpole for?' },
          options: [{ de: 'Man kann die Fahne von unten nach oben ziehen – sie ändert die Richtung der Kraft.', zh: '可以在下面拉绳子把旗升上去——它改变了力的方向。', en: 'You can pull the flag up from below – it changes the direction of the force.' }, { de: 'Sie halbiert die nötige Kraft.', zh: '它让所需的力减半。', en: 'It halves the force needed.' }, { de: 'Sie macht die Fahne leichter.', zh: '它让旗子变轻。', en: 'It makes the flag lighter.' }],
          answer: 0,
          explain: { de: 'Eine feste Rolle spart keine Kraft, sie lenkt sie nur um: Man zieht unten nach unten, und die Fahne bewegt sich nach oben.', zh: '定滑轮不省力，只改变力的方向：人在下面向下拉，旗子就向上升。', en: 'A fixed pulley saves no force, it only changes its direction: you pull down at the bottom, and the flag moves up.' }
        },
        {
          q: { de: 'Was sagt die Goldene Regel der Mechanik?', zh: '“功的原理”（力学的黄金法则）说的是什么？', en: 'What does the golden rule of mechanics say?' },
          options: [{ de: 'Was man an Kraft spart, muss man an Weg zusetzen.', zh: '省力就要费距离。', en: 'What you save in force you pay in distance.' }, { de: 'Mit genug Rollen kann man Kraft und Weg gleichzeitig sparen.', zh: '只要滑轮足够多，就能既省力又省距离。', en: 'With enough pulleys you can save force and distance at the same time.' }, { de: 'Rollen machen Lasten leichter.', zh: '滑轮能让物体变轻。', en: 'Pulleys make loads lighter.' }],
          answer: 0,
          explain: { de: 'Kraft mal Weg bleibt gleich: Spart man mit Rollen, Hebeln oder schiefen Ebenen Kraft, muss man einen entsprechend längeren Weg zurücklegen. Kraft und Weg zugleich lassen sich nicht sparen.', zh: '力乘以距离保持不变：用滑轮、杠杆或斜面省了力，就要相应地多走距离。力和距离不可能同时都省。', en: 'Force times distance stays the same: if pulleys, levers or inclined planes save force, you must cover a correspondingly longer distance. You cannot save force and distance at the same time.' }
        }
      ]
    }
  ]
});
