/* F-C02 · Wasserstrahl und Parabel / 水柱与抛物线 / Water jet and parabola */
Lab.lesson({
  id: 'F-C02',
  requires: [{ src: 'sims/jet3d.js', module: true }],
  sim: () => Sims.jet3d({ a: 30, v: 7 }),
  steps: [
    {
      type: 'explain',
      sim: { a: 30, v: 7, reset: true, locked: ['a', 'v', 'pin'] },
      text: {
        de: 'Ein Gartenschlauch spritzt Wasser schräg nach oben: unter dem Winkel α, mit der Geschwindigkeit v. Der Strahl ist eine Kurve – jeder Weite x gehört genau eine Höhe y.\n\nDiese Kurve ist eine [[parabel]]: Sie steigt, erreicht ihren höchsten Punkt, den **Scheitel S**, und fällt dann genauso wieder ab. Das Maßband misst, wie weit der Strahl reicht.',
        zh: '花园里的水管把水斜着向上喷出：角度为 α，速度为 v。水柱是一条曲线——每个水平距离 x 对应唯一一个高度 y。\n\n这条曲线是一条[[parabel]]：它上升，到达最高点——**顶点 S**，然后以同样的方式下降。卷尺量出水柱能喷多远。',
        en: 'A garden hose sprays water upwards at an angle: at the angle α, with the speed v. The jet is a curve – every distance x has exactly one height y.\n\nThis curve is a [[parabel]]: it rises, reaches its highest point, the **vertex S**, and then falls again in exactly the same way. The tape measures how far the jet reaches.'
      }
    },
    {
      type: 'predict',
      sim: { a: 30, v: 7, locked: ['a', 'v', 'pin'] },
      text: {
        de: 'Die Geschwindigkeit bleibt v = 7 m/s. Bei welchem Winkel spritzt der Strahl am weitesten?',
        zh: '速度保持 v = 7 m/s。在哪个角度下水柱喷得最远？',
        en: 'The speed stays v = 7 m/s. At which angle does the jet reach farthest?'
      },
      options: [
        { de: '30°', zh: '30°', en: '30°' },
        { de: '45°', zh: '45°', en: '45°' },
        { de: '60°', zh: '60°', en: '60°' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { a: 30, v: 7, locked: ['v'] },
      text: {
        de: 'Probiere die Winkel 30°, 45° und 60° aus. Merke dir die Strahlen mit 📌, um sie zu vergleichen.',
        zh: '试一试 30°、45° 和 60°。用 📌 记住这些水柱，方便比较。',
        en: 'Try the angles 30°, 45° and 60°. Keep the jets with 📌 to compare them.'
      },
      goal: s => ['a:30', 'a:45', 'a:60'].every(k => s.seen.includes(k)),
      done: {
        de: 'Bei 45° fliegt der Strahl am weitesten (5,0 m). 30° und 60° landen an **derselben Stelle** (4,3 m): Der steile Strahl steigt höher und ist länger in der Luft, kommt dabei aber langsamer nach vorn. Das gilt für jedes Paar von Winkeln, die zusammen 90° ergeben.',
        zh: '45° 时水柱喷得最远（5.0 m）。30° 和 60° 落在**同一个位置**（4.3 m）：陡的水柱喷得更高、在空中的时间更长，但向前的速度更慢。凡是两个角加起来等于 90°，都是这样。',
        en: 'At 45° the jet reaches farthest (5.0 m). 30° and 60° land at **the same spot** (4.3 m): the steep jet goes higher and stays in the air longer, but it moves forwards more slowly. This holds for every pair of angles that add up to 90°.'
      }
    },
    {
      type: 'explain',
      sim: { a: 60, v: 7, locked: ['v'] },
      text: {
        de: 'Die Parabel ist **symmetrisch**: Die grün gestrichelte Linie durch den Scheitel teilt sie in zwei Spiegelhälften. Der Scheitel liegt deshalb genau in der Mitte zwischen Düse und Aufprallstelle – bei x = w/2.\n\nMit dem Scheitel S(x<sub>S</sub> | y<sub>S</sub>) lässt sich die Kurve kurz schreiben (**Scheitelform**):\n\n**y = −k · (x − x<sub>S</sub>)² + y<sub>S</sub>**\n\nDas Minus sorgt dafür, dass die Parabel nach unten geöffnet ist. Die Zahlen stehen unter dem Graphen.',
        zh: '抛物线是**对称**的：通过顶点的绿色虚线把它分成两个互为镜像的部分。所以顶点正好位于喷嘴和落点的中间——在 x = w/2 处。\n\n有了顶点 S(x<sub>S</sub> | y<sub>S</sub>)，曲线可以简短地写成（**顶点式**）：\n\n**y = −k · (x − x<sub>S</sub>)² + y<sub>S</sub>**\n\n负号使抛物线开口向下。具体数字在图像下面。',
        en: 'The parabola is **symmetric**: the green dashed line through the vertex splits it into two mirror halves. So the vertex lies exactly halfway between the nozzle and the landing point – at x = w/2.\n\nWith the vertex S(x<sub>S</sub> | y<sub>S</sub>) the curve can be written briefly (**vertex form**):\n\n**y = −k · (x − x<sub>S</sub>)² + y<sub>S</sub>**\n\nThe minus sign makes the parabola open downwards. The numbers are below the graph.'
      }
    },
    {
      type: 'predict',
      sim: { a: 45, v: 5, locked: ['a', 'v', 'pin'] },
      text: {
        de: 'Bei 45° und v = 5 m/s reicht der Strahl 2,5 m weit. Jetzt wird die Geschwindigkeit verdoppelt: v = 10 m/s. Wie weit reicht er dann?',
        zh: '在 45° 和 v = 5 m/s 时，水柱喷出 2.5 m。现在把速度加倍：v = 10 m/s。这时能喷多远？',
        en: 'At 45° and v = 5 m/s the jet reaches 2.5 m. Now the speed is doubled: v = 10 m/s. How far does it reach then?'
      },
      options: [
        { de: 'etwa 5 m (doppelt so weit)', zh: '约 5 m（两倍远）', en: 'about 5 m (twice as far)' },
        { de: 'etwa 10 m (viermal so weit)', zh: '约 10 m（四倍远）', en: 'about 10 m (four times as far)' },
        { de: 'etwa 2,5 m (gleich weit)', zh: '约 2.5 m（一样远）', en: 'about 2.5 m (just as far)' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { a: 45, v: 5, locked: ['a'] },
      text: {
        de: 'Prüfe es nach: Stelle v = 5 m/s und v = 10 m/s ein (der Winkel bleibt 45°).',
        zh: '验证一下：把速度分别调到 v = 5 m/s 和 v = 10 m/s（角度保持 45°）。',
        en: 'Check it: set v = 5 m/s and v = 10 m/s (the angle stays 45°).'
      },
      goal: s => s.seen.includes('av:45:5') && s.seen.includes('av:45:10'),
      done: {
        de: 'Doppelte Geschwindigkeit, **vierfache** Weite: 2,5 m → 10,2 m. Die Weite wächst mit v², nicht mit v – auch die Scheitelhöhe wird viermal so groß. Auch der Bremsweg eines Autos wächst mit dem Quadrat der Geschwindigkeit. Darum ist schnelles Fahren so gefährlich.',
        zh: '速度加倍，射程变成**四倍**：2.5 m → 10.2 m。射程随 v² 增长，而不是随 v——顶点的高度也变成四倍。这也是开快车危险的原因：刹车距离同样随速度的平方增长。',
        en: 'Double the speed, **four times** the distance: 2.5 m → 10.2 m. The distance grows with v², not with v – the height of the vertex also becomes four times as large. The braking distance of a car also grows with the square of the speed. That is why driving fast is so dangerous.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Wasserstrahl startet am Boden und hat seinen Scheitel bei x = 3 m. Wo landet er wieder auf dem Boden?', zh: '一股水柱从地面出发，顶点在 x = 3 m 处。它在哪里落回地面？', en: 'A water jet starts on the ground and has its vertex at x = 3 m. Where does it land on the ground again?' },
          options: [{ de: 'bei x = 3 m', zh: '在 x = 3 m 处', en: 'at x = 3 m' }, { de: 'bei x = 6 m', zh: '在 x = 6 m 处', en: 'at x = 6 m' }, { de: 'bei x = 9 m', zh: '在 x = 9 m 处', en: 'at x = 9 m' }],
          answer: 1,
          explain: { de: 'Die Parabel ist symmetrisch zur Linie durch den Scheitel: Start (0 m) und Landung liegen gleich weit davon entfernt, also bei 2 · 3 m = 6 m.', zh: '抛物线关于通过顶点的直线对称：起点（0 m）和落点到它的距离相等，所以落点在 2 × 3 m = 6 m 处。', en: 'The parabola is symmetric about the line through the vertex: start (0 m) and landing are equally far from it, so at 2 · 3 m = 6 m.' }
        },
        {
          q: { de: 'Welchen Scheitel hat die Parabel y = −0,2 · (x − 5)² + 4?', zh: '抛物线 y = −0.2 · (x − 5)² + 4 的顶点是哪个？', en: 'Which vertex does the parabola y = −0.2 · (x − 5)² + 4 have?' },
          options: [{ de: 'S(5 | 4)', zh: 'S(5 | 4)', en: 'S(5 | 4)' }, { de: 'S(−5 | 4)', zh: 'S(−5 | 4)', en: 'S(−5 | 4)' }, { de: 'S(4 | 5)', zh: 'S(4 | 5)', en: 'S(4 | 5)' }],
          answer: 0,
          explain: { de: 'Bei x = 5 ist die Klammer 0, dann ist y = 4 – und größer kann y nicht werden, weil −0,2 · (…)² nie positiv ist.', zh: 'x = 5 时括号为 0，此时 y = 4——而 y 不可能更大，因为 −0.2 · (…)² 永远不会是正数。', en: 'At x = 5 the bracket is 0, then y = 4 – and y cannot get larger, because −0.2 · (…)² is never positive.' }
        },
        {
          q: { de: 'Ohne Luftwiderstand landet ein Strahl unter 20° 3 m weit. Welcher andere Winkel liefert bei gleicher Geschwindigkeit dieselbe Weite?', zh: '不计空气阻力，一股 20° 的水柱喷出 3 m 远。速度相同时，另外哪个角度能得到同样的射程？', en: 'Without air resistance a jet at 20° lands 3 m away. Which other angle gives the same distance at the same speed?' },
          options: [{ de: '40°', zh: '40°', en: '40°' }, { de: '70°', zh: '70°', en: '70°' }, { de: '50°', zh: '50°', en: '50°' }],
          answer: 1,
          explain: { de: 'Zwei Winkel, die zusammen 90° ergeben, liefern dieselbe Weite: 20° + 70° = 90°.', zh: '两个角加起来等于 90°，射程就相同：20° + 70° = 90°。', en: 'Two angles that add up to 90° give the same distance: 20° + 70° = 90°.' }
        }
      ]
    },
    {
      type: 'explain',
      sim: { a: 45, v: 8, locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Ein Wasserstrahl (ohne Luftwiderstand) ist eine [[parabel]].</li><li>Sie ist symmetrisch zur Senkrechten durch den Scheitel S; S liegt in der Mitte zwischen Start und Landung.</li><li>Scheitelform: y = −k · (x − x<sub>S</sub>)² + y<sub>S</sub>.</li><li>Größte Weite bei 45°; α und 90° − α landen an derselben Stelle.</li><li>Doppelte Geschwindigkeit → vierfache Weite.</li></ul>',
        zh: '**小结**\n\n<ul><li>水柱（不计空气阻力）是一条[[parabel]]。</li><li>它关于通过顶点 S 的竖直线对称；S 位于起点和落点的中间。</li><li>顶点式：y = −k · (x − x<sub>S</sub>)² + y<sub>S</sub>。</li><li>45° 时射程最大；α 和 90° − α 落在同一位置。</li><li>速度加倍 → 射程变为四倍。</li></ul>',
        en: '**Summary**\n\n<ul><li>A water jet (without air resistance) is a [[parabel]].</li><li>It is symmetric about the vertical line through the vertex S; S lies halfway between start and landing.</li><li>Vertex form: y = −k · (x − x<sub>S</sub>)² + y<sub>S</sub>.</li><li>Greatest distance at 45°; α and 90° − α land at the same spot.</li><li>Double the speed → four times the distance.</li></ul>'
      }
    }
  ]
});
