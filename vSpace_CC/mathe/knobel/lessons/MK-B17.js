/* MK-B17 · 64 = 65? Wenn Bilder täuschen / 64 = 65？会骗人的图 / 64 = 65? When pictures deceive */
Lab.lesson({
  id: 'MK-B17',
  requires: [{ src: 'sims/luecke3d.js', module: true }],
  sim: () => Sims.luecke3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'puzzle', n: 8, t: 0, locked: ['n'] },
      text: {
        de: 'Ein Quadrat mit 8 × 8 = **64** Kästchen wird in vier Teile zerschnitten: zwei Dreiecke und zwei Trapeze.\n\nAus denselben vier Teilen legen wir gleich ein Rechteck.',
        zh: '一个 8 × 8 = **64** 格的正方形被剪成四块：两个三角形和两个梯形。\n\n接着用这四块拼成一个长方形。',
        en: 'A square of 8 × 8 = **64** unit squares is cut into four pieces: two triangles and two trapezia.\n\nIn a moment we will lay a rectangle from the same four pieces.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'puzzle', n: 8, t: 0, reset: true, locked: ['n'] },
      text: {
        de: 'Schiebe den Regler **„Umlegen“** auf 100 % und rechne die Fläche des Rechtecks aus.',
        zh: '把**“重新摆放”**滑块拉到 100 %，算出长方形的面积。',
        en: 'Move the slider **“Rearranging”** to 100 % and work out the area of the rectangle.'
      },
      goal: s => s.seen.includes('r:8'),
      done: {
        de: '5 · 13 = **65**! Die Teile wurden nur verschoben und gedreht. Trotzdem scheint ein Kästchen hinzugekommen zu sein.\n\nDas ist unmöglich. Also muss in dem Bild etwas **nicht stimmen**.',
        zh: '5 × 13 = **65**！四块只是移动和旋转过，可好像多出了一格。\n\n这不可能，所以图里一定有什么**不对**。',
        en: '5 · 13 = **65**! The pieces were only moved and turned. Yet one square seems to have been added.\n\nThat is impossible. So something in the picture must be **wrong**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'puzzle', n: 8, t: 1, locked: ['n', 't'] },
      text: { de: 'Wo steckt das überzählige Kästchen?', zh: '多出来的一格藏在哪里？', en: 'Where is the extra square hidden?' },
      options: [
        { de: 'Die Teile werden beim Drehen etwas größer.', zh: '拼块旋转时变大了一点。', en: 'The pieces get a little larger when turned.' },
        {
          de: 'Die schräge Linie ist gar nicht gerade, dort klafft ein dünner Spalt.',
          zh: '那条斜线根本不直，那里有一条细缝。',
          en: 'The slanted line is not straight at all, there is a thin gap.'
        },
        { de: 'Man hat die Kästchen falsch gezählt.', zh: '格子数错了。', en: 'The squares were counted wrongly.' }
      ],
      answer: 1
    },
    {
      type: 'predict',
      sim: { teil: 'steigung', n: 8, hide: true, locked: ['n'] },
      text: {
        de: 'Die Schräge des Dreiecks steigt auf 8 Kästchen um **3**. Die des Trapezes steigt auf 5 Kästchen um **2**. Welche ist steiler?',
        zh: '三角形的斜边每 8 格升高 **3** 格。梯形的斜边每 5 格升高 **2** 格。哪条更陡？',
        en: 'The slant of the triangle rises by **3** over 8 squares. That of the trapezium rises by **2** over 5 squares. Which is steeper?'
      },
      options: [
        { de: 'Beide sind gleich steil.', zh: '一样陡。', en: 'Both are equally steep.' },
        { de: 'die des Dreiecks', zh: '三角形的', en: 'that of the triangle' },
        { de: 'die des Trapezes', zh: '梯形的', en: 'that of the trapezium' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'steigung', n: 8, reset: true },
      text: {
        de: 'Vergleiche die Steigungen bei Seite **8** und bei Seite **13**.',
        zh: '比较边长 **8** 和边长 **13** 时的坡度。',
        en: 'Compare the slopes for side **8** and for side **13**.'
      },
      goal: s => s.seen.includes('s:8') && s.seen.includes('s:13'),
      done: {
        de: 'Auf gleich lange Strecken gebracht: 15 gegen 16 auf 40. Die Steigungen 0,375 und 0,4 sind **fast** gleich, aber nicht genau. Bei 13 sind es 40 gegen 39 auf 104.\n\nDeshalb passen Dreieck und Trapez nicht zu einer geraden Kante zusammen.',
        zh: '换算到同样的长度：40 格上升 15 格与 16 格。坡度 0.375 和 0.4 **几乎**相等，但不完全相等。边长 13 时，是 104 格上升 40 格与 39 格。\n\n所以三角形和梯形拼不成一条直边。',
        en: 'Brought to equal lengths: 15 against 16 over 40. The slopes 0.375 and 0.4 are **almost** equal, but not exactly. For 13 it is 40 against 39 over 104.\n\nThat is why triangle and trapezium do not fit together to make a straight edge.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'lupe', n: 8, reset: true },
      text: {
        de: 'Jetzt mit der **Lupe**: Betrachte die Diagonale bei Seite **8** und dann bei Seite **5**.',
        zh: '现在用**放大镜**：先看边长 **8** 时的对角线，再看边长 **5** 时的。',
        en: 'Now with the **magnifier**: look at the diagonal for side **8** and then for side **5**.'
      },
      goal: s => s.seen.includes('l:8') && s.seen.includes('l:5'),
      done: {
        de: 'Bei 8 bleibt ein langer, dünner **Spalt** mit genau 1 Kästchen Fläche: 65 − 64 = 1.\n\nBei 5 ist es umgekehrt. Das Rechteck hat 3 · 8 = 24 Kästchen, die Teile haben 25. Sie **überlappen** sich auf genau 1 Kästchen.',
        zh: '边长 8 时有一条又长又细的**缝**，面积正好 1 格：65 − 64 = 1。\n\n边长 5 时正相反：长方形有 3 × 8 = 24 格，拼块共 25 格，它们正好**重叠** 1 格。',
        en: 'For 8 a long, thin **gap** remains with an area of exactly 1 square: 65 − 64 = 1.\n\nFor 5 it is the other way round. The rectangle has 3 · 8 = 24 squares, the pieces have 25. They **overlap** on exactly 1 square.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'puzzle', n: 13, t: 0, hide: true, locked: ['n', 't'] },
      text: {
        de: 'Die Seiten 5, 8, 13, 21 sind **Fibonacci-Zahlen**. 13 · 13 = 169, das Rechteck ist 8 × 21. Wie groß ist der Unterschied?',
        zh: '边长 5、8、13、21 都是**斐波那契数**。13 × 13 = 169，长方形是 8 × 21。相差多少？',
        en: 'The sides 5, 8, 13, 21 are **Fibonacci numbers**. 13 · 13 = 169, the rectangle is 8 × 21. How large is the difference?'
      },
      options: [{ de: '1', zh: '1', en: '1' }, { de: '5', zh: '5', en: '5' }, { de: '13', zh: '13', en: '13' }],
      answer: 0
    },
    {
      type: 'explain',
      sim: { teil: 'puzzle', n: 13, t: 1 },
      text: {
        de: '8 · 21 = 168, wieder nur **1** daneben. Je größer das Quadrat, desto dünner verteilt sich dieses eine Kästchen und desto schwerer sieht man es.\n\n**Was du daraus lernst:** Eine Zeichnung hilft beim Finden, aber sie **beweist** nichts. Dass drei Punkte auf einer Geraden liegen oder zwei Strecken gleich lang sind, musst du begründen.',
        zh: '8 × 21 = 168，又只差 **1**。正方形越大，这一格就摊得越薄，也就越难看出来。\n\n**由此学到：** 图能帮助发现，但不能**证明**。三点是否共线、两条线段是否相等，都必须说明理由。',
        en: '8 · 21 = 168, again only **1** off. The larger the square, the more thinly this one square is spread and the harder it is to see.\n\n**What you learn from this:** a drawing helps with finding, but it **proves** nothing. That three points lie on a line or two segments are equally long has to be justified.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Liegen die Punkte (0|0), (5|2) und (13|5) auf einer Geraden?',
            zh: '点 (0, 0)、(5, 2) 和 (13, 5) 在同一条直线上吗？',
            en: 'Do the points (0, 0), (5, 2) and (13, 5) lie on a straight line?'
          },
          options: [
            { de: 'ja', zh: '在', en: 'yes' },
            { de: 'Das sieht man nur in einer genauen Zeichnung.', zh: '只有画得很准才看得出。', en: 'You only see that in an accurate drawing.' },
            { de: 'nein', zh: '不在', en: 'no' }
          ],
          answer: 2,
          explain: { de: '2 : 5 = 0,4, aber 5 : 13 ≈ 0,385.', zh: '2 ÷ 5 = 0.4，而 5 ÷ 13 ≈ 0.385。', en: '2 : 5 = 0.4, but 5 : 13 ≈ 0.385.' }
        },
        {
          q: { de: 'Was ist größer: 5/13 oder 3/8?', zh: '5/13 和 3/8 哪个大？', en: 'Which is larger: 5/13 or 3/8?' },
          options: [{ de: '3/8', zh: '3/8', en: '3/8' }, { de: '5/13', zh: '5/13', en: '5/13' }, { de: 'gleich groß', zh: '一样大', en: 'equal' }],
          answer: 1,
          explain: { de: '5 · 8 = 40 ist mehr als 3 · 13 = 39.', zh: '5 × 8 = 40 大于 3 × 13 = 39。', en: '5 · 8 = 40 is more than 3 · 13 = 39.' }
        },
        {
          q: {
            de: 'Ein 21 × 21-Quadrat wird genauso zerlegt und als 13 × 34-Rechteck gelegt. Was passiert?',
            zh: '21 × 21 的正方形同样剪开，拼成 13 × 34 的长方形。会怎样？',
            en: 'A 21 × 21 square is cut in the same way and laid as a 13 × 34 rectangle. What happens?'
          },
          options: [
            { de: 'Es bleibt ein Spalt von 1 Kästchen.', zh: '留下 1 格的缝。', en: 'A gap of 1 square remains.' },
            { de: 'Die Teile überlappen sich um 1 Kästchen.', zh: '拼块重叠 1 格。', en: 'The pieces overlap by 1 square.' },
            { de: 'Es passt genau.', zh: '正好吻合。', en: 'It fits exactly.' }
          ],
          answer: 0,
          explain: { de: '21 · 21 = 441, 13 · 34 = 442.', zh: '21 × 21 = 441，13 × 34 = 442。', en: '21 · 21 = 441, 13 · 34 = 442.' }
        },
        {
          q: {
            de: 'In einer Wettbewerbsaufgabe sieht ein Winkel in der Skizze rechtwinklig aus. Was darfst du?',
            zh: '竞赛题的草图里有个角看起来是直角。你可以怎么做？',
            en: 'In a competition problem an angle in the sketch looks like a right angle. What are you allowed to do?'
          },
          options: [
            { de: '90° benutzen, man sieht es ja', zh: '直接用 90°，反正看得出来', en: 'use 90°, as you can see it' },
            { de: 'mit dem Geodreieck messen und das als Beweis nehmen', zh: '用量角器量一下作为证明', en: 'measure it with a protractor and take that as a proof' },
            { de: 'vermuten, dass er 90° ist, und das dann beweisen', zh: '猜它是 90°，然后加以证明', en: 'conjecture that it is 90° and then prove it' }
          ],
          answer: 2,
          explain: { de: 'Messen kann 90° nicht von 89,9° unterscheiden.', zh: '测量分不清 90° 和 89.9°。', en: 'Measuring cannot tell 90° from 89.9°.' }
        }
      ]
    }
  ]
});
