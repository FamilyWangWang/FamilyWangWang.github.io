/* IR-D04 · Raytracing: Bilder aus Lichtstrahlen / 光线追踪：用光线画图 / Ray tracing: pictures made of light rays */
Lab.lesson({
  id: 'IR-D04',
  requires: [{ src: 'sims/strahl3d.js', module: true }],
  sim: () => Sims.strahl3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'strahl', z: 0, p: 8, schatten: true, reset: true, locked: ['z', 'p', 'schatten'] },
      text: {
        de: 'Wie entsteht ein Bild, das aussieht wie ein Foto? Man lässt [[lichtstrahl|Lichtstrahlen]] fliegen, aber **rückwärts**: vom Auge durch jedes [[pixel|Pixel]] in die Szene hinein.\n\nTrifft ein Strahl etwas, fragt man: Welche Farbe hat es hier? Scheint die **Lampe** darauf? Das Gitter ist der Bildschirm. Unten entsteht das Bild, wirklich gerechnet, mit 36 · 24 Pixeln.',
        zh: '一幅像照片一样的图像是怎样产生的？让[[lichtstrahl|光线]]飞行，不过是**倒着**飞：从眼睛出发，穿过每个[[pixel|像素]]进入场景。\n\n光线碰到东西时就问：这里是什么颜色？**灯**照得到吗？网格就是屏幕。下面的图像真的是算出来的，有 36 · 24 个像素。',
        en: 'How does a picture arise that looks like a photo? You let [[lichtstrahl|rays of light]] fly, but **backwards**: from the eye through every [[pixel|pixel]] into the scene.\n\nIf a ray hits something, you ask: what colour is it here? Does the **lamp** shine on it? The grid is the screen. Below, the picture appears, really calculated, with 36 · 24 pixels.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'strahl', z: 0, p: 8, schatten: true, hide: true, reset: true, locked: ['z', 'p', 'schatten'] },
      text: {
        de: 'Eine Lampe sendet in Wirklichkeit Strahlen in alle Richtungen aus. Warum rechnet man trotzdem vom **Auge** aus?',
        zh: '现实中灯向所有方向发出光线。为什么计算时却从**眼睛**出发？',
        en: 'In reality a lamp sends rays in all directions. Why does one still calculate from the **eye**?'
      },
      options: [
        { de: 'Weil Licht aus dem Auge kommt.', zh: '因为光来自眼睛。', en: 'Because light comes from the eye.' },
        { de: 'Weil fast alle Strahlen der Lampe das Auge nie erreichen.', zh: '因为灯发出的光线几乎都到不了眼睛。', en: 'Because almost all the lamp’s rays never reach the eye.' },
        { de: 'Weil Licht rückwärts schneller ist.', zh: '因为光倒着走更快。', en: 'Because light is faster backwards.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'strahl', z: 0, p: 0, schatten: true, reset: true },
      text: {
        de: 'Lass das Bild fertig werden (24 Zeilen). Schalte dann die Schattenstrahlen aus und vergleiche.',
        zh: '让图像完成（24 行）。然后关掉阴影光线，比较一下。',
        en: 'Let the picture be finished (24 rows). Then turn off the shadow rays and compare.'
      },
      goal: s => s.seen.includes('z:241') && s.seen.includes('z:240'),
      done: {
        de: '864 Strahlen genügen für dieses kleine Bild. Von jedem Treffer geht ein zweiter Strahl zur Lampe. Ist etwas im Weg, bleibt die Stelle dunkel: Das ist der **Schatten**. Ohne ihn scheinen die Kugeln zu schweben.',
        zh: '这幅小图只需 864 条光线。从每个击中点再发出第二条光线射向灯。如果途中有东西挡住，那里就是暗的，这就是**影子**。没有影子，球看起来像悬在空中。',
        en: '864 rays are enough for this small picture. From every hit a second ray goes to the lamp. If something is in the way, the spot stays dark: this is the **shadow**. Without it the balls seem to float.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'spiegel', tiefe: 0, p: 24, reset: true },
      text: {
        de: 'Zwei Kugeln spiegeln. Trifft ein Strahl sie, fliegt er nach dem [[reflexion|Reflexionsgesetz]] weiter. Erhöhe die Zahl der erlaubten Spiegelungen von 0 bis 4.',
        zh: '有两个球是镜面的。光线碰到它们后，按[[reflexion|反射定律]]继续飞。把允许的反射次数从 0 增加到 4。',
        en: 'Two balls are mirrors. If a ray hits them, it flies on according to the [[reflexion|law of reflection]]. Raise the number of reflections allowed from 0 to 4.'
      },
      goal: s => [0, 1, 2, 3, 4].every(i => s.seen.includes('t:' + i)),
      done: {
        de: 'Bei 0 sind die Kugeln nur dunkelgrau, bei 1 siehst du die Umgebung darin, bei 2 auch das Spiegelbild im Spiegelbild. Danach ändert sich kaum noch etwas, denn jede Spiegelung schluckt etwas Licht. Darum darf man nach wenigen Sprüngen aufhören.',
        zh: '0 次时球只是深灰色，1 次时能看见周围景物，2 次时还能看见倒影里的倒影。之后几乎没有变化，因为每次反射都会损失一些光。所以跳几次就可以停了。',
        en: 'At 0 the balls are just dark grey, at 1 you see the surroundings in them, at 2 also the reflection within the reflection. After that hardly anything changes, because every reflection swallows some light. That is why you may stop after a few bounces.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kasten', m: 20, hide: true, reset: true, locked: ['m'] },
      text: {
        de: 'Ein Computerspiel hat rund **eine Million** Dreiecke. Man packt sie in Kästen, die wieder in Kästen stecken. Verfehlt ein Strahl einen Kasten, spart man sich **alles** darin. Wie viele Prüfungen braucht ein Strahl dann etwa?',
        zh: '一个游戏里约有**一百万**个三角形。把它们装进盒子，盒子又装在更大的盒子里。光线没碰到某个盒子，里面的**一切**都不用检查。这样每条光线大约要检测几次？',
        en: 'A computer game has about **a million** triangles. They are packed into boxes that are in turn inside boxes. If a ray misses a box, **everything** in it is saved. About how many tests does a ray then need?'
      },
      options: [
        { de: 'etwa 40', zh: '约 40 次', en: 'about 40' },
        { de: 'etwa 50 000', zh: '约 50 000 次', en: 'about 50,000' },
        { de: 'etwa 500 000', zh: '约 500 000 次', en: 'about 500,000' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'kasten', m: 4, reset: true },
      text: { de: 'Sieh bei 2²⁰ nach (gut eine Million) und dann bei 2²⁴.', zh: '看看 2²⁰（一百万多一点），再看 2²⁴。', en: 'Look at 2²⁰ (a good million) and then at 2²⁴.' },
      goal: s => s.seen.includes('m:20') && s.seen.includes('m:24'),
      done: {
        de: 'Sechzehnmal so viele Dreiecke kosten nur **8** Prüfungen mehr. Bei einem Bildschirm mit 2 Millionen Pixeln und 60 Bildern pro Sekunde sind trotzdem Milliarden Prüfungen nötig. Dafür haben neue Grafikkarten eigene Schaltkreise.',
        zh: '三角形多到十六倍，检测只多 **8** 次。可是屏幕有 200 万像素、每秒 60 幅画面，仍要做几十亿次检测。为此，新型显卡有专门的电路。',
        en: 'Sixteen times as many triangles cost only **8** more tests. With a screen of 2 million pixels and 60 pictures per second billions of tests are still needed. New graphics cards have special circuits for this.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Punkt ist im Bild dunkel, obwohl die Lampe in seine Richtung strahlt. Woran erkennt das Programm das?',
            zh: '图像里某一点是暗的，尽管灯正朝它的方向照。程序怎么知道的？',
            en: 'A point is dark in the picture although the lamp shines in its direction. How does the program recognise this?'
          },
          options: [
            { de: 'Das Pixel ist kaputt.', zh: '像素坏了。', en: 'The pixel is broken.' },
            { de: 'Es misst die Entfernung zum Auge.', zh: '它测量到眼睛的距离。', en: 'It measures the distance to the eye.' },
            {
              de: 'Der Strahl vom Punkt zur Lampe trifft vorher etwas anderes.',
              zh: '从该点射向灯的光线途中先碰到了别的东西。',
              en: 'The ray from the point to the lamp hits something else first.'
            }
          ],
          answer: 2,
          explain: { de: 'Das ist der Schattenstrahl.', zh: '这就是阴影光线。', en: 'This is the shadow ray.' }
        },
        {
          q: {
            de: 'Wie viele Strahlen vom Auge braucht ein Bild mit 1000 · 500 Pixeln bei 4 Strahlen je Pixel?',
            zh: '一幅 1000 · 500 像素的图像，每像素 4 条光线，从眼睛要发出多少条？',
            en: 'How many rays from the eye does a picture with 1000 · 500 pixels need at 4 rays per pixel?'
          },
          options: [{ de: '500 000', zh: '500 000', en: '500,000' }, { de: '2 Millionen', zh: '200 万', en: '2 million' }, { de: '6000', zh: '6000', en: '6000' }],
          answer: 1,
          explain: {
            de: '1000 · 500 · 4 = 2 000 000. Mehrere Strahlen je Pixel glätten die Kanten.',
            zh: '1000 · 500 · 4 = 2 000 000。每像素多条光线可以让边缘平滑。',
            en: '1000 · 500 · 4 = 2,000,000. Several rays per pixel smooth the edges.'
          }
        },
        {
          q: {
            de: 'Ein Strahl trifft einen Spiegel unter 30° zum Lot. Unter welchem Winkel zum Lot fliegt er weiter?',
            zh: '光线以与法线成 30° 角射到镜面。它以与法线成多少度角继续飞行？',
            en: 'A ray hits a mirror at 30° to the normal. At what angle to the normal does it fly on?'
          },
          options: [{ de: '30°', zh: '30°', en: '30°' }, { de: '60°', zh: '60°', en: '60°' }, { de: '90°', zh: '90°', en: '90°' }],
          answer: 0,
          explain: { de: 'Einfallswinkel gleich Ausfallswinkel.', zh: '入射角等于反射角。', en: 'The angle of incidence equals the angle of reflection.' }
        }
      ]
    }
  ]
});
