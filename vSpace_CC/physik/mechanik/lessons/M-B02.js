/* M-B02 · Das hookesche Gesetz / 胡克定律 / Hooke's law */
Lab.lesson({
  id: 'M-B02',
  requires: ['sims/springs.js', { src: 'sims/springs3d.js', module: true }],
  sim: () => Sims.springs3d({ mode: 'spring', spring: 'soft', n: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'spring', spring: 'soft', n: 0, place: 'earth', records: [], locked: ['spring', 'n', 'place', 'record'] },
      text: {
        de: 'Am Stativ hängt eine Schraubenfeder. Daneben steht ein Maßstab: Die rote Spitze zeigt, wo das untere Ende der Feder ist. Ohne Last steht sie auf **0 cm**.\n\nHängt man Massestücke an, wird die Feder gedehnt. Wie weit sie länger wird, heißt [[verlaengerung]] **s**. Jedes 50-g-Stück zieht mit 0,49 N.',
        zh: '铁架台上挂着一根螺旋弹簧，旁边立着一把刻度尺：红色指针指着弹簧下端的位置。不挂东西时，它指在 **0 cm**。\n\n挂上钩码，弹簧就被拉长。它比原来长出的长度叫做[[verlaengerung]] **s**。每个 50 g 的钩码产生 0.49 N 的拉力。',
        en: 'A coil spring hangs on the stand. Next to it is a ruler: the red pointer shows where the lower end of the spring is. With no load it points at **0 cm**.\n\nWhen weights are hung on it, the spring is stretched. How much longer it gets is the [[verlaengerung]] **s**. Each 50 g weight pulls with 0.49 N.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['spring', 'n', 'place', 'record'] },
      text: {
        de: 'Mit 2 Massestücken wird die Feder um eine bestimmte Strecke länger. Was passiert mit **4** Massestücken?',
        zh: '挂 2 个钩码时，弹簧伸长了一段。挂 **4** 个钩码时会怎样？',
        en: 'With 2 weights the spring stretches by a certain amount. What happens with **4** weights?'
      },
      options: [
        { de: 'Die Verlängerung verdoppelt sich.', zh: '伸长量变成两倍。', en: 'The extension doubles.' },
        { de: 'Die Verlängerung bleibt gleich.', zh: '伸长量不变。', en: 'The extension stays the same.' },
        { de: 'Die Verlängerung wird viermal so groß.', zh: '伸长量变成四倍。', en: 'The extension becomes four times as large.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { records: [], locked: ['spring', 'place'] },
      text: {
        de: 'Miss nach: Hänge nacheinander **1 bis 6** Massestücke an (im 3D-Bild auf die Stücke klicken oder **+**). Trage **mindestens 5** Messungen in die Tabelle ein und schau dir das Diagramm an.',
        zh: '测一测：依次挂上 **1 到 6** 个钩码（在 3D 画面里点击钩码，或者点 **+**）。至少把 **5 组**数据记进表格，再看看图像。',
        en: 'Measure: hang **1 to 6** weights one after another (click the weights in the 3D view or use **+**). Enter **at least 5** readings in the table and look at the graph.'
      },
      goal: s => s.records.filter(r => r.spring === 'soft' && r.m > 0).length >= 5,
      done: {
        de: 'Alle Messpunkte liegen auf einer **Geraden durch den Nullpunkt**. Doppelte Kraft → doppelte Verlängerung, dreifache Kraft → dreifache Verlängerung. Kraft und Verlängerung sind [[proportional]].',
        zh: '所有测量点都落在**一条过原点的直线**上。力变成两倍，伸长量也变成两倍；力变成三倍，伸长量也变成三倍。力和伸长量[[proportional]]。',
        en: 'All measuring points lie on a **straight line through the origin**. Double force → double extension, triple force → triple extension. Force and extension are [[proportional]].'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['spring', 'n', 'place', 'record'] },
      text: {
        de: 'Das ist das [[hooke|hookesche Gesetz]] (nach Robert Hooke, 1678):\n\n<span class="formula">F = D · s</span>\n\n**D** heißt [[federkonstante]]. Sie sagt, wie „hart“ eine Feder ist. Schau in die Zeile **D = F / s** der Tabelle: Für diese Feder ist überall **D ≈ 10 N/m**. Das heißt: Für 1 cm Verlängerung braucht man 0,1 N.',
        zh: '这就是[[hooke]]（以罗伯特·胡克命名，1678 年）：\n\n<span class="formula">F = D · s</span>\n\n**D** 叫做[[federkonstante]]，它表示弹簧有多“硬”。看表格里 **D = F / s** 那一行：这根弹簧的 **D ≈ 10 N/m**。也就是说，要伸长 1 cm 需要 0.1 N 的力。',
        en: 'This is [[hooke]] (after Robert Hooke, 1678):\n\n<span class="formula">F = D · s</span>\n\n**D** is called the [[federkonstante]]. It says how "stiff" a spring is. Look at the row **D = F / s** in the table: for this spring **D ≈ 10 N/m** everywhere. That means: 1 cm of extension needs 0.1 N.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['spring', 'n', 'place', 'record'] },
      text: {
        de: 'Jetzt kommt eine **härtere** Feder. Wie sieht ihre Gerade im Diagramm aus (F nach oben, s nach rechts)?',
        zh: '现在换一根**更硬**的弹簧。它在图像里（F 向上，s 向右）的直线是什么样的？',
        en: 'Now a **stiffer** spring. What does its line look like in the graph (F upwards, s to the right)?'
      },
      options: [
        { de: 'Steiler', zh: '更陡', en: 'Steeper' },
        { de: 'Flacher', zh: '更平', en: 'Flatter' },
        { de: 'Gleich steil', zh: '一样陡', en: 'Just as steep' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { spring: 'hard', n: 0, locked: ['spring', 'place'] },
      text: {
        de: 'Miss mit der **harten Feder** mindestens 3 Werte und trage sie ein.',
        zh: '用**硬弹簧**至少测 3 组数据并记录下来。',
        en: 'Measure at least 3 values with the **stiff spring** and enter them.'
      },
      goal: s => s.records.filter(r => r.spring === 'hard' && r.m > 0).length >= 3,
      done: {
        de: 'Die rote Gerade ist steiler: Für dieselbe Kraft dehnt sich die harte Feder weniger. Ihre Federkonstante ist **D ≈ 25 N/m**.',
        zh: '红色的直线更陡：同样的力，硬弹簧伸长得更少。它的劲度系数 **D ≈ 25 N/m**。',
        en: 'The red line is steeper: for the same force the stiff spring stretches less. Its spring constant is **D ≈ 25 N/m**.'
      }
    },
    {
      type: 'task',
      sim: { spring: 'rubber', n: 0, locked: ['spring', 'place'] },
      text: {
        de: 'Und ein **Gummiband**? Miss mindestens 4 Werte.',
        zh: '那**橡皮筋**呢？至少测 4 组数据。',
        en: 'And a **rubber band**? Measure at least 4 values.'
      },
      goal: s => s.records.filter(r => r.spring === 'rubber' && r.m > 0).length >= 4,
      done: {
        de: 'Die grünen Punkte liegen **nicht** auf einer Geraden: Beim Gummiband ist die Verlängerung nicht proportional zur Kraft – je stärker es gedehnt ist, desto schwerer lässt es sich weiter dehnen. Auch die Zeile D = F / s ist nicht konstant, sondern wird immer größer. Das hookesche Gesetz gilt also **nicht für jeden Körper**. Für Schraubenfedern gilt es sehr gut – aber nur, solange man sie nicht überdehnt.',
        zh: '绿色的点**不在**一条直线上：橡皮筋的伸长量和力不成正比——拉得越长，就越难再拉长。表格里 D = F / s 那一行也不是常数，而是越来越大。可见胡克定律**并不适用于所有物体**。对螺旋弹簧它非常适用——但只在没有拉过头的时候成立。',
        en: 'The green points do **not** lie on a straight line: for a rubber band the extension is not proportional to the force – the more it is stretched, the harder it is to stretch further. The row D = F / s is not constant either but keeps growing. So Hooke\'s law does **not apply to every body**. It works very well for coil springs – but only as long as they are not overstretched.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[hooke]]: **F = D · s** – Kraft und Verlängerung sind proportional.</li><li>Im F-s-Diagramm ergibt sich eine Gerade durch den Nullpunkt. Je härter die Feder, desto steiler die Gerade und desto größer D.</li><li>Das gilt nur im **elastischen** Bereich: Wird eine Feder überdehnt, geht sie nicht mehr in ihre alte Form zurück.</li><li>Genau deshalb funktioniert der Federkraftmesser: Gleiche Kraftschritte ergeben gleiche Abstände auf der Skala.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[hooke]]：**F = D · s**——力和伸长量成正比。</li><li>在 F-s 图像里是一条过原点的直线。弹簧越硬，直线越陡，D 越大。</li><li>这只在**弹性**范围内成立：弹簧被拉过头，就回不到原来的形状了。</li><li>弹簧测力计正是利用了这一点：力每增加相同的量，刻度上的间隔也相同。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[hooke]]: **F = D · s** – force and extension are proportional.</li><li>The F–s graph is a straight line through the origin. The stiffer the spring, the steeper the line and the larger D.</li><li>This only holds in the **elastic** range: an overstretched spring does not return to its old shape.</li><li>That is exactly why a spring balance works: equal steps of force give equal spacing on the scale.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Eine Feder wird mit 2 N um 4 cm gedehnt. Wie weit mit 5 N? (Es gilt das hookesche Gesetz.)', zh: '一根弹簧受 2 N 的力伸长 4 cm。受 5 N 的力伸长多少？（胡克定律成立。）', en: 'A spring stretches 4 cm with 2 N. How far with 5 N? (Hooke\'s law holds.)' },
          options: [{ de: '10 cm', zh: '10 cm', en: '10 cm' }, { de: '7 cm', zh: '7 cm', en: '7 cm' }, { de: '20 cm', zh: '20 cm', en: '20 cm' }],
          answer: 0,
          explain: { de: '2,5-fache Kraft → 2,5-fache Verlängerung: 2,5 · 4 cm = 10 cm.', zh: '力变为 2.5 倍，伸长量也变为 2.5 倍：2.5 × 4 cm = 10 cm。', en: '2.5 times the force → 2.5 times the extension: 2.5 · 4 cm = 10 cm.' }
        },
        {
          q: { de: 'F = 3 N, s = 0,1 m. Wie groß ist die Federkonstante?', zh: 'F = 3 N，s = 0.1 m。劲度系数是多少？', en: 'F = 3 N, s = 0.1 m. What is the spring constant?' },
          options: [{ de: '30 N/m', zh: '30 N/m', en: '30 N/m' }, { de: '0,3 N/m', zh: '0.3 N/m', en: '0.3 N/m' }, { de: '3,1 N/m', zh: '3.1 N/m', en: '3.1 N/m' }],
          answer: 0,
          explain: { de: 'D = F / s = 3 N / 0,1 m = 30 N/m.', zh: 'D = F / s = 3 N / 0.1 m = 30 N/m。', en: 'D = F / s = 3 N / 0.1 m = 30 N/m.' }
        },
        {
          q: { de: 'Welche Feder ist härter: A mit D = 20 N/m oder B mit D = 50 N/m?', zh: '哪根弹簧更硬：A 的 D = 20 N/m，B 的 D = 50 N/m？', en: 'Which spring is stiffer: A with D = 20 N/m or B with D = 50 N/m?' },
          options: [{ de: 'B', zh: 'B', en: 'B' }, { de: 'A', zh: 'A', en: 'A' }, { de: 'Beide gleich', zh: '一样硬', en: 'Both the same' }],
          answer: 0,
          explain: { de: 'Die Federkonstante D gibt an, wie viel Kraft man für 1 m Dehnung braucht. Je größer D, desto härter die Feder: B braucht für dieselbe Dehnung zweieinhalbmal so viel Kraft wie A.', zh: '劲度系数 D 表示伸长 1 m 需要多大的力。D 越大，弹簧越硬：伸长同样长度，B 需要的力是 A 的 2.5 倍。', en: 'The spring constant D tells how much force is needed for 1 m of stretch. The larger D, the stiffer the spring: B needs two and a half times as much force as A for the same stretch.' }
        },
        {
          q: { de: 'Wann gilt das hookesche Gesetz nicht mehr?', zh: '什么时候胡克定律不再成立？', en: 'When does Hooke\'s law no longer apply?' },
          options: [{ de: 'Wenn die Feder überdehnt wird', zh: '弹簧被拉过头时', en: 'When the spring is overstretched' }, { de: 'Wenn man leichte Massestücke nimmt', zh: '用很轻的钩码时', en: 'When light weights are used' }, { de: 'Wenn die Feder aus Metall ist', zh: '弹簧是金属做的时候', en: 'When the spring is made of metal' }],
          answer: 0,
          explain: { de: 'Das hookesche Gesetz (Dehnung proportional zur Kraft) gilt nur im elastischen Bereich. Wird die Feder überdehnt, verformt sie sich bleibend und geht nicht mehr in ihre alte Länge zurück.', zh: '胡克定律（伸长量与力成正比）只在弹性限度内成立。弹簧被拉过头后会发生永久形变，不能再恢复原长。', en: 'Hooke\'s law (stretch proportional to force) only holds in the elastic range. If the spring is overstretched, it deforms permanently and no longer returns to its old length.' }
        }
      ]
    }
  ]
});
