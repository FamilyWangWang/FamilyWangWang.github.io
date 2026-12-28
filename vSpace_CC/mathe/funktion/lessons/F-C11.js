/* F-C11 · Licht unter Wasser: der Logarithmus / 水下的光：对数 / Light under water: the logarithm */
Lab.lesson({
  id: 'F-C11',
  requires: [{ src: 'sims/funk3d.js', module: true }],
  sim: () => Sims.funk3d({ mode: 'licht' }),
  steps: [
    {
      type: 'explain',
      sim: { b: 0.8, x: 0, reset: true, locked: ['b'] },
      text: {
        de: 'Eine Taucherin schwimmt nach unten. In diesem klaren Wasser bleiben auf jedem Meter 80 % des Lichts übrig, das am Anfang dieses Meters noch da war. Nach x Metern sind es\n\n<span class="formula">I(x) = 100 · 0,8ˣ Prozent</span>\n\nDas ist eine [[exponentialfunktion]]: Die Variable steht im Exponenten. Schieb die Taucherin auf 3 m und 6 m.',
        zh: '一位潜水员向下游。在这片清水里，每下潜一米，光只剩这一米开始时的 80 %。下潜 x 米后，光强是\n\n<span class="formula">I(x) = 100 · 0.8ˣ（百分数）</span>\n\n这是[[exponentialfunktion]]：变量在指数上。把潜水员移到 3 m 和 6 m。',
        en: 'A diver swims downwards. In this clear water every metre lets through 80 % of the light that was still there at its start. After x metres it is\n\n<span class="formula">I(x) = 100 · 0.8ˣ per cent</span>\n\nThis is an [[exponentialfunktion]]: the variable is in the exponent. Move the diver to 3 m and 6 m.'
      }
    },
    {
      type: 'predict',
      sim: { b: 0.8, x: 3.1, hide: true, locked: ['b', 'x'] },
      text: {
        de: 'In 3,1 m Tiefe ist ungefähr noch die Hälfte des Lichts da. Wie viel ist es ungefähr in 6,2 m Tiefe?',
        zh: '在 3.1 m 深处大约还剩一半的光。在 6.2 m 深处大约剩多少？',
        en: 'At a depth of 3.1 m about half of the light is left. About how much is left at 6.2 m?'
      },
      options: [{ de: '0 %', zh: '0 %', en: '0 %' }, { de: '25 %', zh: '25 %', en: '25 %' }, { de: '40 %', zh: '40 %', en: '40 %' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { b: 0.8, x: 0, locked: ['b'] },
      text: {
        de: 'Suche die Tiefe, in der nur noch 10 % des Lichts übrig sind. Schieb dazu den Regler möglichst genau.',
        zh: '找出光只剩 10 % 的深度，尽量准确地移动滑块。',
        en: 'Find the depth at which only 10 % of the light is left. Move the slider as precisely as you can.'
      },
      goal: s => at(s, 0.8, 10.3, 10.3),
      done: {
        de: 'In 10,3 m Tiefe sind es 10,0 %. Du hast den **Exponenten** gesucht: 0,8ˣ = 0,1.\n\nDiese gesuchte Zahl hat einen Namen, den [[logarithmus]]: x = log₀,₈(0,1) ≈ 10,3.',
        zh: '在 10.3 m 深处是 10.0 %。你找的是**指数**：0.8ˣ = 0.1。\n\n这个要找的数有个名字，叫[[logarithmus]]：x = log₀.₈(0.1) ≈ 10.3。',
        en: 'At a depth of 10.3 m it is 10.0 %. You were looking for the **exponent**: 0.8ˣ = 0.1.\n\nThis number has a name, the [[logarithmus]]: x = log₀.₈(0.1) ≈ 10.3.'
      }
    },
    {
      type: 'explain',
      sim: { b: 0.8, x: 10.3, locked: ['b'] },
      text: {
        de: 'Der Taschenrechner hat die Taste log. Sie meint die Basis 10. Damit löst du jede solche Gleichung:\n\n<span class="formula">bˣ = c   ⇒   x = log c / log b</span>\n\nHier: log 0,1 / log 0,8 = −1 / (−0,0969) ≈ 10,3.',
        zh: '计算器上有 log 键，表示以 10 为底。用它可以解任何这样的方程：\n\n<span class="formula">bˣ = c   ⇒   x = log c / log b</span>\n\n这里：log 0.1 / log 0.8 = −1 / (−0.0969) ≈ 10.3。',
        en: 'The calculator has a log key. It means base 10. With it you can solve every equation of this kind:\n\n<span class="formula">bˣ = c   ⇒   x = log c / log b</span>\n\nHere: log 0.1 / log 0.8 = −1 / (−0.0969) ≈ 10.3.'
      }
    },
    {
      type: 'predict',
      sim: { b: 0.8, x: 10.3, hide: true, locked: ['b', 'x'] },
      text: {
        de: 'In diesem klaren Wasser sind in 10,3 m Tiefe noch 10 % des Lichts da. In welcher Tiefe ist es 1 %?',
        zh: '在这片清水里，10.3 m 深处还剩 10 % 的光。在多深处剩 1 %？',
        en: 'In this clear water 10 % of the light is left at 10.3 m. At what depth is it 1 %?'
      },
      options: [
        { de: 'etwa 20,6 m', zh: '约 20.6 m', en: 'about 20.6 m' },
        { de: 'etwa 103 m', zh: '约 103 m', en: 'about 103 m' },
        { de: 'etwa 11,3 m', zh: '约 11.3 m', en: 'about 11.3 m' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { b: 0.5, x: 0, locked: [] },
      text: {
        de: 'Jetzt ist das Wasser trüb: Je Meter bleiben nur 50 %. Berechne zuerst mit log 0,1 / log 0,5, wo es noch 10 % sind. Stelle dann diese Tiefe ein, auf eine Dezimale gerundet.',
        zh: '现在水是浑的：每米只剩 50 %。先用 log 0.1 / log 0.5 算出哪里还剩 10 %，再调到这个深度（保留一位小数）。',
        en: 'Now the water is murky: only 50 % is left per metre. First use log 0.1 / log 0.5 to work out where 10 % is left. Then set this depth, rounded to one decimal place.'
      },
      goal: s => at(s, 0.5, 3.3, 3.3),
      done: {
        de: 'log 0,1 / log 0,5 ≈ 3,32. In 3,3 m Tiefe sind es rund 10 %. Im trüben Wasser wird es also schon nach etwa einem Drittel der Tiefe genauso dunkel.',
        zh: 'log 0.1 / log 0.5 ≈ 3.32。在 3.3 m 深处大约是 10 %。所以在浑水里，大约三分之一的深度就同样暗了。',
        en: 'log 0.1 / log 0.5 ≈ 3.32. At a depth of 3.3 m it is about 10 %. So in murky water it gets just as dark at about a third of the depth.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was ist log₂(32)?', zh: 'log₂(32) 等于多少？', en: 'What is log₂(32)?' },
          options: [{ de: '16', zh: '16', en: '16' }, { de: '5', zh: '5', en: '5' }, { de: '6', zh: '6', en: '6' }],
          answer: 1,
          explain: { de: 'Gefragt ist: 2 hoch wie viel gibt 32? 2⁵ = 32.', zh: '问的是：2 的几次方等于 32？2⁵ = 32。', en: 'The question is: 2 to what power gives 32? 2⁵ = 32.' }
        },
        {
          q: { de: 'Welche Gleichung löst man mit dem Logarithmus?', zh: '哪个方程要用对数来解？', en: 'Which equation do you solve with the logarithm?' },
          options: [{ de: 'x³ = 50', zh: 'x³ = 50', en: 'x³ = 50' }, { de: '3x = 50', zh: '3x = 50', en: '3x = 50' }, { de: '3ˣ = 50', zh: '3ˣ = 50', en: '3ˣ = 50' }],
          answer: 2,
          explain: {
            de: 'Nur bei 3ˣ steht die Unbekannte im Exponenten. Bei x³ zieht man die dritte Wurzel.',
            zh: '只有 3ˣ 的未知数在指数上。x³ 要开三次方。',
            en: 'Only in 3ˣ is the unknown in the exponent. For x³ you take the cube root.'
          }
        },
        {
          q: { de: 'Was ist log₁₀(0,01)?', zh: 'log₁₀(0.01) 等于多少？', en: 'What is log₁₀(0.01)?' },
          options: [{ de: '−2', zh: '−2', en: '−2' }, { de: '0,1', zh: '0.1', en: '0.1' }, { de: 'Das gibt es nicht.', zh: '不存在。', en: 'It does not exist.' }],
          answer: 0,
          explain: {
            de: '10⁻² = 1/100 = 0,01. Der Logarithmus darf negativ sein.',
            zh: '10⁻² = 1/100 = 0.01。对数可以是负数。',
            en: '10⁻² = 1/100 = 0.01. The logarithm may be negative.'
          }
        }
      ]
    },
    {
      type: 'explain',
      sim: { b: 0.8, x: 3.1, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Der [[logarithmus]] log_b(c) ist der Exponent, mit dem man b potenzieren muss, um c zu erhalten.</li><li>bˣ = c hat die Lösung x = log c / log b (für b > 0, b ≠ 1, c > 0).</li><li>Gleiche Schritte nach unten geben immer den gleichen Faktor: 3,1 m halbieren das Licht, egal wo man startet.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[logarithmus]] log_b(c) 是使 b 的乘方等于 c 的那个指数。</li><li>bˣ = c 的解是 x = log c / log b（b > 0，b ≠ 1，c > 0）。</li><li>向下走同样的距离，总是乘以同样的倍数：每 3.1 m 光减半，从哪里开始都一样。</li></ul>',
        en: '**Summary**\n\n<ul><li>The [[logarithmus]] log_b(c) is the exponent to which b must be raised to give c.</li><li>bˣ = c has the solution x = log c / log b (for b > 0, b ≠ 1, c > 0).</li><li>Equal steps downwards always give the same factor: 3.1 m halve the light, wherever you start.</li></ul>'
      }
    }
  ]
});
