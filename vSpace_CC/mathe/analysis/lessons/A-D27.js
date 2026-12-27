/* A-D27 · Die Produktregel: das wachsende Rechteck / 乘积法则：长大的长方形 / The product rule: the growing rectangle */
Lab.lesson({
  id: 'A-D27',
  requires: [{ src: 'sims/regel3d.js', module: true }],
  sim: () => Sims.regel3d({ mode: 'rechteck' }),
  steps: [
    {
      type: 'explain',
      sim: { t: 0, h: 1, hide: false, reset: true, locked: ['h'] },
      text: {
        de: 'Eine Leuchttafel wird größer. Ihre Breite ist u(t) = 1 + t, ihre Höhe v(t) = 1 + t²/4 (in Metern, t in Sekunden). Der Flächeninhalt ist das Produkt A(t) = u(t) · v(t).\n\nDie farbigen Teile zeigen, was in der nächsten Zeitspanne h dazukommt: rechts ein blauer Streifen, oben ein grüner, dazu eine rote Ecke. Verschiebe t und sieh zu, wie die Tafel wächst.',
        zh: '一块发光屏在变大。它的宽是 u(t) = 1 + t，高是 v(t) = 1 + t²/4（单位米，t 以秒计）。面积是两者的乘积 A(t) = u(t) · v(t)。\n\n彩色部分表示在接下来的时间间隔 h 内增加的面积：右边一条蓝色，上边一条绿色，还有一个红色小角。拖动 t，看屏幕怎样变大。',
        en: 'An illuminated panel grows. Its width is u(t) = 1 + t, its height v(t) = 1 + t²/4 (in metres, t in seconds). The area is the product A(t) = u(t) · v(t).\n\nThe coloured parts show what is added during the next time span h: a blue strip on the right, a green one on top and a red corner. Move t and watch the panel grow.'
      }
    },
    {
      type: 'predict',
      sim: { t: 2, h: 0.1, hide: true, locked: ['t', 'h'] },
      text: {
        de: 'Bei t = 2 ist u = 3 und v = 2. Die Breite wächst mit u′ = 1, die Höhe mit v′ = 1 (Meter pro Sekunde). Wie schnell wächst die Fläche in diesem Augenblick?',
        zh: 't = 2 时 u = 3，v = 2。宽的增长速度是 u′ = 1，高的增长速度是 v′ = 1（米每秒）。这一瞬间面积增长得多快？',
        en: 'At t = 2, u = 3 and v = 2. The width grows at u′ = 1, the height at v′ = 1 (metres per second). How fast does the area grow at this moment?'
      },
      options: [
        { de: 'mit u′ · v′ = 1 m² pro Sekunde', zh: '每秒 u′ · v′ = 1 m²', en: 'by u′ · v′ = 1 m² per second' },
        { de: 'mit u · v = 6 m² pro Sekunde', zh: '每秒 u · v = 6 m²', en: 'by u · v = 6 m² per second' },
        { de: 'mit 1 · 2 + 3 · 1 = 5 m² pro Sekunde', zh: '每秒 1 · 2 + 3 · 1 = 5 m²', en: 'by 1 · 2 + 3 · 1 = 5 m² per second' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { t: 2, h: 1, locked: ['t'] },
      text: {
        de: 'Bleibe bei t = 2 und verkleinere h bis 0,01. Lies ΔA / h ab und vergleiche die drei farbigen Anteile.',
        zh: '保持 t = 2，把 h 减小到 0.01。读出 ΔA / h，并比较三种颜色的部分。',
        en: 'Stay at t = 2 and reduce h down to 0.01. Read off ΔA / h and compare the three coloured parts.'
      },
      goal: s => [1, 0.1, 0.01].every(h => s.seen.includes('t:2:' + h)),
      done: {
        de: 'ΔA / h: 7 → 5,178 → 5,018. Der Grenzwert ist **5**.\n\nDer blaue Streifen trägt u′ · v = 2 bei, der grüne u · v′ = 3. Die rote Ecke ist in beiden Richtungen dünn: Ihr Anteil geht gegen 0.',
        zh: 'ΔA / h：7 → 5.178 → 5.018。极限是 **5**。\n\n蓝色长条贡献 u′ · v = 2，绿色长条贡献 u · v′ = 3。红色小角在两个方向上都很薄，它的贡献趋于 0。',
        en: 'ΔA / h: 7 → 5.178 → 5.018. The limit is **5**.\n\nThe blue strip contributes u′ · v = 2, the green one u · v′ = 3. The red corner is thin in both directions: its share tends to 0.'
      }
    },
    {
      type: 'explain',
      sim: { t: 2, h: 0.1, locked: ['h'] },
      text: {
        de: 'Das ist die [[produktregel]]:\n\n<span class="formula">(u · v)′ = u′ · v + u · v′</span>\n\nIn Worten: Die Breite wächst, die Höhe steht fest – plus: Die Höhe wächst, die Breite steht fest.\n\nProbe durch Ausmultiplizieren: A(t) = 1 + t + t²/4 + t³/4, also A′(t) = 1 + t/2 + 3t²/4. Bei t = 2 sind das 1 + 1 + 3 = 5. ✓',
        zh: '这就是[[produktregel]]：\n\n<span class="formula">(u · v)′ = u′ · v + u · v′</span>\n\n用话说：宽在增长、高不动，加上高在增长、宽不动。\n\n展开验证：A(t) = 1 + t + t²/4 + t³/4，所以 A′(t) = 1 + t/2 + 3t²/4。t = 2 时是 1 + 1 + 3 = 5。✓',
        en: 'This is the [[produktregel]]:\n\n<span class="formula">(u · v)′ = u′ · v + u · v′</span>\n\nIn words: the width grows while the height stays – plus: the height grows while the width stays.\n\nCheck by multiplying out: A(t) = 1 + t + t²/4 + t³/4, so A′(t) = 1 + t/2 + 3t²/4. At t = 2 this is 1 + 1 + 3 = 5. ✓'
      }
    },
    {
      type: 'predict',
      sim: { t: 0, h: 0.1, hide: true, locked: ['t', 'h'] },
      text: {
        de: 'Beim Start t = 0 ist u = 1, v = 1, u′ = 1 und v′ = 0. Welcher Streifen liefert dann für ein sehr kleines h fast den ganzen Zuwachs?',
        zh: '开始时 t = 0，u = 1，v = 1，u′ = 1，v′ = 0。当 h 很小时，几乎全部增加量来自哪条长条？',
        en: 'At the start t = 0, u = 1, v = 1, u′ = 1 and v′ = 0. For a very small h, which strip supplies almost all of the growth?'
      },
      options: [
        { de: 'der obere (u · Δv)', zh: '上边那条（u · Δv）', en: 'the upper one (u · Δv)' },
        { de: 'der rechte (Δu · v)', zh: '右边那条（Δu · v）', en: 'the one on the right (Δu · v)' },
        { de: 'beide gleich viel', zh: '两条一样多', en: 'both the same' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { t: 0, h: 0.01, locked: ['h'] },
      text: {
        de: 'Prüfe es bei t = 0. Stelle dann t = 3 ein: Welcher Streifen ist jetzt der größere?',
        zh: '在 t = 0 处检验。然后把 t 调到 3：现在哪条长条更大？',
        en: 'Check it at t = 0. Then set t = 3: which strip is the larger one now?'
      },
      goal: s => s.seen.includes('t:0:0.01') && s.seen.includes('t:3:0.01'),
      done: {
        de: 'Bei t = 0 kommt fast alles vom rechten Streifen: A′(0) = 1 · 1 + 1 · 0 = 1.\n\nBei t = 3 ist u = 4, v = 3,25, u′ = 1 und v′ = 1,5. Also A′(3) = 1 · 3,25 + 4 · 1,5 = 3,25 + 6 = **9,25**. Jetzt bringt der obere Streifen mehr.',
        zh: 't = 0 时几乎全部来自右边的长条：A′(0) = 1 · 1 + 1 · 0 = 1。\n\nt = 3 时 u = 4，v = 3.25，u′ = 1，v′ = 1.5。所以 A′(3) = 1 · 3.25 + 4 · 1.5 = 3.25 + 6 = **9.25**。现在上边的长条贡献更大。',
        en: 'At t = 0 almost everything comes from the strip on the right: A′(0) = 1 · 1 + 1 · 0 = 1.\n\nAt t = 3, u = 4, v = 3.25, u′ = 1 and v′ = 1.5. So A′(3) = 1 · 3.25 + 4 · 1.5 = 3.25 + 6 = **9.25**. Now the upper strip contributes more.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Leite f(x) = x² · sin x ab. Benutze (sin x)′ = cos x.',
            zh: '求 f(x) = x² · sin x 的导数。已知 (sin x)′ = cos x。',
            en: 'Differentiate f(x) = x² · sin x. Use (sin x)′ = cos x.'
          },
          options: [
            { de: '2x · cos x', zh: '2x · cos x', en: '2x · cos x' },
            { de: '2x · sin x + x² · cos x', zh: '2x · sin x + x² · cos x', en: '2x · sin x + x² · cos x' },
            { de: 'x² · cos x', zh: 'x² · cos x', en: 'x² · cos x' }
          ],
          answer: 1,
          explain: {
            de: 'u = x², u′ = 2x, v = sin x, v′ = cos x. Beide Teile gehören dazu.',
            zh: 'u = x²，u′ = 2x，v = sin x，v′ = cos x。两部分都要写。',
            en: 'u = x², u′ = 2x, v = sin x, v′ = cos x. Both parts belong to it.'
          }
        },
        {
          q: {
            de: 'Ein Rechteck ist 10 cm breit und 4 cm hoch. Die Breite wächst mit 2 cm/s, die Höhe mit 1 cm/s. Wie schnell wächst die Fläche in diesem Moment?',
            zh: '长方形宽 10 cm，高 4 cm。宽以 2 cm/s 增长，高以 1 cm/s 增长。这一刻面积增长多快？',
            en: 'A rectangle is 10 cm wide and 4 cm high. The width grows at 2 cm/s, the height at 1 cm/s. How fast does the area grow at this moment?'
          },
          options: [{ de: '2 cm²/s', zh: '2 cm²/s', en: '2 cm²/s' }, { de: '40 cm²/s', zh: '40 cm²/s', en: '40 cm²/s' }, { de: '18 cm²/s', zh: '18 cm²/s', en: '18 cm²/s' }],
          answer: 2,
          explain: { de: 'u′ · v + u · v′ = 2 · 4 + 10 · 1 = 18.', zh: 'u′ · v + u · v′ = 2 · 4 + 10 · 1 = 18。', en: 'u′ · v + u · v′ = 2 · 4 + 10 · 1 = 18.' }
        },
        {
          q: { de: 'Warum fehlt das Produkt Δu · Δv in der Regel?', zh: '为什么法则里没有 Δu · Δv 这一项？', en: 'Why is the product Δu · Δv missing in the rule?' },
          options: [
            { de: 'Weil es geteilt durch h für h → 0 gegen 0 geht.', zh: '因为它除以 h 后，当 h → 0 时趋于 0。', en: 'Because divided by h it tends to 0 as h → 0.' },
            { de: 'Weil die Ecke außerhalb des Rechtecks liegt.', zh: '因为小角在长方形外面。', en: 'Because the corner lies outside the rectangle.' },
            { de: 'Weil es immer genau 0 ist.', zh: '因为它总是恰好等于 0。', en: 'Because it is always exactly 0.' }
          ],
          answer: 0,
          explain: {
            de: 'Für jedes h > 0 ist die Ecke da. Beide Seiten der Ecke schrumpfen aber mit h.',
            zh: '只要 h > 0，小角就存在。可是它的两条边都随 h 一起缩小。',
            en: 'For every h > 0 the corner is there. But both sides of the corner shrink with h.'
          }
        }
      ]
    },
    {
      type: 'explain',
      sim: { t: 1, h: 0.5, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Ein Produkt u · v ist der Flächeninhalt eines Rechtecks.</li><li>Wachsen beide Seiten, kommen zwei Streifen dazu. Die Ecke fällt im Grenzwert weg.</li><li>[[produktregel]]: (u · v)′ = u′ · v + u · v′.</li><li>Falsch ist (u · v)′ = u′ · v′.</li></ul>',
        zh: '**小结**\n\n<ul><li>乘积 u · v 就是长方形的面积。</li><li>两条边都增长时，多出两条长条。小角在取极限时消失。</li><li>[[produktregel]]：(u · v)′ = u′ · v + u · v′。</li><li>(u · v)′ = u′ · v′ 是错误的。</li></ul>',
        en: '**Summary**\n\n<ul><li>A product u · v is the area of a rectangle.</li><li>If both sides grow, two strips are added. The corner drops out in the limit.</li><li>[[produktregel]]: (u · v)′ = u′ · v + u · v′.</li><li>(u · v)′ = u′ · v′ is wrong.</li></ul>'
      }
    }
  ]
});
