/* D-B08 · Wissen: Wanderdünen */
Lab.deep({
  id: 'D-B08',
  lead: {
    de: 'Ab einem bestimmten Tempo treibt der Wind Sandkörner vor sich her. Er trägt sie den flachen Hang im [[luv]] hinauf, am steilen Hang im [[lee]] rutschen sie hinunter. So wandert die ganze Düne, und kleine Dünen sind schneller als große.',
    zh: '风速超过一定数值，就能推着沙粒走。它把沙粒吹上平缓的[[luv]]，沙粒再从陡峭的[[lee]]滑下。整座沙丘就这样移动，而且小沙丘比大沙丘快。',
    en: 'Above a certain speed the wind drives grains of sand along. It carries them up the gentle [[luv]], and they slide down the steep [[lee]]. In this way the whole dune moves, and small dunes are faster than big ones.'
  },
  seen: {
    de: 'Zuerst der Wind:\n\n<table><tr><th>Wind</th><th>Sand im Modell</th></tr><tr><td>0 bis 5 m/s</td><td>nichts bewegt sich</td></tr><tr><td>6 m/s</td><td>1</td></tr><tr><td>8 m/s</td><td>27</td></tr><tr><td>10 m/s</td><td>125</td></tr><tr><td>15 m/s</td><td>1000</td></tr></table>\n\nDann die Dünen, jeweils 20 Jahre bei gleichem Wind:\n\n<table><tr><th>Höhe</th><th>pro Jahr</th><th>in 20 Jahren</th></tr><tr><td>5 m</td><td>20 m</td><td>400 m</td></tr><tr><td>10 m</td><td>10 m</td><td>200 m</td></tr><tr><td>20 m</td><td>5 m</td><td>100 m</td></tr></table>\n\nMit Strandhafer blieb die Düne stehen.',
    zh: '先看风：\n\n<table><tr><th>风速</th><th>模型中的沙量</th></tr><tr><td>0 到 5 m/s</td><td>什么都不动</td></tr><tr><td>6 m/s</td><td>1</td></tr><tr><td>8 m/s</td><td>27</td></tr><tr><td>10 m/s</td><td>125</td></tr><tr><td>15 m/s</td><td>1000</td></tr></table>\n\n再看沙丘，同样的风吹 20 年：\n\n<table><tr><th>高度</th><th>每年</th><th>20 年</th></tr><tr><td>5 m</td><td>20 m</td><td>400 m</td></tr><tr><td>10 m</td><td>10 m</td><td>200 m</td></tr><tr><td>20 m</td><td>5 m</td><td>100 m</td></tr></table>\n\n种上滨草后，沙丘停住了。',
    en: 'First the wind:\n\n<table><tr><th>wind</th><th>sand in the model</th></tr><tr><td>0 to 5 m/s</td><td>nothing moves</td></tr><tr><td>6 m/s</td><td>1</td></tr><tr><td>8 m/s</td><td>27</td></tr><tr><td>10 m/s</td><td>125</td></tr><tr><td>15 m/s</td><td>1000</td></tr></table>\n\nThen the dunes, 20 years each in the same wind:\n\n<table><tr><th>height</th><th>per year</th><th>in 20 years</th></tr><tr><td>5 m</td><td>20 m</td><td>400 m</td></tr><tr><td>10 m</td><td>10 m</td><td>200 m</td></tr><tr><td>20 m</td><td>5 m</td><td>100 m</td></tr></table>\n\nWith marram grass the dune stood still.'
  },
  why: {
    de: '**Warum fliegt der Sand nicht einfach davon?** Sandkörner sind dafür zu schwer. Der Wind hebt sie nur kurz an, und sie fallen im Bogen wieder herunter. Beim Aufprall stoßen sie neue Körner an. So hüpft der Sand über den Boden, meist nicht höher als bis zum Knie. Nur feiner Staub steigt hoch und reist weit.\n\n**Warum gibt es eine Mindestgeschwindigkeit?** Ein liegendes Korn wird von seinem Gewicht und von den Nachbarn festgehalten. Erst wenn der Wind stark genug zieht, löst es sich. Feuchter Sand braucht viel mehr Wind, denn das Wasser klebt die Körner zusammen.\n\n**Warum ist der Hang im Lee immer etwa gleich steil?** Trockener Sand kann nur einen Winkel von etwa 33° halten. Wird es steiler, rutscht er ab. Du kannst das mit Zucker prüfen: Schütte ihn zu einem Kegel auf. Der Kegel wird größer, aber nie steiler.\n\n**Wie entsteht aus einer Ebene eine Düne?** Es genügt ein Hindernis, zum Beispiel ein Grasbüschel. Dahinter ist der Wind schwächer, und Sand bleibt liegen. Der kleine Hügel bremst den Wind noch mehr und wächst.\n\n**Warum sind hohe Dünen langsamer?** Stell dir vor, der Sand eines Jahres wird wie eine Decke auf den Lee-Hang gelegt. Ist der Hang viermal so hoch, reicht derselbe Sand nur für eine viermal so dünne Decke. Also rückt die Düne nur ein Viertel so weit vor. Darum holen kleine Dünen große manchmal ein und verschmelzen mit ihnen.',
    zh: '**为什么沙子不会飞走？** 沙粒太重了。风只能把它们短暂抬起，然后划一道弧线落下。落地时又撞起别的沙粒。沙子就这样贴着地面跳，大多跳不过膝盖。只有细细的尘土才能升得高、飘得远。\n\n**为什么有一个最低风速？** 静止的沙粒被自己的重量和旁边的沙粒固定住。风力足够大时才能把它拉出来。湿沙需要更大的风，因为水把沙粒粘在一起。\n\n**为什么背风坡总是差不多一样陡？** 干沙最多只能堆到约 33° 的角度，再陡就滑下去。你可以用白糖试试：把它倒成一个圆锥，圆锥会越来越大，却不会越来越陡。\n\n**平地上怎么会出现沙丘？** 只要有一个障碍，比如一丛草。它后面风比较弱，沙子就留下来。小沙堆让风更慢，于是越长越大。\n\n**为什么高沙丘走得慢？** 想象把一年的沙像毯子一样铺在背风坡上。坡高四倍，同样的沙只能铺成四分之一厚的毯子，沙丘也就只前进四分之一。所以小沙丘有时会追上大沙丘，和它合在一起。',
    en: '**Why does the sand not simply fly away?** Grains of sand are too heavy for that. The wind lifts them only briefly, and they fall back in an arc. On landing they knock against new grains. So the sand hops over the ground, mostly no higher than your knee. Only fine dust rises high and travels far.\n\n**Why is there a minimum speed?** A grain lying on the ground is held by its weight and by its neighbours. Only when the wind pulls hard enough does it come loose. Damp sand needs much more wind, because the water glues the grains together.\n\n**Why is the lee slope always about equally steep?** Dry sand can hold only an angle of about 33°. If it gets steeper, it slides down. You can test this with sugar: pour it into a cone. The cone gets bigger, but never steeper.\n\n**How does a dune form on a plain?** An obstacle is enough, for example a tuft of grass. Behind it the wind is weaker, and sand stays there. The small mound slows the wind even more and grows.\n\n**Why are high dunes slower?** Imagine that the sand of one year is laid on the lee slope like a blanket. If the slope is four times as high, the same sand is only enough for a blanket a quarter as thick. So the dune advances only a quarter as far. That is why small dunes sometimes catch up with big ones and merge with them.'
  },
  formula: {
    intro: { de: 'So hängen Höhe und Tempo zusammen:', zh: '高度和速度的关系是：', en: 'This is how height and speed are connected:' },
    eq: { de: 'Tempo = Sandmenge pro Jahr : Höhe', zh: '速度 = 每年的沙量 : 高度', en: 'speed = amount of sand per year : height' },
    read: {
      de: 'Doppelte Höhe bedeutet halbes Tempo, solange der Wind gleich bleibt.',
      zh: '只要风不变，高度加倍，速度就减半。',
      en: 'Twice the height means half the speed, as long as the wind stays the same.'
    },
    symbols: [
      [
        { de: 'Sandmenge', zh: '沙量', en: 'amount of sand' },
        {
          de: 'Kubikmeter, die in einem Jahr über einen 1 m breiten Streifen des Kamms wehen; im Modell 100',
          zh: '一年内越过沙脊 1 m 宽度的沙，单位立方米；模型中是 100',
          en: 'cubic metres blown over a strip of the crest 1 m wide in one year; 100 in the model'
        }
      ],
      [{ de: 'Höhe', zh: '高度', en: 'height' }, { de: 'der Düne in m', zh: '沙丘的高度，单位 m', en: 'of the dune in m' }]
    ],
    example: {
      de: '1. Eine 4 m hohe Düne: 100 : 4 = 25 m pro Jahr\n\n2. Eine 25 m hohe Düne: 100 : 25 = 4 m pro Jahr\n\n3. Wann erreicht sie einen Weg, der 60 m entfernt ist? 60 : 4 = 15 Jahre',
      zh: '1. 高 4 m 的沙丘：100 : 4 = 每年 25 m\n\n2. 高 25 m 的沙丘：100 : 25 = 每年 4 m\n\n3. 它什么时候到达 60 m 外的小路？60 : 4 = 15 年',
      en: '1. A dune 4 m high: 100 : 4 = 25 m per year\n\n2. A dune 25 m high: 100 : 25 = 4 m per year\n\n3. When does it reach a path 60 m away? 60 : 4 = 15 years'
    }
  },
  mistakes: [
    {
      claim: { de: '„In einer Wanderdüne läuft der Sand als Ganzes vorwärts.“', zh: '“流动沙丘是整体向前滑动的。”', en: '"In a wandering dune the sand moves forward as a whole."' },
      fix: {
        de: 'Die meisten Körner liegen still im Innern. Nur die Oberfläche wandert: im Luv weg, im Lee dazu.',
        zh: '大多数沙粒静静地躺在里面，只有表层在动：从迎风坡取走，加到背风坡。',
        en: 'Most grains lie still inside. Only the surface moves: away on the windward side, added on the lee side.'
      }
    },
    {
      claim: { de: '„Die ganze Wüste besteht aus Dünen.“', zh: '“整个沙漠都是沙丘。”', en: '"The whole desert consists of dunes."' },
      fix: {
        de: 'In der Sahara ist nur etwa ein Viertel sandig. Das meiste ist Fels, Schotter und Kies.',
        zh: '撒哈拉只有约四分之一是沙地，大部分是岩石、碎石和砾石。',
        en: 'Only about a quarter of the Sahara is sandy. Most of it is rock, rubble and gravel.'
      }
    },
    {
      claim: { de: '„Die steile Seite zeigt zum Wind.“', zh: '“陡的一面朝着风。”', en: '"The steep side faces the wind."' },
      fix: {
        de: 'Es ist umgekehrt. Der Wind drückt die Körner die flache Seite hinauf, die steile liegt im Windschatten.',
        zh: '正好相反。风把沙粒推上平缓的一面，陡的一面背着风。',
        en: 'It is the other way round. The wind pushes the grains up the gentle side, and the steep one is sheltered.'
      }
    }
  ],
  life: {
    de: '**Sylt.** Im Listland im Norden der Insel liegen große Wanderdünen, bis etwa 35 m hoch. Sie rücken jedes Jahr einige Meter nach Osten.\n\n**Begrabene Dörfer.** Auf der Kurischen Nehrung fällte man im 18. Jahrhundert die Wälder. Danach wanderten die Dünen und verschütteten mehrere Dörfer. Erst neue Pflanzungen stoppten den Sand.\n\n**Zäune aus Reisig.** An der Küste stecken oft Reihen aus Zweigen im Sand. Dahinter wird der Wind schwächer, und der Sand bleibt liegen. So baut man Dünen auf, denn sie schützen das Land dahinter vor Sturmfluten.\n\n**Dünen auf dem Mars.** Auch dort weht Wind, obwohl die Luft sehr dünn ist. Sonden fotografieren dieselben Formen, nur wandern sie viel langsamer.\n\n**Schnee macht es genauso.** Schneewehen an Zäunen und Straßen haben dieselbe Form: vorn flach, hinten steil.',
    zh: '**叙尔特岛。** 岛北部的利斯特地区有大型流动沙丘，最高约 35 m，每年向东推进几米。\n\n**被埋掉的村庄。** 18 世纪，人们砍光了库尔斯沙嘴上的森林。沙丘随后开始移动，埋掉了好几个村庄。直到重新种树种草，沙子才停下来。\n\n**树枝篱笆。** 在海边，沙里常插着一排排树枝。它们后面风变弱，沙子就留下来。人们用这种方法堆出沙丘，因为沙丘能保护后面的陆地不受风暴潮侵袭。\n\n**火星上的沙丘。** 那里空气很稀薄，但也有风。探测器拍到了同样的形状，只是移动得慢得多。\n\n**雪也一样。** 篱笆和公路边的雪堆形状相同：前面平缓，后面陡峭。',
    en: '**Sylt.** In the Listland in the north of the island there are large wandering dunes up to about 35 m high. They move a few metres to the east every year.\n\n**Buried villages.** On the Curonian Spit the forests were felled in the 18th century. After that the dunes moved and buried several villages. Only new planting stopped the sand.\n\n**Fences of twigs.** On the coast there are often rows of twigs stuck in the sand. Behind them the wind gets weaker, and the sand stays there. In this way people build up dunes, because they protect the land behind from storm surges.\n\n**Dunes on Mars.** The wind blows there too, although the air is very thin. Probes photograph the same shapes, only they move much more slowly.\n\n**Snow does the same.** Snowdrifts at fences and roads have the same shape: gentle at the front, steep at the back.'
  },
  quiz: [
    {
      q: {
        de: 'Zwei Dünen stehen hintereinander: hinten eine 5 m hohe, davor eine 20 m hohe. Was geschieht bei stetigem Wind?',
        zh: '两座沙丘一前一后：后面的高 5 m，前面的高 20 m。风一直吹，会怎样？',
        en: 'Two dunes stand one behind the other: a 5 m one at the back, a 20 m one in front. What happens in a steady wind?'
      },
      options: [
        { de: 'Der Abstand wächst.', zh: '距离越来越大。', en: 'The gap grows.' },
        { de: 'Der Abstand bleibt gleich.', zh: '距离不变。', en: 'The gap stays the same.' },
        { de: 'Die kleine holt die große ein.', zh: '小沙丘追上大沙丘。', en: 'The small one catches up with the big one.' }
      ],
      answer: 2,
      explain: { de: 'Die kleine Düne ist viermal so schnell.', zh: '小沙丘的速度是大沙丘的四倍。', en: 'The small dune is four times as fast.' }
    },
    {
      q: {
        de: 'Eine Düne wandert 8 m im Jahr und ist 48 m von einer Straße entfernt. Wann erreicht sie die Straße?',
        zh: '沙丘每年移动 8 m，离公路 48 m。什么时候到达公路？',
        en: 'A dune moves 8 m a year and is 48 m from a road. When does it reach the road?'
      },
      options: [
        { de: 'in 6 Jahren', zh: '6 年后', en: 'in 6 years' },
        { de: 'in 40 Jahren', zh: '40 年后', en: 'in 40 years' },
        { de: 'in 56 Jahren', zh: '56 年后', en: 'in 56 years' }
      ],
      answer: 0,
      explain: { de: '48 : 8 = 6.', zh: '48 : 8 = 6。', en: '48 : 8 = 6.' }
    },
    {
      q: { de: 'Warum steht an Dünenwegen „Bitte auf den Wegen bleiben“?', zh: '为什么沙丘小路旁写着“请不要离开道路”？', en: 'Why do signs in the dunes say “Please stay on the paths”?' },
      options: [
        { de: 'Weil der Sand giftig ist.', zh: '因为沙子有毒。', en: 'Because the sand is poisonous.' },
        { de: 'Weil zertretener Strandhafer den Sand nicht mehr hält.', zh: '因为被踩坏的滨草再也固定不住沙子。', en: 'Because trampled marram grass no longer holds the sand.' },
        { de: 'Weil Dünen beim Betreten einstürzen.', zh: '因为沙丘一踩就塌。', en: 'Because dunes collapse when you step on them.' }
      ],
      answer: 1,
      explain: {
        de: 'Ohne Pflanzen greift der Wind an, und aus dem Pfad wird ein Loch.',
        zh: '没有植物，风就会乘虚而入，小路变成大坑。',
        en: 'Without plants the wind attacks, and the path turns into a hole.'
      }
    }
  ],
  ledger: [
    { v: 27, calc: () => (8 - 5) ** 3, note: '' },
    { v: 125, calc: () => (10 - 5) ** 3, note: '' },
    { v: 1000, calc: () => (15 - 5) ** 3, note: '' },
    { v: 20, calc: () => 100 / 5, note: 'm/a' },
    { v: 400, calc: () => 20 * 20, note: 'm' },
    { v: 200, calc: () => 10 * 20, note: 'm' },
    { v: 100, calc: () => 5 * 20, note: 'm' },
    { v: 25, calc: () => 100 / 4, note: 'm/a' },
    { v: 4, calc: () => 100 / 25, note: 'm/a' },
    { v: 15, calc: () => 60 / 4, note: 'a' },
    { v: 6, calc: () => 48 / 8, note: 'a' }
  ]
});
