/* IR-C10 · Bildfilter: neun Zahlen werden eine / 图像滤镜：九个数变成一个 / Picture filters: nine numbers become one */
Lab.lesson({
  id: 'IR-C10',
  requires: [{ src: 'sims/filter3d.js', module: true }],
  sim: () => Sims.filter3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { bild: 'rein', filter: 'weich', pos: 0, hide: true, reset: true, locked: ['filter', 'pos'] },
      text: {
        de: 'Ein Schwarz-Weiß-Bild ist eine Tabelle aus Zahlen: 0 ist schwarz, 9 ist weiß. Hier sind helle Pixel als hohe Säulen gezeichnet.\n\nEin **Filter** schiebt ein Fenster mit 3 mal 3 Feldern über das Bild. Aus den neun Zahlen darunter berechnet er **eine** neue. Sie kommt an dieselbe Stelle im zweiten Bild.',
        zh: '黑白图像就是一张数字表：0 是黑，9 是白。这里亮的像素画成高柱子。\n\n**滤镜**把一个 3 乘 3 的窗口在图上移动，用窗口下的九个数算出**一个**新数，放到第二张图的同一位置。',
        en: 'A black and white picture is a table of numbers: 0 is black, 9 is white. Here bright pixels are drawn as tall columns.\n\nA **filter** pushes a window of 3 by 3 squares over the picture. From the nine numbers under it it calculates **one** new one. This goes to the same place in the second picture.'
      }
    },
    {
      type: 'task',
      sim: { bild: 'rein', filter: 'weich', pos: 0, reset: true, locked: ['filter'] },
      text: {
        de: 'Der erste Filter bildet den **Durchschnitt** der neun Zahlen. Schieb das Fenster über das ganze Bild bis zum Ende.',
        zh: '第一个滤镜取九个数的**平均值**。把窗口在整张图上移动，直到最后。',
        en: 'The first filter takes the **mean** of the nine numbers. Push the window over the whole picture to the end.'
      },
      goal: s => s.seen.includes('f:weich:rein'),
      done: {
        de: 'Aus der scharfen Kante wird eine Treppe: 1, dann 3,3, dann 5,7, dann 8. Das Bild wird **weich**. Wo vorher alle neun Zahlen gleich waren, ändert sich nichts.',
        zh: '陡峭的边缘变成了台阶：1，然后 3.3、5.7、8。图像变**柔和**了。九个数本来就相同的地方，什么也没变。',
        en: 'The sharp edge becomes a staircase: 1, then 3.3, then 5.7, then 8. The picture becomes **soft**. Where all nine numbers were equal before, nothing changes.'
      }
    },
    {
      type: 'predict',
      sim: { bild: 'rein', filter: 'kante', pos: 65, hide: true, reset: true, locked: ['filter', 'pos'] },
      text: {
        de: 'Ein anderer Filter rechnet: **neunmal die Mitte minus die Summe aller neun Zahlen.** Das Fenster liegt mitten im hellen Quadrat, alle neun Zahlen sind 8. Was kommt heraus?',
        zh: '另一个滤镜这样算：**中间的数乘 9，减去九个数之和。**窗口在亮方块的正中间，九个数都是 8。结果是多少？',
        en: 'Another filter calculates: **nine times the middle minus the sum of all nine numbers.** The window lies in the middle of the bright square, all nine numbers are 8. What comes out?'
      },
      options: [{ de: '0', zh: '0', en: '0' }, { de: '8', zh: '8', en: '8' }, { de: '72', zh: '72', en: '72' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { bild: 'rein', filter: 'kante', pos: 0, reset: true, locked: ['filter'] },
      text: {
        de: 'Lass den Filter über das ganze Bild laufen. Was bleibt übrig? (Minuszeichen fallen weg, und das Ergebnis wird durch 3 geteilt.)',
        zh: '让滤镜走遍整张图。留下了什么？（去掉负号，再把结果除以 3。）',
        en: 'Let the filter run over the whole picture. What is left? (Minus signs are dropped, and the result is divided by 3.)'
      },
      goal: s => s.seen.includes('f:kante:rein'),
      done: {
        de: 'Nur der **Umriss**! 9 · 8 − 72 = 0: Auf jeder gleichmäßigen Fläche kommt null heraus, egal ob hell oder dunkel. Nur wo die Mitte anders ist als ihre Umgebung, bleibt etwas übrig. So findet ein Computer Kanten.',
        zh: '只剩下**轮廓**！9 · 8 − 72 = 0：在均匀的区域，不管亮暗，结果都是零。只有中间和周围不同的地方才会留下数值。计算机就这样找到边缘。',
        en: 'Only the **outline**! 9 · 8 − 72 = 0: on every even area zero comes out, no matter whether bright or dark. Only where the middle is different from its surroundings is something left. This is how a computer finds edges.'
      }
    },
    {
      type: 'predict',
      sim: { bild: 'stoer', filter: 'mitte', pos: 0, hide: true, reset: true, locked: ['filter', 'pos'] },
      text: {
        de: 'Drei Pixel sind gestört, wie bei einem Foto im Dunkeln. Einer davon ist weiß (9) mitten im Dunklen (1). Welcher Filter lässt ihn **spurlos** verschwinden?',
        zh: '有三个像素坏了，就像在暗处拍的照片。其中一个是白的（9），周围都是暗的（1）。哪个滤镜能让它**不留痕迹**地消失？',
        en: 'Three pixels are disturbed, as in a photo taken in the dark. One of them is white (9) in the middle of the dark (1). Which filter makes it disappear **without a trace**?'
      },
      options: [
        { de: 'der Durchschnitt der neun Zahlen', zh: '九个数的平均值', en: 'the mean of the nine numbers' },
        { de: 'der Kantenfilter', zh: '边缘滤镜', en: 'the edge filter' },
        { de: 'die mittlere Zahl, wenn man alle neun sortiert', zh: '九个数排序后中间的那个', en: 'the middle number when all nine are sorted' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { bild: 'stoer', filter: 'weich', pos: 0, reset: true },
      text: {
        de: 'Vergleiche am gestörten Bild: erst **weichzeichnen**, dann **mittlerer Wert**, jeweils bis zum Ende.',
        zh: '在有坏点的图上比较：先**模糊**，再用**中位数**，都走到最后。',
        en: 'Compare on the disturbed picture: first **blur**, then **middle value**, each to the end.'
      },
      goal: s => s.seen.includes('f:weich:stoer') && s.seen.includes('f:mitte:stoer'),
      done: {
        de: 'Der Durchschnitt verschmiert den Fehler auf neun Pixel: (8 · 1 + 9) : 9 = 1,9. Sortiert steht da 1 1 1 1 **1** 1 1 1 9, und die Mitte ist 1. Der Ausreißer ist weg, und die geraden Kanten bleiben scharf. Nur die Ecken des Quadrats werden abgerundet.',
        zh: '平均值把错误抹到九个像素上：(8 · 1 + 9) : 9 = 1.9。排序后是 1 1 1 1 **1** 1 1 1 9，中间是 1。坏点没了，直边仍然清晰，只是方块的角被磨圆了。',
        en: 'The mean smears the error over nine pixels: (8 · 1 + 9) : 9 = 1.9. Sorted it reads 1 1 1 1 **1** 1 1 1 9, and the middle is 1. The outlier is gone, and the straight edges stay sharp. Only the corners of the square are rounded off.'
      }
    },
    {
      type: 'explain',
      sim: { bild: 'stoer', filter: 'kante', pos: 143 },
      text: {
        de: 'Durchschnitt und Kantenfilter multiplizieren jede der neun Zahlen mit einem festen Gewicht und addieren. Das nennt man **Faltung**. Andere Gewichte, andere Wirkung.\n\nEin neuronales Netz zum Bilderkennen besteht aus vielen solchen Fenstern. Dort denkt sich aber niemand die Gewichte aus: Das Netz **lernt** sie. Die ersten werden fast immer von selbst zu Kantenfiltern.',
        zh: '平均值滤镜和边缘滤镜都是把九个数各乘一个固定的权重，再相加。这叫**卷积**。权重不同，效果就不同。\n\n识别图像的神经网络就由许多这样的窗口组成。但那里的权重不是人想出来的，而是网络自己**学**来的。最前面的几个几乎总会自动变成边缘滤镜。',
        en: 'The mean and the edge filter multiply each of the nine numbers by a fixed weight and add. This is called **convolution**. Different weights, different effect.\n\nA neural network for recognising pictures consists of many such windows. But there nobody thinks up the weights: the network **learns** them. The first ones almost always turn into edge filters by themselves.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Unter dem Fenster liegen 1, 1, 1, 1, 1, 1, 4, 4, 4. Was liefert der Durchschnitt?',
            zh: '窗口下是 1、1、1、1、1、1、4、4、4。平均值是多少？',
            en: 'Under the window are 1, 1, 1, 1, 1, 1, 4, 4, 4. What does the mean give?'
          },
          options: [{ de: '1', zh: '1', en: '1' }, { de: '2', zh: '2', en: '2' }, { de: '4', zh: '4', en: '4' }],
          answer: 1,
          explain: { de: '6 + 12 = 18, und 18 : 9 = 2', zh: '6 + 12 = 18，18 : 9 = 2', en: '6 + 12 = 18, and 18 : 9 = 2' }
        },
        {
          q: {
            de: 'Und was liefert der mittlere Wert bei denselben neun Zahlen?',
            zh: '同样这九个数，中位数是多少？',
            en: 'And what does the middle value give for the same nine numbers?'
          },
          options: [{ de: '1', zh: '1', en: '1' }, { de: '2', zh: '2', en: '2' }, { de: '4', zh: '4', en: '4' }],
          answer: 0,
          explain: { de: 'Sortiert ist die fünfte Zahl eine 1.', zh: '排序后第五个数是 1。', en: 'When sorted the fifth number is a 1.' }
        },
        {
          q: {
            de: 'Auf ein ganz graues Bild wird der Kantenfilter angewandt. Was sieht man?',
            zh: '对一张全灰的图用边缘滤镜。会看到什么？',
            en: 'The edge filter is applied to a completely grey picture. What do you see?'
          },
          options: [
            { de: 'ein helleres Grau', zh: '更亮的灰色', en: 'a lighter grey' },
            { de: 'ein Muster aus Linien', zh: '线条图案', en: 'a pattern of lines' },
            { de: 'ein schwarzes Bild', zh: '一张黑图', en: 'a black picture' }
          ],
          answer: 2,
          explain: { de: 'Überall ist die Mitte gleich ihrer Umgebung, also 0.', zh: '每处的中间都和周围一样，所以是 0。', en: 'Everywhere the middle equals its surroundings, so 0.' }
        }
      ]
    }
  ]
});
