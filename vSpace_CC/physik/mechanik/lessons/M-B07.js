/* M-B07 · Die schiefe Ebene / 斜面 / The inclined plane */
Lab.lesson({
  id: 'M-B07',
  requires: ['sims/incline.js', { src: 'sims/incline3d.js', module: true }],
  sim: () => Sims.incline3d({ m: 200, h: 25, s: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { m: 200, h: 25, s: 0, parts: false, hide: true, records: [], locked: ['m', 'h', 's', 'parts', 'record'] },
      text: {
        de: 'Rampen für Rollstühle, Serpentinenstraßen im Gebirge, ein Brett zum Hochrollen einer Schubkarre: Das alles sind [[schiefe_ebene]]n. Wozu sind sie gut?\n\nIm Versuch steht ein Wagen mit leichtgängigen Rädern auf einem Brett. Zusammen mit einer Auflegemasse hat er m = 200 g, also die [[gewichtskraft]] **G = 1,96 N**. Hängst du ihn senkrecht an den Kraftmesser, zeigt dieser 1,96 N.\n\nDer Weg von der Marke A zur Marke B ist **l = 50 cm** lang. Das Stativ hebt B um **h = 25 cm** über A. Der Kraftmesser zieht den Wagen **parallel zum Brett**.',
        zh: '轮椅坡道、山区的盘山公路、把手推车推上去用的木板：这些都是[[schiefe_ebene]]。它们有什么用呢？\n\n实验中，一辆轮子很灵活的小车停在木板上。加上一个配重，它的质量是 m = 200 g，所以[[gewichtskraft]] **G = 1.96 N**。如果把它竖直挂在测力计上，读数就是 1.96 N。\n\n从标记 A 到标记 B 的路程是 **l = 50 cm**。支架把 B 抬到比 A 高 **h = 25 cm** 的地方。测力计**沿木板方向**拉小车。',
        en: 'Ramps for wheelchairs, hairpin roads in the mountains, a plank for pushing a wheelbarrow up: these are all [[schiefe_ebene]]s. What are they good for?\n\nIn the experiment a cart with smooth wheels stands on a board. Together with a slotted weight it has m = 200 g, so its [[gewichtskraft]] is **G = 1.96 N**. If you hang it straight on the spring balance, it shows 1.96 N.\n\nThe path from mark A to mark B is **l = 50 cm** long. The stand lifts B by **h = 25 cm** above A. The spring balance pulls the cart **parallel to the board**.'
      }
    },
    {
      type: 'predict',
      sim: { hide: true, locked: ['m', 'h', 's', 'parts', 'record'] },
      text: {
        de: 'B liegt halb so hoch, wie der Weg l lang ist (h = 25 cm, l = 50 cm). Welche Kraft brauchst du, um den Wagen (G = 1,96 N) langsam hochzuziehen?',
        zh: 'B 的高度是路程 l 的一半（h = 25 cm，l = 50 cm）。要把小车（G = 1.96 N）慢慢拉上去，需要多大的力？',
        en: 'B is half as high as the path l is long (h = 25 cm, l = 50 cm). What force do you need to pull the cart (G = 1.96 N) up slowly?'
      },
      options: [
        { de: '0,98 N – die Hälfte von G', zh: '0.98 N——G 的一半', en: '0.98 N – half of G' },
        { de: '1,96 N – genauso viel wie G', zh: '1.96 N——和 G 一样', en: '1.96 N – as much as G' },
        { de: '0,49 N – ein Viertel von G', zh: '0.49 N——G 的四分之一', en: '0.49 N – a quarter of G' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['m', 'h', 'parts', 'record'] },
      text: {
        de: 'Ziehe den Wagen von A bis **B** (s = 50 cm). Nimm den Regler „Weg s“ oder ziehe im 3D-Bild den Wagen oder den Kraftmesser das Brett hinauf. Beobachte die Anzeige.',
        zh: '把小车从 A 拉到 **B**（s = 50 cm）。可以用“路程 s”滑块，也可以在 3D 画面里沿木板向上拖小车或测力计。观察读数。',
        en: 'Pull the cart from A to **B** (s = 50 cm). Use the slider "distance s" or drag the cart or the spring balance up the board in the 3D view. Watch the reading.'
      },
      goal: s => s.s === 50 && s.h === 25,
      done: {
        de: 'Auf dem ganzen Weg zeigt der Kraftmesser **0,98 N** – halb so viel wie G. Die schiefe Ebene spart Kraft. Dafür musst du den Wagen 50 cm weit ziehen, um ihn nur 25 cm hoch zu bringen.',
        zh: '整个过程中测力计都显示 **0.98 N**——只有 G 的一半。斜面可以省力。但为了把小车升高 25 cm，你要拉动 50 cm。',
        en: 'All the way the spring balance shows **0.98 N** – half of G. The inclined plane saves force. In return you have to pull the cart 50 cm to raise it only 25 cm.'
      }
    },
    {
      type: 'task',
      sim: { s: 0, records: [], locked: ['m', 'parts'] },
      text: {
        de: 'Stelle **drei verschiedene Höhen** h ein und trage jeweils die Messwerte ein. Vergleiche in der Tabelle die Zeilen **h / l** und **F / G**.',
        zh: '调出**三个不同的高度** h，每次都记录数据。比较表格中 **h / l** 和 **F / G** 这两行。',
        en: 'Set **three different heights** h and record the values each time. Compare the rows **h / l** and **F / G** in the table.'
      },
      goal: s => new Set(s.records.filter(r => r.m === 200).map(r => r.h)).size >= 3,
      done: {
        de: 'In jeder Spalte ist **F / G = h / l**. Je flacher die Ebene, desto kleiner die Kraft. Bei h = 10 cm brauchst du zum Beispiel nur 0,39 N – ein Fünftel von G.',
        zh: '每一列都有 **F / G = h / l**。斜面越平缓，需要的力就越小。例如 h = 10 cm 时，只需要 0.39 N——G 的五分之一。',
        en: 'In every column **F / G = h / l**. The flatter the plane, the smaller the force. At h = 10 cm, for example, you need only 0.39 N – a fifth of G.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['m', 'parts'] },
      text: {
        de: 'Die Kraft, mit der der Wagen das Brett hinunter will, heißt [[hangabtriebskraft]] F<sub>H</sub>. Um den Wagen zu halten oder langsam hochzuziehen, musst du genau so stark ziehen:\n\n<span class="formula">F = G · h / l</span>\n\nDabei ist h die Höhe und l die Länge der schiefen Ebene. Das Verhältnis h / l gibt an, wie steil die Ebene ist. Auf Verkehrsschildern steht es oft in Prozent: 10 % Steigung heißt 10 m Höhe auf 100 m waagerechte Strecke. Bei so flachen Steigungen ist das fast dasselbe wie h / l.',
        zh: '小车沿木板往下滑的那个力叫做[[hangabtriebskraft]] F<sub>H</sub>。要拉住小车或者把它慢慢拉上去，你的拉力必须正好这么大：\n\n<span class="formula">F = G · h / l</span>\n\n其中 h 是斜面的高度，l 是斜面的长度。比值 h / l 表示斜面有多陡。交通标志上常用百分数表示坡度：10 % 的坡度表示水平方向每前进 100 m，升高 10 m。坡度这么小时，它和 h / l 几乎一样。',
        en: 'The force with which the cart wants to roll down the board is called the [[hangabtriebskraft]] F<sub>H</sub>. To hold the cart or pull it up slowly, you must pull exactly this hard:\n\n<span class="formula">F = G · h / l</span>\n\nHere h is the height and l the length of the inclined plane. The ratio h / l tells you how steep the plane is. Road signs often give it in per cent: a 10 % gradient means 10 m of height for 100 m of horizontal distance. For such gentle slopes this is almost the same as h / l.'
      }
    },
    {
      type: 'predict',
      sim: { m: 400, h: 10, s: 0, hide: true, locked: ['m', 'h', 's', 'parts', 'record'] },
      text: {
        de: 'Jetzt liegen mehr Massestücke auf dem Wagen: m = 400 g, G = 3,92 N. Die Höhe ist h = 10 cm. Welche Zugkraft erwartest du?',
        zh: '现在小车上加了更多配重：m = 400 g，G = 3.92 N。高度 h = 10 cm。你预计拉力是多少？',
        en: 'Now there are more weights on the cart: m = 400 g, G = 3.92 N. The height is h = 10 cm. What pulling force do you expect?'
      },
      options: [
        { de: '0,78 N', zh: '0.78 N', en: '0.78 N' },
        { de: '0,39 N', zh: '0.39 N', en: '0.39 N' },
        { de: '1,96 N', zh: '1.96 N', en: '1.96 N' },
        { de: '3,92 N', zh: '3.92 N', en: '3.92 N' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['m', 'h', 'parts'] },
      text: {
        de: 'Ziehe den Wagen nach B und trage die Messwerte ein.',
        zh: '把小车拉到 B，然后记录数据。',
        en: 'Pull the cart to B and record the values.'
      },
      goal: s => s.s === 50 && s.records.some(r => r.m === 400 && r.h === 10),
      done: {
        de: 'F = 3,92 N · 10 cm / 50 cm = **0,78 N**. Doppelte Last, doppelte Kraft – bei gleicher Neigung.',
        zh: 'F = 3.92 N × 10 cm ÷ 50 cm = **0.78 N**。在倾斜程度相同时，物重加倍，拉力也加倍。',
        en: 'F = 3.92 N · 10 cm / 50 cm = **0.78 N**. Double the load, double the force – at the same slope.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['parts'] },
      text: {
        de: 'Schau dir in der Tabelle die letzten beiden Zeilen an: Immer ist **F · l = G · h**.\n\nWer den Wagen senkrecht um h hochhebt, braucht die große Kraft G auf dem kurzen Weg h. Auf der schiefen Ebene braucht man die kleine Kraft F, aber auf dem langen Weg l. Das ist wieder die [[goldene_regel]], wie bei Hebel und Flaschenzug. Auch die schiefe Ebene ist ein [[kraftwandler]].',
        zh: '看看表格的最后两行：总是 **F · l = G · h**。\n\n如果把小车竖直提高 h，就要在短短的距离 h 上用大力 G；在斜面上只需要小力 F，但要走更长的路程 l。这又是[[goldene_regel]]，和杠杆、滑轮组一样。斜面也是一种[[kraftwandler]]。',
        en: 'Look at the last two rows of the table: always **F · l = G · h**.\n\nLifting the cart straight up by h takes the large force G over the short distance h. On the inclined plane you need the small force F, but over the long path l. This is the [[goldene_regel]] again, as with the lever and the block and tackle. The inclined plane is a [[kraftwandler]], too.'
      }
    },
    {
      type: 'task',
      sim: { m: 200, h: 25, s: 25, locked: ['m', 's', 'record'] },
      text: {
        de: 'Wohin wirkt eigentlich die Gewichtskraft des Wagens? Schalte **„Kraftzerlegung zeigen“** ein und stelle die steilste Ebene ein (**h = 30 cm**).',
        zh: '小车的重力到底朝哪个方向？打开**“显示力的分解”**，并调到最陡的斜面（**h = 30 cm**）。',
        en: 'Where does the weight of the cart actually point? Switch on **"Show force components"** and set the steepest plane (**h = 30 cm**).'
      },
      goal: s => s.parts && s.h === 30,
      done: {
        de: 'Die Gewichtskraft G zeigt senkrecht nach unten. Man kann sie in zwei Teilkräfte zerlegen:\n\n<ul><li>die [[hangabtriebskraft]] F<sub>H</sub> parallel zum Brett (hier 1,18 N) – sie muss der Kraftmesser ausgleichen,</li><li>die [[normalkraft]] F<sub>N</sub> senkrecht zum Brett (hier 1,57 N) – sie drückt den Wagen auf das Brett, und das Brett hält dagegen.</li></ul>\n\nAchtung: 1,18 N + 1,57 N ist **nicht** 1,96 N. Die Teilkräfte addieren sich als Pfeile (gestrichelte Linien), nicht als Zahlen.',
        zh: '重力 G 竖直向下。可以把它分解成两个分力：\n\n<ul><li>平行于木板的[[hangabtriebskraft]] F<sub>H</sub>（这里是 1.18 N）——测力计要平衡的就是它；</li><li>垂直于木板的[[normalkraft]] F<sub>N</sub>（这里是 1.57 N）——它把小车压在木板上，木板顶住它。</li></ul>\n\n注意：1.18 N + 1.57 N **不等于** 1.96 N。分力是按箭头相加（看虚线），而不是把数字直接相加。',
        en: 'The weight G points straight down. It can be split into two components:\n\n<ul><li>the [[hangabtriebskraft]] F<sub>H</sub> parallel to the board (here 1.18 N) – the spring balance has to balance it,</li><li>the [[normalkraft]] F<sub>N</sub> perpendicular to the board (here 1.57 N) – it presses the cart onto the board, and the board pushes back.</li></ul>\n\nCareful: 1.18 N + 1.57 N is **not** 1.96 N. The components add as arrows (dashed lines), not as numbers.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['m', 's', 'record'] },
      text: {
        de: 'Mach die Ebene nun ganz flach (**h = 5 cm**). Wie ändern sich F<sub>H</sub> und F<sub>N</sub>?',
        zh: '现在把斜面调到最平（**h = 5 cm**）。F<sub>H</sub> 和 F<sub>N</sub> 怎样变化？',
        en: 'Now make the plane very flat (**h = 5 cm**). How do F<sub>H</sub> and F<sub>N</sub> change?'
      },
      goal: s => s.parts && s.h === 5,
      done: {
        de: 'Die Hangabtriebskraft wird klein (0,20 N), die Normalkraft fast so groß wie G (1,95 N). Je flacher die Ebene, desto mehr drückt der Wagen nur noch auf das Brett. Auf einem waagerechten Tisch ist F<sub>H</sub> null und F<sub>N</sub> = G.',
        zh: '下滑分力变小了（0.20 N），垂直分力几乎和 G 一样大（1.95 N）。斜面越平，小车就越是只压在木板上。在水平桌面上，F<sub>H</sub> 为零，F<sub>N</sub> = G。',
        en: 'The downhill force becomes small (0.20 N), the normal force almost as large as G (1.95 N). The flatter the plane, the more the cart just presses on the board. On a level table F<sub>H</sub> is zero and F<sub>N</sub> = G.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Auf der [[schiefe_ebene|schiefen Ebene]] braucht man weniger Kraft als beim senkrechten Heben: **F = G · h / l**.</li><li>Dafür ist der Weg länger: **F · l = G · h** ([[goldene_regel]]).</li><li>Die Gewichtskraft lässt sich zerlegen in die [[hangabtriebskraft]] (parallel zur Ebene) und die [[normalkraft]] (senkrecht zur Ebene).</li><li>Je steiler die Ebene, desto größer die Hangabtriebskraft.</li></ul>\n\nIn Wirklichkeit kommt noch Reibung dazu. Darum geht es in der nächsten Lektion.',
        zh: '**小结**\n\n<ul><li>在[[schiefe_ebene]]上拉物体比竖直提起它省力：**F = G · h / l**。</li><li>但要走更长的路程：**F · l = G · h**（[[goldene_regel]]）。</li><li>重力可以分解为[[hangabtriebskraft]]（平行于斜面）和[[normalkraft]]（垂直于斜面）。</li><li>斜面越陡，下滑分力越大。</li></ul>\n\n实际上还有摩擦力。下一课就讲摩擦。',
        en: '**Summary**\n\n<ul><li>On a [[schiefe_ebene]] you need less force than for lifting straight up: **F = G · h / l**.</li><li>In return the path is longer: **F · l = G · h** ([[goldene_regel]]).</li><li>The weight can be split into the [[hangabtriebskraft]] (parallel to the plane) and the [[normalkraft]] (perpendicular to the plane).</li><li>The steeper the plane, the larger the downhill force.</li></ul>\n\nIn reality there is also friction. That is the topic of the next lesson.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine Kiste (G = 600 N) wird über eine 3 m lange Rampe auf eine 1 m hohe Ladefläche geschoben. Welche Kraft braucht man ohne Reibung?', zh: '把一个箱子（G = 600 N）沿 3 m 长的斜板推上 1 m 高的车厢。不计摩擦，需要多大的力？', en: 'A crate (G = 600 N) is pushed up a 3 m long ramp onto a 1 m high truck bed. What force is needed without friction?' },
          options: [{ de: '200 N', zh: '200 N', en: '200 N' }, { de: '600 N', zh: '600 N', en: '600 N' }, { de: '1800 N', zh: '1800 N', en: '1800 N' }],
          answer: 0,
          explain: { de: 'F<sub>H</sub> = G · h / l = 600 N · 1 m / 3 m = 200 N. Man braucht ein Drittel der Kraft, schiebt dafür aber 3 m statt 1 m.', zh: 'F<sub>H</sub> = G · h / l = 600 N × 1 m ÷ 3 m = 200 N。只需要三分之一的力，但要推 3 m 而不是 1 m。', en: 'F<sub>H</sub> = G · h / l = 600 N × 1 m ÷ 3 m = 200 N. You need a third of the force, but push 3 m instead of 1 m.' }
        },
        {
          q: { de: 'Warum führen Straßen im Gebirge in Serpentinen den Berg hinauf?', zh: '山区的公路为什么修成盘山公路？', en: 'Why do mountain roads climb in hairpin bends?' },
          options: [{ de: 'Der Weg wird länger, dafür ist die Steigung kleiner – Autos brauchen weniger Kraft.', zh: '路变长了，但坡度变小了——汽车需要的力更小。', en: 'The road gets longer but the gradient smaller – cars need less force.' }, { de: 'Der Weg wird kürzer.', zh: '路变短了。', en: 'The road gets shorter.' }, { de: 'Die Autos werden leichter.', zh: '汽车变轻了。', en: 'The cars get lighter.' }],
          answer: 0,
          explain: { de: 'Serpentinen sind eine schiefe Ebene: Bei gleicher Höhe ist der Weg länger und die Steigung kleiner, also auch die Hangabtriebskraft. Die Autos brauchen weniger Kraft, fahren aber weiter.', zh: '盘山公路就是斜面：高度相同时路程更长、坡度更小，下滑力也更小。汽车需要的力更小，但要开更远。', en: 'Hairpin roads are an inclined plane: for the same height the road is longer and less steep, so the downhill force is smaller too. Cars need less force but drive further.' }
        },
        {
          q: { de: 'Ein Wagen steht auf einer schiefen Ebene. Man macht die Ebene steiler. Was passiert?', zh: '小车停在斜面上。把斜面调得更陡，会怎样？', en: 'A cart stands on an inclined plane. The plane is made steeper. What happens?' },
          options: [{ de: 'Die Hangabtriebskraft wird größer, die Normalkraft kleiner.', zh: '下滑分力变大，垂直分力变小。', en: 'The downhill force gets larger, the normal force smaller.' }, { de: 'Beide werden größer.', zh: '两个分力都变大。', en: 'Both get larger.' }, { de: 'Die Gewichtskraft wird größer.', zh: '重力变大。', en: 'The weight gets larger.' }],
          answer: 0,
          explain: { de: 'Die Gewichtskraft bleibt gleich. Sie wird nur anders aufgeteilt: Je steiler, desto mehr wirkt hangabwärts (F<sub>H</sub> steigt) und desto weniger drückt der Wagen auf die Ebene (F<sub>N</sub> sinkt).', zh: '重力不变，只是分解方式不同：坡越陡，沿斜面向下的分力越大（F<sub>H</sub> 增大），压在斜面上的力越小（F<sub>N</sub> 减小）。', en: 'The weight stays the same. It is just split differently: the steeper, the more acts down the slope (F<sub>H</sub> rises) and the less the cart presses on the plane (F<sub>N</sub> falls).' }
        },
        {
          q: { de: 'Spart man mit einer schiefen Ebene Arbeit, also „Kraft mal Weg“?', zh: '用斜面能节省“力 × 距离”（也就是功）吗？', en: 'Does an inclined plane save "force times distance" (work)?' },
          options: [{ de: 'Nein, die kleinere Kraft wirkt auf einem längeren Weg: F · l = G · h.', zh: '不能，力变小了，但路程变长了：F · l = G · h。', en: 'No, the smaller force acts over a longer path: F · l = G · h.' }, { de: 'Ja, man spart Kraft und Weg.', zh: '能，既省力又省距离。', en: 'Yes, you save force and distance.' }, { de: 'Ja, aber nur bei steilen Ebenen.', zh: '能，但只有很陡的斜面才行。', en: 'Yes, but only on steep planes.' }],
          answer: 0,
          explain: { de: 'Nein: Die kleinere Kraft F<sub>H</sub> wirkt auf dem längeren Weg l. Weil F<sub>H</sub> = G · h / l, ist F<sub>H</sub> · l = G · h – genau die Arbeit, die man auch beim senkrechten Heben braucht. Das ist die Goldene Regel der Mechanik.', zh: '不省：较小的力 F<sub>H</sub> 作用在较长的路程 l 上。因为 F<sub>H</sub> = G · h / l，所以 F<sub>H</sub> · l = G · h——正好等于竖直提升所做的功。这就是机械的“黄金法则”。', en: 'No: the smaller force F<sub>H</sub> acts over the longer distance l. Since F<sub>H</sub> = G · h / l, F<sub>H</sub> · l = G · h – exactly the work needed to lift straight up. That is the golden rule of mechanics.' }
        }
      ]
    }
  ]
});
