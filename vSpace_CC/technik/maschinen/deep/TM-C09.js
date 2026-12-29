/* TM-C09 · Wissen: Der Roboterarm */
Lab.deep({
  id: 'TM-C09',
  lead: {
    de: 'Wohin kommt die Hand, wenn ich die Gelenke drehe? Das ist leicht. Wie muss ich die Gelenke drehen, damit die Hand dorthin kommt? Damit fängt Robotik an.',
    zh: '转动关节，手会到哪里？这很容易。要让手到那里，关节该怎么转？机器人学就从这里开始。',
    en: 'Where does the hand get to if I turn the joints? That is easy. How must I turn the joints for the hand to get there? This is where robotics begins.'
  },
  seen: {
    de: 'Zwei Armteile von je 50 cm, eine Schraube:\n\n<table><tr><th>Stellung</th><th>Schulter</th><th>Ellbogen</th><th>Pfosten</th></tr><tr><td>Ellbogen unten</td><td>20°</td><td>60°</td><td>stößt an</td></tr><tr><td>Ellbogen oben</td><td>80°</td><td>−60°</td><td>frei</td></tr></table>\n\nEin Fehler von 0,1° in der Schulter machte bei 1 m Reichweite 1,7 mm aus, bei 3 m schon 5,2 mm. Zehn Grad im Ellbogen brachten die Hand bei gebeugtem Arm 59 mm weiter, fast gestreckt nur 8 mm.',
    zh: '两段手臂各 50 cm，一颗螺丝：\n\n<table><tr><th>姿势</th><th>肩</th><th>肘</th><th>柱子</th></tr><tr><td>肘朝下</td><td>20°</td><td>60°</td><td>碰到</td></tr><tr><td>肘朝上</td><td>80°</td><td>−60°</td><td>避开</td></tr></table>\n\n肩部偏 0.1°，伸出 1 m 时手偏 1.7 mm，3 m 时就有 5.2 mm。肘关节转 10°，手臂弯着时手能移动 59 mm，快伸直时只有 8 mm。',
    en: 'Two arm parts of 50 cm each, one screw:\n\n<table><tr><th>position</th><th>shoulder</th><th>elbow</th><th>post</th></tr><tr><td>elbow down</td><td>20°</td><td>60°</td><td>hits it</td></tr><tr><td>elbow up</td><td>80°</td><td>−60°</td><td>free</td></tr></table>\n\nAn error of 0.1° in the shoulder made 1.7 mm at 1 m of reach, and already 5.2 mm at 3 m. Ten degrees in the elbow moved the hand 59 mm further with the arm bent, but only 8 mm when it was almost stretched.'
  },
  why: {
    de: '**Warum ist vorwärts rechnen leicht?** Man geht den Arm entlang: von der Schulter 50 cm in diese Richtung, dann vom Ellbogen 50 cm in jene. Am Ende steht man bei der Hand. Es gibt immer genau ein Ergebnis.\n\n**Warum ist rückwärts schwer?** Beide Winkel beeinflussen sich. Dreht man die Schulter, stimmt der Ellbogen nicht mehr. Außerdem kann es zwei Antworten geben, eine oder gar keine. Keine gibt es, wenn das Ziel weiter weg ist, als der Arm lang ist.\n\n**Wie rechnet der Roboter?** Oberarm, Unterarm und die Strecke von der Schulter zum Ziel bilden ein **Dreieck**. Alle drei Seiten sind bekannt. Ein Dreieck mit bekannten Seiten hat feste Winkel, also kann man sie ausrechnen. Legt man das Dreieck auf die andere Seite der Strecke, entsteht die zweite Lösung.\n\n**Warum schadet ein Fehler in der Schulter am meisten?** Die Hand läuft auf einem Kreis um das Gelenk, das sich dreht. Um die Schulter ist dieser Kreis am größten, um das Handgelenk am kleinsten. Derselbe Winkel ergibt auf dem größeren Kreis den längeren Bogen.\n\n**Warum bewirkt der Ellbogen am Ende so wenig?** Streckt man ihn, schwenkt die Hand auf ihrem Kreis um den Ellbogen. Beim gebeugten Arm führt dieser Kreis die Hand nach außen. Beim gestreckten läuft er nur noch quer dazu. Die Reichweite ändert sich kaum mehr.\n\n**Wie bleibt der Roboter genau?** Die Getriebe dürfen kein Spiel haben. Der Arm ist dick und steif, damit er sich unter der Last nicht durchbiegt. Und nach dem Einschalten fährt er oft einen bekannten Punkt an, um seine Winkel zu prüfen.\n\n**Warum haben Fabrikroboter sechs Gelenke?** Um eine Hand an jeden Punkt im Raum zu bringen, braucht man drei Angaben: rechts, vorn, hoch. Um sie dort in jede Richtung zu drehen, noch einmal drei. Sechs Aufgaben, sechs Gelenke. Dein Arm hat ohne die Finger sieben. Darum kannst du eine Türklinke festhalten und trotzdem noch den Ellbogen bewegen.\n\n**Wie wählt der Computer unter mehreren Lösungen?** Er streicht zuerst alle, bei denen der Arm anstößt oder ein Gelenk überdreht. Von den übrigen nimmt er meist die, die der jetzigen Stellung am nächsten liegt. So sind die Wege kurz.\n\n**Wie lernt ein Roboter seinen Weg?** Oft nimmt ihn ein Mensch an die Hand, führt ihn von Punkt zu Punkt, und er merkt sich die Winkel. Dann braucht er gar nicht rückwärts zu rechnen. Erst wenn eine Kamera ihm sagt, wo das Teil liegt, muss er es.\n\n**Warum bewegen sich alle Gelenke gleichzeitig?** Damit die Hand eine gerade Linie zieht, müssen Schulter und Ellbogen in jedem Augenblick genau zueinander passen. Der Rechner löst die Aufgabe dafür mehrere Hundert Mal in der Sekunde neu.\n\n**Wie weiß ein Gelenk seinen Winkel?** Auf der Motorachse sitzt eine Scheibe mit feinen Strichen. Eine Lichtschranke liest sie. Weil das Getriebe den Motor vielleicht hundertmal drehen lässt, bis das Gelenk einmal herum ist, wird auch die Messung hundertmal feiner.',
    zh: '**顺着算为什么容易？** 沿着手臂走一遍：从肩出发，朝这个方向 50 cm，再从肘出发，朝那个方向 50 cm，就到了手。答案永远只有一个。\n\n**倒着算为什么难？** 两个角度互相影响。肩一转，肘就不对了。而且答案可能有两个、一个，或者没有。如果目标比手臂还远，就没有解。\n\n**机器人怎么算？** 上臂、前臂和从肩到目标的连线构成一个**三角形**，三条边都知道。三边已知的三角形，角就固定了，可以算出来。把三角形翻到连线的另一边，就是第二种解。\n\n**为什么肩部的误差影响最大？** 哪个关节转，手就绕着哪个关节画圆。绕肩的圆最大，绕腕的最小。同样的角度，在大圆上走过的弧更长。\n\n**为什么肘关节到最后作用这么小？** 伸直时，手绕着肘画圆。手臂弯着时，这个圆把手带向外面；快伸直时，手只是横着走，伸出距离几乎不变。\n\n**机器人怎样保持精确？** 减速器不能有间隙。手臂又粗又硬，免得被重物压弯。开机后，它常常先走到一个已知的点，检查自己的角度。\n\n**工厂机器人为什么有六个关节？** 要把手送到空间中任意一点，需要三个数：左右、前后、高低。要在那里转向任意方向，又需要三个。六个任务，六个关节。你的手臂不算手指有七个，所以你握住门把手时，还能动一动胳膊肘。\n\n**有好几种解，电脑怎么选？** 先去掉会碰撞的、关节会转过头的，再从剩下的里面挑离现在姿势最近的，这样路程最短。\n\n**机器人怎样学会路线？** 常常是人拉着它的手，一个点一个点地带它走一遍，它记住角度。这样它根本不用倒着算。只有当摄像头告诉它零件在哪里时，才必须计算。\n\n**为什么所有关节同时动？** 要让手走一条直线，肩和肘在每一瞬间都必须正好配合。为此，电脑每秒要把这道题重新解几百遍。\n\n**关节怎么知道自己的角度？** 电机轴上有一个刻着细线的圆盘，由光电传感器读取。因为有减速器，电机可能要转一百圈，关节才转一圈，所以测量也精细了一百倍。',
    en: '**Why is calculating forwards easy?** You walk along the arm: from the shoulder 50 cm in this direction, then from the elbow 50 cm in that one. In the end you are at the hand. There is always exactly one result.\n\n**Why is backwards hard?** The two angles influence each other. If you turn the shoulder, the elbow is no longer right. Besides, there can be two answers, one or none at all. There is none if the goal is further away than the arm is long.\n\n**How does the robot calculate?** Upper arm, forearm and the line from the shoulder to the goal form a **triangle**. All three sides are known. A triangle with known sides has fixed angles, so you can work them out. If you lay the triangle on the other side of the line, you get the second solution.\n\n**Why does an error in the shoulder do most harm?** The hand runs on a circle round the joint that is turning. Round the shoulder this circle is largest, round the wrist smallest. The same angle gives the longer arc on the larger circle.\n\n**Why does the elbow have so little effect at the end?** If you stretch it, the hand swings on its circle round the elbow. With a bent arm this circle leads the hand outwards. With a stretched one it only runs across. The reach hardly changes any more.\n\n**How does the robot stay precise?** The gears must have no play. The arm is thick and stiff so that it does not bend under the load. And after switching on it often moves to a known point to check its angles.\n\n**Why do factory robots have six joints?** To bring a hand to any point in space you need three values: right, forwards, up. To turn it there in any direction you need another three. Six tasks, six joints. Your arm has seven without the fingers. That is why you can hold a door handle and still move your elbow.\n\n**How does the computer choose among several solutions?** First it crosses out all those in which the arm hits something or a joint turns too far. Of the rest it usually takes the one closest to the present position. So the ways are short.\n\n**How does a robot learn its way?** Often a person takes it by the hand and leads it from point to point, and it remembers the angles. Then it does not need to calculate backwards at all. Only when a camera tells it where the part lies does it have to.\n\n**Why do all the joints move at the same time?** For the hand to draw a straight line, shoulder and elbow must fit each other exactly at every moment. For this the computer solves the task again several hundred times a second.\n\n**How does a joint know its angle?** On the motor shaft sits a disc with fine lines. A light barrier reads them. Because the gears let the motor turn perhaps a hundred times until the joint has gone round once, the measurement also becomes a hundred times finer.'
  },
  formula: {
    intro: { de: 'Wie weit die Hand bei einem kleinen Winkelfehler danebenliegt:', zh: '角度有小误差时，手偏多远：', en: 'How far the hand is off with a small error of angle:' },
    eq: { de: 'Abweichung = 2 · 3,14 · Reichweite · Winkel : 360°', zh: '偏差 = 2 · 3.14 · 伸出距离 · 角度 : 360°', en: 'deviation = 2 · 3.14 · reach · angle : 360°' },
    read: {
      de: 'Die Hand läuft auf einem Kreis. Der Fehler ist der passende Teil seines Umfangs.',
      zh: '手沿着圆走，误差就是圆周上相应的一段。',
      en: 'The hand runs on a circle. The error is the matching part of its circumference.'
    },
    symbols: [
      [
        { de: 'Reichweite', zh: '伸出距离', en: 'reach' },
        { de: 'Abstand der Hand von dem Gelenk, das sich dreht', zh: '手到正在转动的关节的距离', en: 'distance of the hand from the joint that is turning' }
      ]
    ],
    example: {
      de: 'Ein großer Roboter reicht 2,5 m weit. Sein Schultergelenk liegt um 0,05° daneben.\n\n1. Umfang des Kreises: 2 · 3,14 · 2500 mm = 15 700 mm\n\n2. Anteil: 0,05 : 360 ≈ 0,000139\n\n3. Abweichung: 15 700 · 0,000139 ≈ 2,2 mm\n\nZum Schweißen einer Autotür wäre das zu viel. Das Gelenk muss den Winkel auf wenige Tausendstel Grad genau treffen.',
      zh: '一台大机器人能伸出 2.5 m，肩关节偏了 0.05°。\n\n1. 圆周长：2 · 3.14 · 2500 mm = 15 700 mm\n\n2. 所占比例：0.05 : 360 ≈ 0.000139\n\n3. 偏差：15 700 · 0.000139 ≈ 2.2 mm\n\n焊接车门时，这个误差太大了。关节的角度必须准确到千分之几度。',
      en: 'A large robot reaches 2.5 m. Its shoulder joint is off by 0.05°.\n\n1. Circumference of the circle: 2 · 3.14 · 2500 mm = 15,700 mm\n\n2. Share: 0.05 : 360 ≈ 0.000139\n\n3. Deviation: 15,700 · 0.000139 ≈ 2.2 mm\n\nFor welding a car door this would be too much. The joint must hit the angle to a few thousandths of a degree.'
    },
    deeper: {
      de: 'Die ganz gestreckte Stellung heißt **Singularität**. Bei gestrecktem Arm bewegen Schulter und Ellbogen die Hand beide nur noch quer zum Arm. Für die Richtung nach außen ist kein Gelenk mehr zuständig. In den Gleichungen steht dort eine Teilung durch sin(β), und β ist der Winkel im Ellbogen. Nähert er sich null, wird die nötige Geschwindigkeit riesig. Von der Formel her ist es dieselbe Gefahr wie eine Teilung durch null. Steuerungen erkennen das vorher und bremsen ab.',
      zh: '完全伸直的姿势叫**奇异点**。手臂伸直时，肩和肘都只能让手垂直于手臂运动，向外的方向没有哪个关节能管。方程里这时会除以 sin(β)，β 是肘关节的角度。它趋近于零，需要的速度就变得极大。从公式看，这和除以零是同一种危险。控制器会提前发现，并减速。',
      en: 'The fully stretched position is called a **singularity**. With the arm stretched, shoulder and elbow both move the hand only across the arm. For the direction outwards no joint is responsible any more. In the equations there is a division by sin(β) here, where β is the angle in the elbow. If it approaches zero, the speed needed becomes huge. In terms of the formula it is the same danger as dividing by zero. Controllers recognise this beforehand and slow down.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Zu jedem Ziel gehört genau eine Armstellung.“', zh: '“每个目标只对应一种姿势。”', en: '"To every goal belongs exactly one position of the arm."' },
      fix: {
        de: 'Bei zwei Gelenken sind es meist zwei, bei mehr Gelenken noch mehr.',
        zh: '两个关节一般有两种，关节更多时还会更多。',
        en: 'With two joints there are usually two, with more joints even more.'
      }
    },
    {
      claim: { de: '„Der Roboter sieht, wo seine Hand ist.“', zh: '“机器人看得见自己的手在哪里。”', en: '"The robot sees where its hand is."' },
      fix: {
        de: 'Ohne Kamera kennt er nur seine Winkel und rechnet den Ort daraus aus.',
        zh: '没有摄像头时，它只知道角度，位置是算出来的。',
        en: 'Without a camera it knows only its angles and works out the place from them.'
      }
    },
    {
      claim: { de: '„Gestreckt ist der Arm am beweglichsten.“', zh: '“手臂伸直时最灵活。”', en: '"Stretched out, the arm is most mobile."' },
      fix: {
        de: 'Dort kann er die Hand kaum noch nach außen oder innen bewegen.',
        zh: '伸直时，手几乎无法再往外或往里移动。',
        en: 'There it can hardly move the hand outwards or inwards any more.'
      }
    }
  ],
  life: {
    de: '**Selbst Roboter sein.** Lege die Hand flach auf den Tisch und lass sie dort. Bewege nun den Ellbogen auf und ab. Dieselbe Hand, viele Stellungen.\n\n**Augen zu.** Tippe dir mit geschlossenen Augen an die Nase. Auch dein Gehirn kennt die Winkel deiner Gelenke und rechnet daraus den Ort.\n\n**Zeichentrick und Spiele.** Setzt eine Figur den Fuß auf eine Stufe, rechnet das Programm die Winkel von Knie und Hüfte rückwärts aus.\n\n**Im All.** Der Arm der Raumstation ist rund 17 m lang und fängt damit Frachter ein.',
    zh: '**自己当机器人。** 把手平放在桌上不动，然后上下移动胳膊肘。同一个手的位置，有许多种姿势。\n\n**闭上眼睛。** 闭眼摸自己的鼻子。你的大脑也知道关节的角度，并由此算出位置。\n\n**动画和游戏。** 角色把脚踩到台阶上时，程序就要倒着算出膝和髋的角度。\n\n**在太空。** 空间站的机械臂长约 17 m，能用它抓住货运飞船。',
    en: '**Be a robot yourself.** Lay your hand flat on the table and leave it there. Now move your elbow up and down. The same hand, many positions.\n\n**Eyes closed.** Touch your nose with your eyes closed. Your brain too knows the angles of your joints and works out the place from them.\n\n**Animation and games.** When a figure puts its foot on a step, the program calculates the angles of knee and hip backwards.\n\n**In space.** The arm of the space station is about 17 m long and catches cargo ships with it.'
  },
  quiz: [
    {
      q: {
        de: 'Zwei Armteile sind 60 cm und 40 cm lang. Das Ziel ist 1,2 m entfernt. Wie viele Stellungen erreichen es?',
        zh: '两段手臂长 60 cm 和 40 cm，目标在 1.2 m 处。有几种姿势能够到？',
        en: 'Two arm parts are 60 cm and 40 cm long. The goal is 1.2 m away. How many positions reach it?'
      },
      options: [{ de: 'keine', zh: '没有', en: 'none' }, { de: 'eine', zh: '一种', en: 'one' }, { de: 'zwei', zh: '两种', en: 'two' }],
      answer: 0,
      explain: { de: 'Zusammen reichen sie nur 1 m weit.', zh: '加起来只能伸出 1 m。', en: 'Together they reach only 1 m.' }
    },
    {
      q: {
        de: 'Bei 1 m Reichweite macht ein Winkelfehler 2 mm aus. Wie viel macht derselbe Fehler bei 40 cm aus?',
        zh: '伸出 1 m 时，某个角度误差造成 2 mm 偏差。40 cm 时同样的误差造成多少？',
        en: 'At 1 m of reach an error of angle makes 2 mm. How much does the same error make at 40 cm?'
      },
      options: [{ de: '2 mm', zh: '2 mm', en: '2 mm' }, { de: '5 mm', zh: '5 mm', en: '5 mm' }, { de: '0,8 mm', zh: '0.8 mm', en: '0.8 mm' }],
      answer: 2,
      explain: { de: '2 · 0,4 = 0,8', zh: '2 · 0.4 = 0.8', en: '2 · 0.4 = 0.8' }
    },
    {
      q: {
        de: 'Ein Roboter soll am Rand seiner Reichweite schnell ein Teil nach außen schieben. Was rät man?',
        zh: '机器人要在伸到最远处时快速把零件往外推。该怎么建议？',
        en: 'A robot is to push a part outwards quickly at the edge of its reach. What is the advice?'
      },
      options: [
        { de: 'Den Ellbogen ganz strecken, dann ist er am schnellsten.', zh: '把肘完全伸直，这样最快。', en: 'Stretch the elbow fully, then it is fastest.' },
        { de: 'Den Roboter näher heranstellen.', zh: '把机器人放近一些。', en: 'Place the robot closer.' },
        { de: 'Den Winkelsensor ausschalten.', zh: '关掉角度传感器。', en: 'Switch off the angle sensor.' }
      ],
      answer: 1,
      explain: { de: 'Mit gebeugtem Ellbogen kommt die Hand viel leichter nach außen.', zh: '肘弯着时，手更容易向外移动。', en: 'With a bent elbow the hand gets outwards much more easily.' }
    }
  ],
  ledger: [
    { v: 1.7, calc: () => 2 * Math.PI * 1000 * 0.1 / 360, note: '' },
    { v: 5.2, calc: () => 2 * Math.PI * 3000 * 0.1 / 360, note: '' },
    { v: 15700, calc: () => 2 * 3.14 * 2500, note: '' },
    { v: 0.000139, calc: () => 0.05 / 360, note: '' },
    { v: 2.2, calc: () => 15700 * 0.05 / 360, note: '' },
    { v: 0.8, calc: () => 2 * 0.4, note: '' },
    { v: 59, calc: () => 1000 * (Math.cos(40 * Math.PI / 180) - Math.cos(45 * Math.PI / 180)), note: '' },
    { v: 8, calc: () => 1000 * (Math.cos(2.5 * Math.PI / 180) - Math.cos(7.5 * Math.PI / 180)), note: '' }
  ]
});
