/* L-B03 · Mikroskopieren: scharf stellen, finden, messen / 使用显微镜：调焦、寻找、测量 / Using a microscope: focusing, finding, measuring */
Lab.lesson({
  id: 'L-B03',
  requires: [{ src: 'sims/mikro3d.js', module: true }],
  sim: () => Sims.mikro3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { probe: 'f', obj: 4, fok: -4, x: 0, iod: false, flach: false, hide: true, reset: true, locked: ['obj', 'fok', 'x', 'iod', 'flach', 'tipp'] },
      text: {
        de: 'Ein Lichtmikroskop vergrößert in zwei Stufen: zuerst das **Objektiv** direkt über dem Objektträger, dann das **Okular**, in das du schaust.\n\nDrei Regeln für den Anfang:\n\n- Beginne immer mit dem **kleinsten** Objektiv (4×).\n- Von der Seite schauen, wenn das Objektiv nah ans Glas kommt.\n- Erst scharf stellen, dann stärker vergrößern.',
        zh: '光学显微镜分两级放大：先是载玻片正上方的**物镜**，然后是你眼睛看进去的**目镜**。\n\n开始时记住三条规则：\n\n- 总是从**最小**的物镜（4×）开始。\n- 物镜靠近玻片时，从侧面看着。\n- 先调清晰，再加大倍数。',
        en: 'A light microscope magnifies in two stages: first the **objective** right above the slide, then the **eyepiece** you look into.\n\nThree rules to start with:\n\n- Always begin with the **smallest** objective (4×).\n- Look from the side when the objective comes close to the glass.\n- Focus first, then increase the magnification.'
      }
    },
    {
      type: 'predict',
      sim: { probe: 'f', obj: 4, fok: -4, x: 0, iod: false, flach: false, hide: true, locked: ['obj', 'fok', 'x', 'iod', 'flach', 'tipp'] },
      text: {
        de: 'Auf dem Objektträger klebt ein winziges, aufrecht gedrucktes **F**. Wie siehst du es im Mikroskop?',
        zh: '载玻片上贴着一个很小的、正着印的 **F**。在显微镜里看到的是什么样？',
        en: 'On the slide there is a tiny, upright printed **F**. How do you see it in the microscope?'
      },
      options: [
        { de: 'aufrecht und richtig herum', zh: '正立，方向不变', en: 'upright and the right way round' },
        { de: 'auf dem Kopf, aber nicht seitenverkehrt', zh: '上下颠倒，左右不变', en: 'upside down but not reversed left to right' },
        { de: 'auf dem Kopf und seitenverkehrt', zh: '上下颠倒，左右也相反', en: 'upside down and reversed left to right' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { probe: 'f', obj: 4, fok: -4, x: 0, iod: false, flach: false, reset: true, locked: ['obj', 'x', 'iod', 'flach', 'tipp'] },
      text: { de: 'Stelle das F **scharf**.', zh: '把 F 调**清晰**。', en: 'Bring the F into **focus**.' },
      goal: s => s.seen.includes('s:f:4'),
      done: {
        de: 'Das F ist um eine halbe Drehung gedreht: oben ist unten, links ist rechts. Das liegt an den Linsen, und man gewöhnt sich daran.',
        zh: 'F 转了半圈：上变下，左变右。这是透镜造成的，慢慢就习惯了。',
        en: 'The F is turned by half a turn: up is down, left is right. This is caused by the lenses, and one gets used to it.'
      }
    },
    {
      type: 'task',
      sim: { probe: 'f', obj: 4, fok: 5, x: 1.5, iod: false, flach: false, reset: true, locked: ['obj', 'fok', 'iod', 'flach', 'tipp'] },
      text: {
        de: 'Der Objektträger liegt nicht richtig. Das F ist im Bild ganz **links**. Schiebe den Objektträger, bis das F genau in der **Mitte** steht.',
        zh: '载玻片没放好，F 出现在视野最**左边**。移动载玻片，让 F 正好在**中间**。',
        en: 'The slide is not placed properly. In the image the F is far to the **left**. Move the slide until the F is exactly in the **middle**.'
      },
      goal: s => s.x === 0,
      done: {
        de: 'Das Bild sollte nach rechts wandern, also musstest du den Objektträger nach **links** schieben. Im Mikroskop bewegt sich alles umgekehrt.',
        zh: '要让图像往右走，载玻片就得往**左**推。在显微镜里，一切移动都是反的。',
        en: 'The image had to move to the right, so you had to push the slide to the **left**. In the microscope everything moves the opposite way.'
      }
    },
    {
      type: 'predict',
      sim: { probe: 'zwiebel', obj: 4, fok: 5, x: 0, iod: false, flach: false, hide: true, reset: true, locked: ['obj', 'fok', 'x', 'iod', 'flach', 'tipp'] },
      text: {
        de: 'Das Okular vergrößert 10-fach, das Objektiv 40-fach. Wie stark ist die gesamte Vergrößerung?',
        zh: '目镜放大 10 倍，物镜放大 40 倍。总放大倍数是多少？',
        en: 'The eyepiece magnifies 10 times, the objective 40 times. What is the total magnification?'
      },
      options: [{ de: '50-fach', zh: '50 倍', en: '50 times' }, { de: '400-fach', zh: '400 倍', en: '400 times' }, { de: '4000-fach', zh: '4000 倍', en: '4000 times' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { probe: 'zwiebel', obj: 4, fok: 5, x: 0, iod: false, flach: true, reset: true, locked: ['x', 'tipp'] },
      text: {
        de: 'Jetzt ein Stück **Zwiebelhaut** in einem Tropfen Wasser. Die schwarz umrandeten Kreise sind Luftblasen: Das Deckglas ist flach daraufgefallen.\n\nMach es besser und finde die **Zellkerne**: Deckglas schräg absenken, anfärben, Objektiv 40× wählen, scharf stellen.',
        zh: '现在是水滴里的一小片**洋葱表皮**。带黑边的圆圈是气泡：盖玻片是平着掉下去的。\n\n重新做好，并找到**细胞核**：斜着放盖玻片、染色、选 40× 物镜、调清晰。',
        en: 'Now a piece of **onion skin** in a drop of water. The circles with black rims are air bubbles: the cover glass was dropped flat onto it.\n\nDo better and find the **cell nuclei**: lower the cover glass at a slant, stain, choose the 40× objective, focus.'
      },
      goal: s => s.seen.includes('kern'),
      done: {
        de: 'Jede Zelle hat genau einen braun gefärbten [[zellkern|Zellkern]]. Ohne Iodlösung ist er fast durchsichtig. Anfärben macht sichtbar, was schon da war.',
        zh: '每个细胞正好有一个染成棕色的[[zellkern|细胞核]]。不加碘液时它几乎是透明的。染色只是让本来就在的东西显露出来。',
        en: 'Every cell has exactly one [[zellkern|nucleus]], stained brown. Without iodine solution it is almost transparent. Staining makes visible what was already there.'
      }
    },
    {
      type: 'predict',
      sim: { probe: 'zwiebel', obj: 10, fok: 4, x: 0, iod: true, flach: false, reset: true, locked: ['obj', 'fok', 'x', 'iod', 'flach', 'tipp'] },
      text: {
        de: 'Mit dem 10×-Objektiv ist der sichtbare Kreis **1,8 mm** breit. Wie breit ist der Ausschnitt mit dem 40×-Objektiv?',
        zh: '用 10× 物镜时，看到的圆形区域宽 **1.8 mm**。换成 40× 物镜，看到的区域有多宽？',
        en: 'With the 10× objective the visible circle is **1.8 mm** wide. How wide is the section with the 40× objective?'
      },
      options: [{ de: '7,2 mm', zh: '7.2 mm', en: '7.2 mm' }, { de: '1,8 mm', zh: '1.8 mm', en: '1.8 mm' }, { de: '0,45 mm', zh: '0.45 mm', en: '0.45 mm' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { probe: 'zwiebel', obj: 10, fok: 4, x: 0, iod: true, flach: false, tipp: 0, messen: true, reset: true, locked: ['obj', 'fok', 'iod', 'flach'] },
      text: {
        de: 'Jetzt wird das Mikroskop zum **Lineal**. Der Kreis ist 1,8 mm breit. Zähle, wie viele Zellen in der Mitte **der Länge nach** hintereinander hineinpassen, und wähle die Länge einer Zelle.',
        zh: '现在把显微镜当**尺子**用。圆形视野宽 1.8 mm。数一数中间一行**沿长边方向**能排下几个细胞，再选出一个细胞的长度。',
        en: 'Now the microscope becomes a **ruler**. The circle is 1.8 mm wide. Count how many cells fit **lengthwise** one after the other across the middle, and choose the length of one cell.'
      },
      goal: s => s.tipp === 0.3,
      done: {
        de: 'Etwa 6 Zellen: 1,8 mm : 6 = **0,3 mm**. Zwiebelzellen sind für Zellen riesig. Je mehr Zellen man zählt, desto genauer wird der Mittelwert.',
        zh: '大约 6 个细胞：1.8 mm ÷ 6 = **0.3 mm**。洋葱细胞在细胞里算是巨大的。数的细胞越多，平均值就越准。',
        en: 'About 6 cells: 1.8 mm : 6 = **0.3 mm**. Onion cells are huge for cells. The more cells one counts, the more exact the mean becomes.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Okular 10×, Objektiv 4×. Wie groß ist die Vergrößerung?', zh: '目镜 10×，物镜 4×。放大倍数是多少？', en: 'Eyepiece 10×, objective 4×. What is the magnification?' },
          options: [{ de: '14×', zh: '14×', en: '14×' }, { de: '40×', zh: '40×', en: '40×' }, { de: '400×', zh: '400×', en: '400×' }],
          answer: 1,
          explain: { de: '10 · 4 = 40', zh: '10 × 4 = 40', en: '10 · 4 = 40' }
        },
        {
          q: {
            de: 'Ein Wassertierchen schwimmt im Bild nach oben aus dem Kreis. Wohin schiebst du den Objektträger, um es zurückzuholen?',
            zh: '一只水中小生物在图像里从上方游出视野。要把它找回来，载玻片该往哪边推？',
            en: 'A tiny water animal swims out of the circle at the top of the image. Which way do you push the slide to bring it back?'
          },
          options: [
            { de: 'nach oben, von dir weg', zh: '往上，推离自己', en: 'up, away from you' },
            { de: 'nach unten, zu dir hin', zh: '往下，拉向自己', en: 'down, towards you' },
            { de: 'nach links', zh: '往左', en: 'to the left' }
          ],
          answer: 0,
          explain: { de: 'Das Bild soll nach unten wandern, also schiebt man nach oben.', zh: '要让图像往下走，就把玻片往上推。', en: 'The image should move down, so one pushes up.' }
        },
        {
          q: {
            de: 'Ein Bildfeld ist 0,45 mm breit. Neun gleich große Pollenkörner passen genau nebeneinander hinein. Wie breit ist ein Korn?',
            zh: '视野宽 0.45 mm，正好能并排放下九粒一样大的花粉。一粒花粉有多宽？',
            en: 'A field of view is 0.45 mm wide. Nine pollen grains of equal size fit exactly side by side. How wide is one grain?'
          },
          options: [{ de: '0,05 mm', zh: '0.05 mm', en: '0.05 mm' }, { de: '0,5 mm', zh: '0.5 mm', en: '0.5 mm' }, { de: '4,05 mm', zh: '4.05 mm', en: '4.05 mm' }],
          answer: 0,
          explain: { de: '0,45 : 9 = 0,05', zh: '0.45 ÷ 9 = 0.05', en: '0.45 : 9 = 0.05' }
        }
      ]
    }
  ]
});
