/* D-C08 · Klimadiagramme / 气候图 / Climate diagrams */
Lab.lesson({
  id: 'D-C08',
  requires: [{ src: 'sims/klima3d.js', module: true }],
  sim: () => Sims.klima3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'lesen', ort: 'berlin', monat: 7, reset: true, locked: ['ort', 'monat'] },
      text: {
        de: 'Ein **[[klimadiagramm|Klimadiagramm]]** erzählt das Wetter eines ganzen Jahres auf einen Blick. Hier ist es als Modell aufgebaut: vorn zwölf Röhren mit dem **Regen** jedes Monats, hinten die **Temperatur**.\n\nIn der Zeichnung ist der Regen blau (rechte Zahlen, in mm), die Temperatur rot (linke Zahlen, in °C). Alle Werte sind Mittelwerte über 30 Jahre.',
        zh: '**[[klimadiagramm]]**让你一眼看清一整年的天气。这里把它搭成了模型：前面 12 根管子是每个月的**降水**，后面是**气温**。\n\n在图里，降水是蓝色（看右边的数字，单位 mm），气温是红色（看左边的数字，单位 °C）。所有数值都是 30 年的平均值。',
        en: 'A **[[klimadiagramm]]** tells you the weather of a whole year at a glance. Here it is built as a model: in front twelve tubes with the **rain** of each month, at the back the **temperature**.\n\nIn the drawing the rain is blue (numbers on the right, in mm), the temperature red (numbers on the left, in °C). All values are averages over 30 years.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'lesen', ort: 'berlin', monat: 1, hide: true, locked: ['ort', 'monat'] },
      text: {
        de: 'Wo fällt im ganzen Jahr mehr Regen: in Berlin oder in Rom?',
        zh: '全年降水哪里更多：柏林还是罗马？',
        en: 'Where does more rain fall in the whole year: in Berlin or in Rome?'
      },
      options: [{ de: 'in Berlin', zh: '柏林', en: 'in Berlin' }, { de: 'genau gleich viel', zh: '完全一样多', en: 'exactly the same' }, { de: 'in Rom', zh: '罗马', en: 'in Rome' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'lesen', ort: 'berlin', monat: 1, reset: true },
      text: {
        de: 'In Rom fallen etwa 810 mm, in Berlin nur 575. Warum denken wir trotzdem an ein trockenes Rom? Finde in **Rom** alle **trockenen Monate** (sandfarbene Platte).',
        zh: '罗马约有 810 mm，柏林只有 575 mm。为什么我们还是觉得罗马干燥？在**罗马**找出所有**干旱月**（沙色底板）。',
        en: 'Rome gets about 810 mm, Berlin only 575. Why do we still think of Rome as dry? In **Rome** find all the **dry months** (sand-coloured plate).'
      },
      goal: s => [6, 7, 8].every(m => s.seen.includes('l:rom:' + m)),
      done: {
        de: 'Juni, Juli und August sind trocken, genau in den Ferien. Der Regen fällt vor allem im Herbst und Winter. Das ist typisch für das **Mittelmeerklima**. In Berlin ist der Regen dagegen gut über das Jahr verteilt. Es kommt also nicht nur auf die Menge an, sondern auch auf den Zeitpunkt.',
        zh: '六月、七月和八月是干旱月，正好是暑假。雨主要在秋冬下，这是典型的**地中海气候**。柏林的雨则全年分布得比较均匀。所以不光要看总量，还要看什么时候下。',
        en: 'June, July and August are dry, exactly during the holidays. The rain falls mainly in autumn and winter. This is typical of a **Mediterranean climate**. In Berlin, on the other hand, the rain is spread well over the year. So it is not only the amount that matters but also the timing.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'lesen', ort: 'rom', monat: 7, locked: ['ort', 'monat'] },
      text: {
        de: 'Wann ist ein Monat „trocken“? Es kommt darauf an, ob mehr Regen fällt, als verdunsten kann. Bei Hitze verdunstet viel mehr. Dafür gibt es eine einfache Faustregel:\n\n**Trocken ([[arid]])** ist ein Monat, wenn der Regen in mm kleiner ist als das Doppelte der Temperatur in °C. Rom im Juli: 2 · 25 = 50, es fallen aber nur 20 mm. Sonst ist er **feucht ([[humid]])**. Im Diagramm liegt dann die blaue Säule über der roten Linie.',
        zh: '什么样的月份算“干旱”？要看雨水是不是比能蒸发的水多。天热时蒸发得更多。有一条简单的规则：\n\n如果降水（mm）小于气温（°C）的两倍，这个月就是**[[arid]]**月。罗马七月：2 · 25 = 50，却只下 20 mm。否则就是**[[humid]]**月，这时图中的蓝柱高过红线。',
        en: 'When is a month “dry”? It depends on whether more rain falls than can evaporate. In the heat much more evaporates. There is a simple rule of thumb:\n\nA month is **dry ([[arid]])** if the rain in mm is less than twice the temperature in °C. Rome in July: 2 · 25 = 50, but only 20 mm fall. Otherwise it is **[[humid]]**. In the diagram the blue bar then rises above the red line.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'raten', diagramm: 'B', tipp: '-', locked: ['diagramm', 'tipp'] },
      text: {
        de: 'Lies dieses Diagramm. Wie groß ist ungefähr der Unterschied zwischen dem wärmsten und dem kältesten Monat?',
        zh: '看这张气候图。最热月和最冷月大约相差多少度？',
        en: 'Read this diagram. Roughly how big is the difference between the warmest and the coldest month?'
      },
      options: [
        { de: 'fast 60 °C', zh: '将近 60 °C', en: 'almost 60 °C' },
        { de: 'etwa 20 °C', zh: '约 20 °C', en: 'about 20 °C' },
        { de: 'etwa 40 °C', zh: '约 40 °C', en: 'about 40 °C' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'raten', diagramm: 'A', tipp: '-', reset: true },
      text: {
        de: 'Jetzt bist du Klimadetektiv. Ordne die Diagramme **A, B und C** den richtigen Orten zu.',
        zh: '现在你是气候侦探。把 **A、B、C** 三张图配给正确的地点。',
        en: 'Now you are a climate detective. Match the diagrams **A, B and C** with the right places.'
      },
      goal: s => ['A', 'B', 'C'].every(d => s.seen.includes('ok:' + d)),
      done: {
        de: '**A** Rom: trockener, heißer Sommer. **B** Jakutsk: −38 °C im Januar, +19 °C im Juli. Weit weg vom Meer sind die Gegensätze am größten. **C** Singapur: fast am Äquator, jeden Monat 27 bis 29 °C und viel Regen.',
        zh: '**A** 罗马：夏天又热又干。**B** 雅库茨克：一月 −38 °C，七月 +19 °C。离海越远，冷热差别越大。**C** 新加坡：几乎在赤道上，每个月都是 27 到 29 °C，雨很多。',
        en: '**A** Rome: a dry, hot summer. **B** Yakutsk: −38 °C in January, +19 °C in July. The contrasts are greatest far from the sea. **C** Singapore: almost at the equator, 27 to 29 °C and a lot of rain every month.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'lesen', ort: 'berlin', monat: 1, reset: true },
      text: {
        de: 'Zum Schluss ein Extrem: Sieh dir **Assuan** in Ägypten im **Januar** und im **Juli** an.',
        zh: '最后看一个极端的例子：埃及的**阿斯旺**，看**一月**和**七月**。',
        en: 'Finally an extreme: look at **Aswan** in Egypt in **January** and in **July**.'
      },
      goal: s => s.seen.includes('l:assuan:1') && s.seen.includes('l:assuan:7'),
      done: {
        de: 'Hier regnet es praktisch nie, alle zwölf Monate sind trocken. Trotzdem ist das Land am Ufer grün: Das Wasser bringt der Nil aus dem Regengürtel am Äquator. Ein Klimadiagramm verrät also viel, aber nicht alles.',
        zh: '这里几乎从不下雨，十二个月都是干旱月。可是河岸却是绿的：尼罗河从赤道附近的雨带带来了水。所以气候图能告诉你很多，但不是全部。',
        en: 'It practically never rains here, all twelve months are dry. Yet the land along the banks is green: the Nile brings the water from the rain belt at the equator. So a climate diagram tells you a lot, but not everything.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Monat hat 15 °C und 40 mm Regen. Ist er trocken oder feucht?',
            zh: '某月气温 15 °C，降水 40 mm。它是干旱月还是湿润月？',
            en: 'A month has 15 °C and 40 mm of rain. Is it dry or humid?'
          },
          options: [{ de: 'trocken', zh: '干旱月', en: 'dry' }, { de: 'feucht', zh: '湿润月', en: 'humid' }, { de: 'das kann man nicht sagen', zh: '无法判断', en: 'you cannot tell' }],
          answer: 1,
          explain: { de: '2 · 15 = 30. 40 ist mehr als 30.', zh: '2 · 15 = 30，40 比 30 大。', en: '2 · 15 = 30. 40 is more than 30.' }
        },
        {
          q: {
            de: 'Ein Diagramm zeigt im Januar 25 °C und im Juli 10 °C. Wo liegt der Ort?',
            zh: '一张气候图显示一月 25 °C，七月 10 °C。这个地方在哪里？',
            en: 'A diagram shows 25 °C in January and 10 °C in July. Where is the place?'
          },
          options: [
            { de: 'auf der Südhalbkugel', zh: '南半球', en: 'in the southern hemisphere' },
            { de: 'am Äquator', zh: '赤道', en: 'at the equator' },
            { de: 'in Deutschland', zh: '德国', en: 'in Germany' }
          ],
          answer: 0,
          explain: { de: 'Dort ist im Januar Sommer.', zh: '那里一月是夏天。', en: 'It is summer there in January.' }
        },
        {
          q: { de: 'Was kannst du aus einem Klimadiagramm **nicht** ablesen?', zh: '从气候图上**看不出**什么？', en: 'What can you **not** read from a climate diagram?' },
          options: [
            { de: 'welcher Monat im Mittel am kältesten ist', zh: '平均哪个月最冷', en: 'which month is coldest on average' },
            { de: 'wann die Regenzeit ist', zh: '什么时候是雨季', en: 'when the rainy season is' },
            { de: 'ob es nächsten Dienstag regnet', zh: '下星期二会不会下雨', en: 'whether it will rain next Tuesday' }
          ],
          answer: 2,
          explain: {
            de: 'Klima ist der Mittelwert vieler Jahre, Wetter ist das, was an einem Tag geschieht.',
            zh: '气候是许多年的平均，天气是某一天发生的事。',
            en: 'Climate is the average of many years, weather is what happens on one day.'
          }
        }
      ]
    }
  ]
});
