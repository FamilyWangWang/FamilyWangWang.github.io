/* I-B01 · Binomische Formeln zum Anfassen / 摸得着的完全平方公式 / Binomial formulas you can touch */
Lab.lesson({
  id: 'I-B01',
  requires: ['sims/binom.js', { src: 'sims/binom3d.js', module: true }],
  sim: () => Sims.binom3d({ mode: 'sq' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'sq', a: 3, b: 2, explode: 0, sort: 0, reset: true, locked: ['mode', 'a', 'b', 'explode', 'sort'] },
      text: {
        de: 'Viele lernen die [[binomische_formel]] als Regel zum Auswendiglernen:\n\n<span class="formula">(a + b)² = a² + 2ab + b²</span>\n\nDabei ist sie einfach ein Bild. Auf dem Tisch liegt ein Quadrat mit der Seitenlänge a + b (hier 3 + 2 = 5). Jede Seite ist bei a durchgeschnitten.',
        zh: '很多人把[[binomische_formel]]当成要背的规则：\n\n<span class="formula">(a + b)² = a² + 2ab + b²</span>\n\n其实它就是一幅图。桌上放着一个边长为 a + b（这里是 3 + 2 = 5）的正方形，每条边都在 a 处切开。',
        en: 'Many people learn the [[binomische_formel]] as a rule to memorise:\n\n<span class="formula">(a + b)² = a² + 2ab + b²</span>\n\nYet it is simply a picture. On the table lies a square with side a + b (here 3 + 2 = 5). Every side is cut at a.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Ein häufiger Fehler ist (a + b)² = a² + b². Für a = 3 und b = 2 wäre das 9 + 4 = 13. Wie viele kleine Einheitsquadrate hat das Quadrat wirklich?',
        zh: '一个常见的错误是 (a + b)² = a² + b²。a = 3、b = 2 时，那就是 9 + 4 = 13。这个正方形里实际上有多少个小单位正方形？',
        en: 'A common mistake is (a + b)² = a² + b². For a = 3 and b = 2 that would be 9 + 4 = 13. How many small unit squares does the square really have?'
      },
      options: [
        { de: '13', zh: '13', en: '13' },
        { de: '25', zh: '25', en: '25' },
        { de: '19', zh: '19', en: '19' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'a', 'b', 'sort'] },
      text: {
        de: 'Ziehe das Quadrat mit dem Regler auseinander und sieh dir die Teile an.',
        zh: '用滑块把正方形拉开，看看有哪几块。',
        en: 'Pull the square apart with the slider and look at the pieces.'
      },
      goal: s => s.seen.includes('explode-sq'),
      done: {
        de: 'Es sind **vier** Teile: das blaue Quadrat a² = 9, das rote Quadrat b² = 4 – und dazu **zwei** gelbe Rechtecke a · b = 6. Genau diese beiden fehlen bei „a² + b²“:\n\n<span class="formula">9 + 6 + 6 + 4 = 25 = 5²</span>',
        zh: '一共**四**块：蓝色正方形 a² = 9，红色正方形 b² = 4——还有**两**个黄色长方形 a · b = 6。"a² + b²"恰恰漏掉了这两块：\n\n<span class="formula">9 + 6 + 6 + 4 = 25 = 5²</span>',
        en: 'There are **four** pieces: the blue square a² = 9, the red square b² = 4 – and **two** yellow rectangles a · b = 6. Exactly these two are missing in “a² + b²”:\n\n<span class="formula">9 + 6 + 6 + 4 = 25 = 5²</span>'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'explode'] },
      text: {
        de: 'Lege die gleichen Teile nebeneinander. Setze das Quadrat danach wieder zusammen und probiere andere Werte für a und b – das Bild bleibt immer dasselbe.',
        zh: '把相同的块排在一起。然后重新拼回去，试试 a 和 b 取别的值——图的结构总是一样的。',
        en: 'Line up the equal pieces. Then put the square back together and try other values of a and b – the picture always stays the same.'
      },
      goal: s => s.seen.includes('sort-sq'),
      done: {
        de: 'Die beiden gelben Rechtecke sind gleich groß – deshalb steht in der Formel **2ab**. Das gilt für jede Wahl von a und b, nicht nur für 3 und 2.',
        zh: '两个黄色长方形一样大——所以公式里是 **2ab**。不管 a 和 b 取什么值都成立，不只是 3 和 2。',
        en: 'The two yellow rectangles are the same size – that is why the formula says **2ab**. This holds for any a and b, not only 3 and 2.'
      }
    },
    {
      type: 'predict',
      sim: { mode: 'cube', a: 3, b: 2, explode: 0, sort: 0, locked: ['mode', 'a', 'b', 'explode', 'sort'] },
      text: {
        de: 'Jetzt in 3D: ein Würfel mit der Kantenlänge a + b. Jede der drei Kantenrichtungen wird bei a geschnitten. In wie viele Teile zerfällt der Würfel?',
        zh: '现在到 3D：一个棱长为 a + b 的正方体，三个棱的方向都在 a 处切开。正方体会被分成几块？',
        en: 'Now in 3D: a cube with edge a + b. Each of the three edge directions is cut at a. Into how many pieces does the cube fall apart?'
      },
      options: [
        { de: '6', zh: '6', en: '6' },
        { de: '4', zh: '4', en: '4' },
        { de: '8', zh: '8', en: '8' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'a', 'b', 'sort'] },
      text: {
        de: 'Ziehe den Würfel auseinander und prüfe deine Vorhersage.',
        zh: '把正方体拉开，检验你的预测。',
        en: 'Pull the cube apart and check your prediction.'
      },
      goal: s => s.mode === 'cube' && s.seen.includes('explode-cube'),
      done: {
        de: 'Jeder Schnitt verdoppelt die Zahl der Teile: 2 · 2 · 2 = **8**. Ein blauer Würfel a³, ein roter Würfel b³ und dazwischen gelbe und grüne Quader.',
        zh: '每切一刀，块数就翻一倍：2 × 2 × 2 = **8**。一个蓝色正方体 a³，一个红色正方体 b³，中间还有黄色和绿色的长方体。',
        en: 'Every cut doubles the number of pieces: 2 · 2 · 2 = **8**. One blue cube a³, one red cube b³ and yellow and green cuboids in between.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Ein gelber Quader hat die Maße a × a × b (zwei Kanten a, eine Kante b). Wie viele solche Quader gibt es?',
        zh: '黄色长方体的尺寸是 a × a × b（两条棱是 a，一条棱是 b）。这样的长方体有几个？',
        en: 'A yellow cuboid measures a × a × b (two edges a, one edge b). How many such cuboids are there?'
      },
      options: [
        { de: '2', zh: '2', en: '2' },
        { de: '3', zh: '3', en: '3' },
        { de: '4', zh: '4', en: '4' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'explode', 'a', 'b'] },
      text: {
        de: 'Sortiere die acht Teile nach ihrer Form.',
        zh: '把八块按形状排好。',
        en: 'Sort the eight pieces by their shape.'
      },
      goal: s => s.mode === 'cube' && s.seen.includes('sort-cube'),
      done: {
        de: 'Die kurze Kante b kann in jede der drei Richtungen zeigen – also gibt es **drei** gelbe Quader a²b und ebenso **drei** grüne ab². Zusammen:\n\n<span class="formula">(a + b)³ = a³ + 3a²b + 3ab² + b³</span>\n\nMit a = 3, b = 2: 27 + 54 + 36 + 8 = 125 = 5³.',
        zh: '短棱 b 可以朝三个方向中的任意一个——所以有**三**个黄色长方体 a²b，同样也有**三**个绿色的 ab²。合起来：\n\n<span class="formula">(a + b)³ = a³ + 3a²b + 3ab² + b³</span>\n\na = 3、b = 2 时：27 + 54 + 36 + 8 = 125 = 5³。',
        en: 'The short edge b can point in any of the three directions – so there are **three** yellow cuboids a²b and likewise **three** green ones ab². Together:\n\n<span class="formula">(a + b)³ = a³ + 3a²b + 3ab² + b³</span>\n\nWith a = 3, b = 2: 27 + 54 + 36 + 8 = 125 = 5³.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'Die Zahlen vor den Teilen – **1, 2, 1** beim Quadrat und **1, 3, 3, 1** beim Würfel – zählen nur, auf wie viele Arten man die Kante b auf die Richtungen verteilen kann. Sie sind die Zeilen des Pascalschen Dreiecks.\n\nProbiere selbst andere Werte für a und b aus: Sortieren, Zählen, Probe.',
        zh: '每种块前面的系数——正方形的 **1、2、1** 和正方体的 **1、3、3、1**——数的只是把棱 b 分配到各个方向上有几种方式。它们正是杨辉三角（帕斯卡三角）的行。\n\n自己试试别的 a 和 b：排一排、数一数、验算一下。',
        en: 'The numbers in front of the pieces – **1, 2, 1** for the square and **1, 3, 3, 1** for the cube – only count in how many ways the edge b can be assigned to the directions. They are the rows of Pascal’s triangle.\n\nTry other values of a and b yourself: sort, count, check.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was ergibt (x + 4)²?', zh: '(x + 4)² 等于什么？', en: 'What is (x + 4)²?' },
          options: [{ de: 'x² + 16', zh: 'x² + 16', en: 'x² + 16' }, { de: 'x² + 4x + 16', zh: 'x² + 4x + 16', en: 'x² + 4x + 16' }, { de: 'x² + 8x + 16', zh: 'x² + 8x + 16', en: 'x² + 8x + 16' }],
          answer: 2,
          explain: { de: 'Quadrat x², Quadrat 4² = 16 und zwei Rechtecke x · 4: zusammen x² + 8x + 16. Bei x² + 4x + 16 fehlt ein Rechteck, bei x² + 16 fehlen beide.', zh: '正方形 x²、正方形 4² = 16，再加两个长方形 x · 4：合起来是 x² + 8x + 16。x² + 4x + 16 少了一个长方形，x² + 16 两个都少了。', en: 'Square x², square 4² = 16 and two rectangles x · 4: together x² + 8x + 16. x² + 4x + 16 is missing one rectangle, x² + 16 both.' }
        },
        {
          q: { de: 'Um wie viel ist (a + b)² größer als a² + b²?', zh: '(a + b)² 比 a² + b² 大多少？', en: 'By how much is (a + b)² larger than a² + b²?' },
          options: [{ de: 'um 2ab', zh: '大 2ab', en: 'by 2ab' }, { de: 'um ab', zh: '大 ab', en: 'by ab' }, { de: 'um gar nichts', zh: '一样大', en: 'not at all' }],
          answer: 0,
          explain: { de: 'Es sind genau die beiden Rechtecke a · b, die übrig bleiben, wenn man die zwei Quadrate wegnimmt.', zh: '拿走两个正方形后，剩下的正好是两个 a · b 的长方形。', en: 'It is exactly the two rectangles a · b that remain when you take away the two squares.' }
        },
        {
          q: { de: 'Wie viele Teile vom Typ a · b · b (grün) entstehen beim Würfel (a + b)³?', zh: '正方体 (a + b)³ 里有几块 a · b · b 型（绿色）的？', en: 'How many pieces of type a · b · b (green) does the cube (a + b)³ contain?' },
          options: [{ de: '1', zh: '1', en: '1' }, { de: '2', zh: '2', en: '2' }, { de: '3', zh: '3', en: '3' }],
          answer: 2,
          explain: { de: 'Die eine Kante a kann in jede der drei Richtungen zeigen – also 3 Teile, deshalb 3ab² in der Formel.', zh: '那一条棱 a 可以朝三个方向中的任意一个——所以有 3 块，公式里才是 3ab²。', en: 'The single edge a can point in any of the three directions – so 3 pieces, hence 3ab² in the formula.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { mode: 'cube', a: 3, b: 2, explode: 0, sort: 1, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>(a + b)² ist die Fläche eines Quadrats der Seite a + b: zwei Quadrate a², b² und **zwei** Rechtecke ab.</li><li>(a + b)³ ist das Volumen eines Würfels der Kante a + b: a³, b³, **drei** Quader a²b und **drei** Quader ab².</li><li>Die Vorzahlen 1, 2, 1 und 1, 3, 3, 1 zählen, auf wie viele Arten man b auf die Richtungen verteilen kann (Pascalsches Dreieck).</li><li>(a + b)² ≠ a² + b² – man sieht sofort, was fehlt.</li></ul>',
        zh: '**小结**\n\n<ul><li>(a + b)² 是边长 a + b 的正方形的面积：两个正方形 a²、b²，再加**两个**长方形 ab。</li><li>(a + b)³ 是棱长 a + b 的正方体的体积：a³、b³、**三个**长方体 a²b 和**三个**长方体 ab²。</li><li>系数 1、2、1 和 1、3、3、1 数的是把棱 b 分配到各个方向上有几种方式（杨辉三角）。</li><li>(a + b)² ≠ a² + b²——一眼就能看出少了什么。</li></ul>',
        en: '**Summary**\n\n<ul><li>(a + b)² is the area of a square with side a + b: two squares a², b² and **two** rectangles ab.</li><li>(a + b)³ is the volume of a cube with edge a + b: a³, b³, **three** cuboids a²b and **three** cuboids ab².</li><li>The coefficients 1, 2, 1 and 1, 3, 3, 1 count in how many ways b can be assigned to the directions (Pascal’s triangle).</li><li>(a + b)² ≠ a² + b² – you can see at once what is missing.</li></ul>'
      }
    }
  ]
});
