/* G-A02 · Wissen: Würfelnetze / 正方体的展开图 / Nets of a cube */
Lab.deep({
  id: 'G-A02',
  lead: {
    de: 'Ein [[wuerfelnetz]] ist ein flach ausgebreiteter [[wuerfel_k|Würfel]]: 6 gleich große Quadrate, die an Kanten zusammenhängen. Aber nicht jede Form aus 6 Quadraten lässt sich zu einem Würfel falten.',
    zh: '[[wuerfelnetz]]就是摊平了的[[wuerfel_k]]：6 个同样大小的正方形，边和边连在一起。可是，并不是任意 6 个正方形拼成的图形都能折成正方体。',
    en: 'A [[wuerfelnetz]] is a [[wuerfel_k]] laid out flat: 6 equal squares joined along their edges. But not every shape made of 6 squares can be folded into a cube.'
  },
  seen: {
    de: `Zuerst lag ein Kreuz aus 6 Quadraten auf dem Tisch. Das Quadrat mit ▼ blieb liegen. Die anderen hingen an Scharnieren. Beim Falten haben sie sich aufgestellt, und das Kreuz wurde ein Würfel.

Dann kam die Form C: vier Quadrate in einer Reihe und an jedem Ende noch eines auf derselben Seite. Die beiden Endquadrate landeten hinten übereinander. Sie wurden rot. Vorne blieb ein Loch: **offene Seiten: 1**.

Danach hast du acht Formen geprüft:

<table><tr><th>Formen</th><th>Ergebnis</th></tr><tr><td>A, B, D, E, G</td><td>✓ Würfelnetz</td></tr><tr><td>C, F, H</td><td>✗ kein Würfelnetz</td></tr></table>

Am Schluss hast du eine Treppe mit den Zahlen 1 bis 6 gefaltet. Die 1 lag unten, oben war die 4. Außerdem lagen sich 2 und 5 gegenüber, ebenso 3 und 6.`,
    zh: `一开始，桌上放着一个由 6 个正方形组成的十字形。标有 ▼ 的正方形不动，其它的用铰链连着。折叠时它们竖了起来，十字形变成了一个正方体。

接着是图形 C：四个正方形排成一行，两端在同一侧各接一个。两端的这两个正方形折到后面，叠在了一起。它们变成了红色。前面留下一个洞：**空着的面：1 个**。

然后你检验了八个图形：

<table><tr><th>图形</th><th>结果</th></tr><tr><td>A、B、D、E、G</td><td>✓ 是展开图</td></tr><tr><td>C、F、H</td><td>✗ 不是展开图</td></tr></table>

最后，你把一个印有数字 1 到 6 的台阶形折了起来。1 在下面，上面是 4。另外，2 和 5 相对，3 和 6 也相对。`,
    en: `First a cross of 6 squares lay on the table. The square marked ▼ stayed put. The others hung on hinges. When you folded, they stood up, and the cross became a cube.

Then came shape C: four squares in a row and one more at each end, on the same side. The two end squares landed on top of each other at the back. They turned red. The front stayed open: **open faces: 1**.

After that you checked eight shapes:

<table><tr><th>Shapes</th><th>Result</th></tr><tr><td>A, B, D, E, G</td><td>✓ net of a cube</td></tr><tr><td>C, F, H</td><td>✗ not a net</td></tr></table>

At the end you folded a staircase with the numbers 1 to 6. The 1 was underneath, the 4 on top. Also, 2 and 5 were opposite each other, and so were 3 and 6.`
  },
  why: {
    de: `**Zählen hilft.** Ein Würfel hat 6 [[seitenflaeche|Seitenflächen]], und ein Netz hat 6 Quadrate. Jedes Quadrat muss also seine eigene Seite bekommen. Liegen zwei übereinander, fehlt das Quadrat an einer anderen Stelle. Dort ist dann ein Loch.

**Warum nie fünf in einer Reihe?** Jedes Scharnier knickt um eine Vierteldrehung. Eine Reihe wickelt sich deshalb wie ein Band um den Würfel. Nach vier Quadraten ist sie einmal herum. Das fünfte landet genau auf dem ersten.

**Warum kein 2×2-Block?** Die vier Quadrate haben einen Punkt gemeinsam. Beim Falten wird daraus eine [[ecke]] des Würfels. An einer Ecke ist aber nur Platz für drei Quadrate. In einer Zimmerecke treffen sich Boden und zwei Wände.

**Und die Form C?** Die Viererreihe belegt vier Seiten. Frei sind nur noch links und rechts von ihr je eine. Hängen zwei Quadrate auf derselben Seite der Reihe, klappen beide auf dieselbe Würfelseite. Die zwei Regeln oben finden das nicht. Sicher ist nur das Falten.

**Warum liegen sich das erste und das dritte Quadrat einer Reihe gegenüber?** Das mittlere bleibt in Gedanken als Boden liegen. Die beiden Nachbarn klappen links und rechts hoch. Sie stehen wie zwei Wände, die einander anschauen.

**Fünf Verbindungen, sieben Schnitte.** Das erste Quadrat liegt da. Jedes der 5 weiteren hängt an einer [[kante]] an. Ein Würfel hat 12 Kanten. Also wurden 12 − 5 = 7 Kanten aufgeschnitten.`,
    zh: `**数一数就明白了。** 正方体有 6 个[[seitenflaeche]]，展开图有 6 个正方形。所以每个正方形都必须占一个自己的面。如果有两个叠在一起，别的地方就少了一个正方形，那里就是一个洞。

**为什么一行里不能有五个？** 每个铰链都折四分之一圈。所以一行正方形会像带子一样绕着正方体。四个正方形正好绕一圈。第五个就落在第一个上面。

**为什么不能有 2×2 的方块？** 这四个正方形有一个公共点。折叠时，这个点变成正方体的一个[[ecke]]。可是一个顶点处只放得下三个正方形。在房间的墙角，相交的是地面和两面墙。

**那图形 C 呢？** 一行四个正方形占了四个面。只剩下这一行两侧各一个面。如果有两个正方形接在这一行的同一侧，它们就会折到同一个面上。上面两条规则发现不了这一点。只有折一折才可靠。

**为什么一行里的第一个和第三个正方形相对？** 想象中间那个当作地面不动。两个邻居从左右两边折起来。它们就像两面面对面的墙。

**五处相连，七处剪开。** 第一个正方形先放好。另外 5 个各通过一条[[kante]]接上去。正方体有 12 条棱。所以剪开了 12 − 5 = 7 条棱。`,
    en: `**Counting helps.** A cube has 6 [[seitenflaeche]]s, and a net has 6 squares. So each square must get a face of its own. If two lie on top of each other, a square is missing somewhere else. There you find a hole.

**Why never five in a row?** Every hinge bends by a quarter turn. So a row wraps round the cube like a ribbon. After four squares it has gone round once. The fifth lands exactly on the first.

**Why no 2 × 2 block?** The four squares share one point. When you fold, it becomes a corner of the cube. But a corner only has room for three squares. In a corner of a room, the floor and two walls meet.

**And shape C?** The row of four takes four faces. Only one face is left on each side of the row. If two squares hang on the same side of the row, both fold onto the same face. The two rules above do not catch this. Only folding is sure.

**Why are the first and third squares of a row opposite?** Imagine the middle one stays put as the floor. Its two neighbours fold up on the left and right. They stand like two walls facing each other.

**Five joins, seven cuts.** The first square is in place. Each of the 5 others is attached along one [[kante]]. A cube has 12 edges. So 12 − 5 = 7 edges were cut open.`
  },
  mistakes: [
    {
      claim: { de: '„Jede Form aus 6 Quadraten ist ein Würfelnetz.“', zh: '“任何由 6 个正方形组成的图形都是展开图。”', en: '"Every shape of 6 squares is a net of a cube."' },
      fix: {
        de: 'Die richtige Anzahl reicht nicht. Die Quadrate müssen auch richtig liegen. Von 35 verschiedenen Formen aus 6 Quadraten sind nur 11 Würfelnetze. Gedrehte und gespiegelte Formen zählen dabei nicht extra.',
        zh: '个数对了还不够，位置也要对。由 6 个正方形组成的 35 种不同图形中，只有 11 种是正方体的展开图。旋转或翻转得到的图形不另算。',
        en: 'The right number is not enough. The squares must also be in the right places. Of 35 different shapes of 6 squares, only 11 are nets of a cube. Rotated and mirrored shapes do not count separately.'
      }
    },
    {
      claim: { de: '„Ein Würfelnetz sieht immer wie ein Kreuz aus.“', zh: '“正方体的展开图一定是十字形。”', en: '"A net of a cube always looks like a cross."' },
      fix: {
        de: 'Das Kreuz ist nur eines von 11 Netzen. Auch die Treppe (D) und die Form E aus zwei versetzten Dreierreihen ergeben einen Würfel.',
        zh: '十字形只是 11 种展开图中的一种。台阶形（D）和由两行错开的、各三个正方形组成的图形 E 也能折成正方体。',
        en: 'The cross is just one of 11 nets. The staircase (D) and shape E, made of two offset rows of three, also give a cube.'
      }
    },
    {
      claim: { de: '„Wenn kein 2×2-Block und keine Reihe länger als vier ist, klappt es sicher.“', zh: '“只要没有 2×2 方块、也没有超过四个正方形的一行，就一定能折成。”', en: '"Without a 2 × 2 block or a row longer than four it is sure to work."' },
      fix: {
        de: 'Die Form C hat keines von beiden. Trotzdem landen zwei Quadrate auf derselben Seite. Die Regeln sagen nur, wann es **nicht** geht.',
        zh: '图形 C 这两样都没有，可还是有两个正方形落在同一个面上。这两条规则只能告诉你什么时候**不行**。',
        en: 'Shape C has neither. Still, two squares land on the same face. The rules only tell you when it does **not** work.'
      }
    },
    {
      claim: { de: '„Quadrate, die im Netz weit auseinander liegen, sind am Würfel keine Nachbarn.“', zh: '“在展开图里离得远的正方形，在正方体上一定不相邻。”', en: '"Squares far apart in the net cannot be neighbours on the cube."' },
      fix: {
        de: 'Beim Falten kommen auch weit entfernte Teile zusammen. In einer Viererreihe stößt das vierte Quadrat am Ende wieder an das erste.',
        zh: '折叠时，离得远的部分也会碰到一起。一行四个正方形中，第四个最后又和第一个相接。',
        en: 'Folding brings distant parts together. In a row of four, the fourth square ends up touching the first again.'
      }
    }
  ],
  life: {
    de: `**Schachteln:** Viele Verpackungen werden aus einem flachen Stück Karton gefaltet. Oft kommen noch Laschen dazu.

**Basteln:** Zeichnest du ein Würfelnetz auf Papier und gibst ihm Klebelaschen, kannst du selbst einen Würfel bauen.

**Spielwürfel:** Bei einem üblichen Spielwürfel ergeben [[gegenueber]] zusammen 7. Willst du einen basteln, musst du schon im Netz wissen, welche Quadrate sich später gegenüberliegen.

In der nächsten Lektion geht es um **Quader: Volumen und Oberfläche**.`,
    zh: `**纸盒：** 很多包装盒是用一张平的纸板折成的。常常还要加上一些小舌片。

**手工：** 在纸上画一个正方体展开图，再加上粘贴边，你就可以自己做一个正方体。

**骰子：** 普通骰子上，[[gegenueber]]的点数加起来是 7。想自己做一个，画展开图时就得知道哪些正方形以后会相对。

下一课的内容是**长方体：体积和表面积**。`,
    en: `**Boxes:** many packages are folded from a flat piece of cardboard. Often extra flaps are added.

**Crafts:** draw a net of a cube on paper, add glue tabs, and you can build a cube yourself.

**Dice:** on an ordinary game die, [[gegenueber]] add up to 7. To make one, you must know from the net which squares will be opposite later.

The next lesson is about **Cuboids: volume and surface area**.`
  },
  quiz: [
    {
      q: { de: 'In einem Würfelnetz liegen vier Quadrate in einer geraden Reihe. Welches liegt am Würfel dem zweiten gegenüber?', zh: '一个正方体展开图中有四个正方形排成一行。在正方体上，哪一个和第二个相对？', en: 'In a net of a cube, four squares lie in a straight row. Which one is opposite the second on the cube?' },
      options: [
        { de: 'das vierte', zh: '第四个', en: 'the fourth' },
        { de: 'das erste', zh: '第一个', en: 'the first' },
        { de: 'das dritte', zh: '第三个', en: 'the third' }
      ],
      answer: 0,
      explain: { de: 'Zwischen zweitem und viertem liegt genau ein Quadrat. Die Reihe wickelt sich um den Würfel, also liegen sich die beiden gegenüber. Das erste und das dritte sind Nachbarn des zweiten.', zh: '第二个和第四个之间正好隔一个正方形。这一行绕着正方体，所以它们相对。第一个和第三个都和第二个相邻。', en: 'Exactly one square lies between the second and the fourth. The row wraps round the cube, so these two are opposite. The first and third are neighbours of the second.' }
    },
    {
      q: { de: 'Welche Form aus 6 Quadraten ist sicher kein Würfelnetz?', zh: '下面哪个由 6 个正方形组成的图形肯定不是正方体的展开图？', en: 'Which shape of 6 squares is certainly not a net of a cube?' },
      options: [
        { de: 'fünf Quadrate in einer Reihe und eines daneben', zh: '五个正方形排成一行，旁边再接一个', en: 'five squares in a row and one beside them' },
        { de: 'vier Quadrate in einer Reihe, je eines oben und unten an der Reihe', zh: '四个正方形排成一行，行的上方和下方各接一个', en: 'four squares in a row, one above the row and one below it' },
        { de: 'das Kreuz', zh: '十字形', en: 'the cross' }
      ],
      answer: 0,
      explain: { de: 'Nach vier Quadraten ist die Reihe einmal um den Würfel herum. Das fünfte liegt dann auf dem ersten. Die beiden anderen Formen sind Netze.', zh: '四个正方形就绕了正方体一圈，第五个会叠在第一个上。另外两个图形都是展开图。', en: 'After four squares the row has gone once round the cube. The fifth then lies on the first. The other two shapes are nets.' }
    },
    {
      q: { de: 'Du faltest 6 Quadrate. Genau zwei liegen übereinander, alle anderen liegen einzeln auf eigenen Seiten. Wie viele Seiten des Würfels bleiben offen?', zh: '你折 6 个正方形。正好有两个叠在一起，其余的各占一个面。正方体有几个面空着？', en: 'You fold 6 squares. Exactly two lie on top of each other, all others are alone on their own faces. How many faces of the cube stay open?' },
      options: [
        { de: '1', zh: '1 个', en: '1' },
        { de: '0', zh: '0 个', en: '0' },
        { de: '2', zh: '2 个', en: '2' }
      ],
      answer: 0,
      explain: { de: 'Die 6 Quadrate bedecken dann nur 5 verschiedene Seiten: 6 − 5 = 1 Seite bleibt offen, wie bei der Form C.', zh: '这时 6 个正方形只盖住了 5 个不同的面：6 − 5 = 1 个面空着，就像图形 C。', en: 'The 6 squares then cover only 5 different faces: 6 − 5 = 1 face stays open, as with shape C.' }
    }
  ],
  ledger: [
    { v: 1, calc: () => 6 - 5, note: 'open faces of shape C / quiz 3' },
    { v: 5, calc: () => 6 - 1, note: 'joined edges of a net; faces covered in quiz 3' },
    { v: 7, calc: () => 12 - 5, note: 'cut edges' },
    { v: 7, calc: () => 1 + 6, note: 'opposite sum on a standard die' }
  ]
});
