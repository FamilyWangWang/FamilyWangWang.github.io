/* IR-D05 · Wissen: Trennen durch Anheben: der Kernel-Trick */
Lab.deep({
  id: 'IR-D05',
  lead: {
    de: 'Manche Gruppen lassen sich mit keiner Geraden trennen. Gibt man jedem Punkt eine zusätzliche, geschickt gewählte Koordinate, liegen sie plötzlich auf verschiedenen Höhen, und eine flache Ebene genügt. Die beste Ebene hält zu den nächsten Punkten, den [[stuetzvektor|Stützvektoren]], möglichst viel Abstand.',
    zh: '有些群体用任何直线都分不开。给每个点加上一个巧妙选择的额外坐标，它们忽然就处在不同的高度，一个平面就够了。最好的平面与最近的点，即[[stuetzvektor]]，保持尽可能大的距离。',
    en: 'Some groups cannot be separated by any straight line. If every point is given an additional, cleverly chosen coordinate, they suddenly lie at different heights, and a flat plane is enough. The best plane keeps as much distance as possible from the nearest points, the [[stuetzvektor|support vectors]].'
  },
  seen: {
    de: '24 rote Punkte innen (Abstand zur Mitte bis 0,8), 24 blaue außen (ab 1,2). Höhe z = x² + y².\n\n<table><tr><th>Abstand r</th><th>0</th><th>0,5</th><th>0,8</th><th>1,0</th><th>1,2</th><th>1,5</th></tr><tr><td>Höhe r²</td><td>0</td><td>0,25</td><td>0,64</td><td>1,00</td><td>1,44</td><td>2,25</td></tr></table>\n\nBeste Gerade im Modell: 15 von 48 Punkten falsch. Ebene nach dem Anheben: 0 falsch.\n\n<table><tr><th>Höhe der Ebene</th><th>0,7</th><th>0,9</th><th>1,0</th><th>1,1</th><th>1,3</th></tr><tr><td>kleinster Abstand</td><td>0,06</td><td>0,26</td><td>0,36</td><td>0,34</td><td>0,14</td></tr></table>',
    zh: '里面 24 个红点（到中心的距离最多 0.8），外面 24 个蓝点（至少 1.2）。高度 z = x² + y²。\n\n<table><tr><th>距离 r</th><th>0</th><th>0.5</th><th>0.8</th><th>1.0</th><th>1.2</th><th>1.5</th></tr><tr><td>高度 r²</td><td>0</td><td>0.25</td><td>0.64</td><td>1.00</td><td>1.44</td><td>2.25</td></tr></table>\n\n模型中最好的直线：48 个点错 15 个。抬高后的平面：错 0 个。\n\n<table><tr><th>平面高度</th><th>0.7</th><th>0.9</th><th>1.0</th><th>1.1</th><th>1.3</th></tr><tr><td>最小距离</td><td>0.06</td><td>0.26</td><td>0.36</td><td>0.34</td><td>0.14</td></tr></table>',
    en: '24 red points inside (distance from the centre up to 0.8), 24 blue ones outside (from 1.2). Height z = x² + y².\n\n<table><tr><th>distance r</th><th>0</th><th>0.5</th><th>0.8</th><th>1.0</th><th>1.2</th><th>1.5</th></tr><tr><td>height r²</td><td>0</td><td>0.25</td><td>0.64</td><td>1.00</td><td>1.44</td><td>2.25</td></tr></table>\n\nBest line in the model: 15 of 48 points wrong. Plane after lifting: 0 wrong.\n\n<table><tr><th>height of the plane</th><th>0.7</th><th>0.9</th><th>1.0</th><th>1.1</th><th>1.3</th></tr><tr><td>smallest distance</td><td>0.06</td><td>0.26</td><td>0.36</td><td>0.34</td><td>0.14</td></tr></table>'
  },
  why: {
    de: '**Ist das Anheben nicht Schummeln?** Nein. Die Höhe enthält nichts Neues, sie wird ja aus x und y berechnet. Wir haben die Punkte nur so aufgestellt, dass der Unterschied sichtbar wird. Genauso machst du es, wenn du Dosen nach Größe ins Regal stellst: Die Dosen sind dieselben, aber jetzt kannst du mit einem Blick trennen.\n\n**Warum wird aus der Ebene von oben ein Kreis?** Die Ebene liegt auf der Höhe c. Getroffen werden alle Punkte mit x² + y² = c. Das ist nach dem [[satz_des_pythagoras|Satz des Pythagoras]] der Kreis mit Radius √c. Eine schräge Ebene ergibt übrigens auch einen Kreis, nur verschoben. Mit einer einzigen neuen Koordinate bekommt man also **alle** Kreise geschenkt.\n\n**Woher weiß man, welche Höhe man nehmen muss?** Oft weiß man es nicht. Dann gibt man viele neue Koordinaten auf einmal dazu, etwa x², y², x · y und höhere Potenzen. Die Maschine sucht sich heraus, was hilft. Bei 100 Messwerten je Punkt kämen allein durch alle Produkte aus zweien schon 5050 Koordinaten zusammen. Das wird schnell unhandlich.\n\n**Und hier kommt der Trick.** Zum Finden der besten Ebene braucht man die Koordinaten gar nicht einzeln, sondern nur [[skalarprodukt|Skalarprodukte]] zwischen Punkten. Und die lassen sich oft direkt aus den alten Koordinaten berechnen. Man rechnet, **als ob** man in vielen Dimensionen wäre, ohne je dorthin zu gehen. Die Funktion, die das leistet, heißt **Kernel**.\n\n**Warum nimmt man die Mitte?** Jede Ebene zwischen 0,64 und 1,44 trennt die bekannten Punkte. Aber neue Punkte liegen selten genau dort, wo die alten waren. Mit gleichem Abstand nach beiden Seiten ist man am besten gegen Schwankungen geschützt. Nur die Stützvektoren am Rand des Streifens bestimmen die Ebene. Man könnte alle anderen Punkte löschen und bekäme dieselbe Lösung.\n\n**Was tut man, wenn ein Punkt auf der falschen Seite liegt?** Echte Daten sind nie so sauber wie unsere. Vielleicht wurde falsch gemessen. Dann erlaubt man ein paar Fehler, die Strafpunkte kosten. Ist die Strafe zu hoch, verbiegt sich die Grenze um jeden Ausreißer herum. Ist sie zu klein, wird die Trennung schlampig. Den richtigen Wert findet man, indem man an zurückgelegten Daten prüft.\n\n**Benutzt man das heute noch?** Um das Jahr 2000 waren solche **Support-Vektor-Maschinen** oft das beste Verfahren. Für Bilder und Sprache haben [[neuron_ki|neuronale Netze]] sie überholt, weil diese die passenden Koordinaten selbst **lernen**. Die Grundidee ist aber dieselbe geblieben: Jede Schicht stellt die Punkte neu auf, bis am Ende ein gerader Schnitt genügt. Bei wenigen Daten, etwa in der Medizin, sind die alten Maschinen weiterhin beliebt.\n\n**Klappt das Anheben immer?** Solange keine zwei Punkte mit verschiedener Farbe genau aufeinanderliegen, findet man stets genug Koordinaten, um alles fehlerlos zu trennen. Das klingt großartig, ist aber eine Falle. Mit genug Freiheit lässt sich auch reiner Zufall „trennen“. Die Maschine hat dann nichts verstanden, sondern jeden Punkt einzeln auswendig gelernt. Einfacher ist deshalb besser, solange es genügt: Unser Kreis braucht nur eine Zusatzkoordinate und passt trotzdem zu allen Punkten.',
    zh: '**抬高是不是作弊？** 不是。高度里没有任何新信息，它就是由 x 和 y 算出来的。我们只是把点重新摆放，让差别显现出来。你把罐子按大小摆上架子时也是这样：罐子还是那些罐子，但现在一眼就能分开。\n\n**为什么平面从上面看是一个圆？** 平面在高度 c。被切到的是所有满足 x² + y² = c 的点。根据[[satz_des_pythagoras|勾股定理]]，这是半径为 √c 的圆。倾斜的平面得到的也是圆，只是位置移动了。所以只用一个新坐标，就白得了**所有的**圆。\n\n**怎么知道该用哪种高度？** 常常不知道。那就一次加入许多新坐标，例如 x²、y²、x · y 和更高次幂，让机器自己挑出有用的。如果每个点有 100 个测量值，仅仅两两相乘就有 5050 个坐标，很快就难以处理。\n\n**窍门就在这里。** 寻找最佳平面时，根本不需要一个个坐标，只需要点与点之间的[[skalarprodukt|数量积]]，而它们往往可以直接由旧坐标算出。计算时**就好像**身处许多维度，却从未真正去过。能做到这一点的函数叫**核函数**。\n\n**为什么取中间？** 0.64 到 1.44 之间的任何平面都能分开已知的点。但新的点很少恰好落在旧点的位置。两侧距离相等，最能抵御波动。只有安全带边缘的支持向量决定平面的位置，把其他点都删掉，得到的结果也一样。\n\n**如果有个点在错误的一侧怎么办？** 真实数据从来不像我们的这样干净，也许是测错了。于是允许少量错误，但要扣分。扣得太重，分界线就会绕着每个异常点弯来弯去；扣得太轻，分得就很马虎。合适的数值要用预留的数据来检验。\n\n**现在还用它吗？** 2000 年前后，这种**支持向量机**常常是最好的方法。在图像和语言方面，[[neuron_ki|神经网络]]已经超过了它，因为神经网络能自己**学会**合适的坐标。但基本想法没变：每一层都重新摆放这些点，直到最后一刀平切就够。数据较少时，例如在医学上，老方法依然受欢迎。\n\n**抬高总能奏效吗？** 只要没有两个不同颜色的点完全重合，总能找到足够多的坐标把一切无错分开。听起来很棒，却是个陷阱。自由度够多时，连纯粹的随机也能被“分开”。这时机器什么也没弄懂，只是把每个点背了下来。所以在够用的前提下，越简单越好：我们的圆只需要一个额外坐标，却适合所有的点。',
    en: '**Is lifting not cheating?** No. The height contains nothing new, it is calculated from x and y. We have only placed the points so that the difference becomes visible. You do the same when you put tins on a shelf by size: the tins are the same, but now you can separate them at a glance.\n\n**Why does the plane become a circle from above?** The plane lies at height c. It meets all points with x² + y² = c. By [[satz_des_pythagoras|Pythagoras’ theorem]] this is the circle with radius √c. A slanting plane gives a circle too, by the way, only shifted. So with a single new coordinate one gets **all** circles for free.\n\n**How does one know which height to take?** Often one does not. Then many new coordinates are added at once, such as x², y², x · y and higher powers. The machine picks out what helps. With 100 measured values per point, all the products of two alone would make 5050 coordinates. This quickly becomes unwieldy.\n\n**And here comes the trick.** To find the best plane one does not need the coordinates one by one but only [[skalarprodukt|dot products]] between points. And these can often be calculated directly from the old coordinates. One calculates **as if** one were in many dimensions without ever going there. The function that does this is called a **kernel**.\n\n**Why take the middle?** Every plane between 0.64 and 1.44 separates the known points. But new points rarely lie exactly where the old ones were. With the same distance on both sides one is best protected against variations. Only the support vectors at the edge of the strip determine the plane. One could delete all other points and would get the same solution.\n\n**What does one do if a point lies on the wrong side?** Real data are never as clean as ours. Perhaps something was measured wrongly. Then a few mistakes are allowed that cost penalty points. If the penalty is too high, the border bends around every outlier. If it is too small, the separation becomes sloppy. The right value is found by checking on data put aside.\n\n**Is this still used today?** Around the year 2000 such **support vector machines** were often the best method. For pictures and language [[neuron_ki|neural networks]] have overtaken them, because these **learn** the fitting coordinates themselves. But the basic idea has stayed the same: every layer places the points anew until in the end one straight cut is enough. With few data, for example in medicine, the old machines are still popular.\n\n**Does lifting always work?** As long as no two points of different colour lie exactly on top of each other, one can always find enough coordinates to separate everything without mistakes. This sounds great but is a trap. With enough freedom even pure chance can be “separated”. The machine has then understood nothing but learned every point by heart. That is why simpler is better as long as it is enough: our circle needs only one extra coordinate and still fits all points.'
  },
  formula: {
    intro: { de: 'Ein Skalarprodukt in drei Dimensionen, berechnet in zweien', zh: '用二维计算三维的数量积', en: 'A dot product in three dimensions, calculated in two' },
    eq: { de: 'K(p, q) = (p · q)²', zh: 'K(p, q) = (p · q)²', en: 'K(p, q) = (p · q)²' },
    read: {
      de: 'Der Kernel von p und q ist das Quadrat ihres gewöhnlichen Skalarprodukts.',
      zh: 'p 与 q 的核函数是它们普通数量积的平方。',
      en: 'The kernel of p and q is the square of their ordinary dot product.'
    },
    symbols: [
      ['p, q', { de: 'zwei Punkte mit je zwei Koordinaten', zh: '两个点，各有两个坐标', en: 'two points with two coordinates each' }],
      [
        'K',
        {
          de: 'Skalarprodukt der angehobenen Punkte (x², √2 · x · y, y²)',
          zh: '抬高后的点 (x²，√2 · x · y，y²) 的数量积',
          en: 'dot product of the lifted points (x², √2 · x · y, y²)'
        }
      ]
    ],
    example: {
      de: 'p = (1 | 2), q = (3 | 1)\n\n**Umweg über drei Dimensionen:** p wird zu (1 | 2√2 | 4), q wird zu (9 | 3√2 | 1). Skalarprodukt: 9 + 12 + 4 = 25.\n\n**Abkürzung:** p · q = 3 + 2 = 5, und 5² = 25.\n\nDasselbe Ergebnis mit viel weniger Arbeit. Bei 100 Koordinaten spart man tausende Rechenschritte für jedes Punktepaar.',
      zh: 'p = (1 | 2)，q = (3 | 1)\n\n**绕道三维：** p 变成 (1 | 2√2 | 4)，q 变成 (9 | 3√2 | 1)。数量积：9 + 12 + 4 = 25。\n\n**捷径：** p · q = 3 + 2 = 5，而 5² = 25。\n\n结果相同，工作量却少得多。如果有 100 个坐标，每一对点就能省下几千步计算。',
      en: 'p = (1 | 2), q = (3 | 1)\n\n**Detour through three dimensions:** p becomes (1 | 2√2 | 4), q becomes (9 | 3√2 | 1). Dot product: 9 + 12 + 4 = 25.\n\n**Short cut:** p · q = 3 + 2 = 5, and 5² = 25.\n\nThe same result with much less work. With 100 coordinates one saves thousands of steps for every pair of points.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Mehr Dimensionen machen die Aufgabe immer schwerer.“', zh: '“维度越多，问题总是越难。”', en: '"More dimensions always make the task harder."' },
      fix: {
        de: 'Zum Trennen ist mehr Platz ein Vorteil: Was sich in der Ebene umschlingt, kann im Raum auseinanderrücken.',
        zh: '对于分类，空间多是好事：平面里缠在一起的，在空间里可以分开。',
        en: 'For separating, more room is an advantage: what is entwined in the plane can move apart in space.'
      }
    },
    {
      claim: {
        de: '„Wenn alle bekannten Punkte richtig liegen, ist die Maschine perfekt.“',
        zh: '“已知的点全对，机器就完美了。”',
        en: '"If all known points are right, the machine is perfect."'
      },
      fix: { de: 'Entscheidend ist, wie sie bei neuen Punkten abschneidet.', zh: '关键在于它对新的点表现如何。', en: 'What matters is how it does with new points.' }
    },
    {
      claim: { de: '„Jeder Punkt beeinflusst die Lage der Ebene.“', zh: '“每个点都会影响平面的位置。”', en: '"Every point influences the position of the plane."' },
      fix: {
        de: 'Nur die nächsten, die Stützvektoren. Ein roter Punkt ganz in der Mitte ist egal.',
        zh: '只有最近的那些，即支持向量。正中间的红点无关紧要。',
        en: 'Only the nearest ones, the support vectors. A red point right in the middle does not matter.'
      }
    },
    {
      claim: { de: '„Die Höhe ist eine neue Messung.“', zh: '“高度是一个新的测量值。”', en: '"The height is a new measurement."' },
      fix: {
        de: 'Sie wird aus den vorhandenen Werten berechnet. Neu ist nur die Sichtweise.',
        zh: '它由已有数值算出，新的只是看问题的角度。',
        en: 'It is calculated from the existing values. Only the way of looking is new.'
      }
    }
  ],
  life: {
    de: '**Gesund oder auffällig**: Blutwerte sind oft in der **Mitte** normal und nach oben wie unten bedenklich. Eine einzige Grenze reicht da nicht, ein Abstand vom Mittelwert schon.\n\n**Postleitzahlen**: Automaten in Briefzentren lasen handgeschriebene Ziffern mit solchen Verfahren.\n\n**Schach auf der Karte**: Berg oder Tal erkennst du auf einem flachen Foto kaum. Mit Höhenlinien ist es sofort klar. Eine Koordinate mehr!\n\n**Ausprobieren**: Lege Münzen und Knöpfe durcheinander, Münzen innen. Kein Faden trennt sie gerade. Stell die Münzen auf ein Buch, und ein Blick von der Seite genügt.',
    zh: '**健康还是异常**：血液指标往往**中间**正常，过高过低都要警惕。只设一条界线不够，用“离平均值多远”就行。\n\n**邮政编码**：邮件中心的机器曾用这类方法识别手写数字。\n\n**地图上的山**：平面照片上很难分清是山还是谷，有了等高线就一目了然。多了一个坐标！\n\n**亲手试试**：把硬币放中间，纽扣摆在周围。没有一根拉直的线能分开它们。把硬币垫在一本书上，从侧面看一眼就够了。',
    en: '**Healthy or conspicuous**: blood values are often normal in the **middle** and worrying both upwards and downwards. A single limit is not enough there, but a distance from the average is.\n\n**Postcodes**: machines in mail centres used to read handwritten digits with such methods.\n\n**Mountains on the map**: on a flat photo you can hardly tell hill from valley. With contour lines it is clear at once. One more coordinate!\n\n**Trying it out**: lay out coins in the middle and buttons around them. No straight thread separates them. Put the coins on a book, and one look from the side is enough.'
  },
  quiz: [
    {
      q: {
        de: 'Die Ebene liegt auf der Höhe 2,25. Welchen Radius hat der Kreis von oben gesehen?',
        zh: '平面在高度 2.25。从上面看，圆的半径是多少？',
        en: 'The plane lies at height 2.25. What radius does the circle seen from above have?'
      },
      options: [{ de: '1,5', zh: '1.5', en: '1.5' }, { de: '2,25', zh: '2.25', en: '2.25' }, { de: '4,5', zh: '4.5', en: '4.5' }],
      answer: 0,
      explain: { de: '√2,25 = 1,5', zh: '√2.25 = 1.5', en: '√2.25 = 1.5' }
    },
    {
      q: {
        de: 'Rot sind die Punkte mit x · y > 0, blau die mit x · y < 0. Welche neue Koordinate trennt sie sofort?',
        zh: 'x · y > 0 的点是红的，x · y < 0 的点是蓝的。哪个新坐标能立刻把它们分开？',
        en: 'Points with x · y > 0 are red, those with x · y < 0 blue. Which new coordinate separates them at once?'
      },
      options: [
        { de: 'z = x + y', zh: 'z = x + y', en: 'z = x + y' },
        { de: 'z = x² + y²', zh: 'z = x² + y²', en: 'z = x² + y²' },
        { de: 'z = x · y', zh: 'z = x · y', en: 'z = x · y' }
      ],
      answer: 2,
      explain: { de: 'Rot liegt dann über null, Blau darunter.', zh: '这样红点在零以上，蓝点在零以下。', en: 'Red then lies above zero, blue below.' }
    },
    {
      q: {
        de: 'Man löscht einen Punkt, der weit weg vom Sicherheitsstreifen liegt. Was passiert mit der besten Ebene?',
        zh: '删掉一个远离安全带的点。最佳平面会怎样？',
        en: 'A point far away from the safety strip is deleted. What happens to the best plane?'
      },
      options: [
        { de: 'Sie kippt.', zh: '它会倾斜。', en: 'It tilts.' },
        { de: 'Sie bleibt, wo sie ist.', zh: '它留在原处。', en: 'It stays where it is.' },
        { de: 'Sie verschwindet.', zh: '它会消失。', en: 'It disappears.' }
      ],
      answer: 1,
      explain: { de: 'Nur die nächsten Punkte halten sie fest.', zh: '只有最近的点固定着它。', en: 'Only the nearest points hold it in place.' }
    }
  ],
  ledger: [
    { v: 0.64, calc: () => 0.8 ** 2, note: undefined },
    { v: 1.44, calc: () => 1.2 ** 2, note: undefined },
    { v: 2.25, calc: () => 1.5 ** 2, note: undefined },
    { v: 0.36, calc: () => 1 - 0.64, note: undefined },
    { v: 0.34, calc: () => 1.44 - 1.1, note: undefined },
    { v: 0.14, calc: () => 1.44 - 1.3, note: undefined },
    { v: 0.06, calc: () => 0.7 - 0.64, note: undefined },
    { v: 0.26, calc: () => 0.9 - 0.64, note: undefined },
    { v: 5050, calc: () => 100 * 101 / 2, note: undefined },
    { v: 25, calc: () => (1 * 3 + 2 * 1) ** 2, note: undefined }
  ]
});
