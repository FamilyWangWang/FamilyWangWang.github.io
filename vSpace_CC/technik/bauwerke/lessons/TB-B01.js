/* TB-B01 · Die Fachwerkbrücke: Warum Dreiecke? / 桁架桥：为什么用三角形？ / The truss bridge: why triangles? */
Lab.lesson({
  id: 'TB-B01',
  requires: [{ src: 'sims/stab3d.js', module: true }],
  sim: () => Sims.stab3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'rahmen', strebe: 'ohne', schub: 0, reset: true, locked: ['strebe', 'schub'] },
      text: {
        de: 'Kräne, Strommasten, alte Eisenbahnbrücken: Überall siehst du Stäbe, die zu Dreiecken verbunden sind. Das nennt man ein **Fachwerk**.\n\nWarum gerade Dreiecke? Hier ist ein Rahmen aus vier Holzstäben. An den Ecken steckt jeweils nur ein Stift, um den sich die Stäbe frei drehen können.',
        zh: '塔吊、输电塔、老式铁路桥：到处都能看到连成三角形的杆。这叫做**桁架**。\n\n为什么偏偏是三角形？这里有一个四根木杆组成的框架，每个角上只插了一根销钉，杆可以绕着它自由转动。',
        en: 'Cranes, electricity pylons, old railway bridges: everywhere you see bars joined into triangles. This is called a **truss**.\n\nWhy triangles of all things? Here is a frame of four wooden bars. In each corner there is only a pin around which the bars can turn freely.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'rahmen', strebe: 'ohne', schub: 0, reset: true },
      text: {
        de: 'Schiebe mit mindestens **30 N** gegen den Rahmen. Baue dann eine **Strebe** ein und schiebe noch einmal genauso.',
        zh: '用至少 **30 N** 的力推框架。然后装上一根**斜杆**，再同样推一次。',
        en: 'Push against the frame with at least **30 N**. Then fit a **brace** and push again in the same way.'
      },
      goal: s => s.seen.includes('r:ohne') && s.seen.includes('r:mit'),
      done: {
        de: 'Das Viereck klappt weg, obwohl kein Stab länger oder kürzer wird. Die Strebe macht daraus zwei Dreiecke, und ein Dreieck kann seine Form nur ändern, wenn sich ein Stab dehnt oder staucht. Dafür muss die Strebe ziehen: bei 30 N Schub mit 42 N.',
        zh: '四边形倒了，尽管没有一根杆变长或变短。斜杆把它变成两个三角形，而三角形要变形，就必须有杆被拉长或压短。为此斜杆得用力拉：推力 30 N 时，它要拉 42 N。',
        en: 'The four-sided frame folds over although no bar gets longer or shorter. The brace turns it into two triangles, and a triangle can change its shape only if a bar stretches or is squashed. For this the brace has to pull: with 42 N for a push of 30 N.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bruecke', diag: 'innen', seil: false, ort: 2, hide: true, locked: ['diag', 'seil', 'ort'] },
      text: {
        de: 'Jetzt eine ganze Brücke aus Dreiecken. In der Mitte hängen 100 N. Was geschieht mit den **waagerechten Stäben ganz oben**?',
        zh: '现在是一整座三角形组成的桥，中间挂着 100 N。**最上面的水平杆**会怎样？',
        en: 'Now a whole bridge of triangles. 100 N hang in the middle. What happens to the **horizontal bars at the very top**?'
      },
      options: [
        { de: 'Sie werden auseinandergezogen.', zh: '被拉伸。', en: 'They are pulled apart.' },
        { de: 'Sie werden zusammengedrückt.', zh: '被压缩。', en: 'They are squashed.' },
        { de: 'Sie tragen nichts.', zh: '不受力。', en: 'They carry nothing.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'bruecke', diag: 'innen', seil: false, ort: 2, reset: true, locked: ['seil', 'ort'] },
      text: {
        de: 'Sieh dir die Kräfte an: **Rot** heißt Zug, **Blau** heißt Druck. Vergleiche die beiden Bauarten: Schrägen, die **zur Mitte fallen**, und Schrägen, die **zur Mitte steigen**.',
        zh: '看看各杆的力：**红色**是受拉，**蓝色**是受压。比较两种结构：斜杆**向中间下降**和**向中间上升**。',
        en: 'Look at the forces: **red** means pull, **blue** means push. Compare the two designs: diagonals that **fall towards the middle** and diagonals that **rise towards the middle**.'
      },
      goal: s => s.seen.includes('b:innen:b:2') && s.seen.includes('b:aussen:b:2'),
      done: {
        de: 'Oben wird gedrückt, unten gezogen, wie bei einem Brett, das sich durchbiegt. Der Unterschied steckt in den inneren Schrägen: Fallen sie zur Mitte, werden sie **gezogen**. Steigen sie zur Mitte, werden sie **gedrückt**, mit denselben 71 N.',
        zh: '上面受压，下面受拉，就像一块压弯的木板。区别在内部的斜杆：向中间下降的**受拉**，向中间上升的**受压**，大小同样是 71 N。',
        en: 'At the top there is push, at the bottom pull, as with a board that bends. The difference lies in the inner diagonals: if they fall towards the middle, they are **pulled**. If they rise towards the middle, they are **pushed**, with the same 71 N.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'bruecke', diag: 'innen', seil: true, ort: 2, hide: true, locked: ['diag', 'seil', 'ort'] },
      text: {
        de: 'Wir ersetzen die inneren Schrägen durch dünne **Stahlseile**. Ein Seil kann ziehen, aber nicht drücken. Die Last hängt in der Mitte. Welche Brücke hält?',
        zh: '把内部斜杆换成细**钢索**。绳索能拉，但不能顶。重物挂在中间。哪座桥撑得住？',
        en: 'We replace the inner diagonals by thin **steel ropes**. A rope can pull but not push. The load hangs in the middle. Which bridge holds?'
      },
      options: [
        { de: 'die mit den Schrägen, die zur Mitte fallen', zh: '斜杆向中间下降的', en: 'the one with the diagonals that fall towards the middle' },
        { de: 'die mit den Schrägen, die zur Mitte steigen', zh: '斜杆向中间上升的', en: 'the one with the diagonals that rise towards the middle' },
        { de: 'keine von beiden', zh: '两座都不行', en: 'neither of them' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'bruecke', diag: 'innen', seil: true, ort: 2, reset: true, locked: ['seil'] },
      text: {
        de: 'Die Seile sind eingebaut. Hänge die Last bei den **fallenden** Schrägen auch nach **links**. Nimm dann **gekreuzte Seile** und hänge die Last wieder nach links.',
        zh: '绳索已经装好。在**向中间下降**的桥上，把重物也挂到**左边**。然后换成**交叉的绳子**，再把重物挂到左边。',
        en: 'The ropes are fitted. With the **falling** diagonals hang the load on the **left** too. Then take **crossed ropes** and hang the load on the left again.'
      },
      goal: s => s.seen.includes('b:innen:s:1') && s.seen.includes('b:kreuz:s:1'),
      done: {
        de: 'In der Mitte ging es gut. Hängt die Last links, müsste die linke Schräge plötzlich drücken. Das Seil wird schlaff, und die Brücke gibt nach. Ein Zug fährt aber über die ganze Brücke! Mit gekreuzten Seilen ist in jedem Feld immer eines straff.',
        zh: '挂在中间时没问题。重物挂到左边，左边的斜杆就得去顶，绳子松了，桥就垮下去。可火车要开过整座桥！用交叉的绳子，每一格里总有一根是绷紧的。',
        en: 'In the middle it went well. If the load hangs on the left, the left diagonal would suddenly have to push. The rope goes slack and the bridge gives way. But a train crosses the whole bridge! With crossed ropes one in every panel is always tight.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'bruecke', diag: 'kreuz', seil: true, ort: 1 },
      text: {
        de: 'Ein Fachwerk verwandelt jede Last in reinen Zug und reinen Druck. Das ist sparsam, denn die Stäbe müssen sich dabei nicht biegen.\n\nGedrückte Stäbe baut man dick, damit sie nicht seitlich ausknicken. Gezogene dürfen schlank sein. Schau dir die nächste Eisenbahnbrücke genau an: Du kannst an der Dicke erkennen, welche Stäbe ziehen.',
        zh: '桁架把任何负载都变成纯粹的拉和压。这样很省料，因为杆不必承受弯曲。\n\n受压的杆要做得粗，免得向旁边弯折。受拉的杆可以很细。下次见到铁路桥时仔细看看：从粗细就能看出哪些杆在拉。',
        en: 'A truss turns every load into pure pull and pure push. This is economical, for the bars do not have to bend.\n\nBars that are pushed are built thick so that they do not buckle sideways. Those that are pulled may be slender. Look closely at the next railway bridge: you can tell from the thickness which bars pull.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Regal wackelt seitlich. Was hilft am besten?', zh: '书架左右摇晃。什么办法最好？', en: 'A shelf wobbles sideways. What helps best?' },
          options: [
            { de: 'ein weiterer waagerechter Boden', zh: '再加一层隔板', en: 'another horizontal board' },
            { de: 'schwerere Bücher', zh: '放更重的书', en: 'heavier books' },
            { de: 'ein Stab schräg über die Rückseite', zh: '在背面斜着装一根杆', en: 'a bar diagonally across the back' }
          ],
          answer: 2,
          explain: { de: 'Er macht aus dem Viereck zwei Dreiecke.', zh: '它把四边形变成两个三角形。', en: 'It turns the four-sided shape into two triangles.' }
        },
        {
          q: { de: 'Welcher Teil lässt sich durch ein Seil ersetzen?', zh: '哪种部件可以换成绳子？', en: 'Which part can be replaced by a rope?' },
          options: [
            { de: 'ein Stab, der immer gezogen wird', zh: '始终受拉的杆', en: 'a bar that is always pulled' },
            { de: 'ein Stab, der immer gedrückt wird', zh: '始终受压的杆', en: 'a bar that is always pushed' },
            { de: 'jeder Stab', zh: '任何杆', en: 'any bar' }
          ],
          answer: 0,
          explain: { de: 'Ein Seil gibt nach, sobald man es zusammenschiebt.', zh: '绳子一推就软了。', en: 'A rope gives way as soon as you push it together.' }
        },
        {
          q: { de: 'Warum macht man gedrückte Stäbe dicker als gezogene?', zh: '为什么受压的杆比受拉的杆做得更粗？', en: 'Why are pushed bars made thicker than pulled ones?' },
          options: [
            { de: 'Weil Druck immer größer ist als Zug.', zh: '因为压力总比拉力大。', en: 'Because push is always larger than pull.' },
            { de: 'Weil lange dünne Stäbe unter Druck seitlich ausknicken.', zh: '因为细长的杆受压时会向旁边弯折。', en: 'Because long thin bars buckle sideways under a push.' },
            { de: 'Damit die Brücke schwerer wird.', zh: '为了让桥更重。', en: 'So that the bridge becomes heavier.' }
          ],
          answer: 1,
          explain: { de: 'Probiere es mit einem Trinkhalm oder einem dünnen Lineal.', zh: '拿吸管或薄尺子试试看。', en: 'Try it with a drinking straw or a thin ruler.' }
        }
      ]
    }
  ]
});
