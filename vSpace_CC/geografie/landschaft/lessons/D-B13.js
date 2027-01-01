/* D-B13 · Der Wasserfall, der rückwärts wandert / 向后走的瀑布 / The waterfall that walks backwards */
Lab.lesson({
  id: 'D-B13',
  requires: [{ src: 'sims/fall3d.js', module: true }],
  sim: () => Sims.fall3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'zyklus', p: 0, locked: ['p'] },
      text: {
        de: 'An den **Niagarafällen** zwischen den USA und Kanada stürzt ein ganzer Fluss gut 50 m in die Tiefe. Ein Wasserfall sieht aus, als bliebe er für immer an seinem Platz.\n\nIm Modell ist das Flussbett aufgeschnitten. Oben liegt eine Platte aus **hartem** Gestein (grau), darunter **weiches** (braun).',
        zh: '在美国和加拿大之间的**尼亚加拉瀑布**，整条河从 50 多米高处落下。瀑布看上去好像永远待在原地。\n\n模型把河床切开了。上面是一层**坚硬**的岩石（灰色），下面是**较软**的岩石（棕色）。',
        en: 'At **Niagara Falls** between the USA and Canada a whole river plunges more than 50 m. A waterfall looks as if it stayed in its place for ever.\n\nIn the model the river bed is cut open. On top lies a slab of **hard** rock (grey), below it **soft** rock (brown).'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zyklus', p: 0, hide: true, locked: ['p'] },
      text: { de: 'Wo nagt das Wasser am schnellsten?', zh: '水在哪里侵蚀得最快？', en: 'Where does the water gnaw fastest?' },
      options: [
        { de: 'oben an der harten Kante', zh: '上面坚硬的边缘', en: 'at the top at the hard edge' },
        { de: 'unten am weichen Gestein hinter dem Aufprall', zh: '下面水落处后方的软岩', en: 'below at the soft rock behind the impact' },
        { de: 'weit draußen im ruhigen Fluss', zh: '远处平静的河里', en: 'far out in the calm river' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zyklus', p: 0, reset: true },
      text: { de: 'Verfolge alle **fünf** Schritte.', zh: '看完全部**五个**步骤。', en: 'Follow all **five** steps.' },
      goal: s => [0, 1, 2, 3, 4].every(i => s.seen.includes('p:' + i)),
      done: {
        de: 'Das stürzende Wasser wirbelt Steine im Kreis, sie schleifen ein tiefes **Becken** aus. Spritzwasser und Wirbel höhlen das weiche Gestein aus, die harte Platte hängt über. Irgendwann ist sie zu schwer und **bricht ab**.\n\nDanach beginnt alles von vorn, nur ein Stück weiter **flussaufwärts**.',
        zh: '落下的水卷着石头打转，磨出一个深**潭**。飞溅的水和旋涡掏空软岩，坚硬的石板就悬在外面。总有一天它太重，**断裂**掉落。\n\n然后一切重新开始，只是更**靠上游**了一些。',
        en: 'The plunging water whirls stones round in circles, and they grind out a deep **pool**. Spray and eddies hollow out the soft rock, the hard slab overhangs. Some day it is too heavy and **breaks off**.\n\nThen everything starts again, only a little further **upstream**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'gestein', b: 'gleich', j: 4, hide: true, locked: ['b', 'j'] },
      text: {
        de: 'Ein anderer Fluss fällt über eine Stufe aus **überall gleichem**, weichem Gestein, ohne harte Platte. Wie sieht die Stufe nach langer Zeit aus?',
        zh: '另一条河流过一个台阶，岩石**处处一样**软，没有坚硬的石板。很久以后台阶会是什么样？',
        en: 'Another river falls over a step of soft rock that is **the same everywhere**, without a hard slab. What does the step look like after a long time?'
      },
      options: [
        { de: 'Sie ist zu einer flachen Rampe geworden.', zh: '变成了平缓的斜坡。', en: 'It has become a gentle ramp.' },
        { de: 'Sie ist noch steiler und höher.', zh: '变得更陡更高。', en: 'It is even steeper and higher.' },
        { de: 'Sie steht genauso da wie am Anfang.', zh: '和开始时一模一样。', en: 'It stands there just as at the start.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'gestein', b: 'gleich', j: 0, reset: true },
      text: {
        de: 'Lass die Zeit bei **beiden** Arten von Untergrund bis Stufe 4 laufen.',
        zh: '让**两种**岩石的时间都走到第 4 级。',
        en: 'Let time run to level 4 for **both** kinds of rock.'
      },
      goal: s => s.seen.includes('gleich:4') && s.seen.includes('schicht:4'),
      done: {
        de: 'In gleichmäßigem Gestein wird auch die obere Kante abgetragen. Die Stufe flacht ab und wird zu **Stromschnellen**.\n\nEine harte Deckplatte schützt die Kante. So bleibt der Wasserfall steil, während er rückwärts wandert.',
        zh: '岩石均匀时，上面的边缘也会被磨掉。台阶变缓，成了**急流**。\n\n坚硬的盖层保护着边缘，所以瀑布在后退时仍然陡直。',
        en: 'In uniform rock the upper edge is worn away too. The step flattens and turns into **rapids**.\n\nA hard cap protects the edge. So the waterfall stays steep while it walks backwards.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zeit', z: 12, hide: true, locked: ['z'] },
      text: {
        de: 'Seit dem Ende der letzten Eiszeit, in rund **12 000 Jahren**, sind die Niagarafälle etwa **11 km** zurückgewandert. Wie viel ist das im Durchschnitt pro Jahr?',
        zh: '自上次冰期结束以来，约 **12 000 年**里，尼亚加拉瀑布后退了大约 **11 km**。平均每年多少？',
        en: 'Since the end of the last ice age, in about **12,000 years**, Niagara Falls have walked back about **11 km**. How much is that per year on average?'
      },
      options: [
        { de: 'knapp 1 mm', zh: '不到 1 mm', en: 'just under 1 mm' },
        { de: 'knapp 1 m', zh: '不到 1 m', en: 'just under 1 m' },
        { de: 'knapp 100 m', zh: '不到 100 m', en: 'just under 100 m' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zeit', z: 0, reset: true },
      text: {
        de: 'Lass **12 000 Jahre** vergehen und beobachte, was hinter dem Wasserfall zurückbleibt.',
        zh: '让 **12 000 年**过去，看看瀑布走后留下了什么。',
        en: 'Let **12,000 years** pass and watch what the waterfall leaves behind.'
      },
      goal: s => s.seen.includes('z:12'),
      done: {
        de: '11 000 m in 12 000 Jahren sind rund **0,9 m pro Jahr**. Zurück bleibt eine lange **Schlucht**. Sie zeigt wie eine Spur, wo der Wasserfall früher war.\n\nHeute wandert er langsamer, nur etwa 0,3 m pro Jahr. Ein großer Teil des Wassers wird nämlich durch Kraftwerke geleitet, und die Kante ist an manchen Stellen befestigt.',
        zh: '12 000 年 11 000 m，约**每年 0.9 m**。留下的是一条长长的**峡谷**，像足迹一样标出瀑布曾经在哪里。\n\n如今它走得慢多了，每年只有约 0.3 m。因为很大一部分水被引去发电，有些地方的边缘也加固过。',
        en: '11,000 m in 12,000 years is about **0.9 m per year**. What remains is a long **gorge**. Like a trail it shows where the waterfall used to be.\n\nToday it walks more slowly, only about 0.3 m per year. For a large part of the water is led through power stations, and the edge is reinforced in some places.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'zyklus', p: 2 },
      text: {
        de: 'Der **Rheinfall** bei Schaffhausen ist der größte Wasserfall Mitteleuropas. Dort fällt das Wasser über harten Kalkstein, deshalb hat er sich seit der Eiszeit kaum verschoben.\n\n**Zum Ausprobieren:** Lege im Sandkasten eine flache Steinplatte auf feuchten Sand und gieße langsam Wasser über die Kante. Wann bricht die Platte ab? **Vorsicht** an echten Wasserfällen: Nie auf überhängende Kanten treten oder darunter stehen.',
        zh: '沙夫豪森的**莱茵瀑布**是中欧最大的瀑布。那里的水流过坚硬的石灰岩，所以自冰期以来几乎没有移动。\n\n**动手试试：** 在沙坑里把一块薄石板放在湿沙上，慢慢把水倒过边缘。石板什么时候掉下来？在真正的瀑布旁要**小心**：绝不要踩在悬空的边缘上，也不要站在下面。',
        en: 'The **Rhine Falls** near Schaffhausen are the largest waterfall in Central Europe. There the water falls over hard limestone, which is why they have hardly moved since the ice age.\n\n**Try it out:** in a sandpit lay a flat slab of stone on damp sand and slowly pour water over the edge. When does the slab break off? **Be careful** at real waterfalls: never step on overhanging edges or stand below them.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum bricht die harte Platte überhaupt ab?', zh: '坚硬的石板为什么会断？', en: 'Why does the hard slab break off at all?' },
          options: [
            { de: 'Das Wasser löst sie auf wie Zucker.', zh: '水像溶糖一样把它溶掉。', en: 'The water dissolves it like sugar.' },
            { de: 'Sie wird vom Wasser nach oben gedrückt.', zh: '水把它往上推。', en: 'It is pushed upwards by the water.' },
            { de: 'Unter ihr fehlt das weiche Gestein, das sie getragen hat.', zh: '下面托着它的软岩没有了。', en: 'The soft rock that carried it is missing below it.' }
          ],
          answer: 2,
          explain: {
            de: 'Ohne Stütze hängt sie frei und bricht unter ihrem eigenen Gewicht.',
            zh: '没有支撑，它悬空着，在自身重量下断裂。',
            en: 'Without support it hangs freely and breaks under its own weight.'
          }
        },
        {
          q: {
            de: 'Ein Wasserfall wandert 0,5 m im Jahr. Wie weit kommt er in 2000 Jahren?',
            zh: '一个瀑布每年后退 0.5 m。2000 年后退多远？',
            en: 'A waterfall walks 0.5 m per year. How far does it get in 2000 years?'
          },
          options: [{ de: '100 m', zh: '100 m', en: '100 m' }, { de: '1 km', zh: '1 km', en: '1 km' }, { de: '10 km', zh: '10 km', en: '10 km' }],
          answer: 1,
          explain: { de: '0,5 · 2000 = 1000 m.', zh: '0.5 × 2000 = 1000 m。', en: '0.5 · 2000 = 1000 m.' }
        },
        {
          q: { de: 'In welche Richtung wandert ein Wasserfall?', zh: '瀑布朝哪个方向移动？', en: 'In which direction does a waterfall walk?' },
          options: [
            { de: 'flussaufwärts, Richtung Quelle', zh: '向上游，朝着源头', en: 'upstream, towards the source' },
            { de: 'flussabwärts, Richtung Meer', zh: '向下游，朝着大海', en: 'downstream, towards the sea' },
            { de: 'immer nach Norden', zh: '总是向北', en: 'always northwards' }
          ],
          answer: 0,
          explain: { de: 'Die Kante bricht ab, die neue liegt weiter oben am Fluss.', zh: '边缘断掉后，新边缘在河的更上游。', en: 'The edge breaks off, the new one lies further up the river.' }
        },
        {
          q: {
            de: 'Du findest eine enge Schlucht, an deren oberem Ende ein Wasserfall liegt. Was ist die beste Erklärung?',
            zh: '你发现一条狭窄的峡谷，上端有一个瀑布。最好的解释是什么？',
            en: 'You find a narrow gorge with a waterfall at its upper end. What is the best explanation?'
          },
          options: [
            { de: 'Der Wasserfall hat die Schlucht beim Zurückwandern eingeschnitten.', zh: '瀑布后退时切出了这条峡谷。', en: 'The waterfall cut the gorge as it walked back.' },
            { de: 'Die Schlucht ist durch Wind entstanden.', zh: '峡谷是风形成的。', en: 'The gorge was made by wind.' },
            { de: 'Der Fluss fließt bergauf.', zh: '河水往山上流。', en: 'The river flows uphill.' }
          ],
          answer: 0,
          explain: {
            de: 'So ist auch die Schlucht unterhalb der Niagarafälle entstanden.',
            zh: '尼亚加拉瀑布下游的峡谷就是这样形成的。',
            en: 'The gorge below Niagara Falls came about in this way too.'
          }
        }
      ]
    }
  ]
});
