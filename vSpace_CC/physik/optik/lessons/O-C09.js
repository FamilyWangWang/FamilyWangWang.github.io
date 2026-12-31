/* O-C09 · Der Turm in der Glaskugel / 玻璃球里倒立的塔 / The tower in the glass ball */
Lab.lesson({
  id: 'O-C09',
  requires: [{ src: 'sims/kugelbild3d.js', module: true }],
  sim: () => Sims.kugelbild3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'weit', g: 100, locked: ['g'] },
      text: {
        de: 'Hältst du eine klare Glaskugel vor eine Landschaft, steht darin alles **auf dem Kopf**. Die Kugel wirkt wie eine sehr dicke Sammellinse. Hinter ihr entsteht ein kleines, scharfes Bild, das man auf Papier auffangen kann.\n\nVor uns steht ein Turm von **40 m** Höhe. Aus der Größe des Bildes kann man seine Entfernung bestimmen! Das Modell gilt für Strahlen nahe der Mitte. Entfernungen und Bildgröße sind im 3D-Bild nicht maßstäblich, die Zahlen stimmen.',
        zh: '把一颗透明的玻璃球举在风景前，里面的一切都**上下颠倒**。玻璃球就像一个很厚的凸透镜。在它后面形成一个小而清晰的像，可以用纸接住。\n\n我们面前有一座 **40 m** 高的塔。根据像的大小，就能算出它有多远！模型适用于靠近球心的光线。3D 图中的距离和像的大小没有按比例画，但数字是正确的。',
        en: 'If you hold a clear glass ball in front of a landscape, everything in it is **upside down**. The ball acts like a very thick converging lens. Behind it a small, sharp image is formed that you can catch on paper.\n\nIn front of us stands a tower **40 m** high. From the size of the image you can work out how far away it is! The model holds for rays near the centre. Distances and image size are not to scale in the 3D picture, the numbers are correct.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'weit', g: 200, hide: true, locked: ['g'] },
      text: {
        de: 'Der Turm ist 200 m entfernt, sein Bild ist 12 mm hoch. Du gehst weiter weg, bis er **400 m** entfernt ist. Wie hoch ist das Bild jetzt?',
        zh: '塔在 200 m 外，像高 12 mm。你继续走远，直到离塔 **400 m**。现在像有多高？',
        en: 'The tower is 200 m away, its image is 12 mm high. You walk farther away until it is **400 m** away. How high is the image now?'
      },
      options: [{ de: '6 mm', zh: '6 mm', en: '6 mm' }, { de: '3 mm', zh: '3 mm', en: '3 mm' }, { de: 'immer noch 12 mm', zh: '还是 12 mm', en: 'still 12 mm' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'weit', g: 100, reset: true },
      text: {
        de: 'Du misst ein Bild von **8 mm** Höhe. Finde die Entfernung des Turms.',
        zh: '你测得像高 **8 mm**。找出塔的距离。',
        en: 'You measure an image **8 mm** high. Find the distance of the tower.'
      },
      goal: s => s.seen.includes('g:300'),
      done: {
        de: '300 m. Doppelte Entfernung gibt das halbe Bild, dreifache ein Drittel.\n\nMan kann es auch rechnen: Turm und Bild verhalten sich wie ihre Abstände zur Kugelmitte. Das Bild steht 6 cm hinter der Mitte. 40 m sind 5000-mal so hoch wie 8 mm, also ist der Turm 5000-mal so weit weg wie das Bild: 5000 · 6 cm = **300 m**.',
        zh: '300 m。距离两倍，像就是一半；三倍，就是三分之一。\n\n也可以计算：塔与像的高度之比，等于它们到球心的距离之比。像在球心后 6 cm。40 m 是 8 mm 的 5000 倍，所以塔的距离也是像的 5000 倍：5000 × 6 cm = **300 m**。',
        en: '300 m. Twice the distance gives half the image, three times a third.\n\nYou can also calculate it: tower and image are in the ratio of their distances from the centre of the ball. The image stands 6 cm behind the centre. 40 m is 5000 times as high as 8 mm, so the tower is 5000 times as far away as the image: 5000 · 6 cm = **300 m**.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'kugel', R: 4, hide: true, locked: ['R'] },
      text: {
        de: 'Der Turm bleibt 200 m entfernt. Du nimmst eine Glaskugel mit **doppeltem Radius**, 8 cm statt 4 cm. Wie hoch ist das Bild, das vorher 12 mm hatte?',
        zh: '塔仍在 200 m 外。你换一颗**半径加倍**的玻璃球，8 cm 而不是 4 cm。原来 12 mm 高的像，现在有多高？',
        en: 'The tower stays 200 m away. You take a glass ball with **twice the radius**, 8 cm instead of 4 cm. How high is the image that was 12 mm before?'
      },
      options: [{ de: '6 mm', zh: '6 mm', en: '6 mm' }, { de: '24 mm', zh: '24 mm', en: '24 mm' }, { de: '48 mm', zh: '48 mm', en: '48 mm' }],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'kugel', R: 4, reset: true },
      text: { de: 'Vergleiche die Radien **4 cm** und **8 cm**.', zh: '比较半径 **4 cm** 和 **8 cm**。', en: 'Compare the radii **4 cm** and **8 cm**.' },
      goal: s => s.seen.includes('R:4') && s.seen.includes('R:8'),
      done: {
        de: 'Doppelter Radius, doppelt so hohes Bild. Auch der Abstand des Bildes von der Mitte verdoppelt sich, von 6 cm auf 12 cm. Die große Kugel ist einfach eine **vergrößerte Kopie** der kleinen.\n\nFür Glas mit Brechzahl 1,5 liegt das Bild ferner Dinge immer **anderthalb Radien** hinter der Mitte.',
        zh: '半径加倍，像高也加倍。像到球心的距离也加倍，从 6 cm 变成 12 cm。大球就是小球的**放大复制品**。\n\n对折射率 1.5 的玻璃，远处物体的像总在球心后**一个半半径**处。',
        en: 'Twice the radius, an image twice as high. The distance of the image from the centre doubles as well, from 6 cm to 12 cm. The large ball is simply an **enlarged copy** of the small one.\n\nFor glass with a refractive index of 1.5 the image of distant things always lies **one and a half radii** behind the centre.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'stoff', m: 2, hide: true, locked: ['m'] },
      text: {
        de: 'Jetzt eine dünnwandige Hohlkugel voll **Wasser**, gleicher Radius 4 cm. Wasser bricht Licht schwächer als Glas. Wie ist das Bild des Turms im Vergleich zur Glaskugel?',
        zh: '现在用一个薄壁空心球，装满**水**，半径同样是 4 cm。水对光的折射比玻璃弱。与玻璃球相比，塔的像怎样？',
        en: 'Now a thin-walled hollow ball full of **water**, same radius of 4 cm. Water refracts light less than glass. How does the image of the tower compare with the glass ball?'
      },
      options: [
        { de: 'kleiner und näher an der Kugel', zh: '更小，离球更近', en: 'smaller and nearer to the ball' },
        { de: 'gleich groß', zh: '一样大', en: 'the same size' },
        { de: 'größer und weiter hinter der Kugel', zh: '更大，离球更远', en: 'larger and farther behind the ball' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'stoff', m: 2, reset: true },
      text: {
        de: 'Vergleiche **Wasser** und **Glas**. Sieh dir auch Saphir an.',
        zh: '比较**水**和**玻璃**，再看看蓝宝石。',
        en: 'Compare **water** and **glass**. Have a look at sapphire too.'
      },
      goal: s => s.seen.includes('m:1') && s.seen.includes('m:2'),
      done: {
        de: 'Wasser: 16,1 mm, Bild 4,1 cm hinter der Kugel. Glas: 12 mm, 2 cm dahinter. Wer schwächer bricht, führt die Strahlen **erst weiter hinten** zusammen. Bis dahin sind sie weiter auseinandergelaufen, das Bild ist größer.\n\nStärkere Brechung heißt also kürzere Brennweite und kleineres Bild.',
        zh: '水：16.1 mm，像在球后 4.1 cm。玻璃：12 mm，球后 2 cm。折射较弱时，光线在**更远的后面**才会聚。到那里，来自塔尖和塔底的光已经分得更开，所以像更大。\n\n所以折射越强，焦距越短，像越小。',
        en: 'Water: 16.1 mm, image 4.1 cm behind the ball. Glass: 12 mm, 2 cm behind it. Weaker refraction brings the rays together **only farther back**. By then the light from the top and the bottom of the tower has moved farther apart, so the image is larger.\n\nStronger refraction therefore means a shorter focal length and a smaller image.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'weit', g: 300 },
      text: {
        de: '**So misst du selbst:** Halte ein Stück Backpapier hinter die Kugel und verschiebe es, bis das Bild scharf ist. Miss Bildhöhe und Abstand zur Kugelmitte. Prüfe dein Verfahren zuerst an einem Haus, dessen Entfernung du kennst.\n\n**Der größte Fehler** steckt in der Bildhöhe: Verschätzt du dich bei 8 mm um 1 mm, ist das Ergebnis um rund 40 m daneben. Miss deshalb auf einem Foto, das du vergrößerst.\n\n**Vorsicht, Brandgefahr!** Eine Glaskugel in der Sonne bündelt Licht wie ein Brennglas. Lass sie nie am Fenster oder im Gras liegen und schau nie durch sie zur Sonne.',
        zh: '**自己测量：** 在球后面放一张烘焙纸，前后移动，直到像清晰。测量像高和它到球心的距离。先用一栋已知距离的房子检验你的方法。\n\n**最大的误差**来自像高：8 mm 差 1 mm，结果就差约 40 m。所以最好拍照放大后再量。\n\n**小心着火！** 阳光下的玻璃球像放大镜一样聚光。绝不要把它放在窗边或草地上，也绝不要透过它看太阳。',
        en: '**How to measure it yourself:** hold a piece of baking paper behind the ball and move it until the image is sharp. Measure the image height and the distance from the centre of the ball. First test your method on a house whose distance you know.\n\n**The greatest error** lies in the image height: if you are off by 1 mm at 8 mm, the result is wrong by about 40 m. So measure on a photo that you enlarge.\n\n**Careful, danger of fire!** A glass ball in the sun concentrates light like a burning glass. Never leave it at a window or in the grass and never look through it at the Sun.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Baum in 60 m Entfernung hat in der Glaskugel ein 10 mm hohes Bild, 6 cm hinter der Mitte. Wie hoch ist der Baum?',
            zh: '一棵树在 60 m 外，在玻璃球后的像高 10 mm，离球心 6 cm。树有多高？',
            en: 'A tree 60 m away has an image 10 mm high in the glass ball, 6 cm behind the centre. How high is the tree?'
          },
          options: [{ de: '6 m', zh: '6 m', en: '6 m' }, { de: '10 m', zh: '10 m', en: '10 m' }, { de: '36 m', zh: '36 m', en: '36 m' }],
          answer: 1,
          explain: {
            de: '60 m sind 1000-mal 6 cm, also ist der Baum 1000-mal 10 mm hoch.',
            zh: '60 m 是 6 cm 的 1000 倍，所以树高是 10 mm 的 1000 倍。',
            en: '60 m is 1000 times 6 cm, so the tree is 1000 times 10 mm high.'
          }
        },
        {
          q: {
            de: 'Zwei Türme erscheinen in derselben Kugel gleich hoch. Der eine ist dreimal so weit entfernt. Was folgt?',
            zh: '两座塔在同一颗球里的像一样高，其中一座的距离是另一座的三倍。由此可知？',
            en: 'Two towers appear equally high in the same ball. One is three times as far away. What follows?'
          },
          options: [
            { de: 'Beide sind gleich hoch.', zh: '两座一样高。', en: 'Both are equally high.' },
            { de: 'Der fernere ist ein Drittel so hoch.', zh: '远的那座高度是三分之一。', en: 'The farther one is a third as high.' },
            { de: 'Der fernere ist dreimal so hoch.', zh: '远的那座是三倍高。', en: 'The farther one is three times as high.' }
          ],
          answer: 2,
          explain: { de: 'Das Bild zeigt nur das Verhältnis von Höhe zu Entfernung.', zh: '像只反映高度与距离之比。', en: 'The image shows only the ratio of height to distance.' }
        },
        {
          q: { de: 'Warum steht das Bild auf dem Kopf?', zh: '为什么像是倒立的？', en: 'Why is the image upside down?' },
          options: [
            { de: 'Strahlen von oben und von unten kreuzen sich in der Kugel.', zh: '来自上方和下方的光线在球里交叉。', en: 'Rays from the top and from the bottom cross in the ball.' },
            { de: 'Das Auge dreht das Bild um.', zh: '眼睛把像翻转了。', en: 'The eye turns the image round.' },
            { de: 'Die Kugel spiegelt das Licht zurück.', zh: '球把光反射回来。', en: 'The ball reflects the light back.' }
          ],
          answer: 0,
          explain: {
            de: 'Der Strahl durch die Mitte geht gerade durch: Oben wird zu unten.',
            zh: '通过球心的光线直着穿过：上变成下。',
            en: 'The ray through the centre goes straight on: top becomes bottom.'
          }
        },
        {
          q: {
            de: 'Eine Glaskugel (Brechzahl 1,5) hat 10 cm Durchmesser. Wie weit **hinter der Kugeloberfläche** entsteht das Bild eines fernen Berges?',
            zh: '一颗玻璃球（折射率 1.5）直径 10 cm。远山的像在**球面后**多远处形成？',
            en: 'A glass ball (refractive index 1.5) has a diameter of 10 cm. How far **behind the surface of the ball** is the image of a distant mountain formed?'
          },
          options: [{ de: '7,5 cm', zh: '7.5 cm', en: '7.5 cm' }, { de: '2,5 cm', zh: '2.5 cm', en: '2.5 cm' }, { de: '5 cm', zh: '5 cm', en: '5 cm' }],
          answer: 1,
          explain: {
            de: 'Radius 5 cm: 1,5 · 5 = 7,5 cm ab der Mitte, minus 5 cm.',
            zh: '半径 5 cm：从球心算起 1.5 × 5 = 7.5 cm，再减 5 cm。',
            en: 'Radius 5 cm: 1.5 · 5 = 7.5 cm from the centre, minus 5 cm.'
          }
        }
      ]
    }
  ]
});
