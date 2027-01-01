/* M-C37 · Wissen: Von der Feder in die Höhe */
Lab.deep({
  id: 'M-C37',
  lead: {
    de: 'Eine gespannte Feder speichert Energie. Wie hoch ein Stift damit springt, hängt vom Federweg im Quadrat, von der Masse und von einem versteckten Stoß ab.',
    zh: '压紧的弹簧储存能量。笔能跳多高，取决于压缩距离的平方、质量，以及一次隐藏的碰撞。',
    en: 'A compressed spring stores energy. How high a pen jumps with it depends on the square of the spring travel, on the mass and on a hidden collision.'
  },
  seen: {
    de: 'Modellfeder 200 N/m, 10 N je Kilogramm, ohne Reibung.\n\n<table><tr><th>Federweg</th><th>Masse</th><th>Mine mitgerissen</th><th>Höhe</th></tr><tr><td>20 mm</td><td>10 g</td><td>nein</td><td>40 cm</td></tr><tr><td>15 mm</td><td>10 g</td><td>nein</td><td>22,5 cm</td></tr><tr><td>10 mm</td><td>10 g</td><td>nein</td><td>10 cm</td></tr><tr><td>20 mm</td><td>40 g</td><td>nein</td><td>10 cm</td></tr><tr><td>20 mm</td><td>10 g</td><td>4 g</td><td>24 cm</td></tr></table>',
    zh: '模型弹簧 200 N/m，每千克 10 N，无摩擦。\n\n<table><tr><th>压缩距离</th><th>质量</th><th>被带起的笔芯</th><th>高度</th></tr><tr><td>20 mm</td><td>10 g</td><td>无</td><td>40 cm</td></tr><tr><td>15 mm</td><td>10 g</td><td>无</td><td>22.5 cm</td></tr><tr><td>10 mm</td><td>10 g</td><td>无</td><td>10 cm</td></tr><tr><td>20 mm</td><td>40 g</td><td>无</td><td>10 cm</td></tr><tr><td>20 mm</td><td>10 g</td><td>4 g</td><td>24 cm</td></tr></table>',
    en: 'Model spring 200 N/m, 10 N per kilogram, no friction.\n\n<table><tr><th>spring travel</th><th>mass</th><th>refill jerked along</th><th>height</th></tr><tr><td>20 mm</td><td>10 g</td><td>no</td><td>40 cm</td></tr><tr><td>15 mm</td><td>10 g</td><td>no</td><td>22.5 cm</td></tr><tr><td>10 mm</td><td>10 g</td><td>no</td><td>10 cm</td></tr><tr><td>20 mm</td><td>40 g</td><td>no</td><td>10 cm</td></tr><tr><td>20 mm</td><td>10 g</td><td>4 g</td><td>24 cm</td></tr></table>'
  },
  why: {
    de: '**Warum steckt das Quadrat in der Federenergie?** Die Feder wehrt sich am Anfang kaum und am Ende stark. Bei 20 mm braucht die Modellfeder 4 N. Im Mittel waren es auf dem Weg 2 N. Energie ist Kraft mal Weg, also 2 N · 0,02 m = 0,04 J. Bei halbem Weg ist die mittlere Kraft halb so groß und der Weg auch. Halb mal halb ist ein Viertel.\n\n**Wo ist die Energie in jedem Moment?** Zuerst ganz in der Feder. Während sie sich streckt, wandert sie in die Bewegung. Beim Abheben ist der Stift am schnellsten. Auf dem Weg nach oben wird aus Bewegung Höhe, und am höchsten Punkt steht er kurz still. Dort ist alles Höhenenergie. Deshalb braucht man das Tempo gar nicht, um die Höhe zu berechnen: Man vergleicht nur Anfang und Ende.\n\n**Warum zählt man ab der gedrückten Stellung?** Schon während die Feder schiebt, steigt der Stift ein wenig und gewinnt Höhenenergie. Zählt man ab dem tiefsten Punkt, ist das sauber mit drin. Bei 40 cm Sprung machen 2 cm Unterschied wenig aus. Bei ganz kleinen Sprüngen schon.\n\n**Kommt ein leichter Stift immer höher?** Ohne Verluste ja: halbe Masse, doppelte Höhe. Trotzdem kann man nicht beliebig hoch springen. Auch die Feder selbst hat Masse und muss mit bewegt werden. Außerdem bremst die Luft einen sehr leichten und schnellen Körper stärker.\n\n**Was geschieht beim Ruck?** Solange sich die Feder streckt, drückt sie mit einem Ende die Hülse hoch und mit dem anderen die Mine auf den Tisch. Die Mine ruht also. Ist die Feder am Ende ihrer Führung, stößt die Hülse innen an die Mine und reißt sie mit. In diesem Augenblick gilt: Impuls vorher gleich Impuls nachher. Vorher bewegten sich 6 g mit 3,65 m/s, nachher 10 g mit 2,19 m/s. Beide Male ist das Produkt gleich.\n\n**Warum geht dabei Energie verloren?** Bewegungsenergie hängt vom Quadrat des Tempos ab. Verteilt man denselben Impuls auf mehr Masse, sinkt sie. Übrig bleibt genau der Anteil der Hülse an der Gesamtmasse, hier 6 von 10 Teilen. Der Rest verbiegt kurz das Plastik, macht das Klackgeräusch und erwärmt die Teile ein winziges bisschen.\n\n**Was kann man daran verbessern?** Die schwere Masse gehört an die Hülse, die leichte an die Mine. Dieselben 10 g springen mit 2 g Mine 32 cm hoch, mit 5 g nur 20 cm. Man sieht: Nicht nur wie viel Masse da ist, sondern auch wo sie sitzt, entscheidet über die Höhe.\n\n**Wie findet man die Federhärte ohne Kraftmesser?** Stelle den Stift mit dem Knopf auf eine Küchenwaage und drücke ihn 10 mm weit hinunter. Zeigt sie 200 g mehr an, entspricht das 2 N. Geteilt durch 0,01 m ergibt das 200 N/m. Miss bei mehreren Wegen und zeichne eine Gerade, denn viele Federn im Stift sind schon etwas vorgespannt.\n\n**Wie misst man die Sprunghöhe genau?** Mit dem Auge verschätzt man sich leicht, denn oben ist der Stift nur einen Augenblick. Filme ihn in Zeitlupe vor einem Lineal und suche das höchste Bild. Halte die Kamera auf die Höhe des Umkehrpunkts, sonst schaust du schräg und liest falsch ab. Springe zehnmal, lass schiefe Sprünge weg und notiere auch, wie stark die Werte streuen.',
    zh: '**弹簧能量里为什么有平方？** 弹簧开始时几乎不抵抗，最后却很用力。压到 20 mm 时，模型弹簧需要 4 N，整个过程平均是 2 N。能量等于力乘距离，所以是 2 N × 0.02 m = 0.04 J。距离减半，平均的力减半，路程也减半。一半的一半就是四分之一。\n\n**每一刻能量在哪里？** 起初全在弹簧里。弹簧伸长时，能量转到运动中。离开桌面时笔最快。上升途中，运动变成高度，在最高点它停顿一下，那里全是势能。所以算高度根本不需要速度，只要比较开头和结尾。\n\n**为什么从压下的位置算起？** 弹簧还在推的时候，笔已经上升了一点，获得了势能。从最低点算起，这部分就准确地包括在内。跳 40 cm 时，2 cm 的差别不大；跳得很低时就不能忽略了。\n\n**轻的笔总是跳得更高吗？** 没有损失时是这样：质量一半，高度加倍。但不可能无限高。弹簧本身也有质量，也要跟着运动。而且空气对很轻、很快的物体减速更明显。\n\n**猛拉时发生了什么？** 弹簧伸长时，一端把笔壳往上推，另一端把笔芯压在桌上，所以笔芯不动。弹簧伸到尽头时，笔壳从里面撞上笔芯，把它带走。这一瞬间，碰前的动量等于碰后的动量。之前是 6 g 以 3.65 m/s 运动，之后是 10 g 以 2.19 m/s 运动。两次的乘积相同。\n\n**为什么会损失能量？** 动能取决于速度的平方。同样的动量分给更多的质量，动能就变小。剩下的正好是笔壳占总质量的比例，这里是 10 份中的 6 份。其余的使塑料短暂变形，发出“咔哒”声，并让零件稍稍变热。\n\n**怎样改进？** 重的部分应放在笔壳上，轻的部分放在笔芯上。同样是 10 g，笔芯 2 g 时跳 32 cm，笔芯 5 g 时只有 20 cm。可见，决定高度的不仅是质量多少，还有质量在哪里。\n\n**没有测力计怎样测劲度系数？** 把笔的按钮顶在厨房秤上，往下压 10 mm。如果读数增加 200 g，就相当于 2 N。除以 0.01 m，得到 200 N/m。要在几个距离上测量并画直线，因为笔里的弹簧往往已经预先压紧了一点。\n\n**怎样准确测量跳起的高度？** 用眼睛容易估错，因为笔在最高点只停留一瞬间。在尺子前用慢动作拍摄，找出最高的那一帧。镜头要和最高点一样高，否则斜着看会读错。跳十次，去掉跳歪的，并记下数值的分散程度。',
    en: '**Why is there a square in the spring energy?** The spring hardly resists at the beginning and strongly at the end. At 20 mm the model spring needs 4 N. On average it was 2 N along the way. Energy is force times distance, so 2 N · 0.02 m = 0.04 J. At half the distance the average force is half as large and so is the distance. Half times half is a quarter.\n\n**Where is the energy at each moment?** At first entirely in the spring. While it extends, the energy moves into the motion. At take-off the pen is fastest. On the way up motion becomes height, and at the highest point it stands still for a moment. There everything is potential energy. So you do not need the speed at all to calculate the height: you just compare beginning and end.\n\n**Why do we count from the pressed position?** While the spring is still pushing, the pen already rises a little and gains potential energy. If you count from the lowest point, this is properly included. For a jump of 40 cm a difference of 2 cm matters little. For very small jumps it does.\n\n**Does a light pen always get higher?** Without losses yes: half the mass, twice the height. Still, you cannot jump as high as you like. The spring itself has mass too and has to be moved along. Besides, the air slows down a very light and fast body more strongly.\n\n**What happens at the jerk?** As long as the spring extends, one end pushes the case up and the other pushes the refill onto the table. So the refill is at rest. When the spring reaches the end of its guide, the case hits the refill from inside and pulls it along. At this moment: momentum before equals momentum after. Before, 6 g moved at 3.65 m/s, afterwards 10 g at 2.19 m/s. Both times the product is the same.\n\n**Why is energy lost in this?** Kinetic energy depends on the square of the speed. If you spread the same momentum over more mass, it falls. What is left is exactly the share of the case in the total mass, here 6 parts out of 10. The rest bends the plastic for a moment, makes the clicking noise and warms the parts a tiny bit.\n\n**What can be improved?** The heavy mass belongs to the case, the light one to the refill. The same 10 g jump 32 cm high with a refill of 2 g, but only 20 cm with 5 g. You see: not only how much mass there is but also where it sits decides the height.\n\n**How do you find the spring constant without a force meter?** Put the pen with its button on a kitchen scale and press it down by 10 mm. If it shows 200 g more, that corresponds to 2 N. Divided by 0.01 m this gives 200 N/m. Measure at several distances and draw a straight line, because many springs in pens are already slightly pre-compressed.\n\n**How do you measure the jump height accurately?** It is easy to misjudge by eye, because the pen is at the top only for a moment. Film it in slow motion in front of a ruler and look for the highest frame. Hold the camera at the level of the turning point, otherwise you look at an angle and misread. Jump ten times, leave out slanted jumps and also note how much the values scatter.'
  },
  formula: {
    intro: { de: 'Federenergie gleich Höhenenergie, wenn nichts verloren geht:', zh: '没有损失时，弹簧能量等于重力势能：', en: 'Spring energy equals potential energy if nothing is lost:' },
    eq: '½ · D · s² = m · g · h',
    read: {
      de: 'Ein halb mal Federhärte mal Federweg zum Quadrat ist Masse mal Ortsfaktor mal Höhe.',
      zh: '二分之一乘劲度系数乘压缩距离的平方，等于质量乘重力加速度乘高度。',
      en: 'One half times spring constant times spring travel squared is mass times gravitational field strength times height.'
    },
    symbols: [
      ['D', { de: 'Federhärte in N/m', zh: '劲度系数，单位 N/m', en: 'spring constant in N/m' }],
      ['s', { de: 'Federweg in m', zh: '压缩距离，单位 m', en: 'spring travel in m' }],
      ['m', { de: 'Masse des Stifts in kg', zh: '笔的质量，单位 kg', en: 'mass of the pen in kg' }],
      ['g', { de: 'Ortsfaktor, hier 10 N/kg', zh: '重力加速度，这里 10 N/kg', en: 'gravitational field strength, here 10 N/kg' }],
      ['h', { de: 'Höhe über der gedrückten Stellung in m', zh: '比压下位置高出的高度，单位 m', en: 'height above the pressed position in m' }]
    ],
    example: {
      de: 'D = 200 N/m, s = 0,015 m: Energie 0,0225 J. Geteilt durch 0,01 kg · 10 N/kg = 0,1 N ergibt h = 0,225 m.',
      zh: 'D = 200 N/m，s = 0.015 m：能量 0.0225 J。除以 0.01 kg × 10 N/kg = 0.1 N，得到 h = 0.225 m。',
      en: 'D = 200 N/m, s = 0.015 m: energy 0.0225 J. Divided by 0.01 kg · 10 N/kg = 0.1 N this gives h = 0.225 m.'
    },
    deeper: {
      de: 'Mit dem Ruck: Die Hülse hat die Masse M, die ganze Masse ist m. Aus der Federenergie E wird das Tempo v mit E = ½ M v². Der Impuls M v verteilt sich auf m, also u = v · M : m. Die übrige Energie ist ½ m u² = E · M : m. Die Höhe ist deshalb h = E · M : (m² · g). Für M = 6 g und m = 10 g sind das 60 % von 40 cm.',
      zh: '考虑猛拉：笔壳质量为 M，总质量为 m。弹簧能量 E 给出速度 v：E = ½ M v²。动量 M v 分给 m，于是 u = v × M ÷ m。剩下的能量是 ½ m u² = E × M ÷ m。所以高度 h = E × M ÷ (m² × g)。M = 6 g、m = 10 g 时，就是 40 cm 的 60%。',
      en: 'With the jerk: the case has the mass M, the whole mass is m. The spring energy E gives the speed v with E = ½ M v². The momentum M v spreads over m, so u = v · M : m. The remaining energy is ½ m u² = E · M : m. So the height is h = E · M : (m² · g). For M = 6 g and m = 10 g that is 60% of 40 cm.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Doppelt so weit gedrückt, doppelt so hoch.“', zh: '“压得两倍深，就跳两倍高。”', en: '“Pressed twice as far, twice as high.”' },
      fix: {
        de: 'Viermal so hoch, denn mit dem Weg wächst auch die Kraft.',
        zh: '是四倍高，因为距离增大时，力也在增大。',
        en: 'Four times as high, because the force grows with the distance too.'
      }
    },
    {
      claim: { de: '„Die Energie ist Endkraft mal Weg.“', zh: '“能量等于最大的力乘距离。”', en: '“The energy is final force times distance.”' },
      fix: {
        de: 'Die Endkraft wirkt nur ganz am Schluss. Es zählt die mittlere Kraft, und die ist halb so groß.',
        zh: '最大的力只在最后才出现。应当用平均的力，它只有一半。',
        en: 'The final force acts only at the very end. What counts is the average force, and that is half as large.'
      }
    },
    {
      claim: { de: '„Energie bleibt erhalten, also muss der Stift 40 cm schaffen.“', zh: '“能量守恒，所以笔一定能跳 40 cm。”', en: '“Energy is conserved, so the pen must reach 40 cm.”' },
      fix: {
        de: 'Die gesamte Energie bleibt erhalten, aber nicht alles wird Höhe. Ruck und Reibung machen einen Teil zu Wärme.',
        zh: '总能量守恒，但并不都变成高度。猛拉和摩擦使一部分变成热。',
        en: 'The total energy is conserved, but not all of it becomes height. Jerk and friction turn part of it into heat.'
      }
    }
  ],
  life: {
    de: '**Schnellkäfer:** Liegt er auf dem Rücken, spannt er ein Gelenk und lässt es losschnappen. Er springt bis etwa 30 cm hoch, auch er nutzt gespeicherte Spannung.\n\n**Floh:** Seine Muskeln wären zu langsam für den Sprung. Er spannt vorher ein elastisches Polster und lässt dann los.\n\n**Anhängerkupplung:** Fährt ein Zug an, ruckt jeder Wagen den nächsten mit. Auch dabei geht Bewegungsenergie verloren, darum gibt es Federn und Puffer.\n\n**Zum Ausprobieren:** Klebe eine 5-Cent-Münze einmal an die Hülse und einmal an den Knopf. Vergleiche die Höhen im Video.',
    zh: '**叩头虫：** 仰面朝天时，它绷紧一个关节再突然松开，能跳约 30 cm 高，用的也是储存的弹性能量。\n\n**跳蚤：** 它的肌肉太慢，不能直接完成跳跃。它先压紧一块弹性垫，再松开。\n\n**火车挂钩：** 火车起动时，每节车厢猛地带动下一节。这时也会损失动能，所以装有弹簧和缓冲器。\n\n**动手试试：** 把一枚 5 欧分硬币先粘在笔壳上，再粘在按钮上。用视频比较两次的高度。',
    en: '**Click beetle:** lying on its back, it tenses a joint and lets it snap. It jumps up to about 30 cm high, and it too uses stored tension.\n\n**Flea:** its muscles would be too slow for the jump. It first compresses an elastic pad and then lets go.\n\n**Train couplings:** when a train starts, each wagon jerks the next one along. Kinetic energy is lost there too, which is why there are springs and buffers.\n\n**Try it out:** stick a 5-cent coin once to the case and once to the button. Compare the heights in a video.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Feder mit 300 N/m wird um 2 cm zusammengedrückt. Wie viel Energie speichert sie?',
        zh: '一根 300 N/m 的弹簧压缩 2 cm。储存多少能量？',
        en: 'A spring of 300 N/m is compressed by 2 cm. How much energy does it store?'
      },
      options: [{ de: '0,06 J', zh: '0.06 J', en: '0.06 J' }, { de: '0,12 J', zh: '0.12 J', en: '0.12 J' }, { de: '6 J', zh: '6 J', en: '6 J' }],
      answer: 0,
      explain: { de: '½ · 300 N/m · (0,02 m)² = 0,06 J.', zh: '½ × 300 N/m × (0.02 m)² = 0.06 J。', en: '½ · 300 N/m · (0.02 m)² = 0.06 J.' }
    },
    {
      q: {
        de: 'Ein Wagen von 2 kg rollt mit 3 m/s auf einen stehenden von 4 kg und kuppelt an. Reibung spielt keine Rolle. Wie schnell rollen beide weiter?',
        zh: '一辆 2 kg 的小车以 3 m/s 撞上静止的 4 kg 小车并挂在一起，不计摩擦。两车接着以多大速度运动？',
        en: 'A cart of 2 kg rolls at 3 m/s into a stationary one of 4 kg and couples. Friction plays no part. How fast do both roll on?'
      },
      options: [{ de: '1,5 m/s', zh: '1.5 m/s', en: '1.5 m/s' }, { de: '3 m/s', zh: '3 m/s', en: '3 m/s' }, { de: '1 m/s', zh: '1 m/s', en: '1 m/s' }],
      answer: 2,
      explain: { de: 'Impuls 2 kg · 3 m/s = 6 kg · 1 m/s.', zh: '动量 2 kg × 3 m/s = 6 kg × 1 m/s。', en: 'Momentum 2 kg · 3 m/s = 6 kg · 1 m/s.' }
    },
    {
      q: {
        de: 'Zwei Stifte haben gleiche Masse und gleiche Federenergie. Bei beiden wird die Mine mit einem Ruck mitgerissen: bei A 2 g, bei B 5 g. Welcher kommt höher?',
        zh: '两支笔总质量相同，弹簧能量相同，笔芯都是被猛地带起：A 的 2 g，B 的 5 g。哪支跳得更高？',
        en: 'Two pens have the same total mass and the same spring energy. In both the refill is jerked along: 2 g in A, 5 g in B. Which gets higher?'
      },
      options: [{ de: 'B', zh: 'B', en: 'B' }, { de: 'A', zh: 'A', en: 'A' }, { de: 'beide gleich hoch', zh: '一样高', en: 'both equally high' }],
      answer: 1,
      explain: {
        de: 'Je kleiner die mitgerissene Masse, desto kleiner der Verlust beim Stoß.',
        zh: '被带起的质量越小，碰撞损失越小。',
        en: 'The smaller the mass jerked along, the smaller the loss in the collision.'
      }
    }
  ],
  ledger: [
    { v: 40, calc: () => 0.5 * 200 * 0.02 ** 2 / 0.1 * 100, note: 'cm' },
    { v: 22.5, calc: () => 0.5 * 200 * 0.015 ** 2 / 0.1 * 100, note: 'cm' },
    { v: 10, calc: () => 0.5 * 200 * 0.01 ** 2 / 0.1 * 100, note: 'cm' },
    { v: 24, calc: () => 40 * 0.6, note: 'cm' },
    { v: 0.04, calc: () => 0.5 * 200 * 0.02 ** 2, note: 'J' },
    { v: 4, calc: () => 200 * 0.02, note: 'N' },
    { v: 3.65, calc: () => Math.sqrt(0.08 / 0.006), note: 'm/s' },
    { v: 2.19, calc: () => Math.sqrt(0.08 / 0.006) * 0.6, note: 'm/s' },
    { v: 32, calc: () => 40 * 0.8, note: 'cm' },
    { v: 20, calc: () => 40 * 0.5, note: 'cm' },
    { v: 0.0225, calc: () => 0.5 * 200 * 0.015 ** 2, note: 'J' },
    { v: 0.225, calc: () => 0.0225 / 0.1, note: 'm' },
    { v: 60, calc: () => 6 / 10 * 100, note: '%' },
    { v: 0.06, calc: () => 0.5 * 300 * 0.02 ** 2, note: 'J' },
    { v: 200, calc: () => 2 / 0.01, note: 'N/m' }
  ]
});
