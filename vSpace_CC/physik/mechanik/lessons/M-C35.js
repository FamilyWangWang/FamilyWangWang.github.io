/* M-C35 · Zwei Kugeln am Faden sinken / 细线连着的两个小球下沉 / Two balls on a thread are sinking */
Lab.lesson({
  id: 'M-C35',
  requires: [{ src: 'sims/zweikugeln3d.js', module: true }],
  sim: () => Sims.zweikugeln3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'faden', m: 140, locked: ['m'] },
      text: {
        de: 'Zwei Kugeln sind **gleich groß**, jede hat 100 cm³. Die untere wiegt 180 g, die obere ist leichter. Ein dünner Faden verbindet sie. Im tiefen Wasser sinken sie gemeinsam mit **gleichbleibender Geschwindigkeit**.\n\nVier Kräfte sind im Spiel: Gewicht, Auftrieb, Widerstand des Wassers und Zug des Fadens. Wir rechnen mit 10 N je Kilogramm. Das Modell nimmt an, dass die Kugeln so weit auseinander sind, dass sie sich nicht stören. Dann ist der Widerstand an beiden gleich.',
        zh: '两个小球**一样大**，都是 100 cm³。下面的重 180 g，上面的较轻，用一根细线连着。在深水里，它们一起以**不变的速度**下沉。\n\n一共有四种力：重力、浮力、水的阻力和细线的拉力。我们按每千克 10 N 计算。模型假设两球相距足够远，互不影响。这样，两球受到的阻力相等。',
        en: 'Two balls are **equally large**, each has 100 cm³. The lower one has 180 g, the upper one is lighter. A thin thread connects them. In deep water they sink together at **constant speed**.\n\nFour forces are at work: weight, buoyancy, drag of the water and pull of the thread. We calculate with 10 N per kilogram. The model assumes that the balls are so far apart that they do not disturb each other. Then the drag is the same on both.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'faden', m: 100, hide: true, locked: ['m'] },
      text: {
        de: 'Obere Kugel **100 g**, untere 180 g. Der Auftrieb ist an jeder Kugel 1 N. Beide sinken gleichmäßig. Wie stark zieht der Faden?',
        zh: '上球 **100 g**，下球 180 g。每个球的浮力都是 1 N。两球匀速下沉。细线的拉力多大？',
        en: 'Upper ball **100 g**, lower ball 180 g. The buoyancy on each ball is 1 N. Both sink steadily. How strongly does the thread pull?'
      },
      options: [{ de: '0,8 N', zh: '0.8 N', en: '0.8 N' }, { de: '0,4 N', zh: '0.4 N', en: '0.4 N' }, { de: '1,8 N', zh: '1.8 N', en: '1.8 N' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'faden', m: 100, reset: true },
      text: {
        de: 'Mache die obere Kugel **40 g** leicht und dann **genauso schwer** wie die untere.',
        zh: '把上球调到 **40 g**，然后调到和下球**一样重**。',
        en: 'Make the upper ball **40 g** light and then **just as heavy** as the lower one.'
      },
      goal: s => s.seen.includes('m:40') && s.seen.includes('m:180'),
      done: {
        de: 'Bei 100 g sind es 0,4 N, bei 40 g sind es 0,7 N, bei gleichen Kugeln **0 N**. Der Faden zieht immer mit dem **halben Unterschied** der Gewichte.\n\nWarum? Beide zusammen: 1,8 N + 1 N Gewicht, 2 N Auftrieb, bleiben 0,8 N Widerstand, also 0,4 N je Kugel. An der unteren Kugel fehlen dann 1,8 N − 1 N − 0,4 N = 0,4 N, und die liefert der Faden.',
        zh: '100 g 时是 0.4 N，40 g 时是 0.7 N，两球相同时是 **0 N**。细线的拉力总是重力**差的一半**。\n\n为什么？把两球看成整体：重力 1.8 N + 1 N，浮力 2 N，剩下 0.8 N 是阻力，每球 0.4 N。下球还差 1.8 N − 1 N − 0.4 N = 0.4 N，由细线提供。',
        en: 'At 100 g it is 0.4 N, at 40 g it is 0.7 N, with equal balls **0 N**. The thread always pulls with **half the difference** of the weights.\n\nWhy? Both together: 1.8 N + 1 N weight, 2 N buoyancy, 0.8 N are left as drag, so 0.4 N per ball. On the lower ball 1.8 N − 1 N − 0.4 N = 0.4 N are then missing, and the thread supplies them.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'dicht', rho: 100, hide: true, locked: ['rho'] },
      text: {
        de: 'Dieselben Kugeln (100 g und 180 g) sinken nun gleichmäßig in **Salzwasser**, das 1,1-mal so dicht ist. Wie stark zieht der Faden?',
        zh: '同样的两个球（100 g 和 180 g）现在在密度为水的 1.1 倍的**盐水**中匀速下沉。细线的拉力怎样？',
        en: 'The same balls (100 g and 180 g) now sink steadily in **salt water** that is 1.1 times as dense. How strongly does the thread pull?'
      },
      options: [
        { de: 'schwächer als im Wasser', zh: '比在水中小', en: 'more weakly than in water' },
        { de: 'stärker als im Wasser', zh: '比在水中大', en: 'more strongly than in water' },
        { de: 'genauso stark wie im Wasser', zh: '和在水中一样大', en: 'just as strongly as in water' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'dicht', rho: 100, reset: true },
      text: {
        de: 'Erhöhe die Dichte auf **1,1** und dann auf **1,3 g/cm³**. Beobachte Faden, Widerstand und Geschwindigkeit.',
        zh: '把密度提高到 **1.1**，再到 **1.3 g/cm³**。观察细线、阻力和速度。',
        en: 'Increase the density to **1.1** and then to **1.3 g/cm³**. Watch thread, drag and speed.'
      },
      goal: s => s.seen.includes('r:110') && s.seen.includes('r:130'),
      done: {
        de: 'Immer 0,4 N. Der Auftrieb wächst, und der Widerstand sinkt um genau denselben Betrag, weil die Kugeln langsamer sinken: 0,82 m/s im Wasser, 0,41 m/s bei 1,3 g/cm³.\n\nAuftrieb und Widerstand sind an beiden Kugeln gleich. Für den Faden zählt nur, worin sich die Kugeln **unterscheiden**: ihr Gewicht.',
        zh: '始终是 0.4 N。浮力增大，阻力就减小同样多，因为球沉得更慢：水中 0.82 m/s，1.3 g/cm³ 时 0.41 m/s。\n\n两球的浮力和阻力都相同。对细线来说，只有两球**不同**的地方才起作用：重力。',
        en: 'Always 0.4 N. The buoyancy grows, and the drag falls by exactly the same amount, because the balls sink more slowly: 0.82 m/s in water, 0.41 m/s at 1.3 g/cm³.\n\nBuoyancy and drag are the same on both balls. For the thread only that counts in which the balls **differ**: their weight.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'schnitt', m: 80, c: 0, hide: true, locked: ['m', 'c'] },
      text: {
        de: 'Wieder Wasser, obere Kugel **80 g**. Beide sinken gemeinsam, da wird der **Faden durchgeschnitten**. Was macht die obere Kugel nach kurzer Zeit?',
        zh: '又回到水中，上球 **80 g**。两球一起下沉时，**细线被剪断**。过一小会儿，上球怎样运动？',
        en: 'Water again, upper ball **80 g**. Both sink together, then the **thread is cut**. What does the upper ball do after a short time?'
      },
      options: [
        { de: 'Sie steigt nach oben.', zh: '向上升。', en: 'It rises.' },
        { de: 'Sie sinkt langsamer weiter.', zh: '继续下沉，但更慢。', en: 'It goes on sinking more slowly.' },
        { de: 'Sie bleibt an der Stelle stehen.', zh: '停在原处。', en: 'It stays where it is.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'schnitt', m: 80, c: 0, reset: true },
      text: {
        de: 'Schneide den Faden durch. Probiere es dann auch mit einer oberen Kugel von **100 g**.',
        zh: '剪断细线。然后把上球换成 **100 g** 再试。',
        en: 'Cut the thread. Then try it with an upper ball of **100 g** too.'
      },
      goal: s => s.seen.includes('s:80:1') && s.seen.includes('s:100:1'),
      done: {
        de: '80 g sind weniger, als das verdrängte Wasser wiegt (100 g). Ohne Faden steigt die Kugel mit 0,58 m/s. Die schwere hatte sie nur mitgezogen.\n\nBei 100 g sind Gewicht und Auftrieb gleich: Die Kugel wird abgebremst und **schwebt**. Die untere sinkt in beiden Fällen schneller als vorher, denn der Faden hatte sie gehalten.',
        zh: '80 g 比排开的水（100 g）轻。没有细线，小球就以 0.58 m/s 上升。之前只是被重球拖着走。\n\n100 g 时，重力等于浮力：小球慢下来，然后**悬浮**。两种情况下，下球都比原来沉得快，因为原先细线拉着它。',
        en: '80 g is less than the displaced water weighs (100 g). Without the thread the ball rises at 0.58 m/s. The heavy one had only dragged it along.\n\nAt 100 g weight and buoyancy are equal: the ball is slowed down and **hovers**. The lower one sinks faster than before in both cases, because the thread had held it back.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'faden', m: 100 },
      text: {
        de: '**So löst man solche Aufgaben im Wettbewerb:** 1. Gleichbleibende Geschwindigkeit heißt: Alle Kräfte an **jedem** Körper heben sich auf. 2. Betrachte zuerst **beide zusammen**. Der Faden zieht innen und fällt weg. So findest du den Widerstand. 3. Betrachte dann **eine** Kugel allein. So findest du den Faden.\n\n**Vorsicht:** „Gleichmäßig“ bedeutet nicht „kraftfrei“. An jeder Kugel ziehen mehrere Kräfte, nur ihre Summe ist null.',
        zh: '**竞赛中这样解这类题：** 1. 速度不变，就是说**每个**物体上的力都互相抵消。2. 先把**两球看成整体**。细线的力在内部，可以消去，于是求出阻力。3. 再单独看**一个**球，求出细线的拉力。\n\n**小心：** “匀速”不等于“不受力”。每个球上都有好几个力，只是合力为零。',
        en: '**How to solve such tasks in a competition:** 1. Constant speed means: all forces on **each** body cancel. 2. First look at **both together**. The thread pulls inside and drops out. That gives you the drag. 3. Then look at **one** ball alone. That gives you the thread.\n\n**Careful:** “steady” does not mean “free of forces”. Several forces act on each ball, only their sum is zero.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Zwei gleich große Kugeln am Faden sinken gleichmäßig. Ihre Gewichte sind 3 N und 2 N. Wie stark zieht der Faden?',
            zh: '两个同样大小、用细线连着的球匀速下沉，重力分别是 3 N 和 2 N。细线的拉力多大？',
            en: 'Two equally large balls on a thread sink steadily. Their weights are 3 N and 2 N. How strongly does the thread pull?'
          },
          options: [{ de: '1 N', zh: '1 N', en: '1 N' }, { de: '5 N', zh: '5 N', en: '5 N' }, { de: '0,5 N', zh: '0.5 N', en: '0.5 N' }],
          answer: 2,
          explain: { de: 'Halber Unterschied: (3 N − 2 N) : 2.', zh: '差的一半：(3 N − 2 N) ÷ 2。', en: 'Half the difference: (3 N − 2 N) : 2.' }
        },
        {
          q: {
            de: 'Die schwere Kugel sinkt gleichmäßig. Wie groß ist die Summe aller Kräfte an ihr?',
            zh: '重球匀速下沉。它受到的所有力的合力是多少？',
            en: 'The heavy ball sinks steadily. How large is the sum of all forces on it?'
          },
          options: [
            { de: 'null', zh: '零', en: 'zero' },
            { de: 'nach unten, so groß wie ihr Gewicht', zh: '向下，等于它的重力', en: 'downwards, as large as its weight' },
            { de: 'nach unten, so groß wie der Widerstand', zh: '向下，等于阻力', en: 'downwards, as large as the drag' }
          ],
          answer: 0,
          explain: { de: 'Die Geschwindigkeit ändert sich nicht.', zh: '速度没有变化。', en: 'The speed does not change.' }
        },
        {
          q: {
            de: 'Nach dem Durchschneiden sinkt die untere Kugel schneller. Was ist an ihr größer geworden, wenn sie wieder gleichmäßig sinkt?',
            zh: '剪断以后，下球沉得更快。当它又匀速下沉时，它受到的哪个力变大了？',
            en: 'After the cut the lower ball sinks faster. What has become larger on it once it sinks steadily again?'
          },
          options: [{ de: 'das Gewicht', zh: '重力', en: 'the weight' }, { de: 'der Widerstand', zh: '阻力', en: 'the drag' }, { de: 'der Auftrieb', zh: '浮力', en: 'the buoyancy' }],
          answer: 1,
          explain: { de: 'Er muss jetzt auch den Teil des Fadens übernehmen.', zh: '它现在还要承担原来细线的那部分。', en: 'It must now also take over the part of the thread.' }
        },
        {
          q: {
            de: 'Eine Kugel mit 100 cm³ und 130 g sinkt allein und gleichmäßig in Wasser. Wie groß ist der Widerstand? (10 N je kg)',
            zh: '一个 100 cm³、130 g 的球单独在水中匀速下沉。阻力多大？（每千克 10 N）',
            en: 'A ball of 100 cm³ and 130 g sinks alone and steadily in water. How large is the drag? (10 N per kg)'
          },
          options: [{ de: '1,3 N', zh: '1.3 N', en: '1.3 N' }, { de: '0,3 N', zh: '0.3 N', en: '0.3 N' }, { de: '1 N', zh: '1 N', en: '1 N' }],
          answer: 1,
          explain: { de: '1,3 N Gewicht minus 1 N Auftrieb.', zh: '重力 1.3 N 减去浮力 1 N。', en: '1.3 N weight minus 1 N buoyancy.' }
        }
      ]
    }
  ]
});
