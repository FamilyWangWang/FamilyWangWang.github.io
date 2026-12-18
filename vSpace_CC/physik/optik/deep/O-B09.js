/* O-B09 · Wissen: Die Lochkamera / 小孔照相机 / The pinhole camera */
Lab.deep({
  id: 'O-B09',
  lead: {
    de: 'Die [[lochkamera]] macht aus einem leuchtenden Gegenstand ein Bild auf einem Schirm – ganz ohne Linse, nur mit einem kleinen Loch. Das Bild steht **auf dem Kopf**, weil sich die Lichtstrahlen im Loch kreuzen. Seine Größe folgt aus **B = G · b / g**.',
    zh: '[[lochkamera]]不需要透镜，只靠一个小孔，就能让发光的物体在屏上成像。像是**倒立**的，因为光线在小孔处交叉。像的大小由 **B = G · b / g** 得出。',
    en: 'The [[lochkamera|pinhole camera]] turns a glowing object into an image on a screen – with no lens at all, just a small hole. The image is **upside down** because the light rays cross at the hole. Its size follows from **B = G · b / g**.'
  },
  seen: {
    de: `Du hattest einen dunklen Kasten mit einem Loch vorn und einem durchscheinenden Schirm hinten. Der Gegenstand war ein Pfeil, G = 10 cm hoch, 30 cm vor dem Loch (g = 30 cm). Der Schirm war 15 cm hinter dem Loch (b = 15 cm). Das Loch hatte 1 mm Durchmesser.

Auf dem Schirm erschien ein **umgekehrtes** Bild. Dann hast du Schirmabstand und Lochgröße verändert:

<table><tr><th>g</th><th>b</th><th>Loch</th><th>Bildhöhe B</th><th>Unschärfe</th></tr><tr><td>30 cm</td><td>15 cm</td><td>1 mm</td><td>5,0 cm</td><td>1,5 mm</td></tr><tr><td>30 cm</td><td>30 cm</td><td>1 mm</td><td>10,0 cm</td><td>2,0 mm</td></tr><tr><td>30 cm</td><td>15 cm</td><td>6 mm</td><td>5,0 cm</td><td>9,0 mm</td></tr></table>

Zeile 1 → 2: Du hast den Schirm von 15 cm auf 30 cm nach hinten gezogen. Das Bild wurde doppelt so hoch (von 5 cm auf 10 cm).

Zeile 1 → 3: Du hast nur das Loch vergrößert (von 1 mm auf 6 mm). Die Bildhöhe blieb bei 5 cm, aber das Bild wurde heller und die Unschärfe wuchs von 1,5 mm auf 9 mm: Jeder Punkt des Gegenstands wird zu einem Fleck.`,
    zh: `你用的是一个暗箱：前面有一个小孔，后面是半透明的屏。物体是一支箭头，高 G = 10 cm，在小孔前 30 cm 处（g = 30 cm）。屏在小孔后 15 cm 处（b = 15 cm）。小孔直径为 1 mm。

屏上出现了一个**倒立**的像。然后你改变了屏的距离和小孔的大小。实验室显示的结果如下：

<table><tr><th>g</th><th>b</th><th>小孔</th><th>像高 B</th><th>模糊宽度</th></tr><tr><td>30 cm</td><td>15 cm</td><td>1 mm</td><td>5.0 cm</td><td>1.5 mm</td></tr><tr><td>30 cm</td><td>30 cm</td><td>1 mm</td><td>10.0 cm</td><td>2.0 mm</td></tr><tr><td>30 cm</td><td>15 cm</td><td>6 mm</td><td>5.0 cm</td><td>9.0 mm</td></tr></table>

第 1 行 → 第 2 行：你把屏从 15 cm 向后移到 30 cm，像的高度变成了两倍（从 5 cm 变为 10 cm）。

第 1 行 → 第 3 行：你只把小孔开大（从 1 mm 到 6 mm）。像高仍是 5 cm，但像变亮了，模糊宽度从 1.5 mm 增大到 9 mm：物体上的每一个点都变成了一个光斑。`,
    en: `You had a dark box with a hole at the front and a translucent screen at the back. The object was an arrow, G = 10 cm tall, 30 cm in front of the hole (g = 30 cm). The screen was 15 cm behind the hole (b = 15 cm). The hole was 1 mm across.

An **upside-down** image appeared on the screen. Then you changed the screen distance and the hole size. The lab shows:

<table><tr><th>g</th><th>b</th><th>hole</th><th>image height B</th><th>blur</th></tr><tr><td>30 cm</td><td>15 cm</td><td>1 mm</td><td>5.0 cm</td><td>1.5 mm</td></tr><tr><td>30 cm</td><td>30 cm</td><td>1 mm</td><td>10.0 cm</td><td>2.0 mm</td></tr><tr><td>30 cm</td><td>15 cm</td><td>6 mm</td><td>5.0 cm</td><td>9.0 mm</td></tr></table>

Row 1 → 2: you pulled the screen back from 15 cm to 30 cm. The image became twice as tall (from 5 cm to 10 cm).

Row 1 → 3: you only made the hole bigger (from 1 mm to 6 mm). The image height stayed 5 cm, but the image got brighter and the blur grew from 1.5 mm to 9 mm: every point of the object becomes a patch.`
  },
  why: {
    de: `Licht breitet sich in einem Stoff wie Luft [[geradlinig]] aus. Jeder Punkt des leuchtenden Gegenstands sendet [[lichtstrahl|Lichtstrahlen]] in alle Richtungen aus. Die Wand des Kastens hält fast alle ab. Nur ein enges [[lichtbuendel|Lichtbündel]] läuft durch das Loch und trifft den Schirm an **einer** Stelle. So entsteht zu jedem Gegenstandspunkt ein Bildpunkt.

Warum steht es auf dem Kopf? Ein Strahl von der Pfeilspitze oben läuft schräg nach unten durch das Loch und trifft den Schirm unten. Ein Strahl vom Pfeilfuß läuft schräg nach oben und trifft den Schirm oben. Die Strahlen kreuzen sich genau im Loch.

Dass die Größe des Bildes nur von den Abständen abhängt, zeigt der [[strahlensatz]]: Gegenstand und Bild sind zwei ähnliche Dreiecke mit der Spitze im Loch.
Die Lochgröße entscheidet über **Schärfe und Helligkeit**. Ein winziges Loch lässt von jedem Punkt nur ein sehr schmales Bündel durch: scharf, aber wenig Licht. Ein großes Loch lässt viel Licht durch, aber jedes Bündel macht einen Fleck. Die Flecken überlappen sich, das Bild verschwimmt.`,
    zh: `光在空气这样的介质中[[geradlinig]]。发光物体上的每一点都向各个方向发出[[lichtstrahl]]。暗箱的壁挡住了几乎所有的光，只有一束很细的[[lichtbuendel]]穿过小孔，落在屏上的**一个**位置。于是物体上的每一点在屏上对应一个点——这就是像。

为什么像是倒立的？来自上方箭头尖端的光线斜向下穿过小孔，落在屏的下方；来自箭头底部的光线斜向上穿过小孔，落在屏的上方。光线恰好在小孔处交叉。

像的大小只取决于距离，这可以用[[strahlensatz]]说明：物体和像是两个相似三角形，顶点都在小孔处。
小孔的大小决定**清晰度和亮度**。很小的孔，每个点只有一束很细的光穿过：清晰，但光很少。大孔则透过很多光，但每束光都形成一个光斑。相邻点的光斑相互重叠，像就模糊了。`,
    en: `In a substance like air, light travels [[geradlinig|in straight lines]]. Every point of the glowing object sends out [[lichtstrahl|light rays]] in all directions. The wall of the box stops almost all of them. Only a narrow [[lichtbuendel|beam of light]] gets through the hole and hits the screen at **one** place. So every point of the object has one point on the screen – that is the image.

Why is it upside down? A ray from the arrow tip at the top runs slanting down through the hole and hits the screen at the bottom. A ray from the foot of the arrow runs slanting up and hits the screen at the top. The rays cross exactly at the hole.

That the size of the image depends only on the distances is shown by the [[strahlensatz|intercept theorem]]: object and image are two similar triangles with their tip at the hole.
The hole size decides **sharpness and brightness**. Through a tiny hole only a very narrow beam comes from each point: sharp, but little light. A big hole lets in plenty of light, but each beam makes a patch. The patches of neighbouring points overlap and the image blurs.`
  },
  formula: {
    intro: {
      de: 'Aus den ähnlichen Dreiecken folgt: Bildhöhe zu Gegenstandshöhe wie Schirmabstand zu Gegenstandsabstand.',
      zh: '由相似三角形可得：像高与物高之比，等于屏距与物距之比。',
      en: 'From the similar triangles: image height to object height is as screen distance to object distance.'
    },
    eq: 'B / G = b / g   →   B = G · b / g',
    read: {
      de: 'B durch G gleich b durch g; nach B aufgelöst: B gleich G mal b durch g.',
      zh: 'B 除以 G 等于 b 除以 g；解出 B：B 等于 G 乘 b 除以 g。',
      en: 'B over G equals b over g; solved for B: B equals G times b over g.'
    },
    symbols: [
      ['B', { de: 'Bildhöhe auf dem Schirm in cm', zh: '屏上的像高，单位 cm', en: 'image height on the screen in cm' }],
      ['G', { de: 'Gegenstandshöhe in cm (hier 10 cm)', zh: '物高，单位 cm（这里是 10 cm）', en: 'object height in cm (here 10 cm)' }],
      ['b', { de: 'Bildweite: Abstand Loch – Schirm in cm', zh: '像距：小孔到屏的距离，单位 cm', en: 'image distance: hole to screen, in cm' }],
      ['g', { de: 'Gegenstandsweite: Abstand Gegenstand – Loch in cm', zh: '物距：物体到小孔的距离，单位 cm', en: 'object distance: object to hole, in cm' }]
    ],
    example: {
      de: `Mit den Werten vom Anfang (G = 10 cm, g = 30 cm, b = 15 cm): B = 10 cm · 15 cm / 30 cm = **5 cm**. Der Schirm ist halb so weit vom Loch weg wie der Gegenstand, das Bild halb so hoch.

Schirm auf b = 30 cm: B = 10 cm · 30 cm / 30 cm = **10 cm**. Jetzt sind beide Abstände gleich, das Bild ist genauso groß wie der Gegenstand (und umgekehrt).`,
      zh: `用开头的数据（G = 10 cm，g = 30 cm，b = 15 cm）：B = 10 cm · 15 cm / 30 cm = **5 cm**。屏离小孔的距离是物体的一半，所以像高也是一半。

把屏移到 b = 30 cm：B = 10 cm · 30 cm / 30 cm = **10 cm**。这时两个距离相等，像和物体一样大（只是倒立）。`,
      en: `With the values from the start (G = 10 cm, g = 30 cm, b = 15 cm): B = 10 cm · 15 cm / 30 cm = **5 cm**. The screen is half as far from the hole as the object, so the image is half as tall.

Screen at b = 30 cm: B = 10 cm · 30 cm / 30 cm = **10 cm**. Now both distances are equal, so the image is exactly as big as the object (and inverted).`
    },
    deeper: {
      de: 'Das Labor schätzt die Unschärfe u (der Fleck auf dem Schirm) mit u ≈ d · (g + b) / g, d = Lochdurchmesser. Für d = 6 mm, g = 30 cm, b = 15 cm: u ≈ 6 mm · 45 / 30 = 9 mm. Ein großer Fleck verwischt feine Einzelheiten des Bildes. Das ist eine Näherung für gerade Strahlen; ein sehr kleines Loch macht das Bild nicht beliebig scharf, denn dann kommt kaum Licht durch, und das Licht wird am Loch zusätzlich gebeugt.',
      zh: '实验室用 u ≈ d · (g + b) / g 估算模糊宽度 u（屏上的光斑），d 为小孔直径。d = 6 mm，g = 30 cm，b = 15 cm 时：u ≈ 6 mm · 45 / 30 = 9 mm。大光斑会抹掉像的细节。这只是对直线光线的近似；小孔变得很小时，像并不会无限清晰，因为透过的光极少，而且光在小孔处还会发生衍射。',
      en: 'The lab estimates the blur u (the patch on the screen) as u ≈ d · (g + b) / g, with d the hole diameter. For d = 6 mm, g = 30 cm, b = 15 cm: u ≈ 6 mm · 45 / 30 = 9 mm. A big patch smears fine details of the image. This is an approximation for straight rays; a very small hole does not make the image arbitrarily sharp, because hardly any light gets through and the light is also diffracted at the hole.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Schirm dreht das Bild um.“', zh: '“是屏把像倒过来的。”', en: '"The screen turns the image round."' },
      fix: {
        de: 'Das Bild entsteht schon umgekehrt, weil sich die Lichtstrahlen im Loch kreuzen.',
        zh: '像一形成就是倒立的，因为光线在小孔处交叉。',
        en: 'The image is upside down from the start because the light rays cross at the hole.'
      }
    },
    {
      claim: { de: '„Ein größeres Loch macht ein größeres Bild.“', zh: '“孔越大，像越大。”', en: '"A bigger hole makes a bigger image."' },
      fix: {
        de: 'Die Bildhöhe hängt nur von G, b und g ab. Bei 6 mm statt 1 mm Loch blieb B = 5 cm. Das große Loch macht das Bild nur heller und unschärfer.',
        zh: '像高只取决于 G、b 和 g。小孔从 1 mm 换成 6 mm，B 仍是 5 cm。大孔只会让像更亮、更模糊。',
        en: 'The image height depends only on G, b and g. With a 6 mm hole instead of 1 mm, B stayed 5 cm. The big hole only makes the image brighter and blurrier.'
      }
    },
    {
      claim: { de: '„Ohne Linse kann kein Bild entstehen.“', zh: '“没有透镜就不可能成像。”', en: '"Without a lens no image can form."' },
      fix: {
        de: 'Ein kleines Loch genügt: Es lässt von jedem Punkt nur ein schmales Bündel durch und ordnet so jedem Gegenstandspunkt einen Bildpunkt zu.',
        zh: '一个小孔就够了：它让每一点只有一束很细的光通过，于是物体上每一点对应屏上一个点。',
        en: 'A small hole is enough: it lets only a narrow beam through from each point and so assigns one screen point to each object point.'
      }
    },
    {
      claim: { de: '„Rückt der Gegenstand weiter weg, wird sein Bild größer.“', zh: '“物体离得越远，像越大。”', en: '"If the object moves farther away, its image gets bigger."' },
      fix: {
        de: 'Es ist umgekehrt: Bei festem b ist B = G · b / g, und ein größeres g macht B kleiner.',
        zh: '正好相反：b 固定时 B = G · b / g，g 越大，B 越小。',
        en: 'It is the other way round: with fixed b, B = G · b / g, and a bigger g makes B smaller.'
      }
    }
  ],
  life: {
    de: `**Camera obscura:** Das lateinische Wort heißt „dunkle Kammer“. Schon vor Jahrhunderten warfen Menschen mit einem kleinen Loch in einem abgedunkelten Raum das Bild der Außenwelt auf eine Wand. Es steht auf dem Kopf.

**Lochkamera-Fotografie:** Man kann einen Fotoapparat ganz ohne Linse bauen: ein lichtdichter Kasten, ein winziges Loch, innen lichtempfindliches Material. Weil durch das Loch so wenig Licht kommt, muss man sehr lange belichten.

**Der Fotoapparat:** Eine Linse sammelt das Licht, sodass das Bild hell und trotzdem scharf wird. Das lernst du später. Vorher geht es in der nächsten Lektion um das Reflexionsgesetz: wie Licht an einem Spiegel zurückgeworfen wird.`,
    zh: `**暗室（camera obscura）：** 这个拉丁词的意思是“暗箱”。早在几个世纪以前，人们就利用只开一个小孔的暗室，把外面世界的像投到墙上。像是倒立的。

**小孔摄影：** 照相机可以完全不用透镜：一个不透光的盒子，一个很小的孔，里面放感光材料。因为透过小孔的光太少，必须曝光很长时间。

**照相机：** 透镜把光会聚起来，使像既亮又清晰。这你以后会学到。在此之前，下一课先讲反射定律：光在镜面上怎样被反射。`,
    en: `**Camera obscura:** the Latin name means "dark chamber". Centuries ago people already used darkened rooms with one small hole to throw the picture of the outside world onto a wall. It is upside down.

**Pinhole photography:** you can build a camera with no lens at all: a light-tight box, a tiny hole, light-sensitive material inside. Because so little light comes through the hole, the exposure has to be very long.

**The camera:** a lens gathers the light so that the image is bright and still sharp. You will learn that later. Before it, the next lesson covers the law of reflection: how light is thrown back by a mirror.`
  },
  quiz: [
    {
      q: {
        de: 'Ein Gegenstand ist 10 cm hoch und steht 20 cm vor dem Loch einer Lochkamera. Der Schirm ist 10 cm hinter dem Loch. Wie hoch ist das Bild?',
        zh: '一个物体高 10 cm，位于小孔照相机小孔前 20 cm 处，屏在小孔后 10 cm。像有多高？',
        en: 'An object is 10 cm tall and stands 20 cm in front of the hole of a pinhole camera. The screen is 10 cm behind the hole. How tall is the image?'
      },
      options: [
        { de: '5 cm', zh: '5 cm', en: '5 cm' },
        { de: '20 cm', zh: '20 cm', en: '20 cm' },
        { de: '10 cm', zh: '10 cm', en: '10 cm' },
        { de: '2 cm', zh: '2 cm', en: '2 cm' }
      ],
      answer: 0,
      explain: { de: 'B = G · b / g = 10 cm · 10 cm / 20 cm = 5 cm. Der Schirm ist nur halb so weit vom Loch entfernt wie der Gegenstand.', zh: 'B = G · b / g = 10 cm · 10 cm / 20 cm = 5 cm。屏离小孔的距离只有物体的一半。', en: 'B = G · b / g = 10 cm · 10 cm / 20 cm = 5 cm. The screen is only half as far from the hole as the object.' }
    },
    {
      q: {
        de: 'Gegenstand und Loch bleiben stehen, der Schirm wird näher ans Loch gerückt: von b = 30 cm auf b = 15 cm. Die Lochgröße bleibt gleich. Was passiert mit der Bildhöhe?',
        zh: '物体和小孔不动，把屏移近小孔：b 从 30 cm 变为 15 cm。小孔大小不变。像高怎样变化？',
        en: 'Object and hole stay where they are, the screen is moved closer to the hole: from b = 30 cm to b = 15 cm. The hole size stays the same. What happens to the image height?'
      },
      options: [
        { de: 'Sie halbiert sich.', zh: '变为一半。', en: 'It halves.' },
        { de: 'Sie verdoppelt sich.', zh: '变为两倍。', en: 'It doubles.' },
        { de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }
      ],
      answer: 0,
      explain: { de: 'B = G · b / g: Bei gleichem G und g ist B proportional zu b. Halbes b gibt halbes B.', zh: 'B = G · b / g：G 和 g 不变时，B 与 b 成正比。b 减半，B 也减半。', en: 'B = G · b / g: with G and g unchanged, B is proportional to b. Half b gives half B.' }
    },
    {
      q: {
        de: 'Ein Gegenstand steht 30 cm vor dem Loch, der Schirm ist 15 cm dahinter, das Loch hat 3 mm Durchmesser. Nach u ≈ d · (g + b) / g (Näherung des Labors): Wie breit ist der Fleck, den ein Punkt auf dem Schirm macht?',
        zh: '物体在小孔前 30 cm，屏在小孔后 15 cm，小孔直径 3 mm。按 u ≈ d · (g + b) / g（实验室的近似公式），屏上一个点形成的光斑有多宽？',
        en: 'An object stands 30 cm in front of the hole, the screen is 15 cm behind it, the hole is 3 mm across. Using u ≈ d · (g + b) / g (the lab\'s approximation): how wide is the patch that one point makes on the screen?'
      },
      options: [
        { de: '4,5 mm', zh: '4.5 mm', en: '4.5 mm' },
        { de: '3 mm', zh: '3 mm', en: '3 mm' },
        { de: '1,5 mm', zh: '1.5 mm', en: '1.5 mm' },
        { de: '9 mm', zh: '9 mm', en: '9 mm' }
      ],
      answer: 0,
      explain: { de: 'u = 3 mm · (30 + 15) / 30 = 3 mm · 1,5 = 4,5 mm.', zh: 'u = 3 mm · (30 + 15) / 30 = 3 mm · 1.5 = 4.5 mm。', en: 'u = 3 mm · (30 + 15) / 30 = 3 mm · 1.5 = 4.5 mm.' }
    }
  ],
  ledger: [
    { v: 5, calc: () => 10 * 15 / 30, note: 'B at g30 b15 in cm' },
    { v: 1.5, calc: () => 1 * (30 + 15) / 30, note: 'blur at g30 b15 hole 1 mm' },
    { v: 10, calc: () => 10 * 30 / 30, note: 'B at g30 b30 in cm' },
    { v: 2, calc: () => 1 * (30 + 30) / 30, note: 'blur at g30 b30 hole 1 mm' },
    { v: 9, calc: () => 6 * (30 + 15) / 30, note: 'blur at g30 b15 hole 6 mm' },
    { v: 45, calc: () => 30 + 15, note: 'g + b' },
    { v: 4.5, calc: () => 3 * (30 + 15) / 30, note: 'quiz 3 blur, hole 3 mm' },
    { v: 1.5, calc: () => 45 / 30, note: 'quiz 3 factor (g+b)/g' }
  ]
});
