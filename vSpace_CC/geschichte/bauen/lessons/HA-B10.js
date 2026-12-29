/* HA-B10 · Dujiangyan: einen Fluss teilen ohne Staudamm / 都江堰：不筑大坝，把江水分开 / Dujiangyan: dividing a river without a dam */
Lab.lesson({
  id: 'HA-B10',
  requires: [{ src: 'sims/dujiang3d.js', module: true }],
  sim: () => Sims.dujiang3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'teilen', h: 2.5, locked: ['h'] },
      text: {
        de: 'Der Fluss **Min** kommt in China aus den Bergen. Früher gab es im Sommer Hochwasser und im Frühjahr zu wenig Wasser für die Felder. Um **256 v. Chr.** ließ der Statthalter **Li Bing** eine Anlage bauen, die beides löst: **Dujiangyan**.\n\nEin Staudamm fehlt. Es gibt nur einen Damm mitten im Fluss, eine Kurve, ein niedriges Wehr und eine Engstelle. Die Anlage bewässert bis heute Felder.',
        zh: '中国的**岷江**从大山里流出来。从前，夏天闹洪水，春天田里又缺水。大约**公元前 256 年**，蜀郡太守**李冰**主持修建了一项工程，两个问题一起解决，这就是**都江堰**。\n\n它没有拦江大坝，只有一道江心的堤、一个弯道、一道低堰和一个窄口。直到今天，它还在灌溉农田。',
        en: 'The river **Min** in China comes out of the mountains. In the past there were floods in summer and too little water for the fields in spring. Around **256 BC** the governor **Li Bing** had a system built that solves both: **Dujiangyan**.\n\nThere is no dam across the river. There is only a dyke in the middle of the river, a bend, a low weir and a narrow gate. The system waters fields to this day.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'teilen', h: 1.5, hide: true, locked: ['h'] },
      text: {
        de: 'Der Damm teilt den Fluss in zwei Arme. Der innere ist **schmal, aber tiefer**, der äußere **breit und flach**. Der innere führt zu den Feldern. Wohin fließt der größere Teil, wenn der Fluss wenig Wasser führt?',
        zh: '江心的堤把江水分成两条。内江**窄而深**，外江**宽而浅**。内江通往农田。江水少的时候，大部分水流到哪边？',
        en: 'The dyke divides the river into two arms. The inner one is **narrow but deeper**, the outer one **wide and shallow**. The inner one leads to the fields. Where does the larger part flow when the river carries little water?'
      },
      options: [
        { de: 'in den inneren, tieferen Arm', zh: '流进较深的内江', en: 'into the inner, deeper arm' },
        { de: 'in den äußeren, breiteren Arm', zh: '流进较宽的外江', en: 'into the outer, wider arm' },
        { de: 'immer genau halb und halb', zh: '永远一半一半', en: 'always exactly half and half' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'teilen', h: 2.5, reset: true },
      text: {
        de: 'Vergleiche den **niedrigsten** und den **höchsten** Wasserstand.',
        zh: '比较**最低**水位和**最高**水位。',
        en: 'Compare the **lowest** and the **highest** water level.'
      },
      goal: s => s.seen.includes('t:1.5') && s.seen.includes('t:4.5'),
      done: {
        de: 'Bei Niedrigwasser gehen 60 % zu den Feldern, bei Hochwasser nur noch 40 %. Kein Mensch muss dafür etwas verstellen: Bei wenig Wasser zählt die **Tiefe**, bei viel Wasser die **Breite**. Überliefert ist genau diese Regel, vier zu sechs.',
        zh: '枯水时，60% 流向农田；涨水时，只有 40%。不需要有人去调节：水少时起作用的是**深**，水多时起作用的是**宽**。古人把这叫作“四六分水”。',
        en: 'At low water 60% go to the fields, at high water only 40%. Nobody has to adjust anything: with little water the **depth** counts, with much water the **width**. Exactly this rule has been handed down, four to six.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'sand', ort: 'gerade', hide: true, locked: ['ort'] },
      text: {
        de: 'Ein Fluss bringt Sand und Kies mit, der über den Grund rollt. Ein Kanal soll möglichst **wenig** davon bekommen. Wo zweigt man ihn ab?',
        zh: '江水带着泥沙和卵石，它们沿着河底滚动。要让水渠里进的沙石尽量**少**，应该从哪里分水？',
        en: 'A river brings sand and gravel that roll along the bed. A canal should get as **little** of it as possible. Where do you let it branch off?'
      },
      options: [
        { de: 'innen in der Kurve', zh: '弯道内侧', en: 'on the inside of the bend' },
        { de: 'an einem geraden Stück', zh: '直段上', en: 'on a straight stretch' },
        { de: 'außen in der Kurve', zh: '弯道外侧', en: 'on the outside of the bend' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'sand', ort: 'gerade', reset: true },
      text: { de: 'Probiere die **anderen beiden** Stellen aus.', zh: '试一试**另外两个**位置。', en: 'Try the **other two** places.' },
      goal: s => s.seen.includes('s:aussen') && s.seen.includes('s:innen'),
      done: {
        de: 'In der Kurve drängt das schnelle Wasser an der Oberfläche nach außen. Am Grund fließt dafür langsames Wasser nach **innen** und nimmt den Kies mit. Außen kommt also klares Wasser an. Deshalb liegt Dujiangyan an einer Kurve. Die 20 % und 80 % entsprechen der alten Faustregel, zwei zu acht.',
        zh: '在弯道里，水面的快水冲向外侧；河底的慢水就流向**内侧**，把卵石也带过去。于是外侧得到的是清水。所以都江堰选在弯道处。20% 和 80% 来自古人的说法：“二八分沙”。',
        en: 'In the bend the fast water at the surface pushes outwards. In return slow water flows **inwards** along the bed and takes the gravel along. So clear water arrives on the outside. That is why Dujiangyan lies at a bend. The 20% and 80% follow the old rule of thumb, two to eight.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wehr', we: 'nein', zu: 1000, hide: true, locked: ['we', 'zu'] },
      text: {
        de: 'Vor den Feldern muss das Wasser durch eine **Engstelle** im Fels. Es kommt fünfmal so viel Wasser wie im Frühjahr. Ein Wehr gibt es noch nicht. Was geschieht davor?',
        zh: '进入农田之前，水要通过岩石中的一个**窄口**。现在来水量是春天的五倍，还没有修低堰。窄口前面会怎样？',
        en: 'Before the fields the water must pass a **narrow gate** in the rock. Five times as much water comes as in spring. There is no weir yet. What happens in front of it?'
      },
      options: [
        { de: 'Das Wasser steht so hoch wie im Frühjahr.', zh: '水位和春天一样。', en: 'The water stands as high as in spring.' },
        { de: 'Das Wasser staut sich hoch auf.', zh: '水被拦住，水位涨得很高。', en: 'The water piles up high.' },
        { de: 'Das Wasser fließt bergauf zurück.', zh: '水往山上倒流。', en: 'The water flows back uphill.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'wehr', we: 'nein', zu: 200, reset: true },
      text: {
        de: 'Lass **1600 m³/s** kommen, einmal **ohne** und einmal **mit** Wehr.',
        zh: '让来水达到 **1600 m³/s**，**没有**低堰和**有**低堰各试一次。',
        en: 'Let **1600 m³/s** arrive, once **without** and once **with** the weir.'
      },
      goal: s => s.seen.includes('w:nein:1600') && s.seen.includes('w:ja:1600'),
      done: {
        de: 'Ohne Wehr 10 m, mit Wehr nur 3,9 m. Sobald das Wasser über die niedrige Mauer steigt, läuft der Überschuss in den alten Fluss zurück. Weil das Wasser dort in einer Kurve wirbelt, reißt es auch viel Kies mit hinaus. Das Wehr heißt deshalb **Feishayan**, „Wehr des fliegenden Sandes“.',
        zh: '没有低堰时水位 10 m，有低堰时只有 3.9 m。水一旦漫过这道矮堰，多余的水就流回外江。这里的水在弯道里打旋，还把许多沙石一起甩出去，所以叫**飞沙堰**。',
        en: 'Without the weir 10 m, with it only 3.9 m. As soon as the water rises above the low wall, the surplus runs back into the old river. Because the water swirls in a bend there, it also sweeps much gravel out. The weir is therefore called **Feishayan**, "weir of the flying sand".'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'wehr', we: 'ja', zu: 1000 },
      text: {
        de: 'Ganz ohne Arbeit geht es nicht. Jeden Winter wurde ein Arm abgesperrt, und viele Menschen schaufelten den Kies heraus. Die überlieferte Regel lautet: **„Grab das Bett tief, bau das Wehr niedrig.“** Später legte man Eisenstücke in den Grund, wohl seit 1576. Sie zeigten, wie tief man graben musste.\n\nDämme baute man aus langen Bambuskörben voller Steine. Sie geben nach, ohne zu brechen.\n\nSeit 2000 ist Dujiangyan **Welterbe**. Heute helfen Tore aus Stahl und Beton. Die Wassermengen in unserem Modell sind gerundete Beispielwerte.',
        zh: '完全不用干活也不行。每年冬天，人们截断一条江，许多人下去把卵石挖出来。传下来的口诀是：**“深淘滩，低作堰。”** 后来（据记载是 1576 年）人们在河底埋下铁件，叫**卧铁**，挖到它就够深了。\n\n堤用装满石头的长竹笼垒成，会变形，却不会断。\n\n2000 年，都江堰列入**世界遗产**。今天还有钢铁和混凝土的闸门帮忙。模型里的水量是取整的示例值。',
        en: 'It does not work entirely without labour. Every winter one arm was closed off, and many people shovelled out the gravel. The rule handed down says: **"Dig the bed deep, build the weir low."** Later pieces of iron were laid in the bed, probably from 1576 on. They showed how deep to dig.\n\nDykes were built from long bamboo baskets full of stones. They give way without breaking.\n\nSince 2000 Dujiangyan has been a **World Heritage Site**. Today gates of steel and concrete help. The amounts of water in our model are rounded example values.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welcher Arm bekommt bei Hochwasser den größeren Teil?', zh: '涨水时，哪条江分到的水更多？', en: 'Which arm gets the larger part at high water?' },
          options: [
            { de: 'der schmale, tiefe', zh: '窄而深的', en: 'the narrow, deep one' },
            { de: 'der breite, flache', zh: '宽而浅的', en: 'the wide, shallow one' },
            { de: 'beide gleich viel', zh: '一样多', en: 'both the same' }
          ],
          answer: 1,
          explain: {
            de: 'Bei hohem Wasser zählt die Breite mehr als der Unterschied in der Tiefe.',
            zh: '水位高时，宽度比深度差更重要。',
            en: 'At high water the width counts more than the difference in depth.'
          }
        },
        {
          q: { de: 'Wo sammelt sich in einer Flusskurve der Kies?', zh: '在河流弯道处，卵石堆积在哪里？', en: 'Where does the gravel gather in a river bend?' },
          options: [
            { de: 'innen', zh: '内侧', en: 'on the inside' },
            { de: 'außen', zh: '外侧', en: 'on the outside' },
            { de: 'genau in der Mitte', zh: '正中间', en: 'exactly in the middle' }
          ],
          answer: 0,
          explain: { de: 'Die Strömung am Grund trägt ihn nach innen.', zh: '河底的水流把它带到内侧。', en: 'The current at the bed carries it inwards.' }
        },
        {
          q: { de: 'Was leistet das niedrige Wehr bei Hochwasser?', zh: '涨水时，低堰起什么作用？', en: 'What does the low weir do at high water?' },
          options: [
            { de: 'Es sperrt den Fluss ganz ab.', zh: '把江水完全堵住。', en: 'It closes the river completely.' },
            { de: 'Es drückt mehr Wasser zu den Feldern.', zh: '把更多的水压向农田。', en: 'It pushes more water to the fields.' },
            { de: 'Es lässt überschüssiges Wasser in den alten Fluss zurück.', zh: '让多余的水流回原来的河道。', en: 'It lets surplus water back into the old river.' }
          ],
          answer: 2,
          explain: { de: 'So bleibt der Wasserstand vor der Engstelle niedrig.', zh: '这样窄口前的水位就不会太高。', en: 'In this way the level in front of the gate stays low.' }
        },
        {
          q: { de: 'Was wäre bei einem sehr hohen Wehr schlecht?', zh: '如果堰修得很高，有什么坏处？', en: 'What would be bad about a very high weir?' },
          options: [
            { de: 'Im Frühjahr käme kein Wasser mehr zu den Feldern.', zh: '春天农田里就没有水了。', en: 'In spring no water would reach the fields.' },
            {
              de: 'Bei Hochwasser stiege das Wasser stark, bevor es überläuft.',
              zh: '涨水时，水要涨得很高才会漫过去。',
              en: 'At high water the level would rise a lot before it runs over.'
            },
            { de: 'Der Fluss flösse schneller zum Meer.', zh: '江水会更快流进大海。', en: 'The river would flow to the sea faster.' }
          ],
          answer: 1,
          explain: { de: 'Darum die Regel: Bau das Wehr niedrig.', zh: '所以口诀说：低作堰。', en: 'Hence the rule: build the weir low.' }
        }
      ]
    }
  ]
});
