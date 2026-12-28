/* IN-B04 · Pixel und Farben: Bilder aus Zahlen / 像素与颜色：用数字组成的图像 / Pixels and colours: pictures made of numbers */
Lab.lesson({
  id: 'IN-B04',
  requires: [{ src: 'sims/pixel3d.js', module: true }],
  sim: () => Sims.pixel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'farbe', r: 255, g: 102, b: 0, reset: true, locked: ['r', 'g', 'b'] },
      text: {
        de: 'Ein Bildschirm besteht aus Millionen kleiner Punkte, den **Pixeln**. In jedem stecken drei winzige Lichter: ein rotes, ein grünes und ein blaues.\n\nWie hell jedes leuchtet, sagt eine Zahl von **0** (aus) bis **255** (volle Kraft). Hier: Rot 255, Grün 102, Blau 0. Aus der Ferne verschmelzen die drei zu Orange. Links siehst du alle Farben als **Würfel**: Die drei Zahlen sagen, wie weit man nach rechts, nach oben und nach hinten gehen muss.',
        zh: '屏幕由几百万个小点组成，叫**像素**。每个像素里有三盏极小的灯：红、绿、蓝。\n\n每盏灯多亮，由一个从 **0**（关）到 **255**（最亮）的数决定。这里是红 255、绿 102、蓝 0，从远处看就融合成橙色。左边把所有颜色排成了一个**立方体**：三个数告诉你要向右、向上、向后走多远。',
        en: 'A screen consists of millions of small dots, the **pixels**. In each there are three tiny lights: a red, a green and a blue one.\n\nHow brightly each one shines is given by a number from **0** (off) to **255** (full power). Here: red 255, green 102, blue 0. From a distance the three merge into orange. On the left you see all the colours as a **cube**: the three numbers say how far to go to the right, upwards and to the back.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'farbe', r: 0, g: 0, b: 0, reset: true },
      text: {
        de: 'Mische reines **Gelb** in voller Helligkeit. Einen gelben Regler gibt es nicht.',
        zh: '调出最亮的纯**黄色**。注意，没有黄色滑块。',
        en: 'Mix pure **yellow** at full brightness. There is no yellow slider.'
      },
      goal: s => s.seen.includes('c:255:255:0'),
      done: {
        de: 'Rot und Grün zusammen ergeben Gelb. Mit Licht mischt man anders als mit Wasserfarben: Jedes Licht macht das Bild **heller**. Im Würfel ist Gelb eine Ecke.',
        zh: '红加绿就是黄。混合光和混合颜料不同：每加一种光，画面就**更亮**。在立方体里，黄色是一个顶点。',
        en: 'Red and green together give yellow. Mixing light is different from mixing paint: every light makes the picture **brighter**. In the cube, yellow is a corner.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'farbe', r: 153, g: 153, b: 153, hide: true, locked: ['r', 'g', 'b'] },
      text: {
        de: 'Alle drei Zahlen sind gleich: **153, 153, 153**. Welche Farbe ist das?',
        zh: '三个数都一样：**153、153、153**。这是什么颜色？',
        en: 'All three numbers are the same: **153, 153, 153**. Which colour is it?'
      },
      options: [{ de: 'Braun', zh: '棕色', en: 'brown' }, { de: 'Grau', zh: '灰色', en: 'grey' }, { de: 'Violett', zh: '紫色', en: 'violet' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'farbe', r: 153, g: 0, b: 0, reset: true },
      text: { de: 'Prüfe **153, 153, 153** und stelle danach **Weiß** ein.', zh: '验证 **153、153、153**，然后调出**白色**。', en: 'Check **153, 153, 153** and then set **white**.' },
      goal: s => s.seen.includes('c:153:153:153') && s.seen.includes('c:255:255:255'),
      done: {
        de: 'Drei gleiche Zahlen ergeben immer ein Grau. 0, 0, 0 ist Schwarz, 255, 255, 255 ist Weiß. Alle Grautöne liegen auf der **Raumdiagonale** des Würfels, von der schwarzen bis zur weißen Ecke.',
        zh: '三个数相同总是灰色。0、0、0 是黑，255、255、255 是白。所有的灰都在立方体的**体对角线**上，从黑色顶点到白色顶点。',
        en: 'Three equal numbers always give a grey. 0, 0, 0 is black, 255, 255, 255 is white. All shades of grey lie on the **space diagonal** of the cube, from the black corner to the white one.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bild', n: 16, hide: true, locked: ['n'] },
      text: {
        de: 'Dieses Bild hat 16 × 16 Pixel. Es soll schärfer werden: **32 × 32**. Wie viel Speicher braucht es dann?',
        zh: '这张图有 16 × 16 个像素。想让它更清晰：**32 × 32**。需要多少存储空间？',
        en: 'This picture has 16 × 16 pixels. It is to become sharper: **32 × 32**. How much memory does it need then?'
      },
      options: [
        { de: 'doppelt so viel', zh: '两倍', en: 'twice as much' },
        { de: 'genauso viel', zh: '一样多', en: 'just as much' },
        { de: 'viermal so viel', zh: '四倍', en: 'four times as much' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'bild', n: 8, reset: true },
      text: {
        de: 'Mach das Bild Schritt für Schritt schärfer, bis **128 × 128**. Ab wann erkennst du das Haus?',
        zh: '一步步把图变清晰，直到 **128 × 128**。从什么时候起你能认出房子？',
        en: 'Make the picture sharper step by step, up to **128 × 128**. From when on do you recognise the house?'
      },
      goal: s => [16, 32, 128].every(n => s.seen.includes('b:' + n)),
      done: {
        de: 'Doppelt so viele Spalten **und** doppelt so viele Zeilen: Das sind viermal so viele Pixel. Von 16 auf 32 wächst der Speicher von 768 auf 3072 Byte. Schärfe ist teuer.',
        zh: '列数翻倍，**而且**行数也翻倍：像素就是四倍。从 16 到 32，存储从 768 增加到 3072 字节。清晰是有代价的。',
        en: 'Twice as many columns **and** twice as many rows: that is four times as many pixels. From 16 to 32 the memory grows from 768 to 3072 bytes. Sharpness is expensive.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'bild', n: 128, locked: ['n'] },
      text: {
        de: 'Ein Handyfoto hat etwa 12 Millionen Pixel, das wären 36 Millionen Byte. Gespeichert werden aber nur rund 3 Millionen. Das Format **JPEG** lässt feine Unterschiede weg, die das Auge kaum bemerkt.\n\nFür den Computer ist ein Bild nur eine lange Liste von Zahlen. Heller machen heißt: zu jeder Zahl etwas addieren. Genau das tun Filter und Bildprogramme.',
        zh: '一张手机照片大约有 1200 万像素，也就是 3600 万字节。但实际只存大约 300 万字节：**JPEG** 格式会去掉眼睛几乎察觉不到的细微差别。\n\n对计算机来说，图像只是一长串数字。调亮就是给每个数加上一点。滤镜和修图软件做的正是这种事。',
        en: 'A phone photo has about 12 million pixels, which would be 36 million bytes. But only around 3 million are stored. The **JPEG** format leaves out fine differences the eye hardly notices.\n\nFor the computer a picture is just a long list of numbers. Making it brighter means: adding something to every number. That is exactly what filters and image editors do.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welche Zahlen (Rot, Grün, Blau) ergeben ein dunkles Blau?', zh: '哪组数（红、绿、蓝）是深蓝色？', en: 'Which numbers (red, green, blue) give a dark blue?' },
          options: [
            { de: '0, 0, 100', zh: '0、0、100', en: '0, 0, 100' },
            { de: '255, 255, 100', zh: '255、255、100', en: '255, 255, 100' },
            { de: '100, 0, 0', zh: '100、0、0', en: '100, 0, 0' }
          ],
          answer: 0,
          explain: { de: 'Nur das blaue Licht ist an, und das nicht mit voller Kraft.', zh: '只有蓝灯亮着，而且不是最亮。', en: 'Only the blue light is on, and not at full power.' }
        },
        {
          q: {
            de: 'Ein Bild hat 10 × 20 Pixel. Wie viele Byte sind das ohne Verkleinerung?',
            zh: '一张图有 10 × 20 个像素。不压缩需要多少字节？',
            en: 'A picture has 10 × 20 pixels. How many bytes is that without compression?'
          },
          options: [{ de: '30', zh: '30', en: '30' }, { de: '200', zh: '200', en: '200' }, { de: '600', zh: '600', en: '600' }],
          answer: 2,
          explain: { de: '200 Pixel mal 3 Farben.', zh: '200 个像素乘 3 种颜色。', en: '200 pixels times 3 colours.' }
        },
        {
          q: { de: 'Was passiert, wenn man ein kleines Bild stark vergrößert?', zh: '把一张小图放大很多，会怎样？', en: 'What happens when you enlarge a small picture a lot?' },
          options: [
            { de: 'Man sieht neue Einzelheiten.', zh: '能看到新的细节。', en: 'You see new details.' },
            { de: 'Die Pixel werden als Kästchen sichtbar.', zh: '像素变成看得见的小方块。', en: 'The pixels become visible as little squares.' },
            { de: 'Es wird dunkler.', zh: '图会变暗。', en: 'It gets darker.' }
          ],
          answer: 1,
          explain: {
            de: 'Was nicht gespeichert wurde, kann Vergrößern nicht zurückholen.',
            zh: '没有存下来的东西，放大也找不回来。',
            en: 'What was not stored cannot be brought back by enlarging.'
          }
        }
      ]
    }
  ]
});
