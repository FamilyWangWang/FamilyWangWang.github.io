/* D-B09 · Höhenstufen / 垂直带 / Altitude zones */
Lab.lesson({
  id: 'D-B09',
  requires: [{ src: 'sims/stufen3d.js', module: true }],
  sim: () => Sims.stufen3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'berg', ort: 'alpen', hoehe: 0, hide: true, reset: true, locked: ['ort', 'hoehe'] },
      text: {
        de: 'Wer auf einen hohen Berg steigt, reist an einem Tag durch mehrere Klimazonen. Mit jedem Kilometer Höhe wird es im Mittel etwa **6 °C kälter**.\n\nDas hat Folgen für alles, was dort wächst. Der Berg im Modell ist noch grau: Du sollst herausfinden, was wo lebt.',
        zh: '爬一座高山，一天之内就能穿过好几个气候带。平均每升高一公里，气温约**降低 6 °C**。\n\n这影响着山上生长的一切。模型里的山还是灰色的：你来找出哪里长着什么。',
        en: 'If you climb a high mountain, you travel through several climate zones in one day. With every kilometre of height it gets about **6 °C colder** on average.\n\nThis affects everything that grows there. The mountain in the model is still grey: it is up to you to find out what lives where.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'berg', ort: 'alpen', hoehe: 0, hide: true, locked: ['ort', 'hoehe'] },
      text: {
        de: 'Am Fuß der Alpen (auf Meereshöhe gerechnet) sind es im Jahresmittel 12 °C. In welcher Höhe sind es im Mittel **0 °C**?',
        zh: '阿尔卑斯山脚下（按海平面计算）年平均气温是 12 °C。在什么高度年平均气温是 **0 °C**？',
        en: 'At the foot of the Alps (calculated for sea level) the yearly mean is 12 °C. At what height is the mean **0 °C**?'
      },
      options: [{ de: '1200 m', zh: '1200 m', en: '1200 m' }, { de: '2000 m', zh: '2000 m', en: '2000 m' }, { de: '4800 m', zh: '4800 m', en: '4800 m' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'berg', ort: 'alpen', hoehe: 0, reset: true },
      text: {
        de: 'Steige in den **Alpen** und in den **Anden** so weit, bis das Jahresmittel genau 0 °C beträgt.',
        zh: '在**阿尔卑斯山**和**安第斯山**分别往上爬，直到年平均气温正好是 0 °C。',
        en: 'Climb in the **Alps** and in the **Andes** until the yearly mean is exactly 0 °C.'
      },
      goal: s => s.seen.includes('null:alpen') && s.seen.includes('null:anden'),
      done: {
        de: 'In den Alpen sind es 2000 m, in den Anden am Äquator 4500 m. Dort startet man unten mit 27 °C. In 2000 m Höhe, wo in den Alpen der Wald aufhört, wachsen in den Anden noch Kaffee und Kartoffeln.',
        zh: '在阿尔卑斯山是 2000 m，在赤道附近的安第斯山是 4500 m，因为那里山脚就有 27 °C。在 2000 m 的高度，阿尔卑斯山的森林已经到头，安第斯山却还种着咖啡和土豆。',
        en: 'In the Alps it is 2000 m, in the Andes at the equator 4500 m, because there you start with 27 °C at the bottom. At 2000 m, where the forest ends in the Alps, coffee and potatoes still grow in the Andes.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'berg', ort: 'alpen', hoehe: 0, reset: true, locked: ['ort'] },
      text: {
        de: 'Besuche in den Alpen **alle vier Höhenstufen**, bis links kein Fragezeichen mehr steht.',
        zh: '走遍阿尔卑斯山的**四个垂直带**，直到左边不再有问号。',
        en: 'Visit **all four altitude zones** in the Alps until there is no question mark left on the left.'
      },
      goal: s => [[0, 1200], [1200, 2000], [2000, 2900], [2900, 9999]].every(([a, b]) => s.seen.some(x => { const [q, o, h] = x.split(':'); return q === 'h' && o === 'alpen' && +h >= a && +h < b; })),
      done: {
        de: 'Solche Gürtel heißen **[[hoehenstufe|Höhenstufen]]**. Laubbäume brauchen einen langen Sommer. Fichten und Lärchen kommen mit weniger aus. An der **[[baumgrenze|Baumgrenze]]** ist der Sommer zu kurz und zu kühl, um Holz zu bilden. Darüber wachsen nur noch Gräser und Zwergsträucher, dann beginnen Fels und Eis.',
        zh: '这样的带叫**[[hoehenstufe]]**。阔叶树需要较长的夏天，云杉和落叶松要求低一些。到了**[[baumgrenze]]**，夏天太短太凉，长不成木材。再往上只有草和矮小的灌木，然后就是岩石和冰。',
        en: 'Such belts are called **[[hoehenstufe]]s**. Broadleaf trees need a long summer. Spruces and larches manage with less. At the **[[baumgrenze]]** the summer is too short and too cool to form wood. Above it only grasses and dwarf shrubs grow, then rock and ice begin.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'warm', plus: 0, hide: true, locked: ['plus'] },
      text: {
        de: 'Das Klima wird überall um 3 °C wärmer. Um wie viel verschieben sich die Höhenstufen auf lange Sicht nach oben?',
        zh: '如果各地气候都变暖 3 °C，从长远看，垂直带会向上移动多少？',
        en: 'The climate becomes 3 °C warmer everywhere. By how much do the altitude zones move up in the long run?'
      },
      options: [{ de: 'um 3 m', zh: '3 m', en: 'by 3 m' }, { de: 'um 50 m', zh: '50 m', en: 'by 50 m' }, { de: 'um 500 m', zh: '500 m', en: 'by 500 m' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'warm', plus: 0, reset: true },
      text: {
        de: 'Dieser Alpengipfel ist 3000 m hoch. Erwärme das Klima Grad für Grad bis **+3 °C** und achte auf Wald, Matten und Schnee.',
        zh: '这座阿尔卑斯山峰高 3000 m。让气候一度一度升高到 **+3 °C**，注意森林、草甸和雪。',
        en: 'This Alpine peak is 3000 m high. Warm the climate degree by degree up to **+3 °C** and watch forest, meadows and snow.'
      },
      goal: s => [1, 2, 3].every(p => s.seen.includes('w:' + p)),
      done: {
        de: 'Pro Grad rückt jede Stufe etwa 170 m höher. Der Schnee, der den Sommer übersteht, ist schon bei +1 °C fort. Bei +3 °C reicht der Wald bis 2500 m, und für die Matten bleibt nur noch der Gipfel. Pflanzen und Tiere von ganz oben können nicht weiter ausweichen.',
        zh: '每升高一度，各带约上移 170 m。只要 +1 °C，能熬过夏天的雪就没有了。到 +3 °C 时，森林长到 2500 m，草甸只剩下山顶一小块。生活在最高处的动植物再也没有地方可退。',
        en: 'For each degree every zone moves up by about 170 m. The snow that survives the summer is already gone at +1 °C. At +3 °C the forest reaches 2500 m, and only the summit is left for the meadows. Plants and animals from the very top have nowhere left to go.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'warm', plus: 3, locked: ['plus'] },
      text: {
        de: 'Im Modell geschieht das sofort. In der Natur dauert es Jahrzehnte bis Jahrhunderte, denn ein Wald muss erst wachsen. Auch Wind, Boden und Kühe auf der Alm bestimmen mit, wo die Grenze liegt.\n\nMan kann die Bewegung aber schon messen: Auf vielen Alpengipfeln wachsen heute mehr Pflanzenarten als vor hundert Jahren, weil Arten aus tieferen Lagen nachgerückt sind.',
        zh: '在模型里这一切立刻发生。在自然界要几十年到几百年，因为森林需要时间生长。风、土壤和高山牧场上的牛也会影响界线的位置。\n\n不过，这种移动已经可以测到：如今许多阿尔卑斯山峰上的植物种类比一百年前更多，因为较低处的物种向上搬来了。',
        en: 'In the model this happens at once. In nature it takes decades to centuries, because a forest has to grow first. Wind, soil and cows on the alpine pasture also help decide where the line is.\n\nBut the movement can already be measured: on many Alpine peaks more plant species grow today than a hundred years ago, because species from lower down have moved up.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Im Tal auf 500 m Höhe sind es 15 °C. Wie warm ist es ungefähr auf dem Gipfel in 2500 m, wenn es pro Kilometer 6 °C kälter wird?',
            zh: '山谷海拔 500 m，气温 15 °C。如果每公里降低 6 °C，海拔 2500 m 的山顶大约多少度？',
            en: 'In the valley at 500 m it is 15 °C. How warm is it roughly on the summit at 2500 m if it gets 6 °C colder per kilometre?'
          },
          options: [{ de: '3 °C', zh: '3 °C', en: '3 °C' }, { de: '9 °C', zh: '9 °C', en: '9 °C' }, { de: '−12 °C', zh: '−12 °C', en: '−12 °C' }],
          answer: 0,
          explain: { de: '2 km höher: 2 · 6 = 12 °C kälter, 15 − 12 = 3.', zh: '高 2 km：2 · 6 = 12 °C，15 − 12 = 3。', en: '2 km higher: 2 · 6 = 12 °C colder, 15 − 12 = 3.' }
        },
        {
          q: {
            de: 'Warum liegt der ewige Schnee am Äquator viel höher als in den Alpen?',
            zh: '为什么赤道附近的永久积雪比阿尔卑斯山的高得多？',
            en: 'Why is permanent snow much higher at the equator than in the Alps?'
          },
          options: [
            { de: 'Die Berge dort sind älter.', zh: '那里的山更古老。', en: 'The mountains there are older.' },
            { de: 'Am Äquator schneit es nie.', zh: '赤道从不下雪。', en: 'It never snows at the equator.' },
            {
              de: 'Unten ist es dort viel wärmer, also muss man höher steigen, bis es kalt genug ist.',
              zh: '那里山脚热得多，要爬得更高才够冷。',
              en: 'It is much warmer at the bottom there, so you have to climb higher until it is cold enough.'
            }
          ],
          answer: 2,
          explain: {
            de: '27 °C statt 12 °C am Fuß: Das sind bei 6 °C pro km 2,5 km mehr Aufstieg.',
            zh: '山脚是 27 °C 而不是 12 °C：按每公里 6 °C 计算，要多爬 2.5 km。',
            en: '27 °C instead of 12 °C at the foot: at 6 °C per km that is 2.5 km more to climb.'
          }
        },
        {
          q: { de: 'Warum ist die Erwärmung für Gipfelpflanzen besonders gefährlich?', zh: '为什么变暖对山顶植物特别危险？', en: 'Why is warming especially dangerous for summit plants?' },
          options: [
            { de: 'Sie mögen keine Sonne.', zh: '它们不喜欢阳光。', en: 'They do not like the sun.' },
            { de: 'Über ihnen gibt es keinen Platz mehr zum Ausweichen.', zh: '上面再也没有可以退让的地方。', en: 'There is no room above them to move to.' },
            { de: 'Auf Gipfeln regnet es nie.', zh: '山顶从不下雨。', en: 'It never rains on summits.' }
          ],
          answer: 1,
          explain: {
            de: 'Andere Arten rücken von unten nach, nach oben geht es nicht weiter.',
            zh: '其他物种从下面上来，而上面已经没有路了。',
            en: 'Other species move up from below, and there is no further up.'
          }
        }
      ]
    }
  ]
});
