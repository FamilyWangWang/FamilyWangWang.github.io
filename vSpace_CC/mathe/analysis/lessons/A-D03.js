/* A-D03 · Flächen aus Streifen: Ober- und Untersumme / 用长条拼面积：上和与下和 / Areas from strips: upper and lower sums */
Lab.lesson({
  id: 'A-D03',
  requires: [{ src: 'sims/riemann3d.js', module: true }],
  sim: () => Sims.riemann3d({ n: 4, mode: 'lo' }),
  steps: [
    {
      type: 'explain',
      sim: { n: 4, mode: 'lo', reset: true, locked: ['n', 'mode', 'stack'] },
      text: {
        de: 'Wie groß ist die Fläche zwischen der Parabel f(x) = x² und der x-Achse, von x = 0 bis x = 3? Rechtecke und Dreiecke helfen hier nicht – der Rand ist krumm.\n\nAlso füllen wir die Fläche mit Holzklötzen gleicher Breite. Jeder Klotz ist so hoch wie f am **linken** Rand seines Streifens. Dann bleiben alle Klötze unter der Kurve. Ihre Gesamtfläche heißt **Untersumme U**. (Der erste Klotz hat die Höhe f(0) = 0 – er fehlt.)',
        zh: '抛物线 f(x) = x² 和 x 轴之间，从 x = 0 到 x = 3，面积有多大？长方形和三角形的公式在这里帮不上忙——边是弯的。\n\n所以我们用宽度相同的木块来填这块面积。每块木块的高度等于 f 在它那一条**左**端的值。这样所有木块都在曲线下面。它们的总面积叫作**下和 U**。（第一块的高度是 f(0) = 0——所以它不存在。）',
        en: 'How big is the area between the parabola f(x) = x² and the x-axis, from x = 0 to x = 3? Rectangles and triangles do not help here – the edge is curved.\n\nSo we fill the area with wooden blocks of equal width. Every block is as high as f at the **left** end of its strip. Then all blocks stay under the curve. Their total area is called the **lower sum L**. (The first block has the height f(0) = 0 – it is missing.)'
      }
    },
    {
      type: 'task',
      sim: { n: 4, mode: 'lo', locked: ['n', 'stack'] },
      text: {
        de: 'Schalte zwischen Untersumme und Obersumme um. Bei der **Obersumme O** ist jeder Klotz so hoch wie f am rechten Rand – die roten Kappen ragen über die Kurve.',
        zh: '在下和与上和之间切换。**上和 O** 中每块木块的高度等于 f 在右端的值——红色的小块会伸出曲线。',
        en: 'Switch between the lower sum and the upper sum. In the **upper sum U** every block is as high as f at the right end – the red caps stick out over the curve.'
      },
      goal: s => s.seen.includes('lo:4') && s.seen.includes('up:4'),
      done: {
        de: 'Mit 4 Streifen: U = 5,906 und O = 12,656. Die gesuchte Fläche A liegt dazwischen: **U ≤ A ≤ O**. Noch ist die Lücke O − U = 6,75 groß.',
        zh: '4 条时：U = 5.906，O = 12.656。要求的面积 A 在它们之间：**U ≤ A ≤ O**。现在两者之差 O − U = 6.75 还很大。',
        en: 'With 4 strips: L = 5.906 and U = 12.656. The area A we want lies in between: **L ≤ A ≤ U**. The gap U − L = 6.75 is still large.'
      }
    },
    {
      type: 'predict',
      sim: { n: 4, mode: 'up', locked: ['n', 'mode', 'stack'] },
      text: {
        de: 'Die Lücke zwischen Obersumme und Untersumme besteht genau aus den roten Kappen: O − U = 6,75. Was passiert mit dieser Lücke, wenn wir doppelt so viele Streifen nehmen (n = 8)?',
        zh: '上和与下和之差正好就是那些红色小块：O − U = 6.75。如果长条数加倍（n = 8），这个差会怎样？',
        en: 'The gap between the upper and the lower sum consists exactly of the red caps: U − L = 6.75. What happens to this gap if we take twice as many strips (n = 8)?'
      },
      options: [
        { de: 'Sie wird halb so groß.', zh: '变成原来的一半。', en: 'It becomes half as large.' },
        { de: 'Sie wird ein Viertel so groß.', zh: '变成原来的四分之一。', en: 'It becomes a quarter as large.' },
        { de: 'Sie bleibt gleich groß.', zh: '保持不变。', en: 'It stays the same.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { n: 4, mode: 'up', locked: ['mode'] },
      text: {
        de: 'Staple die roten Kappen – erst bei n = 4, dann bei n = 8. Schau dir den Turm an, der neben der Fläche entsteht.',
        zh: '把红色小块叠起来——先在 n = 4 时，再在 n = 8 时。看看面积旁边叠出的那根柱子。',
        en: 'Stack the red caps – first at n = 4, then at n = 8. Look at the tower that forms beside the area.'
      },
      goal: s => s.seen.includes('stack:4') && s.seen.includes('stack:8'),
      done: {
        de: 'Die Kappen passen genau übereinander: Jede reicht von f(linker Rand) bis f(rechter Rand), zusammen also von f(0) = 0 bis f(3) = 9. Der Turm ist eine Streifenbreite breit und 9 hoch:\n\n**O − U = 3/n · 9 = 27/n**\n\nn = 4: 6,75 · n = 8: 3,375. Doppelt so viele Streifen – halbe Lücke.',
        zh: '这些小块正好叠在一起：每一块从 f(左端) 到 f(右端)，合起来就是从 f(0) = 0 到 f(3) = 9。这根柱子宽一个长条，高 9：\n\n**O − U = 3/n · 9 = 27/n**\n\nn = 4：6.75 · n = 8：3.375。长条数加倍——差减半。',
        en: 'The caps fit exactly on top of each other: each reaches from f(left end) to f(right end), so together from f(0) = 0 to f(3) = 9. The tower is one strip wide and 9 high:\n\n**U − L = 3/n · 9 = 27/n**\n\nn = 4: 6.75 · n = 8: 3.375. Twice as many strips – half the gap.'
      }
    },
    {
      type: 'task',
      sim: { n: 8, mode: 'lo', locked: ['stack'] },
      text: {
        de: 'Nimm jetzt n = 64 Streifen und vergleiche Untersumme und Obersumme.',
        zh: '现在取 n = 64 条，比较下和与上和。',
        en: 'Now take n = 64 strips and compare the lower and the upper sum.'
      },
      goal: s => s.seen.includes('lo:64') && s.seen.includes('up:64'),
      done: {
        de: 'U = 8,790 und O = 9,212 – die Lücke ist nur noch 27/64 ≈ 0,42. Mit immer mehr Streifen wird sie beliebig klein, und beide Summen nähern sich derselben Zahl: **9**.',
        zh: 'U = 8.790，O = 9.212——差只剩 27/64 ≈ 0.42。长条越来越多，差可以任意小，两个和都趋近同一个数：**9**。',
        en: 'L = 8.790 and U = 9.212 – the gap is only 27/64 ≈ 0.42. With more and more strips it becomes as small as we like, and both sums approach the same number: **9**.'
      }
    },
    {
      type: 'explain',
      sim: { n: 64, mode: 'up', locked: [] },
      text: {
        de: 'Der gemeinsame [[grenzwert]] von Unter- und Obersumme ist die Fläche. Man nennt ihn das [[integral]] und schreibt\n\n**∫₀³ x² dx = 9**\n\nGelesen: „Integral von 0 bis 3 über x² dx“. Das Zeichen ∫ ist ein langgezogenes S – für **S**umme; dx erinnert an die schmalen Streifenbreiten.\n\nMit der Formel für 1² + 2² + … + n² (wie bei den Bauklötzen) lässt sich der Grenzwert genau ausrechnen. Für jede obere Grenze b gilt: **∫₀ᵇ x² dx = b³/3** – hier 3³/3 = 9.',
        zh: '下和与上和共同的[[grenzwert]]就是这块面积。它叫作[[integral]]，写作\n\n**∫₀³ x² dx = 9**\n\n读作“x² 从 0 到 3 的积分”。符号 ∫ 是一个拉长的 S——代表**求和**（Summe）；dx 让人想起那些很窄的长条宽度。\n\n用 1² + 2² + … + n² 的公式（就像搭积木那课）可以精确算出这个极限。对任意上限 b 都有：**∫₀ᵇ x² dx = b³/3**——这里 3³/3 = 9。',
        en: 'The common [[grenzwert]] of the lower and upper sums is the area. It is called the [[integral]] and written\n\n**∫₀³ x² dx = 9**\n\nRead: “the integral from 0 to 3 of x² dx”. The sign ∫ is a stretched S – for **s**um; dx reminds us of the narrow strip widths.\n\nWith the formula for 1² + 2² + … + n² (as with the building blocks) the limit can be calculated exactly. For every upper limit b: **∫₀ᵇ x² dx = b³/3** – here 3³/3 = 9.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Für f(x) = x² von 0 bis 3 nimmt man n = 100 Streifen. Wie groß ist O − U?', zh: '对 f(x) = x²，从 0 到 3，取 n = 100 条。O − U 是多少？', en: 'For f(x) = x² from 0 to 3 we take n = 100 strips. How big is U − L?' },
          options: [{ de: '0,27', zh: '0.27', en: '0.27' }, { de: '2,7', zh: '2.7', en: '2.7' }, { de: '0,027', zh: '0.027', en: '0.027' }],
          answer: 0,
          explain: { de: 'O − U = 27/n = 27/100 = 0,27 – der Turm aus Kappen ist 0,03 breit und 9 hoch.', zh: 'O − U = 27/n = 27/100 = 0.27——小块叠成的柱子宽 0.03，高 9。', en: 'U − L = 27/n = 27/100 = 0.27 – the tower of caps is 0.03 wide and 9 high.' }
        },
        {
          q: { de: 'f steigt von links nach rechts. Was gilt für die Fläche A unter f?', zh: 'f 从左到右递增。关于 f 下方的面积 A，哪一项正确？', en: 'f increases from left to right. What is true for the area A under f?' },
          options: [{ de: 'U ≤ A ≤ O', zh: 'U ≤ A ≤ O', en: 'L ≤ A ≤ U' }, { de: 'O ≤ A ≤ U', zh: 'O ≤ A ≤ U', en: 'U ≤ A ≤ L' }, { de: 'A ist immer genau (U + O) / 2.', zh: 'A 总是正好等于 (U + O) / 2。', en: 'A is always exactly (L + U) / 2.' }],
          answer: 0,
          explain: { de: 'Die Klötze der Untersumme liegen ganz unter der Kurve, die der Obersumme ragen darüber hinaus. Der Mittelwert ist nur eine Näherung: Bei n = 4 ist (U + O) / 2 ≈ 9,28, nicht 9.', zh: '下和的木块全在曲线下面，上和的木块伸出曲线。平均值只是近似：n = 4 时 (U + O) / 2 ≈ 9.28，不是 9。', en: 'The blocks of the lower sum lie completely under the curve, those of the upper sum stick out above it. The mean is only an approximation: at n = 4, (L + U) / 2 ≈ 9.28, not 9.' }
        },
        {
          q: { de: 'Wie groß ist ∫₀² x² dx?', zh: '∫₀² x² dx 等于多少？', en: 'What is ∫₀² x² dx?' },
          options: [{ de: '4', zh: '4', en: '4' }, { de: '8/3', zh: '8/3', en: '8/3' }, { de: '8', zh: '8', en: '8' }],
          answer: 1,
          explain: { de: '∫₀ᵇ x² dx = b³/3, also 2³/3 = 8/3 ≈ 2,67. Plausibel: Das ist ein Drittel des Rechtecks 2 × 4.', zh: '∫₀ᵇ x² dx = b³/3，所以是 2³/3 = 8/3 ≈ 2.67。合理吗？它正好是 2 × 4 长方形的三分之一。', en: '∫₀ᵇ x² dx = b³/3, so 2³/3 = 8/3 ≈ 2.67. Plausible: that is a third of the 2 × 4 rectangle.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { n: 16, mode: 'up', locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Eine krumm begrenzte Fläche wird mit Streifen gleicher Breite gefüllt.</li><li>Untersumme U: Klötze unter der Kurve. Obersumme O: Klötze über die Kurve hinaus. U ≤ A ≤ O.</li><li>Für x² auf [0; 3] stapeln sich die Kappen zu einem Turm: O − U = 27/n.</li><li>Für n → ∞ haben U und O denselben [[grenzwert]] – das [[integral]] ∫₀³ x² dx = 9.</li><li>Allgemein: ∫₀ᵇ x² dx = b³/3.</li></ul>',
        zh: '**小结**\n\n<ul><li>把弯曲边界围成的面积用宽度相同的长条填满。</li><li>下和 U：木块在曲线下面。上和 O：木块伸出曲线。U ≤ A ≤ O。</li><li>对 [0, 3] 上的 x²，红色小块叠成一根柱子：O − U = 27/n。</li><li>n → ∞ 时 U 和 O 有同一个[[grenzwert]]——[[integral]] ∫₀³ x² dx = 9。</li><li>一般地：∫₀ᵇ x² dx = b³/3。</li></ul>',
        en: '**Summary**\n\n<ul><li>An area with a curved edge is filled with strips of equal width.</li><li>Lower sum L: blocks under the curve. Upper sum U: blocks sticking out over the curve. L ≤ A ≤ U.</li><li>For x² on [0, 3] the caps stack into one tower: U − L = 27/n.</li><li>As n → ∞, L and U have the same [[grenzwert]] – the [[integral]] ∫₀³ x² dx = 9.</li><li>In general: ∫₀ᵇ x² dx = b³/3.</li></ul>'
      }
    }
  ]
});
