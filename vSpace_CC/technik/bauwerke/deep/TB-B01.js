/* TB-B01 · Wissen: Fachwerke */
Lab.deep({
  id: 'TB-B01',
  lead: {
    de: 'Ein Viereck wackelt, ein Dreieck nicht. Aus dieser kleinen Beobachtung bauen Menschen Brücken, Kräne und Türme, die viel tragen und wenig wiegen.',
    zh: '四边形会晃，三角形不会。凭着这个小小的发现，人们造出了又轻又能承重的桥、塔吊和高塔。',
    en: 'A four-sided frame wobbles, a triangle does not. From this small observation people build bridges, cranes and towers that carry much and weigh little.'
  },
  seen: {
    de: '100 N in der Mitte der Brücke:\n\n<table><tr><th>Stab</th><th>Schrägen fallen zur Mitte</th><th>Schrägen steigen zur Mitte</th></tr><tr><td>oben in der Mitte</td><td>100 N Druck</td><td>50 N Druck</td></tr><tr><td>innere Schrägen</td><td>71 N Zug</td><td>71 N Druck</td></tr><tr><td>äußere Schrägen</td><td>71 N Druck</td><td>71 N Druck</td></tr></table>\n\nMit Seilen statt innerer Schrägen hielt nur die erste Bauart. Hing die Last links, brauchte auch sie gekreuzte Seile.',
    zh: '桥中间挂 100 N：\n\n<table><tr><th>杆</th><th>斜杆向中间下降</th><th>斜杆向中间上升</th></tr><tr><td>上面中间</td><td>受压 100 N</td><td>受压 50 N</td></tr><tr><td>内部斜杆</td><td>受拉 71 N</td><td>受压 71 N</td></tr><tr><td>外侧斜杆</td><td>受压 71 N</td><td>受压 71 N</td></tr></table>\n\n用绳子代替内部斜杆时，只有第一种撑得住。重物挂在左边时，连它也需要交叉的绳子。',
    en: '100 N in the middle of the bridge:\n\n<table><tr><th>bar</th><th>diagonals fall towards the middle</th><th>diagonals rise towards the middle</th></tr><tr><td>top, in the middle</td><td>100 N push</td><td>50 N push</td></tr><tr><td>inner diagonals</td><td>71 N pull</td><td>71 N push</td></tr><tr><td>outer diagonals</td><td>71 N push</td><td>71 N push</td></tr></table>\n\nWith ropes instead of inner diagonals only the first design held. When the load hung on the left, even that one needed crossed ropes.'
  },
  why: {
    de: '**Warum ist ein Dreieck starr?** Drei Stäbe mit festen Längen passen nur auf eine Art zusammen. Willst du eine Ecke verschieben, muss mindestens ein Stab länger oder kürzer werden. Holz und Stahl wehren sich dagegen sehr. Beim Viereck ändern sich nur die Winkel, und dagegen wehrt sich ein Stift gar nicht.\n\n**Woher weiß man, ob ein Stab zieht oder drückt?** Nimm ihn in Gedanken weg und überlege, was seine beiden Enden dann tun. Rücken sie auseinander, hat er sie zusammengehalten: Er steht unter [[zugkraft|Zug]]. Rücken sie zusammen, hat er sie auseinandergehalten: Er steht unter Druck.\n\n**Warum wird oben gedrückt und unten gezogen?** Lege ein Lineal über zwei Bücher und drücke in die Mitte. Es biegt sich durch. Die Oberseite wird dabei etwas kürzer, die Unterseite etwas länger. Genau das verhindern die Stäbe oben und unten.\n\n**Warum tragen manche Stäbe in unserem Bild gar nichts?** Bei dieser Last stimmt das wirklich. Fährt die Last weiter, bekommen sie zu tun. Außerdem halten sie lange Stäbe in der Mitte fest und tragen das Gewicht der Fahrbahn.\n\n**Warum ist Druck gefährlicher als Zug?** Zieht man an einem dünnen Stab, wird er nur gerader. Drückt man ihn, weicht er zur Seite aus und knickt, lange bevor das Material selbst zerdrückt würde. Je länger und dünner, desto früher. Doppelt so lang heißt: Er knickt schon bei einem Viertel der Kraft.\n\n**Was hilft gegen Knicken?** Dicke Stäbe, kurze Stäbe oder Rohre. Ein Rohr hat sein Material weit außen, wo es am besten gegen das Biegen hilft. Darum bestehen Kräne, Fahrräder und auch deine Knochen aus Rohren.\n\n**Warum nimmt man nicht einfach einen dicken Balken?** Bei kurzen Brücken tut man das. In einem langen Balken arbeitet aber nur der obere und der untere Rand richtig, die Mitte ist fast überflüssig und trotzdem schwer. Ein [[fachwerk|Fachwerk]] lässt diese Mitte weg.',
    zh: '**三角形为什么不变形？** 三根长度固定的杆，只有一种拼法。要移动一个角，至少有一根杆得变长或变短，而木头和钢都极力抵抗。四边形只是角度改变，销钉对此毫无抵抗。\n\n**怎么知道一根杆是受拉还是受压？** 设想把它拿掉，想想两端会怎样动。如果两端分开，说明原来是它拉住的：它受[[zugkraft|拉力]]。如果两端靠拢，说明原来是它撑开的：它受压。\n\n**为什么上面受压，下面受拉？** 把尺子架在两本书上，在中间往下按。尺子弯了，上面稍微变短，下面稍微变长。上下的杆正是在阻止这种变形。\n\n**图中有些杆为什么完全不受力？** 在这种负载下确实如此。重物移动时，它们就有事做了。此外，它们还在中间固定住长杆，并承担桥面的重量。\n\n**为什么受压比受拉危险？** 拉一根细杆，它只会更直。压它，它就向旁边弯折，这时材料本身离压碎还远着呢。越长越细，弯折得越早。长度加倍，只要四分之一的力就会弯折。\n\n**怎样防止弯折？** 用粗杆、短杆或管子。管子的材料都在外圈，抵抗弯曲的效果最好。所以塔吊、自行车，还有你的骨头，都是管状的。\n\n**为什么不干脆用一根粗梁？** 短桥就是这样做的。但在长梁里，真正出力的只有上下两边，中间几乎多余，却照样很重。[[fachwerk|桁架]]把中间省掉了。',
    en: '**Why is a triangle rigid?** Three bars of fixed length fit together in only one way. If you want to shift a corner, at least one bar has to become longer or shorter. Wood and steel strongly resist this. In the four-sided frame only the angles change, and a pin does not resist that at all.\n\n**How do you know whether a bar pulls or pushes?** Take it away in your mind and think about what its two ends would do then. If they move apart, it was holding them together: it is under [[zugkraft|pull]]. If they move together, it was keeping them apart: it is under push.\n\n**Why is there push at the top and pull at the bottom?** Lay a ruler across two books and press in the middle. It bends. The upper side becomes slightly shorter, the lower side slightly longer. This is exactly what the bars at the top and bottom prevent.\n\n**Why do some bars in our picture carry nothing at all?** With this load that is really true. When the load moves on, they get something to do. Besides, they hold long bars fast in the middle and carry the weight of the roadway.\n\n**Why is push more dangerous than pull?** If you pull on a thin bar, it only gets straighter. If you push it, it gives way sideways and buckles long before the material itself would be crushed. The longer and thinner, the earlier. Twice as long means: it buckles at a quarter of the force.\n\n**What helps against buckling?** Thick bars, short bars or tubes. A tube has its material far out, where it helps best against bending. That is why cranes, bicycles and your bones too are made of tubes.\n\n**Why not simply take a thick beam?** For short bridges people do. But in a long beam only the upper and lower edges really work, the middle is almost superfluous and heavy all the same. A [[fachwerk|truss]] leaves this middle out.'
  },
  formula: {
    intro: { de: 'Wie stark zieht die schräge Strebe im quadratischen Rahmen?', zh: '正方形框架里的斜杆拉力有多大？', en: 'How strongly does the diagonal brace pull in the square frame?' },
    eq: { de: 'Zug = 1,41 · Schub', zh: '拉力 = 1.41 · 推力', en: 'pull = 1.41 · push' },
    read: {
      de: 'Die Diagonale im Quadrat ist 1,41-mal so lang wie die Seite. Im selben Verhältnis stehen hier auch die Kräfte.',
      zh: '正方形的对角线是边长的 1.41 倍，这里的力也是同样的比例。',
      en: 'The diagonal in a square is 1.41 times as long as the side. Here the forces stand in the same ratio.'
    },
    symbols: [
      [{ de: 'Schub', zh: '推力', en: 'push' }, { de: 'die waagerechte Kraft an der oberen Ecke', zh: '作用在上角的水平力', en: 'the horizontal force at the upper corner' }],
      [
        { de: 'Zug', zh: '拉力', en: 'pull' },
        { de: 'die Kraft, mit der die Strebe die Ecken zusammenhält', zh: '斜杆把两角拉住的力', en: 'the force with which the brace holds the corners together' }
      ]
    ],
    example: {
      de: 'An der Brücke hängen 100 N genau in der Mitte. Wie groß ist die Kraft in der äußeren Schräge?\n\n1. Beide Pfeiler tragen gleich viel: 100 : 2 = 50 N\n\n2. Die äußere Schräge muss diese 50 N nach unten auf den Pfeiler bringen\n\n3. Sie steht schräg unter 45°: 1,41 · 50 = 70,5 N, genauer gerechnet 71 N\n\n4. Hängt die Last am ersten Knoten links, trägt der linke Pfeiler 75 N: 1,41 · 75 = 106 N',
      zh: '桥正中间挂着 100 N。外侧斜杆受力多大？\n\n1. 两个桥墩各承担一半：100 : 2 = 50 N\n\n2. 外侧斜杆要把这 50 N 向下传到桥墩\n\n3. 它倾斜 45°：1.41 · 50 = 70.5 N，更精确地算是 71 N\n\n4. 重物挂在左边第一个节点时，左桥墩承担 75 N：1.41 · 75 = 106 N',
      en: '100 N hang exactly in the middle of the bridge. How large is the force in the outer diagonal?\n\n1. Both piers carry equally much: 100 : 2 = 50 N\n\n2. The outer diagonal has to bring these 50 N down onto the pier\n\n3. It slants at 45°: 1.41 · 50 = 70.5 N, calculated more exactly 71 N\n\n4. If the load hangs at the first joint on the left, the left pier carries 75 N: 1.41 · 75 = 106 N'
    }
  },
  mistakes: [
    {
      claim: { de: '„Mehr Stäbe machen es immer stabiler.“', zh: '“杆越多就越稳。”', en: '"More bars always make it more stable."' },
      fix: {
        de: 'Ein zusätzlicher waagerechter Stab im Viereck hilft nichts. Es kommt auf Dreiecke an.',
        zh: '在四边形里再加一根水平杆毫无用处，关键是三角形。',
        en: 'An additional horizontal bar in the four-sided frame is of no use. What counts is triangles.'
      }
    },
    {
      claim: { de: '„Die Kraft in einem Stab ist nie größer als die Last.“', zh: '“杆里的力不会超过负载。”', en: '"The force in a bar is never larger than the load."' },
      fix: {
        de: 'Doch: Bei 100 N ganz links waren es außen 106 N.',
        zh: '会的：100 N 挂在左边时，外侧斜杆是 106 N。',
        en: 'It can be: with 100 N on the left it was 106 N in the outer diagonal.'
      }
    },
    {
      claim: { de: '„Die Nieten halten die Ecken steif, nicht die Dreiecke.“', zh: '“让角不变形的是铆钉，不是三角形。”', en: '"The rivets keep the corners stiff, not the triangles."' },
      fix: {
        de: 'Auch mit lockeren Stiften ist ein Dreieck starr. Steife Ecken helfen nur zusätzlich.',
        zh: '就算是松动的销钉，三角形也不会变形。牢固的角只是额外的帮助。',
        en: 'Even with loose pins a triangle is rigid. Stiff corners only help in addition.'
      }
    }
  ],
  life: {
    de: '**Brücke aus Spaghetti.** Klebe Dreiecke aus Spaghetti und Marshmallows und hänge Gewichte daran. Beobachte, welche Nudeln zuerst brechen: fast immer die gedrückten.\n\n**Stab oder Seil?** Suche an einem Kran oder einer Brücke die dünnen Teile. Hängen dort Stahlseile, weißt du: Sie werden gezogen.\n\n**Fahrrad.** Der Rahmen besteht aus zwei Dreiecken. Welche Rohre werden gedrückt, wenn du auf dem Sattel sitzt?\n\n**Gartentor.** Ein Tor aus Latten hat eine schräge Leiste. Führt sie vom unteren Scharnier nach oben außen, wird sie gedrückt und trägt das freie Ende.',
    zh: '**意大利面桥。** 用意大利面和棉花糖搭三角形，挂上重物。看看哪些面条先断：几乎总是受压的。\n\n**杆还是绳？** 在塔吊或桥上找找细的部分。如果是钢索，你就知道：它们受拉。\n\n**自行车。** 车架由两个三角形组成。你坐在车座上时，哪些管子受压？\n\n**花园门。** 木板门上有一根斜条。如果它从下面的铰链斜向上通到外侧，它就受压，支撑着悬空的那一端。',
    en: '**Spaghetti bridge.** Stick triangles together from spaghetti and marshmallows and hang weights on them. Watch which noodles break first: almost always the ones that are pushed.\n\n**Bar or rope?** On a crane or a bridge look for the thin parts. If steel ropes hang there, you know: they are pulled.\n\n**Bicycle.** The frame consists of two triangles. Which tubes are pushed when you sit on the saddle?\n\n**Garden gate.** A gate made of slats has a slanting strip. If it leads from the lower hinge upwards to the outside, it is pushed and carries the free end.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Rahmen hat fünf Ecken und Stifte an jeder Ecke. Wie viele Diagonalen braucht er mindestens, damit er starr wird?',
        zh: '一个五边形框架，每个角都是销钉。至少需要几根对角杆才不会变形？',
        en: 'A frame has five corners and a pin at each corner. How many diagonals does it need at least to become rigid?'
      },
      options: [{ de: '1', zh: '1', en: '1' }, { de: '2', zh: '2', en: '2' }, { de: '5', zh: '5', en: '5' }],
      answer: 1,
      explain: { de: 'Zwei Diagonalen teilen das Fünfeck in drei Dreiecke.', zh: '两根对角杆把五边形分成三个三角形。', en: 'Two diagonals divide the pentagon into three triangles.' }
    },
    {
      q: {
        de: 'Du nimmst einen Stab in Gedanken weg, und seine Enden würden auseinanderrücken. Was für ein Stab ist das?',
        zh: '设想拿掉一根杆，它的两端会分开。这是哪种杆？',
        en: 'You take a bar away in your mind, and its ends would move apart. What kind of bar is it?'
      },
      options: [
        { de: 'ein gezogener', zh: '受拉的', en: 'a pulled one' },
        { de: 'ein gedrückter', zh: '受压的', en: 'a pushed one' },
        { de: 'ein überflüssiger', zh: '多余的', en: 'a superfluous one' }
      ],
      answer: 0,
      explain: { de: 'Er hat die Enden zusammengehalten.', zh: '原来是它把两端拉在一起。', en: 'It was holding the ends together.' }
    },
    {
      q: {
        de: 'Ein Stab knickt bei 800 N. Ein gleicher, aber doppelt so langer Stab knickt schon bei etwa …',
        zh: '一根杆在 800 N 时弯折。同样的杆，长度加倍，大约在多大的力下就会弯折？',
        en: 'A bar buckles at 800 N. An identical bar twice as long already buckles at about …'
      },
      options: [{ de: '400 N', zh: '400 N', en: '400 N' }, { de: '800 N', zh: '800 N', en: '800 N' }, { de: '200 N', zh: '200 N', en: '200 N' }],
      answer: 2,
      explain: { de: 'Doppelte Länge, ein Viertel der Kraft: 800 : 4 = 200.', zh: '长度加倍，力只要四分之一：800 : 4 = 200。', en: 'Twice the length, a quarter of the force: 800 : 4 = 200.' }
    }
  ],
  ledger: [
    { v: 1.41, calc: () => Math.SQRT2, note: '' },
    { v: 71, calc: () => 50 * Math.SQRT2, note: '' },
    { v: 70.5, calc: () => 1.41 * 50, note: '' },
    { v: 106, calc: () => 1.41 * 75, note: 'rounded' },
    { v: 50, calc: () => 100 / 2, note: '' },
    { v: 75, calc: () => 100 * 3 / 4, note: '' },
    { v: 200, calc: () => 800 / 4, note: '' },
    { v: 100, calc: () => 50 * 2, note: '' }
  ]
});
