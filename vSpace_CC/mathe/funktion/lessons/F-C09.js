/* F-C09 · Parabeln verschieben und strecken: der Draht und die Ringe / 平移和伸缩抛物线：铁丝与圆环 / Shifting and stretching parabolas: the wire and the rings */
Lab.lesson({
  id: 'F-C09',
  requires: [{ src: 'sims/funk3d.js', module: true }],
  sim: () => Sims.funk3d({ mode: 'parabel' }),
  steps: [
    {
      type: 'explain',
      sim: { a: 1, d: 0, e: 0, ringe: 0, reset: true, locked: ['a', 'd'] },
      text: {
        de: 'Der blaue Draht hat die Form der Normalparabel y = x². Ihr tiefster Punkt heißt [[scheitelpunkt]]. Er ist rot markiert und liegt hier im [[ursprung]].\n\nMit dem Regler e kommt eine Zahl dazu: y = x² + e. Probiere aus, was mit dem Draht passiert.',
        zh: '蓝色铁丝的形状是标准抛物线 y = x²。它的最低点叫[[scheitelpunkt]]，用红色标出，这里在[[ursprung]]。\n\n用滑块 e 加上一个数：y = x² + e。试一试铁丝会怎样。',
        en: 'The blue wire has the shape of the standard parabola y = x². Its lowest point is called the [[scheitelpunkt]]. It is marked in red and lies at the [[ursprung]] here.\n\nThe slider e adds a number: y = x² + e. Try out what happens to the wire.'
      }
    },
    {
      type: 'predict',
      sim: { a: 1, d: 0, e: 0, ringe: 0, hide: true, locked: ['a', 'd', 'e'] },
      text: {
        de: 'Jetzt steht die Zahl in der Klammer: y = (x − 3)². Wo liegt die Parabel?',
        zh: '现在这个数在括号里：y = (x − 3)²。抛物线在哪里？',
        en: 'Now the number is inside the brackets: y = (x − 3)². Where is the parabola?'
      },
      options: [
        { de: '3 nach links verschoben, wegen des Minuszeichens', zh: '向左平移 3，因为是减号', en: 'shifted 3 to the left, because of the minus sign' },
        { de: '3 nach rechts verschoben', zh: '向右平移 3', en: 'shifted 3 to the right' },
        { de: '3 nach unten verschoben', zh: '向下平移 3', en: 'shifted 3 down' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { a: 1, d: 0, e: 0, ringe: 0, locked: ['a'] },
      text: {
        de: 'Stelle zuerst y = (x − 3)² ein. Stelle danach y = (x + 1)² − 2 ein.',
        zh: '先调出 y = (x − 3)²，再调出 y = (x + 1)² − 2。',
        en: 'First set y = (x − 3)². Then set y = (x + 1)² − 2.'
      },
      goal: s => s.seen.includes('p:1:3:0') && s.seen.includes('p:1:-1:-2'),
      done: {
        de: '(x − 3)² ist null bei x = 3, dort liegt der Scheitel: nach **rechts**. (x + 1)² ist null bei x = −1: nach **links**.\n\nDer Scheitel von y = (x − d)² + e liegt bei (d | e). Diese Schreibweise heißt Scheitelpunktform.',
        zh: '(x − 3)² 在 x = 3 时为零，顶点就在那里：向**右**。(x + 1)² 在 x = −1 时为零：向**左**。\n\ny = (x − d)² + e 的顶点在 (d | e)。这种写法叫顶点式。',
        en: '(x − 3)² is zero at x = 3, and that is where the vertex lies: to the **right**. (x + 1)² is zero at x = −1: to the **left**.\n\nThe vertex of y = (x − d)² + e lies at (d | e). This way of writing it is called the vertex form.'
      }
    },
    {
      type: 'predict',
      sim: { a: 1, d: 2, e: 0, ringe: 0, hide: true, locked: ['a', 'd', 'e'] },
      text: {
        de: 'Ein Faktor kommt davor: y = −0,5 · (x − 2)². Wie sieht diese Parabel aus, verglichen mit y = (x − 2)²?',
        zh: '前面加一个因子：y = −0.5 · (x − 2)²。与 y = (x − 2)² 相比，这条抛物线是什么样子？',
        en: 'A factor is put in front: y = −0.5 · (x − 2)². What does this parabola look like compared with y = (x − 2)²?'
      },
      options: [
        { de: 'nach unten geöffnet und breiter', zh: '开口向下，而且更宽', en: 'opens downwards and is wider' },
        { de: 'nach unten geöffnet und schmaler', zh: '开口向下，而且更窄', en: 'opens downwards and is narrower' },
        { de: 'nach oben geöffnet, aber um 0,5 tiefer', zh: '开口向上，但低了 0.5', en: 'opens upwards but 0.5 lower' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { a: 1, d: 0, e: 0, ringe: 1, locked: [] },
      text: {
        de: 'Biege und verschiebe den Draht so, dass er durch alle drei Ringe geht. Tipp: Beginne mit dem Scheitel.',
        zh: '弯曲并移动铁丝，让它穿过三个圆环。提示：先从顶点开始。',
        en: 'Bend and move the wire so that it passes through all three rings. Hint: begin with the vertex.'
      },
      goal: s => s.a === -0.5 && s.d === 2 && s.e === 3,
      done: {
        de: 'y = −0,5 · (x − 2)² + 3. Der mittlere Ring bei (2 | 3) ist der Scheitel. Vom Scheitel 2 nach rechts geht es 2 nach unten. Die Normalparabel würde sich dort um 4 ändern, also ist a = −2/4 = −0,5.',
        zh: 'y = −0.5 · (x − 2)² + 3。中间的圆环 (2 | 3) 就是顶点。从顶点向右走 2，要下降 2。标准抛物线在那里变化 4，所以 a = −2/4 = −0.5。',
        en: 'y = −0.5 · (x − 2)² + 3. The middle ring at (2 | 3) is the vertex. Going 2 to the right from the vertex, the wire drops by 2. The standard parabola would change by 4 there, so a = −2/4 = −0.5.'
      }
    },
    {
      type: 'task',
      sim: { a: 1, d: 0, e: 0, ringe: 2, locked: [] },
      text: { de: 'Neue Ringe! Finde auch hier die passende Gleichung.', zh: '新的圆环！也找出合适的方程。', en: 'New rings! Find the right equation here too.' },
      goal: s => s.a === 1 && s.d === 1 && s.e === -2,
      done: {
        de: 'y = (x − 1)² − 2. Der Scheitel ist (1 | −2). Von dort 2 nach rechts und 4 nach oben: genau wie bei der Normalparabel, also a = 1.',
        zh: 'y = (x − 1)² − 2。顶点是 (1 | −2)。从那里向右 2、向上 4：和标准抛物线一样，所以 a = 1。',
        en: 'y = (x − 1)² − 2. The vertex is (1 | −2). From there 2 to the right and 4 up: exactly as for the standard parabola, so a = 1.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welchen Scheitel hat y = 3 · (x + 4)² − 1?', zh: 'y = 3 · (x + 4)² − 1 的顶点是什么？', en: 'What is the vertex of y = 3 · (x + 4)² − 1?' },
          options: [{ de: '(4 | −1)', zh: '(4 | −1)', en: '(4 | −1)' }, { de: '(−4 | −1)', zh: '(−4 | −1)', en: '(−4 | −1)' }, { de: '(3 | −1)', zh: '(3 | −1)', en: '(3 | −1)' }],
          answer: 1,
          explain: { de: 'Die Klammer wird bei x = −4 null.', zh: 'x = −4 时括号为零。', en: 'The bracket is zero at x = −4.' }
        },
        {
          q: { de: 'Welche Parabel ist am schmalsten?', zh: '哪条抛物线最窄？', en: 'Which parabola is narrowest?' },
          options: [
            { de: 'y = 0,5x²', zh: 'y = 0.5x²', en: 'y = 0.5x²' },
            { de: 'y = x² + 7', zh: 'y = x² + 7', en: 'y = x² + 7' },
            { de: 'y = −3x²', zh: 'y = −3x²', en: 'y = −3x²' }
          ],
          answer: 2,
          explain: {
            de: 'Entscheidend ist die Größe von a ohne Vorzeichen: 3 ist die größte. +7 verschiebt nur.',
            zh: '关键是 a 的大小，不看符号：3 最大。+7 只是平移。',
            en: 'What matters is the size of a without its sign: 3 is the largest. +7 only shifts.'
          }
        },
        {
          q: {
            de: 'Eine Parabel hat den Scheitel (1 | 2) und geht durch (3 | 10). Wie groß ist a?',
            zh: '抛物线的顶点是 (1 | 2)，并经过 (3 | 10)。a 等于多少？',
            en: 'A parabola has the vertex (1 | 2) and passes through (3 | 10). What is a?'
          },
          options: [{ de: '2', zh: '2', en: '2' }, { de: '4', zh: '4', en: '4' }, { de: '5', zh: '5', en: '5' }],
          answer: 0,
          explain: { de: '10 = a · (3 − 1)² + 2, also 8 = 4a und a = 2.', zh: '10 = a · (3 − 1)² + 2，所以 8 = 4a，a = 2。', en: '10 = a · (3 − 1)² + 2, so 8 = 4a and a = 2.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { a: -1, d: 1, e: 3, ringe: 0, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Scheitelpunktform: y = a · (x − d)² + e mit dem [[scheitelpunkt]] (d | e).</li><li>d verschiebt nach rechts (bei negativem d nach links), e nach oben oder unten.</li><li>a > 0: nach oben geöffnet, a < 0: nach unten.</li><li>Ist a (ohne Vorzeichen) größer als 1, wird die Parabel schmaler, unter 1 breiter.</li></ul>',
        zh: '**小结**\n\n<ul><li>顶点式：y = a · (x − d)² + e，[[scheitelpunkt]]是 (d | e)。</li><li>d 使图像向右移动（d 为负时向左），e 使图像向上或向下移动。</li><li>a > 0：开口向上；a < 0：开口向下。</li><li>不看符号，a 大于 1 时抛物线变窄，小于 1 时变宽。</li></ul>',
        en: '**Summary**\n\n<ul><li>Vertex form: y = a · (x − d)² + e with the [[scheitelpunkt]] (d | e).</li><li>d shifts to the right (to the left if d is negative), e up or down.</li><li>a > 0: opens upwards, a < 0: downwards.</li><li>If a (without its sign) is greater than 1, the parabola gets narrower, below 1 wider.</li></ul>'
      }
    }
  ]
});
