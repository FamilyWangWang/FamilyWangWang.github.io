/* H-C01 · Indikatoren und der pH-Wert / 指示剂和 pH 值 / Indicators and pH */
Lab.lesson({
  id: 'H-C01',
  requires: ['sims/phlab.js', { src: 'sims/phlab3d.js', module: true }],
  sim: () => Sims.phlab3d({ mode: 'house', ind: 'none' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'house', ind: 'none', inds: ['none'], sel: null, reset: true, locked: ['ind', 'pick', 'dilute'] },
      text: {
        de: 'Im Ständer stehen acht farblose bis blassgelbe Flüssigkeiten aus Labor und Haushalt. Ansehen kann man ihnen nicht, ob sie sauer oder basisch sind.\n\nDas misst der [[ph_wert]]: Er reicht von 0 bis 14. Unter 7 ist eine Lösung **sauer**, bei 7 **neutral**, über 7 **basisch** (alkalisch). Je kleiner der Wert, desto saurer. Ein [[indikator]] ist ein Farbstoff, der je nach pH-Wert seine Farbe ändert. (Die pH-Werte hier sind typische Werte; echte Proben schwanken etwas.)',
        zh: '试管架上有八种来自实验室和家庭的液体，无色或淡黄色。光看是看不出它们是酸性还是碱性的。\n\n这要用[[ph_wert]]来衡量：它的范围是 0 到 14。小于 7 是**酸性**，等于 7 是**中性**，大于 7 是**碱性**。数值越小，酸性越强。[[indikator]]是一种会随 pH 值改变颜色的染料。（这里的 pH 值是典型数值；实际样品会有些差别。）',
        en: 'The rack holds eight colourless to pale yellow liquids from the lab and the household. You cannot see whether they are acidic or basic.\n\nThat is what the [[ph_wert]] measures: it goes from 0 to 14. Below 7 a solution is **acidic**, at 7 **neutral**, above 7 **basic** (alkaline). The smaller the value, the more acidic. An [[indikator]] is a dye that changes colour with the pH. (The pH values here are typical; real samples vary a little.)'
      }
    },
    {
      type: 'task',
      sim: { inds: ['none', 'uni'], locked: ['pick', 'dilute'] },
      text: {
        de: 'Gib in alle Gläser ein paar Tropfen **Universalindikator**.',
        zh: '往所有试管里各滴几滴**通用指示剂**。',
        en: 'Add a few drops of **universal indicator** to every tube.'
      },
      goal: s => s.seen.includes('ind|uni'),
      done: {
        de: 'Von Rot über Orange, Gelb und Grün bis Blau und Violett: Universalindikator ist eine Mischung mehrerer Farbstoffe und zeigt den ganzen Bereich. Die Skala unten zeigt, welche Farbe zu welchem pH-Wert gehört.',
        zh: '从红、橙、黄、绿一直到蓝和紫：通用指示剂是几种染料的混合物，能显示整个范围。下面的标尺显示了每种颜色对应的 pH 值。',
        en: 'From red through orange, yellow and green to blue and violet: universal indicator is a mixture of several dyes and shows the whole range. The scale below shows which colour belongs to which pH.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['ind', 'dilute'] },
      text: {
        de: 'Miss mit dem pH-Meter nach: Klicke nacheinander mindestens vier verschiedene Reagenzgläser an.',
        zh: '用 pH 计核对一下：依次点击至少四支不同的试管。',
        en: 'Check with the pH meter: click at least four different test tubes one after the other.'
      },
      goal: s => s.seen.filter(x => x.startsWith('meas|')).length >= 4,
      done: {
        de: 'Sauer sind Salzsäure (1,0), Zitronensaft (2,3) und Sprudel (5,5 – durch gelöstes Kohlenstoffdioxid). Leitungswasser ist nahezu neutral (7,5). Basisch sind Natron (8,3), Seife (10), Kalkwasser (12,4) und Natronlauge (13,0).',
        zh: '酸性的有：盐酸（1.0）、柠檬汁（2.3）和含气矿泉水（5.5——因为溶有二氧化碳）。自来水接近中性（7.5）。碱性的有：小苏打溶液（8.3）、肥皂水（10）、石灰水（12.4）和氢氧化钠溶液（13.0）。',
        en: 'Acidic: hydrochloric acid (1.0), lemon juice (2.3) and sparkling water (5.5 – from dissolved carbon dioxide). Tap water is nearly neutral (7.5). Basic: baking soda (8.3), soap (10), lime water (12.4) and sodium hydroxide solution (13.0).'
      }
    },
    {
      type: 'predict',
      sim: { ind: 'none', locked: ['ind', 'pick', 'dilute'] },
      text: {
        de: 'Rotkohl heißt in manchen Gegenden „Blaukraut“ – je nachdem, ob man beim Kochen Essig oder Apfel dazugibt oder nicht. Rotkohlsaft ist nämlich selbst ein Indikator. Welche Farbe zeigt er in Zitronensaft?',
        zh: '紫甘蓝在德国有些地方叫“蓝甘蓝”——就看烹饪时有没有加醋或苹果。原来紫甘蓝汁本身就是一种指示剂。它在柠檬汁里是什么颜色？',
        en: 'In some regions of Germany red cabbage is called “blue cabbage” – depending on whether vinegar or apple is added when it is cooked. Red cabbage juice is itself an indicator. What colour does it show in lemon juice?'
      },
      options: [
        { de: 'rot', zh: '红色', en: 'red' },
        { de: 'blau', zh: '蓝色', en: 'blue' },
        { de: 'gelb', zh: '黄色', en: 'yellow' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { inds: ['none', 'uni', 'rk'], locked: ['dilute'] },
      text: {
        de: 'Nimm jetzt **Rotkohlsaft** als Indikator.',
        zh: '现在用**紫甘蓝汁**作指示剂。',
        en: 'Now use **red cabbage juice** as the indicator.'
      },
      goal: s => s.seen.includes('ind|rk'),
      done: {
        de: 'Rot im Sauren, Violett um den Neutralpunkt, Blau und Grün im Basischen, Gelb in der Natronlauge. Ohne Säure bleibt der Kohl beim Kochen violett-blau („Blaukraut“), mit Essig oder Apfel wird er rot („Rotkohl“).',
        zh: '酸性时是红色，中性附近是紫色，碱性时是蓝色和绿色，在氢氧化钠溶液里是黄色。烹饪时不加酸，紫甘蓝就是蓝紫色（“蓝甘蓝”）；加了醋或苹果就变红（“红甘蓝”）。',
        en: 'Red in acid, violet around neutral, blue and green in bases, yellow in sodium hydroxide solution. Without acid the cabbage stays violet-blue when cooked (“blue cabbage”); with vinegar or apple it turns red (“red cabbage”).'
      }
    },
    {
      type: 'explain',
      sim: { mode: 'dilute', ind: 'uni', inds: ['uni'], n: 0, sel: 0, locked: ['ind', 'dilute'] },
      text: {
        de: 'Was bedeutet die Zahl genau? Saure Lösungen enthalten Oxonium-Ionen H₃O⁺. Der pH-Wert ist der negative Zehnerlogarithmus ihrer Konzentration:\n\n<span class="formula">pH = −lg c(H₃O⁺)</span>\n\nSalzsäure mit c = 0,1 mol/L = 10⁻¹ mol/L hat also pH 1. Rechts steht jetzt ein Reagenzglas mit dieser Säure.',
        zh: '这个数字究竟是什么意思？酸性溶液中含有水合氢离子 H₃O⁺。pH 值是它的浓度取以 10 为底的对数再取负值：\n\n<span class="formula">pH = −lg c(H₃O⁺)</span>\n\n所以 c = 0.1 mol/L = 10⁻¹ mol/L 的盐酸，pH 是 1。右边现在是一支装着这种酸的试管。',
        en: 'What exactly does the number mean? Acidic solutions contain hydronium ions H₃O⁺. The pH is the negative base-10 logarithm of their concentration:\n\n<span class="formula">pH = −lg c(H₃O⁺)</span>\n\nSo hydrochloric acid with c = 0.1 mol/L = 10⁻¹ mol/L has pH 1. On the right there is now a test tube with this acid.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Man nimmt 1 mL dieser Säure und füllt mit Wasser auf 10 mL auf (Verdünnung 1 : 10). Welchen pH-Wert hat die neue Lösung?',
        zh: '取 1 mL 这种酸，加水到 10 mL（稀释 10 倍）。新溶液的 pH 是多少？',
        en: 'You take 1 mL of this acid and fill up with water to 10 mL (dilution 1 : 10). What is the pH of the new solution?'
      },
      options: [
        { de: '1,1', zh: '1.1', en: '1.1' },
        { de: '2', zh: '2', en: '2' },
        { de: '10', zh: '10', en: '10' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { reset: true, locked: ['ind'] },
      text: {
        de: 'Stelle eine Verdünnungsreihe her: Verdünne immer wieder 1 : 10, bis der pH-Wert 4 ist.',
        zh: '做一个稀释系列：一次又一次地稀释 10 倍，直到 pH 达到 4。',
        en: 'Make a dilution series: dilute 1 : 10 again and again until the pH is 4.'
      },
      goal: s => s.seen.includes('dil|3'),
      done: {
        de: 'Jede Verdünnung 1 : 10 erhöht den pH-Wert um genau 1: 0,1 → 0,01 → 0,001 → 0,0001 mol/L entspricht pH 1 → 2 → 3 → 4. Umgekehrt: Eine Lösung mit pH 2 ist zehnmal so sauer wie eine mit pH 3. Und: Verdünnen allein macht eine Säure nie basisch – ganz verdünnt nähert sich der pH-Wert der 7 nur an.',
        zh: '每稀释 10 倍，pH 正好增加 1：0.1 → 0.01 → 0.001 → 0.0001 mol/L 对应 pH 1 → 2 → 3 → 4。反过来说：pH 为 2 的溶液酸性是 pH 为 3 的十倍。还有：只靠稀释，酸永远不会变成碱性——非常稀的时候 pH 只是逐渐接近 7。',
        en: 'Every 1 : 10 dilution raises the pH by exactly 1: 0.1 → 0.01 → 0.001 → 0.0001 mol/L corresponds to pH 1 → 2 → 3 → 4. Conversely: a solution with pH 2 is ten times as acidic as one with pH 3. And: diluting alone never makes an acid basic – very dilute, the pH only approaches 7.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine Lösung hat pH 9. Wie ist sie?', zh: '某溶液 pH 为 9。它是什么性质？', en: 'A solution has pH 9. What is it like?' },
          options: [{ de: 'sauer', zh: '酸性', en: 'acidic' }, { de: 'neutral', zh: '中性', en: 'neutral' }, { de: 'basisch', zh: '碱性', en: 'basic' }],
          answer: 2,
          explain: { de: 'Über 7 ist eine Lösung basisch. Universalindikator wird blau.', zh: '大于 7 是碱性。通用指示剂会变成蓝色。', en: 'Above 7 a solution is basic. Universal indicator turns blue.' }
        },
        {
          q: { de: 'Lösung A hat pH 3, Lösung B pH 5. Wie viel höher ist c(H₃O⁺) in A?', zh: '溶液 A 的 pH 为 3，溶液 B 的 pH 为 5。A 中的 c(H₃O⁺) 是 B 的多少倍？', en: 'Solution A has pH 3, solution B pH 5. How much higher is c(H₃O⁺) in A?' },
          options: [{ de: '2-mal', zh: '2 倍', en: '2 times' }, { de: '20-mal', zh: '20 倍', en: '20 times' }, { de: '100-mal', zh: '100 倍', en: '100 times' }],
          answer: 2,
          explain: { de: 'Jede pH-Stufe ist ein Faktor 10: 10⁻³ : 10⁻⁵ = 100.', zh: '每差一个 pH 单位就是 10 倍：10⁻³ ÷ 10⁻⁵ = 100。', en: 'Every pH step is a factor of 10: 10⁻³ ÷ 10⁻⁵ = 100.' }
        },
        {
          q: { de: 'Warum färbt sich Rotkohl beim Kochen mit Essig rot?', zh: '为什么紫甘蓝加醋煮会变红？', en: 'Why does red cabbage turn red when cooked with vinegar?' },
          options: [{ de: 'Sein Farbstoff ist ein Indikator, der im Sauren rot ist.', zh: '它的色素是一种指示剂，在酸性条件下呈红色。', en: 'Its dye is an indicator that is red in acid.' }, { de: 'Essig ist ein roter Farbstoff.', zh: '醋是一种红色染料。', en: 'Vinegar is a red dye.' }, { de: 'Durch das Kochen wird der Kohl rot, egal mit welcher Zutat.', zh: '只要煮就会变红，加什么都一样。', en: 'Cooking turns the cabbage red, whatever is added.' }],
          answer: 0,
          explain: { de: 'Die Farbstoffe des Rotkohls (Anthocyane) ändern ihre Farbe mit dem pH-Wert: rot im Sauren, violett-blau um neutral.', zh: '紫甘蓝的色素（花青素）随 pH 值改变颜色：酸性时是红色，中性附近是蓝紫色。', en: 'The dyes in red cabbage (anthocyanins) change colour with the pH: red in acid, violet-blue around neutral.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'house', ind: 'uni', inds: ['none', 'uni', 'rk'], sel: null, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[ph_wert]] 0–14: unter 7 sauer, 7 neutral, über 7 basisch.</li><li>pH = −lg c(H₃O⁺): Jede Stufe ist ein Faktor 10; Verdünnen 1 : 10 erhöht den pH-Wert einer starken Säure um 1.</li><li>[[indikator]]en ändern ihre Farbe mit dem pH-Wert: Universalindikator zeigt den ganzen Bereich, Rotkohlsaft ist ein Indikator aus der Küche.</li><li>Genauer misst ein pH-Meter.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[ph_wert]] 0–14：小于 7 为酸性，7 为中性，大于 7 为碱性。</li><li>pH = −lg c(H₃O⁺)：每差一个单位就是 10 倍；把强酸稀释 10 倍，pH 增加 1。</li><li>[[indikator]]随 pH 改变颜色：通用指示剂能显示整个范围，紫甘蓝汁是厨房里的指示剂。</li><li>pH 计测得更精确。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[ph_wert]] 0–14: below 7 acidic, 7 neutral, above 7 basic.</li><li>pH = −lg c(H₃O⁺): every step is a factor of 10; diluting a strong acid 1 : 10 raises the pH by 1.</li><li>[[indikator]]s change colour with the pH: universal indicator shows the whole range, red cabbage juice is an indicator from the kitchen.</li><li>A pH meter measures more precisely.</li></ul>'
      }
    }
  ]
});
