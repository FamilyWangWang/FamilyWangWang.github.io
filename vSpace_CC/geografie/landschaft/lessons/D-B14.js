/* D-B14 · Regenwald, Steppe, Tundra: Was lässt Bäume wachsen? / 雨林、草原、苔原：树木靠什么生长？ / Rainforest, steppe, tundra: what lets trees grow? */
Lab.lesson({
  id: 'D-B14',
  requires: [{ src: 'sims/zone3d.js', module: true }],
  sim: () => Sims.zone3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'reise', o: 0, locked: ['o'] },
      text: {
        de: 'Vom Äquator bis zum Polarkreis ändert sich das Pflanzenkleid der Erde. Diese großen Gürtel heißen **Vegetationszonen**.\n\nWir beginnen im tropischen **Regenwald**: rund 26 °C das ganze Jahr und über 2000 mm Regen. Alle Werte hier sind gerundete, typische Beispiele.',
        zh: '从赤道到极圈，地球的植被不断变化。这些大片的带状区域叫**植被带**。\n\n我们从热带**雨林**出发：全年约 26 °C，降水超过 2000 mm。这里的数值都是取整的典型例子。',
        en: 'From the equator to the polar circle the plant cover of the Earth changes. These large belts are called **vegetation zones**.\n\nWe start in the tropical **rainforest**: about 26 °C all year and more than 2000 mm of rain. All values here are rounded, typical examples.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'reise', o: 0, locked: ['o'] },
      text: {
        de: 'In der **Savanne** ist es genauso warm wie im Regenwald. Trotzdem stehen dort nur einzelne Bäume im Gras. Was fehlt?',
        zh: '**热带草原**和雨林一样暖和，草地上却只有零星的树。缺了什么？',
        en: 'In the **savanna** it is just as warm as in the rainforest. Still there are only single trees in the grass. What is missing?'
      },
      options: [{ de: 'Licht', zh: '阳光', en: 'light' }, { de: 'Regen', zh: '雨水', en: 'rain' }, { de: 'Luft zum Atmen', zh: '呼吸的空气', en: 'air to breathe' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'reise', o: 0, reset: true },
      text: {
        de: 'Besuche **alle sechs** Zonen und beobachte die Punkte im Diagramm.',
        zh: '走遍**全部六个**植被带，留意图上的点。',
        en: 'Visit **all six** zones and watch the points in the diagram.'
      },
      goal: s => [0, 1, 2, 3, 4, 5].every(i => s.seen.includes('o:' + i)),
      done: {
        de: 'Regenwald, Savanne und Wüste haben hier dieselbe Temperatur, aber 2200, 800 und 30 mm Regen. Dort entscheidet das **Wasser**.\n\nLaubwald, Taiga und Tundra werden immer kälter: 9, −2 und −10 °C. In der Tundra entscheidet die **Wärme**: Der Sommer ist für Bäume zu kurz und zu kühl.',
        zh: '这里的雨林、热带草原和荒漠温度相同，降水却是 2200、800 和 30 mm。起决定作用的是**水**。\n\n落叶林、针叶林和苔原越来越冷：9、−2、−10 °C。在苔原，起决定作用的是**温度**：夏天对树木来说太短、太凉。',
        en: 'Here rainforest, savanna and desert have the same temperature but 2200, 800 and 30 mm of rain. There the **water** decides.\n\nDeciduous forest, taiga and tundra get colder and colder: 9, −2 and −10 °C. In the tundra the **warmth** decides: the summer is too short and too cool for trees.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'regel', T: 26, hide: true, locked: ['T'] },
      text: {
        de: 'An zwei Orten fallen gleichmäßig übers Jahr **400 mm** Regen. Ort A hat im Mittel **26 °C**, Ort B **0 °C**. Wo kann ein Wald wachsen?',
        zh: '两个地方全年均匀地降水 **400 mm**。甲地年平均 **26 °C**，乙地 **0 °C**。哪里能长森林？',
        en: 'In two places **400 mm** of rain fall evenly over the year. Place A has **26 °C** on average, place B **0 °C**. Where can a forest grow?'
      },
      options: [
        { de: 'nur in A, weil es warm ist', zh: '只有甲地，因为暖和', en: 'only in A because it is warm' },
        { de: 'in beiden gleich gut', zh: '两地一样好', en: 'equally well in both' },
        { de: 'nur in B, obwohl es kühl ist', zh: '只有乙地，尽管很凉', en: 'only in B although it is cool' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'regel', T: 26, reset: true },
      text: {
        de: 'Es bleibt bei 400 mm. Kühle das Klima ab, bis **Wald** wachsen kann. Geh auch bis **−10 °C**.',
        zh: '降水保持 400 mm。让气候变冷，直到能长**森林**。也试试 **−10 °C**。',
        en: 'It stays at 400 mm. Cool the climate until a **forest** can grow. Go to **−10 °C** as well.'
      },
      goal: s => s.seen.some(x => x.startsWith('r:wald:')) && s.seen.includes('r:wald:-10'),
      done: {
        de: 'In der Wärme **verdunstet** viel mehr Wasser. Bei 26 °C sind nach einer bekannten Faustregel rund 660 mm nötig, bei 0 °C nur 140 mm. Dieselben 400 mm sind also einmal zu wenig und einmal reichlich.\n\nBei −10 °C wäre genug Wasser da, doch nun fehlt Wärme. Es kommt immer auf den Stoff an, der am **knappsten** ist.',
        zh: '天气越暖，**蒸发**的水就越多。按一条著名的经验规则，26 °C 时约需 660 mm，0 °C 时只需 140 mm。同样的 400 mm，一处太少，一处绰绰有余。\n\n−10 °C 时水足够，却缺少温暖。起决定作用的总是**最缺**的那一样。',
        en: 'In warmth much more water **evaporates**. By a well-known rule of thumb about 660 mm are needed at 26 °C, at 0 °C only 140 mm. So the same 400 mm are too little in one case and plenty in the other.\n\nAt −10 °C there would be enough water, but now warmth is missing. What matters is always what is **scarcest**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'lauf', e: 3, hide: true, locked: ['e'] },
      text: {
        de: 'Das Klima erwärmt sich in 100 Jahren um **3 °C**. Im Modell rückt die passende Klimazone je Grad 160 km nach Norden. Ein Wald breitet sich in dieser Zeit nur rund **50 km** aus. Kommt er mit?',
        zh: '100 年内气候变暖 **3 °C**。模型里，每升 1 °C，合适的气候带向北移 160 km。而森林在这段时间只能扩展约 **50 km**。它跟得上吗？',
        en: 'In 100 years the climate warms by **3 °C**. In the model the suitable climate zone moves 160 km north for every degree. A forest only spreads by about **50 km** in this time. Can it keep up?'
      },
      options: [
        { de: 'Nein, es fehlen über 400 km.', zh: '跟不上，差 400 多 km。', en: 'No, it is more than 400 km short.' },
        { de: 'Ja, gerade so.', zh: '刚好跟上。', en: 'Yes, just about.' },
        { de: 'Ja, der Wald ist schneller.', zh: '跟得上，森林更快。', en: 'Yes, the forest is faster.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'lauf', e: 0, reset: true },
      text: { de: 'Erwärme das Klima Grad für Grad bis **+3 °C**.', zh: '让气候一度一度变暖，直到 **+3 °C**。', en: 'Warm the climate degree by degree up to **+3 °C**.' },
      goal: s => s.seen.includes('e:3'),
      done: {
        de: '3 · 160 = **480 km** gegen 50 km. Ein Baum kann nicht laufen. Nur seine Samen reisen, und jede neue Generation braucht Jahrzehnte, bis sie selbst Samen trägt.\n\nAm warmen Rand stirbt der Wald deshalb schon, während er am kalten Rand noch nicht angekommen ist. Förster pflanzen heute an vielen Orten Baumarten, die mit Wärme und Trockenheit besser auskommen.',
        zh: '3 × 160 = **480 km**，而森林只有 50 km。树不会走路，能旅行的只有种子，而新一代要几十年才能结籽。\n\n所以在温暖的一侧森林已经开始死亡，在寒冷的一侧却还没到达。如今林业人员在许多地方种植更耐热、更耐旱的树种。',
        en: '3 · 160 = **480 km** against 50 km. A tree cannot walk. Only its seeds travel, and every new generation needs decades until it bears seeds itself.\n\nSo at the warm edge the forest is already dying while at the cold edge it has not yet arrived. Today foresters in many places plant species that cope better with heat and drought.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'reise', o: 3 },
      text: {
        de: 'Warum werfen unsere Bäume im Herbst die Blätter ab? Im Winter ist der Boden oft gefroren, die Wurzeln bekommen kaum Wasser. Ohne Blätter verdunstet der Baum fast nichts. Nadeln haben eine Wachsschicht und dürfen meist bleiben.\n\n**Zum Ausprobieren:** Suche auf Satellitenbildern im Netz den Streifen zwischen Sahara und Regenwald. Wie viele Farben zählst du von Nord nach Süd?',
        zh: '我们这里的树为什么秋天落叶？冬天土壤常常结冰，根几乎吸不到水。没有叶子，树就几乎不蒸发水分。针叶有一层蜡，多半可以留着。\n\n**动手试试：** 在网上的卫星图里找到撒哈拉和雨林之间的地带。从北到南你能数出几种颜色？',
        en: 'Why do our trees shed their leaves in autumn? In winter the ground is often frozen, the roots get hardly any water. Without leaves the tree loses almost none. Needles have a layer of wax and may usually stay.\n\n**Try it out:** on satellite pictures on the net look for the strip between the Sahara and the rainforest. How many colours do you count from north to south?'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Die Faustregel lautet: nötiger Regen in mm = 20 · Temperatur + 140. Wie viel braucht ein Ort mit 10 °C?',
            zh: '经验规则：所需降水（mm）= 20 × 温度 + 140。年平均 10 °C 的地方需要多少？',
            en: 'The rule of thumb is: rain needed in mm = 20 · temperature + 140. How much does a place with 10 °C need?'
          },
          options: [{ de: '340 mm', zh: '340 mm', en: '340 mm' }, { de: '200 mm', zh: '200 mm', en: '200 mm' }, { de: '1400 mm', zh: '1400 mm', en: '1400 mm' }],
          answer: 0,
          explain: { de: '20 · 10 + 140 = 340.', zh: '20 × 10 + 140 = 340。', en: '20 · 10 + 140 = 340.' }
        },
        {
          q: {
            de: 'Ort A: 25 °C und 300 mm. Ort B: 5 °C und 300 mm. Was stimmt (gleichmäßig verteilter Regen)?',
            zh: '甲地：25 °C，300 mm。乙地：5 °C，300 mm。哪个正确（降水全年均匀）？',
            en: 'Place A: 25 °C and 300 mm. Place B: 5 °C and 300 mm. What is true (rain spread evenly)?'
          },
          options: [
            { de: 'Beide sind Regenwald.', zh: '都是雨林。', en: 'Both are rainforest.' },
            { de: 'A ist feuchter.', zh: '甲地更湿润。', en: 'A is moister.' },
            { de: 'A ist trocken, B nicht.', zh: '甲地干燥，乙地不干燥。', en: 'A is dry, B is not.' }
          ],
          answer: 2,
          explain: { de: 'A bräuchte 640 mm, B nur 240 mm.', zh: '甲地需要 640 mm，乙地只需 240 mm。', en: 'A would need 640 mm, B only 240 mm.' }
        },
        {
          q: {
            de: 'Warum wachsen in der Tundra keine Bäume, obwohl der Boden im Sommer nass ist?',
            zh: '苔原的土壤夏天很湿，为什么不长树？',
            en: 'Why do no trees grow in the tundra although the ground is wet in summer?'
          },
          options: [
            { de: 'Es regnet zu viel.', zh: '雨太多。', en: 'It rains too much.' },
            { de: 'Der Sommer ist zu kurz und zu kühl.', zh: '夏天太短、太凉。', en: 'The summer is too short and too cool.' },
            { de: 'Es gibt dort kein Kohlendioxid.', zh: '那里没有二氧化碳。', en: 'There is no carbon dioxide there.' }
          ],
          answer: 1,
          explain: {
            de: 'In der kurzen Zeit schafft ein Baum nicht genug Holz und Samen.',
            zh: '在这么短的时间里，树长不出足够的木质和种子。',
            en: 'In the short time a tree does not manage enough wood and seeds.'
          }
        },
        {
          q: {
            de: 'Im Modell rückt eine Klimazone je Grad Erwärmung 160 km nach Norden. Wie weit bei 2 °C?',
            zh: '模型里每变暖 1 °C，气候带北移 160 km。升温 2 °C 移多远？',
            en: 'In the model a climate zone moves 160 km north per degree of warming. How far at 2 °C?'
          },
          options: [{ de: '80 km', zh: '80 km', en: '80 km' }, { de: '320 km', zh: '320 km', en: '320 km' }, { de: '1600 km', zh: '1600 km', en: '1600 km' }],
          answer: 1,
          explain: { de: '2 · 160 = 320.', zh: '2 × 160 = 320。', en: '2 · 160 = 320.' }
        }
      ]
    }
  ]
});
