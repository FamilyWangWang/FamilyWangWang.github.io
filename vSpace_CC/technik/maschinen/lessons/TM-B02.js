/* TM-B02 · 3D-Druck: Schicht auf Schicht / 3D 打印：一层又一层 / 3D printing: layer upon layer */
Lab.lesson({
  id: 'TM-B02',
  requires: [{ src: 'sims/druck3d.js', module: true }],
  sim: () => Sims.druck3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'figur', schicht: 0.2, gr: 1, fuell: 100, fort: 0, reset: true, locked: ['schicht', 'gr', 'fuell'] },
      text: {
        de: 'Ein 3D-Drucker ist im Grunde eine Heißklebepistole, die ein Computer führt. Aus der **Düse** kommt ein dünner Strang aus geschmolzenem Kunststoff, 0,4 mm breit. Er wird sofort fest.\n\nSo entsteht eine Figur Schicht für Schicht, von unten nach oben. Schieb den Regler, um den Druck zu starten.',
        zh: '3D 打印机说到底就是一把由计算机移动的热熔胶枪。**喷嘴**里挤出一条细细的熔化塑料，0.4 mm 宽，马上就变硬。\n\n于是棋子一层一层地从下往上长出来。拖动滑块开始打印。',
        en: 'A 3D printer is basically a hot glue gun guided by a computer. A thin strand of melted plastic, 0.4 mm wide, comes out of the **nozzle**. It sets at once.\n\nSo a figure arises layer by layer, from the bottom to the top. Move the slider to start printing.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'figur', schicht: 0.2, gr: 1, fuell: 100, fort: 0, reset: true, locked: ['gr', 'fuell'] },
      text: {
        de: 'Drucke die Schachfigur ganz fertig, einmal mit **0,4 mm** und einmal mit **0,1 mm** Schichtdicke. Vergleiche Zeit und Oberfläche.',
        zh: '把棋子完整地打印出来，一次用 **0.4 mm** 层厚，一次用 **0.1 mm**。比较时间和表面。',
        en: 'Print the chess piece completely, once with a layer height of **0.4 mm** and once with **0.1 mm**. Compare time and surface.'
      },
      goal: s => s.seen.includes('f:0.4:1:100') && s.seen.includes('f:0.1:1:100'),
      done: {
        de: '6 Minuten gegen 26 Minuten. Viermal so dünne Schichten heißt viermal so viele Schichten, also viermal so viel Zeit. Dafür sind die Treppenstufen am runden Kopf kaum noch zu sehen. Das Material ist in beiden Fällen gleich viel.',
        zh: '6 分钟对 26 分钟。层厚是四分之一，层数就是四倍，时间也是四倍。好处是圆头上的台阶几乎看不见了。用料两次一样多。',
        en: '6 minutes against 26 minutes. Layers a quarter as thick mean four times as many layers, so four times as much time. In return the steps on the round head can hardly be seen any more. The amount of material is the same in both cases.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 't', lage: 'steht', stuetze: false, fort: 0, hide: true, locked: ['lage', 'stuetze', 'fort'] },
      text: {
        de: 'Ein großes **T** soll gedruckt werden, ohne Hilfsmittel. Der Drucker beginnt immer unten. Welche Lage geht mit Sicherheit schief?',
        zh: '要打印一个大大的 **T**，不用任何辅助。打印机总是从下面开始。哪种摆法肯定会失败？',
        en: 'A large **T** is to be printed without any aids. The printer always starts at the bottom. Which position is certain to go wrong?'
      },
      options: [
        { de: 'aufrecht, wie man es schreibt', zh: '正立，像写字那样', en: 'upright, as you write it' },
        { de: 'flach auf dem Rücken', zh: '平躺', en: 'flat on its back' },
        { de: 'auf dem Kopf, der Querbalken unten', zh: '倒立，横杠在下', en: 'on its head, with the crossbar at the bottom' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 't', lage: 'steht', stuetze: false, fort: 0, reset: true },
      text: {
        de: 'Drucke das T **aufrecht** ohne Stützen. Drucke es dann **auf dem Kopf**. Drucke es zuletzt aufrecht **mit Stützen**.',
        zh: '把 T **正立**打印，不用支撑。然后**倒立**打印。最后正立并**加上支撑**打印。',
        en: 'Print the T **upright** without supports. Then print it **on its head**. Last, print it upright **with supports**.'
      },
      goal: s => s.seen.includes('t:steht:o') && s.seen.includes('t:kopf:o') && s.seen.includes('t:steht:s'),
      done: {
        de: 'Beim aufrechten T müsste der Querbalken in der Luft beginnen. Der weiche Kunststoff hängt herunter. Umgedreht liegt jede Schicht auf einer anderen. Stützen helfen auch, kosten aber Material und Zeit und hinterlassen raue Stellen. Klug drehen ist besser.',
        zh: '正立的 T，横杠得从空中开始，软塑料就垂下来了。倒过来，每一层都压在前一层上。支撑也有用，但费料费时，还会留下粗糙的痕迹。聪明地换个方向更好。',
        en: 'With the upright T the crossbar would have to begin in mid-air. The soft plastic sags. Turned over, every layer lies on another. Supports help too, but they cost material and time and leave rough patches. Turning it cleverly is better.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'figur', schicht: 0.2, gr: 2, fuell: 100, fort: 0, hide: true, locked: ['schicht', 'gr', 'fuell', 'fort'] },
      text: {
        de: 'Die Figur mit 3 cm Höhe braucht 13 Minuten, ganz gefüllt, mit 0,2-mm-Schichten. Nun soll sie **doppelt so hoch** werden, also in allen Richtungen doppelt so groß. Wie lange dauert der Druck?',
        zh: '3 cm 高的棋子全满打印，0.2 mm 层厚，要 13 分钟。现在要做成**两倍高**，也就是各个方向都放大一倍。要打印多久？',
        en: 'The piece 3 cm high takes 13 minutes, filled solid, with 0.2 mm layers. Now it is to be **twice as high**, that is, twice as large in all directions. How long does the printing take?'
      },
      options: [
        { de: 'etwa 26 Minuten', zh: '大约 26 分钟', en: 'about 26 minutes' },
        { de: 'etwa 51 Minuten', zh: '大约 51 分钟', en: 'about 51 minutes' },
        { de: 'etwa 103 Minuten', zh: '大约 103 分钟', en: 'about 103 minutes' }
      ],
      answer: 2
    },
    {
      type: 'task',
      sim: { teil: 'figur', schicht: 0.2, gr: 1, fuell: 100, fort: 0, reset: true, locked: ['schicht'] },
      text: {
        de: 'Drucke die Figur **6 cm** hoch und **ganz gefüllt**. Drucke sie dann noch einmal, innen nur **zu 20 %** gefüllt.',
        zh: '打印 **6 cm** 高、**全满**的棋子。然后再打印一次，内部只填充 **20 %**。',
        en: 'Print the piece **6 cm** high and **solid**. Then print it once more, filled only **to 20 %** inside.'
      },
      goal: s => s.seen.includes('f:0.2:2:100') && s.seen.includes('f:0.2:2:20'),
      done: {
        de: 'Doppelt so lang, breit **und** hoch: 2 · 2 · 2 = 8-mal so viel Kunststoff, also 8-mal so lange. Mit einem Gitter im Inneren ist man in 34 Minuten fertig. Von außen sieht man keinen Unterschied, und stabil genug ist es auch.',
        zh: '长、宽、**高**都是两倍：2 · 2 · 2 = 8 倍的塑料，所以也是 8 倍的时间。内部只打网格，34 分钟就完成。外面看不出区别，也足够结实。',
        en: 'Twice as long, wide **and** high: 2 · 2 · 2 = 8 times as much plastic, so 8 times as long. With a grid inside it is finished in 34 minutes. From outside you see no difference, and it is stable enough too.'
      }
    },
    {
      type: 'explain',
      sim: { teil: 'figur', schicht: 0.4, gr: 2, fuell: 20, fort: 60 },
      text: {
        de: 'Beim Schnitzen nimmt man Material weg, beim Gießen braucht man eine Form. Beim 3D-Druck **fügt** man nur dort etwas **hinzu**, wo man es braucht. So entstehen auch Formen mit Hohlräumen, die sich anders kaum herstellen lassen.\n\nFür tausend gleiche Schüsseln ist Gießen viel schneller. Für ein einzelnes Ersatzteil, eine Zahnschiene oder ein Modell ist der Drucker unschlagbar.',
        zh: '雕刻是去掉材料，铸造需要模具。3D 打印则只在需要的地方**添加**材料。因此也能做出带空腔的形状，用别的办法很难制造。\n\n要做一千只同样的碗，注塑快得多。要做单个零件、一副牙套或一个模型，打印机无可匹敌。',
        en: 'In carving you take material away, in casting you need a mould. In 3D printing you **add** something only where you need it. In this way shapes with hollows arise that can hardly be made otherwise.\n\nFor a thousand identical bowls moulding is much faster. For a single spare part, a dental splint or a model the printer is unbeatable.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: {
            de: 'Du druckst mit 0,1 mm statt 0,2 mm Schichtdicke, sonst bleibt alles gleich. Was ändert sich?',
            zh: '你用 0.1 mm 代替 0.2 mm 层厚，其他都不变。会有什么变化？',
            en: 'You print with a layer height of 0.1 mm instead of 0.2 mm, everything else stays the same. What changes?'
          },
          options: [
            { de: 'Es dauert doppelt so lang und wird glatter.', zh: '时间加倍，表面更光滑。', en: 'It takes twice as long and becomes smoother.' },
            { de: 'Es wird doppelt so schwer.', zh: '重量加倍。', en: 'It becomes twice as heavy.' },
            { de: 'Es geht doppelt so schnell.', zh: '速度加倍。', en: 'It goes twice as fast.' }
          ],
          answer: 0,
          explain: { de: 'Doppelt so viele Schichten, aber gleich viel Material.', zh: '层数加倍，但用料一样。', en: 'Twice as many layers, but the same amount of material.' }
        },
        {
          q: {
            de: 'Ein Würfel mit 1 cm Kante braucht 4 Minuten. Wie lange braucht ein voller Würfel mit 3 cm Kante?',
            zh: '棱长 1 cm 的立方体要 4 分钟。棱长 3 cm 的实心立方体要多久？',
            en: 'A cube with an edge of 1 cm takes 4 minutes. How long does a solid cube with an edge of 3 cm take?'
          },
          options: [
            { de: '12 Minuten', zh: '12 分钟', en: '12 minutes' },
            { de: '36 Minuten', zh: '36 分钟', en: '36 minutes' },
            { de: '108 Minuten', zh: '108 分钟', en: '108 minutes' }
          ],
          answer: 2,
          explain: { de: '27-mal so viel Material: 27 · 4 = 108', zh: '材料是 27 倍：27 · 4 = 108', en: '27 times as much material: 27 · 4 = 108' }
        },
        {
          q: { de: 'Wie druckt man einen Becher am besten?', zh: '杯子怎样摆着打印最好？', en: 'What is the best way to print a cup?' },
          options: [
            { de: 'mit der Öffnung nach unten', zh: '杯口朝下', en: 'with the opening at the bottom' },
            { de: 'mit dem Boden nach unten', zh: '杯底朝下', en: 'with its base at the bottom' },
            { de: 'auf der Seite liegend', zh: '侧躺着', en: 'lying on its side' }
          ],
          answer: 1,
          explain: { de: 'Sonst müsste der Boden frei in der Luft beginnen.', zh: '否则杯底就得悬空开始打印。', en: 'Otherwise the base would have to begin in mid-air.' }
        }
      ]
    }
  ]
});
