/* F-D07 · Seerosen: logistisches Wachstum / 睡莲：逻辑斯蒂增长 / Water lilies: logistic growth */
Lab.lesson({
  id: 'F-D07',
  requires: [{ src: 'sims/funk3d.js', module: true }],
  sim: () => Sims.funk3d({ mode: 'seerosen' }),
  steps: [
    {
      type: 'explain',
      sim: { t: 0, S: 80, expo: false, reset: true, locked: ['S', 'expo'] },
      text: {
        de: 'Auf einem Teich schwimmen 2 Seerosenblätter. Er hat Platz für 80. Am Anfang ist fast alles frei, und aus jedem Blatt entstehen neue.\n\nSchieb die Zeit bis t = 4 Wochen und achte auf den Zuwachs pro Woche. (Das Modell rechnet mit Durchschnittswerten, deshalb gibt es auch Kommazahlen.)',
        zh: '池塘上漂着 2 片睡莲叶，最多能容纳 80 片。开始时几乎都是空的，每片叶都会带来新叶。\n\n把时间移到 t = 4 周，注意每周的增加量。（模型计算的是平均值，所以会出现小数。）',
        en: 'Two water lily pads float on a pond. It has room for 80. At first almost everything is free, and new pads grow from every pad.\n\nMove the time to t = 4 weeks and watch the growth per week. (The model works with averages, so there are decimals too.)'
      }
    },
    {
      type: 'predict',
      sim: { t: 4, S: 80, expo: false, hide: true, locked: ['t', 'S', 'expo'] },
      text: {
        de: 'Je voller der Teich ist, desto weniger Platz finden neue Blätter. Wie geht es in diesem Modell weiter?',
        zh: '池塘越满，新叶能找到的地方越少。在这个模型里，接下来会怎样？',
        en: 'The fuller the pond, the less room new pads find. How does it go on in this model?'
      },
      options: [
        {
          de: 'Es geht immer schneller weiter, bis 80 erreicht sind, dann ist plötzlich Schluss.',
          zh: '越长越快，到 80 时突然停止。',
          en: 'It goes on faster and faster until 80 is reached, then it suddenly stops.'
        },
        {
          de: 'Das Wachstum wird nach und nach langsamer, und die Zahl nähert sich 80.',
          zh: '增长逐渐变慢，数量接近 80。',
          en: 'The growth gradually slows down, and the number approaches 80.'
        },
        { de: 'Die Zahl steigt weit über 80 und fällt dann zurück.', zh: '数量远远超过 80，然后回落。', en: 'The number rises far above 80 and then falls back.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { t: 0, S: 80, expo: false, locked: ['S'] },
      text: {
        de: 'Schalte den Vergleich mit dem unbegrenzten Wachstum ein. Vergleiche die Zahlen bei t = 4, t = 8 und t = 16.',
        zh: '打开与无限增长的比较，在 t = 4、t = 8 和 t = 16 比较两个数。',
        en: 'Switch on the comparison with unlimited growth. Compare the numbers at t = 4, t = 8 and t = 16.'
      },
      goal: s => s.seen.includes('expo') && [4, 8, 16].every(v => s.seen.includes('t:80:' + v)),
      done: {
        de: 't = 4: 12,7 gegen 14,8, fast gleich. t = 8: 46,7 gegen 109. t = 16: 79,0 gegen fast 6000.\n\nAm Anfang sieht begrenztes Wachstum aus wie exponentielles. Erst später zeigt sich die Grenze.',
        zh: 't = 4：12.7 对 14.8，几乎一样。t = 8：46.7 对 109。t = 16：79.0 对将近 6000。\n\n一开始，有限增长看起来就像指数增长，后来才显出界限。',
        en: 't = 4: 12.7 against 14.8, almost the same. t = 8: 46.7 against 109. t = 16: 79.0 against almost 6000.\n\nAt first limited growth looks like exponential growth. Only later does the limit show.'
      }
    },
    {
      type: 'explain',
      sim: { t: 4, S: 80, expo: true, locked: ['S'] },
      text: {
        de: 'Zwei Dinge bestimmen den Zuwachs: wie viele Blätter schon da sind (f) und welcher Anteil des Teichs noch frei ist (1 − f/S).\n\n<span class="formula">f′ = k · f · (1 − f/S)</span>\n\nHier ist S = 80 und k = 0,5 pro Woche. Das heißt [[log_wachstum]].',
        zh: '增加量由两件事决定：已经有多少叶片（f），以及池塘还空着多大比例（1 − f/S）。\n\n<span class="formula">f′ = k · f · (1 − f/S)</span>\n\n这里 S = 80，k = 每周 0.5。这叫[[log_wachstum]]。',
        en: 'Two things determine the growth: how many pads there already are (f) and what share of the pond is still free (1 − f/S).\n\n<span class="formula">f′ = k · f · (1 − f/S)</span>\n\nHere S = 80 and k = 0.5 per week. This is called [[log_wachstum]].'
      }
    },
    {
      type: 'predict',
      sim: { t: 4, S: 80, expo: false, hide: true, locked: ['t', 'S', 'expo'] },
      text: {
        de: 'Der Zuwachs ist proportional zu f · (1 − f/80). Bei welcher Blattzahl kommen pro Woche am meisten dazu?',
        zh: '增加量与 f · (1 − f/80) 成正比。叶片有多少时，每周增加最多？',
        en: 'The growth is proportional to f · (1 − f/80). At which number of pads is the most added per week?'
      },
      options: [
        { de: 'bei 2 Blättern, weil am meisten Platz ist', zh: '2 片时，因为空位最多', en: 'at 2 pads, because there is the most room' },
        { de: 'bei fast 80 Blättern, weil es die meisten sind', zh: '将近 80 片时，因为叶片最多', en: 'at almost 80 pads, because there are the most' },
        { de: 'bei 40 Blättern, wenn der Teich halb voll ist', zh: '40 片时，池塘半满', en: 'at 40 pads, when the pond is half full' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { t: 0, S: 80, expo: false, locked: ['expo'] },
      text: {
        de: 'Suche für 80 Blätter Platz die Woche mit dem größten Zuwachs. Stelle dann den kleineren Teich ein (40 Blätter) und suche auch dort diese Woche. Lass sie eingestellt.',
        zh: '对容量 80 的池塘，找出增加量最大的那一周。再换成小池塘（40 片），也找出这一周，并停在那里。',
        en: 'For room for 80 pads, find the week with the greatest growth. Then set the smaller pond (40 pads) and find this week there too. Leave it set.'
      },
      goal: s => s.S === 40 && s.t === 6 && s.seen.includes('t:80:7'),
      done: {
        de: 'Großer Teich: t = 7 mit 36,7 Blättern, Zuwachs 9,9. Kleiner Teich: t = 6 mit 20,6 Blättern, Zuwachs 5,0. Beide Male ist der Teich etwa halb voll. Dort hat die Kurve ihren [[wendepunkt]].',
        zh: '大池塘：t = 7，36.7 片，每周增加 9.9。小池塘：t = 6，20.6 片，增加 5.0。两次池塘都大约半满。曲线的[[wendepunkt]]就在那里。',
        en: 'Large pond: t = 7 with 36.7 pads, growth 9.9. Small pond: t = 6 with 20.6 pads, growth 5.0. Both times the pond is about half full. That is where the curve has its [[wendepunkt]].'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'f(t) = 200 / (1 + 9 · e^(−0,3t)). Wie groß ist der Bestand am Anfang?',
            zh: 'f(t) = 200 / (1 + 9 · e^(−0.3t))。开始时数量是多少？',
            en: 'f(t) = 200 / (1 + 9 · e^(−0.3t)). How large is the number at the start?'
          },
          options: [{ de: '20', zh: '20', en: '20' }, { de: '200', zh: '200', en: '200' }, { de: '22', zh: '22', en: '22' }],
          answer: 0,
          explain: { de: 'e⁰ = 1, also 200 / (1 + 9) = 20.', zh: 'e⁰ = 1，所以 200 / (1 + 9) = 20。', en: 'e⁰ = 1, so 200 / (1 + 9) = 20.' }
        },
        {
          q: {
            de: 'Bei welchem Bestand wächst f(t) = 200 / (1 + 9 · e^(−0,3t)) am schnellsten?',
            zh: 'f(t) = 200 / (1 + 9 · e^(−0.3t)) 在数量为多少时增长最快？',
            en: 'At what number does f(t) = 200 / (1 + 9 · e^(−0.3t)) grow fastest?'
          },
          options: [{ de: 'bei 200', zh: '200 时', en: 'at 200' }, { de: 'bei 100', zh: '100 时', en: 'at 100' }, { de: 'bei 20', zh: '20 时', en: 'at 20' }],
          answer: 1,
          explain: { de: 'Immer bei der Hälfte der Grenze S = 200.', zh: '总是在界限 S = 200 的一半处。', en: 'Always at half of the limit S = 200.' }
        },
        {
          q: { de: 'Welcher Vorgang passt am wenigsten zu logistischem Wachstum?', zh: '哪个过程最不符合逻辑斯蒂增长？', en: 'Which process fits logistic growth least?' },
          options: [
            { de: 'Hefe vermehrt sich in einem Glas mit begrenztem Zucker.', zh: '酵母在糖量有限的杯子里繁殖。', en: 'Yeast multiplies in a glass with limited sugar.' },
            { de: 'Ein Gerücht verbreitet sich in einer Schule.', zh: '谣言在学校里传播。', en: 'A rumour spreads in a school.' },
            { de: 'Ein radioaktiver Stoff zerfällt.', zh: '放射性物质衰变。', en: 'A radioactive substance decays.' }
          ],
          answer: 2,
          explain: { de: 'Beim Zerfall nimmt der Bestand von Anfang an ab.', zh: '衰变时数量从一开始就减少。', en: 'In decay the number falls from the very beginning.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { t: 7, S: 80, expo: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[log_wachstum]]: f′ = k · f · (1 − f/S) mit der Grenze S.</li><li>Lösung: f(t) = S / (1 + c · e^(−kt)) mit c = S/f(0) − 1.</li><li>Am Anfang fast exponentiell, am Ende nähert sich f der [[asymptote]] y = S.</li><li>Am schnellsten wächst der Bestand bei S/2.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[log_wachstum]]：f′ = k · f · (1 − f/S)，S 是界限。</li><li>解：f(t) = S / (1 + c · e^(−kt))，其中 c = S/f(0) − 1。</li><li>开始时近似指数增长，最后 f 接近[[asymptote]] y = S。</li><li>数量为 S/2 时增长最快。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[log_wachstum]]: f′ = k · f · (1 − f/S) with the limit S.</li><li>Solution: f(t) = S / (1 + c · e^(−kt)) with c = S/f(0) − 1.</li><li>Almost exponential at first; in the end f approaches the [[asymptote]] y = S.</li><li>The number grows fastest at S/2.</li></ul>'
      }
    }
  ]
});
