/* O-C02 · Zerstreuungslinsen / 凹透镜 / Diverging lenses */
Lab.lesson({
  id: 'O-C02',
  requires: ['sims/lens2.js', { src: 'sims/lens2_3d.js', module: true }],
  sim: () => Sims.lens2_3d({ obj: 'candle', x1: 65, g: 40, f1: -20, view: 'screen', s: 10,
    opts: { f1: [-20, 10], f2: [-20], view: true, eyeGap: 25, ref: 'same', gMax: 60 } }),
  steps: [
    {
      type: 'explain',
      sim: { x1: 65, g: 40, f1: -20, two: false, view: 'screen', s: 10, rays: true, hideImg: false, locked: ['g', 'f1', 'two', 'd', 'f2', 's', 'view'] },
      text: {
        de: 'Eine [[zerstreuungslinse]] ist in der Mitte **dünner** als am Rand. Sie bricht paralleles Licht so, dass es **auseinanderläuft** – als käme es von einem Punkt **vor** der Linse. Dieser Punkt ist ihr (virtueller) [[brennpunkt]].\n\nDamit man die beiden Linsenarten unterscheiden kann, gibt man die [[brennweite]] einer Zerstreuungslinse **negativ** an. Unsere Linse hat **f = −20 cm**.',
        zh: '[[zerstreuungslinse]]中间**薄**、边缘厚。平行光经过它以后会**发散开**——好像是从透镜**前方**的某一点发出来的。这一点就是它的（虚）[[brennpunkt]]。\n\n为了区分两种透镜，凹透镜的[[brennweite]]记作**负值**。我们这块透镜 **f = −20 cm**。',
        en: 'A [[zerstreuungslinse]] is **thinner** in the middle than at the edge. It bends parallel light so that it **spreads out** – as if it came from a point **in front of** the lens. This point is its (virtual) [[brennpunkt]].\n\nTo tell the two kinds of lens apart, the [[brennweite]] of a diverging lens is given as **negative**. Our lens has **f = −20 cm**.'
      }
    },
    {
      type: 'predict',
      sim: { rays: false, hideImg: true, locked: ['g', 'f1', 'two', 'd', 'f2', 's', 'view', 'rays'] },
      text: {
        de: 'Die Kerze steht 40 cm vor der Zerstreuungslinse. Wo findest du auf dem Schirm ein scharfes Bild?',
        zh: '蜡烛在凹透镜前 40 cm。光屏放在哪里能得到清晰的像？',
        en: 'The candle is 40 cm in front of the diverging lens. Where do you find a sharp image on the screen?'
      },
      options: [
        { de: 'Nirgends', zh: '放在哪里都没有', en: 'Nowhere' },
        { de: 'Etwa 13 cm hinter der Linse', zh: '透镜后大约 13 cm 处', en: 'About 13 cm behind the lens' },
        { de: 'Etwa 40 cm hinter der Linse', zh: '透镜后大约 40 cm 处', en: 'About 40 cm behind the lens' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { rays: true, hideImg: false, locked: ['g', 'f1', 'two', 'd', 'f2', 'view'] },
      text: {
        de: 'Schiebe den Schirm langsam nach hinten – bis **mindestens 30 cm** hinter die Linse – und suche ein scharfes Bild.',
        zh: '把光屏慢慢往后移——至少移到透镜后 **30 cm**——找一找清晰的像。',
        en: 'Slowly move the screen backwards – to **at least 30 cm** behind the lens – and look for a sharp image.'
      },
      goal: s => s.s >= 30,
      done: {
        de: 'Kein Bild – nur ein Lichtfleck, der immer größer und blasser wird. Die Strahlen laufen hinter der Linse **auseinander** und treffen sich nie. Eine Zerstreuungslinse erzeugt **kein** [[reelles_bild]].',
        zh: '没有像——只有一块越来越大、越来越暗的光斑。光线经过透镜后**彼此分开**，永远不会相交。凹透镜**不能**成[[reelles_bild]]。',
        en: 'No image – just a patch of light that gets bigger and fainter. Behind the lens the rays **spread apart** and never meet. A diverging lens produces **no** [[reelles_bild]].'
      }
    },
    {
      type: 'task',
      sim: { locked: ['g', 'f1', 'two', 'd', 'f2', 's'] },
      text: {
        de: 'Nimm den Schirm weg und **schau selbst durch die Linse**: Wähle bei „Beobachten mit“ das **Auge**. Das Auge ist etwa 25 cm hinter der Linse.',
        zh: '拿走光屏，**自己透过透镜看**：在“观察方式”里选择**眼睛**。眼睛在透镜后大约 25 cm 处。',
        en: 'Take the screen away and **look through the lens yourself**: choose **eye** under "Observe with". The eye is about 25 cm behind the lens.'
      },
      goal: s => s.view === 'eye',
      done: {
        de: 'Jetzt siehst du die Kerze – **aufrecht und kleiner** als ohne Linse (rechtes Bild). Die Strahlen scheinen von einem Punkt **vor** der Linse zu kommen (gestrichelte Verlängerungen in der Skizze). Dort liegt ein [[virtuelles_bild]].',
        zh: '现在你看到蜡烛了——它是**正立、缩小**的（右边的图），比不用透镜时小。光线好像是从透镜**前方**的一点发出的（光路图里的虚线延长线）。那里有一个[[virtuelles_bild]]。',
        en: 'Now you see the candle – **upright and smaller** than without the lens (right picture). The rays seem to come from a point **in front of** the lens (dashed extensions in the sketch). A [[virtuelles_bild]] is there.'
      }
    },
    {
      type: 'task',
      sim: { view: 'eye', locked: ['f1', 'two', 'd', 'f2', 's', 'view'] },
      text: {
        de: 'Verschiebe die Kerze weit nach vorn oder hinten (um mindestens 15 cm). Wie verändert sich das Bild?',
        zh: '把蜡烛向前或向后移动一大段（至少 15 cm）。像有什么变化？',
        en: 'Move the candle a long way forwards or backwards (by at least 15 cm). How does the image change?'
      },
      goal: s => s.view === 'eye' && Math.abs(s.g - 40) >= 15,
      done: {
        de: 'Egal, wo die Kerze steht: Das Bild ist immer **virtuell, aufrecht und verkleinert** und liegt zwischen dem Brennpunkt und der Linse. So funktioniert ein **Türspion**: Man sieht den ganzen Flur verkleinert.',
        zh: '不论蜡烛放在哪里，像总是**正立、缩小的虚像**，位于焦点和透镜之间。**门上的猫眼**就是这样：从里面能看到缩小了的整个走廊。',
        en: 'Wherever the candle is: the image is always **virtual, upright and smaller** and lies between the focal point and the lens. This is how a **door peephole** works: you see the whole corridor, made smaller.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['g', 'f1', 'two', 'd', 'f2', 's', 'view'] },
      text: {
        de: 'Auch Zerstreuungslinsen haben eine [[brechkraft]] D = 1/f – sie ist **negativ**. Für f = −20 cm = −0,2 m gilt:\n\n<span class="formula">D = 1/(−0,2 m) = −5 dpt</span>\n\nSolche Gläser hat eine Brille für **Kurzsichtige** (vergleiche die Lektion „Auge und Brille“).',
        zh: '凹透镜也有[[brechkraft]] D = 1/f——它是**负的**。f = −20 cm = −0.2 m 时：\n\n<span class="formula">D = 1/(−0.2 m) = −5 dpt</span>\n\n**近视**眼镜用的就是这种镜片（参见“眼睛与眼镜”一课）。',
        en: 'Diverging lenses also have a [[brechkraft]] D = 1/f – it is **negative**. For f = −20 cm = −0.2 m:\n\n<span class="formula">D = 1/(−0.2 m) = −5 dpt</span>\n\nGlasses for **short-sighted** people have such lenses (compare the lesson "The eye and glasses").'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['g', 'f1', 'two', 'd', 'f2', 's', 'view'] },
      text: {
        de: 'Eine Sammellinse mit f = 10 cm (+10 dpt) und die Zerstreuungslinse mit f = −20 cm (−5 dpt) werden **direkt aneinandergelegt**. Wie wirken sie zusammen?',
        zh: '把一块 f = 10 cm（+10 dpt）的凸透镜和这块 f = −20 cm（−5 dpt）的凹透镜**紧贴在一起**。它们合起来起什么作用？',
        en: 'A converging lens with f = 10 cm (+10 dpt) and the diverging lens with f = −20 cm (−5 dpt) are **placed right against each other**. How do they act together?'
      },
      options: [
        { de: 'Wie eine Sammellinse mit +5 dpt, also f = 20 cm', zh: '相当于一块 +5 dpt 的凸透镜，也就是 f = 20 cm', en: 'Like a converging lens of +5 dpt, i.e. f = 20 cm' },
        { de: 'Wie eine Zerstreuungslinse mit −15 dpt', zh: '相当于一块 −15 dpt 的凹透镜', en: 'Like a diverging lens of −15 dpt' },
        { de: 'Wie eine Sammellinse mit f = 10 cm – die Zerstreuungslinse ändert nichts', zh: '相当于 f = 10 cm 的凸透镜——凹透镜不起作用', en: 'Like a converging lens with f = 10 cm – the diverging lens changes nothing' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { x1: 45, g: 40, f1: 10, two: true, d: 0, f2: -20, view: 'screen', s: 20, locked: ['g', 'f1', 'two', 'd', 'f2', 'view'] },
      text: {
        de: 'Hier liegen beide Linsen aneinander, die Kerze steht 40 cm davor. Suche mit dem Schirm das scharfe Bild.',
        zh: '两块透镜紧贴在一起，蜡烛在它们前面 40 cm。移动光屏，找到清晰的像。',
        en: 'Here both lenses lie against each other; the candle is 40 cm in front. Find the sharp image with the screen.'
      },
      goal: s => s.two && s.res.sharp,
      done: {
        de: 'Scharf bei **b = 40 cm = g** – das Bild ist gleich groß. Das passt genau zu einer Sammellinse mit f = 20 cm (g = b = 2f). Bei Linsen, die aneinanderliegen, **addieren sich die Brechkräfte**:\n\n<span class="formula">D = D₁ + D₂ = 10 dpt − 5 dpt = 5 dpt</span>\n\nSo kann man im Labor auch die Brennweite einer Zerstreuungslinse messen.',
        zh: '在 **b = 40 cm = g** 处清晰——像和物体一样大。这正好符合一块 f = 20 cm 的凸透镜（g = b = 2f）。紧贴在一起的透镜，**光焦度相加**：\n\n<span class="formula">D = D₁ + D₂ = 10 dpt − 5 dpt = 5 dpt</span>\n\n实验室里也可以用这种方法测凹透镜的焦距。',
        en: 'Sharp at **b = 40 cm = g** – the image is the same size. That fits a converging lens with f = 20 cm exactly (g = b = 2f). For lenses touching each other, **the refractive powers add up**:\n\n<span class="formula">D = D₁ + D₂ = 10 dpt − 5 dpt = 5 dpt</span>\n\nThis is also how you can measure the focal length of a diverging lens in the lab.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<table class="meter-table"><tr><th></th><th>Sammellinse</th><th>Zerstreuungslinse</th></tr><tr><td>Form</td><td>Mitte dicker</td><td>Mitte dünner</td></tr><tr><td>Paralleles Licht</td><td>wird gesammelt</td><td>läuft auseinander</td></tr><tr><td>f und D</td><td>positiv</td><td>negativ</td></tr><tr><td>Bilder</td><td>reell oder virtuell</td><td>immer virtuell, aufrecht, verkleinert</td></tr><tr><td>Beispiele</td><td>Lupe, Kamera, Lesebrille</td><td>Türspion, Brille für Kurzsichtige</td></tr></table>\n\nLiegen Linsen aneinander, addieren sich ihre Brechkräfte.',
        zh: '**小结**\n\n<table class="meter-table"><tr><th></th><th>凸透镜</th><th>凹透镜</th></tr><tr><td>形状</td><td>中间厚</td><td>中间薄</td></tr><tr><td>平行光</td><td>被会聚</td><td>被发散</td></tr><tr><td>f 和 D</td><td>正</td><td>负</td></tr><tr><td>成像</td><td>实像或虚像</td><td>总是正立、缩小的虚像</td></tr><tr><td>例子</td><td>放大镜、照相机、老花镜</td><td>猫眼、近视眼镜</td></tr></table>\n\n透镜紧贴在一起时，光焦度相加。',
        en: '**Summary**\n\n<table class="meter-table"><tr><th></th><th>Converging lens</th><th>Diverging lens</th></tr><tr><td>Shape</td><td>thicker in the middle</td><td>thinner in the middle</td></tr><tr><td>Parallel light</td><td>is collected</td><td>spreads out</td></tr><tr><td>f and D</td><td>positive</td><td>negative</td></tr><tr><td>Images</td><td>real or virtual</td><td>always virtual, upright, smaller</td></tr><tr><td>Examples</td><td>magnifier, camera, reading glasses</td><td>door peephole, glasses for short sight</td></tr></table>\n\nFor lenses touching each other, the refractive powers add up.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welches Bild erzeugt eine Zerstreuungslinse von einer Kerze?', zh: '凹透镜成的蜡烛的像是怎样的？', en: 'What image of a candle does a diverging lens produce?' },
          options: [{ de: 'virtuell, aufrecht, verkleinert', zh: '正立、缩小的虚像', en: 'virtual, upright, smaller' }, { de: 'reell, umgekehrt, verkleinert', zh: '倒立、缩小的实像', en: 'real, upside down, smaller' }, { de: 'virtuell, aufrecht, vergrößert', zh: '正立、放大的虚像', en: 'virtual, upright, larger' }],
          answer: 0,
          explain: { de: 'Hinter einer Zerstreuungslinse laufen die Strahlen auseinander; sie scheinen von einem Punkt vor der Linse zu kommen. Das Bild ist deshalb immer virtuell, aufrecht und kleiner als der Gegenstand – egal, wo die Kerze steht.', zh: '光线经过凹透镜后发散，看起来像从透镜前面的某一点发出的。所以像总是正立、缩小的虚像——无论蜡烛放在哪里。', en: 'Behind a diverging lens the rays spread apart; they seem to come from a point in front of the lens. The image is therefore always virtual, upright and smaller than the object – wherever the candle stands.' }
        },
        {
          q: { de: 'Welche Brechkraft hat eine Linse mit f = −25 cm?', zh: 'f = −25 cm 的透镜，光焦度是多少？', en: 'What is the refractive power of a lens with f = −25 cm?' },
          options: [{ de: '−4 dpt', zh: '−4 dpt', en: '−4 dpt' }, { de: '−25 dpt', zh: '−25 dpt', en: '−25 dpt' }, { de: '+4 dpt', zh: '+4 dpt', en: '+4 dpt' }],
          answer: 0,
          explain: { de: 'D = 1/(−0,25 m) = −4 dpt.', zh: 'D = 1/(−0.25 m) = −4 dpt。', en: 'D = 1/(−0.25 m) = −4 dpt.' }
        },
        {
          q: { de: 'Eine Linse mit +8 dpt und eine mit −3 dpt liegen aneinander. Wie groß ist die gesamte Brechkraft?', zh: '+8 dpt 和 −3 dpt 的两块透镜紧贴在一起。总光焦度是多少？', en: 'A +8 dpt lens and a −3 dpt lens touch each other. What is the total refractive power?' },
          options: [{ de: '+5 dpt', zh: '+5 dpt', en: '+5 dpt' }, { de: '+11 dpt', zh: '+11 dpt', en: '+11 dpt' }, { de: '−24 dpt', zh: '−24 dpt', en: '−24 dpt' }],
          answer: 0,
          explain: { de: 'Bei dünnen Linsen, die direkt aneinanderliegen, addieren sich die Brechkräfte: +8 dpt + (−3 dpt) = +5 dpt. Das Paar wirkt wie eine schwächere Sammellinse.', zh: '紧贴在一起的薄透镜，光焦度相加：+8 dpt + (−3 dpt) = +5 dpt。这一对透镜相当于一个较弱的凸透镜。', en: 'For thin lenses placed right against each other the powers add up: +8 dpt + (−3 dpt) = +5 dpt. The pair acts like a weaker converging lens.' }
        },
        {
          q: { de: 'Wie erkennt man eine Zerstreuungslinse, wenn man sie in die Hand nimmt?', zh: '拿在手里时，怎样认出凹透镜？', en: 'How can you recognise a diverging lens when you hold it?' },
          options: [{ de: 'Sie ist am Rand dicker als in der Mitte; Schrift dahinter wirkt kleiner.', zh: '边缘比中间厚；透过它看文字会变小。', en: 'It is thicker at the edge than in the middle; writing behind it looks smaller.' }, { de: 'Sie ist in der Mitte dicker; Schrift wirkt größer.', zh: '中间比边缘厚；文字看起来变大。', en: 'It is thicker in the middle; writing looks bigger.' }, { de: 'Sie ist immer blau gefärbt.', zh: '它总是蓝色的。', en: 'It is always tinted blue.' }],
          answer: 0,
          explain: { de: 'Zerstreuungslinsen sind am Rand dicker als in der Mitte (konkav). Was man durch sie sieht, wirkt kleiner. Eine Sammellinse ist in der Mitte dicker und wirkt als Lupe.', zh: '凹透镜边缘比中间厚。透过它看东西会显得更小。凸透镜中间厚，可以当放大镜用。', en: 'Diverging lenses are thicker at the edge than in the middle (concave). Things seen through them look smaller. A converging lens is thicker in the middle and acts as a magnifier.' }
        }
      ]
    }
  ]
});
