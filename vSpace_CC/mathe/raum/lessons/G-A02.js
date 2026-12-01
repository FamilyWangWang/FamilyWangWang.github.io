/* G-A02 · Würfelnetze / 正方体的展开图 / Nets of a cube */
Lab.lesson({
  id: 'G-A02',
  requires: ['sims/nets.js', { src: 'sims/nets3d.js', module: true }],
  sim: () => Sims.nets3d({ net: 'A', nets: ['A'] }),
  steps: [
    {
      type: 'explain',
      sim: { net: 'A', nets: ['A'], fold: 0, labels: 'none', reset: true, locked: ['net', 'fold'] },
      text: {
        de: 'Ein [[wuerfel_k]] hat 6 gleich große, quadratische [[seitenflaeche]]n, 12 [[kante]]n und 8 [[ecke]]n.\n\nSchneidet man einen Würfel aus Karton an einigen Kanten auf und klappt ihn flach auseinander, entsteht ein [[wuerfelnetz]]. Auf dem Tisch liegt so ein Netz: ein Kreuz aus 6 Quadraten. Das Quadrat mit ▼ bleibt liegen, die anderen hängen an Scharnieren.',
        zh: '[[wuerfel_k]]有 6 个同样大小的正方形[[seitenflaeche]]、12 条[[kante]]和 8 个[[ecke]]。\n\n把一个纸板做的正方体沿着几条棱剪开，再平摊开，就得到一个[[wuerfelnetz]]。桌上就放着这样一个展开图：由 6 个正方形组成的十字形。标有 ▼ 的正方形不动，其它正方形用铰链连着。',
        en: 'A [[wuerfel_k]] has 6 equal square [[seitenflaeche]]s, 12 [[kante]]s and 8 vertices.\n\nIf you cut a cardboard cube open along some edges and lay it out flat, you get a [[wuerfelnetz]]. Such a net lies on the table: a cross of 6 squares. The square marked ▼ stays put; the others hang on hinges.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['net'] },
      text: {
        de: 'Falte das Kreuz ganz zusammen – mit dem Regler, dem Knopf oder einem Klick auf das Netz.',
        zh: '把十字形完全折起来——用滑块、按钮，或者直接点击展开图。',
        en: 'Fold the cross up completely – with the slider, the button or a click on the net.'
      },
      goal: s => s.seen.includes('fold|A'),
      done: {
        de: 'Das Kreuz schließt sich zu einem Würfel: Jedes Quadrat wird genau eine Seitenfläche, keine bleibt offen und keine liegt doppelt.',
        zh: '十字形合成了一个正方体：每个正方形正好变成一个面，没有空着的面，也没有重叠的面。',
        en: 'The cross closes into a cube: every square becomes exactly one face, none is left open and none is doubled.'
      }
    },
    {
      type: 'predict',
      sim: { net: 'C', nets: ['C'], fold: 0, locked: ['net', 'fold'] },
      text: {
        de: 'Jetzt liegt eine andere Form aus 6 Quadraten auf dem Tisch: vier in einer Reihe, dazu zwei Quadrate an den beiden Enden, beide auf derselben Seite. Lässt sie sich zu einem Würfel falten?',
        zh: '现在桌上是另一个由 6 个正方形组成的图形：四个排成一行，两端各再接一个正方形，这两个在同一侧。它能折成一个正方体吗？',
        en: 'Now a different shape of 6 squares lies on the table: four in a row, plus one square at each end, both on the same side. Can it be folded into a cube?'
      },
      options: [
        { de: 'Ja – es wird ein Würfel.', zh: '能——会变成一个正方体。', en: 'Yes – it becomes a cube.' },
        { de: 'Nein – zwei Quadrate landen auf derselben Seite, und eine Seite bleibt offen.', zh: '不能——有两个正方形落在同一个面上，另一个面空着。', en: 'No – two squares land on the same face, and one face is left open.' },
        { de: 'Das kann man nicht wissen, bevor man es mit Karton ausprobiert hat.', zh: '不用纸板试一试就无法知道。', en: 'You cannot know before trying it with cardboard.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['net'] },
      text: {
        de: 'Falte die Form zusammen und prüfe deine Vermutung.',
        zh: '把这个图形折起来，检验你的猜想。',
        en: 'Fold the shape up and check your prediction.'
      },
      goal: s => s.seen.includes('fold|C'),
      done: {
        de: 'Die vier Quadrate in der Reihe legen sich als Boden, rechte Seite, Deckel und linke Seite um den Würfel herum. Die beiden Quadrate an den Enden klappen beide nach hinten – sie liegen übereinander (rot), und vorne bleibt ein Loch. Diese Form ist kein Würfelnetz.',
        zh: '一行中的四个正方形绕成正方体的底面、右面、顶面和左面。两端的两个正方形都折到后面——它们重叠在一起（红色），前面却留下一个洞。这个图形不是正方体的展开图。',
        en: 'The four squares in the row wrap round as bottom, right side, lid and left side. The two squares at the ends both fold to the back – they lie on top of each other (red), and the front stays open. This shape is not a net of a cube.'
      }
    },
    {
      type: 'task',
      sim: { net: 'A', nets: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], fold: 0, locked: [] },
      text: {
        de: 'Unter dem 3D-Bild findest du acht Formen A bis H. Welche davon sind Würfelnetze? Wähle jede Form aus und falte sie ganz zusammen. Geprüfte Formen bekommen ✓ (Würfelnetz) oder ✗ (keins).',
        zh: '在 3D 画面下方有 A 到 H 八个图形。哪些是正方体的展开图？逐个选出来，完全折起来。检验过的图形会标上 ✓（是展开图）或 ✗（不是）。',
        en: 'Below the 3D view you find eight shapes A to H. Which of them are nets of a cube? Pick each shape and fold it up completely. Checked shapes get ✓ (a net) or ✗ (not a net).'
      },
      goal: s => 'ABCDEFGH'.split('').every(k => s.seen.includes('fold|' + k)),
      done: {
        de: 'Würfelnetze sind **A, B, D, E und G**; C, F und H nicht. Zwei Ausschlussregeln helfen:\n\n<ul><li>Ein Würfelnetz enthält nie einen 2×2-Block aus vier Quadraten (wie in F und H): An einer Würfelecke treffen nur drei Flächen zusammen.</li><li>Es liegen nie mehr als vier Quadrate in einer Reihe.</li></ul>Aber Vorsicht: C verletzt keine der beiden Regeln und ist trotzdem kein Netz. Sicher ist nur das Falten. Von allen 35 Formen aus 6 Quadraten sind genau **11** Würfelnetze (gedrehte und gespiegelte Formen zählen dabei nicht extra).',
        zh: '是展开图的有 **A、B、D、E 和 G**；C、F 和 H 不是。有两条排除规则可以帮忙：\n\n<ul><li>正方体的展开图里从来没有 2×2 的四个正方形方块（像 F 和 H 那样）：正方体的一个顶点处只有三个面相交。</li><li>一行里从来不会超过四个正方形。</li></ul>不过要小心：C 不违反这两条规则，却仍然不是展开图。唯一可靠的办法是折一折。在所有由 6 个正方形组成的 35 种图形中，正好有 **11** 种是正方体的展开图（旋转或翻转得到的图形不另算）。',
        en: 'Nets of a cube are **A, B, D, E and G**; C, F and H are not. Two rules rule shapes out:\n\n<ul><li>A net of a cube never contains a 2 × 2 block of four squares (as in F and H): only three faces meet at a corner of a cube.</li><li>There are never more than four squares in a row.</li></ul>But careful: C breaks neither rule and is still not a net. Only folding is sure. Of all 35 shapes made of 6 squares, exactly **11** are nets of a cube (rotated or mirrored shapes do not count separately).'
      }
    },
    {
      type: 'predict',
      sim: { net: 'die', nets: ['die'], fold: 0, labels: 'num', locked: ['net', 'fold'] },
      text: {
        de: 'Auf dieses Würfelnetz – eine Treppe aus 6 Quadraten – sind die Zahlen 1 bis 6 gedruckt. Man faltet es zu einem Würfel. Welche Zahl liegt dann der **1** gegenüber?',
        zh: '这个正方体展开图——6 个正方形组成的台阶形——上印着数字 1 到 6。把它折成正方体后，哪个数字在 **1** 的对面？',
        en: 'The numbers 1 to 6 are printed on this net – a staircase of 6 squares. It is folded into a cube. Which number then lies opposite the **1**?'
      },
      options: [
        { de: 'die 4', zh: '4', en: 'the 4' },
        { de: 'die 2', zh: '2', en: 'the 2' },
        { de: 'die 6', zh: '6', en: 'the 6' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['net'] },
      text: {
        de: 'Falte das Netz zusammen. Die 1 bleibt unten auf dem Tisch liegen – welche Zahl siehst du dann oben?',
        zh: '把展开图折起来。1 留在下面贴着桌子——那么上面是哪个数字？',
        en: 'Fold the net up. The 1 stays on the table underneath – which number do you then see on top?'
      },
      goal: s => s.seen.includes('fold|die'),
      done: {
        de: 'Die 1 liegt der 4 gegenüber, die 2 der 5 und die 3 der 6. Oben siehst du die 4, an den Seiten die 2, 3, 5 und 6. Bei einem echten Spielwürfel ergeben [[gegenueber]] immer zusammen 7 (1 und 6, 2 und 5, 3 und 4). Dieser Würfel wäre also kein richtiger Spielwürfel.',
        zh: '1 的对面是 4，2 的对面是 5，3 的对面是 6。上面是 4，四周是 2、3、5 和 6。真正的骰子上，[[gegenueber]]的两个数加起来总是 7（1 和 6，2 和 5，3 和 4）。所以这个正方体不是一个合格的骰子。',
        en: 'The 1 lies opposite the 4, the 2 opposite the 5 and the 3 opposite the 6. On top you see the 4, round the sides the 2, 3, 5 and 6. On a real game die, [[gegenueber]] always add up to 7 (1 and 6, 2 and 5, 3 and 4). So this cube would not be a proper game die.'
      }
    },
    {
      type: 'quiz',
      sim: { locked: [] },
      questions: [
        {
          q: { de: 'Wie viele verschiedene Würfelnetze gibt es? (Gedrehte und gespiegelte Netze zählen nicht extra.)', zh: '正方体一共有多少种不同的展开图？（旋转或翻转得到的不另算。）', en: 'How many different nets of a cube are there? (Rotated and mirrored nets do not count separately.)' },
          options: [{ de: '6', zh: '6', en: '6' }, { de: '11', zh: '11', en: '11' }, { de: '35', zh: '35', en: '35' }],
          answer: 1,
          explain: { de: '35 ist die Zahl aller Formen aus 6 Quadraten – nur 11 davon lassen sich zu einem Würfel falten.', zh: '35 是由 6 个正方形组成的所有图形的数目——其中只有 11 种能折成正方体。', en: '35 is the number of all shapes made of 6 squares – only 11 of them fold into a cube.' }
        },
        {
          q: { de: 'In einem Würfelnetz liegen drei Quadrate in einer geraden Reihe. Was gilt für das erste und das dritte?', zh: '在一个正方体展开图中，有三个正方形排成一条直线。第一个和第三个是什么关系？', en: 'In a net of a cube, three squares lie in a straight row. What is true for the first and the third?' },
          options: [
            { de: 'Sie werden gegenüberliegende Seiten.', zh: '它们会成为相对的面。', en: 'They become opposite faces.' },
            { de: 'Sie stoßen an einer Kante zusammen.', zh: '它们会在一条棱上相接。', en: 'They meet along an edge.' },
            { de: 'Das hängt davon ab, wie der Rest des Netzes aussieht.', zh: '这取决于展开图其余部分的形状。', en: 'That depends on what the rest of the net looks like.' }
          ],
          answer: 0,
          explain: { de: 'Das mittlere Quadrat wird eine Seite, das erste und das dritte klappen von zwei Seiten her darüber und liegen sich gegenüber – wie beim Kreuz.', zh: '中间的正方形成为一个面，第一个和第三个从两边折上来，正好相对——就像十字形那样。', en: 'The middle square becomes one face; the first and the third fold over from two sides and end up opposite each other – as in the cross.' }
        },
        {
          q: { de: 'Ein Würfel hat 12 Kanten. An wie vielen Kanten hängen die 6 Quadrate eines Würfelnetzes zusammen?', zh: '正方体有 12 条棱。一个正方体展开图的 6 个正方形是通过几条棱连在一起的？', en: 'A cube has 12 edges. Along how many edges are the 6 squares of a net joined?' },
          options: [{ de: '6', zh: '6', en: '6' }, { de: '7', zh: '7', en: '7' }, { de: '5', zh: '5', en: '5' }],
          answer: 2,
          explain: { de: 'Jedes Quadrat außer dem ersten hängt an genau einer Kante an einem anderen: 6 − 1 = 5. Die übrigen 12 − 5 = 7 Kanten wurden aufgeschnitten.', zh: '除了第一个以外，每个正方形都正好通过一条棱和另一个相连：6 − 1 = 5。其余 12 − 5 = 7 条棱被剪开了。', en: 'Every square except the first hangs on exactly one edge of another: 6 − 1 = 5. The other 12 − 5 = 7 edges were cut open.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { net: 'A', nets: ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'], locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Ein [[wuerfelnetz]] besteht aus 6 Quadraten, die an 5 Kanten zusammenhängen; 7 Kanten des Würfels sind aufgeschnitten.</li><li>Es gibt genau 11 verschiedene Würfelnetze.</li><li>Kein Würfelnetz hat einen 2×2-Block oder mehr als vier Quadrate in einer Reihe – sicher entscheidet aber nur das (gedachte) Falten.</li><li>Drei Quadrate in einer Reihe: Das erste und das dritte werden [[gegenueber]].</li></ul>',
        zh: '**小结**\n\n<ul><li>[[wuerfelnetz]]由 6 个正方形组成，它们通过 5 条棱连在一起；正方体的另外 7 条棱被剪开了。</li><li>正方体正好有 11 种不同的展开图。</li><li>展开图里不会有 2×2 的方块，一行也不会超过四个正方形——但真正可靠的判断只有（在脑子里）折一折。</li><li>三个正方形排成一行时，第一个和第三个成为[[gegenueber]]。</li></ul>',
        en: '**Summary**\n\n<ul><li>A [[wuerfelnetz]] is made of 6 squares joined along 5 edges; 7 edges of the cube are cut open.</li><li>There are exactly 11 different nets of a cube.</li><li>No net has a 2 × 2 block or more than four squares in a row – but only (imagined) folding decides for sure.</li><li>Three squares in a row: the first and the third become [[gegenueber]].</li></ul>'
      }
    }
  ]
});
