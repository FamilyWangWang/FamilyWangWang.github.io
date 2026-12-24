/* I-C04 · Möbiusband und Torus / 莫比乌斯带与环面 / The Möbius band and the torus */
Lab.lesson({
  id: 'I-C04',
  requires: [{ src: 'sims/topo3d.js', module: true }],
  sim: () => Sims.topo3d({ mode: 'band' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'band', tw: 0, ant: 0, cut: 0, reset: true, locked: ['mode', 'tw', 'ant', 'cut'] },
      text: {
        de: 'Nimm einen Papierstreifen und klebe die Enden zusammen – es entsteht ein Ring. Er hat zwei Seiten (innen und außen) und zwei Ränder (oben und unten).\n\nDreht man ein Ende vor dem Kleben um eine halbe Drehung, entsteht das [[moebiusband]]. Ein Unterschied von nur einer halben Drehung – mit erstaunlichen Folgen. Das Teilgebiet der Mathematik, das solche Eigenschaften untersucht, heißt [[topologie]].',
        zh: '拿一张纸条，把两端粘起来——就成了一个圆环。它有两个面（里面和外面）和两条边（上边和下边）。\n\n如果粘之前把一端扭半圈，就得到[[moebiusband]]。只差半圈——结果却令人吃惊。研究这类性质的数学分支叫[[topologie]]。',
        en: 'Take a strip of paper and glue the ends together – you get a ring. It has two sides (inside and outside) and two edges (top and bottom).\n\nIf you give one end a half twist before gluing, you get the [[moebiusband]]. Only half a turn of difference – with astonishing consequences. The branch of maths that studies such properties is called [[topologie]].'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'tw', 'cut'] },
      text: {
        de: 'Auf dem Ring sitzt eine Ameise mit einem Pinsel. Lass sie einmal ganz herumlaufen.',
        zh: '圆环上有一只拿着刷子的蚂蚁。让它绕一整圈。',
        en: 'An ant with a paintbrush sits on the ring. Let it walk all the way round once.'
      },
      goal: s => s.mode === 'band' && s.seen.includes('ant-0'),
      done: {
        de: 'Die Ameise kommt nach einer Runde wieder am Start an. Angemalt ist nur die Außenseite – innen ist das Papier noch weiß. Der Ring hat zwei Seiten.',
        zh: '蚂蚁爬一圈就回到了起点。只有外面被涂上了——里面的纸还是白的。圆环有两个面。',
        en: 'After one lap the ant is back at the start. Only the outside is painted – inside, the paper is still white. The ring has two sides.'
      }
    },
    {
      type: 'predict',
      sim: { tw: 1, ant: 0, cut: 0, locked: ['mode', 'tw', 'ant', 'cut'] },
      text: {
        de: 'Jetzt das Möbiusband. Die Ameise läuft wieder die Mittellinie entlang. Was passiert?',
        zh: '现在是莫比乌斯带。蚂蚁还是沿着中线爬。会发生什么？',
        en: 'Now the Möbius band. The ant again walks along the middle line. What happens?'
      },
      options: [
        { de: 'Nach einer Runde ist sie wieder am Start, wie beim Ring.', zh: '爬一圈就回到起点，和圆环一样。', en: 'After one lap it is back at the start, as on the ring.' },
        { de: 'Nach einer Runde ist sie auf der Rückseite; erst nach zwei Runden ist sie wieder am Start.', zh: '爬一圈后到了背面；爬两圈才回到起点。', en: 'After one lap it is on the back; only after two laps is it back at the start.' },
        { de: 'Sie kommt nicht weiter, weil sie an der Drehung an den Rand stößt.', zh: '它爬不过去，因为在扭转处会碰到边。', en: 'It gets stuck, because it runs into the edge at the twist.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'tw', 'cut'] },
      text: {
        de: 'Lass die Ameise auf dem Möbiusband laufen, bis sie wieder genau am Start ist.',
        zh: '让蚂蚁在莫比乌斯带上爬，直到它正好回到起点。',
        en: 'Let the ant walk on the Möbius band until it is exactly back at the start.'
      },
      goal: s => s.mode === 'band' && s.seen.includes('ant-1'),
      done: {
        de: 'Nach einer Runde ist die Ameise „unter“ ihrem Startpunkt – auf der anderen Seite des Papiers, ohne je über einen Rand gestiegen zu sein. Nach zwei Runden ist das **ganze** Band angemalt. Das Möbiusband hat nur **eine Seite** – und auch nur **einen Rand**: Fährst du mit dem Finger den Rand entlang, kommst du an beiden „Rändern“ vorbei.',
        zh: '爬一圈后，蚂蚁到了起点的"下面"——在纸的另一面，却从没有翻过边。爬两圈后，**整条**带子都涂上了。莫比乌斯带只有**一个面**——也只有**一条边**：用手指沿着边划，会经过两条"边"。',
        en: 'After one lap the ant is “under” its starting point – on the other side of the paper, without ever crossing an edge. After two laps the **whole** band is painted. The Möbius band has only **one side** – and only **one edge**: run a finger along the edge and you pass both “edges”.'
      }
    },
    {
      type: 'predict',
      sim: { ant: 0, locked: ['mode', 'tw', 'ant', 'cut'] },
      text: {
        de: 'Schneidet man einen gewöhnlichen Ring längs in der Mitte durch, erhält man zwei schmale Ringe. Was passiert beim Möbiusband?',
        zh: '把普通圆环沿中线剪开，会得到两个窄圆环。莫比乌斯带会怎样？',
        en: 'If you cut an ordinary ring lengthwise down the middle, you get two narrow rings. What happens with the Möbius band?'
      },
      options: [
        { de: 'Auch zwei getrennte Bänder.', zh: '也是两条分开的带子。', en: 'Also two separate bands.' },
        { de: 'Zwei Bänder, die ineinanderhängen.', zh: '两条互相套在一起的带子。', en: 'Two bands hooked into each other.' },
        { de: 'Ein einziges Band, doppelt so lang.', zh: '只有一条带子，长度是原来的两倍。', en: 'One single band, twice as long.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'tw', 'ant'] },
      text: {
        de: 'Schneide das Möbiusband längs durch.',
        zh: '把莫比乌斯带沿中线剪开。',
        en: 'Cut the Möbius band lengthwise.'
      },
      goal: s => s.mode === 'band' && s.seen.includes('cut-1'),
      done: {
        de: 'Es bleibt **ein** Stück – die Farbe läuft einmal durch, von Blau nach Gelb. Weil das Möbiusband nur einen Rand hat, trennt der Schnitt es nicht. Das neue Band ist doppelt so lang und hat zwei ganze Drehungen – es ist kein Möbiusband mehr, sondern hat wieder zwei Seiten. (Ein gewöhnlicher Ring dagegen zerfällt in zwei Ringe – am Ende kannst du es ausprobieren.)',
        zh: '只剩**一**条——颜色从蓝到黄一路连下来。因为莫比乌斯带只有一条边，这一剪不能把它分开。新带子长度是原来的两倍，扭了两整圈——它不再是莫比乌斯带，又有两个面了。（普通圆环则会变成两个圆环——最后你可以自己试试。）',
        en: 'There is **one** piece – the colour runs through once, from blue to yellow. Because the Möbius band has only one edge, the cut does not separate it. The new band is twice as long and has two full twists – it is no longer a Möbius band but has two sides again. (An ordinary ring, by contrast, falls apart into two rings – you can try it at the end.)'
      }
    },
    {
      type: 'task',
      sim: { mode: 'euler', shape: 'sphere', nu: 8, nv: 4, locked: ['mode', 'shape'] },
      text: {
        de: 'Eine andere Eigenschaft, die sich beim Verbiegen nicht ändert: Auf eine kugelartige Fläche ist ein Netz gezeichnet. Für jedes solche Netz rechnet man Ecken − Kanten + Flächen. Verändere die Teilung und beobachte das Ergebnis.',
        zh: '另一个在弯曲变形时不会改变的性质：在一个像球的曲面上画了一张网。对这样的网计算 顶点数 − 棱数 + 面数。改变分段，观察结果。',
        en: 'Another property that does not change when you bend things: a net is drawn on a sphere-like surface. For each such net compute vertices − edges + faces. Change the divisions and watch the result.'
      },
      goal: s => s.mode === 'euler' && s.seen.includes('sphere-grid'),
      done: {
        de: 'Egal wie fein das Netz ist: Ecken − Kanten + Flächen ergibt immer **2** – genau wie beim Würfel (8 − 12 + 6 = 2). Diese Zahl heißt [[eulercharakteristik]]. Sie hängt nicht vom Netz ab, sondern nur von der Form der Fläche.',
        zh: '不管网多细：顶点数 − 棱数 + 面数总是 **2**——和正方体一样（8 − 12 + 6 = 2）。这个数叫[[eulercharakteristik]]。它与网无关，只取决于曲面的形状。',
        en: 'However fine the net: vertices − edges + faces always gives **2** – just like the cube (8 − 12 + 6 = 2). This number is called the [[eulercharakteristik]]. It does not depend on the net, only on the shape of the surface.'
      }
    },
    {
      type: 'predict',
      sim: { shape: 'torus', nu: 8, nv: 4, hide: true, locked: ['mode', 'shape', 'grid'] },
      text: {
        de: 'Jetzt ein Torus – eine Fläche mit einem Loch, wie ein Rettungsring. Was ergibt dort Ecken − Kanten + Flächen?',
        zh: '现在是环面——一个有洞的曲面，像救生圈。在它上面 顶点数 − 棱数 + 面数 等于多少？',
        en: 'Now a torus – a surface with a hole, like a rubber ring. What does vertices − edges + faces give there?'
      },
      options: [
        { de: 'auch 2', zh: '也是 2', en: '2 as well' },
        { de: '0', zh: '0', en: '0' },
        { de: 'Das hängt davon ab, wie fein das Netz ist.', zh: '取决于网有多细。', en: 'It depends on how fine the net is.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { hide: false, locked: ['mode', 'shape'] },
      text: {
        de: 'Prüfe es und verändere auch hier die Teilung.',
        zh: '验证一下，这里也改变一下分段。',
        en: 'Check it, and change the divisions here too.'
      },
      goal: s => s.mode === 'euler' && s.shape === 'torus' && s.seen.includes('torus-grid'),
      done: {
        de: 'Beim Torus ergibt sich immer **0**. Allgemein gilt: Jedes Loch verringert die Zahl um 2 – eine Fläche mit zwei Löchern (wie eine Brezel ohne Mitte) hat −2. Man kann also durch Zählen herausfinden, wie viele Löcher eine Fläche hat, ohne sie zu sehen.',
        zh: '环面上结果总是 **0**。一般地：每多一个洞，这个数就减少 2——有两个洞的曲面是 −2。所以只要数一数，不看形状也能知道曲面有几个洞。',
        en: 'On the torus the result is always **0**. In general: every hole lowers the number by 2 – a surface with two holes has −2. So by counting alone you can find out how many holes a surface has, without seeing it.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie viele Ränder hat ein Möbiusband?', zh: '莫比乌斯带有几条边？', en: 'How many edges does a Möbius band have?' },
          options: [{ de: 'einen', zh: '一条', en: 'one' }, { de: 'zwei', zh: '两条', en: 'two' }, { de: 'keinen', zh: '没有', en: 'none' }],
          answer: 0,
          explain: { de: 'Wegen der halben Drehung geht der obere Rand nach einer Runde in den unteren über – es ist ein einziger, geschlossener Rand.', zh: '因为扭了半圈，上边绕一圈后就接到了下边——只有一条封闭的边。', en: 'Because of the half twist, the top edge turns into the bottom edge after one lap – it is one single closed edge.' }
        },
        {
          q: { de: 'Ein Netz auf einem Torus hat 24 Ecken und 48 Kanten. Wie viele Flächen hat es?', zh: '环面上的一张网有 24 个顶点和 48 条棱。它有几个面？', en: 'A net on a torus has 24 vertices and 48 edges. How many faces does it have?' },
          options: [{ de: '26', zh: '26', en: '26' }, { de: '24', zh: '24', en: '24' }, { de: '22', zh: '22', en: '22' }],
          answer: 1,
          explain: { de: 'Beim Torus ist Ecken − Kanten + Flächen = 0, also 24 − 48 + F = 0 und F = 24. (26 wäre die Antwort für eine kugelartige Fläche.)', zh: '环面上 顶点数 − 棱数 + 面数 = 0，所以 24 − 48 + F = 0，F = 24。（26 是球面那种曲面的答案。）', en: 'On the torus vertices − edges + faces = 0, so 24 − 48 + F = 0 and F = 24. (26 would be the answer for a sphere-like surface.)' }
        },
        {
          q: { de: 'Man schneidet einen gewöhnlichen Ring (ohne Drehung) längs in der Mitte durch. Was entsteht?', zh: '把普通圆环（不扭）沿中线剪开。会得到什么？', en: 'You cut an ordinary ring (no twist) lengthwise down the middle. What do you get?' },
          options: [{ de: 'ein Band, doppelt so lang', zh: '一条两倍长的带子', en: 'one band, twice as long' }, { de: 'zwei getrennte Ringe', zh: '两个分开的圆环', en: 'two separate rings' }, { de: 'ein Möbiusband', zh: '一条莫比乌斯带', en: 'a Möbius band' }],
          answer: 1,
          explain: { de: 'Der Ring hat zwei Ränder; der Schnitt in der Mitte trennt den oberen Teil vom unteren – zwei Ringe.', zh: '圆环有两条边；沿中线剪开把上半部分和下半部分分开——成了两个圆环。', en: 'The ring has two edges; the cut down the middle separates the top part from the bottom part – two rings.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Der Ring hat zwei Seiten und zwei Ränder; das [[moebiusband]] hat nur eine Seite und einen Rand.</li><li>Längs durchgeschnitten zerfällt der Ring in zwei Ringe, das Möbiusband bleibt ein Stück (doppelt so lang, zwei Drehungen).</li><li>Ecken − Kanten + Flächen ([[eulercharakteristik]]) hängt nicht vom Netz ab: 2 für kugelartige Flächen, 0 für den Torus, −2 für zwei Löcher.</li><li>Die [[topologie]] fragt nach Eigenschaften, die beim Verbiegen erhalten bleiben – Seiten, Ränder, Löcher.</li></ul>',
        zh: '**小结**\n\n<ul><li>圆环有两个面、两条边；[[moebiusband]]只有一个面、一条边。</li><li>沿中线剪开，圆环变成两个圆环，莫比乌斯带仍是一条（两倍长，扭两圈）。</li><li>顶点数 − 棱数 + 面数（[[eulercharakteristik]]）与网无关：球面那种曲面是 2，环面是 0，两个洞是 −2。</li><li>[[topologie]]研究弯曲变形时保持不变的性质——面、边、洞。</li></ul>',
        en: '**Summary**\n\n<ul><li>The ring has two sides and two edges; the [[moebiusband]] has only one side and one edge.</li><li>Cut lengthwise, the ring falls into two rings; the Möbius band stays one piece (twice as long, two twists).</li><li>Vertices − edges + faces (the [[eulercharakteristik]]) does not depend on the net: 2 for sphere-like surfaces, 0 for the torus, −2 for two holes.</li><li>[[topologie]] asks about properties that survive bending – sides, edges, holes.</li></ul>'
      }
    }
  ]
});
