/* TG-C01 · Wissen: Der LCD-Bildschirm */
Lab.deep({
  id: 'TG-C01',
  lead: {
    de: 'Millionen winziger Lichtventile, gesteuert von Molekülen, die weder richtig fest noch richtig flüssig sind: Ein LCD macht kein Licht, es dreht es nur auf und zu.',
    zh: '几百万个微小的光阀，由既不算固体也不算液体的分子控制：液晶屏自己不发光，它只是把光拧开、拧关。',
    en: 'Millions of tiny light valves, controlled by molecules that are neither properly solid nor properly liquid: an LCD makes no light, it only turns it on and off.'
  },
  seen: {
    de: 'Der Bildpunkt zwischen zwei gekreuzten Filtern:\n\n<table><tr><th>Dazwischen</th><th>Spannung</th><th>Licht</th></tr><tr><td>nichts</td><td>–</td><td>0 %</td></tr><tr><td>Flüssigkristalle</td><td>0 V</td><td>100 %</td></tr><tr><td>Flüssigkristalle</td><td>2,5 V</td><td>50 %</td></tr><tr><td>Flüssigkristalle</td><td>5 V</td><td>0 %</td></tr></table>\n\nDie Sonnenbrille ließ bei 45° noch die Hälfte und bei 90° nichts mehr durch. Ein ganz schwarzes Bild kostete auf dem LCD genauso viel Strom wie ein weißes, auf dem OLED fast keinen.',
    zh: '两片正交滤光片之间的像素：\n\n<table><tr><th>中间</th><th>电压</th><th>光</th></tr><tr><td>什么都没有</td><td>–</td><td>0 %</td></tr><tr><td>液晶</td><td>0 V</td><td>100 %</td></tr><tr><td>液晶</td><td>2.5 V</td><td>50 %</td></tr><tr><td>液晶</td><td>5 V</td><td>0 %</td></tr></table>\n\n太阳镜转到 45° 时还能透过一半，90° 时什么也透不过。全黑画面在液晶屏上和全白一样费电，在 OLED 上几乎不费电。',
    en: 'The pixel between two crossed filters:\n\n<table><tr><th>in between</th><th>voltage</th><th>light</th></tr><tr><td>nothing</td><td>–</td><td>0 %</td></tr><tr><td>liquid crystals</td><td>0 V</td><td>100 %</td></tr><tr><td>liquid crystals</td><td>2.5 V</td><td>50 %</td></tr><tr><td>liquid crystals</td><td>5 V</td><td>0 %</td></tr></table>\n\nThe sunglasses still let half through at 45° and nothing at 90°. On the LCD an all black picture cost just as much power as a white one, on the OLED almost none.'
  },
  why: {
    de: '**Was ist ein Flüssigkristall?** Er fließt wie Öl, aber seine länglichen Moleküle liegen trotzdem geordnet, alle ungefähr in dieselbe Richtung, wie Baumstämme in einem Fluss. Diese Ordnung wirkt auf Licht, und schon eine kleine Spannung kann sie verändern. Genau diese Mischung braucht man: beweglich und geordnet zugleich.\n\n**Wie kommt die Wendeltreppe zustande?** Die beiden Glasplatten haben innen feine Rillen. In ihnen legen sich die Moleküle fest. Die Rillen vorn und hinten stehen quer zueinander, also müssen sich die Moleküle dazwischen Schicht für Schicht drehen, insgesamt um eine Vierteldrehung.\n\n**Warum folgt das Licht?** Licht läuft durch die Kristalle unterschiedlich schnell, je nachdem, ob es längs oder quer zu den Molekülen schwingt. Ändert sich ihre Richtung ganz allmählich, wird die Schwingungsrichtung mitgenommen wie ein Wagen auf einer sanft gedrehten Schiene.\n\n**Was macht die Spannung?** Im elektrischen Feld verschieben sich die Ladungen in den Molekülen ein wenig, und das Feld dreht sie in seine Richtung, also in Richtung des Lichtstrahls. Von dort aus gesehen gibt es kein „längs“ und „quer“ mehr: Das Licht läuft ungedreht weiter und bleibt an Filter 2 hängen.\n\n**Warum fließt dabei kaum Strom?** Die Kristalle leiten fast nicht. Man muss sie nur aufladen, wie einen Kondensator. Eine Taschenrechneranzeige ohne Lampe läuft deshalb jahrelang mit einer Knopfzelle. In großen Bildschirmen frisst nicht das Bild den Strom, sondern das Rücklicht.\n\n**Woher kommen die Farben?** Jeder Bildpunkt besteht aus drei Streifen mit rotem, grünem und blauem Farbfilter. Jeder Streifen hat sein eigenes Lichtventil. Aus der Ferne verschmelzen sie zu einer Farbe.\n\n**Warum sieht man von der Seite schlechter?** Schräg laufende Strahlen treffen die Moleküle unter einem anderen Winkel. Dann passt die Drehung nicht mehr genau. Neuere Bauarten kippen die Moleküle deshalb nicht auf, sondern drehen sie in der Ebene der Scheibe.\n\n**Und OLED?** Hier leuchtet eine hauchdünne Schicht aus organischen Stoffen, sobald Strom fließt. Es braucht weder Rücklicht noch Kristalle. Aus heißt wirklich aus, darum ist das Schwarz tiefer.\n\n**Wie steuert man Millionen Punkte?** Zu jedem Punkt ein eigenes Kabel zu legen wäre unmöglich. Stattdessen gibt es Leitungen für Zeilen und Spalten. An jeder Kreuzung sitzt ein winziger Transistor als Schalter. Eine Zeile wird geöffnet, alle ihre Punkte bekommen gleichzeitig ihre Spannung, dann ist die nächste dran. Der Punkt behält seine Ladung, bis er ein sechzigstel Sekunde später wieder an der Reihe ist.\n\n**Warum wechselt die Spannung ihr Vorzeichen?** Läge sie immer in derselben Richtung an, würden im Kristall langsam geladene Teilchen wandern und ihn zerstören. Den Molekülen ist die Richtung egal: Sie richten sich bei Plus und Minus gleich aus. Darum polt man bei jedem Bild um.\n\n**Warum leuchtet Weiß nie ganz so hell wie die Lampe?** Schon der erste Filter verschluckt die Hälfte des Lichts, und die Farbfilter nehmen von dem Rest noch zwei Drittel weg.',
    zh: '**液晶是什么？** 它像油一样能流动，但细长的分子仍排得整齐，大致朝同一个方向，就像河里漂着的原木。这种秩序会影响光，而且很小的电压就能改变它。需要的正是这种组合：既能动，又有序。\n\n**旋转楼梯是怎么来的？** 两块玻璃的内侧有细细的沟槽，分子会顺着沟槽躺好。前后两面的沟槽互相垂直，所以中间的分子必须一层一层地转，总共转四分之一圈。\n\n**光为什么跟着转？** 光在液晶里的速度，取决于振动是顺着分子还是横着分子。如果分子的方向是慢慢改变的，光的振动方向就会被带着走，就像车厢沿着缓缓扭转的轨道前进。\n\n**电压做了什么？** 在电场里，分子中的电荷稍稍错开，电场就把分子转到自己的方向，也就是光线的方向。从那个方向看，不再有“顺”和“横”之分：光不转弯地走过去，被滤光片 2 挡住。\n\n**为什么几乎没有电流？** 液晶几乎不导电，只需像电容器那样充一下电。所以没有灯的计算器显示屏，一颗纽扣电池能用好多年。大屏幕上费电的不是画面，而是背光。\n\n**颜色从哪里来？** 每个像素由三条组成，分别盖着红、绿、蓝滤色片，每条都有自己的光阀。从远处看，它们就融成一种颜色。\n\n**为什么从侧面看效果差？** 斜着走的光线以不同的角度碰到分子，转动就不再正好合适。所以较新的结构不让分子竖起来，而是让它们在屏幕平面里旋转。\n\n**那 OLED 呢？** 那是一层极薄的有机材料，一通电就发光，既不用背光，也不用液晶。熄灭就是真的熄灭，所以黑色更深。\n\n**怎样控制几百万个点？** 给每个点拉一根单独的线是不可能的。办法是用行线和列线，每个交叉点上有一个微小的晶体管当开关。先打开一行，这一行所有的点同时得到各自的电压，然后轮到下一行。每个点会保住自己的电荷，直到六十分之一秒后再次轮到它。\n\n**电压为什么要不断换方向？** 如果总是朝同一方向，液晶里的带电粒子会慢慢移动，把它弄坏。分子不在乎方向：正负电压下它们的排列一样。所以每换一幅画面，就把极性反过来。\n\n**为什么白色永远不如灯本身亮？** 第一片滤光片就吃掉一半的光，滤色片又从剩下的光里拿走三分之二。',
    en: '**What is a liquid crystal?** It flows like oil, but its long molecules are still in order, all pointing roughly the same way, like tree trunks floating in a river. This order acts on light, and even a small voltage can change it. This is exactly the mixture needed: movable and ordered at once.\n\n**How does the spiral staircase come about?** The two glass plates have fine grooves on the inside. The molecules settle in them. The grooves at the front and back stand across each other, so the molecules in between have to turn layer by layer, by a quarter turn altogether.\n\n**Why does the light follow?** Light runs through the crystals at different speeds depending on whether it vibrates along or across the molecules. If their direction changes quite gradually, the direction of vibration is taken along like a carriage on a gently twisted rail.\n\n**What does the voltage do?** In the electric field the charges in the molecules shift a little, and the field turns them into its own direction, that is along the ray of light. Seen from there, there is no "along" and "across" any more: the light runs on without being turned and gets stuck at filter 2.\n\n**Why does hardly any current flow?** The crystals hardly conduct. They only have to be charged, like a capacitor. That is why a calculator display without a lamp runs for years on a button cell. In large screens it is not the picture that eats the power but the backlight.\n\n**Where do the colours come from?** Every pixel consists of three strips with a red, a green and a blue colour filter. Each strip has its own light valve. From a distance they merge into one colour.\n\n**Why do you see less well from the side?** Slanting rays meet the molecules at a different angle. Then the turning no longer fits exactly. That is why newer designs do not tip the molecules up but turn them in the plane of the screen.\n\n**And OLED?** Here an extremely thin layer of organic material shines as soon as a current flows. It needs neither backlight nor crystals. Off really means off, so the black is deeper.\n\n**How do you control millions of pixels?** Laying a separate cable to every pixel would be impossible. Instead there are lines for rows and columns. At every crossing sits a tiny transistor as a switch. One row is opened, all its pixels get their voltage at the same time, then it is the turn of the next one. The pixel keeps its charge until its turn comes again a sixtieth of a second later.\n\n**Why does the voltage change its sign?** If it always lay in the same direction, charged particles would slowly wander in the crystal and destroy it. The molecules do not mind the direction: they line up in the same way with plus and minus. That is why the polarity is reversed with every picture.\n\n**Why is white never quite as bright as the lamp?** The very first filter swallows half of the light, and the colour filters take away two thirds of the rest.'
  },
  formula: {
    intro: {
      de: 'Wie viel Licht lässt ein gedrehter Filter durch? (Gesetz von Malus)',
      zh: '转过一个角度的滤光片能透过多少光？（马吕斯定律）',
      en: 'How much light does a turned filter let through? (Malus\'s law)'
    },
    eq: { de: 'Anteil = cos² φ', zh: '比例 = cos² φ', en: 'share = cos² φ' },
    read: {
      de: 'Man nimmt den Kosinus des Winkels und multipliziert ihn mit sich selbst.',
      zh: '取角度的余弦，再乘以它自己。',
      en: 'Take the cosine of the angle and multiply it by itself.'
    },
    symbols: [
      [
        'φ',
        {
          de: 'Winkel zwischen der Schwingungsrichtung des Lichts und der Richtung des Filters',
          zh: '光的振动方向和滤光片方向之间的夹角',
          en: 'angle between the direction of vibration of the light and the direction of the filter'
        }
      ]
    ],
    example: {
      de: '1. Brille um 60° gedreht: cos 60° = 0,5, also 0,5 · 0,5 = 0,25. Ein Viertel kommt durch.\n\n2. Brille um 90° gedreht: cos 90° = 0. Nichts kommt durch.\n\n3. Nun ein Trick: Zwischen zwei gekreuzte Filter kommt ein dritter unter 45°. Hinter ihm ist noch die Hälfte da, sie schwingt jetzt schräg. Vom letzten Filter kommt davon wieder die Hälfte durch: 0,5 · 0,5 = 0,25\n\nEin Filter **mehr** macht es also heller!',
      zh: '1. 眼镜转 60°：cos 60° = 0.5，所以 0.5 · 0.5 = 0.25，四分之一能透过。\n\n2. 眼镜转 90°：cos 90° = 0，什么也透不过。\n\n3. 一个窍门：在两片正交的滤光片中间放第三片，角度 45°。它后面还剩一半光，振动方向变成斜的。最后一片又透过其中一半：0.5 · 0.5 = 0.25\n\n**多**加一片滤光片，反而更亮！',
      en: '1. Glasses turned by 60°: cos 60° = 0.5, so 0.5 · 0.5 = 0.25. A quarter gets through.\n\n2. Glasses turned by 90°: cos 90° = 0. Nothing gets through.\n\n3. Now a trick: a third filter at 45° is placed between two crossed filters. Behind it half is still there, now vibrating at a slant. The last filter again lets half of that through: 0.5 · 0.5 = 0.25\n\nSo one filter **more** makes it brighter!'
    },
    deeper: {
      de: 'Der Trick mit dem dritten Filter zeigt, dass ein Polarisationsfilter mehr ist als ein Sieb. Ein Sieb könnte nur wegnehmen. Der schräge Filter gibt dem Licht, das er durchlässt, aber eine **neue** Schwingungsrichtung. Mit sehr vielen Filtern, jeder nur ein klein wenig weitergedreht, käme das Licht fast ohne Verlust um 90° gedreht an. Genau das machen die Schichten des Flüssigkristalls.',
      zh: '第三片滤光片的窍门说明，偏振片不只是个筛子。筛子只会拿走东西，而斜放的滤光片给透过的光一个**新的**振动方向。如果用很多片滤光片，每片只多转一点点，光就能几乎无损地转过 90°。液晶的各层做的正是这件事。',
      en: 'The trick with the third filter shows that a polarising filter is more than a sieve. A sieve could only take away. But the slanting filter gives the light that it lets through a **new** direction of vibration. With very many filters, each turned only a little further, the light would arrive turned by 90° almost without loss. This is exactly what the layers of the liquid crystal do.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Kristalle leuchten.“', zh: '“液晶会发光。”', en: '"The crystals shine."' },
      fix: { de: 'Sie steuern nur, wie viel vom Licht der Lampe durchkommt.', zh: '它们只控制灯光能透过多少。', en: 'They only control how much of the light of the lamp gets through.' }
    },
    {
      claim: {
        de: '„Die Moleküle werden selbst zu Jalousien und decken das Licht ab.“',
        zh: '“分子像百叶窗一样把光遮住。”',
        en: '"The molecules themselves act like blinds and cover the light."'
      },
      fix: {
        de: 'Sie sind in beiden Stellungen durchsichtig. Erst zusammen mit dem zweiten Filter wird es dunkel.',
        zh: '两种姿态下它们都是透明的。要和第二片滤光片合起来才变暗。',
        en: 'They are transparent in both positions. It gets dark only together with the second filter.'
      }
    },
    {
      claim: { de: '„Dunkler Modus spart auf jedem Bildschirm Strom.“', zh: '“深色模式在任何屏幕上都省电。”', en: '"Dark mode saves power on every screen."' },
      fix: {
        de: 'Nur dort, wo Bildpunkte wirklich ausgehen. Beim LCD hilft es, die Lampe dunkler zu stellen.',
        zh: '只有像素真能熄灭的屏幕才省。液晶屏要省电，就把背光调暗。',
        en: 'Only where pixels really go out. With an LCD it helps to dim the lamp.'
      }
    }
  ],
  life: {
    de: '**Brillentest.** Halte eine Polarisationsbrille vor einen Laptop und drehe sie. Wird es dunkel, ist sie echt.\n\n**Wassertropfen.** Ein kleiner Tropfen auf dem Bildschirm wirkt als Lupe. Du siehst rote, grüne und blaue Streifen.\n\n**Durchsichtiges Klebeband.** Klebe Streifen kreuz und quer auf eine Folie, halte sie vor einen weißen LCD-Bildschirm und schau durch die Brille: Es leuchtet in bunten Farben. Auch das Band dreht die Schwingungsrichtung.\n\n**Kälte.** Bei starkem Frost werden die Kristalle zäh. Alte Autoanzeigen wechseln dann nur im Schneckentempo.\n\n**Drücken.** Presst man sanft auf einen alten Monitor, entstehen dunkle Wolken: Die Ordnung der Moleküle ist gestört. Mach das nicht zu oft.',
    zh: '**测试眼镜。** 把偏光眼镜放在笔记本电脑前转动。变暗了，就是真的。\n\n**水滴。** 屏幕上的小水滴就像放大镜，你会看到红、绿、蓝的条纹。\n\n**透明胶带。** 在塑料片上纵横交错地贴胶带，放在白色的液晶屏前，透过眼镜看：五彩缤纷。胶带也会转动光的振动方向。\n\n**寒冷。** 严寒时液晶会变稠，老式汽车的显示屏变化得像蜗牛一样慢。\n\n**按压。** 轻轻按旧显示器，会出现暗斑：分子的秩序被打乱了。别老这么做。',
    en: '**Testing glasses.** Hold polarising glasses in front of a laptop and turn them. If it gets dark, they are genuine.\n\n**Drop of water.** A small drop on the screen acts as a magnifying glass. You see red, green and blue strips.\n\n**Transparent sticky tape.** Stick strips criss-cross on a plastic sheet, hold it in front of a white LCD screen and look through the glasses: it shines in bright colours. The tape turns the direction of vibration too.\n\n**Cold.** In hard frost the crystals get sluggish. Old car displays then change only at a snail\'s pace.\n\n**Pressing.** If you press gently on an old monitor, dark clouds appear: the order of the molecules is disturbed. Do not do this too often.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Filter ist gegen das ankommende, schon polarisierte Licht um 60° gedreht. Wie viel kommt durch?',
        zh: '一片滤光片相对于已经偏振的入射光转了 60°。能透过多少？',
        en: 'A filter is turned by 60° against the arriving light, which is already polarised. How much gets through?'
      },
      options: [{ de: '25 %', zh: '25 %', en: '25 %' }, { de: '33 %', zh: '33 %', en: '33 %' }, { de: '50 %', zh: '50 %', en: '50 %' }],
      answer: 0,
      explain: { de: '0,5 · 0,5 = 0,25', zh: '0.5 · 0.5 = 0.25', en: '0.5 · 0.5 = 0.25' }
    },
    {
      q: {
        de: 'In einem Bildschirm unseres Bautyps fällt die Steuerung aus: An keinem Punkt liegt mehr Spannung, die Lampe brennt weiter. Was siehst du?',
        zh: '我们这种结构的屏幕控制电路坏了：所有点都没有电压，灯还亮着。你会看到什么？',
        en: 'In a screen of our design the control fails: there is no voltage at any pixel, the lamp stays on. What do you see?'
      },
      options: [
        { de: 'einen schwarzen Bildschirm', zh: '黑屏', en: 'a black screen' },
        { de: 'das letzte Bild', zh: '最后的画面', en: 'the last picture' },
        { de: 'einen weißen Bildschirm', zh: '白屏', en: 'a white screen' }
      ],
      answer: 2,
      explain: {
        de: 'Ohne Spannung dreht jeder Punkt das Licht, und es kommt durch.',
        zh: '没有电压，每个点都转动光，光就能通过。',
        en: 'Without a voltage every pixel turns the light, and it gets through.'
      }
    },
    {
      q: {
        de: 'Ein Bild zeigt weiße Schrift auf schwarzem Grund. Welcher Bildschirm profitiert?',
        zh: '画面是黑底白字。哪种屏幕占便宜？',
        en: 'A picture shows white writing on a black ground. Which screen benefits?'
      },
      options: [
        { de: 'LCD, weil es weniger Farbe braucht', zh: '液晶屏，因为用的颜色少', en: 'LCD, because it needs less colour' },
        { de: 'OLED, weil die meisten Punkte aus sind', zh: 'OLED，因为大多数点熄灭了', en: 'OLED, because most of the pixels are off' },
        { de: 'Beide sparen gleich viel.', zh: '两者省得一样多。', en: 'Both save the same.' }
      ],
      answer: 1,
      explain: { de: 'Beim LCD leuchtet die Lampe hinter allen Punkten weiter.', zh: '液晶屏的灯在所有点后面一直亮着。', en: 'With the LCD the lamp keeps shining behind all the pixels.' }
    }
  ],
  ledger: [{ v: 0.5, calc: () => Math.cos(Math.PI / 3), note: '' }, { v: 0.25, calc: () => 0.5 * 0.5, note: '' }, { v: 0.25, calc: () => Math.cos(Math.PI / 4) ** 4, note: '' }]
});
