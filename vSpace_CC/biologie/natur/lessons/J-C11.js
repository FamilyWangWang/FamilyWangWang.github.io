/* J-C11 · Bläschen zählen: Wovon hängt die Photosynthese ab? / 数气泡：光合作用取决于什么？ / Counting bubbles: what does photosynthesis depend on? */
Lab.lesson({
  id: 'J-C11',
  requires: [{ src: 'sims/wasserpest3d.js', module: true }],
  sim: () => Sims.wasserpest3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { r: 20, lampe: true, w: 'leit', achse: 'r', reset: true, locked: ['r', 'w', 'achse'] },
      text: {
        de: 'Ein frisch geschnittener Zweig **Wasserpest** steht kopfüber im Wasser. Im Licht steigen aus der Schnittstelle Bläschen auf, vor allem Sauerstoff aus der Photosynthese.\n\nZählt man die Bläschen pro Minute, hat man ein einfaches Maß für das **Tempo** der Photosynthese. Schalte die Lampe aus und wieder ein.',
        zh: '一枝刚剪下的**伊乐藻**倒插在水里。有光时，切口处冒出气泡，主要是光合作用产生的氧气。\n\n数一数每分钟的气泡，就能简单地表示光合作用的**快慢**。把灯关掉再打开试试。',
        en: 'A freshly cut sprig of **waterweed** stands upside down in the water. In the light bubbles rise from the cut end, mostly oxygen from photosynthesis.\n\nCounting the bubbles per minute gives a simple measure of the **pace** of photosynthesis. Switch the lamp off and on again.'
      }
    },
    {
      type: 'predict',
      sim: { r: 40, lampe: true, w: 'leit', achse: 'r', hide: true, reset: true, locked: ['r', 'lampe', 'w', 'achse'] },
      text: {
        de: 'Du rückst die Lampe von 40 cm auf 20 cm heran. Wie viel **Licht** trifft die Pflanze dann ungefähr?',
        zh: '把灯从 40 cm 移近到 20 cm。照到植物上的**光**大约变成多少？',
        en: 'You move the lamp from 40 cm to 20 cm. About how much **light** then hits the plant?'
      },
      options: [
        { de: 'doppelt so viel', zh: '2 倍', en: 'twice as much' },
        { de: 'viermal so viel', zh: '4 倍', en: 'four times as much' },
        { de: 'gleich viel', zh: '一样多', en: 'the same' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { r: 40, lampe: true, w: 'leit', achse: 'r', reset: true, locked: ['lampe', 'w', 'achse'] },
      text: { de: 'Zähle die Bläschen bei **allen fünf** Abständen.', zh: '在**五个**距离上都数一数气泡。', en: 'Count the bubbles at **all five** distances.' },
      goal: s => [10, 14, 20, 28, 40].every(r => s.seen.includes('leit:' + r)),
      done: {
        de: '5, 9, 14, 19 und 23 Bläschen pro Minute. Je näher, desto mehr. Aber der Zuwachs wird immer kleiner, obwohl das Licht jedes Mal etwa doppelt so stark wird.',
        zh: '每分钟 5、9、14、19、23 个气泡。越近越多。但是增加得越来越少，尽管光每次大约增强一倍。',
        en: '5, 9, 14, 19 and 23 bubbles per minute. The closer, the more. But the increase gets smaller and smaller, although the light about doubles each time.'
      }
    },
    {
      type: 'task',
      sim: { r: 10, lampe: true, w: 'leit', achse: 'r', reset: true, seen: ['leit:10', 'leit:14', 'leit:20', 'leit:28', 'leit:40'], locked: ['r', 'lampe', 'w'] },
      text: {
        de: 'Trage die Bläschen statt gegen den Abstand gegen die **Lichtstärke** auf.',
        zh: '把横轴由距离改成**光照强度**。',
        en: 'Plot the bubbles against **light intensity** instead of distance.'
      },
      goal: s => s.achse === 'I',
      done: {
        de: 'Jetzt sieht man es besser: Die Kurve steigt erst steil und biegt dann ab. Viel Licht allein hilft irgendwann nicht mehr. Etwas anderes **begrenzt** die Pflanze.',
        zh: '现在看得更清楚：曲线先陡后弯。光很强时，再加光也没多大用，别的东西**限制**了植物。',
        en: 'Now one sees it better: the curve first rises steeply and then bends. At some point much light alone no longer helps. Something else **limits** the plant.'
      }
    },
    {
      type: 'predict',
      sim: { r: 10, lampe: true, w: 'leit', achse: 'I', hide: true, reset: true, locked: ['r', 'lampe', 'w', 'achse'] },
      text: {
        de: 'Die Lampe steht bei 10 cm, es ist hell und die Temperatur passt. Was bringt jetzt am meisten?',
        zh: '灯在 10 cm 处，光很强，温度也合适。现在加什么最有用？',
        en: 'The lamp is at 10 cm, it is bright and the temperature is right. What helps most now?'
      },
      options: [
        { de: 'mehr Kohlendioxid im Wasser', zh: '水里多些二氧化碳', en: 'more carbon dioxide in the water' },
        { de: 'mehr Sauerstoff im Wasser', zh: '水里多些氧气', en: 'more oxygen in the water' },
        { de: 'ein größeres Glas', zh: '换一只大杯子', en: 'a bigger glass' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { r: 10, lampe: true, w: 'leit', achse: 'I', reset: true, locked: ['r', 'lampe', 'achse'] },
      text: {
        de: 'Vergleiche bei 10 cm **alle drei** Wassersorten. Abkochen treibt Kohlendioxid aus, Natron liefert welches.',
        zh: '在 10 cm 处比较**三种**水。煮沸会赶走二氧化碳，小苏打则提供二氧化碳。',
        en: 'At 10 cm compare **all three** kinds of water. Boiling drives carbon dioxide out, baking soda supplies some.'
      },
      goal: s => ['koch', 'leit', 'co2'].every(w => s.seen.includes(w + ':10')),
      done: {
        de: '3, 23 und 46 Bläschen pro Minute. Bei gleichem Licht entscheidet das **Kohlendioxid**. Der Stoff oder Umstand, der am knappsten ist, bestimmt das Tempo: der **begrenzende Faktor**.',
        zh: '每分钟 3、23、46 个。光一样时，决定快慢的是**二氧化碳**。最缺的那个因素决定速度，叫作**限制因子**。',
        en: '3, 23 and 46 bubbles per minute. With equal light it is the **carbon dioxide** that decides. Whatever is scarcest sets the pace: the **limiting factor**.'
      }
    },
    {
      type: 'task',
      sim: { r: 10, lampe: true, w: 'koch', achse: 'I', reset: true, locked: ['w', 'achse'] },
      text: {
        de: 'Gegenprobe im **abgekochten** Wasser: Zähle bei 10 cm, bei 20 cm und mit ausgeschalteter Lampe.',
        zh: '在**煮沸过的**水里反过来检验：分别在 10 cm、20 cm 处和关灯时计数。',
        en: 'Cross-check in **boiled** water: count at 10 cm, at 20 cm and with the lamp switched off.'
      },
      goal: s => s.seen.includes('koch:10') && s.seen.includes('koch:20') && s.seen.includes('dunkel:koch'),
      done: {
        de: '3, 2 und 0. Ohne Kohlendioxid nützt auch viermal so viel Licht fast nichts. Und im Dunkeln entsteht gar kein Sauerstoff.',
        zh: '3、2、0。没有二氧化碳，光强四倍也几乎没用。在黑暗中则完全不产生氧气。',
        en: '3, 2 and 0. Without carbon dioxide even four times the light is of almost no use. And in the dark no oxygen forms at all.'
      }
    },
    {
      type: 'predict',
      sim: { r: 10, lampe: true, w: 'leit', achse: 'r', reset: true, locked: ['r', 'lampe', 'w', 'achse'] },
      text: {
        de: 'Eine Glühlampe in 10 cm Abstand erwärmt das Wasser auch. Wie verhindert man, dass man Licht und **Wärme** verwechselt?',
        zh: '10 cm 处的白炽灯也会把水加热。怎样避免把光和**热**的作用混在一起？',
        en: 'A light bulb at 10 cm also warms the water. How does one avoid mixing up light and **heat**?'
      },
      options: [
        { de: 'schneller zählen', zh: '数得快一点', en: 'count faster' },
        {
          de: 'ein flaches Glas Wasser dazwischenstellen und die Temperatur messen',
          zh: '中间放一只扁水槽，并测量温度',
          en: 'put a flat glass of water in between and measure the temperature'
        },
        { de: 'das Zimmer heizen', zh: '给房间供暖', en: 'heat the room' }
      ],
      answer: 1
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Warum lässt man die Pflanze nach jedem Verschieben der Lampe zwei Minuten warten?',
            zh: '每次移动灯以后，为什么要等两分钟再数？',
            en: 'Why does one let the plant wait for two minutes after each move of the lamp?'
          },
          options: [
            { de: 'damit sie sich an die neue Lichtstärke anpasst', zh: '让它适应新的光强', en: 'so that it adapts to the new light intensity' },
            { de: 'damit das Wasser verdunstet', zh: '让水蒸发', en: 'so that the water evaporates' },
            { de: 'damit die Lampe abkühlt', zh: '让灯冷却', en: 'so that the lamp cools' }
          ],
          answer: 0,
          explain: { de: 'Sonst zählt man noch das alte Tempo mit.', zh: '否则数到的还有原来的速度。', en: 'Otherwise one still counts the old pace.' }
        },
        {
          q: {
            de: 'Von 30 cm auf 10 cm: Wie ändert sich die Lichtstärke einer kleinen Lampe?',
            zh: '小灯从 30 cm 移到 10 cm，光照强度怎样变化？',
            en: 'From 30 cm to 10 cm: how does the light intensity of a small lamp change?'
          },
          options: [
            { de: 'auf das Dreifache', zh: '3 倍', en: 'to three times' },
            { de: 'auf das Sechsfache', zh: '6 倍', en: 'to six times' },
            { de: 'auf das Neunfache', zh: '9 倍', en: 'to nine times' }
          ],
          answer: 2,
          explain: { de: 'Ein Drittel des Abstands, 3 · 3 = 9.', zh: '距离是三分之一，3 × 3 = 9。', en: 'One third of the distance, 3 · 3 = 9.' }
        },
        {
          q: {
            de: 'In einem hellen, warmen Gewächshaus wachsen Tomaten langsam. Womit lässt der Gärtner sie oft schneller wachsen?',
            zh: '在明亮温暖的温室里，番茄长得慢。园丁常用什么让它们长得更快？',
            en: 'In a bright, warm greenhouse tomatoes grow slowly. How does the gardener often make them grow faster?'
          },
          options: [
            { de: 'Er bläst Stickstoff ein.', zh: '充入氮气。', en: 'He blows in nitrogen.' },
            { de: 'Er bläst Kohlendioxid ein.', zh: '充入二氧化碳。', en: 'He blows in carbon dioxide.' },
            { de: 'Er macht das Licht aus.', zh: '把灯关掉。', en: 'He switches off the light.' }
          ],
          answer: 1,
          explain: { de: 'Im geschlossenen Haus wird es schnell knapp.', zh: '在封闭的温室里，它很快就不够用。', en: 'In a closed house it soon runs short.' }
        }
      ]
    }
  ]
});
