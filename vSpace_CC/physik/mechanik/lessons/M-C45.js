/* M-C45 · Der geworfene Schläger: Nur ein Punkt fliegt glatt / 飞出去的球拍：只有一个点走得平滑 / The thrown racket: only one point flies smoothly */
Lab.lesson({
  id: 'M-C45',
  requires: [{ src: 'sims/schlaeger3d.js', module: true }],
  sim: () => Sims.schlaeger3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'wurf', p: 60 },
      text: {
        de: 'Ein Schläger fliegt durch die Luft und dreht sich dabei. Am Griffende leuchtet eine kleine rote **Lampe**. Ihre Spur ist ein wildes Muster.\n\nUnser Modell: Kopf **300 g**, Griff **100 g**, dazwischen 60 cm fast ohne Masse. Luftwiderstand lassen wir weg. Die Lampe lässt sich am Schläger verschieben.',
        zh: '一支球拍在空中边飞边转。手柄末端有一盏小红**灯**，它的轨迹乱七八糟。\n\n我们的模型：拍头 **300 g**，手柄 **100 g**，中间 60 cm 几乎没有质量。不计空气阻力。灯可以沿球拍移动。',
        en: 'A racket flies through the air and turns. At the end of the handle a small red **lamp** is shining. Its track is a wild pattern.\n\nOur model: head **300 g**, handle **100 g**, between them 60 cm with almost no mass. We leave out air resistance. The lamp can be moved along the racket.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wurf', p: 60, hide: true, locked: ['p'] },
      text: {
        de: 'Gibt es einen Punkt des Schlägers, der auf einer **glatten Parabel** fliegt, wie ein geworfener Ball?',
        zh: '球拍上有没有一个点，像抛出的球那样沿**光滑的抛物线**飞行？',
        en: 'Is there a point of the racket that flies along a **smooth parabola**, like a thrown ball?'
      },
      options: [
        { de: 'nein, alle Punkte schlingern', zh: '没有，所有的点都晃', en: 'no, all points wobble' },
        { de: 'ja, der Mittelpunkt zwischen Kopf und Griff', zh: '有，拍头和手柄的正中点', en: 'yes, the midpoint between head and handle' },
        { de: 'ja, ein Punkt näher am Kopf', zh: '有，在靠近拍头的地方', en: 'yes, a point closer to the head' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'wurf', p: 60, reset: true },
      text: { de: 'Verschiebe die Lampe und finde diesen Punkt.', zh: '移动小灯，找到这个点。', en: 'Move the lamp and find this point.' },
      goal: s => s.seen.includes('p:15'),
      done: {
        de: '**15 cm** vom Kopf entfernt liegt der **Schwerpunkt**: 300 g · 15 cm = 100 g · 45 cm.\n\nGenau dort kann man den Schläger auch auf einem Finger balancieren. Der Flug zerfällt in zwei einfache Bewegungen: Der Schwerpunkt fliegt wie ein Ball, alles andere dreht sich gleichmäßig um ihn.',
        zh: '离拍头 **15 cm** 处是**重心**：300 g × 15 cm = 100 g × 45 cm。\n\n在这一点也能把球拍平衡在手指上。整个飞行可以分成两种简单的运动：重心像球一样飞，其他部分绕着它匀速转动。',
        en: 'The **centre of mass** lies **15 cm** from the head: 300 g · 15 cm = 100 g · 45 cm.\n\nExactly there you can also balance the racket on a finger. The flight splits into two simple motions: the centre of mass flies like a ball, everything else turns uniformly around it.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'wurf', p: 15, hide: true, locked: ['p'] },
      text: {
        de: 'Man wirft den Schläger noch einmal mit demselben Schwung, aber **doppelt so schneller Drehung**. Was ändert sich an der Bahn des Schwerpunkts?',
        zh: '再扔一次，抛出的速度相同，但**转得快一倍**。重心的轨迹会怎样变？',
        en: 'You throw the racket again with the same launch velocity but **turning twice as fast**. What changes about the path of the centre of mass?'
      },
      options: [
        { de: 'Sie wird höher.', zh: '变高。', en: 'It becomes higher.' },
        { de: 'nichts', zh: '不变', en: 'nothing' },
        { de: 'Sie wird wellig.', zh: '变得弯弯曲曲。', en: 'It becomes wavy.' }
      ],
      answer: 1
    },
    {
      type: 'explain',
      sim: { teil: 'teilen', q: 1 },
      text: {
        de: 'Der Satz vom Schwerpunkt gilt auch, wenn etwas **zerbricht**. Ein Körper fliegt im Modell so, dass er bei **40 m** landen würde. Im höchsten Punkt, bei 20 m, teilt er sich in zwei gleich schwere Stücke. Beide fallen ohne Luftwiderstand.\n\nDie Kräfte beim Zerplatzen sind **innere** Kräfte: Sie heben sich paarweise auf.',
        zh: '物体**裂开**时，重心的规律仍然成立。模型中有个物体本来会落在 **40 m** 处。在最高点（20 m 处）它分成两块同样重的碎块，都不计空气阻力。\n\n裂开时的力是**内力**：成对出现，互相抵消。',
        en: 'The rule about the centre of mass also holds when something **breaks apart**. In the model a body flies so that it would land at **40 m**. At the highest point, at 20 m, it splits into two equally heavy pieces. Both fall without air resistance.\n\nThe forces during the splitting are **internal** forces: they cancel in pairs.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'teilen', q: 2, hide: true, locked: ['q'] },
      text: {
        de: 'Jetzt ist das hintere Stück **doppelt so schwer** wie das vordere. Wieder fällt das hintere genau senkrecht, auf 20 m. Wo landet das vordere?',
        zh: '现在后面那块是前面的**两倍重**。后块仍然竖直落在 20 m 处。前块落在哪里？',
        en: 'Now the rear piece is **twice as heavy** as the front one. Again the rear one falls straight down, at 20 m. Where does the front one land?'
      },
      options: [{ de: 'bei 80 m', zh: '80 m 处', en: 'at 80 m' }, { de: 'bei 60 m', zh: '60 m 处', en: 'at 60 m' }, { de: 'bei 50 m', zh: '50 m 处', en: 'at 50 m' }],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'teilen', q: 1, reset: true },
      text: { de: 'Vergleiche die Massenverhältnisse **1**, **2** und **3**.', zh: '比较质量比 **1**、**2** 和 **3**。', en: 'Compare the mass ratios **1**, **2** and **3**.' },
      goal: s => s.seen.includes('q:1') && s.seen.includes('q:2') && s.seen.includes('q:3'),
      done: {
        de: '60 m, 80 m und 100 m. Beide Stücke landen gleichzeitig, und ihr gemeinsamer Schwerpunkt liegt jedes Mal bei **40 m**.\n\nFür q = 2: Das schwere Stück liegt 20 m davor, das leichte 40 m dahinter. 2 · 20 = 1 · 40, wie am Hebel.',
        zh: '60 m、80 m、100 m。两块同时落地，它们的共同重心每次都在 **40 m**。\n\nq = 2 时：重块在重心前 20 m，轻块在重心后 40 m。2 × 20 = 1 × 40，和杠杆一样。',
        en: '60 m, 80 m and 100 m. Both pieces land at the same time, and their common centre of mass is at **40 m** every time.\n\nFor q = 2: the heavy piece lies 20 m before it, the light one 40 m behind it. 2 · 20 = 1 · 40, as with a lever.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Ein Hammer: Kopf 600 g, Stiel als Punkt 200 g, Abstand 40 cm. Wie weit liegt der Schwerpunkt vom Kopf entfernt?',
            zh: '一把锤子：锤头 600 g，锤柄看作一点 200 g，相距 40 cm。重心离锤头多远？',
            en: 'A hammer: head 600 g, handle as a point 200 g, 40 cm apart. How far is the centre of mass from the head?'
          },
          options: [{ de: '20 cm', zh: '20 cm', en: '20 cm' }, { de: '10 cm', zh: '10 cm', en: '10 cm' }, { de: '30 cm', zh: '30 cm', en: '30 cm' }],
          answer: 1,
          explain: {
            de: '600 · 10 = 200 · 30. Der Schwerpunkt liegt näher am schweren Teil.',
            zh: '600 × 10 = 200 × 30。重心靠近重的那一部分。',
            en: '600 · 10 = 200 · 30. The centre of mass is closer to the heavy part.'
          }
        },
        {
          q: {
            de: 'Eine Person springt vom Brett und zieht im Flug die Beine an. Was kann sie dadurch **nicht** ändern?',
            zh: '一个人从跳板跳下，在空中收起双腿。这样做**不能**改变什么？',
            en: 'A person jumps from a board and pulls up the legs in flight. What can this **not** change?'
          },
          options: [
            { de: 'die Bahn des Schwerpunkts', zh: '重心的轨迹', en: 'the path of the centre of mass' },
            { de: 'die Drehgeschwindigkeit', zh: '转动的快慢', en: 'the speed of turning' },
            { de: 'die Haltung', zh: '姿势', en: 'the posture' }
          ],
          answer: 0,
          explain: {
            de: 'Nur äußere Kräfte ändern die Bahn des Schwerpunkts. Die Luft lassen wir außer Acht.',
            zh: '只有外力能改变重心的轨迹。这里不考虑空气。',
            en: 'Only external forces change the path of the centre of mass. We leave out the air.'
          }
        },
        {
          q: {
            de: 'Im höchsten Punkt (30 m weit) zerfällt ein Körper in zwei gleiche Teile. Einer fällt senkrecht. Ungeteilt wäre er bei 60 m gelandet. Wo landet der andere?',
            zh: '物体在最高点（水平 30 m 处）分成相同的两块，一块竖直落下。不分裂时会落在 60 m 处。另一块落在哪里？',
            en: 'At the highest point (30 m away) a body splits into two equal parts. One falls straight down. Undivided it would have landed at 60 m. Where does the other land?'
          },
          options: [{ de: 'bei 60 m', zh: '60 m 处', en: 'at 60 m' }, { de: 'bei 75 m', zh: '75 m 处', en: 'at 75 m' }, { de: 'bei 90 m', zh: '90 m 处', en: 'at 90 m' }],
          answer: 2,
          explain: {
            de: 'Der Schwerpunkt landet bei 60 m, also genau in der Mitte zwischen 30 m und 90 m.',
            zh: '重心落在 60 m，正好是 30 m 和 90 m 的中点。',
            en: 'The centre of mass lands at 60 m, exactly in the middle between 30 m and 90 m.'
          }
        },
        {
          q: { de: 'Warum fliegt gerade der Schwerpunkt auf der Parabel?', zh: '为什么偏偏是重心沿抛物线飞行？', en: 'Why is it the centre of mass that flies along the parabola?' },
          options: [
            { de: 'Weil er sich nicht dreht.', zh: '因为它不转。', en: 'Because it does not turn.' },
            {
              de: 'Weil sich dort die inneren Kräfte aufheben und nur das Gesamtgewicht wirkt.',
              zh: '因为对它来说内力都抵消了，只剩总重力起作用。',
              en: 'Because for it the internal forces cancel and only the total weight acts.'
            },
            { de: 'Weil er der schwerste Punkt ist.', zh: '因为它是最重的点。', en: 'Because it is the heaviest point.' }
          ],
          answer: 1,
          explain: {
            de: 'Für ihn gilt dasselbe wie für einen Ball mit der gesamten Masse.',
            zh: '对它来说，就和一个具有全部质量的球一样。',
            en: 'For it the same holds as for a ball with the whole mass.'
          }
        }
      ]
    }
  ]
});
