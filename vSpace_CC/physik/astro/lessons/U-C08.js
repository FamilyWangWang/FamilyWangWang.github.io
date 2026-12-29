/* U-C08 · Die Milchstraße: Wir wohnen in einer Scheibe / 银河：我们住在一个圆盘里 / The Milky Way: we live inside a disc */
Lab.lesson({
  id: 'U-C08',
  requires: [{ src: 'sims/milch3d.js', module: true }],
  sim: () => Sims.milch3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'blick', b: 90, ri: 'zentrum', reset: true, locked: ['b', 'ri'] },
      text: {
        de: 'Bei ganz dunklem Himmel siehst du ein blasses, helles Band quer über den Himmel: die **Milchstraße**.\n\nDas Band besteht aus Sternen, die zu weit weg sind, um sie einzeln zu sehen. In Wirklichkeit ist unsere Galaxie eine flache **Scheibe**: 100 000 Lichtjahre breit, im Modell 1000 Lichtjahre dick. Ein Lichtjahr ist die Strecke, die Licht in einem Jahr schafft.',
        zh: '在非常黑的夜空下，你会看到一条淡淡的光带横跨天空：**银河**。\n\n光带由许多恒星组成，它们太远，无法一颗颗分辨。其实我们的星系是一个扁平的**圆盘**：宽 10 万光年，模型中厚 1000 光年。一光年是光一年走过的路程。',
        en: 'In a really dark sky you see a pale bright band across the sky: the **Milky Way**.\n\nThe band consists of stars that are too far away to be seen one by one. In reality our galaxy is a flat **disc**: 100,000 light-years wide, in the model 1000 light-years thick. A light-year is the distance light covers in one year.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'blick', b: 45, ri: 'zentrum', hide: true, locked: ['b', 'ri'] },
      text: {
        de: 'Du sitzt mitten in der flachen Scheibe und schaust durch ein kleines Rohr. In welcher Richtung siehst du die **meisten** Sterne?',
        zh: '你坐在扁平圆盘里面，透过小圆筒看。朝哪个方向看到的恒星**最多**？',
        en: 'You sit inside the flat disc and look through a small tube. In which direction do you see the **most** stars?'
      },
      options: [
        { de: 'senkrecht aus der Scheibe hinaus', zh: '垂直于圆盘向外', en: 'straight up out of the disc' },
        { de: 'entlang der Scheibe', zh: '沿着圆盘', en: 'along the disc' },
        { de: 'überall gleich viele', zh: '各处一样多', en: 'the same number everywhere' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'blick', b: 90, ri: 'zentrum', reset: true },
      text: {
        de: 'Vergleiche den Blick **senkrecht hinaus** (90°) mit dem Blick **in der Scheibe** (0°).',
        zh: '比较**垂直向外**（90°）和**沿盘面**（0°）的视线。',
        en: 'Compare the view **straight out** (90°) with the view **within the disc** (0°).'
      },
      goal: s => s.seen.some(x => x.startsWith('b:90')) && s.seen.some(x => x.startsWith('b:0:')),
      done: {
        de: '500 gegen 76 000 Lichtjahre! Entlang der Scheibe liegen unzählige Sterne hintereinander. Diese Richtungen bilden rund um uns einen Ring: das helle Band am Himmel.',
        zh: '500 对 76 000 光年！沿着盘面，无数恒星前后重叠。这些方向围着我们形成一圈：就是天上的光带。',
        en: '500 against 76,000 light-years! Along the disc countless stars lie one behind the other. These directions form a ring all around us: the bright band in the sky.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'blick', b: 0, ri: 'zentrum', reset: true },
      text: {
        de: 'Ist das Band überall gleich hell? Schau bei 0° einmal **nach außen**.',
        zh: '光带处处一样亮吗？在 0° 时**朝外**看一看。',
        en: 'Is the band equally bright everywhere? At 0° look **outwards** once.'
      },
      goal: s => s.seen.includes('b:0:aussen'),
      done: {
        de: 'Nach außen sind es nur 24 000 Lichtjahre. Also sitzen wir **nicht** in der Mitte. Am Himmel ist das Band beim Sternbild Schütze am hellsten und breitesten. Dort liegt das Zentrum.',
        zh: '朝外只有 24 000 光年。所以我们**不**在中心。天上的光带在人马座一带最亮、最宽，银河系中心就在那里。',
        en: 'Outwards it is only 24,000 light-years. So we are **not** sitting in the middle. In the sky the band is brightest and widest near the constellation Sagittarius. That is where the centre lies.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'ort', mio: 0, reset: true },
      text: {
        de: 'Die Sonne kreist mit all ihren Planeten um die Mitte. Lass sie **eine ganze Runde** fliegen.',
        zh: '太阳带着所有行星绕中心转。让它飞**一整圈**。',
        en: 'The Sun circles round the centre with all its planets. Let it fly **one whole round**.'
      },
      goal: s => s.seen.includes('t:230'),
      done: {
        de: '230 Millionen Jahre, und das bei 230 km pro Sekunde! Vor einer Runde lebten gerade die ersten Dinosaurier. Seit ihrer Entstehung hat die Sonne etwa 20 Runden geschafft.',
        zh: '2.3 亿年，而且速度是每秒 230 km！上一圈开始时，地球上刚出现最早的恐龙。太阳诞生至今大约转了 20 圈。',
        en: '230 million years, and that at 230 km per second! One round ago the first dinosaurs were just living. Since it was born the Sun has done about 20 rounds.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'mass', st: 0, hide: true, locked: ['st'] },
      text: {
        de: 'Wir schrumpfen das Sonnensystem bis zur Bahn des Neptun auf eine **2 cm große Münze**. Wie breit ist dann die Milchstraße?',
        zh: '把太阳系（直到海王星轨道）缩成一枚 **2 cm 的硬币**。那么银河系有多宽？',
        en: 'We shrink the solar system up to the orbit of Neptune to a **coin 2 cm wide**. How wide is the Milky Way then?'
      },
      options: [
        { de: 'so breit wie ein Fußballfeld', zh: '像一个足球场', en: 'as wide as a football pitch' },
        { de: 'so breit wie eine Großstadt', zh: '像一座大城市', en: 'as wide as a big city' },
        { de: 'so breit wie halb Europa', zh: '像半个欧洲', en: 'as wide as half of Europe' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'mass', st: 0, reset: true },
      text: {
        de: 'Geh **Stufe für Stufe** weiter hinaus, bis zur nächsten großen Galaxie.',
        zh: '**一级一级**向外走，直到最近的大星系。',
        en: 'Go further out **step by step**, up to the next large galaxy.'
      },
      goal: s => s.seen.includes('s:3') && s.seen.includes('s:4'),
      done: {
        de: 'Der nächste Stern liegt am anderen Ende eines Fußballfelds, die Milchstraße ist 2100 km breit, Andromeda wäre 53 000 km entfernt. Und dazwischen ist fast überall nichts.',
        zh: '最近的恒星在足球场的另一端，银河系宽 2100 km，仙女座星系在 53 000 km 外。它们之间几乎什么都没有。',
        en: 'The nearest star lies at the other end of a football pitch, the Milky Way is 2100 km wide, Andromeda would be 53,000 km away. And in between there is almost nothing everywhere.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum sehen wir die Milchstraße als Band?', zh: '为什么我们看到的银河是一条带子？', en: 'Why do we see the Milky Way as a band?' },
          options: [
            { de: 'Weil wir in einer flachen Scheibe aus Sternen sitzen.', zh: '因为我们身处一个扁平的恒星圆盘里。', en: 'Because we sit inside a flat disc of stars.' },
            { de: 'Weil dort eine Wolke aus Milch schwebt.', zh: '因为那里飘着一团奶。', en: 'Because a cloud of milk floats there.' },
            { de: 'Weil sie ein Teil unseres Sonnensystems ist.', zh: '因为它是太阳系的一部分。', en: 'Because it is a part of our solar system.' }
          ],
          answer: 0,
          explain: {
            de: 'Entlang der Scheibe stehen die Sterne am dichtesten hintereinander.',
            zh: '沿着盘面，恒星前后重叠得最密。',
            en: 'Along the disc the stars stand most densely behind one another.'
          }
        },
        {
          q: {
            de: 'Wie sähe der Himmel aus, wenn die Sterne um uns herum eine **Kugel** füllen würden, mit uns in der Mitte?',
            zh: '如果周围的恒星充满一个**球**，而我们在中心，天空会是什么样？',
            en: 'What would the sky look like if the stars around us filled a **ball** with us in the middle?'
          },
          options: [
            { de: 'Es gäbe zwei Bänder.', zh: '有两条光带。', en: 'There would be two bands.' },
            {
              de: 'Die Sterne wären in alle Richtungen gleich verteilt, ohne Band.',
              zh: '各个方向恒星一样多，没有光带。',
              en: 'The stars would be spread equally in all directions, without a band.'
            },
            { de: 'Der Himmel wäre leer.', zh: '天空是空的。', en: 'The sky would be empty.' }
          ],
          answer: 1,
          explain: {
            de: 'Der Weg durch die Kugel ist in jeder Richtung gleich lang.',
            zh: '在球里，朝每个方向的路程都一样长。',
            en: 'The way through the ball is equally long in every direction.'
          }
        },
        {
          q: {
            de: 'Unser Bild von der Milchstraße „von oben“ stammt woher?',
            zh: '“从上方看银河系”的图像是怎么来的？',
            en: 'Where does our picture of the Milky Way "from above" come from?'
          },
          options: [
            { de: 'von einer Raumsonde, die hinausgeflogen ist', zh: '来自飞出去的探测器', en: 'from a space probe that flew out' },
            { de: 'aus Messungen von innen und Berechnungen', zh: '根据内部的测量和计算', en: 'from measurements from inside and calculations' },
            { de: 'von einem Foto der Raumstation', zh: '来自空间站的照片', en: 'from a photo taken by the space station' }
          ],
          answer: 1,
          explain: {
            de: 'Selbst mit Lichtgeschwindigkeit bräuchte eine Sonde Tausende Jahre hinaus und das Bild ebenso lange zurück.',
            zh: '即使以光速飞行，探测器也要几千年才能出去，照片传回来也要一样久。',
            en: 'Even at the speed of light a probe would need thousands of years to get out, and the picture just as long to come back.'
          }
        }
      ]
    }
  ]
});
