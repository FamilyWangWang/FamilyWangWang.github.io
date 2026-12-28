/* IR-C06 · 3D-Grafik: Welten aus Dreiecken / 三维图形：三角形组成的世界 / 3D graphics: worlds made of triangles */
Lab.lesson({
  id: 'IR-C06',
  requires: [{ src: 'sims/grafik3d.js', module: true }],
  sim: () => Sims.grafik3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'netz', stufe: 0, locked: ['stufe'] },
      text: {
        de: 'Alles, was du in diesem Labor drehen kannst, besteht aus **Dreiecken**. Auch Drachen, Autos und Gesichter in Spielen. Warum Dreiecke? Drei Punkte liegen immer in einer Ebene, ein Dreieck kann also nie verbogen sein.\n\nDieser „Ball“ besteht aus 20 Stück. Rund ist er noch nicht.',
        zh: '在这个实验室里，你能转动的一切都由**三角形**组成。游戏里的龙、汽车和人脸也一样。为什么是三角形？因为三个点总在同一个平面上，三角形永远不会是弯的。\n\n这个“球”由 20 个三角形组成，还不圆。',
        en: 'Everything you can turn in this lab consists of **triangles**. So do dragons, cars and faces in games. Why triangles? Three points always lie in one plane, so a triangle can never be bent.\n\nThis "ball" consists of 20 of them. It is not round yet.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'netz', stufe: 0, reset: true },
      text: {
        de: 'Teile jedes Dreieck in vier kleinere, und das **dreimal**.',
        zh: '把每个三角形分成四个更小的，一共分**三次**。',
        en: 'Split every triangle into four smaller ones, **three times** over.'
      },
      goal: s => s.seen.includes('n:3') && s.seen.includes('n:1') && s.seen.includes('n:2'),
      done: {
        de: '20, 80, 320, **1280** Dreiecke: Jedes Mal werden es viermal so viele. Die Kugel sieht fast rund aus, ist es aber nie. Spiele nehmen für nahe Dinge viele Dreiecke und für ferne wenige, denn jedes kostet Rechenzeit.',
        zh: '20、80、320、**1280** 个三角形：每次变成四倍。球看起来几乎是圆的，但永远不是真的圆。游戏里，近处的东西用很多三角形，远处的用很少，因为每个都要花计算时间。',
        en: '20, 80, 320, **1280** triangles: each time there are four times as many. The ball looks almost round but never is. Games use many triangles for near things and few for distant ones, because each costs computing time.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bild', z: 1, hide: true, locked: ['z'] },
      text: {
        de: 'Wie kommt die Welt auf den flachen Bildschirm? Vom Auge läuft ein Strahl zu jeder Ecke. Wo er den Bildschirm trifft, wird die Ecke gemalt. Das grüne Quadrat steht **1 m** vom Auge entfernt und ist im Bild **60 cm** hoch. Wie hoch ist es im Bild bei **2 m**?',
        zh: '世界怎样画到平的屏幕上？从眼睛向每个角引一条光线，它穿过屏幕的地方，就画出这个角。绿色正方形离眼睛 **1 m** 时，画面上高 **60 cm**。离 **2 m** 时，画面上多高？',
        en: 'How does the world get onto the flat screen? From the eye a ray runs to every corner. Where it meets the screen, the corner is painted. The green square stands **1 m** from the eye and is **60 cm** high in the picture. How high is it in the picture at **2 m**?'
      },
      options: [{ de: '30 cm', zh: '30 cm', en: '30 cm' }, { de: '45 cm', zh: '45 cm', en: '45 cm' }, { de: '15 cm', zh: '15 cm', en: '15 cm' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'bild', z: 1, reset: true },
      text: {
        de: 'Schiebe das Quadrat auf **2, 3 und 4 m**. Achte auf den roten Rahmen im Bildschirm.',
        zh: '把正方形移到 **2、3、4 m**。注意屏幕上的红框。',
        en: 'Push the square to **2, 3 and 4 m**. Watch the red frame on the screen.'
      },
      goal: s => [2, 3, 4].every(z => s.seen.includes('z:' + z)),
      done: {
        de: '60, 30, 20, 15 cm: doppelt so weit, halb so groß. Der Computer teilt einfach durch die Entfernung. Diese eine **Division** macht aus Zahlen einen Raum mit Tiefe.',
        zh: '60、30、20、15 cm：距离加倍，大小减半。计算机只是除以距离。就是这一次**除法**，让数字变成有深度的空间。',
        en: '60, 30, 20, 15 cm: twice as far, half as large. The computer simply divides by the distance. This one **division** turns numbers into a space with depth.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'tiefe', erst: 'r', puffer: false, hide: true, locked: ['erst', 'puffer'] },
      text: {
        de: 'Das rote Dreieck steht **vorn**, das blaue dahinter. Im Bild überlappen sie sich. Der Computer malt zuerst Rot und danach Blau und achtet dabei auf nichts weiter. Welche Farbe hat die Stelle, an der sie sich überlappen?',
        zh: '红色三角形在**前面**，蓝色在后面，在画面上有重叠。计算机先画红，再画蓝，其他什么都不管。重叠处是什么颜色？',
        en: 'The red triangle stands **in front**, the blue one behind it. In the picture they overlap. The computer paints red first and then blue and pays attention to nothing else. What colour is the place where they overlap?'
      },
      options: [
        { de: 'Rot, denn es steht vorn', zh: '红色，因为它在前面', en: 'red, because it is in front' },
        { de: 'Violett, eine Mischung', zh: '紫色，混合起来', en: 'violet, a mixture' },
        { de: 'Blau, denn es wurde zuletzt gemalt', zh: '蓝色，因为它最后画', en: 'blue, because it was painted last' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'tiefe', erst: 'r', puffer: false, reset: true },
      text: {
        de: 'Schalte **Tiefe merken** ein. Male dann in **beiden** Reihenfolgen.',
        zh: '打开**记住深度**。然后用**两种**顺序各画一次。',
        en: 'Switch on **remember the depth**. Then paint in **both** orders.'
      },
      goal: s => s.seen.includes('t:r:1') && s.seen.includes('t:b:1'),
      done: {
        de: 'Jetzt stimmt das Bild immer. Der Computer merkt sich für jeden Pixel nicht nur die Farbe, sondern auch die **Tiefe**. Er malt nur, wenn das Neue näher ist: 2 ist kleiner als 3, also bleibt Rot.',
        zh: '现在图像总是对的。计算机为每个像素不仅记住颜色，还记住**深度**。只有新的更近时才画：2 小于 3，所以红色留下。',
        en: 'Now the picture is always right. For every pixel the computer remembers not only the colour but also the **depth**. It paints only if the new thing is nearer: 2 is less than 3, so red stays.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'tiefe', erst: 'r', puffer: true },
      text: {
        de: 'Dreiecke, Division, Tiefe: Diese drei Schritte laufen jetzt gerade in deinem Gerät, für jedes Bild neu, bis zu 60-mal in der Sekunde.\n\nWeil dabei Millionen gleicher, einfacher Rechnungen anfallen, gibt es einen eigenen Chip dafür, die **Grafikkarte** (GPU). Sie hat Tausende kleine Rechenwerke, die gleichzeitig arbeiten. Heute trainiert man mit solchen Chips auch neuronale Netze.',
        zh: '三角形、除法、深度：这三步此刻就在你的设备里运行，每幅画面都重新算，每秒多达 60 次。\n\n因为要做几百万次相同的简单计算，所以有专门的芯片：**显卡**（GPU）。它有几千个小计算单元同时工作。今天，人们也用这种芯片训练神经网络。',
        en: 'Triangles, division, depth: these three steps are running in your device right now, anew for every picture, up to 60 times a second.\n\nBecause this involves millions of identical simple calculations, there is a chip of its own for it, the **graphics card** (GPU). It has thousands of small arithmetic units that work at the same time. Today such chips are also used to train neural networks.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum besteht 3D-Grafik gerade aus Dreiecken?', zh: '三维图形为什么偏偏用三角形？', en: 'Why does 3D graphics consist of triangles of all things?' },
          options: [
            { de: 'weil sie am schönsten aussehen', zh: '因为最好看', en: 'because they look nicest' },
            { de: 'weil drei Punkte immer in einer Ebene liegen', zh: '因为三个点总在一个平面上', en: 'because three points always lie in one plane' },
            { de: 'weil sie rund sind', zh: '因为它们是圆的', en: 'because they are round' }
          ],
          answer: 1,
          explain: { de: 'Ein Viereck könnte verbogen sein.', zh: '四边形就可能是扭曲的。', en: 'A quadrilateral could be warped.' }
        },
        {
          q: {
            de: 'Ein Baum erscheint im Bild 12 cm hoch. Wie hoch erscheint er aus dreifacher Entfernung?',
            zh: '一棵树在画面上高 12 cm。距离变成三倍时，看起来多高？',
            en: 'A tree appears 12 cm high in the picture. How high does it appear from three times the distance?'
          },
          options: [{ de: '9 cm', zh: '9 cm', en: '9 cm' }, { de: '36 cm', zh: '36 cm', en: '36 cm' }, { de: '4 cm', zh: '4 cm', en: '4 cm' }],
          answer: 2,
          explain: { de: '12 : 3 = 4', zh: '12 : 3 = 4', en: '12 : 3 = 4' }
        },
        {
          q: {
            de: 'Ein Pixel hat die Tiefe 5 gespeichert. Ein neues Dreieck hat dort die Tiefe 8. Was tut der Computer?',
            zh: '某像素存储的深度是 5。新的三角形在那里的深度是 8。计算机怎么做？',
            en: 'A pixel has the depth 5 stored. A new triangle has the depth 8 there. What does the computer do?'
          },
          options: [
            { de: 'Er lässt den Pixel, wie er ist.', zh: '保持像素不变。', en: 'It leaves the pixel as it is.' },
            { de: 'Er malt den Pixel neu.', zh: '重新画这个像素。', en: 'It repaints the pixel.' },
            { de: 'Er mischt beide Farben.', zh: '把两种颜色混合。', en: 'It mixes both colours.' }
          ],
          answer: 0,
          explain: { de: 'Das neue Dreieck liegt weiter hinten und ist verdeckt.', zh: '新的三角形更远，被挡住了。', en: 'The new triangle is further back and hidden.' }
        }
      ]
    }
  ]
});
