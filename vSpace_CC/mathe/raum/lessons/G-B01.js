/* G-B01 · Schrägbilder und Ansichten / 斜二测画法和三视图 / Oblique drawings and views */
const LOCK_ALL = ['cam'];
/** small top-view drawing for the answer options: cells [x, y] (y = backwards, drawn upwards) */
const grid = cells => {
  const c = 16, W = 4 * c, H = 3 * c;
  const r = cells.map(([x, y]) => `<rect x="${x * c + 2}" y="${H - (y + 1) * c + 2}" width="${c}" height="${c}" fill="#e9c46a" stroke="#24302c" stroke-width="1.5"/>`).join('');
  const svg = `<svg class="opt-svg" viewBox="0 0 ${W + 4} ${H + 4}" width="${W + 4}" height="${H + 4}" aria-hidden="true">${r}</svg>`;
  return { de: svg, zh: svg, en: svg };
};
Lab.lesson({
  id: 'G-B01',
  requires: ['sims/views.js', { src: 'sims/views3d.js', module: true }],
  sim: () => Sims.views3d({ build: 'P', views: [] }),
  steps: [
    {
      type: 'explain',
      sim: { build: 'P', views: [], cam: 'free', reset: true, locked: LOCK_ALL },
      text: {
        de: 'Ein kleines Gebäude aus 6 Würfeln. Wie zeichnet man so einen [[koerper]] auf flaches Papier? Zwei Wege:\n\n<ul><li>Man zeichnet ihn genau von vorn, von oben und von der Seite – das sind drei [[ansicht]]en.</li><li>Man zeichnet ein [[schraegbild]], das räumlich aussieht.</li></ul>Der rote Pfeil auf der Platte zeigt nach vorn.',
        zh: '一座由 6 个小正方体搭成的小房子。怎样把这样一个[[koerper]]画到平平的纸上？有两种方法：\n\n<ul><li>分别从正前方、正上方和侧面画它——这就是三个[[ansicht]]。</li><li>画一张看起来有立体感的[[schraegbild]]。</li></ul>底板上的红色箭头指向前方。',
        en: 'A small building made of 6 cubes. How do you draw such a [[koerper]] on flat paper? Two ways:\n\n<ul><li>You draw it exactly from the front, from above and from the side – three [[ansicht]]s.</li><li>You draw an [[schraegbild]] that looks three-dimensional.</li></ul>The red arrow on the board points to the front.'
      }
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Schau dir das Gebäude **von vorn**, **von oben** und **von rechts** an (Knöpfe unten).',
        zh: '用下面的按钮，分别**从前面**、**从上面**和**从右面**看这座房子。',
        en: 'Look at the building **from the front**, **from above** and **from the right** (buttons below).'
      },
      goal: s => ['front', 'top', 'right'].every(k => s.seen.includes(`cam|${k}|P`)),
      done: {
        de: 'Von jeder Seite sieht man nur eine flache Figur aus Quadraten. Unten sind die drei Ansichten jetzt gezeichnet: Vorderansicht, Draufsicht und Seitenansicht.',
        zh: '从每一面看，都只能看到由正方形组成的平面图形。下面已经画出了三个视图：主视图、俯视图和右视图。',
        en: 'From each side you only see a flat figure of squares. The three views are now drawn below: front view, top view and side view.'
      }
    },
    {
      type: 'explain',
      sim: { views: ['front', 'top', 'right'], cam: 'free' },
      text: {
        de: 'Zusammen beschreiben die drei Ansichten das Gebäude: Die Vorderansicht zeigt Breite und Höhe, die Draufsicht Breite und Tiefe, die Seitenansicht Tiefe und Höhe. Höhe sieht man also nicht von oben, Tiefe nicht von vorn – jede Ansicht verschluckt eine Richtung.',
        zh: '三个视图合起来描述了这座房子：主视图显示宽和高，俯视图显示宽和深，右视图显示深和高。所以从上面看不出高度，从前面看不出深度——每个视图都“吞掉”了一个方向。',
        en: 'Together the three views describe the building: the front view shows width and height, the top view width and depth, the side view depth and height. So you cannot see height from above, or depth from the front – each view swallows one direction.'
      }
    },
    {
      type: 'predict',
      sim: { build: 'T', views: [], cam: 'free', locked: LOCK_ALL },
      text: {
        de: 'Ein neues Gebäude aus 5 Würfeln. Wie sieht seine **Draufsicht** aus (hinten ist oben)?',
        zh: '一座新的房子，由 5 个小正方体搭成。它的**俯视图**是什么样的（后面画在上方）？',
        en: 'A new building of 5 cubes. What does its **top view** look like (the back is at the top)?'
      },
      options: [
        grid([[0, 0], [1, 0], [2, 0]]),
        grid([[0, 0], [1, 0], [2, 0], [1, 1], [1, 2]]),
        grid([[0, 0], [1, 0], [2, 0], [1, 1]])
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { locked: [] },
      text: {
        de: 'Prüfe es: Schau das Gebäude von oben an.',
        zh: '检验一下：从上面看这座房子。',
        en: 'Check it: look at the building from above.'
      },
      goal: s => s.seen.includes('cam|top|T'),
      done: {
        de: 'Vier Quadrate in T-Form – obwohl es 5 Würfel sind: Der Würfel oben in der Mitte sitzt genau auf einem anderen und verschwindet in der Draufsicht.',
        zh: '四个正方形排成 T 形——尽管有 5 个小正方体：上面中间的那个正好叠在另一个上，在俯视图里看不见。',
        en: 'Four squares in a T shape – although there are 5 cubes: the cube on top in the middle sits exactly on another one and disappears in the top view.'
      }
    },
    {
      type: 'explain',
      sim: { build: 'P', views: ['oblique'], cam: 'free', locked: [] },
      text: {
        de: 'Ein [[schraegbild]] zeichnet man (in der Kavalierperspektive) so:\n\n<ul><li>Die Vorderseite in wahrer Größe.</li><li>Alle Kanten, die nach hinten laufen, unter 45° schräg nach rechts oben.</li><li>Diese Kanten nur **halb so lang** zeichnen.</li></ul>Dann wirkt der Körper räumlich, und man kann trotzdem Maße abmessen.',
        zh: '[[schraegbild]]（斜二测画法）是这样画的：\n\n<ul><li>正面按真实大小画。</li><li>所有向后伸的棱，都画成向右上方倾斜 45°。</li><li>这些棱只画**一半长**。</li></ul>这样立体看起来有空间感，同时还能量出尺寸。',
        en: 'An [[schraegbild]] (cabinet projection) is drawn like this:\n\n<ul><li>The front face at true size.</li><li>All edges running backwards at 45°, slanting up to the right.</li><li>These edges drawn only **half as long**.</li></ul>Then the solid looks three-dimensional and you can still measure lengths.'
      }
    },
    {
      type: 'predict',
      sim: { build: 'stairs', views: ['front'], cam: 'front', locked: LOCK_ALL },
      text: {
        de: 'Hier siehst du eine Treppe genau von vorn – und unten ihre Vorderansicht. Aus wie vielen Würfeln besteht sie?',
        zh: '这里是从正前方看的一段台阶——下面是它的主视图。它由多少个小正方体组成？',
        en: 'Here you see a staircase exactly from the front – with its front view below. How many cubes is it made of?'
      },
      options: [
        { de: '6', zh: '6', en: '6' },
        { de: 'Das kann man aus der Vorderansicht allein nicht sicher sagen.', zh: '只看主视图，没法确定。', en: 'You cannot tell for sure from the front view alone.' },
        { de: '9', zh: '9', en: '9' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { views: ['front', 'top', 'right'], locked: [] },
      text: {
        de: 'Schau die Treppe von oben und von rechts an, drehe sie dann frei und zähle die Würfel.',
        zh: '从上面和右面看这段台阶，再自由旋转，数一数小正方体。',
        en: 'Look at the staircase from above and from the right, then turn it freely and count the cubes.'
      },
      goal: s => s.seen.includes('cam|top|stairs') && s.seen.includes('cam|right|stairs'),
      done: {
        de: 'Die Treppe ist 2 Würfel tief: 2 · (3 + 2 + 1) = 12 Würfel. Die Vorderansicht zeigt nur 6 Quadrate – die hintere Reihe ist verdeckt. Mehrere Ansichten zusammen verraten viel mehr als eine – ganz sicher bist du erst, wenn du die Treppe auch von hinten siehst.',
        zh: '台阶有 2 个小正方体那么深：2 × (3 + 2 + 1) = 12 个。主视图只显示 6 个正方形——后面一排被挡住了。几个视图合起来比一个视图说明的多得多——但只有从后面也看过，才能完全确定。',
        en: 'The staircase is 2 cubes deep: 2 · (3 + 2 + 1) = 12 cubes. The front view shows only 6 squares – the back row is hidden. Several views together tell you much more than one – but you can only be quite sure once you have seen the staircase from behind too.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Zylinder (eine Dose) steht aufrecht auf dem Tisch. Wie sehen Vorderansicht und Draufsicht aus?', zh: '一个圆柱（罐子）竖立在桌上。它的主视图和俯视图是什么样的？', en: 'A cylinder (a tin) stands upright on the table. What do the front view and the top view look like?' },
          options: [{ de: 'beide Kreise', zh: '都是圆', en: 'both circles' }, { de: 'vorn ein Rechteck, oben ein Kreis', zh: '主视图是长方形，俯视图是圆', en: 'front a rectangle, top a circle' }, { de: 'vorn ein Kreis, oben ein Rechteck', zh: '主视图是圆，俯视图是长方形', en: 'front a circle, top a rectangle' }],
          answer: 1,
          explain: { de: 'Von vorn sieht man die Seite (Höhe × Durchmesser), von oben den runden Deckel.', zh: '从前面看到的是侧面（高 × 直径），从上面看到的是圆形的盖子。', en: 'From the front you see the side (height × diameter), from above the round lid.' }
        },
        {
          q: { de: 'Wie zeichnet man im Schrägbild eine 4 cm lange Kante, die nach hinten läuft?', zh: '在斜二测图里，一条向后伸、长 4 cm 的棱怎么画？', en: 'How do you draw a 4 cm edge running backwards in an oblique drawing?' },
          options: [{ de: '2 cm lang unter 45°', zh: '按 45° 画 2 cm 长', en: '2 cm long at 45°' }, { de: '4 cm lang unter 45°', zh: '按 45° 画 4 cm 长', en: '4 cm long at 45°' }, { de: '4 cm lang senkrecht', zh: '竖直画 4 cm 长', en: '4 cm long upright' }],
          answer: 0,
          explain: { de: 'Nach hinten laufende Kanten: 45° und halbe Länge.', zh: '向后伸的棱：45°，长度减半。', en: 'Edges running backwards: 45° and half length.' }
        },
        {
          q: { de: 'Welche Ansicht verrät nichts über die Höhe eines Gebäudes?', zh: '哪个视图看不出房子的高度？', en: 'Which view tells you nothing about the height of a building?' },
          options: [{ de: 'die Vorderansicht', zh: '主视图', en: 'the front view' }, { de: 'die Seitenansicht', zh: '右视图', en: 'the side view' }, { de: 'die Draufsicht', zh: '俯视图', en: 'the top view' }],
          answer: 2,
          explain: { de: 'Von oben sieht man Breite und Tiefe, aber nicht, wie hoch etwas ist.', zh: '从上面能看到宽和深，但看不出有多高。', en: 'From above you see width and depth, but not how high something is.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { build: 'P', views: ['front', 'top', 'right', 'oblique'], cam: 'free', locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Drei [[ansicht]]en: Vorderansicht (Breite × Höhe), Draufsicht (Breite × Tiefe), Seitenansicht (Tiefe × Höhe).</li><li>Jede Ansicht verdeckt etwas; mehrere zusammen verraten viel mehr (aber nicht immer alles).</li><li>[[schraegbild]]: Vorderseite in wahrer Größe, Tiefe unter 45° und halb so lang.</li></ul>',
        zh: '**小结**\n\n<ul><li>三个[[ansicht]]：主视图（宽 × 高），俯视图（宽 × 深），右视图（深 × 高）。</li><li>每个视图都会挡住一些东西；几个视图合起来说明的多得多（但不一定是全部）。</li><li>[[schraegbild]]：正面按真实大小，深度画成 45° 且长度减半。</li></ul>',
        en: '**Summary**\n\n<ul><li>Three [[ansicht]]s: front view (width × height), top view (width × depth), side view (depth × height).</li><li>Each view hides something; several together tell you much more (but not always everything).</li><li>[[schraegbild]]: front face at true size, depth at 45° and half as long.</li></ul>'
      }
    }
  ]
});
