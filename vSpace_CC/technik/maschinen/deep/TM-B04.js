/* TM-B04 · Wissen: Schraube und Gewinde */
Lab.deep({
  id: 'TM-B04',
  lead: {
    de: 'Eine Schraube tauscht Weg gegen Kraft. Deine Hand läuft einen Meter, und dafür presst das Gewinde mit der Kraft eines Elefanten.',
    zh: '螺旋用路程换力量。你的手走一米，螺纹就能压出一头大象那么大的力。',
    en: 'A screw trades distance for force. Your hand travels a metre, and in return the thread presses with the force of an elephant.'
  },
  seen: {
    de: 'Der Wagenheber: 5000 N, 20 cm langer Hebel, 40 mm hoch.\n\n<table><tr><th>Ganghöhe</th><th>Umdrehungen</th><th>Handkraft ohne Reibung</th><th>mit Reibung</th><th>losgelassen</th></tr><tr><td>4 mm</td><td>10</td><td>16 N</td><td>54 N</td><td>hält</td></tr><tr><td>8 mm</td><td>5</td><td>32 N</td><td>71 N</td><td>hält</td></tr><tr><td>10 mm</td><td>4</td><td>40 N</td><td>79 N</td><td>rutscht zurück</td></tr></table>',
    zh: '千斤顶：5000 N，手柄长 20 cm，升高 40 mm。\n\n<table><tr><th>螺距</th><th>圈数</th><th>没有摩擦时手的力</th><th>有摩擦</th><th>松手后</th></tr><tr><td>4 mm</td><td>10</td><td>16 N</td><td>54 N</td><td>停住</td></tr><tr><td>8 mm</td><td>5</td><td>32 N</td><td>71 N</td><td>停住</td></tr><tr><td>10 mm</td><td>4</td><td>40 N</td><td>79 N</td><td>滑回去</td></tr></table>',
    en: 'The jack: 5000 N, a lever 20 cm long, 40 mm high.\n\n<table><tr><th>pitch</th><th>turns</th><th>force of the hand without friction</th><th>with friction</th><th>let go</th></tr><tr><td>4 mm</td><td>10</td><td>16 N</td><td>54 N</td><td>holds</td></tr><tr><td>8 mm</td><td>5</td><td>32 N</td><td>71 N</td><td>holds</td></tr><tr><td>10 mm</td><td>4</td><td>40 N</td><td>79 N</td><td>slips back</td></tr></table>'
  },
  why: {
    de: '**Warum spart eine Rampe Kraft?** Um eine Kiste senkrecht zu heben, musst du ihr ganzes Gewicht tragen. Auf der Rampe trägt der Boden den größten Teil. Dafür ist der Weg länger. Weg mal Kraft bleibt gleich: Das ist die Goldene Regel der Mechanik.\n\n**Wie wird daraus eine Schraube?** Eine Rampe, die 3 cm steigt und 1 m lang ist, passt in keine Hosentasche. Um einen Stab gewickelt schon. Beim Drehen gleitet die Mutter die Rampe hinauf. Ob sich die Schraube dreht oder die Mutter, ist gleich.\n\n**Was ist die [[ganghoehe|Ganghöhe]]?** Das Stück, um das sich die Schraube bei einer Umdrehung verschiebt. Du kannst sie messen: Lege ein Lineal an und zähle, wie viele Rillen auf 1 cm kommen.\n\n**Warum hilft ein langer Hebel?** Er verlängert den Weg der Hand. Ein doppelt so langer Schraubenschlüssel braucht nur die halbe Kraft für dasselbe [[drehmoment|Drehmoment]]. Deshalb kann man kleine Schrauben mit einem langen Schlüssel auch leicht abreißen.\n\n**Warum ist die Reibung hier so groß?** Die ganze Last drückt auf die schräge Fläche des Gewindes und schleift beim Drehen darüber. Mehr als zwei Drittel deiner Arbeit werden bei 4 mm zu Wärme. Fett hilft beim Drehen.\n\n**Warum ist diese Reibung trotzdem nützlich?** Sie hält. Auf einer flachen Rampe bleibt eine Kiste von allein liegen, auf einer steilen rutscht sie. Genauso ist es beim Gewinde: Ist es flach genug, bleibt die Schraube stehen, egal wie stark die Last drückt. Das heißt [[selbsthemmung|Selbsthemmung]].\n\n**Warum haben Schrauben die Gewinde meist rechts herum?** Dreht man im Uhrzeigersinn, gehen sie hinein. Für Rechtshänder ist das die kräftigere Bewegung. Am linken Fahrradpedal ist es andersherum, sonst würde es sich beim Treten langsam losdrehen.',
    zh: '**斜坡为什么省力？** 竖直提箱子，要承担它的全部重量。在斜坡上，坡面承担了大部分，代价是路更长。路程乘以力保持不变：这就是力学的黄金法则。\n\n**它怎样变成螺旋？** 一段升高 3 cm、长 1 m 的斜坡，装不进口袋。绕在杆子上就行了。转动时，螺母沿斜坡滑上去。转螺丝还是转螺母，都一样。\n\n**什么是[[ganghoehe|螺距]]？** 就是螺丝转一圈移动的距离。你可以量：把尺子贴上去，数数 1 cm 里有几道槽。\n\n**长手柄为什么有用？** 它让手走的路更长。扳手长一倍，同样的[[drehmoment|力矩]]只需一半的力。所以用长扳手也很容易把小螺丝拧断。\n\n**这里的摩擦为什么这么大？** 整个负载都压在螺纹的斜面上，转动时在上面磨。螺距 4 mm 时，你做的功有三分之二以上变成了热。涂点油脂，转起来就轻松些。\n\n**这种摩擦为什么仍然有用？** 它能撑住。缓坡上的箱子自己停着不动，陡坡上的会滑下来。螺纹也一样：只要够缓，不管压得多重，螺丝都停在原处。这就叫[[selbsthemmung|自锁]]。\n\n**螺丝为什么大多是右旋？** 顺时针转就拧进去。对惯用右手的人来说，这个动作更有力。自行车左边的脚踏板正好相反，否则蹬着蹬着就会慢慢松开。',
    en: '**Why does a ramp save force?** To lift a crate straight up you have to carry its whole weight. On the ramp the surface carries the greatest part. In return the way is longer. Distance times force stays the same: this is the golden rule of mechanics.\n\n**How does it become a screw?** A ramp that rises 3 cm and is 1 m long fits into no trouser pocket. Wound round a rod it does. When it turns, the nut slides up the ramp. Whether the screw turns or the nut makes no difference.\n\n**What is the [[ganghoehe|pitch]]?** The distance by which the screw shifts in one turn. You can measure it: hold a ruler against it and count how many grooves there are in 1 cm.\n\n**Why does a long lever help?** It lengthens the path of the hand. A spanner twice as long needs only half the force for the same [[drehmoment|torque]]. That is why it is also easy to tear off small screws with a long spanner.\n\n**Why is the friction so large here?** The whole load presses on the slanting surface of the thread and scrapes over it when turning. With 4 mm more than two thirds of your work become heat. Grease helps with turning.\n\n**Why is this friction useful all the same?** It holds. On a gentle ramp a crate stays put by itself, on a steep one it slides. It is the same with the thread: if it is gentle enough, the screw stays where it is, no matter how strongly the load presses. This is called [[selbsthemmung|self-locking]].\n\n**Why do screws mostly have right-hand threads?** If you turn them clockwise, they go in. For right-handers this is the stronger movement. On the left pedal of a bicycle it is the other way round, otherwise it would slowly come loose as you pedal.'
  },
  formula: {
    intro: { de: 'Wie viel Kraft braucht die Hand, wenn nichts reibt?', zh: '没有摩擦时，手需要多大的力？', en: 'How much force does the hand need if nothing rubs?' },
    eq: { de: 'Handkraft = Last · Ganghöhe : Weg der Hand', zh: '手的力 = 重物 · 螺距 : 手走的路', en: 'force of the hand = load · pitch : path of the hand' },
    read: {
      de: 'Der Weg der Hand bei einer Umdrehung ist der Umfang des Kreises: 6,28 · Hebellänge.',
      zh: '转一圈时手走的路，就是圆的周长：6.28 · 手柄长度。',
      en: 'The path of the hand in one turn is the circumference of the circle: 6.28 · length of the lever.'
    },
    symbols: [[{ de: 'Ganghöhe', zh: '螺距', en: 'pitch' }, { de: 'Verschiebung bei einer Umdrehung', zh: '转一圈移动的距离', en: 'shift in one turn' }]],
    example: {
      de: 'Ein Schraubstock hat eine Ganghöhe von 5 mm und einen 15 cm langen Griff. Du drückst mit 60 N.\n\n1. Weg der Hand: 6,28 · 150 = 942 mm\n\n2. Verstärkung: 942 : 5 = 188\n\n3. Spannkraft ohne Reibung: 188 · 60 = 11 280 N\n\n4. Mit Reibung bleibt etwa ein Viertel: 11 280 : 4 = 2820 N, so viel, wie 282 kg wiegen',
      zh: '一把台钳，螺距 5 mm，手柄长 15 cm。你用 60 N 的力。\n\n1. 手走的路：6.28 · 150 = 942 mm\n\n2. 放大倍数：942 : 5 = 188\n\n3. 没有摩擦时的夹紧力：188 · 60 = 11 280 N\n\n4. 有摩擦时剩下大约四分之一：11 280 : 4 = 2820 N，相当于 282 kg 重物的重量',
      en: 'A vice has a pitch of 5 mm and a handle 15 cm long. You press with 60 N.\n\n1. Path of the hand: 6.28 · 150 = 942 mm\n\n2. Amplification: 942 : 5 = 188\n\n3. Clamping force without friction: 188 · 60 = 11,280 N\n\n4. With friction about a quarter remains: 11,280 : 4 = 2820 N, as much as 282 kg weigh'
    }
  },
  mistakes: [
    {
      claim: { de: '„Mit einer Schraube gewinnt man Energie.“', zh: '“用螺旋能多得能量。”', en: '"With a screw you gain energy."' },
      fix: {
        de: 'Man gewinnt Kraft und zahlt mit Weg. Die Arbeit wird durch die Reibung sogar größer.',
        zh: '得到的是力，付出的是路程。因为有摩擦，做的功反而更多。',
        en: 'You gain force and pay with distance. Because of friction the work even gets larger.'
      }
    },
    {
      claim: { de: '„Ein grobes Gewinde hält fester.“', zh: '“粗螺纹拧得更紧。”', en: '"A coarse thread holds more firmly."' },
      fix: {
        de: 'Bei gleichem Drehmoment presst ein feines Gewinde stärker und löst sich schwerer. Grobe Gewinde gehen schneller hinein und passen für Holz.',
        zh: '力矩相同时，细螺纹压得更紧，也更不容易松开。粗螺纹拧得快，适合木头。',
        en: 'With the same torque a fine thread presses harder and comes loose less easily. Coarse threads go in faster and suit wood.'
      }
    },
    {
      claim: { de: '„Die Reibung stört nur.“', zh: '“摩擦只会碍事。”', en: '"Friction is only a nuisance."' },
      fix: {
        de: 'Ohne Reibung würde sich jede Schraube unter Last sofort wieder herausdrehen.',
        zh: '没有摩擦，每颗受力的螺丝都会立刻自己转出来。',
        en: 'Without friction every screw under load would turn out again at once.'
      }
    }
  ],
  life: {
    de: '**Papierschraube.** Schneide ein rechtwinkliges Dreieck aus Papier, färbe die lange Kante und wickle es um einen Stift.\n\n**Flasche.** Mit einem Schraubverschluss presst du mit zwei Fingern so fest zu, dass selbst Sprudel dicht bleibt. Wie viele Umdrehungen sind es?\n\n**Wendeltreppe und Passstraße.** Auch sie sind aufgewickelte Rampen: lang und flach statt kurz und steil.\n\n**Archimedische Schraube.** Eine Schraube in einem Rohr fördert Wasser oder Getreide nach oben. Es gibt sie seit über 2000 Jahren, und in Kläranlagen läuft sie noch heute.',
    zh: '**纸螺旋。** 剪一个直角三角形的纸片，把长边涂上颜色，绕在笔上。\n\n**瓶子。** 用螺旋瓶盖，两根手指就能拧得连汽水都不漏气。一共转几圈？\n\n**旋转楼梯和盘山公路。** 它们也是卷起来的斜坡：又长又缓，而不是又短又陡。\n\n**阿基米德螺旋。** 管子里的螺旋能把水或粮食往上送。它已有 2000 多年历史，如今还在污水处理厂里转动。',
    en: '**Paper screw.** Cut a right-angled triangle out of paper, colour the long edge and wind it round a pencil.\n\n**Bottle.** With a screw cap you press so hard with two fingers that even fizzy drinks stay sealed. How many turns is it?\n\n**Spiral staircase and mountain road.** They too are ramps wound up: long and gentle instead of short and steep.\n\n**Archimedes’ screw.** A screw in a pipe moves water or grain upwards. It has existed for more than 2000 years, and it still runs in sewage plants today.'
  },
  quiz: [
    {
      q: {
        de: 'Auf 1 cm einer Schraube kommen 8 Rillen. Wie groß ist die Ganghöhe?',
        zh: '一颗螺丝 1 cm 里有 8 道槽。螺距是多少？',
        en: 'There are 8 grooves on 1 cm of a screw. How large is the pitch?'
      },
      options: [{ de: '0,8 mm', zh: '0.8 mm', en: '0.8 mm' }, { de: '8 mm', zh: '8 mm', en: '8 mm' }, { de: '1,25 mm', zh: '1.25 mm', en: '1.25 mm' }],
      answer: 2,
      explain: { de: '10 mm : 8 = 1,25 mm', zh: '10 mm : 8 = 1.25 mm', en: '10 mm : 8 = 1.25 mm' }
    },
    {
      q: {
        de: 'Du nimmst einen dreimal so langen Schraubenschlüssel. Für dasselbe Drehmoment brauchst du …',
        zh: '你换了一把三倍长的扳手。要得到同样的力矩，你需要……',
        en: 'You take a spanner three times as long. For the same torque you need …'
      },
      options: [
        { de: 'ein Drittel der Kraft', zh: '三分之一的力', en: 'a third of the force' },
        { de: 'die gleiche Kraft', zh: '同样的力', en: 'the same force' },
        { de: 'dreimal so viel Kraft', zh: '三倍的力', en: 'three times the force' }
      ],
      answer: 0,
      explain: { de: 'Dafür läuft die Hand dreimal so weit.', zh: '代价是手要走三倍的路。', en: 'In return the hand travels three times as far.' }
    },
    {
      q: { de: 'Wann rutscht ein Gewinde von allein zurück?', zh: '螺纹什么时候会自己滑回去？', en: 'When does a thread slip back by itself?' },
      options: [
        { de: 'wenn es sehr flach ist', zh: '很缓的时候', en: 'when it is very gentle' },
        { de: 'wenn es steil und gut geölt ist', zh: '很陡而且油很足的时候', en: 'when it is steep and well oiled' },
        { de: 'wenn die Last sehr schwer ist', zh: '负载很重的时候', en: 'when the load is very heavy' }
      ],
      answer: 1,
      explain: {
        de: 'Die Steigung muss größer sein, als die Reibung halten kann. Das Gewicht der Last spielt dabei keine Rolle.',
        zh: '坡度要大到摩擦撑不住才行，和负载的重量无关。',
        en: 'The slope has to be larger than friction can hold. The weight of the load plays no part in this.'
      }
    }
  ],
  ledger: [
    { v: 16, calc: () => 5000 * 4 / (2 * Math.PI * 200), note: 'rounded' },
    { v: 32, calc: () => 5000 * 8 / (2 * Math.PI * 200), note: 'rounded' },
    { v: 40, calc: () => 5000 * 10 / (2 * Math.PI * 200), note: 'rounded' },
    { v: 54, calc: () => 5000 * 0.01 * Math.tan(Math.atan(4 / (20 * Math.PI)) + Math.atan(0.15)) / 0.2, note: 'rounded' },
    { v: 71, calc: () => 5000 * 0.01 * Math.tan(Math.atan(8 / (20 * Math.PI)) + Math.atan(0.15)) / 0.2, note: 'rounded' },
    { v: 79, calc: () => 5000 * 0.01 * Math.tan(Math.atan(10 / (20 * Math.PI)) + Math.atan(0.15)) / 0.2, note: 'rounded' },
    { v: 942, calc: () => 6.28 * 150, note: '' },
    { v: 188, calc: () => 942 / 5, note: 'rounded' },
    { v: 11280, calc: () => 188 * 60, note: '' },
    { v: 2820, calc: () => 11280 / 4, note: '' },
    { v: 1.25, calc: () => 10 / 8, note: '' },
    { v: 0.3, calc: () => 15.9 / 53.9, note: 'text: more than two thirds lost' }
  ]
});
