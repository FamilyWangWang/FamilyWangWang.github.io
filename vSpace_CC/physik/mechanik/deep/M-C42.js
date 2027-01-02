/* M-C42 · Wissen: Was Rauch und Regen über den Wind verraten */
Lab.deep({
  id: 'M-C42',
  lead: {
    de: 'Eine Rauchfahne zeigt nicht, woher der Wind weht, und eine Regenspur nicht, wie schräg es regnet. Beide zeigen eine Differenz: die Bewegung der Luft, gesehen von jemandem, der selbst fährt.',
    zh: '烟迹并不直接指出风从哪里来，雨痕也不说明雨下得多斜。它们显示的都是差：由正在行驶的人所看到的空气运动。',
    en: 'A smoke trail does not show where the wind comes from, and a rain streak does not show how slanted the rain falls. Both show a difference: the motion of the air as seen by someone who is moving.'
  },
  seen: {
    de: '<table><tr><th>Zug</th><th>Wind längs der Fahrt</th><th>Tropfen seitlich zum Zug</th><th>Neigung</th></tr><tr><td>8 m/s</td><td>0</td><td>8 m/s</td><td>45°</td></tr><tr><td>16 m/s</td><td>0</td><td>16 m/s</td><td>63°</td></tr><tr><td>10 m/s</td><td>6 m/s mit</td><td>4 m/s</td><td>27°</td></tr><tr><td>10 m/s</td><td>6 m/s gegen</td><td>16 m/s</td><td>63°</td></tr><tr><td>10 m/s</td><td>10 m/s mit</td><td>0</td><td>0°</td></tr></table>',
    zh: '<table><tr><th>火车</th><th>沿行驶方向的风</th><th>雨滴相对火车的水平速度</th><th>倾斜角</th></tr><tr><td>8 m/s</td><td>0</td><td>8 m/s</td><td>45°</td></tr><tr><td>16 m/s</td><td>0</td><td>16 m/s</td><td>63°</td></tr><tr><td>10 m/s</td><td>顺风 6 m/s</td><td>4 m/s</td><td>27°</td></tr><tr><td>10 m/s</td><td>逆风 6 m/s</td><td>16 m/s</td><td>63°</td></tr><tr><td>10 m/s</td><td>顺风 10 m/s</td><td>0</td><td>0°</td></tr></table>',
    en: '<table><tr><th>train</th><th>wind along the travel</th><th>drops sideways to the train</th><th>tilt</th></tr><tr><td>8 m/s</td><td>0</td><td>8 m/s</td><td>45°</td></tr><tr><td>16 m/s</td><td>0</td><td>16 m/s</td><td>63°</td></tr><tr><td>10 m/s</td><td>6 m/s with</td><td>4 m/s</td><td>27°</td></tr><tr><td>10 m/s</td><td>6 m/s against</td><td>16 m/s</td><td>63°</td></tr><tr><td>10 m/s</td><td>10 m/s with</td><td>0</td><td>0°</td></tr></table>'
  },
  why: {
    de: '**Warum zeigt die Fahne „Wind minus Schiff“?** Eine Wolke, die vor einer Sekunde aus dem Schornstein kam, ist seitdem um die Windgeschwindigkeit gewandert. Das Schiff ist um seine eigene Geschwindigkeit weitergefahren. Vom Schornstein zur Wolke führt also der Windweg minus der Schiffsweg. Eine doppelt so alte Wolke liegt doppelt so weit in derselben Richtung. Darum ist die Fahne gerade.\n\n**Warum steigt der Rauch manchmal senkrecht auf, obwohl es weht?** Sind Wind und Schiff gleich schnell und gleich gerichtet, ist die Differenz null. Die Wolken bleiben immer über dem Schiff. An Bord spürt man dann keinen Hauch, obwohl man am Ufer den Hut festhalten muss.\n\n**Warum reicht eine Fahne nicht?** Die Richtung der Fahne ist nur **eine** Angabe, der Wind hat aber zwei Anteile, nach Osten und nach Norden. Zeigt die Fahne genau nach Norden, weiß man nur, dass der Wind nach Osten so schnell ist wie das Schiff. Wie stark er nach Norden weht, bleibt offen. Ein zweites Schiff mit anderer Geschwindigkeit liefert die fehlende Gleichung.\n\n**Warum hilft die Länge der Fahne wenig?** Sie hängt davon ab, wie lange der Rauch sichtbar bleibt, und das weiß man bei einem Foto nicht. Richtungen dagegen sind zuverlässig. In Aufgaben dieser Art sucht man deshalb Schnittpunkte von Richtungen.\n\n**Wie findet man den Wind zeichnerisch?** Zeichne vom selben Punkt aus die Pfeile der beiden Schiffe. Trage an der Spitze jedes Pfeils eine Gerade in der Richtung der zugehörigen Fahne an. Der Schnittpunkt der beiden Geraden ist die Spitze des Windpfeils. Das folgt aus „Wind = Schiff + Fahne“.\n\n**Warum sind Regenspuren bei doppeltem Tempo nicht doppelt so geneigt?** Der Winkel gehört zu einem Dreieck mit der festen Seite 8 m/s nach unten. Verdoppelt sich die andere Seite, verdoppelt sich der **Tangens**, nicht der Winkel. Von 45° geht es auf 63°. Ganz waagerecht wird die Spur nie, denn die Tropfen fallen immer auch ein Stück.\n\n**Warum hilft die Rückfahrt?** Auf dem Rückweg wirkt derselbe Wind gegen die Fahrt. Die eine Messung enthält Zug minus Wind, die andere Zug plus Wind. Die halbe Summe ergibt den Zug, die halbe Differenz den Wind: (16 + 4) : 2 = 10 und (16 − 4) : 2 = 6.\n\n**Was vereinfacht das Modell?** Große Tropfen fallen schneller als kleine, darum sieht man im echten Regen verschiedene Neigungen zugleich. Spuren **auf** der Scheibe kleben außerdem am Glas und werden vom Fahrtwind verschoben. Gemeint sind hier Tropfen, die man durch das Fenster in der Luft sieht.\n\n**Musterlösung: zwei Schiffe im rechten Winkel.** „Schiff A fährt mit 3 m/s nach Osten, seine Fahne zeigt genau nach Norden. Schiff B fährt mit 5 m/s nach Norden, seine Fahne zeigt genau nach Westen. Wind sei (x | y), x nach Osten, y nach Norden. Aus A folgt: (x − 3 | y) zeigt nach Norden, also x = 3 und y > 0. Aus B folgt: (x | y − 5) zeigt nach Westen, also y = 5 und x < 0. Das ist ein Widerspruch, denn x kann nicht zugleich 3 und negativ sein. Die beiden Bilder können nicht beim selben Wind entstanden sein.“\n\nAuch „unmöglich“ ist ein Ergebnis. Zeigte die Fahne von B nach Osten, wäre der Wind (3 | 5), also etwa 5,8 m/s stark.',
    zh: '**为什么烟迹表示“风减去船”？** 一秒钟前从烟囱冒出的烟团，已经随风移动了一段；船也按自己的速度前进了一段。所以从烟囱到烟团，是风的位移减去船的位移。时间两倍的烟团，在同一方向上两倍远。因此烟迹是直的。\n\n**为什么有时刮着风，烟却笔直上升？** 风和船速度相同、方向相同时，差为零，烟团一直停在船的上方。船上的人感觉不到一丝风，岸上的人却要按住帽子。\n\n**为什么一条烟迹不够？** 烟迹的方向只是**一个**条件，而风有向东和向北两个分量。如果烟迹正指北方，只知道风向东的分量与船一样快，向北有多强就不知道了。另一艘速度不同的船提供了缺少的方程。\n\n**为什么烟迹的长度帮助不大？** 它取决于烟能看见多久，从照片上无从知道。方向却是可靠的。所以这类题目要找的是方向线的交点。\n\n**怎样用作图找出风？** 从同一点出发画出两艘船的速度箭头。在每个箭头的尖端，沿对应烟迹的方向画一条直线。两条直线的交点就是风箭头的尖端。这来自“风 = 船 + 烟迹”。\n\n**为什么速度加倍，雨痕的倾斜角不加倍？** 这个角属于一个直角三角形，竖直边固定为 8 m/s。另一条边加倍，加倍的是**正切值**，不是角。45° 变成 63°。雨痕永远不会完全水平，因为雨滴总还在下落。\n\n**为什么回程有帮助？** 回程时，同样的风变成逆风。一次测量得到火车减风，另一次得到火车加风。和的一半是火车，差的一半是风：(16 + 4) ÷ 2 = 10，(16 − 4) ÷ 2 = 6。\n\n**模型简化了什么？** 大雨滴比小雨滴落得快，所以真实的雨里能同时看到不同的倾斜。留在玻璃**上**的水痕还会粘住，并被迎面的风吹动。这里说的是透过窗户看到的空中的雨滴。\n\n**标准解答：两艘互相垂直行驶的船。** “A 船以 3 m/s 向东，烟迹正指北。B 船以 5 m/s 向北，烟迹正指西。设风为 (x, y)，x 向东，y 向北。由 A 得：(x − 3, y) 指向北，所以 x = 3，y > 0。由 B 得：(x, y − 5) 指向西，所以 y = 5，x < 0。这就矛盾了，因为 x 不可能既等于 3 又是负数。两幅图不可能是在同一种风里拍的。”\n\n“不可能”也是一个结果。如果 B 的烟迹指向东，风就是 (3, 5)，风速约 5.8 m/s。',
    en: '**Why does the trail show “wind minus ship”?** A puff that left the funnel one second ago has since moved by the wind velocity. The ship has moved on by its own velocity. So the way from the funnel to the puff is the way of the wind minus the way of the ship. A puff twice as old lies twice as far in the same direction. That is why the trail is straight.\n\n**Why does smoke sometimes rise straight up although it is windy?** If wind and ship are equally fast in the same direction, the difference is zero. The puffs always stay above the ship. On board you then feel no breath of air, although people on the shore must hold on to their hats.\n\n**Why is one trail not enough?** The direction of the trail is only **one** piece of information, but the wind has two parts, towards the east and towards the north. If the trail points exactly north, you only know that the wind towards the east is as fast as the ship. How strongly it blows towards the north stays open. A second ship with another velocity supplies the missing equation.\n\n**Why does the length of the trail help little?** It depends on how long the smoke stays visible, and you do not know that from a photo. Directions, on the other hand, are reliable. So in problems of this kind you look for intersections of directions.\n\n**How do you find the wind by drawing?** Draw the arrows of the two ships from the same point. At the tip of each arrow draw a line in the direction of the matching trail. The intersection of the two lines is the tip of the wind arrow. This follows from “wind = ship + trail”.\n\n**Why are rain streaks at twice the speed not tilted twice as much?** The angle belongs to a triangle with the fixed side 8 m/s downwards. If the other side doubles, the **tangent** doubles, not the angle. 45° becomes 63°. The streak never becomes quite horizontal, because the drops always fall a little too.\n\n**Why does the return trip help?** On the way back the same wind acts against the travel. One measurement contains train minus wind, the other train plus wind. Half the sum gives the train, half the difference the wind: (16 + 4) : 2 = 10 and (16 − 4) : 2 = 6.\n\n**What does the model simplify?** Large drops fall faster than small ones, so in real rain you see different tilts at once. Besides, streaks **on** the window stick to the glass and are pushed by the airflow. Here we mean drops that you see in the air through the window.\n\n**Model solution: two ships at a right angle.** “Ship A sails east at 3 m/s, its trail points exactly north. Ship B sails north at 5 m/s, its trail points exactly west. Let the wind be (x, y), x towards the east, y towards the north. From A follows: (x − 3, y) points north, so x = 3 and y > 0. From B follows: (x, y − 5) points west, so y = 5 and x < 0. This is a contradiction, because x cannot be 3 and negative at the same time. The two pictures cannot have been taken in the same wind.”\n\n“Impossible” is a result too. If the trail of B pointed east, the wind would be (3, 5), so about 5.8 m/s.'
  },
  formula: {
    intro: { de: 'Für ein Fahrzeug mit der Geschwindigkeit u im Wind w gilt:', zh: '速度为 u 的车船在风 w 中：', en: 'For a vehicle with the velocity u in the wind w:' },
    eq: 'f = w − u,   tan α = (u − w) / v',
    read: {
      de: 'Die Fahne f zeigt Wind minus Fahrzeug. Die Neigung α der Regenspur ergibt sich aus der Differenz und dem Falltempo v.',
      zh: '烟迹 f 表示风减去车船。雨痕的倾斜角 α 由速度差和下落速度 v 决定。',
      en: 'The trail f shows wind minus vehicle. The tilt α of the rain streak follows from the difference and the speed of fall v.'
    },
    symbols: [
      ['w', { de: 'Windgeschwindigkeit (mit Richtung) in m/s', zh: '风速（有方向），m/s', en: 'wind velocity (with direction) in m/s' }],
      ['u', { de: 'Geschwindigkeit des Fahrzeugs in m/s', zh: '车船的速度，m/s', en: 'velocity of the vehicle in m/s' }],
      ['v', { de: 'Falltempo der Tropfen in m/s', zh: '雨滴下落的速度，m/s', en: 'speed of fall of the drops in m/s' }],
      ['α', { de: 'Winkel der Spur gegen die Senkrechte', zh: '雨痕与竖直方向的夹角', en: 'angle of the streak from the vertical' }]
    ],
    example: {
      de: 'u = 10, w = 6, v = 8 (alle m/s): tan α = 4 : 8 = 0,5, also α = 27°.',
      zh: 'u = 10，w = 6，v = 8（单位都是 m/s）：tan α = 4 ÷ 8 = 0.5，所以 α = 27°。',
      en: 'u = 10, w = 6, v = 8 (all m/s): tan α = 4 : 8 = 0.5, so α = 27°.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Fahne zeigt, wohin der Wind weht.“', zh: '“烟迹指向风吹去的方向。”', en: '“The trail shows where the wind blows to.”' },
      fix: {
        de: 'Das gilt nur für einen ruhenden Schornstein. Beim fahrenden Schiff muss man dessen Geschwindigkeit addieren.',
        zh: '只有烟囱不动时才对。船在行驶时，还要加上船的速度。',
        en: 'That only holds for a funnel at rest. For a moving ship you must add its velocity.'
      }
    },
    {
      claim: { de: '„Doppeltes Tempo, doppelter Winkel.“', zh: '“速度加倍，角度加倍。”', en: '“Twice the speed, twice the angle.”' },
      fix: {
        de: 'Aus 45° würden sonst 90°. Verdoppelt wird der Tangens: von 1 auf 2, das sind 63°.',
        zh: '那样 45° 就会变成 90°。加倍的是正切值：从 1 到 2，对应 63°。',
        en: 'Then 45° would become 90°. What doubles is the tangent: from 1 to 2, which is 63°.'
      }
    },
    {
      claim: { de: '„Im Zug regnet es schräg, also weht draußen Wind.“', zh: '“从火车上看雨是斜的，所以外面有风。”', en: '“From the train the rain is slanted, so it is windy outside.”' },
      fix: {
        de: 'Auch bei Windstille sind die Spuren geneigt, sobald der Zug fährt.',
        zh: '只要火车在走，即使没有风，雨痕也是斜的。',
        en: 'Even without wind the streaks are tilted as soon as the train moves.'
      }
    }
  ],
  life: {
    de: '**Regen und Schirm:** Wer schnell geht, neigt den Schirm nach vorn. Der Schirm soll gegen die Tropfen zeigen, so wie man sie selbst kommen sieht.\n\n**Sternenlicht:** Die Erde fährt mit 30 km/s durch das Licht der Sterne. Darum müssen Teleskope um einen winzigen Winkel vorhalten. James Bradley hat diese Aberration im 18. Jahrhundert entdeckt und damit die Lichtgeschwindigkeit bestimmt.\n\n**Segeln:** An Bord zeigt der Windanzeiger den scheinbaren Wind. Den wahren Wind muss man daraus erst berechnen.\n\n**Aufgabe zum Weiterdenken:** Jemand fährt mit 4 m/s nach Norden und spürt Wind genau von Westen. Bei doppeltem Tempo in derselben Richtung scheint der Wind genau aus Nordwesten zu kommen. Wie stark ist der wahre Wind, und wohin weht er?',
    zh: '**雨和伞：** 走得快的人会把伞向前倾。伞要正对着自己所看到的雨滴。\n\n**星光：** 地球以 30 km/s 的速度在星光中穿行，所以望远镜要偏一个极小的角度。布拉德雷在 18 世纪发现了这种光行差，并由此测定了光速。\n\n**帆船：** 船上的风向标显示的是视风，真风要由它计算出来。\n\n**思考题：** 某人以 4 m/s 向北骑行，感到风正从西边来。朝同一方向以两倍的速度骑行时，风似乎正从西北来。真正的风有多大？吹向哪里？',
    en: '**Rain and umbrella:** anyone walking fast tilts the umbrella forwards. The umbrella should point against the drops as you see them coming.\n\n**Starlight:** the Earth moves at 30 km/s through the light of the stars. That is why telescopes must be tilted by a tiny angle. James Bradley discovered this aberration in the 18th century and used it to determine the speed of light.\n\n**Sailing:** on board the wind vane shows the apparent wind. The true wind has to be calculated from it.\n\n**A problem to think about:** someone cycles north at 4 m/s and feels wind exactly from the west. At twice the speed in the same direction the wind seems to come exactly from the north-west. How strong is the true wind, and where does it blow to?'
  },
  quiz: [
    {
      q: {
        de: 'Ein Schiff fährt mit 6 m/s nach Norden, der Wind weht mit 6 m/s nach Osten. Wohin zeigt die Rauchfahne?',
        zh: '船以 6 m/s 向北，风以 6 m/s 向东吹。烟迹指向哪里？',
        en: 'A ship sails north at 6 m/s, the wind blows towards the east at 6 m/s. Where does the smoke trail point?'
      },
      options: [{ de: 'nach Nordosten', zh: '东北', en: 'north-east' }, { de: 'nach Südosten', zh: '东南', en: 'south-east' }, { de: 'nach Osten', zh: '正东', en: 'east' }],
      answer: 1,
      explain: {
        de: 'Wind minus Schiff: 6 nach Osten und −6 nach Norden, also 6 nach Süden.',
        zh: '风减去船：向东 6，向北 −6，即向南 6。',
        en: 'Wind minus ship: 6 towards the east and −6 towards the north, so 6 towards the south.'
      }
    },
    {
      q: {
        de: 'Hin sieht man die Tropfen seitlich mit 5 m/s, zurück mit 11 m/s am Zug vorbeiziehen, beide Male nach hinten. Der Zug fährt gleich schnell. Wie stark ist der Wind längs der Strecke?',
        zh: '去时看到雨滴以 5 m/s 向后掠过，回时以 11 m/s，火车速度相同。沿铁路方向的风多大？',
        en: 'On the way there you see the drops pass the train at 5 m/s, on the way back at 11 m/s, both times backwards. The train has the same speed. How strong is the wind along the track?'
      },
      options: [{ de: '3 m/s', zh: '3 m/s', en: '3 m/s' }, { de: '6 m/s', zh: '6 m/s', en: '6 m/s' }, { de: '8 m/s', zh: '8 m/s', en: '8 m/s' }],
      answer: 0,
      explain: {
        de: 'Halbe Differenz: (11 − 5) : 2 = 3. Der Zug fährt 8 m/s.',
        zh: '差的一半：(11 − 5) ÷ 2 = 3。火车速度是 8 m/s。',
        en: 'Half the difference: (11 − 5) : 2 = 3. The train moves at 8 m/s.'
      }
    },
    {
      q: {
        de: 'Warum braucht man im Luftbild zwei Schiffe, um den Wind zu bestimmen?',
        zh: '为什么在航拍图上需要两艘船才能确定风？',
        en: 'Why do you need two ships in the aerial photo to determine the wind?'
      },
      options: [
        { de: 'weil Rauch sich schnell auflöst', zh: '因为烟很快散开', en: 'because smoke dissolves quickly' },
        { de: 'weil ein Schiff allein keine gerade Fahne hat', zh: '因为单独一艘船的烟迹不直', en: 'because a single ship has no straight trail' },
        {
          de: 'weil eine Richtung nur eine Bedingung für zwei Unbekannte liefert',
          zh: '因为一个方向只给出一个条件，而未知数有两个',
          en: 'because one direction gives only one condition for two unknowns'
        }
      ],
      answer: 2,
      explain: {
        de: 'Der Wind hat zwei Anteile, jede Fahnenrichtung schränkt nur einen davon ein.',
        zh: '风有两个分量，每条烟迹的方向只限制一个关系。',
        en: 'The wind has two parts, and each trail direction only restricts one relation.'
      }
    }
  ],
  ledger: [
    { v: 63, calc: () => Math.atan(2) * 180 / Math.PI, note: '' },
    { v: 27, calc: () => Math.atan(0.5) * 180 / Math.PI, note: '' },
    { v: 45, calc: () => Math.atan(1) * 180 / Math.PI, note: '' },
    { v: 10, calc: () => (16 + 4) / 2, note: '' },
    { v: 6, calc: () => (16 - 4) / 2, note: '' },
    { v: 16, calc: () => 10 + 6, note: '' },
    { v: 4, calc: () => 10 - 6, note: '' },
    { v: 5.8, calc: () => Math.hypot(3, 5), note: '' },
    { v: 0.5, calc: () => 4 / 8, note: '' },
    { v: 3, calc: () => (11 - 5) / 2, note: '' },
    { v: 11, calc: () => 8 + 3, note: '' }
  ]
});
