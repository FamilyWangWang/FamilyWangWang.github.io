/* M-C46 · Zwei Finger halten eine Kugel: Warum fester drücken nicht hilft / 两根手指夹住一个球：为什么用力也没用 / Two fingers hold a ball: why pushing harder does not help */
Lab.lesson({
  id: 'M-C46',
  requires: [{ src: 'sims/zange3d.js', module: true }],
  sim: () => Sims.zange3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'druck', b: 0, mu: 0.6, F: 4, locked: ['mu', 'F'] },
      text: {
        de: 'Zwei Finger drücken eine Kugel von links und rechts. Die Kugel liegt auf einem ganz glatten Tisch, ihr Gewicht spielt hier keine Rolle.\n\nGreifen die Finger **nicht genau gegenüber** an, sondern etwas vorn, zeigt ihre Kraft an der Mitte vorbei. Der **Winkel b** misst, wie weit. Unten siehst du die Lage von oben.',
        zh: '两根手指从左右两边压一个球。球放在非常光滑的桌面上，它的重量在这里不起作用。\n\n如果手指**没有正对着**，而是偏向前面，力就不经过球心。**角 b** 表示偏了多少。下图是俯视图。',
        en: 'Two fingers push a ball from the left and the right. The ball lies on a very smooth table, so its weight does not matter here.\n\nIf the fingers do **not** touch it exactly opposite each other but a little towards the front, their force points past the centre. The **angle b** measures how far. Below you see it from above.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'druck', b: 0, mu: 0.6, F: 4, reset: true, locked: ['mu', 'F'] },
      text: {
        de: 'Trockene Haut, Reibungszahl **0,6**. Vergrößere b in Schritten, bis die Kugel wegrutscht.',
        zh: '皮肤是干的，摩擦系数 **0.6**。一步步增大 b，直到球滑走。',
        en: 'Dry skin, friction coefficient **0.6**. Increase b in steps until the ball slips away.'
      },
      goal: s => s.seen.includes('b:0.6:30') && s.seen.includes('b:0.6:35'),
      done: {
        de: 'Bei **30°** hält sie noch, bei **35°** nicht mehr.\n\nDie Kraft hat einen Anteil zur Mitte und einen **entlang der Oberfläche**. Der zweite wird mit b größer, der erste kleiner. Die Reibung schafft höchstens das 0,6-Fache des ersten.',
        zh: '**30°** 时还夹得住，**35°** 就不行了。\n\n力可分成指向球心的分力和**沿表面**的分力。b 越大，后者越大，前者越小。摩擦力最多是前者的 0.6 倍。',
        en: 'At **30°** it still holds, at **35°** no longer.\n\nThe force has a part towards the centre and one **along the surface**. With b the second grows and the first shrinks. Friction can supply at most 0.6 times the first.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'druck', b: 35, mu: 0.6, F: 4, hide: true, locked: ['b', 'mu', 'F'] },
      text: {
        de: 'Bei b = 35° rutscht die Kugel weg, wenn man mit 4 N drückt. Was passiert, wenn man mit **10 N** drückt?',
        zh: 'b = 35° 时，用 4 N 压，球会滑走。用 **10 N** 压会怎样？',
        en: 'At b = 35° the ball slips away when you push with 4 N. What happens if you push with **10 N**?'
      },
      options: [
        { de: 'Sie hält, denn die Reibung wird größer.', zh: '夹得住，因为摩擦力变大了。', en: 'It holds, because the friction becomes larger.' },
        { de: 'Sie rutscht trotzdem weg.', zh: '还是会滑走。', en: 'It still slips away.' },
        { de: 'Sie hält nur, wenn sie leicht genug ist.', zh: '只有足够轻时才夹得住。', en: 'It only holds if it is light enough.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'druck', b: 35, mu: 0.6, F: 1, reset: true, locked: ['b', 'mu'] },
      text: {
        de: 'Prüfe es mit **1 N** und **10 N** und vergleiche die beiden Zahlen in der Anzeige.',
        zh: '用 **1 N** 和 **10 N** 检验，比较显示的两个数。',
        en: 'Check it with **1 N** and **10 N** and compare the two numbers in the readout.'
      },
      goal: s => s.seen.includes('F:1') && s.seen.includes('F:10'),
      done: {
        de: '1 N: 0,57 gegen 0,49, gerundet 0,6 und 0,5. 10 N: 5,7 gegen 4,9. **Beide** Zahlen wachsen mit der Kraft, das Verhältnis bleibt.\n\nEntscheidend ist nur, ob **tan b ≤ Reibungszahl** gilt. Unter diesem Winkel hält es bei jeder Kraft, darüber bei keiner. Das nennt man **Selbsthemmung**.',
        zh: '1 N：0.57 对 0.49，四舍五入是 0.6 和 0.5。10 N：5.7 对 4.9。**两个**数都随力增大，比值不变。\n\n关键只在于是否 **tan b ≤ 摩擦系数**。小于这个角，多大的力都夹得住；大于它，多大的力都夹不住。这叫**自锁**。',
        en: '1 N: 0.57 against 0.49, rounded 0.6 and 0.5. 10 N: 5.7 against 4.9. **Both** numbers grow with the force, the ratio stays.\n\nAll that matters is whether **tan b ≤ friction coefficient**. Below this angle it holds with any force, above it with none. This is called **self-locking**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'druck', b: 15, mu: 0.2, F: 4, hide: true, locked: ['b', 'mu', 'F'] },
      text: {
        de: 'Die Kugel ist **nass**, die Reibungszahl nur noch 0,2. Hält sie bei b = 15°? Es ist tan 15° = 0,27.',
        zh: '球是**湿**的，摩擦系数只有 0.2。b = 15° 时夹得住吗？tan 15° = 0.27。',
        en: 'The ball is **wet**, the friction coefficient is only 0.2. Does it hold at b = 15°? We have tan 15° = 0.27.'
      },
      options: [
        { de: 'ja, denn 15° ist weniger als 30°', zh: '能，因为 15° 小于 30°', en: 'yes, because 15° is less than 30°' },
        { de: 'nur mit mehr Kraft', zh: '要更用力才行', en: 'only with more force' },
        { de: 'nein', zh: '不能', en: 'no' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'druck', b: 15, mu: 0.2, F: 4, reset: true },
      text: {
        de: 'Finde den größten Winkel, der **nass** noch hält, und den größten, der mit **Gummi** (0,9) noch hält.',
        zh: '找出**湿**的时候还能夹住的最大角度，以及用**橡胶**（0.9）时的最大角度。',
        en: 'Find the largest angle that still holds when **wet**, and the largest that still holds with **rubber** (0.9).'
      },
      goal: s => s.seen.includes('b:0.2:10') && s.seen.includes('b:0.9:40'),
      done: {
        de: '**10°** und **40°**, genauer 11,3° und 42,0°. Darum schießt ein nasser Obstkern zwischen den Fingern davon: Man greift ihn kaum je genau gegenüber.\n\nDen grünen Keil nennt man **Reibungskegel**. Solange die Kraft darin liegt, rutscht nichts.',
        zh: '**10°** 和 **40°**，精确值是 11.3° 和 42.0°。所以湿的果核会从指间飞出去：手指很难恰好正对。\n\n绿色的楔形叫**摩擦锥**。力在它里面，就不会滑。',
        en: '**10°** and **40°**, more exactly 11.3° and 42.0°. That is why a wet fruit stone shoots out from between the fingers: you hardly ever grip it exactly opposite.\n\nThe green wedge is called the **friction cone**. As long as the force lies inside it, nothing slips.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'heben', N: 1, mu: 0.2, hide: true, locked: ['N', 'mu'] },
      text: {
        de: 'Jetzt wird die Kugel (240 g, Gewicht 2,4 N) **hochgehoben**. Die Finger greifen genau gegenüber an. Hilft fester drücken hier?',
        zh: '现在把球（240 g，重 2.4 N）**提起来**。两指正对着。这时用力夹有用吗？',
        en: 'Now the ball (240 g, weight 2.4 N) is **lifted**. The fingers touch it exactly opposite each other. Does pushing harder help here?'
      },
      options: [
        { de: 'ja, denn das Gewicht bleibt gleich, die Reibung wächst', zh: '有用，因为重量不变，摩擦力增大', en: 'yes, because the weight stays the same and the friction grows' },
        { de: 'nein, wieder wächst beides', zh: '没用，两者还是一起增大', en: 'no, again both grow' },
        { de: 'nein, die Kugel fällt immer', zh: '没用，球总会掉', en: 'no, the ball always falls' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'heben', N: 1, mu: 0.2, reset: true },
      text: {
        de: 'Finde die kleinste Kraft jedes Fingers, die **nass** reicht, und die kleinste, die **trocken** reicht.',
        zh: '找出**湿**的时候每根手指所需的最小力，以及**干**的时候的最小力。',
        en: 'Find the smallest push of each finger that is enough when **wet**, and the smallest that is enough when **dry**.'
      },
      goal: s => s.seen.includes('n:0.2:6') && s.seen.includes('n:0.6:2'),
      done: {
        de: '**6 N** und **2 N**. Zwei Berührstellen tragen: 2 · 0,2 · 6 N = 2,4 N.\n\nDer Unterschied zu vorhin: Die störende Kraft ist hier das **Gewicht**, und das hängt nicht vom Druck ab.',
        zh: '**6 N** 和 **2 N**。两个接触点一起承担：2 × 0.2 × 6 N = 2.4 N。\n\n与刚才不同：这里捣乱的力是**重力**，它与压力无关。',
        en: '**6 N** and **2 N**. Two contact points carry: 2 · 0.2 · 6 N = 2.4 N.\n\nThe difference from before: the disturbing force here is the **weight**, and it does not depend on the push.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Keil bleibt in einem Spalt stecken, wie stark man auch von hinten darauf drückt. Wovon hängt das ab?',
            zh: '楔子卡在缝里，无论两边夹得多紧都不会弹出来。这取决于什么？',
            en: 'A wedge stays in a gap, however strongly its sides are pressed. What does this depend on?'
          },
          options: [
            { de: 'von der Kraft und dem Gewicht', zh: '力的大小和重量', en: 'on the force and the weight' },
            { de: 'vom Winkel und der Reibungszahl', zh: '角度和摩擦系数', en: 'on the angle and the friction coefficient' },
            { de: 'nur von der Länge', zh: '只取决于长度', en: 'only on the length' }
          ],
          answer: 1,
          explain: {
            de: 'Alle Kräfte wachsen gemeinsam, darum zählt nur ihre Richtung.',
            zh: '所有的力一起增大，所以只有方向重要。',
            en: 'All forces grow together, so only their direction counts.'
          }
        },
        {
          q: {
            de: 'Reibungszahl 0,5, tan b = 0,4. Hält die Kugel auf dem glatten Tisch?',
            zh: '摩擦系数 0.5，tan b = 0.4。光滑桌面上的球夹得住吗？',
            en: 'Friction coefficient 0.5, tan b = 0.4. Does the ball on the smooth table hold?'
          },
          options: [
            { de: 'ja, bei jeder Kraft', zh: '能，多大的力都行', en: 'yes, with any force' },
            { de: 'nur bei kleiner Kraft', zh: '只有力小时才行', en: 'only with a small force' },
            { de: 'nie', zh: '不能', en: 'never' }
          ],
          answer: 0,
          explain: {
            de: '0,4 ist kleiner als 0,5. Die Kraft liegt im Reibungskegel.',
            zh: '0.4 小于 0.5，力在摩擦锥里。',
            en: '0.4 is less than 0.5. The force lies inside the friction cone.'
          }
        },
        {
          q: {
            de: 'Eine Kugel wiegt 3 N, Reibungszahl 0,5, zwei Finger genau gegenüber. Wie stark muss jeder mindestens drücken?',
            zh: '球重 3 N，摩擦系数 0.5，两指正对。每根手指至少要用多大的力？',
            en: 'A ball weighs 3 N, friction coefficient 0.5, two fingers exactly opposite. How hard must each push at least?'
          },
          options: [{ de: '1,5 N', zh: '1.5 N', en: '1.5 N' }, { de: '6 N', zh: '6 N', en: '6 N' }, { de: '3 N', zh: '3 N', en: '3 N' }],
          answer: 2,
          explain: { de: '2 · 0,5 · 3 N = 3 N.', zh: '2 × 0.5 × 3 N = 3 N。', en: '2 · 0.5 · 3 N = 3 N.' }
        },
        {
          q: { de: 'Warum streuen Turnende Magnesia auf die Hände?', zh: '体操运动员为什么往手上抹镁粉？', en: 'Why do gymnasts put chalk on their hands?' },
          options: [
            {
              de: 'Damit die Hände trocken bleiben und die Reibungszahl groß ist.',
              zh: '让手保持干燥，摩擦系数更大。',
              en: 'So that the hands stay dry and the friction coefficient is large.'
            },
            {
              de: 'Damit sie weniger fest greifen dürfen und Kraft in die Schulter leiten.',
              zh: '好让手握得松一些，把力传到肩膀。',
              en: 'So that they may grip less firmly and lead force into the shoulder.'
            },
            { de: 'Damit die Stange leichter dreht.', zh: '让杠更容易转动。', en: 'So that the bar turns more easily.' }
          ],
          answer: 0,
          explain: { de: 'Schweiß wirkt wie die nasse Oberfläche im Versuch.', zh: '汗水就像实验里湿的表面。', en: 'Sweat acts like the wet surface in the experiment.' }
        }
      ]
    }
  ]
});
