/* M-C29 · Wie zäh ist Öl? Die Kugel als Messgerät / 油有多黏？用小球来测量 / How thick is oil? A ball as a measuring instrument */
Lab.lesson({
  id: 'M-C29',
  requires: [{ src: 'sims/zaeh3d.js', module: true }],
  sim: () => Sims.zaeh3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { oel: 'rizinus', r: 1, T: 20, plot: 'weg', reset: true, locked: ['oel', 'r', 'T', 'tipp'] },
      text: {
        de: 'Honig fließt langsam, Wasser schnell. Wie sehr sich eine Flüssigkeit gegen das Fließen wehrt, heißt **Viskosität** oder Zähigkeit.\n\nMan kann sie mit einer kleinen Stahlkugel messen. Sie sinkt durch das Öl, und du stoppst die Zeit zwischen zwei Marken. Sie liegen **20 cm** auseinander. (Der Film läuft mit doppelter Geschwindigkeit.)',
        zh: '蜂蜜流得慢，水流得快。液体阻碍流动的程度叫作**黏度**。\n\n用一颗小钢球就能测量它。小球在油里下沉，你测出它经过两个标记之间的时间。两个标记相距 **20 cm**。（动画以两倍速度播放。）',
        en: 'Honey flows slowly, water quickly. How strongly a liquid resists flowing is called its **viscosity**.\n\nIt can be measured with a small steel ball. The ball sinks through the oil, and you take the time between two marks. They are **20 cm** apart. (The film runs at twice the real speed.)'
      }
    },
    {
      type: 'predict',
      sim: { oel: 'rizinus', r: 1, T: 20, plot: 'weg', hide: true, locked: ['oel', 'r', 'T', 'tipp'] },
      text: {
        de: 'Die obere Marke liegt ein Stück unter der Oberfläche. Im Diagramm ist der Weg zwischen den Marken eine **gerade** Linie. Was bedeutet das?',
        zh: '上面的标记在液面下方一段距离处。图中，两标记之间的路程是一条**直线**。这说明什么？',
        en: 'The upper mark lies a little below the surface. In the diagram the distance between the marks is a **straight** line. What does this mean?'
      },
      options: [
        { de: 'Die Kugel wird immer schneller.', zh: '小球越来越快。', en: 'The ball gets faster and faster.' },
        { de: 'Die Kugel sinkt mit gleichbleibendem Tempo.', zh: '小球以不变的速度下沉。', en: 'The ball sinks at a constant speed.' },
        { de: 'Die Kugel wird immer langsamer.', zh: '小球越来越慢。', en: 'The ball gets slower and slower.' }
      ],
      answer: 1
    },
    {
      type: 'explain',
      sim: { oel: 'rizinus', r: 1, T: 20, plot: 'weg', locked: ['oel', 'r', 'T', 'tipp'] },
      text: {
        de: 'In der Luft würde die Kugel immer schneller. Im Öl nicht, denn drei Kräfte wirken auf sie:\n\n- nach unten die **Gewichtskraft**,\n- nach oben der **Auftrieb**,\n- nach oben die **Reibung**. Sie wächst mit dem Tempo.\n\nSchon nach einem winzigen Stück sind die Kräfte im Gleichgewicht. Dann bleibt das Tempo gleich.',
        zh: '在空气中，小球会越来越快。在油里却不会，因为有三个力作用在它上面：\n\n- 向下的**重力**，\n- 向上的**浮力**，\n- 向上的**摩擦阻力**。它随速度增大。\n\n只需沉下一点点，这些力就平衡了，此后速度保持不变。',
        en: 'In air the ball would get faster and faster. In oil it does not, because three forces act on it:\n\n- downwards its **weight**,\n- upwards the **buoyancy**,\n- upwards the **friction**. It grows with the speed.\n\nAfter only a tiny distance the forces are balanced. Then the speed stays the same.'
      }
    },
    {
      type: 'predict',
      sim: { oel: 'rizinus', r: 1, T: 20, plot: 'r2', hide: true, locked: ['oel', 'r', 'T', 'tipp'] },
      text: {
        de: 'Eine Kugel mit **doppeltem Radius** ist achtmal so schwer. Aber auch ihre Reibung ist bei gleichem Tempo größer, nämlich doppelt so groß. Wie schnell sinkt sie?',
        zh: '**半径加倍**的小球重八倍。不过在同样速度下，它受到的阻力也更大，是两倍。它下沉得多快？',
        en: 'A ball with **twice the radius** is eight times as heavy. But its friction at the same speed is larger too, namely twice as large. How fast does it sink?'
      },
      options: [
        { de: 'genauso schnell', zh: '一样快', en: 'just as fast' },
        { de: 'doppelt so schnell', zh: '两倍快', en: 'twice as fast' },
        { de: 'viermal so schnell', zh: '四倍快', en: 'four times as fast' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { oel: 'rizinus', r: 1, T: 20, plot: 'r2', reset: true, locked: ['oel', 'T', 'tipp'] },
      text: { de: 'Miss nach: Lass alle **drei Kugeln** sinken.', zh: '测一测：让**三种小球**都沉下去。', en: 'Measure it: let all **three balls** sink.' },
      goal: s => [1, 1.5, 2].every(r => s.seen.includes('rizinus:' + r + ':20')),
      done: {
        de: '15 mm/s, 34 mm/s, 60 mm/s: Doppelter Radius, vierfaches Tempo. Gegen **r²** aufgetragen liegen die Punkte auf einer Geraden durch den Ursprung.',
        zh: '15 mm/s、34 mm/s、60 mm/s：半径加倍，速度变成四倍。以 **r²** 为横轴，各点落在一条过原点的直线上。',
        en: '15 mm/s, 34 mm/s, 60 mm/s: twice the radius, four times the speed. Plotted against **r²** the points lie on a straight line through the origin.'
      }
    },
    {
      type: 'predict',
      sim: { oel: 'rizinus', r: 1, T: 20, plot: 'weg', hide: true, locked: ['oel', 'r', 'T', 'tipp'] },
      text: {
        de: 'Nun wird das Öl von 20 °C auf 30 °C erwärmt. Was geschieht mit der Zeit für die 20 cm?',
        zh: '现在把油从 20 °C 加热到 30 °C。走完 20 cm 的时间会怎样？',
        en: 'Now the oil is warmed from 20 °C to 30 °C. What happens to the time for the 20 cm?'
      },
      options: [
        { de: 'Sie wird kürzer.', zh: '变短。', en: 'It gets shorter.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Sie wird länger.', zh: '变长。', en: 'It gets longer.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { oel: 'rizinus', r: 1, T: 20, plot: 'weg', reset: true, locked: ['oel', 'r', 'tipp'] },
      text: {
        de: 'Miss mit der 1-mm-Kugel bei **10 °C** und bei **30 °C**.',
        zh: '用 1 mm 的小球分别在 **10 °C** 和 **30 °C** 测量。',
        en: 'Measure with the 1 mm ball at **10 °C** and at **30 °C**.'
      },
      goal: s => s.seen.includes('rizinus:1:10') && s.seen.includes('rizinus:1:30'),
      done: {
        de: '32,5 s bei 10 °C, nur 6 s bei 30 °C! Warmes Öl ist viel dünnflüssiger. Deshalb gehört zu jeder Viskosität die **Temperatur** ins Protokoll.',
        zh: '10 °C 时 32.5 s，30 °C 时只要 6 s！热油稀得多。所以记录黏度时，一定要写上**温度**。',
        en: '32.5 s at 10 °C, only 6 s at 30 °C! Warm oil is much runnier. That is why the **temperature** belongs in the record with every viscosity.'
      }
    },
    {
      type: 'task',
      sim: { oel: 'x', r: 2, T: 20, plot: 'weg', tipp: 0, reset: true, locked: ['oel', 'r', 'T'] },
      text: {
        de: 'Bestimme die Viskosität η (sprich: eta) der unbekannten Flüssigkeit. Die 2-mm-Kugel sinkt mit 40 mm/s = 0,040 m/s. Für diese Kugel und diese Flüssigkeit gilt:\n\n**η = 0,057 : v** (v in m/s, η in Pa·s)\n\nWähle den passenden Wert.',
        zh: '求未知液体的黏度 η（读作“伊塔”）。2 mm 的小球以 40 mm/s = 0.040 m/s 下沉。对这颗小球和这种液体有：\n\n**η = 0.057 ÷ v**（v 用 m/s，η 用 Pa·s）\n\n选出合适的值。',
        en: 'Find the viscosity η (say: eta) of the unknown liquid. The 2 mm ball sinks at 40 mm/s = 0.040 m/s. For this ball and this liquid:\n\n**η = 0.057 : v** (v in m/s, η in Pa·s)\n\nChoose the right value.'
      },
      goal: s => s.tipp === 1.4,
      done: {
        de: '0,057 : 0,040 = 1,4. Das passt zu **Glycerin**. Zum Vergleich: Rizinusöl hat bei 20 °C etwa 1 Pa·s, Wasser nur 0,001 Pa·s.',
        zh: '0.057 ÷ 0.040 = 1.4，与**甘油**相符。比较一下：20 °C 的蓖麻油约 1 Pa·s，水只有 0.001 Pa·s。',
        en: '0.057 : 0.040 = 1.4. That fits **glycerol**. For comparison: castor oil has about 1 Pa·s at 20 °C, water only 0.001 Pa·s.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Kugel braucht für dieselbe Strecke am längsten?', zh: '走同样的路程，哪颗小球用时最长？', en: 'Which ball takes longest for the same distance?' },
          options: [
            { de: 'die kleine im kalten Öl', zh: '冷油里的小球', en: 'the small one in cold oil' },
            { de: 'die große im kalten Öl', zh: '冷油里的大球', en: 'the large one in cold oil' },
            { de: 'die kleine im warmen Öl', zh: '热油里的小球', en: 'the small one in warm oil' }
          ],
          answer: 0,
          explain: { de: 'Klein und kalt: beides macht langsam.', zh: '又小又冷，两样都使它变慢。', en: 'Small and cold: both make it slow.' }
        },
        {
          q: {
            de: 'Eine Kugel mit 1 mm Radius sinkt mit 5 mm/s. Wie schnell sinkt eine aus demselben Stahl mit 3 mm Radius im selben Öl, wenn das Gesetz noch gilt?',
            zh: '半径 1 mm 的小球以 5 mm/s 下沉。同样的钢、半径 3 mm 的球在同一种油里下沉多快（假设规律仍成立）？',
            en: 'A ball of radius 1 mm sinks at 5 mm/s. How fast does one of the same steel with radius 3 mm sink in the same oil, if the law still holds?'
          },
          options: [{ de: '15 mm/s', zh: '15 mm/s', en: '15 mm/s' }, { de: '45 mm/s', zh: '45 mm/s', en: '45 mm/s' }, { de: '135 mm/s', zh: '135 mm/s', en: '135 mm/s' }],
          answer: 1,
          explain: { de: '3² = 9 und 9 · 5 mm/s = 45 mm/s', zh: '3² = 9，9 × 5 mm/s = 45 mm/s', en: '3² = 9 and 9 · 5 mm/s = 45 mm/s' }
        },
        {
          q: { de: 'Warum nimmt man für diesen Versuch kein Wasser?', zh: '为什么这个实验不用水？', en: 'Why is water not used for this experiment?' },
          options: [
            { de: 'Stahl schwimmt in Wasser.', zh: '钢会浮在水上。', en: 'Steel floats in water.' },
            { de: 'Wasser hat keine Viskosität.', zh: '水没有黏度。', en: 'Water has no viscosity.' },
            { de: 'Die Kugel wäre viel zu schnell.', zh: '小球会沉得太快。', en: 'The ball would be far too fast.' }
          ],
          answer: 2,
          explain: { de: 'Wasser ist rund tausendmal dünnflüssiger als Rizinusöl.', zh: '水的黏度大约只有蓖麻油的千分之一。', en: 'Water is about a thousand times runnier than castor oil.' }
        }
      ]
    }
  ]
});
