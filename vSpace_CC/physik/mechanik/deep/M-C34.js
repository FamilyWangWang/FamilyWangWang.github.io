/* M-C34 · Wissen: Wasser im Strohhalm */
Lab.deep({
  id: 'M-C34',
  lead: {
    de: 'Reibung im Rohr verbraucht Druck. Länge bremst, Weite hilft, und die Weite wirkt viel stärker.',
    zh: '管内的摩擦消耗压强。长度使水变慢，粗细帮助水流，而粗细的影响大得多。',
    en: 'Friction in the pipe uses up pressure. Length slows the water, width helps, and width has a much stronger effect.'
  },
  seen: {
    de: 'Wasserspiegel 20 cm über dem Halm, Halm 20 cm über dem Tisch.\n\n<table><tr><th>Halm</th><th>Tempo</th><th>Weite</th></tr><tr><td>5 cm lang, 2 mm weit</td><td>1,21 m/s</td><td>24,5 cm</td></tr><tr><td>50 cm lang, 2 mm weit</td><td>0,44 m/s</td><td>8,9 cm</td></tr><tr><td>100 cm lang, 2 mm weit</td><td>0,24 m/s</td><td>4,8 cm</td></tr><tr><td>50 cm lang, 1 mm weit</td><td>0,12 m/s</td><td>2,5 cm</td></tr></table>\n\nWasser pro Sekunde bei 50 cm Länge: 0,1 cm³ mit 1 mm, 1,39 cm³ mit 2 mm, 5,44 cm³ mit 3 mm.',
    zh: '水面比吸管高 20 cm，吸管比桌面高 20 cm。\n\n<table><tr><th>吸管</th><th>速度</th><th>射程</th></tr><tr><td>长 5 cm，内径 2 mm</td><td>1.21 m/s</td><td>24.5 cm</td></tr><tr><td>长 50 cm，内径 2 mm</td><td>0.44 m/s</td><td>8.9 cm</td></tr><tr><td>长 100 cm，内径 2 mm</td><td>0.24 m/s</td><td>4.8 cm</td></tr><tr><td>长 50 cm，内径 1 mm</td><td>0.12 m/s</td><td>2.5 cm</td></tr></table>\n\n长 50 cm 时每秒流量：1 mm 为 0.1 cm³，2 mm 为 1.39 cm³，3 mm 为 5.44 cm³。',
    en: 'Water level 20 cm above the straw, straw 20 cm above the table.\n\n<table><tr><th>straw</th><th>speed</th><th>range</th></tr><tr><td>5 cm long, 2 mm wide</td><td>1.21 m/s</td><td>24.5 cm</td></tr><tr><td>50 cm long, 2 mm wide</td><td>0.44 m/s</td><td>8.9 cm</td></tr><tr><td>100 cm long, 2 mm wide</td><td>0.24 m/s</td><td>4.8 cm</td></tr><tr><td>50 cm long, 1 mm wide</td><td>0.12 m/s</td><td>2.5 cm</td></tr></table>\n\nWater per second at a length of 50 cm: 0.1 cm³ with 1 mm, 1.39 cm³ with 2 mm, 5.44 cm³ with 3 mm.'
  },
  why: {
    de: '**Wo genau ist die Reibung?** Direkt an der Wand klebt eine hauchdünne Wasserschicht fest. Sie bewegt sich gar nicht. Die nächste Schicht gleitet an ihr entlang und wird gebremst, die übernächste etwas weniger, und so weiter. In der Mitte fließt das Wasser am schnellsten. Es reibt also vor allem **Wasser an Wasser**. Wie stark, das sagt die **Zähigkeit** der Flüssigkeit.\n\n**Warum bremst Länge?** Jeder Zentimeter Halm nimmt gleich viel Druck weg. Am Anfang ist der Druck durch die Wasserhöhe von 20 cm vorgegeben. Am Ende des Halms muss er auf den normalen Luftdruck gesunken sein. Dazwischen teilt er sich auf: Ein Teil bringt das Wasser in Fahrt, der andere geht in Reibung. Beim langen Halm bleibt für das Tempo kaum etwas übrig.\n\n**Warum fließt das Wasser im Halm nicht immer langsamer?** Das ist ein beliebter Irrtum. Der Halm ist überall gleich weit und voll. Was vorne hineinläuft, muss hinten heraus, sonst würde sich Wasser stauen. Das Tempo ist also von Anfang bis Ende gleich, nur der **Druck** nimmt ab. Bohrst du kleine Löcher in die Oberseite, siehst du es: Vorne spritzt es höher als hinten.\n\n**Warum macht die Weite so viel aus?** Drei Dinge kommen zusammen. Doppelter Durchmesser gibt die **vierfache Fläche**. Außerdem ist das Wasser in der Mitte doppelt so weit von der Wand entfernt. Und auf jeden Tropfen kommt weniger Wand. Bei einem langen, engen Rohr wird das Tempo dadurch viermal so groß. Vierfache Fläche mal vierfaches Tempo ergibt die **sechzehnfache** Menge. In unserem Modell sind es gut 14, weil ein kleiner Teil des Drucks auch zum Beschleunigen gebraucht wird.\n\n**Warum sind vier dünne Halme schlechter als ein dicker?** Die Öffnungen sind zusammen gleich groß. Aber der Rand eines Kreises wächst nur mit dem Durchmesser, die Fläche mit dem Quadrat. Vier Kreise mit 1 mm haben zusammen einen doppelt so langen Rand wie ein Kreis mit 2 mm. Mehr Rand heißt mehr Bremse.\n\n**Gilt das auch bei schnellen Strömungen?** Nur teilweise. Wird das Wasser zu schnell oder das Rohr zu weit, entstehen Wirbel. Man sagt, die Strömung wird **turbulent**. Dann kostet Reibung noch mehr Druck, und die einfache Rechnung passt nicht mehr. Bei unserem kürzesten und beim weitesten Halm liegt man schon nahe an dieser Grenze. Dort ist das Modell am ungenauesten.\n\n**Was passiert mit der Temperatur?** Warmes Wasser ist weniger zäh als kaltes. Bei 50 °C fließt durch denselben engen Halm fast doppelt so viel wie bei 20 °C. Bei einem Wettbewerbsversuch solltest du deshalb die Temperatur messen und aufschreiben. Honig zeigt es besonders deutlich.\n\n**Wohin geht die Energie?** Sie verschwindet nicht. Durch die Reibung wird das Wasser ein winziges bisschen wärmer. Bei 20 cm Höhe sind es weniger als ein Tausendstel Grad. Das kannst du mit keinem Haushaltsthermometer messen.\n\n**Wie wertet man die Messung aus?** Trage die Weite über der Länge auf. Die Kurve fällt erst steil und dann immer flacher. Bei langen Halmen gilt ungefähr: doppelte Länge, halbe Weite. Von 50 cm auf 100 cm passt das fast, von 5 cm auf 10 cm überhaupt nicht. Dort bestimmt noch das Beschleunigen das Tempo.',
    zh: '**摩擦到底在哪里？** 紧贴管壁，有极薄的一层水粘住不动。下一层从它旁边滑过，受到阻碍；再下一层受到的阻碍小一些，如此类推。中间的水流得最快。所以主要是**水与水**之间的摩擦。摩擦有多强，由液体的**黏度**决定。\n\n**为什么长度会使水变慢？** 每一厘米吸管都消耗同样多的压强。起点的压强由 20 cm 的水深决定，到吸管末端，必须降到普通的大气压。这中间压强分成两份：一份让水动起来，另一份用在摩擦上。吸管长时，留给速度的几乎没有了。\n\n**水在吸管里不是越流越慢吗？** 这是常见的误解。吸管处处一样粗，而且充满水。前面流进多少，后面就必须流出多少，否则水就会堆积。所以从头到尾速度相同，减小的只是**压强**。在上侧扎几个小孔就能看到：前面的水喷得比后面高。\n\n**为什么粗细影响这么大？** 有三点共同作用。直径加倍，**面积是四倍**。中间的水离管壁也远了一倍。而且每滴水分到的管壁更少。对又长又细的管子，速度因此变成四倍。四倍面积乘四倍速度，就是**十六倍**的流量。在我们的模型中是 14 倍多，因为还有一小部分压强要用来加速。\n\n**为什么四根细的不如一根粗的？** 开口总面积相同。但圆的周长只与直径成正比，面积则与直径的平方成正比。四个 1 mm 的圆，周长总和是一个 2 mm 圆的两倍。边越多，阻碍越大。\n\n**水流很快时也成立吗？** 只是部分成立。如果水太快或管子太粗，就会产生漩涡，叫做**湍流**。这时摩擦消耗更多的压强，简单的计算就不合适了。我们最短和最粗的吸管已经接近这个界限，那里模型最不准确。\n\n**温度有什么影响？** 热水比冷水的黏度小。50 °C 的水流过同一根细吸管，流量几乎是 20 °C 时的两倍。所以做竞赛实验时，要测量并记下水温。蜂蜜表现得特别明显。\n\n**能量到哪里去了？** 它没有消失。由于摩擦，水变热了极小的一点。20 cm 的高度，还不到千分之一度，家用温度计根本测不出来。\n\n**怎样分析测量结果？** 把射程对长度作图。曲线先陡降，后来越来越平。对长吸管，大致是：长度加倍，射程减半。从 50 cm 到 100 cm 差不多符合，从 5 cm 到 10 cm 完全不符合，因为那里决定速度的还是加速过程。',
    en: '**Where exactly is the friction?** Right at the wall a wafer-thin layer of water sticks. It does not move at all. The next layer slides along it and is slowed down, the one after that a little less, and so on. In the middle the water flows fastest. So it is mainly **water rubbing against water**. How strongly is told by the **viscosity** of the liquid.\n\n**Why does length slow the water down?** Every centimetre of straw takes away the same amount of pressure. At the start the pressure is given by the water height of 20 cm. At the end of the straw it must have fallen to normal air pressure. In between it is shared out: one part gets the water moving, the other goes into friction. With the long straw hardly anything is left for the speed.\n\n**Does the water in the straw not get slower and slower?** That is a popular mistake. The straw has the same width everywhere and is full. What runs in at the front must come out at the back, otherwise water would pile up. So the speed is the same from start to end, only the **pressure** falls. If you drill small holes in the top side, you can see it: it squirts higher at the front than at the back.\n\n**Why does the width matter so much?** Three things come together. Twice the diameter gives **four times the area**. In addition the water in the middle is twice as far from the wall. And there is less wall for every drop. In a long, narrow pipe this makes the speed four times as great. Four times the area times four times the speed gives **sixteen times** the amount. In our model it is a good 14, because a small part of the pressure is also needed for accelerating.\n\n**Why are four thin straws worse than one thick one?** The openings together are equally large. But the edge of a circle grows only with the diameter, the area with its square. Four circles of 1 mm together have an edge twice as long as one circle of 2 mm. More edge means more braking.\n\n**Does this also hold for fast flow?** Only in part. If the water gets too fast or the pipe too wide, eddies form. One says that the flow becomes **turbulent**. Then friction costs even more pressure, and the simple calculation no longer fits. With our shortest and our widest straw you are already close to this limit. There the model is least accurate.\n\n**What about the temperature?** Warm water is less viscous than cold water. At 50 °C almost twice as much flows through the same narrow straw as at 20 °C. In a competition experiment you should therefore measure the temperature and write it down. Honey shows it particularly clearly.\n\n**Where does the energy go?** It does not disappear. Through friction the water gets a tiny bit warmer. With a height of 20 cm it is less than a thousandth of a degree. You cannot measure that with any household thermometer.\n\n**How do you evaluate the measurement?** Plot the range against the length. The curve first falls steeply and then gets flatter and flatter. For long straws roughly: twice the length, half the range. From 50 cm to 100 cm this almost fits, from 5 cm to 10 cm not at all. There the accelerating still decides the speed.'
  },
  formula: {
    intro: { de: 'Für lange, enge Rohre bei ruhiger Strömung:', zh: '对又长又细、水流平稳的管子：', en: 'For long, narrow pipes with calm flow:' },
    eq: 'Q ~ Δp · d⁴ / L',
    read: {
      de: 'Die Wassermenge pro Sekunde wächst mit dem Druckunterschied und mit der vierten Potenz des Durchmessers. Sie sinkt mit der Länge.',
      zh: '每秒流量随压强差以及直径的四次方增大，随长度减小。',
      en: 'The amount of water per second grows with the pressure difference and with the fourth power of the diameter. It falls with the length.'
    },
    symbols: [
      ['Q', { de: 'Wassermenge pro Sekunde', zh: '每秒流量', en: 'amount of water per second' }],
      ['Δp', { de: 'Druckunterschied zwischen Anfang und Ende', zh: '两端的压强差', en: 'pressure difference between start and end' }],
      ['d', { de: 'Innendurchmesser', zh: '内径', en: 'inner diameter' }],
      ['L', { de: 'Länge', zh: '长度', en: 'length' }]
    ],
    example: {
      de: 'Dreifacher Durchmesser: 3 · 3 · 3 · 3 = 81-mal so viel Wasser, solange die Strömung ruhig bleibt. Doppelte Länge: halb so viel.',
      zh: '直径三倍：只要水流平稳，流量就是 3 × 3 × 3 × 3 = 81 倍。长度加倍：流量减半。',
      en: 'Three times the diameter: 3 · 3 · 3 · 3 = 81 times as much water, as long as the flow stays calm. Twice the length: half as much.'
    },
    deeper: {
      de: 'Man kann das Rohr wie einen elektrischen Widerstand behandeln. Der Druckunterschied entspricht der Spannung, die Wassermenge dem Strom. Zwei gleiche Halme hintereinander haben doppelten Widerstand, zwei nebeneinander halben. Ein Halm mit halbem Durchmesser hat den sechzehnfachen Widerstand. Man bräuchte also 16 dünne Halme nebeneinander, um einen doppelt so weiten zu ersetzen.',
      zh: '可以把管子当作电阻来处理。压强差对应电压，流量对应电流。两根相同的吸管首尾相接，阻力加倍；并排放，阻力减半。直径减半的吸管，阻力是十六倍。所以要 16 根细吸管并排，才能代替一根两倍粗的。',
      en: 'You can treat the pipe like an electrical resistance. The pressure difference corresponds to the voltage, the amount of water to the current. Two equal straws one after the other have twice the resistance, two side by side half. A straw of half the diameter has sixteen times the resistance. So you would need 16 thin straws side by side to replace one twice as wide.'
    }
  },
  mistakes: [
    {
      claim: {
        de: '„Im engen Halm steht das Wasser unter mehr Druck und spritzt weiter.“',
        zh: '“细吸管里水的压强更大，喷得更远。”',
        en: '“In a narrow straw the water is under more pressure and squirts farther.”'
      },
      fix: {
        de: 'Der Druck am Anfang kommt nur von der Wasserhöhe. Im engen Halm geht davon mehr verloren.',
        zh: '起点的压强只来自水深。细吸管里损失得更多。',
        en: 'The pressure at the start comes only from the water height. In a narrow straw more of it is lost.'
      }
    },
    {
      claim: { de: '„Doppelte Weite, doppelte Menge.“', zh: '“粗一倍，流量多一倍。”', en: '“Twice the width, twice the amount.”' },
      fix: { de: 'Bei langen, engen Rohren ist es bis zu sechzehnmal so viel.', zh: '对又长又细的管子，最多可达十六倍。', en: 'With long, narrow pipes it is up to sixteen times as much.' }
    },
    {
      claim: { de: '„Das Wasser wird im Halm immer langsamer.“', zh: '“水在吸管里越流越慢。”', en: '“The water gets slower and slower in the straw.”' },
      fix: {
        de: 'In einem vollen, gleich weiten Rohr ist es überall gleich schnell.',
        zh: '在充满水、粗细均匀的管子里，处处一样快。',
        en: 'In a full pipe of constant width it is equally fast everywhere.'
      }
    }
  ],
  life: {
    de: '**Adern:** Der Körper regelt die Durchblutung vor allem über die Weite kleiner Adern. Schon etwas engere Gefäße lassen viel weniger Blut durch. Ablagerungen sind deshalb gefährlich.\n\n**Gartenschlauch:** Für einen langen Weg nimmt man einen weiten Schlauch. Die Düse kommt erst ganz am Ende.\n\n**Trinken:** Durch einen dünnen Halm lässt sich ein dicker Milchshake kaum saugen. Ein weiter Halm macht es leicht.\n\n**Zum Ausprobieren:** Stoppe, wie lange ein Becher Wasser braucht, um durch einen Halm auszulaufen. Stecke dann zwei Halme ineinander und stoppe noch einmal. Kommt die doppelte Zeit heraus oder weniger?',
    zh: '**血管：** 身体主要通过改变小血管的粗细来调节供血。血管只要稍微变窄，通过的血就少得多，所以血管里的沉积物很危险。\n\n**浇花水管：** 距离远时要用粗水管，喷嘴只装在最末端。\n\n**喝东西：** 用细吸管很难吸上浓稠的奶昔，用粗吸管就容易了。\n\n**动手试试：** 计时，看一杯水通过一根吸管流完要多久。再把两根吸管接起来，重新计时。时间是两倍，还是不到两倍？',
    en: '**Blood vessels:** the body regulates the blood supply mainly through the width of small vessels. Even slightly narrower vessels let much less blood through. That is why deposits are dangerous.\n\n**Garden hose:** for a long distance you take a wide hose. The nozzle comes only at the very end.\n\n**Drinking:** a thick milkshake can hardly be sucked through a thin straw. A wide straw makes it easy.\n\n**Try it out:** time how long a cup of water takes to run out through one straw. Then push two straws together and time it again. Is it twice the time or less?'
  },
  quiz: [
    {
      q: {
        de: 'Ein langes, enges Rohr verkalkt, sein Durchmesser halbiert sich. Der Druck bleibt gleich, die Strömung ruhig. Wie viel Wasser fließt noch?',
        zh: '一根又长又细的管子结了水垢，直径减半。压强不变，水流平稳。流量还剩多少？',
        en: 'A long, narrow pipe gets furred up, its diameter halves. The pressure stays the same, the flow calm. How much water still flows?'
      },
      options: [{ de: 'die Hälfte', zh: '一半', en: 'half' }, { de: 'ein Viertel', zh: '四分之一', en: 'a quarter' }, { de: 'ein Sechzehntel', zh: '十六分之一', en: 'a sixteenth' }],
      answer: 2,
      explain: { de: '½ · ½ · ½ · ½ = 1/16.', zh: '½ × ½ × ½ × ½ = 1/16。', en: '½ · ½ · ½ · ½ = 1/16.' }
    },
    {
      q: {
        de: 'In ein volles, waagerechtes Rohr mit fließendem Wasser sind oben drei gleiche kleine Löcher gebohrt. Wo spritzt es am höchsten?',
        zh: '一根水平放置、充满流水的管子，上侧钻了三个相同的小孔。哪里喷得最高？',
        en: 'Three equal small holes are drilled in the top of a full, horizontal pipe with flowing water. Where does it squirt highest?'
      },
      options: [
        { de: 'beim Loch nahe am Wassergefäß', zh: '靠近水箱的孔', en: 'at the hole near the water container' },
        { de: 'beim Loch nahe am offenen Ende', zh: '靠近开口端的孔', en: 'at the hole near the open end' },
        { de: 'überall gleich hoch', zh: '一样高', en: 'equally high everywhere' }
      ],
      answer: 0,
      explain: {
        de: 'Dort ist noch am wenigsten Druck durch Reibung verloren gegangen.',
        zh: '那里因摩擦损失的压强最少。',
        en: 'There the least pressure has been lost through friction so far.'
      }
    },
    {
      q: {
        de: 'Du misst morgens mit kaltem und mittags mit warmem Wasser am selben engen Halm. Was erwartest du mittags?',
        zh: '你用同一根细吸管，早上用冷水，中午用温水测量。中午的结果会怎样？',
        en: 'You measure with the same narrow straw, in the morning with cold and at noon with warm water. What do you expect at noon?'
      },
      options: [
        { de: 'weniger Wasser pro Sekunde', zh: '每秒流量更少', en: 'less water per second' },
        { de: 'mehr Wasser pro Sekunde', zh: '每秒流量更多', en: 'more water per second' },
        { de: 'genau dasselbe', zh: '完全相同', en: 'exactly the same' }
      ],
      answer: 1,
      explain: { de: 'Warmes Wasser ist weniger zäh, es geht weniger Druck verloren.', zh: '温水黏度较小，损失的压强较少。', en: 'Warm water is less viscous, less pressure is lost.' }
    }
  ],
  ledger: [
    { v: 1.21, calc: () => { const a = 0.4; return (-a + Math.sqrt(a * a + 7.848)) / 2; }, note: 'm/s' },
    { v: 24.5, calc: () => { const a = 0.4; return (-a + Math.sqrt(a * a + 7.848)) / 2 * Math.sqrt(0.4 / 9.81) * 100; }, note: 'cm' },
    { v: 0.44, calc: () => (-4 + Math.sqrt(16 + 7.848)) / 2, note: 'm/s' },
    { v: 8.9, calc: () => (-4 + Math.sqrt(16 + 7.848)) / 2 * Math.sqrt(0.4 / 9.81) * 100, note: 'cm' },
    { v: 0.24, calc: () => (-8 + Math.sqrt(64 + 7.848)) / 2, note: 'm/s' },
    { v: 4.8, calc: () => (-8 + Math.sqrt(64 + 7.848)) / 2 * Math.sqrt(0.4 / 9.81) * 100, note: 'cm' },
    { v: 0.12, calc: () => (-16 + Math.sqrt(256 + 7.848)) / 2, note: 'm/s' },
    { v: 2.5, calc: () => (-16 + Math.sqrt(256 + 7.848)) / 2 * Math.sqrt(0.4 / 9.81) * 100, note: 'cm' },
    { v: 0.1, calc: () => (-16 + Math.sqrt(256 + 7.848)) / 2 * Math.PI / 4, note: 'cm³/s' },
    { v: 1.39, calc: () => (-4 + Math.sqrt(16 + 7.848)) / 2 * Math.PI, note: 'cm³/s' },
    { v: 5.44, calc: () => { const a = 16 / 9; return (-a + Math.sqrt(a * a + 7.848)) / 2 * Math.PI * 9 / 4; }, note: 'cm³/s' },
    { v: 81, calc: () => 3 ** 4, note: '' },
    { v: 16, calc: () => 2 ** 4, note: '' }
  ]
});
