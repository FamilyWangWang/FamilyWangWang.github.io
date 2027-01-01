/* GM-B05 · Warum immer Wasser aus dem Hahn kommt / 水龙头里为什么总有水 / Why there is always water in the tap */
Lab.lesson({
  id: 'GM-B05',
  requires: [{ src: 'sims/leitung3d.js', module: true }],
  sim: () => Sims.leitung3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'tag', u: 0, locked: ['u'] },
      text: {
        de: 'Jeder Mensch in Deutschland verbraucht zu Hause gut **120 Liter** Trinkwasser am Tag. Morgens duschen alle fast gleichzeitig, nachts braucht kaum jemand etwas.\n\nUnsere Modellstadt braucht **1200 m³** am Tag. Die Pumpe im Wasserwerk läuft Tag und Nacht gleich: 50 m³ in jeder Stunde. Auf dem Hügel steht ein **Speicher**.',
        zh: '在德国，每人每天在家里用掉 **120 多升**自来水。早上大家几乎同时洗澡，夜里几乎没人用水。\n\n我们的模型城市每天需要 **1200 m³**。水厂的水泵日夜不变：每小时 50 m³。小山上有一个**水池**。',
        en: 'Every person in Germany uses a good **120 litres** of drinking water a day at home. In the morning everybody showers at almost the same time, at night hardly anyone needs anything.\n\nOur model town needs **1200 m³** a day. The pump in the waterworks runs the same day and night: 50 m³ every hour. On the hill there is a **tank**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tag', u: 0, hide: true, locked: ['u'] },
      text: {
        de: 'Die grauen Balken zeigen den Verbrauch in jeder Stunde, die grüne Linie die Pumpe. Wann ist der Speicher am **vollsten**?',
        zh: '灰色柱子是每小时的用水量，绿线是水泵。水池什么时候**最满**？',
        en: 'The grey bars show the demand in every hour, the green line the pump. When is the tank **fullest**?'
      },
      options: [
        { de: 'um Mitternacht', zh: '午夜', en: 'at midnight' },
        { de: 'gegen 6 Uhr morgens', zh: '早上 6 点左右', en: 'around 6 in the morning' },
        { de: 'um 19 Uhr', zh: '晚上 7 点', en: 'at 7 in the evening' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'tag', u: 0, reset: true },
      text: {
        de: 'Geh durch den Tag bis **24 Uhr**. Wann ist der Speicher am vollsten, wann am leersten?',
        zh: '走完一天，直到 **24 点**。水池什么时候最满，什么时候最空？',
        en: 'Go through the day until **midnight**. When is the tank fullest, when emptiest?'
      },
      goal: s => ['u:6', 'u:21', 'u:24'].every(x => s.seen.includes(x)),
      done: {
        de: 'Solange weniger als 50 m³ je Stunde gebraucht werden, füllt sich der Speicher: bis 6 Uhr auf 305 m³. Dann steht die Stadt auf, und er leert sich. Zwischen 21 und 22 Uhr sind nur noch 45 m³ da.\n\nOhne Speicher müsste die Pumpe morgens 95 m³ in einer Stunde schaffen, fast doppelt so viel. Die meiste Zeit stünde sie halb ungenutzt herum.',
        zh: '只要每小时用水不到 50 m³，水池就在蓄水：到 6 点有 305 m³。然后全城起床，水池开始变空。21 点到 22 点之间只剩 45 m³。\n\n没有水池，水泵早上一小时就得送 95 m³，几乎是两倍，其余大部分时间却闲着一半。',
        en: 'As long as less than 50 m³ per hour is needed, the tank fills up: to 305 m³ by 6 o\'clock. Then the town gets up, and it empties. Between 9 and 10 in the evening only 45 m³ are left.\n\nWithout a tank the pump would have to manage 95 m³ in one hour in the morning, almost twice as much. Most of the time it would stand around half unused.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zonen', z: '120', hide: true, locked: ['z'] },
      text: {
        de: 'Die Stadt liegt am Hang: Häuser auf 0, 40 und 80 m Höhe. Am Hahn sollen **2 bis 6 bar** herrschen. Je 10 m unter dem Wasserspiegel bringen 1 bar. Hilft es, den Speicher auf **120 m** zu setzen?',
        zh: '城市建在山坡上：房子在 0、40 和 80 m 高处。水龙头处应有 **2 到 6 bar**。水面以下每 10 m 产生 1 bar。把水池建到 **120 m** 高有用吗？',
        en: 'The town lies on a slope: houses at heights of 0, 40 and 80 m. At the tap there should be **2 to 6 bar**. Every 10 m below the water level give 1 bar. Does it help to put the tank at **120 m**?'
      },
      options: [
        { de: 'Ja, überall passt es.', zh: '有用，处处合适。', en: 'Yes, it is right everywhere.' },
        { de: 'Nein, oben kommt dann gar nichts an.', zh: '没用，高处完全没水。', en: 'No, then nothing arrives at the top.' },
        { de: 'Oben ja, aber unten wird der Druck viel zu hoch.', zh: '高处行，但低处压强太大。', en: 'At the top yes, but below the pressure gets much too high.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'zonen', z: '90', reset: true },
      text: {
        de: 'Finde die Lösung, bei der **alle drei** Häuser zwischen 2 und 6 bar haben.',
        zh: '找出让**三栋**房子都在 2 到 6 bar 之间的办法。',
        en: 'Find the solution with which **all three** houses have between 2 and 6 bar.'
      },
      goal: s => s.seen.includes('z:drei') && s.seen.includes('z:120'),
      done: {
        de: 'Ein Speicher für alle geht nicht: Von oben bis unten sind es 80 m, also immer **8 bar** Unterschied. Zu wenig Druck heißt Tröpfeln, zu viel lässt Rohre und Dichtungen platzen.\n\nDarum teilt man bergige Städte in **Druckzonen**. Jede hat einen eigenen Speicher oder ein Ventil, das den Druck senkt.',
        zh: '一个水池照顾不了所有人：从高到低相差 80 m，压强总相差 **8 bar**。压强太小，水滴滴答答；太大，管道和密封圈会爆。\n\n所以山城要划分成几个**压力区**，每个区有自己的水池，或者装有减压阀。',
        en: 'One tank for all does not work: from top to bottom it is 80 m, so always a difference of **8 bar**. Too little pressure means dripping, too much makes pipes and seals burst.\n\nSo hilly towns are divided into **pressure zones**. Each has its own tank or a valve that lowers the pressure.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'netz', n: 'ast', b: 2, hide: true, locked: ['n', 'b'] },
      text: {
        de: 'Ein Bagger beschädigt Rohr **2**. Der Plan zeigt das Netz. Wie viele der fünf Häuser haben kein Wasser mehr?',
        zh: '一台挖掘机弄坏了 **2** 号管道。图上是管网。五栋房子中有几栋断水？',
        en: 'A digger damages pipe **2**. The plan shows the network. How many of the five houses have no water any more?'
      },
      options: [{ de: 'vier', zh: '四栋', en: 'four' }, { de: 'eins', zh: '一栋', en: 'one' }, { de: 'zwei', zh: '两栋', en: 'two' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'netz', n: 'ast', b: 0, reset: true },
      text: {
        de: 'Zerbrich Rohr **1** und dann Rohr **2**, erst im Ast, dann im **Ring**.',
        zh: '先在树枝形管网里弄坏 **1** 号和 **2** 号管，再到**环形**里试。',
        en: 'Break pipe **1** and then pipe **2**, first in the branch, then in the **ring**.'
      },
      goal: s => s.seen.includes('n:ast:1') && s.seen.includes('n:ring:1') && s.seen.includes('n:ring:2'),
      done: {
        de: 'Im Ast hängt jedes Haus an allen Rohren davor. Bricht das erste, sind alle fünf trocken.\n\nIm Ring kommt das Wasser von **zwei Seiten**. Schiebt man links und rechts vom Bruch einen Riegel vor, versorgt die andere Seite alle weiter. Ein einziges zusätzliches Rohr macht das Netz viel sicherer. Erst **zwei** Brüche zugleich schneiden Häuser ab.',
        zh: '在树枝形管网里，每栋房子都依赖前面的所有管道。第一段断了，五栋全没水。\n\n环形管网里，水从**两边**来。把破口两侧的阀门关上，另一边继续供应所有人。只多一根管道，管网就可靠得多。要同时有**两处**破裂才会有房子断水。',
        en: 'In the branch every house depends on all the pipes before it. If the first one breaks, all five are dry.\n\nIn the ring the water comes from **two sides**. If you close a valve to the left and right of the break, the other side goes on supplying everyone. A single additional pipe makes the network much safer. Only **two** breaks at once cut houses off.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'netz', n: 'ring', b: 0 },
      text: {
        de: 'Auch Stromnetze und das Internet sind als Ringe und Maschen gebaut, aus demselben Grund.\n\nTrinkwasser wird in Deutschland streng geprüft. Trotzdem gehen unterwegs einige Prozent durch undichte Rohre verloren, in manchen Ländern sogar mehr als ein Drittel.\n\n**Zum Ausprobieren:** Lies morgens und abends den Wasserzähler ab. Wie viel verbraucht ihr pro Person? Achte auf blaue Schilder mit „H“: Dort steckt ein Hydrant im Boden.',
        zh: '电网和互联网也建成环状和网状，原因相同。\n\n德国的自来水检查很严格。但输送途中仍有百分之几从破漏的管道流失，在有些国家甚至超过三分之一。\n\n**动手试试：** 早晚各读一次水表，算算你家每人用多少水。在德国街上留意写着“H”的牌子：那里的地下有消火栓。',
        en: 'Power grids and the internet are also built as rings and meshes, for the same reason.\n\nDrinking water is strictly checked in Germany. Still, a few per cent are lost on the way through leaking pipes, in some countries even more than a third.\n\n**Try it out:** read the water meter in the morning and in the evening. How much do you use per person? In German streets look out for signs with an “H”: there is a hydrant in the ground.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'In einer Stunde werden 80 m³ verbraucht, die Pumpe liefert 50 m³. Was macht der Speicher?',
            zh: '某小时用水 80 m³，水泵送 50 m³。水池怎样变化？',
            en: 'In one hour 80 m³ are used, the pump delivers 50 m³. What does the tank do?'
          },
          options: [
            { de: 'Er verliert 30 m³.', zh: '减少 30 m³。', en: 'It loses 30 m³.' },
            { de: 'Er gewinnt 30 m³.', zh: '增加 30 m³。', en: 'It gains 30 m³.' },
            { de: 'Er bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }
          ],
          answer: 0,
          explain: { de: 'Die Differenz kommt aus dem Speicher.', zh: '差额由水池补上。', en: 'The difference comes from the tank.' }
        },
        {
          q: {
            de: 'Der Wasserspiegel liegt 35 m über einem Hahn. Wie groß ist dort der Druck des ruhenden Wassers ungefähr?',
            zh: '水面比水龙头高 35 m。水静止时那里的压强约是多少？',
            en: 'The water level is 35 m above a tap. Roughly what is the pressure of the water at rest there?'
          },
          options: [{ de: '35 bar', zh: '35 bar', en: '35 bar' }, { de: '0,35 bar', zh: '0.35 bar', en: '0.35 bar' }, { de: '3,5 bar', zh: '3.5 bar', en: '3.5 bar' }],
          answer: 2,
          explain: { de: '1 bar je 10 m.', zh: '每 10 m 为 1 bar。', en: '1 bar per 10 m.' }
        },
        {
          q: {
            de: 'Ein Netz wie ein Ast: Werk – Rohr 1 – Haus 1 – Rohr 2 – … – Haus 8. Rohr 6 bricht. Wie viele Häuser sind trocken?',
            zh: '树枝形管网：水厂—1 号管—1 号房—2 号管—……—8 号房。6 号管破裂。几栋房子断水？',
            en: 'A network like a branch: plant – pipe 1 – house 1 – pipe 2 – … – house 8. Pipe 6 breaks. How many houses are dry?'
          },
          options: [{ de: '6', zh: '6', en: '6' }, { de: '3', zh: '3', en: '3' }, { de: '2', zh: '2', en: '2' }],
          answer: 1,
          explain: { de: 'Die Häuser 6, 7 und 8.', zh: '6、7、8 号房。', en: 'Houses 6, 7 and 8.' }
        },
        {
          q: {
            de: 'Der Strom fällt für zwei Stunden aus, die Pumpe steht. Warum haben die Häuser trotzdem Wasser?',
            zh: '停电两小时，水泵停了。房子里为什么还有水？',
            en: 'The power fails for two hours, the pump stands still. Why do the houses still have water?'
          },
          options: [
            {
              de: 'Der Speicher liegt hoch, das Wasser drückt von selbst hinunter.',
              zh: '水池建在高处，水靠自重压下来。',
              en: 'The tank lies high up, the water presses down by itself.'
            },
            { de: 'Die Hähne haben Batterien.', zh: '水龙头里有电池。', en: 'The taps have batteries.' },
            { de: 'Wasser fließt nur ohne Strom.', zh: '没有电水才会流。', en: 'Water only flows without electricity.' }
          ],
          answer: 0,
          explain: { de: 'Solange der Speicher nicht leer ist, genügt die Höhe.', zh: '只要水池没空，高度就够了。', en: 'As long as the tank is not empty, the height is enough.' }
        }
      ]
    }
  ]
});
