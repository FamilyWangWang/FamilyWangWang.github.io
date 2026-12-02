/* M-A03 · Volumen messen / 测量体积 / Measuring volume */
Lab.lesson({
  id: 'M-A03',
  requires: ['sims/density.js', { src: 'sims/density3d.js', module: true }],
  sim: () => Sims.density3d({ sel: 'stone' }),
  steps: [
    {
      type: 'explain',
      sim: { sel: 'stone', onScale: null, inCyl: null, pin: false, meas: {}, records: [], locked: ['sel', 'scale', 'cyl', 'pin', 'record'] },
      text: {
        de: 'Jeder Körper nimmt Platz ein – das ist sein [[volumen]]. Man misst es in Kubikzentimetern (cm³), Millilitern (ml) und Litern (l):\n\n<span class="formula">1 ml = 1 cm³     1 l = 1000 ml</span>\n\nFlüssigkeiten misst man mit einem [[messzylinder]]. Hier sind 50 ml Wasser darin. Lies immer **auf Augenhöhe** und am **tiefsten Punkt** der leicht gewölbten Wasseroberfläche ab.',
        zh: '每个物体都要占据一定的空间——这就是它的[[volumen]]。体积的单位有立方厘米（cm³）、毫升（ml）和升（l）：\n\n<span class="formula">1 ml = 1 cm³     1 l = 1000 ml</span>\n\n液体用[[messzylinder]]测量。这里装着 50 ml 水。读数时视线要与液面**相平**，并读**凹液面的最低处**。',
        en: 'Every body takes up space – that is its [[volumen]]. It is measured in cubic centimetres (cm³), millilitres (ml) and litres (l):\n\n<span class="formula">1 ml = 1 cm³     1 l = 1000 ml</span>\n\nLiquids are measured with a [[messzylinder]]. Here it holds 50 ml of water. Always read **at eye level** and at the **lowest point** of the slightly curved water surface.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Wie misst man das Volumen eines unregelmäßigen Steins, den man nicht mit dem Lineal ausmessen kann?',
        zh: '一块形状不规则的石块无法用尺子量，怎样测出它的体积？',
        en: 'How can you measure the volume of an irregular stone that you cannot measure with a ruler?'
      },
      options: [
        { de: 'Ins Wasser tauchen und sehen, um wie viel das Wasser steigt', zh: '把它浸入水中，看水面升高了多少', en: 'Dip it in water and see how much the water rises' },
        { de: 'Ihn wiegen', zh: '称它的质量', en: 'Weigh it' },
        { de: 'Gar nicht', zh: '根本没办法', en: 'Not at all' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['sel', 'scale', 'pin', 'record'] },
      text: {
        de: 'Lege den **Stein** in den Messzylinder (Knopf oder im 3D-Bild zweimal auf den Stein klicken) und lies den neuen Wasserstand ab.',
        zh: '把**石块**放进量筒（用按钮，或者在 3D 画面中点击石块两次），读出新的水位。',
        en: 'Put the **stone** into the measuring cylinder (button, or click the stone twice in the 3D view) and read the new water level.'
      },
      goal: s => s.meas.stone && s.meas.stone.V != null,
      done: {
        de: 'Das Wasser steigt von 50 ml auf **65 ml**. Der Stein verdrängt 15 ml Wasser – sein Volumen ist also **15 cm³**. Das ist die [[differenzmethode]]: V = Wasserstand nachher − Wasserstand vorher.',
        zh: '水面从 50 ml 升到 **65 ml**。石块排开了 15 ml 水——所以它的体积是 **15 cm³**。这就是[[differenzmethode]]：V = 放入后的水位 − 放入前的水位。',
        en: 'The water rises from 50 ml to **65 ml**. The stone pushes away 15 ml of water – so its volume is **15 cm³**. This is the [[differenzmethode]]: V = level afterwards − level before.'
      }
    },
    {
      type: 'task',
      sim: { inCyl: null, locked: ['scale', 'pin', 'record'] },
      text: {
        de: 'Miss ebenso das Volumen des **kleinen** und des **großen Aluminiumkörpers**.',
        zh: '用同样的方法测出**小铝块**和**大铝块**的体积。',
        en: 'In the same way measure the volume of the **small** and the **large aluminium body**.'
      },
      goal: s => ['alu1', 'alu2'].every(k => s.meas[k] && s.meas[k].V != null),
      done: {
        de: 'Kleiner Aluminiumkörper: 60 ml − 50 ml = **10 cm³**, großer: 70 ml − 50 ml = **20 cm³** – doppelt so viel.',
        zh: '小铝块：60 ml − 50 ml = **10 cm³**，大铝块：70 ml − 50 ml = **20 cm³**——是小铝块的两倍。',
        en: 'Small aluminium body: 60 ml − 50 ml = **10 cm³**, large: 70 ml − 50 ml = **20 cm³** – twice as much.'
      }
    },
    {
      type: 'predict',
      sim: { sel: 'wood', inCyl: null, locked: ['sel', 'scale', 'cyl', 'pin', 'record'] },
      text: {
        de: 'Der Holzklotz hat ebenfalls 20 cm³. Was passiert, wenn du ihn in den Messzylinder legst?',
        zh: '木块的体积也是 20 cm³。把它放进量筒里会怎样？',
        en: 'The wooden block also has 20 cm³. What happens when you put it into the cylinder?'
      },
      options: [
        { de: 'Er schwimmt; das Wasser steigt weniger als 20 ml.', zh: '它浮在水面上；水面升高不到 20 ml。', en: 'It floats; the water rises by less than 20 ml.' },
        { de: 'Er geht unter; das Wasser steigt genau 20 ml.', zh: '它沉下去；水面正好升高 20 ml。', en: 'It sinks; the water rises by exactly 20 ml.' },
        { de: 'Das Wasser steigt gar nicht.', zh: '水面根本不升高。', en: 'The water does not rise at all.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['sel', 'scale', 'record'] },
      text: {
        de: 'Lege das Holz in den Messzylinder. Es schwimmt! Drücke es dann mit der **Nadel** ganz unter Wasser und lies erneut ab.',
        zh: '把木块放进量筒。它浮起来了！再用**细针**把它完全压入水中，然后重新读数。',
        en: 'Put the wood into the cylinder. It floats! Then push it completely under water with the **needle** and read again.'
      },
      goal: s => s.meas.wood && Math.abs(s.meas.wood.V - 20) < 0.5,
      done: {
        de: 'Schwimmend steigt das Wasser nur auf 62 ml, weil nur ein Teil des Holzes eintaucht. Ganz unter Wasser gedrückt sind es **70 ml**: Das Holz hat 20 cm³. Bei schwimmenden Körpern muss man sie also ganz untertauchen.',
        zh: '木块浮着时，水面只升到 62 ml，因为只有一部分浸在水中。完全压入水中后是 **70 ml**：木块的体积是 20 cm³。所以测量会漂浮的物体时，必须把它完全压入水中。',
        en: 'While floating the water only rises to 62 ml, because only part of the wood is under water. Pushed fully under it is **70 ml**: the wood has 20 cm³. So floating bodies have to be pushed right under.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['record'] },
      text: {
        de: 'Bei **quaderförmigen** Körpern geht es auch ohne Wasser: Man misst Länge a, Breite b und Höhe c mit dem Lineal und rechnet\n\n<span class="formula">V = a · b · c</span>\n\nEin Würfel mit 1 cm Kantenlänge hat 1 cm³, ein Würfel mit 10 cm Kantenlänge 1000 cm³ = 1 l. Ein Schuhkarton mit 30 cm × 20 cm × 10 cm hat 6000 cm³ = 6 l.',
        zh: '**长方体**的体积不用水也能测：用尺子量出长 a、宽 b 和高 c，然后计算\n\n<span class="formula">V = a · b · c</span>\n\n棱长 1 cm 的正方体体积是 1 cm³，棱长 10 cm 的正方体体积是 1000 cm³ = 1 l。一个 30 cm × 20 cm × 10 cm 的鞋盒体积是 6000 cm³ = 6 l。',
        en: 'For **box-shaped** bodies you can do without water: measure the length a, width b and height c with a ruler and calculate\n\n<span class="formula">V = a · b · c</span>\n\nA cube with 1 cm edges has 1 cm³, a cube with 10 cm edges 1000 cm³ = 1 l. A shoebox of 30 cm × 20 cm × 10 cm has 6000 cm³ = 6 l.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Das [[volumen]] ist der Raum, den ein Körper einnimmt. 1 ml = 1 cm³, 1 l = 1000 ml.</li><li>Flüssigkeiten misst man im [[messzylinder]]: auf Augenhöhe, am tiefsten Punkt der Oberfläche ablesen.</li><li>Unregelmäßige Körper: [[differenzmethode]] – Wasserstand nachher minus vorher. Schwimmende Körper ganz untertauchen.</li><li>Quader: V = a · b · c.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[volumen]]是物体所占空间的大小。1 ml = 1 cm³，1 l = 1000 ml。</li><li>液体用[[messzylinder]]测量：视线与液面相平，读凹液面最低处。</li><li>不规则物体：[[differenzmethode]]——放入后的水位减去放入前的水位。漂浮的物体要完全压入水中。</li><li>长方体：V = a · b · c。</li></ul>',
        en: '**Summary**\n\n<ul><li>The [[volumen]] is the space a body takes up. 1 ml = 1 cm³, 1 l = 1000 ml.</li><li>Liquids are measured in a [[messzylinder]]: read at eye level, at the lowest point of the surface.</li><li>Irregular bodies: [[differenzmethode]] – level afterwards minus level before. Push floating bodies right under.</li><li>Boxes: V = a · b · c.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Im Messzylinder sind 40 ml Wasser. Nach dem Eintauchen eines Steins zeigt er 58 ml. Welches Volumen hat der Stein?', zh: '量筒中有 40 ml 水。放入一块石头后示数为 58 ml。石块的体积是多少？', en: 'The cylinder holds 40 ml of water. After a stone is dipped in it shows 58 ml. What is the stone\'s volume?' },
          options: [{ de: '18 cm³', zh: '18 cm³', en: '18 cm³' }, { de: '58 cm³', zh: '58 cm³', en: '58 cm³' }, { de: '98 cm³', zh: '98 cm³', en: '98 cm³' }],
          answer: 0,
          explain: { de: 'Der Stein verdrängt so viel Wasser, wie er selbst Raum einnimmt: 58 ml − 40 ml = 18 ml = 18 cm³.', zh: '石块排开的水的体积等于它自身的体积：58 mL − 40 mL = 18 mL = 18 cm³。', en: 'The stone displaces as much water as the space it takes up itself: 58 ml − 40 ml = 18 ml = 18 cm³.' }
        },
        {
          q: { de: 'Wie viele Milliliter passen in eine 1,5-l-Flasche?', zh: '一个 1.5 l 的瓶子能装多少毫升？', en: 'How many millilitres fit into a 1.5 l bottle?' },
          options: [{ de: '1500 ml', zh: '1500 ml', en: '1500 ml' }, { de: '150 ml', zh: '150 ml', en: '150 ml' }, { de: '15 ml', zh: '15 ml', en: '15 ml' }],
          answer: 0,
          explain: { de: '1 l = 1000 ml, also 1,5 l = 1500 ml.', zh: '1 L = 1000 mL，所以 1.5 L = 1500 mL。', en: '1 l = 1000 ml, so 1.5 l = 1500 ml.' }
        },
        {
          q: { de: 'Welches Volumen hat ein Quader mit 5 cm × 4 cm × 2 cm?', zh: '一个 5 cm × 4 cm × 2 cm 的长方体体积是多少？', en: 'What is the volume of a box of 5 cm × 4 cm × 2 cm?' },
          options: [{ de: '40 cm³', zh: '40 cm³', en: '40 cm³' }, { de: '11 cm³', zh: '11 cm³', en: '11 cm³' }, { de: '20 cm³', zh: '20 cm³', en: '20 cm³' }],
          answer: 0,
          explain: { de: 'Beim Quader multipliziert man die drei Kantenlängen: V = 5 cm · 4 cm · 2 cm = 40 cm³. (11 cm wäre nur die Summe der Kanten.)', zh: '长方体的体积是三条棱长相乘：V = 5 cm × 4 cm × 2 cm = 40 cm³。（11 cm 只是三条棱长之和。）', en: 'For a cuboid you multiply the three edge lengths: V = 5 cm × 4 cm × 2 cm = 40 cm³. (11 cm would just be the sum of the edges.)' }
        },
        {
          q: { de: 'Wie liest man einen Messzylinder richtig ab?', zh: '怎样正确读取量筒的示数？', en: 'How do you read a measuring cylinder correctly?' },
          options: [{ de: 'Auf Augenhöhe, am tiefsten Punkt der Wasseroberfläche', zh: '视线与液面相平，读凹液面最低处', en: 'At eye level, at the lowest point of the water surface' }, { de: 'Von schräg oben', zh: '从斜上方看', en: 'From diagonally above' }, { de: 'Am Rand, wo das Wasser hochsteigt', zh: '读边缘处水往上爬的地方', en: 'At the edge where the water creeps up' }],
          answer: 0,
          explain: { de: 'Am Glasrand zieht sich das Wasser etwas hoch; die Oberfläche ist in der Mitte am tiefsten. Man liest dort ab, mit den Augen auf gleicher Höhe – von schräg oben würde man einen falschen Wert sehen.', zh: '水在玻璃壁处会稍微向上爬；液面在中间最低。读数时视线要与液面最低处相平——从斜上方看会读错。', en: 'At the glass wall the water creeps up a little; the surface is lowest in the middle. You read it there, with your eyes at the same height – from above at an angle you would see a wrong value.' }
        }
      ]
    }
  ]
});
