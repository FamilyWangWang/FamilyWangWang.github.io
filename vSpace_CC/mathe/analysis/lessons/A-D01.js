/* A-D01 · Von der Sekante zur Tangente / 从割线到切线 / From secant to tangent */
Lab.lesson({
  id: 'A-D01',
  requires: [{ src: 'sims/tangent3d.js', module: true }],
  sim: () => Sims.tangent3d({ x: 1, hi: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { x: 1, hi: 0, tan: false, reset: true, locked: ['x', 'h', 'tan'] },
      text: {
        de: 'Das Holzbrett hat oben die Form eines Hügels: f(x) = x² · (6 − x) / 8. Ein Spielzeugwagen steht bei P darauf. Wie steil ist der Hügel **genau dort**?\n\nBei einer Geraden ist die [[steigung]] einfach: m = Δy / Δx. Ein Hügel ist aber krumm. Deshalb stecken wir einen zweiten Stift Q etwas weiter rechts ein und legen einen Stab durch P und Q – eine [[sekante]]. Ihre Steigung ist die **mittlere Steigung** zwischen P und Q. Das rote Dreieck zeigt Δx und Δy.',
        zh: '木板上沿的形状是一座小山：f(x) = x² · (6 − x) / 8。一辆玩具小车停在 P 点。山坡**恰好在那里**有多陡？\n\n对直线来说，[[steigung]]很简单：m = Δy / Δx。可是山坡是弯的。所以我们在右边不远处再插一根针 Q，用一根杆穿过 P 和 Q——这是一条[[sekante]]。它的斜率是 P 和 Q 之间的**平均斜率**。红色三角形标出了 Δx 和 Δy。',
        en: 'The top edge of the wooden board has the shape of a hill: f(x) = x² · (6 − x) / 8. A toy cart stands on it at P. How steep is the hill **exactly there**?\n\nFor a straight line the [[steigung]] is easy: m = Δy / Δx. But a hill is curved. So we put a second pin Q a little further right and lay a rod through P and Q – a [[sekante]]. Its slope is the **average slope** between P and Q. The red triangle shows Δx and Δy.'
      }
    },
    {
      type: 'predict',
      sim: { x: 1, hi: 0, tan: false, locked: ['x', 'h', 'tan'] },
      text: {
        de: 'Jetzt rückt Q immer näher an P heran: h wird kleiner und kleiner, aber nie ganz 0. Was passiert mit der Sekante?',
        zh: '现在 Q 越来越靠近 P：h 越来越小，但永远不等于 0。割线会怎样？',
        en: 'Now Q moves closer and closer to P: h gets smaller and smaller, but never quite 0. What happens to the secant?'
      },
      options: [
        { de: 'Sie wird immer steiler, ihre Steigung wächst über alle Grenzen.', zh: '它越来越陡，斜率无限增大。', en: 'It gets steeper and steeper, its slope grows without bound.' },
        { de: 'Sie dreht sich ein wenig und nähert sich einer festen Geraden, die den Hügel bei P nur berührt.', zh: '它稍稍转动，逐渐接近一条固定的直线，这条直线在 P 点只是贴着山坡。', en: 'It turns a little and approaches one fixed line that just touches the hill at P.' },
        { de: 'Ihre Steigung springt hin und her und hat keinen festen Wert.', zh: '它的斜率来回跳动，没有确定的值。', en: 'Its slope jumps back and forth and has no fixed value.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { x: 1, hi: 0, tan: false, locked: ['x', 'tan'] },
      text: {
        de: 'Mache h Schritt für Schritt kleiner – bis h = 0,01. Beobachte den Stab und die Steigung m unter dem Graphen.',
        zh: '把 h 一步一步调小——直到 h = 0.01。观察杆子和图像下方的斜率 m。',
        en: 'Make h smaller step by step – down to h = 0.01. Watch the rod and the slope m below the graph.'
      },
      goal: s => ['h:1:0.5', 'h:1:0.1', 'h:1:0.01'].every(k => s.seen.includes(k)),
      done: {
        de: 'Die Steigungen: 1,375 → 1,281 → 1,195 → 1,161 → 1,143 → 1,129. Sie nähern sich immer mehr der Zahl **1,125**. Der Stab dreht sich kaum noch – er liegt am Ende wie eine [[tangente]] an P: Er hat dort dieselbe Richtung wie der Hügel und schmiegt sich an ihn an.',
        zh: '斜率依次是：1.375 → 1.281 → 1.195 → 1.161 → 1.143 → 1.129。它们越来越接近 **1.125**。杆子几乎不再转动——最后它就像 P 点的[[tangente]]：在那里与山坡方向相同，紧贴着它。',
        en: 'The slopes: 1.375 → 1.281 → 1.195 → 1.161 → 1.143 → 1.129. They get closer and closer to **1.125**. The rod hardly turns any more – in the end it lies like a [[tangente]] at P: there it has the same direction as the hill and lies snugly against it.'
      }
    },
    {
      type: 'explain',
      sim: { x: 1, tan: true, locked: ['x', 'h', 'tan'] },
      text: {
        de: 'Die Zahl, der sich die Sekantensteigungen nähern, heißt [[ableitung]] von f an der Stelle x₀:\n\n**f′(x₀) = Grenzwert von (f(x₀ + h) − f(x₀)) / h für h → 0**\n\nDer Bruch heißt **Differenzenquotient** – er ist nichts anderes als die Sekantensteigung. Der Grenzwert ist die Steigung der Tangente – und genau so stark ist der Wagen geneigt. Hier ist f′(1) = 1,125: Geht man ein kleines Stück nach rechts, steigt der Weg um etwa das 1,125-Fache davon.\n\nDer grüne Stab ist jetzt die Tangente selbst.',
        zh: '割线斜率所趋近的那个数，叫作 f 在 x₀ 处的[[ableitung]]：\n\n**f′(x₀) = 当 h → 0 时 (f(x₀ + h) − f(x₀)) / h 的极限**\n\n这个分式叫作**差商**——它其实就是割线的斜率。它的极限就是切线的斜率——小车正好倾斜这么多。这里 f′(1) = 1.125：向右走一小段，路面大约升高这一段的 1.125 倍。\n\n绿色的杆现在就是切线本身。',
        en: 'The number the secant slopes approach is called the [[ableitung]] of f at x₀:\n\n**f′(x₀) = limit of (f(x₀ + h) − f(x₀)) / h as h → 0**\n\nThe fraction is called the **difference quotient** – it is simply the slope of the secant. Its limit is the slope of the tangent – and the cart is tilted by exactly that much. Here f′(1) = 1.125: go a small step to the right and the road rises by about 1.125 times that step.\n\nThe green rod is now the tangent itself.'
      }
    },
    {
      type: 'predict',
      sim: { x: 1, tan: true, locked: ['x', 'h', 'tan'] },
      text: {
        de: 'Der Hügel steigt von x = 0 bis zum Gipfel bei x = 4. An welcher dieser Stellen ist er am steilsten?',
        zh: '山坡从 x = 0 一直上升到 x = 4 处的山顶。在下面哪个位置它最陡？',
        en: 'The hill rises from x = 0 to the top at x = 4. At which of these places is it steepest?'
      },
      options: [
        { de: 'ganz am Anfang, bei x = 0', zh: '最开始，x = 0 处', en: 'right at the start, at x = 0' },
        { de: 'auf halbem Weg, bei x = 2', zh: '半路上，x = 2 处', en: 'halfway up, at x = 2' },
        { de: 'kurz vor dem Gipfel, bei x = 3,5', zh: '快到山顶时，x = 3.5 处', en: 'just before the top, at x = 3.5' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { x: 0, tan: true, locked: ['h', 'tan'] },
      text: {
        de: 'Fahre mit P über den ganzen Hügel, mindestens 6 verschiedene Stellen – auch x = 2 und den Gipfel x = 4. Jede Stelle hinterlässt einen grünen Punkt (x₀ | f′(x₀)).',
        zh: '让 P 走遍整座山，至少 6 个不同的位置——包括 x = 2 和山顶 x = 4。每个位置都会留下一个绿点 (x₀ | f′(x₀))。',
        en: 'Drive P over the whole hill, at least 6 different places – including x = 2 and the top x = 4. Every place leaves a green dot (x₀ | f′(x₀)).'
      },
      goal: s => s.seen.filter(k => k.startsWith('x:')).length >= 6 && s.seen.includes('x:2') && s.seen.includes('x:4'),
      done: {
        de: 'Im Anstieg ist es bei x = 2 am steilsten, mit f′(2) = 1,5. Am Anfang (x = 0) und auf dem Gipfel (x = 4) ist die Tangente **waagerecht**: f′ = 0. Hinter dem Gipfel geht es bergab – die Steigung ist negativ, f′(5) = −1,875.\n\nDie grünen Punkte bilden selbst einen Graphen: den Graphen der **Ableitungsfunktion f′**.',
        zh: '上坡段最陡的地方在 x = 2，f′(2) = 1.5。在起点（x = 0）和山顶（x = 4），切线是**水平的**：f′ = 0。过了山顶就是下坡——斜率是负的，f′(5) = −1.875。\n\n这些绿点本身也组成一个图像：**导函数 f′** 的图像。',
        en: 'On the way up it is steepest at x = 2, with f′(2) = 1.5. At the start (x = 0) and on the top (x = 4) the tangent is **horizontal**: f′ = 0. Beyond the top the road goes downhill – the slope is negative, f′(5) = −1.875.\n\nThe green dots form a graph themselves: the graph of the **derivative function f′**.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine Sekante geht durch P(1 | 2) und Q(3 | 8). Welche Steigung hat sie?', zh: '一条割线经过 P(1 | 2) 和 Q(3 | 8)。它的斜率是多少？', en: 'A secant passes through P(1 | 2) and Q(3 | 8). What is its slope?' },
          options: [{ de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }, { de: '6', zh: '6', en: '6' }],
          answer: 0,
          explain: { de: 'm = Δy / Δx = (8 − 2) / (3 − 1) = 6 / 2 = 3.', zh: '斜率 m = Δy / Δx = (8 − 2) / (3 − 1) = 6 / 2 = 3。', en: 'm = Δy / Δx = (8 − 2) / (3 − 1) = 6 / 2 = 3.' }
        },
        {
          q: { de: 'Ein Hügel ohne Knick hat oben einen runden Gipfel. Welche Steigung hat die Tangente genau am Gipfel?', zh: '一座没有尖角的山，山顶是圆的。正好在山顶处，切线的斜率是多少？', en: 'A hill without a kink has a rounded top. What is the slope of the tangent exactly at the top?' },
          options: [{ de: '1', zh: '1', en: '1' }, { de: '0', zh: '0', en: '0' }, { de: 'Am Gipfel gibt es keine Tangente.', zh: '山顶处没有切线。', en: 'There is no tangent at the top.' }],
          answer: 1,
          explain: { de: 'Davor steigt es (f′ > 0), danach fällt es (f′ < 0). Genau dazwischen liegt die Tangente waagerecht: f′ = 0 – wie auf dem Brett bei x = 4.', zh: '山顶之前是上坡（f′ > 0），之后是下坡（f′ < 0）。正好在中间，切线是水平的：f′ = 0——就像木板上 x = 4 处那样。', en: 'Before it, the road rises (f′ > 0), after it, it falls (f′ < 0). Exactly in between, the tangent is horizontal: f′ = 0 – as on the board at x = 4.' }
        },
        {
          q: { de: 'Für f(x) = x² und x₀ = 1 liefert der Differenzenquotient: h = 0,1 → 2,1; h = 0,01 → 2,01; h = 0,001 → 2,001. Wie groß ist f′(1)?', zh: '对 f(x) = x² 和 x₀ = 1，差商的结果是：h = 0.1 → 2.1；h = 0.01 → 2.01；h = 0.001 → 2.001。f′(1) 等于多少？', en: 'For f(x) = x² and x₀ = 1 the difference quotient gives: h = 0.1 → 2.1; h = 0.01 → 2.01; h = 0.001 → 2.001. What is f′(1)?' },
          options: [{ de: '2,1', zh: '2.1', en: '2.1' }, { de: '2,001', zh: '2.001', en: '2.001' }, { de: '2', zh: '2', en: '2' }],
          answer: 2,
          explain: { de: 'Die Ableitung ist der Grenzwert für h → 0, nicht der Wert bei einem bestimmten h. Die Werte 2 + h nähern sich 2: f′(1) = 2.', zh: '导数是 h → 0 时的极限，而不是某个具体 h 对应的值。数值 2 + h 趋近于 2：f′(1) = 2。', en: 'The derivative is the limit as h → 0, not the value for one particular h. The values 2 + h approach 2: f′(1) = 2.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { x: 2, hi: 2, tan: false, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Die [[sekante]] durch P und Q hat die mittlere Steigung m = Δy / Δx.</li><li>Rückt Q immer näher an P, wird aus der Sekante die [[tangente]] in P.</li><li>Ihre Steigung ist die [[ableitung]] f′(x₀) – der Grenzwert des Differenzenquotienten.</li><li>Waagerechte Tangente (f′ = 0) an Gipfel und Tal; bergauf f′ > 0, bergab f′ < 0.</li><li>Die Werte f′(x₀) für alle x₀ ergeben die Ableitungsfunktion f′.</li></ul>',
        zh: '**小结**\n\n<ul><li>经过 P 和 Q 的[[sekante]]的平均斜率是 m = Δy / Δx。</li><li>Q 越来越靠近 P，割线就变成 P 点的[[tangente]]。</li><li>切线的斜率就是[[ableitung]] f′(x₀)——差商的极限。</li><li>山顶和谷底处切线水平（f′ = 0）；上坡 f′ > 0，下坡 f′ < 0。</li><li>所有 x₀ 处的 f′(x₀) 合起来就是导函数 f′。</li></ul>',
        en: '**Summary**\n\n<ul><li>The [[sekante]] through P and Q has the average slope m = Δy / Δx.</li><li>As Q moves closer and closer to P, the secant becomes the [[tangente]] at P.</li><li>Its slope is the [[ableitung]] f′(x₀) – the limit of the difference quotient.</li><li>Horizontal tangent (f′ = 0) at tops and valleys; uphill f′ > 0, downhill f′ < 0.</li><li>The values f′(x₀) for all x₀ form the derivative function f′.</li></ul>'
      }
    }
  ]
});
