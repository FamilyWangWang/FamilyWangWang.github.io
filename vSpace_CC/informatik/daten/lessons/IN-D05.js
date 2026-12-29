/* IN-D05 · Ein Bild aus Schatten: der Computertomograf / 用影子拼出图像：计算机断层扫描 / A picture from shadows: the CT scanner */
Lab.lesson({
  id: 'IN-D05',
  requires: [{ src: 'sims/ct3d.js', module: true }],
  sim: () => Sims.ct3d({ mode: 'modell' }),
  steps: [
    {
      type: 'explain',
      sim: { teil: 'schatten', w: 0, reset: true, locked: ['w'] },
      text: {
        de: 'Ein [[roentgenstrahlung|Röntgenbild]] ist ein **Schatten**: Alles, was hintereinander liegt, wird zusammengezählt. Was vorn und was hinten ist, sieht man nicht.\n\nHier liegt eine Scheibe durch einen Körper: weiß der Knochen, schwarz ein Hohlraum, rot etwas Verdächtiges. Die blauen Balken zeigen, wie viel Strahlung an jeder Stelle verschluckt wird.',
        zh: '[[roentgenstrahlung|X 光片]]是一种**影子**：前后重叠的一切都加在一起，看不出谁在前谁在后。\n\n这里是身体的一个切片：白色是骨头，黑色是空腔，红色是可疑的东西。蓝色柱子表示每个位置吸收了多少射线。',
        en: 'An [[roentgenstrahlung|X-ray picture]] is a **shadow**: everything that lies one behind the other is added up. You cannot see what is in front and what is behind.\n\nHere lies a slice through a body: white the bone, black a hollow, red something suspicious. The blue bars show how much radiation is absorbed at each place.'
      }
    },
    {
      type: 'task',
      sim: { teil: 'schatten', w: 0, reset: true },
      text: {
        de: 'Geh um den Körper herum: Sieh dir den Schatten bei 0°, 45°, 90° und 135° an.',
        zh: '绕着身体走：看看 0°、45°、90° 和 135° 的影子。',
        en: 'Go round the body: look at the shadow at 0°, 45°, 90° and 135°.'
      },
      goal: s => ['w:0', 'w:45', 'w:90', 'w:135'].every(x => s.seen.includes(x)),
      done: {
        de: 'Jede Richtung liefert ein anderes Profil. In keinem davon erkennt man die Scheibe direkt. Aber jedes enthält ein Stück der Wahrheit.',
        zh: '每个方向的轮廓都不同。没有一个能直接看出切片的样子，但每个都含有一部分真相。',
        en: 'Every direction gives a different profile. In none of them can you recognise the slice directly. But each contains a piece of the truth.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'zwei', o: 'a', schraeg: false, hide: true, reset: true, locked: ['o', 'schraeg'] },
      text: {
        de: 'Neun Felder, manche gefüllt. Bekannt sind nur die Schatten von links (jede Zeile: 1) und von hinten (jede Spalte: 1). Steht damit fest, **welche** Felder gefüllt sind?',
        zh: '九个格子，有些是满的。只知道从左边看的影子（每行 1 个）和从后面看的影子（每列 1 个）。这样能确定**哪些**格子是满的吗？',
        en: 'Nine squares, some filled. Only the shadows from the left (every row: 1) and from the back (every column: 1) are known. Is it thereby settled **which** squares are filled?'
      },
      options: [
        { de: 'Ja, zwei Richtungen genügen immer.', zh: '能，两个方向总是够的。', en: 'Yes, two directions are always enough.' },
        { de: 'Nein, verschiedene Muster haben dieselben Schatten.', zh: '不能，不同的图案有相同的影子。', en: 'No, different patterns have the same shadows.' },
        { de: 'Nein, denn solche Schatten sind unmöglich.', zh: '不能，因为这种影子不可能出现。', en: 'No, because such shadows are impossible.' }
      ],
      answer: 1
    },
    {
      type: 'task',
      sim: { teil: 'zwei', o: 'a', schraeg: false, reset: true },
      text: {
        de: 'Vergleiche Muster A und B. Durchleuchte dann beide auch **schräg**.',
        zh: '比较图案 A 和 B，然后两个都再**斜着**照一次。',
        en: 'Compare patterns A and B. Then X-ray both of them **diagonally** too.'
      },
      goal: s => ['o:a0', 'o:b0', 'o:a1', 'o:b1'].every(x => s.seen.includes(x)) || (s.seen.includes('o:a1') && s.seen.includes('o:b1')),
      done: {
        de: 'Von links und hinten sind A und B nicht zu unterscheiden. Die Diagonale verrät es: 3 gegen 1. Jede weitere Richtung schließt falsche Möglichkeiten aus. Ein echter Scanner nimmt etwa **tausend** Richtungen auf.',
        zh: '从左边和后面看，A 和 B 无法区分。对角线揭穿了它们：3 对 1。每多一个方向，就排除一些错误的可能。真正的扫描仪大约拍**一千**个方向。',
        en: 'From the left and the back A and B cannot be told apart. The diagonal gives it away: 3 against 1. Every further direction rules out wrong possibilities. A real scanner takes about **a thousand** directions.'
      }
    },
    {
      type: 'predict',
      sim: { teil: 'rueck', n: 60, filter: false, hide: true, reset: true, locked: ['n', 'filter'] },
      text: {
        de: 'Nun geht es rückwärts: Jeder Schatten wird quer über das Bild zurück**verschmiert**, und alles wird addiert. Wie sieht das Ergebnis bei 60 Richtungen aus?',
        zh: '现在倒过来做：把每个影子沿原方向**涂抹**回图像上，再全部加起来。60 个方向的结果会是什么样？',
        en: 'Now we go backwards: every shadow is **smeared** back across the picture, and everything is added. What does the result look like with 60 directions?'
      },
      options: [
        { de: 'erkennbar, aber verschwommen', zh: '看得出来，但很模糊', en: 'recognisable but blurred' },
        { de: 'gestochen scharf', zh: '非常清晰', en: 'perfectly sharp' },
        { de: 'gleichmäßig grau', zh: '一片均匀的灰色', en: 'evenly grey' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { teil: 'rueck', n: 1, filter: false, reset: true },
      text: {
        de: 'Nimm 4, dann 60 Richtungen. Schalte danach das **Schärfen** ein und vergleiche mit dem Original.',
        zh: '先用 4 个方向，再用 60 个。然后打开**锐化**，与原物比较。',
        en: 'Take 4, then 60 directions. Then turn on the **sharpening** and compare with the original.'
      },
      goal: s => (s.seen.includes('n:40') || s.seen.includes('n:41')) && s.seen.includes('n:600') && s.seen.includes('n:601'),
      done: {
        de: 'Beim bloßen Verschmieren bekommt auch die Umgebung jedes Punktes etwas ab, darum der Schleier. Das Schärfen gibt jedem Schatten an den Kanten **negative** Ränder, und der Schleier hebt sich auf. Der Hohlraum, der Knochen und der verdächtige Fleck erscheinen klar. Und niemand musste schneiden!',
        zh: '单纯涂抹时，每个点的周围也会沾上一些，所以有一层雾。锐化给每个影子的边缘加上**负的**边，雾就抵消了。空腔、骨头和可疑的斑点都清楚地显现出来。而且谁也不用动刀！',
        en: 'With mere smearing the surroundings of every point get something too, hence the haze. Sharpening gives every shadow **negative** borders at the edges, and the haze cancels. The hollow, the bone and the suspicious spot appear clearly. And nobody had to cut!'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum genügt ein einziges Röntgenbild oft nicht?', zh: '为什么一张 X 光片常常不够？', en: 'Why is a single X-ray picture often not enough?' },
          options: [
            { de: 'Weil Knochen darauf nicht zu sehen sind.', zh: '因为上面看不见骨头。', en: 'Because bones cannot be seen on it.' },
            { de: 'Weil es in Farbe sein müsste.', zh: '因为需要彩色的。', en: 'Because it would have to be in colour.' },
            { de: 'Weil sich hintereinander Liegendes überlagert.', zh: '因为前后的东西重叠在一起。', en: 'Because things lying one behind the other overlap.' }
          ],
          answer: 2,
          explain: {
            de: 'Die Tiefe geht verloren. Erst viele Richtungen bringen sie zurück.',
            zh: '深度信息丢失了，要靠许多方向才能找回来。',
            en: 'The depth is lost. Only many directions bring it back.'
          }
        },
        {
          q: {
            de: 'Ein Feld mit 2 · 2 Zahlen: Zeilensummen 5 und 5, Spaltensummen 4 und 6, oben links steht 1. Was steht unten rechts?',
            zh: '2 · 2 的数字格：行和是 5 和 5，列和是 4 和 6，左上角是 1。右下角是几？',
            en: 'A field of 2 · 2 numbers: row sums 5 and 5, column sums 4 and 6, at the top left there is 1. What is at the bottom right?'
          },
          options: [{ de: '2', zh: '2', en: '2' }, { de: '3', zh: '3', en: '3' }, { de: '4', zh: '4', en: '4' }],
          answer: 0,
          explain: { de: 'Oben rechts 4, unten links 3, also unten rechts 2.', zh: '右上 4，左下 3，所以右下 2。', en: 'Top right 4, bottom left 3, so bottom right 2.' }
        },
        {
          q: {
            de: 'Was spricht dagegen, einfach immer mehr Richtungen aufzunehmen?',
            zh: '为什么不能一味增加拍摄方向？',
            en: 'What speaks against simply taking more and more directions?'
          },
          options: [
            { de: 'Das Bild wird dadurch unschärfer.', zh: '图像会因此更模糊。', en: 'The picture becomes more blurred.' },
            { de: 'Der Patient bekommt mehr Strahlung ab.', zh: '病人会受到更多辐射。', en: 'The patient gets more radiation.' },
            { de: 'Es gibt nur 60 Richtungen.', zh: '一共只有 60 个方向。', en: 'There are only 60 directions.' }
          ],
          answer: 1,
          explain: {
            de: 'Bei gleicher Stärke je Aufnahme steigt die Dosis mit ihrer Zahl. Man nimmt so wenig wie möglich und so viel wie nötig.',
            zh: '每次拍摄强度相同时，剂量随次数增加。原则是尽可能少，够用就好。',
            en: 'At the same strength per exposure the dose rises with their number. One takes as little as possible and as much as necessary.'
          }
        }
      ]
    }
  ]
});
