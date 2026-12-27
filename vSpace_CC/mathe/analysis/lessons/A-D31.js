/* A-D31 · Newton-Verfahren: Nullstellen mit Tangenten / 牛顿法：用切线找零点 / Newton’s method: zeros with tangents */
Lab.lesson({
  id: 'A-D31',
  requires: [{ src: 'sims/regel3d.js', module: true }],
  sim: () => Sims.regel3d({ mode: 'newton' }),
  steps: [
    {
      type: 'explain',
      sim: { fn: 'quad', x0: 3, n: 0, reset: true, locked: ['fn', 'x0'] },
      text: {
        de: 'Welche Zahl ergibt mit sich selbst multipliziert 2? Gesucht ist die positive [[nullstelle]] von f(x) = x² − 2, also √2.\n\nWir raten zuerst: x₀ = 3. Das ist zu groß. Statt weiter zu raten, legen wir am Graphen eine [[tangente]] an und rutschen auf ihr bis zur Achse. Dort steht die nächste Näherung.\n\nGeh schrittweise vor und sieh zu.',
        zh: '哪个数乘以自己等于 2？要找的是 f(x) = x² − 2 的正[[nullstelle]]，也就是 √2。\n\n我们先猜一个：x₀ = 3，太大了。接下来不再乱猜，而是在图像上作[[tangente]]，沿着它滑到横轴，那里就是下一个近似值。\n\n一步一步走，仔细观察。',
        en: 'Which number multiplied by itself gives 2? We are looking for the positive [[nullstelle]] of f(x) = x² − 2, that is √2.\n\nFirst we guess: x₀ = 3. That is too large. Instead of guessing on, we draw a [[tangente]] to the graph and slide along it to the axis. There we find the next approximation.\n\nGo step by step and watch.'
      }
    },
    {
      type: 'predict',
      sim: { fn: 'quad', x0: 3, n: 0, hide: true, locked: ['fn', 'x0', 'n'] },
      text: {
        de: 'Bei x₀ = 3 ist die Höhe f(3) = 7 und die Steigung f′(3) = 6. Wo trifft die Tangente die Achse?',
        zh: '在 x₀ = 3 处，高度 f(3) = 7，斜率 f′(3) = 6。切线与横轴交在哪里？',
        en: 'At x₀ = 3 the height is f(3) = 7 and the slope f′(3) = 6. Where does the tangent meet the axis?'
      },
      options: [
        { de: 'bei 3 − 6/7 ≈ 2,14', zh: '在 3 − 6/7 ≈ 2.14 处', en: 'at 3 − 6/7 ≈ 2.14' },
        { de: 'bei 3 − 7/6 ≈ 1,83', zh: '在 3 − 7/6 ≈ 1.83 处', en: 'at 3 − 7/6 ≈ 1.83' },
        { de: 'genau bei √2 ≈ 1,41', zh: '正好在 √2 ≈ 1.41 处', en: 'exactly at √2 ≈ 1.41' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { fn: 'quad', x0: 3, n: 0, locked: ['fn', 'x0'] },
      text: { de: 'Mache vier Schritte und beobachte, wie sich die Näherung ändert.', zh: '走四步，观察近似值怎样变化。', en: 'Take four steps and watch how the approximation changes.' },
      goal: s => s.seen.includes('q:3:4'),
      done: {
        de: '3 → 1,83333 → 1,46212 → 1,41500 → 1,41421. Nach vier Schritten stimmen fünf Nachkommastellen mit √2 überein.\n\nIst man erst einmal nah dran, verdoppelt sich die Zahl der richtigen Stellen ungefähr mit jedem Schritt.',
        zh: '3 → 1.83333 → 1.46212 → 1.41500 → 1.41421。四步之后，小数点后五位都与 √2 一致。\n\n一旦靠近了，每走一步，正确的位数大约翻一倍。',
        en: '3 → 1.83333 → 1.46212 → 1.41500 → 1.41421. After four steps five decimal places agree with √2.\n\nOnce you are close, the number of correct digits roughly doubles with each step.'
      }
    },
    {
      type: 'explain',
      sim: { fn: 'quad', x0: 3, n: 1, locked: ['fn'] },
      text: {
        de: 'Das ist das [[newton_verfahren]]. Unter der Tangente liegt ein rechtwinkliges Dreieck: Höhe f(xₙ), Steigung f′(xₙ). Steigung = Höhe : Breite, also Breite = f(xₙ) / f′(xₙ). Um dieses Stück geht man zurück:\n\n<span class="formula">xₙ₊₁ = xₙ − f(xₙ) / f′(xₙ)</span>\n\nProbiere auch andere Startwerte aus.',
        zh: '这就是[[newton_verfahren]]。切线下方有一个直角三角形：高 f(xₙ)，斜率 f′(xₙ)。斜率 = 高 : 宽，所以宽 = f(xₙ) / f′(xₙ)。往回退这么一段：\n\n<span class="formula">xₙ₊₁ = xₙ − f(xₙ) / f′(xₙ)</span>\n\n也试试别的初始值。',
        en: 'This is the [[newton_verfahren]]. Below the tangent there is a right-angled triangle: height f(xₙ), slope f′(xₙ). Slope = height : width, so width = f(xₙ) / f′(xₙ). You go back by this amount:\n\n<span class="formula">xₙ₊₁ = xₙ − f(xₙ) / f′(xₙ)</span>\n\nTry other starting values too.'
      }
    },
    {
      type: 'predict',
      sim: { fn: 'quad', x0: 0, n: 0, hide: true, locked: ['fn', 'x0', 'n'] },
      text: {
        de: 'Was passiert, wenn du bei f(x) = x² − 2 mit x₀ = 0 startest?',
        zh: '对 f(x) = x² − 2，如果从 x₀ = 0 开始，会怎样？',
        en: 'What happens if you start with x₀ = 0 for f(x) = x² − 2?'
      },
      options: [
        { de: 'Man landet nach einem Schritt bei √2.', zh: '走一步就到 √2。', en: 'You land on √2 after one step.' },
        { de: 'Man landet bei −√2.', zh: '会到 −√2。', en: 'You land on −√2.' },
        { de: 'Die Tangente ist waagerecht und trifft die Achse nie.', zh: '切线是水平的，永远不与横轴相交。', en: 'The tangent is horizontal and never meets the axis.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { fn: 'kub', x0: 0, n: 0, locked: ['fn'] },
      text: {
        de: 'Nun f(x) = x³ − 2x + 2. Starte bei x₀ = 0 und mache mindestens drei Schritte. Versuche es dann mit x₀ = −3.',
        zh: '现在看 f(x) = x³ − 2x + 2。从 x₀ = 0 开始，至少走三步。然后换成 x₀ = −3 再试。',
        en: 'Now f(x) = x³ − 2x + 2. Start at x₀ = 0 and take at least three steps. Then try x₀ = −3.'
      },
      goal: s => s.seen.includes('k:0:3') && s.seen.some(k => /^k:-3:[4-6]$/.test(k)),
      done: {
        de: 'Von 0 geht es nach 1, von 1 wieder nach 0, und so weiter: Das Verfahren läuft im Kreis und findet nichts.\n\nVon −3 aus klappt es: −2,24 → −1,87537 → −1,77656 → −1,76933. Der Startwert entscheidet also mit.',
        zh: '从 0 到 1，从 1 又回到 0，如此反复：这个方法一直绕圈，什么也找不到。\n\n从 −3 开始就行：−2.24 → −1.87537 → −1.77656 → −1.76933。所以初始值也很关键。',
        en: 'From 0 it goes to 1, from 1 back to 0, and so on: the method runs in a circle and finds nothing.\n\nFrom −3 it works: −2.24 → −1.87537 → −1.77656 → −1.76933. So the starting value matters too.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'f(x) = x² − 5, Startwert x₀ = 2. Wie groß ist x₁?', zh: 'f(x) = x² − 5，初始值 x₀ = 2。x₁ 等于多少？', en: 'f(x) = x² − 5, starting value x₀ = 2. What is x₁?' },
          options: [{ de: '2,25', zh: '2.25', en: '2.25' }, { de: '1,75', zh: '1.75', en: '1.75' }, { de: '2,5', zh: '2.5', en: '2.5' }],
          answer: 0,
          explain: { de: 'f(2) = −1, f′(2) = 4. x₁ = 2 − (−1)/4 = 2,25.', zh: 'f(2) = −1，f′(2) = 4。x₁ = 2 − (−1)/4 = 2.25。', en: 'f(2) = −1, f′(2) = 4. x₁ = 2 − (−1)/4 = 2.25.' }
        },
        {
          q: { de: 'Wann ist ein Schritt des Newton-Verfahrens nicht möglich?', zh: '什么时候牛顿法的一步无法进行？', en: 'When is a step of Newton’s method impossible?' },
          options: [
            { de: 'wenn f(xₙ) = 0 ist', zh: '当 f(xₙ) = 0 时', en: 'if f(xₙ) = 0' },
            { de: 'wenn f′(xₙ) = 0 und f(xₙ) nicht null ist', zh: '当 f′(xₙ) = 0 而 f(xₙ) 不为零时', en: 'if f′(xₙ) = 0 and f(xₙ) is not zero' },
            { de: 'wenn xₙ negativ ist', zh: '当 xₙ 为负时', en: 'if xₙ is negative' }
          ],
          answer: 1,
          explain: {
            de: 'Dann müsste man durch null teilen: Die Tangente ist waagerecht. Ist f(xₙ) = 0, ist man schon fertig.',
            zh: '那就要除以零：切线是水平的。如果 f(xₙ) = 0，就已经找到了。',
            en: 'Then you would have to divide by zero: the tangent is horizontal. If f(xₙ) = 0, you are already finished.'
          }
        },
        {
          q: {
            de: 'Der Graph ist eine Gerade mit der Steigung 2. Wie viele Schritte braucht das Verfahren von einem beliebigen Startwert (der nicht schon die Nullstelle ist)?',
            zh: '图像是一条斜率为 2 的直线。从任意初始值（不是零点本身）出发，这个方法需要几步？',
            en: 'The graph is a straight line with the slope 2. How many steps does the method need from any starting value (that is not already the zero)?'
          },
          options: [{ de: 'unendlich viele', zh: '无穷多步', en: 'infinitely many' }, { de: 'zwei', zh: '两步', en: 'two' }, { de: 'einen', zh: '一步', en: 'one' }],
          answer: 2,
          explain: {
            de: 'Die Tangente an eine Gerade ist die Gerade selbst. Sie führt direkt zur Nullstelle.',
            zh: '直线的切线就是它自己，直接通向零点。',
            en: 'The tangent to a straight line is the line itself. It leads straight to the zero.'
          }
        }
      ]
    },
    {
      type: 'explain',
      sim: { fn: 'quad', x0: 3, n: 2, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Das [[newton_verfahren]] ersetzt den Graphen an der Stelle xₙ durch seine Tangente.</li><li>Nächste Näherung: xₙ₊₁ = xₙ − f(xₙ) / f′(xₙ).</li><li>Nahe an einer einfachen Nullstelle geht es sehr schnell.</li><li>Bei schlechtem Startwert kann es scheitern: waagerechte Tangente oder endloser Kreislauf.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[newton_verfahren]]在 xₙ 处用切线代替图像。</li><li>下一个近似值：xₙ₊₁ = xₙ − f(xₙ) / f′(xₙ)。</li><li>在单零点附近，收敛非常快。</li><li>初始值不好时可能失败：切线水平，或者无休止地绕圈。</li></ul>',
        en: '**Summary**\n\n<ul><li>The [[newton_verfahren]] replaces the graph at xₙ by its tangent.</li><li>Next approximation: xₙ₊₁ = xₙ − f(xₙ) / f′(xₙ).</li><li>Close to a simple zero it is very fast.</li><li>With a bad starting value it can fail: horizontal tangent or endless loop.</li></ul>'
      }
    }
  ]
});
