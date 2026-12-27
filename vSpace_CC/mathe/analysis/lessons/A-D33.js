/* A-D33 · Stammfunktionen: eine Familie gleicher Drähte / 原函数：一族相同的曲线 / Antiderivatives: a family of equal wires */
Lab.lesson({
  id: 'A-D33',
  requires: [{ src: 'sims/integral3d.js', module: true }],
  sim: () => Sims.integral3d({ mode: 'stamm' }),
  steps: [
    {
      type: 'explain',
      sim: { c: 3, x: 1, alle: false, reset: true, locked: ['c', 'alle'] },
      text: {
        de: 'Bisher war F gegeben und F′ gesucht. Jetzt drehen wir es um: Gegeben ist f(x) = x²/4 − x. Gesucht ist eine Funktion F mit F′ = f. So eine Funktion heißt [[stammfunktion]] von f.\n\nDer goldene Draht ist der Graph von F(x) = x³/12 − x²/2 + 3. Leite im Kopf ab: x³/12 wird x²/4, x²/2 wird x, die 3 fällt weg. Passt!\n\nVerschiebe x: Die Steigung des Drahtes (grün) ist überall der Wert von f.',
        zh: '以前是已知 F，求 F′。现在反过来：已知 f(x) = x²/4 − x，要找一个函数 F，使 F′ = f。这样的函数叫 f 的[[stammfunktion]]。\n\n金色的线是 F(x) = x³/12 − x²/2 + 3 的图像。心算求导：x³/12 变成 x²/4，x²/2 变成 x，3 消失。正好！\n\n移动 x：线的斜率（绿色）处处等于 f 的值。',
        en: 'So far F was given and F′ was wanted. Now we turn it round: f(x) = x²/4 − x is given. We are looking for a function F with F′ = f. Such a function is called an [[stammfunktion]] of f.\n\nThe golden wire is the graph of F(x) = x³/12 − x²/2 + 3. Differentiate in your head: x³/12 becomes x²/4, x²/2 becomes x, the 3 drops out. It fits!\n\nMove x: the slope of the wire (green) is the value of f everywhere.'
      }
    },
    {
      type: 'predict',
      sim: { c: 3, x: 5, alle: true, hide: true, locked: ['c', 'x', 'alle'] },
      text: {
        de: 'Hier hängen vier Drähte hintereinander: F(x) = x³/12 − x²/2 + C mit C = 3, 4, 5 und 6. Welcher Draht ist an der Stelle x = 5 am steilsten?',
        zh: '这里前后挂着四条线：F(x) = x³/12 − x²/2 + C，C = 3、4、5、6。在 x = 5 处哪条线最陡？',
        en: 'Here four wires hang one behind the other: F(x) = x³/12 − x²/2 + C with C = 3, 4, 5 and 6. Which wire is steepest at x = 5?'
      },
      options: [
        { de: 'der höchste (C = 6)', zh: '最高的那条（C = 6）', en: 'the highest (C = 6)' },
        { de: 'der niedrigste (C = 3)', zh: '最低的那条（C = 3）', en: 'the lowest (C = 3)' },
        { de: 'alle sind gleich steil', zh: '四条一样陡', en: 'all are equally steep' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { c: 3, x: 5, alle: true, locked: ['alle'] },
      text: {
        de: 'Prüfe es: Lies bei x = 5 für C = 3, 4, 5 und 6 den Wert F′(x) ab.',
        zh: '检验一下：在 x = 5 处，对 C = 3、4、5、6 读出 F′(x) 的值。',
        en: 'Check it: at x = 5, read off F′(x) for C = 3, 4, 5 and 6.'
      },
      goal: s => [3, 4, 5, 6].every(c => s.seen.includes('c:' + c + ':5')),
      done: {
        de: 'Immer 1,25. Die Drähte sind gleich gebogen, nur verschieden hoch. Eine Konstante hebt den Graphen an, ändert aber keine Steigung.\n\nHat f eine Stammfunktion F, dann ist auch F + C eine, für jede Zahl C.',
        zh: '总是 1.25。几条线弯得一模一样，只是高低不同。常数把图像抬高，却不改变任何斜率。\n\n如果 F 是 f 的一个原函数，那么对任何数 C，F + C 也是。',
        en: 'Always 1.25. The wires are bent in the same way, only at different heights. A constant lifts the graph but does not change any slope.\n\nIf f has an antiderivative F, then F + C is one too, for every number C.'
      }
    },
    {
      type: 'predict',
      sim: { c: 5, x: 2, alle: true, hide: true, locked: ['c', 'x', 'alle'] },
      text: {
        de: 'Mit dem Hauptsatz berechnest du das Integral von f von x = 2 bis x = 6 als F(6) − F(2). Welchen Draht musst du dafür nehmen?',
        zh: '用基本定理计算 f 从 x = 2 到 x = 6 的积分，就是 F(6) − F(2)。要用哪一条线？',
        en: 'With the fundamental theorem you work out the integral of f from x = 2 to x = 6 as F(6) − F(2). Which wire do you have to use?'
      },
      options: [
        { de: 'irgendeinen, es kommt immer dasselbe heraus', zh: '随便哪条，结果都一样', en: 'any one, the result is always the same' },
        { de: 'den mit C = 0, sonst ist es falsch', zh: 'C = 0 的那条，否则就错了', en: 'the one with C = 0, otherwise it is wrong' },
        { de: 'den, der durch den Ursprung geht', zh: '经过原点的那条', en: 'the one through the origin' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { c: 3, x: 2, alle: true, locked: ['alle'] },
      text: {
        de: 'Lies F(2) und F(6) für C = 3 und für C = 5 ab. Bilde jeweils die Differenz.',
        zh: '对 C = 3 和 C = 5，分别读出 F(2) 和 F(6)，并各自作差。',
        en: 'Read off F(2) and F(6) for C = 3 and for C = 5. Work out the difference each time.'
      },
      goal: s => ['c:3:2', 'c:3:6', 'c:5:2', 'c:5:6'].every(k => s.seen.includes(k)),
      done: {
        de: 'C = 3: 3 − 1,67 = 1,33. C = 5: 5 − 3,67 = 1,33. Das C hebt sich auf.\n\nDeshalb darf man beim Integrieren mit Grenzen C = 0 nehmen, das ist am bequemsten.',
        zh: 'C = 3：3 − 1.67 = 1.33。C = 5：5 − 3.67 = 1.33。C 抵消了。\n\n所以计算有上下限的积分时，可以取 C = 0，这样最方便。',
        en: 'C = 3: 3 − 1.67 = 1.33. C = 5: 5 − 3.67 = 1.33. The C cancels.\n\nSo for an integral with limits you may take C = 0, which is most convenient.'
      }
    },
    {
      type: 'explain',
      sim: { c: 4, x: 0, alle: true, locked: ['alle'] },
      text: {
        de: 'Die Potenzregel rückwärts:\n\n<span class="formula">f(x) = xⁿ  ⇒  F(x) = xⁿ⁺¹ / (n + 1) + C</span>\n\nExponent um 1 erhöhen, durch den neuen Exponenten teilen. (Für n = −1 geht das nicht.)\n\nWill man genau **einen** Draht, braucht man eine Zusatzangabe, zum Beispiel „der Graph geht durch (0 | 4)“. Bei uns ist F(0) = C, also C = 4.',
        zh: '把幂函数求导法则倒过来用：\n\n<span class="formula">f(x) = xⁿ  ⇒  F(x) = xⁿ⁺¹ / (n + 1) + C</span>\n\n指数加 1，再除以新的指数。（n = −1 时不行。）\n\n如果要恰好**一条**线，就需要一个附加条件，比如“图像经过 (0 | 4)”。这里 F(0) = C，所以 C = 4。',
        en: 'The power rule backwards:\n\n<span class="formula">f(x) = xⁿ  ⇒  F(x) = xⁿ⁺¹ / (n + 1) + C</span>\n\nRaise the exponent by 1, divide by the new exponent. (This does not work for n = −1.)\n\nIf you want exactly **one** wire, you need an extra piece of information, for example "the graph passes through (0 | 4)". Here F(0) = C, so C = 4.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Funktion ist eine Stammfunktion von f(x) = 6x²?', zh: '哪个函数是 f(x) = 6x² 的原函数？', en: 'Which function is an antiderivative of f(x) = 6x²?' },
          options: [{ de: '12x', zh: '12x', en: '12x' }, { de: '2x³ − 7', zh: '2x³ − 7', en: '2x³ − 7' }, { de: '6x³', zh: '6x³', en: '6x³' }],
          answer: 1,
          explain: {
            de: '(2x³ − 7)′ = 6x². 12x ist die Ableitung, nicht die Stammfunktion, und (6x³)′ = 18x².',
            zh: '(2x³ − 7)′ = 6x²。12x 是导数，不是原函数；(6x³)′ = 18x²。',
            en: '(2x³ − 7)′ = 6x². 12x is the derivative, not an antiderivative, and (6x³)′ = 18x².'
          }
        },
        {
          q: {
            de: 'F und G sind Stammfunktionen von f auf ganz ℝ. F(0) = 2 und G(0) = 5. Wie groß ist G(10) − F(10)?',
            zh: 'F 和 G 都是 f 在整个 ℝ 上的原函数。F(0) = 2，G(0) = 5。G(10) − F(10) 等于多少？',
            en: 'F and G are antiderivatives of f on all of ℝ. F(0) = 2 and G(0) = 5. What is G(10) − F(10)?'
          },
          options: [
            { de: '3', zh: '3', en: '3' },
            { de: '30', zh: '30', en: '30' },
            { de: 'Das kann man ohne f nicht sagen.', zh: '不知道 f 就无法确定。', en: 'You cannot tell without knowing f.' }
          ],
          answer: 0,
          explain: {
            de: 'Beide Graphen haben überall dieselbe Steigung, der Abstand bleibt 3.',
            zh: '两个图像处处斜率相同，所以距离始终是 3。',
            en: 'Both graphs have the same slope everywhere, so the distance stays 3.'
          }
        },
        {
          q: {
            de: 'Gesucht ist die Stammfunktion von f(x) = 2x, deren Graph durch (1 | 5) geht.',
            zh: '求 f(x) = 2x 的原函数，使其图像经过 (1 | 5)。',
            en: 'Find the antiderivative of f(x) = 2x whose graph passes through (1 | 5).'
          },
          options: [{ de: 'x² + 5', zh: 'x² + 5', en: 'x² + 5' }, { de: 'x² + 1', zh: 'x² + 1', en: 'x² + 1' }, { de: 'x² + 4', zh: 'x² + 4', en: 'x² + 4' }],
          answer: 2,
          explain: { de: 'F(x) = x² + C und 1 + C = 5, also C = 4.', zh: 'F(x) = x² + C，1 + C = 5，所以 C = 4。', en: 'F(x) = x² + C and 1 + C = 5, so C = 4.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { c: 5, x: 3, alle: true, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>F heißt [[stammfunktion]] von f, wenn F′ = f ist.</li><li>Mit F ist auch F + C eine Stammfunktion: gleiche Form, andere Höhe.</li><li>xⁿ hat die Stammfunktion xⁿ⁺¹ / (n + 1), wenn n nicht −1 ist.</li><li>Bei F(b) − F(a) hebt sich C auf.</li></ul>',
        zh: '**小结**\n\n<ul><li>如果 F′ = f，F 就叫 f 的[[stammfunktion]]。</li><li>F 是原函数，F + C 也是：形状相同，高低不同。</li><li>n 不等于 −1 时，xⁿ 的原函数是 xⁿ⁺¹ / (n + 1)。</li><li>算 F(b) − F(a) 时 C 会抵消。</li></ul>',
        en: '**Summary**\n\n<ul><li>F is called an [[stammfunktion]] of f if F′ = f.</li><li>If F is an antiderivative, so is F + C: same shape, different height.</li><li>xⁿ has the antiderivative xⁿ⁺¹ / (n + 1), if n is not −1.</li><li>In F(b) − F(a) the C cancels.</li></ul>'
      }
    }
  ]
});
