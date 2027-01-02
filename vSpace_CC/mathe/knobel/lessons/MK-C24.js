/* MK-C24 · Das gefaltete Rechteck: Wie groß ist die doppelte Stelle? / 折过去的长方形：重叠部分多大？ / The folded rectangle: how large is the double part? */
Lab.lesson({
  id: 'MK-C24',
  requires: [{ src: 'sims/faltrecht3d.js', module: true }],
  sim: () => Sims.faltrecht3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'diagonal', a: 8, b: 4, f: 45 },
      text: {
        de: 'Ein Blatt Papier, **8 lang und 4 breit**, wird entlang der **Diagonale AC** gefaltet.\n\nDie Ecke B klappt nach oben und auf der anderen Seite wieder herunter. Ein Teil des Papiers liegt dann doppelt.',
        zh: '一张纸**长 8、宽 4**，沿**对角线 AC** 折。\n\n角 B 翻起来，再落到另一边。这时有一部分纸是双层的。',
        en: 'A sheet of paper, **8 long and 4 wide**, is folded along the **diagonal AC**.\n\nThe corner B flips up and comes down on the other side. Then part of the paper lies double.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'diagonal', a: 8, b: 4, f: 0, hide: true, locked: ['a', 'b', 'f'] },
      text: { de: 'Welche Form hat die Stelle, an der das Papier **doppelt** liegt?', zh: '**双层**的部分是什么形状？', en: 'What shape is the part where the paper lies **double**?' },
      options: [
        { de: 'ein rechtwinkliges Dreieck', zh: '直角三角形', en: 'a right-angled triangle' },
        { de: 'ein gleichschenkliges Dreieck', zh: '等腰三角形', en: 'an isosceles triangle' },
        { de: 'ein Viereck', zh: '四边形', en: 'a quadrilateral' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'diagonal', a: 8, b: 4, f: 0, reset: true, locked: ['a', 'b'] },
      text: { de: 'Falte ganz um, bis **180°**.', zh: '完全折过去，到 **180°**。', en: 'Fold right over, to **180°**.' },
      goal: s => s.seen.includes('o:8:4'),
      done: {
        de: 'Die Diagonale bildet mit AB und mit DC denselben Winkel. Beim Falten wird der Winkel bei A nach oben geklappt und bleibt gleich groß.\n\nAlso hat das Dreieck ASC bei A und C gleiche Winkel: **AS = SC**. Nach dem Falten steckt es in jeder solchen Aufgabe.',
        zh: '对角线与 AB、DC 成同样的角。折叠时，A 处的角翻上去，大小不变。\n\n所以三角形 ASC 在 A 和 C 处的角相等：**AS = SC**。每道这样的折叠题里都藏着它。',
        en: 'The diagonal forms the same angle with AB and with DC. When folding, the angle at A is flipped up and keeps its size.\n\nSo the triangle ASC has equal angles at A and C: **AS = SC**. After folding it is hidden in every problem of this kind.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'diagonal', a: 8, b: 4, f: 180 },
      text: {
        de: 'Wie lang ist AS? Nenne diese Länge **x**. Auf der Seite DC bleibt dann DS = 8 − x.\n\nIm kleinen rechtwinkligen Dreieck ASD gilt: 4² + (8 − x)² = x². Ausgerechnet: 16 + 64 − 16x = 0, also **x = 5**. Die doppelte Fläche ist ½ · 5 · 4 = **10**.',
        zh: 'AS 多长？设为 **x**。那么 DC 边上剩下 DS = 8 − x。\n\n在小直角三角形 ASD 中：4² + (8 − x)² = x²。算出来：16 + 64 − 16x = 0，所以 **x = 5**。重叠面积是 ½ × 5 × 4 = **10**。',
        en: 'How long is AS? Call this length **x**. Then DS = 8 − x remains on the side DC.\n\nIn the small right-angled triangle ASD: 4² + (8 − x)² = x². Worked out: 16 + 64 − 16x = 0, so **x = 5**. The double area is ½ · 5 · 4 = **10**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'diagonal', a: 16, b: 8, f: 180, hide: true, locked: ['a', 'b', 'f'] },
      text: {
        de: 'Das Blatt wird in beiden Richtungen **doppelt** so groß: 16 mal 8. Wie groß ist die doppelt liegende Fläche?',
        zh: '纸的长和宽都变成**两倍**：16 × 8。重叠面积是多少？',
        en: 'The sheet becomes **twice** as large in both directions: 16 by 8. How large is the double area?'
      },
      options: [{ de: '20', zh: '20', en: '20' }, { de: '80', zh: '80', en: '80' }, { de: '40', zh: '40', en: '40' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'diagonal', a: 8, b: 4, f: 180, reset: true },
      text: {
        de: 'Finde ein anderes Blatt, bei dem auch **x = 5** ist, und eines mit **x = 13**.',
        zh: '再找一张同样 **x = 5** 的纸，以及一张 **x = 13** 的纸。',
        en: 'Find another sheet for which **x = 5** too, and one with **x = 13**.'
      },
      goal: s => s.seen.includes('o:9:3') && s.seen.includes('o:18:12'),
      done: {
        de: '**9 × 3** und **18 × 12**.\n\nIm rechtwinkligen Dreieck ASD sind die Seiten b, a − x und x. Bei 9 × 3 sind es 3, 4, 5, bei 18 × 12 sind es 5, 12, 13. Jedes pythagoreische Tripel liefert zwei passende Blätter.',
        zh: '**9 × 3** 和 **18 × 12**。\n\n直角三角形 ASD 的边是 b、a − x、x。9 × 3 时是 3、4、5；18 × 12 时是 5、12、13。每组勾股数给出两张合适的纸。',
        en: '**9 × 3** and **18 × 12**.\n\nIn the right-angled triangle ASD the sides are b, a − x and x. For 9 × 3 they are 3, 4, 5, for 18 × 12 they are 5, 12, 13. Every Pythagorean triple gives two suitable sheets.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'ecke', a: 8, b: 4, f: 0, hide: true, locked: ['a', 'b', 'f'] },
      text: {
        de: 'Nun wird dasselbe Blatt 8 × 4 anders gefaltet: Ecke **C kommt genau auf A**. Wo liegt die Faltlinie?',
        zh: '同一张 8 × 4 的纸换一种折法：角 **C 正好落到 A**。折痕在哪里？',
        en: 'Now the same sheet 8 × 4 is folded differently: corner **C comes exactly onto A**. Where is the crease?'
      },
      options: [
        { de: 'auf der Mittelsenkrechten der Diagonale AC', zh: '在对角线 AC 的垂直平分线上', en: 'on the perpendicular bisector of the diagonal AC' },
        { de: 'auf der Diagonale BD', zh: '在对角线 BD 上', en: 'on the diagonal BD' },
        { de: 'parallel zu den kurzen Seiten durch die Mitte', zh: '过中点并平行于短边', en: 'parallel to the short sides through the middle' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'ecke', a: 8, b: 4, f: 0, reset: true },
      text: {
        de: 'Falte ganz um. Stelle danach das Blatt **16 × 12** ein und lies die Faltlinie PQ ab.',
        zh: '完全折过去。然后把纸调成 **16 × 12**，读出折痕 PQ 的长度。',
        en: 'Fold right over. Then set the sheet **16 × 12** and read off the crease PQ.'
      },
      goal: s => s.seen.includes('c:8:4') && s.seen.includes('c:16:12'),
      done: {
        de: 'Bei 8 × 4 ist AP wieder **5** und die doppelte Fläche wieder **10**, genau wie vorhin!\n\nBei 16 × 12 ist PQ = **15**. Aus der Ähnlichkeit folgt: PQ : Diagonale = b : a, also 20 · 12 : 16 = 15.',
        zh: '8 × 4 时，AP 又是 **5**，重叠面积又是 **10**，和刚才一模一样！\n\n16 × 12 时 PQ = **15**。由相似得 PQ : 对角线 = b : a，所以 20 × 12 ÷ 16 = 15。',
        en: 'For 8 × 4, AP is again **5** and the double area again **10**, just as before!\n\nFor 16 × 12, PQ = **15**. By similarity PQ : diagonal = b : a, so 20 · 12 : 16 = 15.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was bleibt beim Falten von Papier immer erhalten?', zh: '折纸时什么总是不变？', en: 'What is always preserved when folding paper?' },
          options: [
            { de: 'die Gesamtfläche, die man von oben sieht', zh: '从上面看到的总面积', en: 'the total area seen from above' },
            { de: 'Längen und Winkel im umgeklappten Teil', zh: '翻折部分的长度和角度', en: 'lengths and angles in the folded part' },
            { de: 'die Abstände zwischen allen Ecken des Blattes', zh: '纸的所有角之间的距离', en: 'the distances between all corners of the sheet' }
          ],
          answer: 1,
          explain: { de: 'Der umgeklappte Teil ist ein Spiegelbild.', zh: '翻折的部分是镜像。', en: 'The folded part is a mirror image.' }
        },
        {
          q: {
            de: 'Ein Blatt 9 × 3 wird entlang der Diagonale gefaltet. Wie groß ist die doppelte Fläche?',
            zh: '9 × 3 的纸沿对角线折。重叠面积是多少？',
            en: 'A sheet 9 × 3 is folded along the diagonal. How large is the double area?'
          },
          options: [{ de: '7,5', zh: '7.5', en: '7.5' }, { de: '13,5', zh: '13.5', en: '13.5' }, { de: '6', zh: '6', en: '6' }],
          answer: 0,
          explain: { de: 'x = 5, also ½ · 5 · 3.', zh: 'x = 5，所以 ½ × 5 × 3。', en: 'x = 5, so ½ · 5 · 3.' }
        },
        {
          q: {
            de: 'Ein **Quadrat** wird entlang seiner Diagonale gefaltet. Welcher Anteil liegt doppelt?',
            zh: '**正方形**沿对角线折，重叠部分占多少？',
            en: 'A **square** is folded along its diagonal. What fraction lies double?'
          },
          options: [{ de: 'ein Viertel', zh: '四分之一', en: 'a quarter' }, { de: 'ein Drittel', zh: '三分之一', en: 'a third' }, { de: 'die Hälfte', zh: '一半', en: 'a half' }],
          answer: 2,
          explain: {
            de: 'B fällt genau auf D. Die Formel sagt dasselbe: x = a.',
            zh: 'B 正好落在 D 上。公式也这样说：x = a。',
            en: 'B falls exactly onto D. The formula says the same: x = a.'
          }
        },
        {
          q: {
            de: 'Ein Punkt X wird beim Falten auf X′ abgebildet. Was ist die Faltlinie?',
            zh: '折叠时点 X 落到 X′。折痕是什么？',
            en: 'When folding, a point X lands on X′. What is the crease?'
          },
          options: [
            { de: 'die Strecke XX′', zh: '线段 XX′', en: 'the segment XX′' },
            { de: 'die Mittelsenkrechte von XX′', zh: 'XX′ 的垂直平分线', en: 'the perpendicular bisector of XX′' },
            { de: 'eine Parallele zu XX′', zh: 'XX′ 的平行线', en: 'a parallel to XX′' }
          ],
          answer: 1,
          explain: {
            de: 'Jeder Punkt der Faltlinie ist von X und X′ gleich weit entfernt.',
            zh: '折痕上每一点到 X 和 X′ 的距离相等。',
            en: 'Every point of the crease is equally far from X and X′.'
          }
        }
      ]
    }
  ]
});
