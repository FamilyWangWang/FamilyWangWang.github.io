/* H-C02 · Neutralisation und Titration / 中和与滴定 / Neutralisation and titration */
Lab.lesson({
  id: 'H-C02',
  requires: ['sims/titration.js', { src: 'sims/titration3d.js', module: true }],
  sim: () => Sims.titration3d({ cA: 0.1 }),
  steps: [
    {
      type: 'explain',
      sim: { cA: 0.1, unknown: false, v: 0, reset: true, locked: ['add', 'refill'] },
      text: {
        de: 'Im Kolben sind 20 mL [[salzsaeure]] mit der [[konzentration_chem]] c = 0,1 mol/L. Dazu kamen ein paar Tropfen des [[indikator]]s Bromthymolblau: Er ist **gelb** in saurer Lösung, **grün** bei neutral und **blau** in basischer Lösung.\n\nIn der [[buerette]] darüber ist [[natronlauge]], ebenfalls c = 0,1 mol/L. Rechts misst ein Messgerät den [[ph_wert]]. Lauge und Säure reagieren miteinander ([[neutralisation]]):\n\n<span class="formula">H₃O⁺ + OH⁻ → 2 H₂O</span>\n\nDas [[oxonium]] der Säure und das [[hydroxid]] der Lauge werden zu Wasser.',
        zh: '烧瓶里有 20 mL [[salzsaeure]]，[[konzentration_chem]] c = 0.1 mol/L，还滴了几滴[[indikator]]溴百里酚蓝：它在酸性溶液中是**黄色**，中性时是**绿色**，碱性溶液中是**蓝色**。\n\n上面的[[buerette]]里装着[[natronlauge]]，浓度也是 c = 0.1 mol/L。右边的仪器测量[[ph_wert]]。碱和酸会互相反应（[[neutralisation]]）：\n\n<span class="formula">H₃O⁺ + OH⁻ → 2 H₂O</span>\n\n酸里的[[oxonium]]和碱里的[[hydroxid]]变成了水。',
        en: 'The flask holds 20 mL of [[salzsaeure]] with [[konzentration_chem]] c = 0.1 mol/L, plus a few drops of the [[indikator]] bromothymol blue: it is **yellow** in acidic solution, **green** when neutral and **blue** in basic solution.\n\nThe [[buerette]] above holds [[natronlauge]], also c = 0.1 mol/L. On the right a meter measures the [[ph_wert]]. Base and acid react with each other ([[neutralisation]]):\n\n<span class="formula">H₃O⁺ + OH⁻ → 2 H₂O</span>\n\nThe [[oxonium]]s of the acid and the [[hydroxid]]s of the base turn into water.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Wie viel Natronlauge muss man zugeben, bis die Lösung gerade neutral ist?',
        zh: '要加多少氢氧化钠溶液，溶液才正好呈中性？',
        en: 'How much sodium hydroxide solution must you add until the solution is just neutral?'
      },
      options: [
        { de: '10 mL', zh: '10 mL', en: '10 mL' },
        { de: '20 mL', zh: '20 mL', en: '20 mL' },
        { de: '40 mL', zh: '40 mL', en: '40 mL' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { v: 0, locked: [] },
      text: {
        de: 'Jetzt die [[titration]]: Gib Natronlauge zu, bis die Lösung **grün** wird. Am Anfang darf es schnell gehen (+ 1 mL), gegen Ende besser tropfenweise. Wenn sie blau geworden ist, warst du zu schnell – dann **Neu ansetzen**.',
        zh: '[[titration]]：往里加氢氧化钠溶液，直到溶液变成**绿色**。开始时可以快一点（+ 1 mL），快到终点时最好一滴一滴地加。如果变成了蓝色，就是加过头了——那就点**重新开始**。',
        en: '[[titration]]: add sodium hydroxide solution until the solution turns **green**. At first you can go fast (+ 1 mL), near the end better drop by drop. If it has turned blue, you were too fast – then **Start again**.'
      },
      goal: s => s.seen.includes('green'),
      done: {
        de: 'Grün bei 20,0 mL: Jetzt ist genau so viel OH⁻ zugegeben, wie H₃O⁺ da war – das ist der [[aequivalenzpunkt]]. Gleiche Konzentrationen, also gleiches Volumen.',
        zh: '在 20.0 mL 时变绿：现在加进去的 OH⁻ 正好和原来的 H₃O⁺ 一样多——这就是[[aequivalenzpunkt]]。两种溶液浓度相同，所以体积也相同。',
        en: 'Green at 20.0 mL: now exactly as much OH⁻ has been added as there was H₃O⁺ – that is the [[aequivalenzpunkt]]. Equal concentrations, so equal volumes.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['refill'] },
      text: {
        de: 'Gib jetzt weiter Lauge zu, bis 30 mL, und sieh dir die Kurve unten an.',
        zh: '现在继续加碱，一直加到 30 mL，看看下面的曲线。',
        en: 'Now keep adding base up to 30 mL and look at the curve below.'
      },
      goal: s => s.v >= 300,
      done: {
        de: 'Lange ändert sich der pH-Wert kaum (bei 19 mL erst 2,6). Dann springt er: 19,9 mL → pH 3,6; 20,0 mL → pH 7,0; 20,1 mL → pH 10,4. Ein einziger Tropfen ändert ihn um mehrere Einheiten – darum ist der Farbumschlag so scharf.',
        zh: '很长一段时间里 pH 值几乎不变（到 19 mL 时也才 2.6）。然后它突然跃升：19.9 mL → pH 3.6；20.0 mL → pH 7.0；20.1 mL → pH 10.4。一滴就能让它变好几个单位——所以颜色的变化才这么突然。',
        en: 'For a long time the pH hardly changes (only 2.6 at 19 mL). Then it jumps: 19.9 mL → pH 3.6; 20.0 mL → pH 7.0; 20.1 mL → pH 10.4. A single drop changes it by several units – that is why the colour change is so sharp.'
      }
    },
    {
      type: 'explain',
      sim: { cA: 0.08, unknown: true, v: 0, locked: ['add', 'refill'] },
      text: {
        de: 'Wozu das Ganze? Mit einer Titration bestimmt man, wie konzentriert eine Säure ist. Jetzt ist im Kolben eine Salzsäure **unbekannter** Konzentration, wieder 20 mL.\n\nAm Äquivalenzpunkt gilt: Stoffmenge der Säure = Stoffmenge der Lauge, also\n\n<span class="formula">c(Säure) · V(Säure) = c(Lauge) · V(Lauge)</span>',
        zh: '这有什么用？用滴定可以测出一种酸的浓度。现在烧瓶里是**浓度未知**的盐酸，同样是 20 mL。\n\n在化学计量点：酸的物质的量 = 碱的物质的量，所以\n\n<span class="formula">c(酸) · V(酸) = c(碱) · V(碱)</span>',
        en: 'What is it good for? A titration tells you how concentrated an acid is. Now the flask holds hydrochloric acid of **unknown** concentration, again 20 mL.\n\nAt the equivalence point: amount of acid = amount of base, so\n\n<span class="formula">c(acid) · V(acid) = c(base) · V(base)</span>'
      }
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Titriere die unbekannte Säure bis zum Farbumschlag nach Grün und lies das Volumen ab.',
        zh: '滴定这份未知的酸，直到颜色变成绿色，读出体积。',
        en: 'Titrate the unknown acid until it turns green and read off the volume.'
      },
      goal: s => s.seen.includes('green|u'),
      done: {
        de: 'Umschlag bei 16,0 mL:\n\n<span class="formula">c(Säure) = 0,1 mol/L · 16,0 mL : 20 mL = 0,08 mol/L</span>',
        zh: '在 16.0 mL 时变色：\n\n<span class="formula">c(酸) = 0.1 mol/L × 16.0 mL ÷ 20 mL = 0.08 mol/L</span>',
        en: 'Colour change at 16.0 mL:\n\n<span class="formula">c(acid) = 0.1 mol/L · 16.0 mL ÷ 20 mL = 0.08 mol/L</span>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: '10 mL Salzsäure brauchen bis zum Umschlag 25 mL Natronlauge mit c = 0,1 mol/L. Wie groß ist c(Salzsäure)?', zh: '10 mL 盐酸滴定到变色需要 25 mL 浓度 c = 0.1 mol/L 的氢氧化钠溶液。盐酸的浓度是多少？', en: '10 mL of hydrochloric acid need 25 mL of sodium hydroxide solution with c = 0.1 mol/L to change colour. What is c(hydrochloric acid)?' },
          options: [{ de: '0,04 mol/L', zh: '0.04 mol/L', en: '0.04 mol/L' }, { de: '0,25 mol/L', zh: '0.25 mol/L', en: '0.25 mol/L' }, { de: '2,5 mol/L', zh: '2.5 mol/L', en: '2.5 mol/L' }],
          answer: 1,
          explain: { de: 'c = 0,1 mol/L · 25 mL : 10 mL = 0,25 mol/L. Man braucht mehr Lauge als Säure, also ist die Säure konzentrierter als die Lauge.', zh: 'c = 0.1 mol/L × 25 mL ÷ 10 mL = 0.25 mol/L。需要的碱比酸多，所以酸比碱浓。', en: 'c = 0.1 mol/L · 25 mL ÷ 10 mL = 0.25 mol/L. You need more base than acid, so the acid is more concentrated than the base.' }
        },
        {
          q: { de: 'Welchen pH-Wert hat die Lösung genau am Äquivalenzpunkt, wenn man Salzsäure mit Natronlauge titriert (25 °C)?', zh: '用氢氧化钠溶液滴定盐酸（25 °C），正好在化学计量点时溶液的 pH 值是多少？', en: 'What is the pH exactly at the equivalence point when titrating hydrochloric acid with sodium hydroxide solution (25 °C)?' },
          options: [{ de: '0', zh: '0', en: '0' }, { de: '7', zh: '7', en: '7' }, { de: 'etwa 10', zh: '约 10', en: 'about 10' }],
          answer: 1,
          explain: { de: 'Dann ist nur noch Wasser mit gelöstem Kochsalz da, weder H₃O⁺ noch OH⁻ im Überschuss: pH 7.', zh: '这时只剩下溶有食盐的水，H₃O⁺ 和 OH⁻ 都没有剩余：pH 7。', en: 'Then there is only water with dissolved salt, neither H₃O⁺ nor OH⁻ in excess: pH 7.' }
        },
        {
          q: { de: 'Warum gibt man die Lauge kurz vor dem Umschlag nur noch tropfenweise zu?', zh: '为什么快到变色时只能一滴一滴地加碱？', en: 'Why do you add the base only drop by drop just before the colour change?' },
          options: [{ de: 'Weil die Lauge dort langsamer reagiert.', zh: '因为碱在那时反应得更慢。', en: 'Because the base reacts more slowly there.' }, { de: 'Weil der pH-Wert dort steil springt: schon ein Tropfen ändert ihn um mehrere Einheiten.', zh: '因为 pH 值在那里急剧跃升：一滴就能让它变好几个单位。', en: 'Because the pH jumps steeply there: a single drop changes it by several units.' }, { de: 'Weil sonst der Kolben überläuft.', zh: '因为不然烧瓶会溢出来。', en: 'Because otherwise the flask overflows.' }],
          answer: 1,
          explain: { de: 'Zwischen 19,9 mL und 20,1 mL steigt der pH-Wert von 3,6 auf 10,4. Mit 1-mL-Schritten würde man den Umschlag leicht überfahren.', zh: '在 19.9 mL 到 20.1 mL 之间，pH 值从 3.6 升到 10.4。如果每次加 1 mL，很容易就加过头。', en: 'Between 19.9 mL and 20.1 mL the pH rises from 3.6 to 10.4. With 1 mL steps you would easily overshoot the change.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { cA: 0.1, unknown: false, v: 0, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[neutralisation]]: H₃O⁺ + OH⁻ → 2 H₂O.</li><li>Bei der [[titration]] gibt man Lauge bekannter Konzentration aus der [[buerette]] zu, bis der [[indikator]] umschlägt.</li><li>Am [[aequivalenzpunkt]] sind die Stoffmengen gleich: c(Säure) · V(Säure) = c(Lauge) · V(Lauge). Bei Salzsäure und Natronlauge ist der pH-Wert dort 7.</li><li>In der Nähe des Äquivalenzpunkts springt der pH-Wert steil – deshalb tropfenweise titrieren.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[neutralisation]]：H₃O⁺ + OH⁻ → 2 H₂O。</li><li>[[titration]]时，从[[buerette]]里加入已知浓度的碱，直到[[indikator]]变色。</li><li>在[[aequivalenzpunkt]]，物质的量相等：c(酸) · V(酸) = c(碱) · V(碱)。盐酸和氢氧化钠溶液在这一点的 pH 值是 7。</li><li>在化学计量点附近 pH 值急剧跃升——所以要一滴一滴地滴定。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[neutralisation]]: H₃O⁺ + OH⁻ → 2 H₂O.</li><li>In a [[titration]] you add base of known concentration from the [[buerette]] until the [[indikator]] changes colour.</li><li>At the [[aequivalenzpunkt]] the amounts are equal: c(acid) · V(acid) = c(base) · V(base). For hydrochloric acid and sodium hydroxide solution the pH there is 7.</li><li>Near the equivalence point the pH jumps steeply – so titrate drop by drop.</li></ul>'
      }
    }
  ]
});
