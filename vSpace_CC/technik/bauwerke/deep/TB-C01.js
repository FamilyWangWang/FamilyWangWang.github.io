/* TB-C01 · Wissen: Bögen und Gewölbe */
Lab.deep({
  id: 'TB-C01',
  lead: {
    de: 'Lose Steine können nur eines: sich gegenseitig drücken. Ein Bogen nutzt genau das und überspannt damit Flüsse und Kirchenschiffe, ohne einen einzigen Nagel.',
    zh: '散石块只会做一件事：互相挤压。拱恰恰利用这一点，不用一根钉子就能跨越河流和教堂大厅。',
    en: 'Loose stones can do only one thing: press against each other. An arch uses exactly this and spans rivers and church naves without a single nail.'
  },
  seen: {
    de: 'Alle Bögen: 10 m Spannweite, 11 Steine, 1 m tief.\n\n<table><tr><th>Bogen</th><th>Dicke</th><th>Schub nach außen</th><th>Ergebnis</th></tr><tr><td>Halbkreis</td><td>0,8 m</td><td>62 kN</td><td>steht</td></tr><tr><td>Halbkreis</td><td>0,5 m</td><td>–</td><td>bricht ein</td></tr><tr><td>flach, 2 m hoch</td><td>0,8 m</td><td>131 kN</td><td>rutscht ohne Widerlager weg</td></tr><tr><td>flach, je 120 kN Widerlager</td><td>0,8 m</td><td>131 kN</td><td>steht</td></tr></table>',
    zh: '所有的拱：跨度 10 m，11 块石头，进深 1 m。\n\n<table><tr><th>拱</th><th>厚度</th><th>向外的推力</th><th>结果</th></tr><tr><td>半圆</td><td>0.8 m</td><td>62 kN</td><td>站住</td></tr><tr><td>半圆</td><td>0.5 m</td><td>–</td><td>塌了</td></tr><tr><td>扁拱，高 2 m</td><td>0.8 m</td><td>131 kN</td><td>没有拱座就滑开</td></tr><tr><td>扁拱，每侧拱座 120 kN</td><td>0.8 m</td><td>131 kN</td><td>站住</td></tr></table>',
    en: 'All arches: 10 m span, 11 stones, 1 m deep.\n\n<table><tr><th>arch</th><th>thickness</th><th>outward thrust</th><th>result</th></tr><tr><td>semicircle</td><td>0.8 m</td><td>62 kN</td><td>stands</td></tr><tr><td>semicircle</td><td>0.5 m</td><td>–</td><td>collapses</td></tr><tr><td>flat, 2 m high</td><td>0.8 m</td><td>131 kN</td><td>slides away without abutments</td></tr><tr><td>flat, abutments of 120 kN each</td><td>0.8 m</td><td>131 kN</td><td>stands</td></tr></table>'
  },
  why: {
    de: '**Wie kann ein Stein in der Luft bleiben?** Jeder Stein ist ein Keil: oben breiter als unten. Er will nach unten rutschen, klemmt aber zwischen seinen Nachbarn. Je schwerer er drückt, desto fester klemmt er. Die Nachbarn geben den Druck weiter, bis er am Boden ankommt.\n\n**Was ist die Kraftlinie?** Man nennt sie [[stuetzlinie|Stützlinie]]. Sie verbindet in Gedanken alle Stellen, an denen die Kraft durch die Fugen geht. Oben am Scheitel läuft sie waagerecht. Zu den Seiten hin kommt mit jedem Stein mehr Gewicht dazu, und sie wird immer steiler.\n\n**Was passiert, wenn sie den Stein verlässt?** Dann müsste die Fuge auf der anderen Seite ziehen. Lose Steine können das nicht: Die Fuge klappt auf wie ein Buch. An dieser Stelle hat der Bogen jetzt ein Gelenk. Bei genügend vielen Gelenken kann er sich falten, und er stürzt ein.\n\n**Warum passt ein Halbkreis nicht genau?** Die ideale Linie für einen Bogen, der überall gleich schwer ist, hat eine andere Form. Man sieht sie, wenn man eine Kette zwischen zwei Händen hängen lässt und das Bild auf den Kopf stellt. Der Halbkreis weicht davon ab, deshalb braucht er dicke Steine, in denen die Linie Platz hat: mindestens etwa ein Zehntel des Radius.\n\n**Woher kommt der Schub nach außen?** Die beiden Hälften lehnen sich aneinander wie zwei Spielkarten. Jede drückt gegen die andere, und am Fuß muss jemand gegenhalten. Bei einem flachen Bogen lehnen die Hälften schräger und drücken deshalb stärker.\n\n**Wozu braucht man schwere Widerlager?** Sie halten den Schub mit ihrer Reibung am Boden. Die Reibung wächst mit dem Gewicht. Deshalb hat man auf die Strebepfeiler der Kathedralen noch spitze Steintürmchen gesetzt. Die sehen hübsch aus, aber sie drücken auch die Pfeiler fest auf den Boden.\n\n**Warum stürzen alte Brücken nicht ein, wenn ein Laster darüberfährt?** Weil sie so schwer sind. Ein Lastwagen von 20 Tonnen verschiebt die Stützlinie einer Steinbrücke, die Hunderte Tonnen wiegt, nur ein wenig. Außerdem liegt über dem Bogen eine Füllung aus Erde und Schutt, die die Last verteilt.\n\n**Werden die Steine nicht zerquetscht?** Nein, bei Weitem nicht. Der Druck in unserem Bogen liegt unter 1 Megapascal. Guter Sandstein hält 50 und mehr aus. Beim Bogen zählt deshalb fast nur die Form, nicht die Festigkeit.\n\n**Was ist ein Gewölbe und was eine Kuppel?** Ein [[widerlager|Widerlager]] brauchen beide. Ein Gewölbe ist ein Bogen, den man in die Länge zieht, wie ein Tunnel. Eine Kuppel ist ein Bogen, den man im Kreis dreht. Bei ihr stützen sich die Steine auch noch ringsum gegenseitig. Darum kann man sie fast ohne Gerüst bauen, Ring für Ring.\n\n**Und warum bauen wir heute kaum noch so?** Stahl und Stahlbeton können auch Zug aushalten. Damit sind gerade, dünne Decken möglich, die viel weniger Arbeit machen. Bei großen Talbrücken aus Beton findest du den Bogen aber noch immer.',
    zh: '**石块怎么能停在半空？** 每块石头都是楔形：上宽下窄。它想往下滑，却被两边的邻居夹住。压得越重，夹得越紧。邻居再把压力往下传，一直传到地面。\n\n**力线是什么？** 它叫[[stuetzlinie|压力线]]，把力穿过各条接缝的位置连起来。在拱顶处它是水平的，往两边去，每过一块石头就多一份重量，线也越来越陡。\n\n**跑出石块会怎样？** 那样的话，接缝的另一侧就得受拉。散石块做不到：接缝像书一样翻开。这里就成了一个铰。铰多到一定程度，拱就能折叠，于是塌掉。\n\n**半圆为什么不完全合适？** 对于处处一样重的拱，理想的线是另一种形状。两手拿着一条链子让它垂下，再把画面倒过来，看到的就是它。半圆和它有偏差，所以石块要够厚，让这条线有地方待：至少约为半径的十分之一。\n\n**向外的推力从哪来？** 两半边像两张扑克牌一样互相靠着。彼此顶住，脚下就得有东西挡着。扁拱的两半斜得更厉害，所以推得更猛。\n\n**为什么要沉重的拱座？** 它们靠与地面的摩擦力挡住推力。摩擦力随重量增大。所以人们在大教堂的扶壁上还加了尖尖的石头小塔。它们很好看，同时也把扶壁压牢在地面上。\n\n**卡车开过，老桥为什么不塌？** 因为桥很重。一辆 20 吨的卡车，对重达几百吨的石桥来说，只会让压力线稍微移动一点。此外，拱上面还填着泥土和碎石，能把重量分散开。\n\n**石头不会被压碎吗？** 不会，差得远。我们这座拱里的压强不到 1 兆帕，好的砂岩能承受 50 兆帕以上。所以对拱来说，几乎只看形状，不看强度。\n\n**什么是筒拱，什么是穹顶？** 两者都需要[[widerlager|拱座]]。筒拱是把拱沿长度方向拉长，像隧道。穹顶是把拱转一圈。穹顶的石块在水平方向上也彼此支撑，所以可以一圈一圈地砌，几乎不用脚手架。\n\n**今天为什么很少这样建了？** 钢和钢筋混凝土也能受拉，于是可以做出又平又薄的楼板，省工得多。不过在大型混凝土山谷桥上，你仍然能见到拱。',
    en: '**How can a stone stay up in the air?** Every stone is a wedge: wider at the top than at the bottom. It wants to slip down but is jammed between its neighbours. The harder it presses, the more firmly it is jammed. The neighbours pass the pressure on until it arrives at the ground.\n\n**What is the line of force?** It is called the [[stuetzlinie|line of thrust]]. In thought it connects all the places where the force passes through the joints. At the crown it runs horizontally. Towards the sides more weight is added with every stone, and it becomes steeper and steeper.\n\n**What happens if it leaves the stone?** Then the joint would have to pull on the other side. Loose stones cannot do that: the joint opens like a book. At this place the arch now has a hinge. With enough hinges it can fold, and it collapses.\n\n**Why does a semicircle not fit exactly?** The ideal line for an arch that is equally heavy everywhere has a different shape. You see it if you let a chain hang between two hands and turn the picture upside down. The semicircle deviates from it, so it needs thick stones in which the line has room: at least about a tenth of the radius.\n\n**Where does the outward thrust come from?** The two halves lean against each other like two playing cards. Each presses against the other, and at the foot something has to hold against it. In a flat arch the halves lean at a lower angle and therefore press harder.\n\n**What are heavy abutments for?** They hold the thrust by their friction on the ground. The friction grows with the weight. That is why pointed little stone towers were put on top of the buttresses of cathedrals. They look pretty, but they also press the buttresses firmly onto the ground.\n\n**Why do old bridges not collapse when a lorry drives over them?** Because they are so heavy. A lorry of 20 tonnes shifts the line of thrust of a stone bridge that weighs hundreds of tonnes only a little. Besides, there is a filling of earth and rubble above the arch that spreads the load.\n\n**Are the stones not crushed?** No, far from it. The pressure in our arch is below 1 megapascal. Good sandstone withstands 50 and more. So with an arch almost only the shape counts, not the strength.\n\n**What is a vault and what is a dome?** Both need an [[widerlager|abutment]]. A vault is an arch drawn out lengthwise, like a tunnel. A dome is an arch turned in a circle. In it the stones also support each other all the way round. That is why it can be built almost without a scaffold, ring by ring.\n\n**And why do we hardly build like this today?** Steel and reinforced concrete can withstand pull too. This makes straight, thin ceilings possible that take much less work. But on large concrete bridges across valleys you still find the arch.'
  },
  formula: {
    intro: { de: 'Wie stark schiebt ein flacher Bogen ungefähr nach außen?', zh: '扁拱向外推的力大约多大？', en: 'How strongly does a flat arch roughly push outwards?' },
    eq: { de: 'H ≈ G · L : (8 · f)', zh: 'H ≈ G · L : (8 · f)', en: 'H ≈ G · L : (8 · f)' },
    read: {
      de: 'Multipliziere das ganze Gewicht mit der Spannweite und teile durch das Achtfache der Höhe. Halb so hoch heißt doppelter Schub.',
      zh: '总重量乘以跨度，再除以拱高的八倍。高度减半，推力加倍。',
      en: 'Multiply the whole weight by the span and divide by eight times the height. Half as high means double the thrust.'
    },
    symbols: [
      ['H', { de: 'Schub nach außen, in kN', zh: '向外的推力，单位 kN', en: 'outward thrust, in kN' }],
      ['G', { de: 'Gewicht des ganzen Bogens, in kN', zh: '整座拱的重量，单位 kN', en: 'weight of the whole arch, in kN' }],
      ['L', { de: 'Spannweite, in m', zh: '跨度，单位 m', en: 'span, in m' }],
      ['f', { de: 'Höhe des Bogens in der Mitte, in m', zh: '拱在中间的高度，单位 m', en: 'height of the arch in the middle, in m' }]
    ],
    example: {
      de: 'Eine Fußgängerbrücke: Bogen mit 12 m Spannweite, 1,5 m Höhe und 200 kN Gewicht.\n\n1. Schub: 200 · 12 : (8 · 1,5) = 2400 : 12 = 200 kN\n\n2. So viel wie das Gewicht von 20 Tonnen, auf jeder Seite!\n\n3. Wäre der Bogen 3 m hoch: 2400 : 24 = 100 kN\n\n4. Reibungszahl 0,6 am Boden. Jeder Fuß trägt schon das halbe Bogengewicht, 100 kN. Nötig sind 200 : 0,6 = 333 kN, also ein Widerlager von etwa 233 kN',
      zh: '一座人行桥：拱跨 12 m，高 1.5 m，重 200 kN。\n\n1. 推力：200 · 12 : (8 · 1.5) = 2400 : 12 = 200 kN\n\n2. 每一侧都相当于 20 吨重物的重量！\n\n3. 如果拱高 3 m：2400 : 24 = 100 kN\n\n4. 地面的摩擦系数是 0.6。每只脚已承担拱重的一半，即 100 kN。需要 200 : 0.6 = 333 kN，所以拱座约重 233 kN',
      en: 'A footbridge: an arch with a span of 12 m, a height of 1.5 m and a weight of 200 kN.\n\n1. Thrust: 200 · 12 : (8 · 1.5) = 2400 : 12 = 200 kN\n\n2. As much as the weight of 20 tonnes, on each side!\n\n3. If the arch were 3 m high: 2400 : 24 = 100 kN\n\n4. Coefficient of friction 0.6 on the ground. Each foot already carries half the weight of the arch, 100 kN. Needed are 200 : 0.6 = 333 kN, so an abutment of about 233 kN'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Schlussstein hält den ganzen Bogen.“', zh: '“拱顶石撑住了整座拱。”', en: '"The keystone holds the whole arch."' },
      fix: {
        de: 'Er ist nur der letzte. Fehlt irgendein anderer Stein, stürzt der Bogen genauso ein.',
        zh: '它只是最后放上去的一块。缺了任何一块，拱都一样会塌。',
        en: 'It is only the last one. If any other stone is missing, the arch collapses just the same.'
      }
    },
    {
      claim: { de: '„Mörtel klebt die Steine zusammen.“', zh: '“是灰浆把石头粘住的。”', en: '"Mortar glues the stones together."' },
      fix: {
        de: 'Viele römische Bögen haben keinen. Mörtel gleicht Unebenheiten aus, damit die Steine überall aufliegen.',
        zh: '许多罗马拱根本没有灰浆。灰浆的作用是填平不平处，让石块处处贴紧。',
        en: 'Many Roman arches have none. Mortar evens out bumps so that the stones touch everywhere.'
      }
    },
    {
      claim: { de: '„Ein leichterer Bogen braucht dünnere Steine.“', zh: '“轻一点的拱可以用薄石块。”', en: '"A lighter arch needs thinner stones."' },
      fix: {
        de: 'Beim Halbkreis zählt das Verhältnis von Dicke zu Radius. Mit leichterem Stein ändert sich daran nichts.',
        zh: '半圆拱看的是厚度与半径的比例，换轻一点的石头也不会改变。',
        en: 'For the semicircle the ratio of thickness to radius counts. Lighter stone changes nothing about it.'
      }
    },
    {
      claim: { de: '„Mehr Gewicht macht den Bogen immer unsicherer.“', zh: '“越重越不安全。”', en: '"More weight always makes the arch less safe."' },
      fix: {
        de: 'Gewicht an den Widerlagern hilft sogar. Gefährlich ist eine große Last an einer einzelnen Stelle.',
        zh: '拱座上的重量反而有帮助。危险的是集中在一处的大负载。',
        en: 'Weight on the abutments even helps. What is dangerous is a large load at a single place.'
      }
    }
  ],
  life: {
    de: '**Bogen aus Büchern.** Stelle zwei Bücherstapel auf und klemme dazwischen Holzkeile oder angeschnittene Styroporblöcke. Schiebe die Stapel ein wenig auseinander: Der Bogen sinkt in der Mitte und fällt.\n\n**Menschlicher Bogen.** Zwei Leute lehnen sich mit den Handflächen aneinander und gehen mit den Füßen zurück. Spürt ihr, wie der Schub wächst?\n\n**Eierschale.** Drücke ein rohes Ei zwischen den Handflächen, längs an den Spitzen. Es hält erstaunlich viel aus, denn seine Schale ist ringsum ein Gewölbe. Nimm vorher Ringe ab und stell dich ans Waschbecken.\n\n**Spurensuche.** Schau dir alte Tore und Kellerfenster an. Über vielen sitzt ein flacher Bogen aus Ziegeln, der das Gewicht der Mauer zur Seite leitet.',
    zh: '**书堆之间的拱。** 立两摞书，在中间夹上木楔或切成楔形的泡沫块。把书堆稍稍移开：拱的中间往下沉，然后掉下来。\n\n**人拱。** 两个人手掌相抵，双脚慢慢往后退。感觉到推力越来越大了吗？\n\n**蛋壳。** 用两只手掌夹住生鸡蛋的两头用力压。它能承受的力大得惊人，因为蛋壳四面八方都是拱。先摘下戒指，站在水池边做。\n\n**找一找。** 看看老房子的大门和地下室窗户。很多上面都有砖砌的扁拱，把墙的重量引向两侧。',
    en: '**Arch made of books.** Put up two piles of books and jam wooden wedges or trimmed polystyrene blocks between them. Move the piles slightly apart: the arch sinks in the middle and falls.\n\n**Human arch.** Two people lean against each other with the palms of their hands and walk their feet back. Do you feel the thrust growing?\n\n**Eggshell.** Press a raw egg between your palms, lengthwise at the tips. It withstands an astonishing amount, for its shell is a vault all round. Take off rings first and stand at the sink.\n\n**Looking for traces.** Look at old gates and cellar windows. Above many of them sits a flat arch of bricks that leads the weight of the wall to the sides.'
  },
  quiz: [
    {
      q: {
        de: 'Ein flacher Bogen wird bei gleicher Spannweite und gleichem Gewicht von 2 m auf 1 m Höhe geändert. Der Schub wird ungefähr …',
        zh: '跨度和重量不变，扁拱的高度从 2 m 改成 1 m。推力大约会……',
        en: 'With the same span and the same weight a flat arch is changed from a height of 2 m to 1 m. The thrust becomes roughly …'
      },
      options: [{ de: 'halb so groß', zh: '减半', en: 'half as large' }, { de: 'gleich', zh: '不变', en: 'the same' }, { de: 'doppelt so groß', zh: '加倍', en: 'twice as large' }],
      answer: 2,
      explain: { de: 'Die Höhe steht unter dem Bruchstrich.', zh: '高度在分母上。', en: 'The height is below the fraction line.' }
    },
    {
      q: {
        de: 'Fünf gleiche Bögen stehen nebeneinander auf Pfeilern. Wo braucht man schwere Widerlager?',
        zh: '五座同样的拱并排立在桥墩上。哪里需要沉重的拱座？',
        en: 'Five equal arches stand side by side on piers. Where are heavy abutments needed?'
      },
      options: [
        { de: 'nur an den beiden Enden', zh: '只在两端', en: 'only at the two ends' },
        { de: 'an jedem Pfeiler', zh: '每个桥墩', en: 'at every pier' },
        { de: 'nur in der Mitte', zh: '只在中间', en: 'only in the middle' }
      ],
      answer: 0,
      explain: {
        de: 'An den inneren Pfeilern heben sich die Schübe von links und rechts auf.',
        zh: '在中间的桥墩上，左右的推力互相抵消。',
        en: 'At the inner piers the thrusts from left and right cancel.'
      }
    },
    {
      q: {
        de: 'Welche Form hat ein Bogen, der nur sein eigenes Gewicht trägt und möglichst dünn sein soll?',
        zh: '一座只承受自重、要尽量薄的拱，应该是什么形状？',
        en: 'What shape has an arch that carries only its own weight and is to be as thin as possible?'
      },
      options: [
        { de: 'die eines Dreiecks', zh: '三角形', en: 'that of a triangle' },
        { de: 'die einer hängenden Kette, auf den Kopf gestellt', zh: '倒过来的悬链', en: 'that of a hanging chain turned upside down' },
        { de: 'die eines Halbkreises', zh: '半圆', en: 'that of a semicircle' }
      ],
      answer: 1,
      explain: {
        de: 'Die Kette wird überall nur gezogen, der umgekehrte Bogen überall nur gedrückt.',
        zh: '链子处处只受拉，倒过来的拱处处只受压。',
        en: 'The chain is only pulled everywhere, the reversed arch only pushed everywhere.'
      }
    }
  ],
  ledger: [
    { v: 200, calc: () => 200 * 12 / (8 * 1.5), note: '' },
    { v: 2400, calc: () => 200 * 12, note: '' },
    { v: 100, calc: () => 2400 / 24, note: '' },
    { v: 333, calc: () => 200 / 0.6, note: 'rounded' },
    { v: 233, calc: () => 200 / 0.6 - 100, note: 'rounded' },
    { v: 12, calc: () => 8 * 1.5, note: '' },
    { v: 24, calc: () => 8 * 3, note: '' },
    { v: 20, calc: () => 200 / 10, note: 't' },
    { v: 0.2, calc: () => 170 / 0.8 / 1000, note: 'text: below 1 MPa (170 kN on 0.8 m2)' }
  ]
});
