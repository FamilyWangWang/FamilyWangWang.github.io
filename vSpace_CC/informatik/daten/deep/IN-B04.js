/* IN-B04 · Wissen: Pixel und Farben */
Lab.deep({
  id: 'IN-B04',
  lead: {
    de: 'Ein digitales Bild ist eine Tabelle aus Zahlen. Drei Zahlen bestimmen die Farbe jedes Punktes, und die Zahl der Punkte bestimmt Schärfe und Speicherbedarf.',
    zh: '数字图像就是一张数字表格。三个数决定每个点的颜色，点的数量决定清晰度和存储空间。',
    en: 'A digital picture is a table of numbers. Three numbers set the colour of each dot, and the number of dots sets the sharpness and the memory needed.'
  },
  seen: {
    de: 'Einige Ecken und Punkte des Farbwürfels:\n\n<table><tr><th>Rot</th><th>Grün</th><th>Blau</th><th>Farbe</th></tr><tr><td>255</td><td>255</td><td>0</td><td>Gelb</td></tr><tr><td>153</td><td>153</td><td>153</td><td>Grau</td></tr><tr><td>255</td><td>255</td><td>255</td><td>Weiß</td></tr></table>\n\nUnd so wuchs der Speicher:\n\n<table><tr><th>Bild</th><th>Byte</th></tr><tr><td>16 × 16</td><td>768</td></tr><tr><td>32 × 32</td><td>3072</td></tr><tr><td>128 × 128</td><td>49 152</td></tr></table>',
    zh: '颜色立方体的几个点：\n\n<table><tr><th>红</th><th>绿</th><th>蓝</th><th>颜色</th></tr><tr><td>255</td><td>255</td><td>0</td><td>黄</td></tr><tr><td>153</td><td>153</td><td>153</td><td>灰</td></tr><tr><td>255</td><td>255</td><td>255</td><td>白</td></tr></table>\n\n存储空间的增长：\n\n<table><tr><th>图像</th><th>字节</th></tr><tr><td>16 × 16</td><td>768</td></tr><tr><td>32 × 32</td><td>3072</td></tr><tr><td>128 × 128</td><td>49 152</td></tr></table>',
    en: 'Some corners and points of the colour cube:\n\n<table><tr><th>red</th><th>green</th><th>blue</th><th>colour</th></tr><tr><td>255</td><td>255</td><td>0</td><td>yellow</td></tr><tr><td>153</td><td>153</td><td>153</td><td>grey</td></tr><tr><td>255</td><td>255</td><td>255</td><td>white</td></tr></table>\n\nAnd this is how the memory grew:\n\n<table><tr><th>picture</th><th>bytes</th></tr><tr><td>16 × 16</td><td>768</td></tr><tr><td>32 × 32</td><td>3072</td></tr><tr><td>128 × 128</td><td>49,152</td></tr></table>'
  },
  why: {
    de: '**Warum genau Rot, Grün und Blau?** Das liegt an deinen Augen. In der Netzhaut sitzen drei Sorten Zapfen, und jede reagiert auf einen anderen Bereich des Lichts. Drei Lichter reichen, um alle drei passend zu reizen. Für einen Hund mit zwei Sorten Zapfen sähen unsere Bildschirme seltsam aus.\n\n**Ist das Gelb auf dem Bildschirm echt?** Nein. Von dort kommt kein gelbes Licht, nur rotes und grünes nebeneinander. Dein Gehirn macht daraus Gelb, weil eine Zitrone die Zapfen fast genauso reizt.\n\n**Warum geht es von 0 bis 255?** Weil das in ein [[byte|Byte]] passt: 256 verschiedene Werte. Feinere Stufen könnte das Auge kaum unterscheiden. Drei Byte ergeben 256 · 256 · 256, also über 16 Millionen Farben.\n\n**Warum sieht man die [[pixel|Pixel]] nicht?** Sie sind zu klein. Auf einem Handy sind es rund 18 auf jeden Millimeter. Mit einer Lupe oder einem Wassertropfen auf dem Bildschirm erkennst du die roten, grünen und blauen Streifen.\n\n**Wie werden Fotos so klein?** Ein Himmel besteht aus Tausenden fast gleichen Punkten. Statt jeden aufzuschreiben, merkt sich **JPEG** kleine Kacheln und wie sich die Helligkeit darin ändert. Feinheiten fallen weg. Speicherst du dasselbe Bild immer wieder neu, wird es matschig.\n\n**Und Logos und Zeichnungen?** Die speichert man besser als Anleitung: „Kreis hier, Linie dort“. Solche **Vektorbilder** kann man beliebig vergrößern, ohne dass Kästchen erscheinen.\n\n**Wie arbeitet ein Filter?** Er rechnet. Heller: überall etwas addieren. Schwarz-Weiß: aus den drei Zahlen einen Mittelwert bilden. Weichzeichnen: jeden Punkt mit seinen Nachbarn mitteln.',
    zh: '**为什么偏偏是红、绿、蓝？** 这取决于你的眼睛。视网膜上有三种视锥细胞，各自对不同范围的光敏感。三种光就足以恰当地刺激这三种细胞。狗只有两种视锥细胞，我们的屏幕在它们眼里会很奇怪。\n\n**屏幕上的黄色是真的吗？** 不是。那里没有黄光，只有挨在一起的红光和绿光。大脑把它们合成黄色，因为柠檬对视锥细胞的刺激几乎一样。\n\n**为什么是 0 到 255？** 因为这正好放进一个[[byte|字节]]：256 个不同的值。再细的等级眼睛也难以分辨。三个字节有 256 · 256 · 256 种组合，超过 1600 万种颜色。\n\n**为什么看不见[[pixel|像素]]？** 它们太小了，手机上每毫米大约有 18 个。用放大镜，或在屏幕上滴一小滴水，就能看见红、绿、蓝的小条。\n\n**照片怎样变得这么小？** 天空由几千个几乎相同的点组成。**JPEG** 不一个个记，而是记住小方块以及其中亮度的变化，细节被丢掉。同一张图反复重新保存，就会越来越糊。\n\n**标志和图画呢？** 最好存成“说明书”：“这里一个圆，那里一条线”。这种**矢量图**可以任意放大，不会出现小方块。\n\n**滤镜怎样工作？** 靠计算。调亮：给每个数加一点。黑白：把三个数取平均。模糊：把每个点和邻居取平均。',
    en: '**Why red, green and blue of all things?** That is because of your eyes. In the retina there are three kinds of cones, and each responds to a different range of light. Three lights are enough to stimulate all three suitably. To a dog with two kinds of cones our screens would look strange.\n\n**Is the yellow on the screen real?** No. No yellow light comes from there, only red and green side by side. Your brain makes yellow of it because a lemon stimulates the cones in almost the same way.\n\n**Why does it go from 0 to 255?** Because that fits into one [[byte|byte]]: 256 different values. The eye could hardly tell finer steps apart. Three bytes give 256 · 256 · 256, that is over 16 million colours.\n\n**Why can you not see the [[pixel|pixels]]?** They are too small. On a phone there are around 18 to every millimetre. With a magnifying glass or a drop of water on the screen you can make out the red, green and blue strips.\n\n**How do photos get so small?** A sky consists of thousands of almost identical dots. Instead of writing down each one, **JPEG** remembers small tiles and how the brightness changes within them. Fine detail is dropped. If you save the same picture again and again, it turns mushy.\n\n**And logos and drawings?** These are better stored as instructions: "circle here, line there". Such **vector images** can be enlarged as much as you like without squares appearing.\n\n**How does a filter work?** It calculates. Brighter: add something everywhere. Black and white: take a mean of the three numbers. Blurring: average every dot with its neighbours.'
  },
  formula: {
    intro: { de: 'Wie viel Speicher braucht ein Bild ohne Verkleinerung?', zh: '不压缩时，一张图需要多少存储空间？', en: 'How much memory does a picture need without compression?' },
    eq: { de: 'Byte = Breite · Höhe · 3', zh: '字节数 = 宽 · 高 · 3', en: 'bytes = width · height · 3' },
    read: {
      de: 'Zähl die Pixel wie die Fläche eines Rechtecks und nimm für jeden drei Byte.',
      zh: '像算长方形面积那样数像素，每个像素三个字节。',
      en: 'Count the pixels like the area of a rectangle and take three bytes for each.'
    },
    symbols: [
      [
        { de: 'Breite, Höhe', zh: '宽、高', en: 'width, height' },
        { de: 'Zahl der Pixel in einer Zeile und in einer Spalte', zh: '一行、一列各有多少像素', en: 'number of pixels in a row and in a column' }
      ],
      ['3', { de: 'je ein Byte für Rot, Grün und Blau', zh: '红、绿、蓝各一个字节', en: 'one byte each for red, green and blue' }]
    ],
    example: {
      de: 'Ein Film in Full HD hat Bilder mit 1920 × 1080 Pixeln, 25 pro Sekunde.\n\n1. Pixel pro Bild: 1920 · 1080 = 2 073 600\n\n2. Byte pro Bild: 2 073 600 · 3 = 6 220 800, also etwa 6,2 Megabyte\n\n3. Pro Sekunde: 6,2 · 25 = 155 Megabyte\n\nEin USB-Stick mit 64 Gigabyte wäre nach 7 Minuten voll. Ohne geschicktes Verkleinern gäbe es keine Videos im Netz.',
      zh: '全高清电影每幅画面 1920 × 1080 像素，每秒 25 幅。\n\n1. 每幅像素数：1920 · 1080 = 2 073 600\n\n2. 每幅字节数：2 073 600 · 3 = 6 220 800，约 6.2 MB\n\n3. 每秒：6.2 · 25 = 155 MB\n\n64 GB 的 U 盘 7 分钟就满了。没有巧妙的压缩，就没有网上视频。',
      en: 'A film in Full HD has pictures with 1920 × 1080 pixels, 25 per second.\n\n1. Pixels per picture: 1920 · 1080 = 2,073,600\n\n2. Bytes per picture: 2,073,600 · 3 = 6,220,800, that is about 6.2 megabytes\n\n3. Per second: 6.2 · 25 = 155 megabytes\n\nA 64-gigabyte USB stick would be full after 7 minutes. Without clever compression there would be no videos on the internet.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Rot und Grün gibt Braun.“', zh: '“红加绿是棕色。”', en: '"Red and green make brown."' },
      fix: {
        de: 'Beim Malen ja, denn Farbe schluckt Licht. Auf dem Bildschirm kommt Licht dazu, und es wird Gelb.',
        zh: '画画时是这样，因为颜料吸收光。屏幕上是光相加，所以是黄色。',
        en: 'With paint yes, because paint swallows light. On the screen light is added, and it becomes yellow.'
      }
    },
    {
      claim: { de: '„Mehr Megapixel machen immer bessere Fotos.“', zh: '“像素越多，照片一定越好。”', en: '"More megapixels always make better photos."' },
      fix: {
        de: 'Ist die Linse klein oder das Licht schwach, werden nur unscharfe Punkte gespeichert.',
        zh: '如果镜头小或光线弱，存下来的只是模糊的点。',
        en: 'If the lens is small or the light weak, only blurred dots are stored.'
      }
    },
    {
      claim: { de: '„Im Krimi kann man jedes Bild scharf rechnen.“', zh: '“像破案片里那样，任何图都能算清晰。”', en: '"As in a crime film, any picture can be made sharp by calculation."' },
      fix: {
        de: 'Was nicht gespeichert ist, fehlt. Eine KI kann Einzelheiten dazuerfinden, aber das ist kein Beweis.',
        zh: '没存下来的就是没有。AI 可以编出细节，但那不能当证据。',
        en: 'What is not stored is missing. An AI can invent details, but that is no evidence.'
      }
    }
  ],
  life: {
    de: '**Selbst malen mit Zahlen.** Nimm Karopapier, 16 × 16 Kästchen, und schreib für jedes 0 oder 1. Diktier die Zahlen jemandem am Telefon. Kommt dein Bild richtig an?\n\n**Farbcodes.** Webseiten schreiben Farben als Hexzahl. #FF6600 heißt: Rot 255, Grün 102, Blau 0. Das ist das Orange aus dem Labor.\n\n**Nachtmodus.** Abends wird der Blauwert gesenkt, das Bild wirkt wärmer. Dafür ändert das Handy bei jedem Pixel nur eine der drei Zahlen stark.',
    zh: '**用数字画画。** 拿一张方格纸，画 16 × 16 格，每格写 0 或 1。打电话把数字念给别人听。你的画能正确传过去吗？\n\n**颜色代码。** 网页用十六进制数写颜色。#FF6600 就是红 255、绿 102、蓝 0，正是实验里的橙色。\n\n**夜间模式。** 晚上手机把蓝色的数值调低，画面就显得更暖。每个像素的三个数里，主要只改其中一个。',
    en: '**Paint by numbers yourself.** Take squared paper, 16 × 16 squares, and write 0 or 1 for each. Dictate the numbers to someone on the phone. Does your picture arrive correctly?\n\n**Colour codes.** Websites write colours as hex numbers. #FF6600 means: red 255, green 102, blue 0. That is the orange from the lab.\n\n**Night mode.** In the evening the blue value is lowered, and the picture looks warmer. For this the phone changes mainly just one of the three numbers in every pixel.'
  },
  quiz: [
    {
      q: { de: 'Welche Farbe hat ein Pixel mit Rot 0, Grün 255, Blau 255?', zh: '红 0、绿 255、蓝 255 的像素是什么颜色？', en: 'What colour is a pixel with red 0, green 255, blue 255?' },
      options: [{ de: 'Violett', zh: '紫色', en: 'violet' }, { de: 'Orange', zh: '橙色', en: 'orange' }, { de: 'Türkis (Cyan)', zh: '青色', en: 'turquoise (cyan)' }],
      answer: 2,
      explain: { de: 'Grün und Blau zusammen, ganz ohne Rot.', zh: '绿加蓝，完全没有红。', en: 'Green and blue together, without any red.' }
    },
    {
      q: {
        de: 'Ein Bild wird von 100 × 100 auf 300 × 300 Pixel vergrößert. Wie viel mehr Speicher braucht es unverkleinert?',
        zh: '图像从 100 × 100 增大到 300 × 300 像素。不压缩时，存储空间是原来的几倍？',
        en: 'A picture grows from 100 × 100 to 300 × 300 pixels. How much memory does it need uncompressed, compared with before?'
      },
      options: [
        { de: 'das Neunfache', zh: '九倍', en: 'nine times as much' },
        { de: 'das Dreifache', zh: '三倍', en: 'three times as much' },
        { de: 'das Sechsfache', zh: '六倍', en: 'six times as much' }
      ],
      answer: 0,
      explain: { de: 'Dreimal so breit und dreimal so hoch: 3 · 3 = 9.', zh: '宽三倍，高也三倍：3 · 3 = 9。', en: 'Three times as wide and three times as high: 3 · 3 = 9.' }
    },
    {
      q: {
        de: 'Zu jedem Pixel wird bei allen drei Zahlen 40 addiert (höchstens bis 255). Was passiert mit dem Bild?',
        zh: '给每个像素的三个数都加 40（最多到 255）。图像会怎样？',
        en: '40 is added to all three numbers of every pixel (up to 255 at most). What happens to the picture?'
      },
      options: [
        { de: 'Es wird schärfer.', zh: '变清晰。', en: 'It gets sharper.' },
        { de: 'Es wird heller.', zh: '变亮。', en: 'It gets brighter.' },
        { de: 'Es wird größer.', zh: '变大。', en: 'It gets larger.' }
      ],
      answer: 1,
      explain: { de: 'Größere Zahlen bedeuten mehr Licht.', zh: '数越大，光越强。', en: 'Larger numbers mean more light.' }
    }
  ],
  ledger: [
    { v: 2073600, calc: () => 1920 * 1080, note: '' },
    { v: 6220800, calc: () => 1920 * 1080 * 3, note: '' },
    { v: 155, calc: () => 6.2 * 25, note: '' },
    { v: 6.9, calc: () => 64000 / 155 / 60, note: 'min, text: 7' },
    { v: 49152, calc: () => 128 * 128 * 3, note: '' },
    { v: 102, calc: () => 0x66, note: '' }
  ]
});
