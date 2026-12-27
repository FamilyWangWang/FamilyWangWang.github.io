/* A-D28 · Die Kettenregel: Zahnräder / 链式法则：齿轮 / The chain rule: gears */
Lab.lesson({
  id: 'A-D28',
  requires: [{ src: 'sims/regel3d.js', module: true }],
  sim: () => Sims.regel3d({ mode: 'kette' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'zahn', a: 2, b: 3, w: 0, hide: true, reset: true, locked: ['a', 'b', 'w'] },
      text: {
        de: 'Drei Wellen: Du drehst an A. Das große Rad auf A treibt das kleine Rad auf B an, B dreht sich **2-mal** so schnell wie A. Auf B sitzt noch ein großes Rad. Es treibt C an, und C dreht sich **3-mal** so schnell wie B.\n\nDie Zahlen 2 und 3 sind Änderungsraten: Umdrehungen von B je Umdrehung von A, und Umdrehungen von C je Umdrehung von B. (Dass die Drehrichtung jedes Mal wechselt, lassen wir hier außer Acht.)',
        zh: '三根轴：你转动 A。A 上的大齿轮带动 B 上的小齿轮，B 的转速是 A 的 **2 倍**。B 上还有一个大齿轮，它带动 C，C 的转速是 B 的 **3 倍**。\n\n数字 2 和 3 就是变化率：A 每转一圈 B 转几圈，B 每转一圈 C 转几圈。（每次啮合转动方向会反过来，这里不考虑。）',
        en: 'Three shafts: you turn A. The large gear on A drives the small gear on B, so B turns **2 times** as fast as A. There is another large gear on B. It drives C, and C turns **3 times** as fast as B.\n\nThe numbers 2 and 3 are rates of change: turns of B per turn of A, and turns of C per turn of B. (We ignore that the direction of rotation reverses each time.)'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zahn', a: 2, b: 3, w: 0, hide: true, locked: ['a', 'b', 'w'] },
      text: { de: 'Du drehst A genau einmal herum. Wie oft dreht sich C?', zh: '你把 A 正好转一圈。C 转几圈？', en: 'You turn A exactly once. How many times does C turn?' },
      options: [
        { de: '3-mal', zh: '3 圈', en: '3 times' },
        { de: '5-mal (2 + 3)', zh: '5 圈（2 + 3）', en: '5 times (2 + 3)' },
        { de: '6-mal (2 · 3)', zh: '6 圈（2 · 3）', en: '6 times (2 · 3)' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'zahn', a: 2, b: 3, w: 0, locked: [] },
      text: {
        de: 'Drehe A einmal ganz herum. Stelle dann den Faktor A → B auf 3 und drehe wieder bis 1.',
        zh: '把 A 转满一圈。然后把 A → B 的倍数改成 3，再转到 1。',
        en: 'Turn A once all the way round. Then set the factor A → B to 3 and turn to 1 again.'
      },
      goal: s => s.seen.includes('z:2:3:1') && s.seen.includes('z:3:3:1'),
      done: {
        de: '2 · 3 = 6 Umdrehungen, dann 3 · 3 = 9. Hintereinander geschaltete Änderungsraten werden **multipliziert**.',
        zh: '2 · 3 = 6 圈，然后 3 · 3 = 9 圈。一个接一个的变化率要**相乘**。',
        en: '2 · 3 = 6 turns, then 3 · 3 = 9. Rates of change that act one after the other are **multiplied**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'skala', x: 1, dx: 0.5, locked: ['x', 'dx'] },
      text: {
        de: 'Bei Funktionen ist es genauso, nur ändern sich die Faktoren von Stelle zu Stelle. Drei Lineale zeigen eine [[verkettung]]:\n\n<span class="formula">u = x² + 1   und   y = u²/4</span>\n\nDie farbigen Klötze zeigen, wie aus einem Schritt Δx erst Δu und dann Δy wird. Das erste Lineal streckt den Schritt mit dem Faktor Δu/Δx, das zweite mit Δy/Δu.',
        zh: '函数也是这样，只不过倍数在每个位置都不同。三把尺子表示一个[[verkettung]]：\n\n<span class="formula">u = x² + 1   以及   y = u²/4</span>\n\n彩色小条显示一步 Δx 怎样先变成 Δu，再变成 Δy。第一次放大的倍数是 Δu/Δx，第二次是 Δy/Δu。',
        en: 'With functions it is the same, except that the factors change from place to place. Three rulers show a [[verkettung]]:\n\n<span class="formula">u = x² + 1   and   y = u²/4</span>\n\nThe coloured blocks show how a step Δx first becomes Δu and then Δy. The first stretch has the factor Δu/Δx, the second Δy/Δu.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'skala', x: 1.5, dx: 0.01, hide: true, locked: ['x', 'dx'] },
      text: {
        de: 'Bei x = 1,5 ist u = 3,25. Dort gilt du/dx = 2x = 3 und dy/du = u/2 = 1,625. Wie groß ist dy/dx?',
        zh: '在 x = 1.5 处 u = 3.25，du/dx = 2x = 3，dy/du = u/2 = 1.625。dy/dx 等于多少？',
        en: 'At x = 1.5, u = 3.25. There du/dx = 2x = 3 and dy/du = u/2 = 1.625. What is dy/dx?'
      },
      options: [{ de: '4,875', zh: '4.875', en: '4.875' }, { de: '4,625', zh: '4.625', en: '4.625' }, { de: '1,625', zh: '1.625', en: '1.625' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'skala', x: 1, dx: 0.5, locked: [] },
      text: {
        de: 'Verkleinere bei x = 1 den Schritt bis Δx = 0,01. Prüfe dann deine Vorhersage bei x = 1,5 mit Δx = 0,01.',
        zh: '在 x = 1 处把步长减小到 Δx = 0.01。然后在 x = 1.5、Δx = 0.01 处检验你的预测。',
        en: 'At x = 1 reduce the step to Δx = 0.01. Then check your prediction at x = 1.5 with Δx = 0.01.'
      },
      goal: s => s.seen.includes('s:1:0.01') && s.seen.includes('s:1.5:0.01'),
      done: {
        de: 'Bei x = 1: Faktoren 2,01 und 1,005, zusammen 2,02. Im Grenzwert 2 · 1 = **2**.\n\nBei x = 1,5: Faktoren 3,01 und 1,633, zusammen 4,914. Im Grenzwert 3 · 1,625 = **4,875**.',
        zh: 'x = 1 处：倍数是 2.01 和 1.005，合起来 2.02。取极限得 2 · 1 = **2**。\n\nx = 1.5 处：倍数是 3.01 和 1.633，合起来 4.914。取极限得 3 · 1.625 = **4.875**。',
        en: 'At x = 1: factors 2.01 and 1.005, together 2.02. In the limit 2 · 1 = **2**.\n\nAt x = 1.5: factors 3.01 and 1.633, together 4.914. In the limit 3 · 1.625 = **4.875**.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'skala', x: 1, dx: 0.1, locked: ['x'] },
      text: {
        de: 'Die [[kettenregel]] für h(x) = g(f(x)):\n\n<span class="formula">h′(x) = g′(f(x)) · f′(x)</span>\n\n„Äußere Ableitung mal innere Ableitung.“ Wichtig: Die äußere Ableitung wird an der Stelle u = f(x) genommen, nicht bei x.\n\nHier: h(x) = (x² + 1)²/4. Außen u²/4 mit Ableitung u/2, innen 2x. Also h′(x) = (x² + 1)/2 · 2x = x · (x² + 1).',
        zh: '对 h(x) = g(f(x))，[[kettenregel]]是：\n\n<span class="formula">h′(x) = g′(f(x)) · f′(x)</span>\n\n“外层导数乘内层导数。”要注意：外层导数取在 u = f(x) 处，而不是 x 处。\n\n这里 h(x) = (x² + 1)²/4。外层是 u²/4，导数 u/2；内层导数是 2x。所以 h′(x) = (x² + 1)/2 · 2x = x · (x² + 1)。',
        en: 'The [[kettenregel]] for h(x) = g(f(x)):\n\n<span class="formula">h′(x) = g′(f(x)) · f′(x)</span>\n\n"Outer derivative times inner derivative." Important: the outer derivative is taken at u = f(x), not at x.\n\nHere: h(x) = (x² + 1)²/4. Outside u²/4 with derivative u/2, inside 2x. So h′(x) = (x² + 1)/2 · 2x = x · (x² + 1).'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Leite h(x) = (3x + 1)⁵ ab.', zh: '求 h(x) = (3x + 1)⁵ 的导数。', en: 'Differentiate h(x) = (3x + 1)⁵.' },
          options: [
            { de: '5 · (3x + 1)⁴', zh: '5 · (3x + 1)⁴', en: '5 · (3x + 1)⁴' },
            { de: '15 · (3x + 1)⁴', zh: '15 · (3x + 1)⁴', en: '15 · (3x + 1)⁴' },
            { de: '5 · 3⁴', zh: '5 · 3⁴', en: '5 · 3⁴' }
          ],
          answer: 1,
          explain: { de: 'Außen 5u⁴, innen 3: zusammen 15 · (3x + 1)⁴.', zh: '外层 5u⁴，内层 3：合起来是 15 · (3x + 1)⁴。', en: 'Outside 5u⁴, inside 3: together 15 · (3x + 1)⁴.' }
        },
        {
          q: {
            de: 'Leite h(x) = sin(2x) ab. Benutze (sin u)′ = cos u.',
            zh: '求 h(x) = sin(2x) 的导数。已知 (sin u)′ = cos u。',
            en: 'Differentiate h(x) = sin(2x). Use (sin u)′ = cos u.'
          },
          options: [
            { de: '2 · cos(2x)', zh: '2 · cos(2x)', en: '2 · cos(2x)' },
            { de: 'cos(2x)', zh: 'cos(2x)', en: 'cos(2x)' },
            { de: '2 · cos x', zh: '2 · cos x', en: '2 · cos x' }
          ],
          answer: 0,
          explain: { de: 'Außen cos u mit u = 2x, innen 2.', zh: '外层 cos u，其中 u = 2x；内层导数 2。', en: 'Outside cos u with u = 2x, inside 2.' }
        },
        {
          q: {
            de: 'Ein Rad A treibt B an (Faktor 4), B treibt C an (Faktor 0,5). A dreht sich einmal. Wie oft dreht sich C?',
            zh: '齿轮 A 带动 B（倍数 4），B 带动 C（倍数 0.5）。A 转一圈，C 转几圈？',
            en: 'Gear A drives B (factor 4), B drives C (factor 0.5). A turns once. How many times does C turn?'
          },
          options: [{ de: '4,5-mal', zh: '4.5 圈', en: '4.5 times' }, { de: '2-mal', zh: '2 圈', en: 'twice' }, { de: '8-mal', zh: '8 圈', en: '8 times' }],
          answer: 1,
          explain: { de: '4 · 0,5 = 2.', zh: '4 · 0.5 = 2。', en: '4 · 0.5 = 2.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { teil: 'skala', x: 0.5, dx: 0.1, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Wirken Änderungen nacheinander, werden ihre Faktoren multipliziert.</li><li>[[kettenregel]]: (g(f(x)))′ = g′(f(x)) · f′(x).</li><li>Die äußere Ableitung nimmt man an der Stelle f(x).</li><li>Die innere Ableitung nicht vergessen!</li></ul>',
        zh: '**小结**\n\n<ul><li>变化先后发生时，各个倍数相乘。</li><li>[[kettenregel]]：(g(f(x)))′ = g′(f(x)) · f′(x)。</li><li>外层导数取在 f(x) 处。</li><li>不要忘记内层导数！</li></ul>',
        en: '**Summary**\n\n<ul><li>If changes act one after the other, their factors are multiplied.</li><li>[[kettenregel]]: (g(f(x)))′ = g′(f(x)) · f′(x).</li><li>The outer derivative is taken at the place f(x).</li><li>Do not forget the inner derivative!</li></ul>'
      }
    }
  ]
});
