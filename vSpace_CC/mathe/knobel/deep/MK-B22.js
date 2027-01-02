/* MK-B22 · Wissen: Drei Häuser, drei Werke: ein unlösbares Rätsel */
Lab.deep({
  id: 'MK-B22',
  lead: {
    de: 'Neun Leitungen, keine Kreuzung: Seit über hundert Jahren versuchen sich Menschen an diesem Rätsel. Es hat keine Lösung, und das kann man auf zwei ganz verschiedene Arten beweisen.',
    zh: '九条管线，不许交叉：一百多年来人们一直在尝试这道谜题。它没有解，而且可以用两种完全不同的方法来证明。',
    en: 'Nine pipes, no crossing: for more than a hundred years people have tried this puzzle. It has no solution, and that can be proved in two quite different ways.'
  },
  seen: {
    de: '<table><tr><th>Aufgabe</th><th>Leitungen</th><th>ohne Kreuzung?</th></tr><tr><td>2 Häuser, 3 Werke</td><td>6</td><td>ja</td></tr><tr><td>3 Häuser, 3 Werke, eine Leitung fehlt</td><td>8</td><td>ja</td></tr><tr><td>3 Häuser, 3 Werke</td><td>9</td><td>nein, mindestens 1 Kreuzung</td></tr><tr><td>3 Häuser, 3 Werke, 1 Brücke</td><td>9</td><td>ja</td></tr></table>',
    zh: '<table><tr><th>问题</th><th>管线</th><th>能不交叉吗？</th></tr><tr><td>2 座房子，3 个工厂</td><td>6</td><td>能</td></tr><tr><td>3 座房子，3 个工厂，少一条</td><td>8</td><td>能</td></tr><tr><td>3 座房子，3 个工厂</td><td>9</td><td>不能，至少 1 处交叉</td></tr><tr><td>3 座房子，3 个工厂，1 座桥</td><td>9</td><td>能</td></tr></table>',
    en: '<table><tr><th>problem</th><th>pipes</th><th>without a crossing?</th></tr><tr><td>2 houses, 3 works</td><td>6</td><td>yes</td></tr><tr><td>3 houses, 3 works, one pipe missing</td><td>8</td><td>yes</td></tr><tr><td>3 houses, 3 works</td><td>9</td><td>no, at least 1 crossing</td></tr><tr><td>3 houses, 3 works, 1 bridge</td><td>9</td><td>yes</td></tr></table>'
  },
  why: {
    de: '**Warum bilden sechs Leitungen immer einen Ring?** Von Haus 1 geht es zum Wasser, von dort zu Haus 2, weiter zum Strom, zu Haus 3, zum Gas und zurück. Jede dieser Leitungen kommt unter den neun vor. Wir nehmen an, alle neun lägen ohne Kreuzung. Dann ist auch dieser Ring eine geschlossene Linie, die sich nirgends schneidet.\n\n**Warum zählt nur innen oder außen?** So eine Linie teilt die Ebene in genau zwei Gebiete. Eine weitere Leitung darf den Ring nicht kreuzen. Sie liegt also ganz innen oder ganz außen.\n\n**Warum passt auf jede Seite nur eine?** Die drei fehlenden Leitungen verbinden Gebäude, die sich im Ring gegenüberliegen. Die erste teilt ihr Gebiet in zwei Hälften. Von den übrigen vier Gebäuden liegen zwei am Rand der einen Hälfte und zwei am Rand der anderen. Jede weitere fehlende Leitung müsste von einer Hälfte in die andere. Das geht nicht ohne Kreuzung.\n\n**Warum ist der Beweis damit fertig?** Drei Leitungen, zwei Seiten, auf jeder Seite höchstens eine: Das reicht nur für zwei. Dabei war die genaue Form des Rings völlig gleichgültig.\n\n**Ein zweiter Beweis, durch Zählen.** Für jedes zusammenhängende Netz ohne Kreuzung gilt die Formel von Euler: Ecken − Kanten + Flächen = 2. Das Gebiet außen herum zählt als Fläche mit. Hier wären es 6 Ecken und 9 Kanten, also 9 + 2 − 6 = **5** Flächen.\n\n**Wie viele Kanten braucht eine Fläche?** Am Rand einer Fläche wechseln sich Häuser und Werke ab. Ein geschlossener Rundgang hat deshalb eine gerade Zahl von Kanten, und zwei reichen nicht. Jede Fläche hat also mindestens **4** Randkanten. Fünf Flächen hätten zusammen mindestens 20. Jede Kante liegt aber am Rand von höchstens zwei Flächen. Neun Kanten liefern nur 18. Das ist ein Widerspruch.\n\n**Musterlösung: fünf Freunde.** „Fünf Orte sollen paarweise durch Wege verbunden werden, die sich nicht kreuzen. Geht das? Nein. Es wären 5 · 4 : 2 = 10 Wege. Nach Euler gäbe es 10 + 2 − 5 = 7 Flächen. Jede Fläche hat mindestens 3 Randkanten, zusammen also mindestens 21. Zehn Kanten liefern aber höchstens 20.“\n\nBeide Beweise brauchen keine einzige genaue Zeichnung.',
    zh: '**为什么总有六条管线连成环？** 从房子 1 到水，再到房子 2，到电，到房子 3，到气，再回来。这几条都在九条之中。假设九条都不交叉，那么这个环也是一条自身不相交的闭合线。\n\n**为什么只看里面还是外面？** 这样的线把平面恰好分成两个区域。别的管线不能穿过环，所以整条都在里面，或者整条都在外面。\n\n**为什么每一侧只容得下一条？** 缺少的三条管线连接环上相对的建筑。第一条把它所在的区域分成两半。其余四座建筑中，两座在这一半的边上，两座在另一半的边上。另外两条缺少的管线都要从一半到另一半，不交叉就做不到。\n\n**为什么证明就此完成？** 三条管线，两侧，每侧最多一条：只够放两条。环的具体形状完全无关紧要。\n\n**第二个证明：靠计数。** 对任何没有交叉的连通网络，欧拉公式成立：顶点 − 边 + 面 = 2。外面的区域也算一个面。这里有 6 个顶点、9 条边，所以应当有 9 + 2 − 6 = **5** 个面。\n\n**一个面需要几条边？** 沿着面的边界，房子与工厂交替出现，所以走一圈的边数是偶数，而两条不够。每个面至少有 **4** 条边，五个面合起来至少 20 条。但每条边最多属于两个面的边界，九条边只能提供 18。矛盾。\n\n**标准解答：五个朋友。** “五个地点要两两用互不交叉的路连接。可以吗？不可以。应有 5 × 4 ÷ 2 = 10 条路。由欧拉公式，应有 10 + 2 − 5 = 7 个面。每个面至少有 3 条边，共至少 21。可十条边最多提供 20。”\n\n两个证明都不需要任何一张精确的图。',
    en: '**Why do six pipes always form a ring?** From house 1 it goes to the water, from there to house 2, on to the power, to house 3, to the gas and back. Each of these pipes occurs among the nine. We assume that all nine were laid without a crossing. Then this ring too is a closed line that nowhere cuts itself.\n\n**Why does only inside or outside count?** Such a line divides the plane into exactly two regions. A further pipe must not cross the ring. So it lies entirely inside or entirely outside.\n\n**Why does only one fit on each side?** The three missing pipes join buildings that are opposite each other in the ring. The first one divides its region into two halves. Of the remaining four buildings two lie on the edge of one half and two on the edge of the other. Every further missing pipe would have to go from one half to the other. That does not work without a crossing.\n\n**Why is the proof complete with this?** Three pipes, two sides, at most one on each side: that is enough for only two. The exact shape of the ring did not matter at all.\n\n**A second proof, by counting.** For every connected network without a crossing Euler’s formula holds: corners − edges + faces = 2. The region all around outside counts as a face too. Here there would be 6 corners and 9 edges, so 9 + 2 − 6 = **5** faces.\n\n**How many edges does a face need?** On the border of a face houses and works alternate. So a closed tour has an even number of edges, and two are not enough. Every face therefore has at least **4** border edges. Five faces would have at least 20 together. But every edge lies on the border of at most two faces. Nine edges give only 18. That is a contradiction.\n\n**Model solution: five friends.** “Five places are to be joined in pairs by paths that do not cross. Is that possible? No. There would be 5 · 4 : 2 = 10 paths. By Euler there would be 10 + 2 − 5 = 7 faces. Every face has at least 3 border edges, so together at least 21. But ten edges give at most 20.”\n\nNeither proof needs a single exact drawing.'
  },
  formula: {
    intro: { de: 'Für jedes zusammenhängende Netz, das ohne Kreuzung gezeichnet ist:', zh: '对任何画得没有交叉的连通网络：', en: 'For every connected network drawn without a crossing:' },
    eq: { de: 'E − K + F = 2', zh: 'E − K + F = 2', en: 'E − K + F = 2' },
    read: {
      de: 'Ecken minus Kanten plus Flächen ist immer zwei, das Außengebiet mitgezählt.',
      zh: '顶点减边加面总等于二，外部区域也算一个面。',
      en: 'Corners minus edges plus faces is always two, counting the region outside.'
    },
    symbols: [
      ['E', { de: 'Zahl der Ecken (Gebäude)', zh: '顶点数（建筑）', en: 'number of corners (buildings)' }],
      ['K', { de: 'Zahl der Kanten (Leitungen)', zh: '边数（管线）', en: 'number of edges (pipes)' }],
      ['F', { de: 'Zahl der Flächen mit dem Außengebiet', zh: '面数，含外部区域', en: 'number of faces including the region outside' }]
    ],
    example: {
      de: 'Ein Quadrat: 4 − 4 + 2 = 2, denn es gibt innen und außen.',
      zh: '正方形：4 − 4 + 2 = 2，因为有里面和外面。',
      en: 'A square: 4 − 4 + 2 = 2, because there is inside and outside.'
    },
    deeper: {
      de: 'Auf einer Kaffeetasse mit Henkel lässt sich das Rätsel **lösen**: Eine Leitung läuft über den Henkel, eine andere unter ihm hindurch. Mathematisch ist die Tasse ein Ring (Torus), und dort lautet die Formel von Euler anders: Ecken − Kanten + Flächen = 0, wenn das Netz die Fläche in einfache Gebiete zerlegt.',
      zh: '在带把手的咖啡杯上，这道谜题是**有解的**：一条管线从把手上面走过，另一条从把手下面穿过。在数学上，杯子相当于一个圆环面，那里的欧拉公式不一样：当网络把曲面分成简单的区域时，顶点 − 边 + 面 = 0。',
      en: 'On a coffee mug with a handle the puzzle **can be solved**: one pipe runs over the handle, another passes underneath it. Mathematically the mug is a ring (torus), and there Euler’s formula is different: corners − edges + faces = 0 if the network divides the surface into simple regions.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Ich muss nur weiter außen herumgehen.“', zh: '“我只要再绕远一点。”', en: '“I only have to go further round outside.”' },
      fix: {
        de: 'Die Länge der Umwege ist egal. Außen ist nur Platz für **eine** der drei Leitungen.',
        zh: '绕多远都没用。外面只容得下三条中的**一条**。',
        en: 'The length of the detours does not matter. Outside there is room for only **one** of the three pipes.'
      }
    },
    {
      claim: { de: '„Acht gehen, also gehen auch neun.“', zh: '“八条能行，九条也能行。”', en: '“Eight work, so nine work too.”' },
      fix: {
        de: 'Gerade die neunte ist das Problem. Nach acht ist immer ein Gebäudepaar getrennt.',
        zh: '问题恰恰在第九条。铺了八条之后，总有一对建筑被隔开。',
        en: 'It is exactly the ninth that is the problem. After eight some pair of buildings is always separated.'
      }
    },
    {
      claim: { de: '„Zwei Leitungen innen können sich geschickt ausweichen.“', zh: '“里面的两条可以巧妙地避开。”', en: '“Two pipes inside can cleverly avoid each other.”' },
      fix: {
        de: 'Ihre Enden wechseln sich am Ring ab. Darum müssen sie sich schneiden.',
        zh: '它们的端点在环上交替，所以必定相交。',
        en: 'Their ends alternate along the ring. So they have to cut each other.'
      }
    }
  ],
  life: {
    de: '**Leiterplatten:** Bauteile sind durch Kupferbahnen verbunden, die sich nicht berühren dürfen. Ist das Netz nicht planar, nutzt man die Rückseite oder mehrere Lagen.\n\n**Verkehr:** Wo sich zwei Autobahnen kreuzen müssen, hilft nur die dritte Dimension: eine Brücke. Pläne mit wenigen Kreuzungen sparen viel Geld.\n\n**Zum Ausprobieren:** Zeichne drei Häuser und drei Werke mit einem Folienstift auf einen Becher mit Henkel. Mit Geduld findest du alle neun Leitungen.\n\n**Aufgabe zum Weiterdenken:** Vier Häuser und **zwei** Werke: Geht das ohne Kreuzung? Und wie ist es mit beliebig vielen Häusern und zwei Werken? Zeichne einen Plan, der immer funktioniert.',
    zh: '**电路板：** 元件之间由铜线相连，铜线不能相碰。如果网络不是平面图，就利用背面或多层板。\n\n**交通：** 两条高速公路必须相交时，只有第三维能帮忙：架桥。交叉少的方案能省很多钱。\n\n**动手试试：** 用油性笔在带把手的杯子上画三座房子和三个工厂。有耐心的话，你能找到全部九条管线。\n\n**思考题：** 四座房子和**两个**工厂，能不交叉吗？任意多座房子和两个工厂呢？画出一种总能行得通的方案。',
    en: '**Printed circuit boards:** components are joined by copper tracks that must not touch. If the network is not planar, the back or several layers are used.\n\n**Traffic:** where two motorways have to cross, only the third dimension helps: a bridge. Plans with few crossings save a lot of money.\n\n**Try it out:** draw three houses and three works with a marker on a mug with a handle. With patience you will find all nine pipes.\n\n**A problem to think about:** four houses and **two** works: does that work without a crossing? And what about any number of houses and two works? Draw a plan that always works.'
  },
  quiz: [
    {
      q: {
        de: 'Ein Netz ohne Kreuzung hat 8 Ecken und 12 Kanten und hängt zusammen. Wie viele Flächen gibt es, das Außengebiet mitgezählt?',
        zh: '一个没有交叉的连通网络有 8 个顶点、12 条边。算上外部区域，有几个面？',
        en: 'A connected network without a crossing has 8 corners and 12 edges. How many faces are there, counting the region outside?'
      },
      options: [{ de: '4', zh: '4', en: '4' }, { de: '6', zh: '6', en: '6' }, { de: '5', zh: '5', en: '5' }],
      answer: 1,
      explain: { de: '12 + 2 − 8 = 6. So viele Flächen hat auch der Würfel.', zh: '12 + 2 − 8 = 6。正方体也正好有这么多面。', en: '12 + 2 − 8 = 6. The cube has just as many faces.' }
    },
    {
      q: {
        de: 'Warum kann im Netz aus Häusern und Werken keine Fläche genau **drei** Randkanten haben?',
        zh: '在房子和工厂的网络中，为什么没有一个面恰好有**三**条边？',
        en: 'Why can no face in the network of houses and works have exactly **three** border edges?'
      },
      options: [
        { de: 'weil sich Häuser und Werke am Rand abwechseln', zh: '因为边界上房子和工厂交替出现', en: 'because houses and works alternate along the border' },
        { de: 'weil es nur drei Häuser gibt', zh: '因为只有三座房子', en: 'because there are only three houses' },
        { de: 'weil Dreiecke zu klein sind', zh: '因为三角形太小', en: 'because triangles are too small' }
      ],
      answer: 0,
      explain: {
        de: 'Nach einer ungeraden Zahl von Schritten ist man bei der anderen Sorte, also nicht am Start.',
        zh: '走奇数步后到的是另一类建筑，所以不在起点。',
        en: 'After an odd number of steps you are at the other kind, so not at the start.'
      }
    },
    {
      q: {
        de: 'Was ändert sich am Beweis, wenn die Leitungen stark gekrümmt sind?',
        zh: '如果管线弯得很厉害，证明会有什么变化？',
        en: 'What changes in the proof if the pipes are strongly curved?'
      },
      options: [
        { de: 'Man braucht eine dritte Seite.', zh: '需要第三侧。', en: 'You need a third side.' },
        { de: 'Er gilt nur noch für gerade Leitungen.', zh: '它只对直的管线成立。', en: 'It then holds only for straight pipes.' },
        { de: 'nichts', zh: '没有变化', en: 'nothing' }
      ],
      answer: 2,
      explain: {
        de: 'Benutzt wird nur, was verbunden ist und was sich nicht schneidet.',
        zh: '用到的只是谁与谁相连，以及互不相交。',
        en: 'The only things used are what is joined and what does not cut.'
      }
    }
  ],
  ledger: [
    { v: 5, calc: () => 9 + 2 - 6, note: '' },
    { v: 20, calc: () => 5 * 4, note: '' },
    { v: 18, calc: () => 9 * 2, note: '' },
    { v: 10, calc: () => 5 * 4 / 2, note: '' },
    { v: 7, calc: () => 10 + 2 - 5, note: '' },
    { v: 21, calc: () => 7 * 3, note: '' },
    { v: 6, calc: () => 12 + 2 - 8, note: '' },
    { v: 9, calc: () => 3 * 3, note: '' }
  ]
});
