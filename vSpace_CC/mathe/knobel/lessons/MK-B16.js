/* MK-B16 · Flächen am Nagelbrett: die Formel von Pick / 钉板上的面积：皮克公式 / Areas on the geoboard: Pick’s formula */
Lab.lesson({
  id: 'MK-B16',
  requires: [{ src: 'sims/nagel3d.js', module: true }],
  sim: () => Sims.nagel3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'frei', p: '1,1 3,1 3,3 1,3', zu: true },
      text: {
        de: 'Auf dem Brett sitzen Nägel im gleichen Abstand. Ein Gummiband wird um einige gespannt. Ein Kästchen zwischen vier benachbarten Nägeln ist unsere **Flächeneinheit**.\n\nDieses Quadrat hat 4 Kästchen. Rote Nägel berühren das Band, goldene liegen ganz innen.',
        zh: '板上的钉子间距相等，皮筋绕在几个钉子上。四个相邻钉子围成的小格就是**面积单位**。\n\n这个正方形有 4 格。红色钉子碰到皮筋，金色的完全在内部。',
        en: 'The nails on the board are equally spaced. A rubber band is stretched around some of them. A square between four neighbouring nails is our **unit of area**.\n\nThis square has 4 unit squares. Red nails touch the band, golden ones lie completely inside.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'frei', p: '', zu: false, reset: true },
      text: {
        de: 'Spanne eine Figur mit der Fläche **3**. Tippe die Ecken der Reihe nach an und am Ende wieder die erste.',
        zh: '围出一个面积为 **3** 的图形。依次点各个顶点，最后再点第一个。',
        en: 'Make a figure with the area **3**. Tap the corners one after another and finally the first one again.'
      },
      goal: s => s.seen.includes('A:3'),
      done: {
        de: 'Es muss kein Rechteck sein. Auch ein Dreieck mit Grundseite 3 und Höhe 2 hat die Fläche 3.',
        zh: '不一定是长方形。底 3、高 2 的三角形面积也是 3。',
        en: 'It need not be a rectangle. A triangle with base 3 and height 2 also has the area 3.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'frei', p: '0,0 4,1 1,3', zu: true, hide: true, locked: ['neu'] },
      text: {
        de: 'Dieses Dreieck liegt ganz schief. Denke dir ein Rechteck 4 × 3 darum und ziehe die überstehenden Dreiecke ab. Welche Fläche bleibt?',
        zh: '这个三角形完全是斜的。想象外面套一个 4 × 3 的长方形，再减去多出的三角形。剩下的面积是多少？',
        en: 'This triangle lies completely askew. Imagine a rectangle 4 × 3 around it and subtract the triangles that stick out. Which area remains?'
      },
      options: [{ de: '5,5', zh: '5.5', en: '5.5' }, { de: '6', zh: '6', en: '6' }, { de: '7', zh: '7', en: '7' }],
      answer: 0
    },
    {
      type: 'explain',
      sim: { teil: 'frei', p: '0,0 4,1 1,3', zu: true },
      text: {
        de: '12 − 2 − 3 − 1,5 = **5,5**. Die drei Randdreiecke haben die Katheten 4 und 1, 3 und 2 sowie 1 und 3.\n\nDieses **Ergänzen zum Rechteck** klappt immer. Aber es geht noch schneller: durch **Zählen von Nägeln**. Wie, das findest du jetzt selbst heraus.',
        zh: '12 − 2 − 3 − 1.5 = **5.5**。三个边上的三角形，直角边分别是 4 和 1、3 和 2、1 和 3。\n\n这种**补成长方形**的办法总能成功。不过还有更快的：**数钉子**。怎么数，现在由你来发现。',
        en: '12 − 2 − 3 − 1.5 = **5.5**. The three triangles at the edge have the legs 4 and 1, 3 and 2, and 1 and 3.\n\nThis **completing to a rectangle** always works. But it can be done even faster: by **counting nails**. Now find out for yourself how.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'frei', p: '', zu: false, reset: true },
      text: {
        de: 'Spanne eine Figur **ohne** inneren Nagel mit genau **6** Nägeln am Rand.',
        zh: '围一个内部**没有**钉子、边上正好有 **6** 个钉子的图形。',
        en: 'Make a figure with **no** nail inside and exactly **6** nails on the rim.'
      },
      goal: s => s.seen.some(x => /^f:[\d.]+:0:6$/.test(x)),
      done: {
        de: 'Die Fläche ist **2**, ganz gleich wie die Figur aussieht. Zwei Randnägel mehr bringen immer eine Fläche von 1 dazu.',
        zh: '面积是 **2**，不管图形长什么样。边上每多两个钉子，面积就多 1。',
        en: 'The area is **2**, no matter what the figure looks like. Two more nails on the rim always add an area of 1.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'formel', p: '1,0 2,1 1,2 0,1', zu: true, hide: true, locked: ['neu'] },
      text: {
        de: 'Dieses schräge Quadrat hat 4 Nägel am Rand. Ohne inneren Nagel wäre die Fläche 1. Hier liegt aber **ein** Nagel innen. Wie groß ist die Fläche?',
        zh: '这个斜放的正方形边上有 4 个钉子。如果内部没有钉子，面积就是 1。但这里内部有**一个**钉子。面积是多少？',
        en: 'This slanted square has 4 nails on the rim. Without a nail inside the area would be 1. But here **one** nail lies inside. How large is the area?'
      },
      options: [{ de: '1,5', zh: '1.5', en: '1.5' }, { de: '4', zh: '4', en: '4' }, { de: '2', zh: '2', en: '2' }],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'formel', p: '', zu: false, reset: true },
      text: {
        de: 'Jeder innere Nagel zählt also 1. Prüfe das mit einer Figur, die **2 Nägel innen** und **5 am Rand** hat.',
        zh: '也就是说，内部每个钉子算 1。用一个**内部 2 个、边上 5 个**钉子的图形检验。',
        en: 'So every nail inside counts 1. Check this with a figure that has **2 nails inside** and **5 on the rim**.'
      },
      goal: s => s.seen.some(x => /^f:[\d.]+:2:5$/.test(x)),
      done: {
        de: '2 + 5 : 2 − 1 = **3,5**. Das ist die **Formel von Pick**:\n\nFläche = innere Nägel + halbe Anzahl der Randnägel − 1.\n\nGeorg Alexander Pick veröffentlichte sie 1899. Sie gilt für jede Figur, deren Ecken auf Nägeln liegen und deren Rand sich nicht selbst berührt.',
        zh: '2 + 5 ÷ 2 − 1 = **3.5**。这就是**皮克公式**：\n\n面积 = 内部钉子数 + 边上钉子数的一半 − 1。\n\n格奥尔格·亚历山大·皮克于 1899 年发表了它。凡是顶点都在钉子上、边界不与自身相碰的图形，它都成立。',
        en: '2 + 5 : 2 − 1 = **3.5**. This is **Pick’s formula**:\n\narea = nails inside + half the number of nails on the rim − 1.\n\nGeorg Alexander Pick published it in 1899. It holds for every figure whose corners lie on nails and whose rim does not touch itself.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'formel', p: '', zu: false, hide: true, locked: ['neu', 'tap'] },
      text: {
        de: 'Welche Fläche kann am Nagelbrett **nicht** vorkommen, wenn alle Ecken auf Nägeln liegen?',
        zh: '如果所有顶点都在钉子上，钉板上**不可能**出现哪个面积？',
        en: 'Which area can **not** occur on the geoboard if all corners lie on nails?'
      },
      options: [{ de: '6,5', zh: '6.5', en: '6.5' }, { de: '7,25', zh: '7.25', en: '7.25' }, { de: '9', zh: '9', en: '9' }],
      answer: 1
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Eine Figur hat 7 Nägel innen und 8 am Rand. Wie groß ist ihre Fläche?',
            zh: '一个图形内部有 7 个钉子，边上有 8 个。面积是多少？',
            en: 'A figure has 7 nails inside and 8 on the rim. How large is its area?'
          },
          options: [{ de: '10', zh: '10', en: '10' }, { de: '11', zh: '11', en: '11' }, { de: '15', zh: '15', en: '15' }],
          answer: 0,
          explain: { de: '7 + 4 − 1 = 10.', zh: '7 + 4 − 1 = 10。', en: '7 + 4 − 1 = 10.' }
        },
        {
          q: {
            de: 'Ein Dreieck berührt nur an seinen drei Ecken Nägel und hat innen keinen. Welche Fläche hat es?',
            zh: '一个三角形只在三个顶点碰到钉子，内部没有钉子。面积是多少？',
            en: 'A triangle touches nails only at its three corners and has none inside. What is its area?'
          },
          options: [{ de: '1', zh: '1', en: '1' }, { de: '0,5', zh: '0.5', en: '0.5' }, { de: 'Das hängt von der Form ab.', zh: '取决于形状。', en: 'That depends on the shape.' }],
          answer: 1,
          explain: { de: '0 + 1,5 − 1 = 0,5, auch wenn es sehr lang und dünn ist.', zh: '0 + 1.5 − 1 = 0.5，哪怕它又长又细。', en: '0 + 1.5 − 1 = 0.5, even if it is very long and thin.' }
        },
        {
          q: {
            de: 'Eine Figur mit der Fläche 6 hat 4 Nägel am Rand. Wie viele liegen innen?',
            zh: '一个面积为 6 的图形，边上有 4 个钉子。内部有几个？',
            en: 'A figure with the area 6 has 4 nails on the rim. How many lie inside?'
          },
          options: [{ de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }, { de: '5', zh: '5', en: '5' }],
          answer: 2,
          explain: { de: '6 = innen + 2 − 1.', zh: '6 = 内部 + 2 − 1。', en: '6 = inside + 2 − 1.' }
        },
        {
          q: {
            de: 'Ein Rechteck 4 × 3, Seiten längs der Nagelreihen. Wie viele Nägel liegen auf seinem Rand?',
            zh: '一个 4 × 3 的长方形，边沿着钉子排列方向。边上有几个钉子？',
            en: 'A rectangle 4 × 3 with sides along the rows of nails. How many nails lie on its rim?'
          },
          options: [{ de: '14', zh: '14', en: '14' }, { de: '12', zh: '12', en: '12' }, { de: '20', zh: '20', en: '20' }],
          answer: 0,
          explain: {
            de: 'So viele wie der Umfang: 2 · (4 + 3) = 14. Innen liegen 6, und 6 + 7 − 1 = 12.',
            zh: '与周长一样：2 × (4 + 3) = 14。内部 6 个，6 + 7 − 1 = 12。',
            en: 'As many as the perimeter: 2 · (4 + 3) = 14. Inside there are 6, and 6 + 7 − 1 = 12.'
          }
        }
      ]
    }
  ]
});
