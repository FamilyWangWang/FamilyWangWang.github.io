/* W-C16 · Milch sofort oder später? Wie Kaffee abkühlt / 奶先加还是后加？咖啡怎样变凉 / Milk now or later? How coffee cools */
Lab.lesson({
  id: 'W-C16',
  requires: [{ src: 'sims/kaffee3d.js', module: true }],
  sim: () => Sims.kaffee3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'kurve', t: 0 },
      text: {
        de: 'Eine Tasse mit 200 g Kaffee, **80 °C** heiß. Im Zimmer sind es **20 °C**. Schiebe die Zeit und sieh dir die Kurve an.\n\nSo eine **Abkühlungskurve** kannst du zu Hause selbst messen. In Physikwettbewerben ist das eine beliebte Aufgabe. Die Zahlen hier stammen aus einem Modell, deine Tasse kühlt vielleicht schneller oder langsamer ab.',
        zh: '一杯 200 g 的咖啡，**80 °C**。室温 **20 °C**。拖动时间，看看曲线。\n\n这样的**冷却曲线**你在家就能测。它是物理竞赛里常见的题目。这里的数字来自模型，你家的杯子可能凉得更快或更慢。',
        en: 'A cup with 200 g of coffee at **80 °C**. The room is at **20 °C**. Move the time and look at the curve.\n\nYou can measure such a **cooling curve** yourself at home. It is a popular task in physics competitions. The numbers here come from a model, your cup may cool faster or more slowly.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kurve', t: 0, hide: true, locked: ['t'] },
      text: {
        de: 'Von 80 °C auf 60 °C sinkt die Temperatur um 20 Grad. Von 60 °C auf 40 °C auch. Was dauert länger?',
        zh: '从 80 °C 到 60 °C，温度降 20 度；从 60 °C 到 40 °C，也降 20 度。哪一段用的时间更长？',
        en: 'From 80 °C to 60 °C the temperature falls by 20 degrees. From 60 °C to 40 °C as well. Which takes longer?'
      },
      options: [
        { de: 'der Weg von 80 °C auf 60 °C', zh: '从 80 °C 到 60 °C', en: 'the way from 80 °C to 60 °C' },
        { de: 'der Weg von 60 °C auf 40 °C', zh: '从 60 °C 到 40 °C', en: 'the way from 60 °C to 40 °C' },
        { de: 'Beides dauert gleich lang.', zh: '两段一样长。', en: 'Both take equally long.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'kurve', t: 0, reset: true },
      text: {
        de: 'Finde die Zeit, zu der der Kaffee **etwa 60 °C** hat, und die Zeit, zu der er **etwa 40 °C** hat.',
        zh: '找出咖啡**约 60 °C** 的时刻，和**约 40 °C** 的时刻。',
        en: 'Find the time at which the coffee has **about 60 °C** and the time at which it has **about 40 °C**.'
      },
      goal: s => s.seen.includes('t:16') && s.seen.includes('t:44'),
      done: {
        de: '16 Minuten für die ersten 20 Grad, 28 Minuten für die nächsten. Am Anfang ist der Kaffee 60 Grad wärmer als das Zimmer, später nur noch 40. **Je kleiner der Unterschied zur Umgebung, desto langsamer das Abkühlen.** Das nennt man das newtonsche Abkühlungsgesetz.',
        zh: '前 20 度用了 16 分钟，后 20 度用了 28 分钟。开始时咖啡比房间热 60 度，后来只热 40 度。**与周围的温差越小，凉得越慢。**这叫牛顿冷却定律。',
        en: '16 minutes for the first 20 degrees, 28 minutes for the next. At the start the coffee is 60 degrees warmer than the room, later only 40. **The smaller the difference to the surroundings, the slower the cooling.** This is called Newton’s law of cooling.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'milch', w: 'erst', t: 20, hide: true, locked: ['w', 't'] },
      text: {
        de: 'Du willst den Kaffee in **20 Minuten** trinken, und dann soll er noch möglichst **warm** sein. Dazu kommen 50 g Milch, die bis zum Eingießen im Kühlschrank steht (5 °C). Was ist besser?',
        zh: '你要在 **20 分钟**后喝，希望那时咖啡尽量**热**。要加 50 g 牛奶，牛奶倒入之前一直放在冰箱里（5 °C）。怎样更好？',
        en: 'You want to drink the coffee in **20 minutes**, and it should still be as **warm** as possible then. 50 g of milk are added, which stays in the fridge (5 °C) until it is poured in. What is better?'
      },
      options: [
        { de: 'die Milch sofort eingießen', zh: '马上加奶', en: 'pour in the milk at once' },
        { de: 'die Milch erst nach 20 Minuten eingießen', zh: '20 分钟后再加奶', en: 'pour in the milk only after 20 minutes' },
        { de: 'Es ist egal, die Mischung ist am Ende gleich warm.', zh: '都一样，最后混合的温度相同。', en: 'It makes no difference, the mixture is equally warm in the end.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'milch', w: 'erst', t: 0, reset: true },
      text: {
        de: 'Prüfe beide Wege. Stelle jedes Mal **mindestens 20 Minuten** ein.',
        zh: '两种做法都试一试，每次时间**至少 20 分钟**。',
        en: 'Check both ways. Set **at least 20 minutes** each time.'
      },
      goal: s => ['erst', 'spaet'].every(w => s.seen.some(x => x.startsWith('w:' + w + ':') && +x.split(':')[2] >= 20)),
      done: {
        de: 'Nach 20 Minuten: **50,2 °C** mit früher Milch, **46,1 °C** mit später. Die Milch macht den Kaffee sofort kühler. Weil er dem Zimmer nun näher ist, verliert er danach weniger Wärme. Außerdem ist in der Tasse jetzt mehr Flüssigkeit, die abkühlen muss.\n\nBei 0 Minuten gibt es keinen Unterschied. Wer zu früh misst, sieht also nichts!',
        zh: '20 分钟后：先加奶是 **50.2 °C**，后加奶是 **46.1 °C**。奶一倒进去，咖啡马上变凉一些，离室温更近，之后散失的热量就更少。而且杯里的液体更多，要凉下来也更慢。\n\n0 分钟时没有差别。所以测得太早，什么也看不出来！',
        en: 'After 20 minutes: **50.2 °C** with early milk, **46.1 °C** with late milk. The milk makes the coffee cooler at once. Because it is now closer to the room temperature, it then loses less heat. There is also more liquid in the cup that has to cool.\n\nAt 0 minutes there is no difference. If you measure too early you see nothing!'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gefaess', g: 'schaum', t: 0, hide: true, locked: ['g', 't'] },
      text: {
        de: 'Auf demselben Kaffee liegt eine dicke Schicht **Milchschaum**. Warum bleibt er länger heiß?',
        zh: '同样的咖啡上盖一层厚厚的**奶泡**。它为什么能热得更久？',
        en: 'On the same coffee lies a thick layer of **milk foam**. Why does it stay hot for longer?'
      },
      options: [
        { de: 'Der Schaum gibt ständig Wärme ab.', zh: '奶泡一直在放热。', en: 'The foam constantly gives off heat.' },
        { de: 'Der Schaum macht den Kaffee flüssiger.', zh: '奶泡让咖啡更稀。', en: 'The foam makes the coffee thinner.' },
        {
          de: 'Der Schaum steckt voller Luft und bremst Verdunstung und Wärmestrom.',
          zh: '奶泡里满是空气，减慢了蒸发和热的流失。',
          en: 'The foam is full of air and slows down evaporation and the flow of heat.'
        }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'gefaess', g: 'offen', t: 0, reset: true },
      text: {
        de: 'Stelle **32 Minuten** ein. Suche das Gefäß, in dem der Kaffee am **heißesten** bleibt, und das, in dem er am **kältesten** wird.',
        zh: '把时间调到 **32 分钟**。找出哪种容器里咖啡**最热**，哪种里**最凉**。',
        en: 'Set **32 minutes**. Look for the vessel in which the coffee stays **hottest** and the one in which it gets **coldest**.'
      },
      goal: s => s.seen.includes('g:deckel:32') && s.seen.includes('g:teller:32'),
      done: {
        de: '59,2 °C mit Deckel, 55,2 °C mit Schaum, 47,0 °C offen, nur 27,1 °C in der flachen Schale (Modell). Aus heißem Kaffee **verdunstet** viel Wasser, und das kostet viel Wärme. Ein Deckel hält den Dampf zurück. Eine große, flache Oberfläche macht genau das Gegenteil.',
        zh: '盖盖子 59.2 °C，有奶泡 55.2 °C，敞口 47.0 °C，浅盘里只有 27.1 °C（模型）。热咖啡里有很多水**蒸发**，这要带走大量热。盖子能挡住水蒸气，又大又浅的液面则正好相反。',
        en: '59.2 °C with a lid, 55.2 °C with foam, 47.0 °C open, only 27.1 °C in the flat bowl (model). Much water **evaporates** from hot coffee, and that costs a lot of heat. A lid holds the vapour back. A large, flat surface does exactly the opposite.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'milch', w: 'spaet', t: 32 },
      text: {
        de: '**So misst du es selbst.** Nimm zwei gleiche Tassen, gleich viel heißes Wasser und dasselbe Thermometer. Notiere jede Minute die Temperatur, zuletzt alle fünf Minuten. Rühre vor jeder Messung kurz um. Wiederhole jeden Versuch.\n\nLass dir bei heißem Wasser von einem Erwachsenen helfen.\n\n**Was in einen guten Bericht gehört:** eine Skizze, die Tabelle, beide Kurven in **einem** Diagramm, die Zimmertemperatur als Linie und ein Satz dazu, wie genau dein Thermometer ist. Ist der Unterschied kleiner als die Messunsicherheit, darfst du ihn nicht als Ergebnis verkaufen. Dann hilft nur: länger warten oder mehr Milch.',
        zh: '**自己动手测。** 用两只相同的杯子，等量的热水，同一支温度计。开始时每分钟记一次温度，后来每五分钟记一次。每次测量前稍微搅一下。每个实验都要重复。\n\n用热水时请大人帮忙。\n\n**好的报告里要有：** 一张示意图，数据表，两条曲线画在**同一张**图里，用一条线标出室温，再写一句温度计有多准。如果差别比测量误差还小，就不能当作结论。那就只能等更久，或者多加奶。',
        en: '**How to measure it yourself.** Take two equal cups, the same amount of hot water and the same thermometer. Note the temperature every minute, later every five minutes. Stir briefly before each reading. Repeat each experiment.\n\nAsk an adult to help you with the hot water.\n\n**What belongs in a good report:** a sketch, the table, both curves in **one** diagram, the room temperature as a line, and a sentence on how accurate your thermometer is. If the difference is smaller than the uncertainty of the measurement, you must not present it as a result. Then only one thing helps: wait longer or take more milk.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Wann kühlt eine Tasse Tee im 20 °C warmen Zimmer am schnellsten ab?',
            zh: '在 20 °C 的房间里，一杯茶什么时候凉得最快？',
            en: 'When does a cup of tea cool fastest in a room at 20 °C?'
          },
          options: [
            { de: 'wenn er 90 °C heiß ist', zh: '90 °C 的时候', en: 'when it is at 90 °C' },
            { de: 'wenn er 50 °C heiß ist', zh: '50 °C 的时候', en: 'when it is at 50 °C' },
            { de: 'immer gleich schnell', zh: '一直一样快', en: 'always equally fast' }
          ],
          answer: 0,
          explain: { de: 'Dann ist der Unterschied zum Zimmer am größten.', zh: '那时与房间的温差最大。', en: 'Then the difference to the room is greatest.' }
        },
        {
          q: {
            de: 'Ein Glas Wasser aus dem Kühlschrank (5 °C) und ein Glas mit 35 °C stehen im 20 °C warmen Zimmer. Die Gläser sind gleich, die Mengen auch, Verdunstung lassen wir weg. Was stimmt am Anfang?',
            zh: '一杯从冰箱拿出的水（5 °C）和一杯 35 °C 的水，放在 20 °C 的房间里。杯子和水量相同，不考虑蒸发。开始时哪种说法对？',
            en: 'A glass of water from the fridge (5 °C) and a glass at 35 °C stand in a room at 20 °C. The glasses are equal, so are the amounts, and we leave out evaporation. What is true at the start?'
          },
          options: [
            { de: 'Das kalte ändert sich viel schneller.', zh: '冷的变化快得多。', en: 'The cold one changes much faster.' },
            { de: 'Nur das warme ändert sich.', zh: '只有热的在变。', en: 'Only the warm one changes.' },
            { de: 'Beide ändern sich etwa gleich schnell.', zh: '两杯变化的快慢差不多。', en: 'Both change at about the same rate.' }
          ],
          answer: 2,
          explain: {
            de: 'Beide sind 15 Grad vom Zimmer entfernt, nur in verschiedener Richtung.',
            zh: '两杯与室温都差 15 度，只是方向不同。',
            en: 'Both are 15 degrees away from the room, only in different directions.'
          }
        },
        {
          q: {
            de: '200 g Wasser mit 80 °C und 50 g Wasser mit 20 °C werden gemischt, ohne dass Wärme verloren geht. Welche Temperatur entsteht?',
            zh: '200 g 80 °C 的水和 50 g 20 °C 的水混合，没有热量损失。混合后是多少度？',
            en: '200 g of water at 80 °C and 50 g of water at 20 °C are mixed without any loss of heat. What temperature results?'
          },
          options: [{ de: '50 °C', zh: '50 °C', en: '50 °C' }, { de: '68 °C', zh: '68 °C', en: '68 °C' }, { de: '75 °C', zh: '75 °C', en: '75 °C' }],
          answer: 1,
          explain: {
            de: '(200 · 80 + 50 · 20) : 250 = 68. Die größere Menge zählt mehr.',
            zh: '(200 × 80 + 50 × 20) ÷ 250 = 68。量多的一方影响更大。',
            en: '(200 · 80 + 50 · 20) : 250 = 68. The larger amount counts more.'
          }
        },
        {
          q: {
            de: 'Du vergleichst „Milch früh“ und „Milch spät“. Was darf sich zwischen den beiden Versuchen unterscheiden?',
            zh: '你比较“先加奶”和“后加奶”。两次实验之间，什么可以不同？',
            en: 'You compare “milk early” and “milk late”. What may differ between the two experiments?'
          },
          options: [
            { de: 'die Größe der Tasse', zh: '杯子的大小', en: 'the size of the cup' },
            { de: 'nur der Zeitpunkt, zu dem die Milch dazukommt', zh: '只有加奶的时刻', en: 'only the moment at which the milk is added' },
            { de: 'die Menge der Milch', zh: '奶的量', en: 'the amount of milk' }
          ],
          answer: 1,
          explain: { de: 'Sonst weiß man nicht, was den Unterschied gemacht hat.', zh: '否则就不知道差别是什么造成的。', en: 'Otherwise one does not know what made the difference.' }
        }
      ]
    }
  ]
});
