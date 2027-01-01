/* M-C37 · Die Kugelschreiber-Rakete / 圆珠笔火箭 / The ballpoint pen rocket */
Lab.lesson({
  id: 'M-C37',
  requires: [{ src: 'sims/stiftrakete3d.js', module: true }],
  sim: () => Sims.stiftrakete3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'weg', s: 20, locked: ['s'] },
      text: {
        de: 'Stelle einen Kugelschreiber mit dem **Druckknopf nach unten** auf den Tisch, drücke ihn fest hinunter und lass los: Er springt hoch.\n\nDie Feder speichert Energie, und daraus wird Höhe. Das Modell rechnet ohne Reibung und Luftwiderstand, mit 10 N je Kilogramm und einer Feder von 200 N/m. Die Höhe zählen wir ab der **heruntergedrückten** Stellung. Ziele beim echten Versuch nie auf ein Gesicht.',
        zh: '把圆珠笔**按钮朝下**立在桌上，用力压下去再松手：它会跳起来。\n\n弹簧储存能量，能量变成高度。模型不考虑摩擦和空气阻力，按每千克 10 N 计算，弹簧的劲度系数为 200 N/m。高度从**压到底**的位置算起。真做实验时，千万不要对着脸。',
        en: 'Stand a ballpoint pen on the table with its **push button down**, press it down firmly and let go: it jumps up.\n\nThe spring stores energy, and this becomes height. The model calculates without friction and air resistance, with 10 N per kilogram and a spring of 200 N/m. We count the height from the **pressed-down** position. In the real experiment never aim at a face.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'weg', s: 10, hide: true, locked: ['s'] },
      text: {
        de: 'Mit **20 mm** zusammengedrückter Feder springt der Stift 40 cm hoch. Wie hoch springt er mit nur **10 mm**?',
        zh: '弹簧压缩 **20 mm** 时，笔跳起 40 cm。只压缩 **10 mm** 时跳多高？',
        en: 'With the spring compressed by **20 mm** the pen jumps 40 cm high. How high does it jump with only **10 mm**?'
      },
      options: [{ de: '20 cm', zh: '20 cm', en: '20 cm' }, { de: '30 cm', zh: '30 cm', en: '30 cm' }, { de: '10 cm', zh: '10 cm', en: '10 cm' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'weg', s: 20, reset: true },
      text: { de: 'Miss die Höhe bei **10 mm** und bei **15 mm**.', zh: '测出 **10 mm** 和 **15 mm** 时的高度。', en: 'Measure the height at **10 mm** and at **15 mm**.' },
      goal: s => s.seen.includes('s:10') && s.seen.includes('s:15'),
      done: {
        de: '10 cm und 22,5 cm. Halber Weg, aber nur ein **Viertel** der Höhe. Beim Zusammendrücken halbiert sich nämlich zweierlei: Der Weg ist halb so lang, **und** die Kraft ist im Mittel halb so groß.\n\nDarum steht in der Energie der Feder das **Quadrat** des Weges: ½ · 200 N/m · (0,02 m)² = 0,04 J.',
        zh: '10 cm 和 22.5 cm。压缩距离一半，高度却只有**四分之一**。因为压弹簧时有两处减半：路程只有一半，**而且**平均的力也只有一半。\n\n所以弹簧能量中是距离的**平方**：½ × 200 N/m × (0.02 m)² = 0.04 J。',
        en: '10 cm and 22.5 cm. Half the distance, but only a **quarter** of the height. When compressing, two things are halved: the distance is half as long **and** the force is on average half as large.\n\nThat is why the energy of the spring contains the **square** of the distance: ½ · 200 N/m · (0.02 m)² = 0.04 J.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'masse', m: 40, hide: true, locked: ['m'] },
      text: {
        de: 'Du beschwerst den Stift mit Muttern von 10 g auf **40 g**. Die Feder wird wieder um 20 mm zusammengedrückt. Wie schnell springt er jetzt ab?',
        zh: '你用螺母把笔从 10 g 加重到 **40 g**。弹簧仍压缩 20 mm。现在起跳速度怎样？',
        en: 'You load the pen with nuts from 10 g to **40 g**. The spring is again compressed by 20 mm. How fast does it take off now?'
      },
      options: [
        { de: 'halb so schnell', zh: '一半', en: 'half as fast' },
        { de: 'ein Viertel so schnell', zh: '四分之一', en: 'a quarter as fast' },
        { de: 'genauso schnell', zh: '一样快', en: 'equally fast' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'masse', m: 10, reset: true },
      text: {
        de: 'Probiere **20 g** und **40 g**. Lies Tempo und Höhe ab.',
        zh: '试试 **20 g** 和 **40 g**。读出速度和高度。',
        en: 'Try **20 g** and **40 g**. Read off speed and height.'
      },
      goal: s => s.seen.includes('m:20') && s.seen.includes('m:40'),
      done: {
        de: '2,83 m/s, 2 m/s, 1,41 m/s: bei vierfacher Masse **halbes Tempo**, aber nur ein **Viertel der Höhe**.\n\nDie Energie ist jedes Mal 0,04 J. Für die Höhe gilt: Energie = Masse · 10 N/kg · Höhe. Vierfache Masse, also ein Viertel der Höhe. Ins Tempo geht das Quadrat ein, darum reicht dort die Hälfte.',
        zh: '2.83 m/s、2 m/s、1.41 m/s：质量四倍，**速度一半**，但高度只有**四分之一**。\n\n每次的能量都是 0.04 J。对高度来说：能量 = 质量 × 10 N/kg × 高度。质量四倍，高度就是四分之一。而速度是以平方出现的，所以只减到一半。',
        en: '2.83 m/s, 2 m/s, 1.41 m/s: with four times the mass **half the speed**, but only a **quarter of the height**.\n\nThe energy is 0.04 J every time. For the height: energy = mass · 10 N/kg · height. Four times the mass, so a quarter of the height. The speed enters as a square, so there half is enough.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'mine', p: 4, hide: true, locked: ['p'] },
      text: {
        de: 'Zwei Stifte wiegen **zusammengebaut je 10 g** und haben dieselbe Feder, 20 mm gedrückt. Bei Stift A schiebt die Feder alles auf einmal an. Bei Stift B schießt sie nur die **Hülse (6 g)** hoch. Die Mine (4 g) bleibt noch liegen und wird erst am Ende mit einem **Ruck** mitgerissen. Wie hoch kommt B?',
        zh: '两支笔**装好后都重 10 g**，弹簧相同，都压缩 20 mm。笔 A 的弹簧一开始就推动整支笔。笔 B 的弹簧只把**笔壳（6 g）**弹上去，笔芯（4 g）还留在原处，最后才被**猛地一拉**带走。B 跳多高？',
        en: 'Two pens have **10 g each when assembled** and the same spring, compressed by 20 mm. In pen A the spring pushes everything at once. In pen B it shoots up only the **case (6 g)**. The refill (4 g) stays behind and is only pulled along at the end with a **jerk**. How high does B get?'
      },
      options: [
        { de: 'höher als A', zh: '比 A 高', en: 'higher than A' },
        { de: 'weniger hoch als A', zh: '没有 A 高', en: 'less high than A' },
        { de: 'genauso hoch wie A', zh: '和 A 一样高', en: 'just as high as A' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'mine', p: 0, reset: true },
      text: {
        de: 'Vergleiche: Mine **4 g** und Mine **5 g**. Achte auf den gelben Teil der Energie.',
        zh: '比较笔芯 **4 g** 和 **5 g**。注意能量的黄色部分。',
        en: 'Compare: refill **4 g** and refill **5 g**. Watch the yellow part of the energy.'
      },
      goal: s => s.seen.includes('p:4') && s.seen.includes('p:5'),
      done: {
        de: '24 cm und 20 cm statt 40 cm. Die leichte Hülse startet zwar schneller, mit 3,65 m/s. Aber beim Ruck muss sie ihren **Impuls** mit der Mine teilen, und übrig bleiben 2,19 m/s.\n\nDer Impuls bleibt erhalten, die Bewegungsenergie nicht: 40 % davon werden zu Wärme und Klappern. Es ist ein **unelastischer Stoß**, nur nach innen versteckt.',
        zh: '24 cm 和 20 cm，而不是 40 cm。轻的笔壳起步确实更快，3.65 m/s。但猛拉时，它必须与笔芯分享**动量**，最后只剩 2.19 m/s。\n\n动量守恒，动能却不守恒：其中 40% 变成热和响声。这就是一次**非弹性碰撞**，只是藏在笔里面。',
        en: '24 cm and 20 cm instead of 40 cm. The light case does start faster, at 3.65 m/s. But at the jerk it has to share its **momentum** with the refill, and 2.19 m/s are left.\n\nThe momentum is conserved, the kinetic energy is not: 40% of it becomes heat and rattling. It is an **inelastic collision**, only hidden inside.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'mine', p: 2 },
      text: {
        de: '**So gehst du im Wettbewerb vor:** 1. Miss die Federhärte mit Waage und Lineal: Drücke den Stift auf eine Küchenwaage. 2. Berechne, wie hoch er springen müsste. 3. Filme den Sprung vor einem Lineal. 4. Vergleiche.\n\nDer echte Stift springt **weniger hoch** als berechnet. Erkläre, wohin die Energie geht: Ruck der Mine, Reibung in der Führung, schiefer Absprung, Drehung. Schätze für den größten Posten eine Zahl.',
        zh: '**竞赛中这样做：** 1. 用秤和尺子测弹簧的劲度系数：把笔压在厨房秤上。2. 计算它应该跳多高。3. 在尺子前拍下跳起的视频。4. 比较。\n\n真实的笔跳得**没有计算的高**。说明能量去了哪里：笔芯的猛拉、导管里的摩擦、起跳歪斜、旋转。对最大的一项估算一个数值。',
        en: '**How to proceed in a competition:** 1. Measure the spring constant with scale and ruler: press the pen onto a kitchen scale. 2. Calculate how high it should jump. 3. Film the jump in front of a ruler. 4. Compare.\n\nThe real pen jumps **less high** than calculated. Explain where the energy goes: jerk of the refill, friction in the guide, slanted take-off, rotation. Estimate a number for the largest item.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Feder wird dreimal so weit zusammengedrückt, alles ohne Reibung und Luft. Wie hoch springt derselbe Stift, von der gedrückten Stellung aus gemessen?',
            zh: '弹簧压缩到三倍，不计摩擦和空气阻力。同一支笔从压下的位置算起跳多高？',
            en: 'A spring is compressed three times as far, all without friction and air. How high does the same pen jump, measured from the pressed position?'
          },
          options: [
            { de: 'dreimal so hoch', zh: '三倍', en: 'three times as high' },
            { de: 'sechsmal so hoch', zh: '六倍', en: 'six times as high' },
            { de: 'neunmal so hoch', zh: '九倍', en: 'nine times as high' }
          ],
          answer: 2,
          explain: { de: 'Die Federenergie wächst mit dem Quadrat des Weges.', zh: '弹簧能量随距离的平方增长。', en: 'The spring energy grows with the square of the distance.' }
        },
        {
          q: {
            de: 'Ein Stift von 8 g bekommt 0,02 J mit. Wie hoch steigt er ohne Verluste? (10 N je Kilogramm)',
            zh: '一支 8 g 的笔获得 0.02 J 能量。不计损失，它上升多高？（每千克 10 N）',
            en: 'A pen of 8 g gets 0.02 J. How high does it rise without losses? (10 N per kilogram)'
          },
          options: [{ de: '25 cm', zh: '25 cm', en: '25 cm' }, { de: '16 cm', zh: '16 cm', en: '16 cm' }, { de: '40 cm', zh: '40 cm', en: '40 cm' }],
          answer: 0,
          explain: { de: '0,02 J : (0,008 kg · 10 N/kg) = 0,25 m.', zh: '0.02 J ÷ (0.008 kg × 10 N/kg) = 0.25 m。', en: '0.02 J : (0.008 kg · 10 N/kg) = 0.25 m.' }
        },
        {
          q: {
            de: 'Zwei Knetkugeln stoßen zusammen und kleben aneinander. Außenkräfte spielen keine Rolle. Was bleibt dabei **immer** erhalten?',
            zh: '两个橡皮泥球相撞并粘在一起，外力可以忽略。什么**总是**守恒？',
            en: 'Two balls of modelling clay collide and stick together. External forces play no part. What is **always** conserved?'
          },
          options: [
            { de: 'die gesamte Bewegungsenergie', zh: '总动能', en: 'the total kinetic energy' },
            { de: 'der gesamte Impuls', zh: '总动量', en: 'the total momentum' },
            { de: 'das Tempo jeder Kugel', zh: '每个球的速度', en: 'the speed of each ball' }
          ],
          answer: 1,
          explain: { de: 'Bewegungsenergie wird zum Teil zu Wärme, der Impuls nicht.', zh: '动能一部分变成热，动量不会。', en: 'Kinetic energy partly becomes heat, momentum does not.' }
        },
        {
          q: {
            de: 'Der echte Stift springt 25 cm statt der berechneten 40 cm. Welche Erklärung passt **nicht**?',
            zh: '真实的笔跳了 25 cm，而不是算出的 40 cm。哪个解释**不**合适？',
            en: 'The real pen jumps 25 cm instead of the calculated 40 cm. Which explanation does **not** fit?'
          },
          options: [
            { de: 'Die Mine wird mit einem Ruck mitgerissen.', zh: '笔芯被猛地带起。', en: 'The refill is jerked along.' },
            { de: 'In der Führung gibt es Reibung.', zh: '导管里有摩擦。', en: 'There is friction in the guide.' },
            { de: 'Die Feder ist härter, als für die Rechnung angenommen.', zh: '弹簧比计算时假设的更硬。', en: 'The spring is stiffer than assumed for the calculation.' }
          ],
          answer: 2,
          explain: {
            de: 'Eine härtere Feder speichert beim selben Weg mehr Energie, der Stift käme höher.',
            zh: '弹簧更硬，同样距离储存的能量更多，笔会跳得更高。',
            en: 'A stiffer spring stores more energy for the same distance, the pen would get higher.'
          }
        }
      ]
    }
  ]
});
