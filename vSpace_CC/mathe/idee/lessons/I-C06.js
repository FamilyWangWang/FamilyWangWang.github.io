/* I-C06 · Der Menger-Schwamm / 门格海绵 / The Menger sponge */
Lab.lesson({
  id: 'I-C06',
  requires: [{ src: 'sims/menger3d.js', module: true }],
  sim: () => Sims.menger3d({ n: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { n: 0, area: false, reset: true, locked: ['n', 'area'] },
      text: {
        de: 'Ein Würfel mit Kantenlänge 1 wird wie ein Zauberwürfel in 3 × 3 × 3 = 27 kleine Würfel zerlegt. Dann nimmt man den Würfel in der Mitte heraus und dazu den mittleren Würfel jeder der 6 Seitenflächen – so entsteht ein Tunnel durch jede Richtung.\n\nDiese Regel wendet man dann auf **jeden** übrig gebliebenen Würfel wieder an, und dann wieder, ohne Ende. Was dabei herauskommt, heißt Menger-Schwamm.',
        zh: '把棱长为 1 的正方体像魔方一样切成 3 × 3 × 3 = 27 个小正方体。然后拿掉正中间的那个，再拿掉 6 个面各自中间的那个——这样每个方向都打通了一条隧道。\n\n接着对**每一个**剩下的小正方体再用同样的规则，然后再来，没有尽头。最后得到的东西叫门格海绵。',
        en: 'A cube of edge 1 is cut, like a Rubik’s cube, into 3 × 3 × 3 = 27 small cubes. Then the cube in the middle is taken out, and also the middle cube of each of the 6 faces – this makes a tunnel through every direction.\n\nThe same rule is then applied to **every** remaining cube again, and again, without end. What comes out is called the Menger sponge.'
      }
    },
    {
      type: 'predict',
      sim: { n: 0, locked: ['n', 'area'] },
      text: {
        de: 'Wie viele kleine Würfel bleiben nach dem ersten Schritt übrig?',
        zh: '第一步之后还剩多少个小正方体？',
        en: 'How many small cubes are left after the first step?'
      },
      options: [
        { de: '21', zh: '21', en: '21' },
        { de: '20', zh: '20', en: '20' },
        { de: '18', zh: '18', en: '18' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { n: 0, locked: ['area'] },
      text: {
        de: 'Führe den ersten Schritt aus und schau, welche Würfel verschwinden.',
        zh: '做第一步，看看哪些小正方体消失了。',
        en: 'Carry out the first step and watch which cubes disappear.'
      },
      goal: s => s.seen.includes('level-1'),
      done: {
        de: '27 − 1 − 6 = **20** Würfel bleiben. Jeder hat das Volumen 1/27, zusammen also 20/27 ≈ 0,74.',
        zh: '27 − 1 − 6 = **20** 个小正方体留了下来。每个的体积是 1/27，合起来是 20/27 ≈ 0.74。',
        en: '27 − 1 − 6 = **20** cubes remain. Each has volume 1/27, so together 20/27 ≈ 0.74.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['area'] },
      text: {
        de: 'Mache weiter bis Stufe 3. Auf Stufe 3 besteht der Schwamm schon aus 8000 Würfeln – drehe ihn und schau durch die Tunnel.',
        zh: '继续做到第 3 步。第 3 步时海绵已经由 8000 个小正方体组成——转一转，从隧道里看过去。',
        en: 'Carry on up to level 3. At level 3 the sponge is already made of 8000 cubes – turn it and look through the tunnels.'
      },
      goal: s => s.seen.includes('level-3'),
      done: {
        de: 'Bei jedem Schritt bleiben 20 von 27 Teilen: Das Volumen wird jedes Mal mit 20/27 multipliziert – 1; 0,74; 0,55; 0,41 … Macht man unendlich oft weiter, geht das Volumen gegen **0** (siehe [[grenzwert]]).',
        zh: '每一步都留下 27 份中的 20 份：体积每次乘以 20/27——1、0.74、0.55、0.41……无限做下去，体积趋近于 **0**（见[[grenzwert]]）。',
        en: 'At each step 20 of 27 parts remain: the volume is multiplied by 20/27 every time – 1, 0.74, 0.55, 0.41 … Carrying on forever, the volume tends to **0** (see [[grenzwert]]).'
      }
    },
    {
      type: 'predict',
      sim: { n: 3, area: false, locked: ['n', 'area'] },
      text: {
        de: 'Das Volumen verschwindet. Was passiert mit der **Oberfläche**, wenn man unendlich oft weitermacht?',
        zh: '体积消失了。如果无限做下去，**表面积**会怎样？',
        en: 'The volume disappears. What happens to the **surface area** if you carry on forever?'
      },
      options: [
        { de: 'Sie geht auch gegen 0.', zh: '它也趋近于 0。', en: 'It also tends to 0.' },
        { de: 'Sie nähert sich einem festen Wert.', zh: '它趋近于一个固定的值。', en: 'It approaches a fixed value.' },
        { de: 'Sie wird größer als jede Zahl.', zh: '它会比任何数都大。', en: 'It becomes larger than any number.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { n: 0, area: false, locked: [] },
      text: {
        de: 'Schalte die Oberfläche ein und gehe die Stufen bis 3 durch. Jeder herausgenommene Würfel lässt in seinem Loch neue Wände zurück.',
        zh: '打开表面积显示，把各步一直走到第 3 步。每拿掉一个小正方体，它留下的洞里就多出了新的墙面。',
        en: 'Switch on the surface area and go through the levels up to 3. Every cube taken out leaves new walls in its hole.'
      },
      goal: s => s.seen.includes('area-3'),
      done: {
        de: 'Die Oberfläche wächst: 6; 8; 13,0; 24,8 … Der Faktor pro Schritt wächst dabei (1,33; 1,63; 1,90 …) und nähert sich 20/9 ≈ 2,2: Es entstehen 20 Würfel mit je 1/9 der Fläche, nur die Klebeflächen zwischen ihnen zählen nicht mit. Also wächst sie über jede Grenze. Der Menger-Schwamm hat am Ende **Volumen 0, aber unendlich große Oberfläche**.',
        zh: '表面积在增长：6、8、13.0、24.8……每一步的倍数也在变大（1.33、1.63、1.90……），并趋近 20/9 ≈ 2.2：会出现 20 个小正方体，每个的面积是原来的 1/9，只是它们之间贴在一起的面不算。所以它会超过任何界限。门格海绵最终**体积为 0，表面积却无穷大**。',
        en: 'The surface grows: 6, 8, 13.0, 24.8 … The factor per step grows too (1.33, 1.63, 1.90 …) and approaches 20/9 ≈ 2.2: 20 cubes appear, each with 1/9 of the area, only the faces glued together between them do not count. So it grows beyond every bound. In the end the Menger sponge has **volume 0 but infinite surface area**.'
      }
    },
    {
      type: 'explain',
      sim: { n: 2, area: true, locked: [] },
      text: {
        de: 'Ist der Schwamm noch ein Körper (3D) oder schon eine Fläche (2D)? Weder noch – er ist ein [[fraktal]].\n\nVerkleinert man eine Strecke auf 1/3, braucht man 3 = 3¹ Stücke für das Ganze, bei einem Quadrat 9 = 3², bei einem Würfel 27 = 3³. Der Exponent ist die Dimension. Der Schwamm besteht aus **20** verkleinerten Kopien von sich selbst: 3ᴰ = 20 ergibt D ≈ 2,73. Seine Dimension liegt zwischen der einer Fläche und der eines Körpers.',
        zh: '这块海绵还是立体（3 维）吗？还是已经变成面（2 维）了？都不是——它是[[fraktal]]。\n\n把线段缩小到 1/3，需要 3 = 3¹ 段才能拼回整体；正方形需要 9 = 3² 块；正方体需要 27 = 3³ 块。指数就是维数。海绵由它自己的 **20** 个缩小副本组成：3ᴰ = 20，得到 D ≈ 2.73。它的维数介于面和立体之间。',
        en: 'Is the sponge still a solid (3D) or already a surface (2D)? Neither – it is a [[fraktal]].\n\nShrink a segment to 1/3 and you need 3 = 3¹ pieces for the whole; for a square 9 = 3², for a cube 27 = 3³. The exponent is the dimension. The sponge consists of **20** shrunken copies of itself: 3ᴰ = 20 gives D ≈ 2.73. Its dimension lies between that of a surface and that of a solid.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Aus wie vielen Würfeln besteht der Schwamm auf Stufe 4?', zh: '第 4 步时海绵由多少个小正方体组成？', en: 'How many cubes make up the sponge at level 4?' },
          options: [{ de: '80', zh: '80', en: '80' }, { de: '8000', zh: '8000', en: '8000' }, { de: '160 000', zh: '160 000', en: '160,000' }],
          answer: 2,
          explain: { de: 'Jeder Würfel wird zu 20 Würfeln: 20⁴ = 160 000.', zh: '每个小正方体变成 20 个：20⁴ = 160 000。', en: 'Each cube turns into 20 cubes: 20⁴ = 160,000.' }
        },
        {
          q: { de: 'Womit wird das Volumen bei jedem Schritt multipliziert?', zh: '每一步体积乘以多少？', en: 'By what is the volume multiplied at each step?' },
          options: [{ de: '7/27', zh: '7/27', en: '7/27' }, { de: '20/27', zh: '20/27', en: '20/27' }, { de: '1/20', zh: '1/20', en: '1/20' }],
          answer: 1,
          explain: { de: 'Von 27 gleich großen Teilen bleiben 20.', zh: '27 个一样大的部分中留下 20 个。', en: '20 of 27 equal parts remain.' }
        },
        {
          q: { de: 'Zwischen welchen Zahlen liegt die Dimension des Menger-Schwamms?', zh: '门格海绵的维数介于哪两个数之间？', en: 'Between which numbers does the dimension of the Menger sponge lie?' },
          options: [{ de: 'zwischen 1 und 2', zh: '1 和 2 之间', en: 'between 1 and 2' }, { de: 'zwischen 2 und 3', zh: '2 和 3 之间', en: 'between 2 and 3' }, { de: 'zwischen 3 und 4', zh: '3 和 4 之间', en: 'between 3 and 4' }],
          answer: 1,
          explain: { de: '3² = 9 < 20 < 27 = 3³, also liegt D mit 3ᴰ = 20 zwischen 2 und 3 (D ≈ 2,73).', zh: '3² = 9 < 20 < 27 = 3³，所以满足 3ᴰ = 20 的 D 在 2 和 3 之间（D ≈ 2.73）。', en: '3² = 9 < 20 < 27 = 3³, so D with 3ᴰ = 20 lies between 2 and 3 (D ≈ 2.73).' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { n: 3, area: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Regel: in 27 Teile zerlegen, 7 herausnehmen, mit jedem Rest wiederholen.</li><li>Stufe n: 20ⁿ Würfel, Volumen (20/27)ⁿ → 0.</li><li>Die Oberfläche wächst bei jedem Schritt, der Faktor nähert sich 20/9 → unendlich.</li><li>Der Schwamm ist ein [[fraktal]] mit Dimension D ≈ 2,73 (3ᴰ = 20).</li></ul>',
        zh: '**小结**\n\n<ul><li>规则：切成 27 份，拿掉 7 份，对剩下的每一份重复。</li><li>第 n 步：20ⁿ 个小正方体，体积 (20/27)ⁿ → 0。</li><li>表面积每步都增大，倍数趋近 20/9 → 无穷大。</li><li>海绵是维数 D ≈ 2.73（3ᴰ = 20）的[[fraktal]]。</li></ul>',
        en: '**Summary**\n\n<ul><li>Rule: cut into 27 parts, take out 7, repeat with every remaining one.</li><li>Level n: 20ⁿ cubes, volume (20/27)ⁿ → 0.</li><li>The surface grows at every step, the factor approaches 20/9 → infinity.</li><li>The sponge is a [[fraktal]] of dimension D ≈ 2.73 (3ᴰ = 20).</li></ul>'
      }
    }
  ]
});
