/* IR-D05 · Eine Dimension mehr: trennen durch Anheben / 多一个维度：抬高就能分开 / One more dimension: separating by lifting */
Lab.lesson({
  id: 'IR-D05',
  requires: [{ src: 'sims/kern3d.js', module: true }],
  sim: () => Sims.kern3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'linie', w: 0, a: 0, reset: true, locked: ['w', 'a'] },
      text: {
        de: 'Eine Maschine soll **Rot** und **Blau** unterscheiden. Die Punkte könnten Messwerte sein: innen die gesunden, außen die auffälligen.\n\nDas einfachste Werkzeug ist eine gerade **Linie**: hier Rot, dort Blau. Geraden sind schnell berechnet und machen wenig Ärger. Aber reicht eine?',
        zh: '机器要区分**红**和**蓝**。这些点可以是测量值：里面是正常的，外面是异常的。\n\n最简单的工具是一条**直线**：这边红，那边蓝。直线算得快，麻烦也少。可是一条够吗？',
        en: 'A machine is to tell **red** and **blue** apart. The points could be measured values: inside the healthy ones, outside the conspicuous ones.\n\nThe simplest tool is a straight **line**: red here, blue there. Lines are quickly calculated and cause little trouble. But is one enough?'
      }
    },
    {
      type: 'task',
      sim: { teil: 'linie', w: 0, a: 0, reset: true },
      text: {
        de: 'Suche die beste Linie. Probiere mindestens drei Drehungen und verschiebe sie auch.',
        zh: '寻找最好的直线。至少试三个角度，也平移一下。',
        en: 'Look for the best line. Try at least three rotations and shift it too.'
      },
      goal: s => s.seen.filter(x => x[0] === 'l').length >= 3,
      done: {
        de: 'Unter 15 Fehler kommt man mit diesen Stellungen nicht. Der rote Haufen liegt mitten im blauen Ring. Jede Gerade, die alle roten Punkte auf einer Seite lässt, hat dort auch blaue.',
        zh: '用这些位置，错误不会少于 15 个。红点堆在蓝环的正中间。任何一条直线，只要把所有红点留在同一侧，那一侧也会有蓝点。',
        en: 'With these positions you do not get below 15 mistakes. The red heap lies in the middle of the blue ring. Every line that leaves all red points on one side has blue ones there too.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'heben', h: 0, c: 0, hide: true, reset: true, locked: ['h', 'c'] },
      text: {
        de: 'Jetzt heben wir jeden Punkt an: Seine Höhe wird x² + y². Was gilt danach für die **roten** Punkte innen?',
        zh: '现在把每个点抬高：高度等于 x² + y²。之后里面的**红**点会怎样？',
        en: 'Now we lift every point: its height becomes x² + y². What then holds for the **red** points inside?'
      },
      options: [
        { de: 'Sie liegen höher als alle blauen.', zh: '它们比所有蓝点都高。', en: 'They lie higher than all the blue ones.' },
        { de: 'Sie liegen auf derselben Höhe wie die blauen.', zh: '它们和蓝点一样高。', en: 'They lie at the same height as the blue ones.' },
        { de: 'Sie liegen tiefer als alle blauen.', zh: '它们比所有蓝点都低。', en: 'They lie lower than all the blue ones.' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'heben', h: 0, c: 0, reset: true },
      text: {
        de: 'Hebe die Punkte ganz an (100 %). Schiebe dann die **Ebene** so, dass sie Rot und Blau fehlerlos trennt.',
        zh: '把点完全抬起（100 %）。再移动**平面**，把红蓝毫无差错地分开。',
        en: 'Lift the points completely (100 %). Then move the **plane** so that it separates red and blue without mistakes.'
      },
      goal: s => s.seen.includes('gut'),
      done: {
        de: 'Aus der Ebene ist eine Schüssel geworden: Rot unten, Blau am Rand. Ein gerader Schnitt genügt. Von oben gesehen ist die Schnittlinie ein **Kreis**! Aus einer krummen Aufgabe in zwei Dimensionen wurde eine gerade in drei.',
        zh: '平面变成了一只碗：红点在碗底，蓝点在碗边。一刀平切就够了。从上面看，切口是一个**圆**！二维里弯曲的问题，到三维里变成了平直的。',
        en: 'The plane has turned into a bowl: red at the bottom, blue at the rim. One straight cut is enough. Seen from above, the line of the cut is a **circle**! A curved task in two dimensions has become a straight one in three.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'heben', h: 100, c: 7, reset: true, locked: ['h'] },
      text: {
        de: 'Viele Höhen trennen fehlerlos. Welche ist die beste? Finde die Höhe mit dem **größten Abstand** zu den nächsten Punkten auf beiden Seiten.',
        zh: '许多高度都能无错分开。哪一个最好？找出离两侧最近的点**距离最大**的高度。',
        en: 'Many heights separate without mistakes. Which is the best? Find the height with the **largest distance** to the nearest points on both sides.'
      },
      goal: s => s.seen.includes('c:10'),
      done: {
        de: 'Bei 1,0 ist der Abstand mit 0,36 am größten. Genau in der Mitte läge die Ebene bei 1,04. Warum ist das klug? Neue Messwerte schwanken ein wenig. Ein breiter Sicherheitsstreifen verzeiht das. Punkte, die den Streifen begrenzen, heißen **Stützvektoren**. Alle anderen könnte man weglassen.',
        zh: '在 1.0 处距离最大，为 0.36。正中间是 1.04。为什么这样聪明？新的测量值会有些波动，宽阔的安全带能容忍它。限定安全带边界的点叫**支持向量**，其余的点全去掉也没关系。',
        en: 'At 1.0 the distance is largest, 0.36. Exactly in the middle the plane would lie at 1.04. Why is this clever? New measured values vary a little. A broad safety strip forgives that. Points that bound the strip are called **support vectors**. All the others could be left out.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'neu', r: 5, reset: true },
      text: {
        de: 'Ein neuer, unbekannter Punkt kommt. Finde den **kleinsten** Abstand zur Mitte, bei dem die Maschine „blau“ sagt.',
        zh: '来了一个新的未知点。找出机器判断为“蓝”的**最小**中心距离。',
        en: 'A new, unknown point arrives. Find the **smallest** distance from the centre at which the machine says “blue”.'
      },
      goal: s => s.seen.includes('r:11') && s.seen.includes('r:10'),
      done: {
        de: 'Bei 1,0 ist die Höhe 1,00, also rot. Bei 1,1 sind es 1,21, also blau. Die Grenze liegt bei √1,04 ≈ 1,02. Man muss die Punkte gar nicht wirklich anheben. Es genügt, ihre Skalarprodukte passend umzurechnen. Das ist der **Kernel-Trick**, und er klappt sogar mit unendlich vielen Dimensionen.',
        zh: '距离 1.0 时高度是 1.00，判为红；1.1 时是 1.21，判为蓝。分界在 √1.04 ≈ 1.02。其实并不需要真的把点抬高，只要把它们的数量积作相应换算就行。这就是**核技巧**，甚至在无穷多维时也管用。',
        en: 'At 1.0 the height is 1.00, so red. At 1.1 it is 1.21, so blue. The border lies at √1.04 ≈ 1.02. You do not even have to lift the points really. It is enough to convert their dot products suitably. This is the **kernel trick**, and it works even with infinitely many dimensions.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Auf einer Geraden liegen rote Punkte bei −1, 0, 1 und blaue bei −3 und 3. Welche Höhe macht sie mit einem waagerechten Schnitt trennbar?',
            zh: '数轴上红点在 −1、0、1，蓝点在 −3 和 3。用哪种高度能让一条水平线把它们分开？',
            en: 'On a line there are red points at −1, 0, 1 and blue ones at −3 and 3. Which height makes them separable by one horizontal cut?'
          },
          options: [
            { de: 'Höhe = x²', zh: '高度 = x²', en: 'height = x²' },
            { de: 'Höhe = x', zh: '高度 = x', en: 'height = x' },
            { de: 'Höhe = 5 für alle', zh: '所有点高度都为 5', en: 'height = 5 for all' }
          ],
          answer: 0,
          explain: { de: 'Rot liegt dann höchstens bei 1, Blau bei 9.', zh: '这样红点最高为 1，蓝点为 9。', en: 'Red then lies at 1 at most, blue at 9.' }
        },
        {
          q: { de: 'Warum wählt man die Trennung mit dem größten Abstand?', zh: '为什么选距离最大的分界？', en: 'Why is the separation with the largest distance chosen?' },
          options: [
            { de: 'Sie ist am schnellsten zu zeichnen.', zh: '画起来最快。', en: 'It is the quickest to draw.' },
            { de: 'Sie verträgt kleine Schwankungen neuer Daten am besten.', zh: '它最能容忍新数据的小波动。', en: 'It best tolerates small variations of new data.' },
            { de: 'Nur sie macht bei den bekannten Punkten keine Fehler.', zh: '只有它对已知点不出错。', en: 'Only it makes no mistakes with the known points.' }
          ],
          answer: 1,
          explain: {
            de: 'Fehlerlos sind viele. Sicherer ist die mit dem breitesten Streifen.',
            zh: '不出错的有许多，安全带最宽的才更可靠。',
            en: 'Many are without mistakes. The one with the broadest strip is safer.'
          }
        },
        {
          q: {
            de: 'Ein Punkt liegt bei x = 0,6 und y = 0,8. Auf welche Höhe x² + y² kommt er?',
            zh: '一个点在 x = 0.6，y = 0.8。它的高度 x² + y² 是多少？',
            en: 'A point lies at x = 0.6 and y = 0.8. To what height x² + y² does it get?'
          },
          options: [{ de: '1,4', zh: '1.4', en: '1.4' }, { de: '0,48', zh: '0.48', en: '0.48' }, { de: '1,0', zh: '1.0', en: '1.0' }],
          answer: 2,
          explain: { de: '0,36 + 0,64 = 1', zh: '0.36 + 0.64 = 1', en: '0.36 + 0.64 = 1' }
        }
      ]
    }
  ]
});
