/* TM-B02 · Wissen: 3D-Druck */
Lab.deep({
  id: 'TM-B02',
  lead: {
    de: 'Aus einer Datei wird ein Ding, das man anfassen kann. Wer versteht, wie die Schichten entstehen, druckt schneller, schöner und mit weniger Abfall.',
    zh: '一个文件变成摸得着的东西。明白了层是怎样形成的，就能打印得更快、更漂亮、浪费更少。',
    en: 'A file becomes a thing that you can touch. Whoever understands how the layers arise prints faster, more beautifully and with less waste.'
  },
  seen: {
    de: 'Die Schachfigur:\n\n<table><tr><th>Höhe</th><th>Schichtdicke</th><th>innen gefüllt</th><th>Zeit</th><th>Kunststoff</th></tr><tr><td>3 cm</td><td>0,4 mm</td><td>ganz</td><td>6 min</td><td>3,8 g</td></tr><tr><td>3 cm</td><td>0,1 mm</td><td>ganz</td><td>26 min</td><td>3,8 g</td></tr><tr><td>6 cm</td><td>0,2 mm</td><td>ganz</td><td>103 min</td><td>30,6 g</td></tr><tr><td>6 cm</td><td>0,2 mm</td><td>zu 20 %</td><td>34 min</td><td>10,0 g</td></tr></table>\n\nDas aufrechte T misslang ohne Stützen, auf dem Kopf gelang es.',
    zh: '国际象棋棋子：\n\n<table><tr><th>高度</th><th>层厚</th><th>内部填充</th><th>时间</th><th>塑料</th></tr><tr><td>3 cm</td><td>0.4 mm</td><td>全满</td><td>6 min</td><td>3.8 g</td></tr><tr><td>3 cm</td><td>0.1 mm</td><td>全满</td><td>26 min</td><td>3.8 g</td></tr><tr><td>6 cm</td><td>0.2 mm</td><td>全满</td><td>103 min</td><td>30.6 g</td></tr><tr><td>6 cm</td><td>0.2 mm</td><td>20 %</td><td>34 min</td><td>10.0 g</td></tr></table>\n\n正立的 T 不用支撑就失败，倒立则成功。',
    en: 'The chess piece:\n\n<table><tr><th>height</th><th>layer height</th><th>filled inside</th><th>time</th><th>plastic</th></tr><tr><td>3 cm</td><td>0.4 mm</td><td>solid</td><td>6 min</td><td>3.8 g</td></tr><tr><td>3 cm</td><td>0.1 mm</td><td>solid</td><td>26 min</td><td>3.8 g</td></tr><tr><td>6 cm</td><td>0.2 mm</td><td>solid</td><td>103 min</td><td>30.6 g</td></tr><tr><td>6 cm</td><td>0.2 mm</td><td>to 20 %</td><td>34 min</td><td>10.0 g</td></tr></table>\n\nThe upright T failed without supports, on its head it succeeded.'
  },
  why: {
    de: '**Wie weiß der Drucker, wo er fahren soll?** Ein Programm schneidet das Modell in Gedanken in dünne Scheiben. Für jede Scheibe plant es den Weg der Düse: erst den Rand, dann die Füllung. Heraus kommt eine lange Liste von Befehlen, oft über 100 000 Zeilen.\n\n**Warum hält eine Schicht auf der nächsten?** Der Kunststoff kommt mit rund 200 Grad aus der Düse. Er schmilzt die Schicht darunter ganz leicht an und verschweißt mit ihr. Trotzdem bleibt die Grenze zwischen zwei Schichten die schwächste Stelle, wie bei der Maserung im Holz.\n\n**Warum kostet eine dünne [[schichtdicke|Schichtdicke]] so viel Zeit?** Die Düse fährt immer gleich schnell. Halb so dicke Schichten bedeuten: Sie muss den ganzen Weg doppelt so oft abfahren. Das Gewicht ändert sich nicht, denn es wird ja dieselbe Form gefüllt.\n\n**Wie schräg darf eine Wand sein?** Jede Schicht darf ein kleines Stück über die untere hinausragen. Als Faustregel gilt: bis etwa 45 Grad geht es gut. Bei stärkerem [[ueberhang|Überhang]] liegt mehr als die Hälfte des Strangs in der Luft und sackt ab.\n\n**Und eine Brücke zwischen zwei Säulen?** Das klappt erstaunlich oft! Die Düse spannt den Strang von einer Seite zur anderen wie eine Wäscheleine, und ein kleiner Lüfter lässt ihn sofort hart werden. Ein paar Zentimeter weit geht das. Beim T fehlt die zweite Säule.\n\n**Warum füllt man innen nur ein Gitter?** Wird ein Teil gebogen, arbeitet vor allem die Außenhaut. Das Innere muss sie nur auf Abstand halten. Knochen und Wellpappe machen es genauso.\n\n**Warum wird ein großes Teil so viel langsamer?** Das Volumen wächst in drei Richtungen zugleich. Dreimal so groß heißt 3 · 3 · 3 = 27-mal so viel Kunststoff. Deshalb druckt man erst ein kleines Probestück.',
    zh: '**打印机怎么知道往哪走？** 一个程序先把模型在想象中切成薄片，再为每一片规划喷嘴的路线：先画边，再填里面。结果是一长串指令，常常超过 100 000 行。\n\n**一层为什么能粘住另一层？** 塑料从喷嘴出来时大约 200 度，会把下面那层微微熔化，焊在一起。尽管如此，层与层之间仍是最弱的地方，就像木头的纹理。\n\n**为什么[[schichtdicke|层厚]]小就这么费时间？** 喷嘴总是以同样的速度移动。层厚减半，就得把全部路线走两倍的次数。重量不变，因为填满的是同样的形状。\n\n**墙可以斜到什么程度？** 每一层都可以比下面那层伸出一点点。经验法则：大约 45 度以内没问题。[[ueberhang|悬垂]]更厉害时，塑料条有一半以上悬在空中，就会往下塌。\n\n**两根柱子之间的桥呢？** 出人意料地常常能成功！喷嘴把塑料条从一边拉到另一边，像拉晾衣绳一样，小风扇让它立刻变硬。几厘米的距离没问题。T 缺的就是第二根柱子。\n\n**里面为什么只打网格？** 零件被弯曲时，主要是外壳在出力，里面只需把外壳撑开。骨头和瓦楞纸也是这样。\n\n**大的零件为什么慢那么多？** 体积在三个方向上同时增长。放大三倍，就是 3 · 3 · 3 = 27 倍的塑料。所以人们先打印一个小样。',
    en: '**How does the printer know where to go?** A program cuts the model into thin slices in its mind. For every slice it plans the path of the nozzle: first the edge, then the filling. The result is a long list of commands, often more than 100,000 lines.\n\n**Why does one layer hold on to the next?** The plastic comes out of the nozzle at about 200 degrees. It melts the layer below very slightly and welds to it. All the same the border between two layers remains the weakest place, like the grain in wood.\n\n**Why does a thin [[schichtdicke|layer height]] cost so much time?** The nozzle always moves at the same speed. Layers half as thick mean: it has to travel the whole path twice as often. The weight does not change, for the same shape is filled.\n\n**How slanting may a wall be?** Every layer may stick out a little beyond the lower one. As a rule of thumb it goes well up to about 45 degrees. With a stronger [[ueberhang|overhang]] more than half of the strand lies in the air and sags.\n\n**And a bridge between two columns?** That works astonishingly often! The nozzle stretches the strand from one side to the other like a washing line, and a small fan makes it hard at once. This works over a few centimetres. The T lacks the second column.\n\n**Why is only a grid filled in inside?** When a part is bent, it is mainly the outer skin that works. The inside only has to keep it at a distance. Bones and corrugated cardboard do it the same way.\n\n**Why does a large part become so much slower?** The volume grows in three directions at the same time. Three times as large means 3 · 3 · 3 = 27 times as much plastic. That is why you print a small sample first.'
  },
  formula: {
    intro: { de: 'Wie lange dauert ein Druck ungefähr?', zh: '打印大约要多久？', en: 'Roughly how long does a print take?' },
    eq: { de: 'Zeit = Volumen : (Schichtdicke · Strangbreite · Tempo)', zh: '时间 = 体积 : (层厚 · 线宽 · 速度)', en: 'time = volume : (layer height · strand width · speed)' },
    read: {
      de: 'Teile das Volumen durch das, was die Düse in einer Sekunde ablegt.',
      zh: '用体积除以喷嘴每秒铺下的塑料量。',
      en: 'Divide the volume by what the nozzle lays down in one second.'
    },
    symbols: [
      [
        { de: 'Strangbreite', zh: '线宽', en: 'strand width' },
        { de: 'meist so breit wie die Düsenöffnung, hier 0,4 mm', zh: '通常等于喷嘴口径，这里是 0.4 mm', en: 'usually as wide as the opening of the nozzle, here 0.4 mm' }
      ],
      [
        { de: 'Tempo', zh: '速度', en: 'speed' },
        { de: 'Weg der Düse in einer Sekunde, hier 50 mm', zh: '喷嘴每秒走的距离，这里是 50 mm', en: 'path of the nozzle in one second, here 50 mm' }
      ]
    ],
    example: {
      de: 'Ein voller Würfel mit 2 cm Kante, Schichtdicke 0,2 mm.\n\n1. Volumen: 20 · 20 · 20 = 8000 mm³\n\n2. Pro Sekunde: 0,2 · 0,4 · 50 = 4 mm³\n\n3. Zeit: 8000 : 4 = 2000 Sekunden, etwa 33 Minuten\n\n4. Schichten: 20 : 0,2 = 100',
      zh: '一个棱长 2 cm 的实心立方体，层厚 0.2 mm。\n\n1. 体积：20 · 20 · 20 = 8000 mm³\n\n2. 每秒：0.2 · 0.4 · 50 = 4 mm³\n\n3. 时间：8000 : 4 = 2000 秒，大约 33 分钟\n\n4. 层数：20 : 0.2 = 100',
      en: 'A solid cube with an edge of 2 cm, layer height 0.2 mm.\n\n1. Volume: 20 · 20 · 20 = 8000 mm³\n\n2. Per second: 0.2 · 0.4 · 50 = 4 mm³\n\n3. Time: 8000 : 4 = 2000 seconds, about 33 minutes\n\n4. Layers: 20 : 0.2 = 100'
    }
  },
  mistakes: [
    {
      claim: { de: '„Feinere Schichten machen das Teil stabiler und schwerer.“', zh: '“层越薄，零件越结实、越重。”', en: '"Finer layers make the part more stable and heavier."' },
      fix: {
        de: 'Schwerer wird es nicht. Die Oberfläche wird glatter, der Druck dauert länger.',
        zh: '不会更重。只是表面更光滑，打印时间更长。',
        en: 'It does not get heavier. The surface gets smoother, the print takes longer.'
      }
    },
    {
      claim: {
        de: '„Mit Stützen geht jede Form, also ist die Lage egal.“',
        zh: '“有支撑什么形状都行，所以怎么摆都无所谓。”',
        en: '"With supports every shape works, so the position does not matter."'
      },
      fix: {
        de: 'Stützen sind Abfall, kosten Zeit und hinterlassen Narben. Oft genügt es, das Teil umzudrehen.',
        zh: '支撑是废料，费时间，还会留下疤痕。常常只要把零件翻过来就行。',
        en: 'Supports are waste, cost time and leave scars. Often it is enough to turn the part over.'
      }
    },
    {
      claim: { de: '„20 % Füllung heißt 20 % der Zeit.“', zh: '“填充 20 % 就是 20 % 的时间。”', en: '"20 % filling means 20 % of the time."' },
      fix: {
        de: 'Die Außenwände sind immer voll. Bei der Figur blieb etwa ein Drittel der Zeit.',
        zh: '外壁总是实心的。棋子还需要大约三分之一的时间。',
        en: 'The outer walls are always solid. For the piece about a third of the time remained.'
      }
    }
  ],
  life: {
    de: '**Schichten sehen.** Halte ein gedrucktes Teil schräg ins Licht. Du siehst feine Rillen, und du erkennst, in welcher Lage es gedruckt wurde.\n\n**Brotscheiben.** Schneide eine Birne in gleich dicke Scheiben und setze sie wieder zusammen. Mit dünneren Scheiben wird die Form glatter.\n\n**Haken richtig drehen.** Ein gedruckter Haken bricht leicht zwischen den Schichten. Druckt man ihn liegend, laufen die Stränge entlang der Biegung, und er hält viel mehr.\n\n**Medizin.** Zahnschienen, Hörgeräte und Hüftgelenke sind für jeden Menschen anders. Genau dafür lohnt sich ein Drucker, denn er braucht keine Form.',
    zh: '**看层纹。** 把打印件斜着对着光，能看到细细的纹路，还能看出它是怎样摆着打印的。\n\n**切片。** 把一个梨切成同样厚的片，再拼回去。片越薄，形状越光滑。\n\n**挂钩要摆对。** 打印的挂钩容易在层间断开。平躺着打印，塑料条就沿着弯曲的方向走，结实得多。\n\n**医疗。** 牙套、助听器和髋关节，每个人的都不一样。打印机正适合做这些，因为它不需要模具。',
    en: '**Seeing layers.** Hold a printed part at an angle to the light. You see fine grooves and can tell in which position it was printed.\n\n**Slices.** Cut a pear into slices of equal thickness and put them together again. With thinner slices the shape becomes smoother.\n\n**Turning a hook the right way.** A printed hook easily breaks between the layers. If it is printed lying down, the strands run along the bend and it holds much more.\n\n**Medicine.** Dental splints, hearing aids and hip joints are different for every person. That is exactly what a printer is worthwhile for, because it needs no mould.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Teil ist 24 mm hoch und wird mit 0,3-mm-Schichten gedruckt. Wie viele Schichten sind das?',
        zh: '一个零件高 24 mm，层厚 0.3 mm。一共多少层？',
        en: 'A part is 24 mm high and is printed with 0.3 mm layers. How many layers is that?'
      },
      options: [{ de: '72', zh: '72', en: '72' }, { de: '80', zh: '80', en: '80' }, { de: '8', zh: '8', en: '8' }],
      answer: 1,
      explain: { de: '24 : 0,3 = 80', zh: '24 : 0.3 = 80', en: '24 : 0.3 = 80' }
    },
    {
      q: { de: 'Welche Form gelingt **ohne** Stützen am leichtesten?', zh: '哪种形状**不用**支撑最容易打印成功？', en: 'Which shape succeeds most easily **without** supports?' },
      options: [
        { de: 'ein Kegel mit der Spitze nach oben', zh: '尖端朝上的圆锥', en: 'a cone with its tip at the top' },
        { de: 'ein Pilz mit breitem Hut', zh: '伞盖很宽的蘑菇', en: 'a mushroom with a wide cap' },
        { de: 'ein Tisch mit vier Beinen, richtig herum', zh: '四条腿朝下的桌子', en: 'a table with four legs, the right way up' }
      ],
      answer: 0,
      explain: { de: 'Jede Schicht ist kleiner als die darunter.', zh: '每一层都比下面那层小。', en: 'Every layer is smaller than the one below.' }
    },
    {
      q: {
        de: 'Ein Teil wird in allen Richtungen **halb so groß** gedruckt, ganz gefüllt. Es braucht dann etwa …',
        zh: '一个实心零件各个方向都缩小**一半**来打印。大约需要……',
        en: 'A part is printed **half as large** in all directions, solid. It then needs about …'
      },
      options: [
        { de: 'die Hälfte der Zeit', zh: '一半的时间', en: 'half the time' },
        { de: 'ein Viertel der Zeit', zh: '四分之一的时间', en: 'a quarter of the time' },
        { de: 'ein Achtel der Zeit', zh: '八分之一的时间', en: 'an eighth of the time' }
      ],
      answer: 2,
      explain: { de: '2 · 2 · 2 = 8', zh: '2 · 2 · 2 = 8', en: '2 · 2 · 2 = 8' }
    }
  ],
  ledger: [
    { v: 8000, calc: () => 20 ** 3, note: '' },
    { v: 4, calc: () => 0.2 * 0.4 * 50, note: '' },
    { v: 2000, calc: () => 8000 / 4, note: '' },
    { v: 33, calc: () => 2000 / 60, note: 'rounded' },
    { v: 100, calc: () => 20 / 0.2, note: '' },
    { v: 27, calc: () => 3 ** 3, note: '' },
    { v: 80, calc: () => 24 / 0.3, note: '' },
    { v: 8, calc: () => 2 ** 3, note: '' },
    { v: 30.6, calc: () => 3.822 * 8, note: 'g' }
  ]
});
