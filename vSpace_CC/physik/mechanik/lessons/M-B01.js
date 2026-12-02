/* M-B01 · Kraft und Federkraftmesser / 力与弹簧测力计 / Force and spring balance */
Lab.lesson({
  id: 'M-B01',
  requires: ['sims/springs.js', { src: 'sims/springs3d.js', module: true }],
  sim: () => Sims.springs3d({ mode: 'meter', range: 5, body: 'masses', n: 0, place: 'earth' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'meter', range: 5, body: 'masses', n: 0, place: 'earth', records: [], locked: ['n', 'body', 'range', 'place', 'record'] },
      text: {
        de: 'Eine [[kraft]] kann man nicht sehen. Man erkennt sie aber an ihren **Wirkungen**:\n\n<ul><li>Ein Körper wird **verformt** (eine Feder wird länger, Knete wird platt gedrückt) – das ist eine [[verformung]].</li><li>Ein Körper ändert seine **Bewegung**: Er wird schneller, langsamer oder ändert die Richtung.</li></ul>\n\nKräfte misst man in der Einheit [[newton]] (N), benannt nach Isaac Newton.',
        zh: '[[kraft]]是看不见的，但可以从它的**作用效果**认出来：\n\n<ul><li>物体被**改变形状**（弹簧被拉长，橡皮泥被压扁）——这叫[[verformung]]。</li><li>物体的**运动状态**改变：变快、变慢或者改变方向。</li></ul>\n\n力的单位是[[newton]]（N），以艾萨克·牛顿的名字命名。',
        en: 'You cannot see a [[kraft]]. But you can recognise it by its **effects**:\n\n<ul><li>A body is **deformed** (a spring gets longer, modelling clay is squashed) – this is a [[verformung]].</li><li>A body changes its **motion**: it speeds up, slows down or changes direction.</li></ul>\n\nForces are measured in the unit [[newton]] (N), named after Isaac Newton.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['n', 'body', 'range', 'place', 'record'] },
      text: {
        de: 'Woran erkennst du, dass auf einen Gegenstand eine Kraft wirkt?',
        zh: '怎样才能知道一个物体受到了力的作用？',
        en: 'How can you tell that a force acts on an object?'
      },
      options: [
        { de: 'Er wird verformt oder ändert seine Bewegung.', zh: '它发生形变，或者运动状态发生改变。', en: 'It is deformed or changes its motion.' },
        { de: 'Er ist schwer.', zh: '它很重。', en: 'It is heavy.' },
        { de: 'Er ist warm.', zh: '它是热的。', en: 'It is warm.' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { locked: ['n', 'body', 'range', 'place', 'record'] },
      text: {
        de: 'Am Stativ hängt ein [[federkraftmesser]]. In seinem durchsichtigen Rohr steckt eine Feder: Je stärker man unten zieht, desto weiter wird sie gedehnt, und die rote Marke wandert an der Skala nach unten. Die Skala ist in Newton beschriftet.\n\nHängt man einen Gegenstand an, zieht ihn die Erde nach unten – der Kraftmesser zeigt, wie groß diese Kraft ist.',
        zh: '铁架台上挂着一个[[federkraftmesser]]。透明的管子里装着一根弹簧：下面拉得越用力，弹簧伸得越长，红色标记就沿着刻度往下移。刻度的单位是牛顿。\n\n挂上一个物体，地球会把它往下拉——测力计显示的就是这个力有多大。',
        en: 'A [[federkraftmesser]] hangs on the stand. Inside its clear tube is a spring: the harder you pull at the bottom, the more it stretches, and the red mark moves down the scale. The scale is labelled in newtons.\n\nIf you hang an object on it, the Earth pulls it down – the balance shows how large this force is.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['body', 'range', 'place', 'record'] },
      text: {
        de: 'Hänge **ein** 50-g-Massestück an – klicke im 3D-Bild auf ein Massestück auf dem Brett rechts (oder benutze **+**). Lies die Kraft ab.',
        zh: '挂上**一个** 50 g 的钩码——在 3D 画面里点击右边木板上的钩码（或者点 **+**）。读出力的大小。',
        en: 'Hang **one** 50 g weight – click a weight on the board on the right in the 3D view (or use **+**). Read the force.'
      },
      goal: s => s.body === 'masses' && s.n === 1,
      done: {
        de: 'Der Kraftmesser zeigt **0,49 N ≈ 0,5 N**. Zum Merken: Ein Körper mit 100 g (z. B. eine Tafel Schokolade) wird mit **etwa 1 N** nach unten gezogen.',
        zh: '测力计显示 **0.49 N ≈ 0.5 N**。记住：一个 100 g 的物体（比如一板巧克力）受到的向下拉力**大约是 1 N**。',
        en: 'The balance shows **0.49 N ≈ 0.5 N**. Remember: a body of 100 g (e.g. a bar of chocolate) is pulled down with **about 1 N**.'
      }
    },
    {
      type: 'task',
      sim: { n: 0, locked: ['n', 'range', 'place', 'record'] },
      text: {
        de: 'Nimm jetzt den **Apfel**: Klicke im 3D-Bild auf den Apfel (oder wähle ihn bei „Anhängen“).',
        zh: '现在换成**苹果**：在 3D 画面里点击苹果（或者在“挂上”里选择它）。',
        en: 'Now take the **apple**: click the apple in the 3D view (or choose it under "Hang on").'
      },
      goal: s => s.body === 'apple',
      done: {
        de: 'Etwa **1,5 N**. Der Apfel hat also ungefähr 150 g.',
        zh: '大约 **1.5 N**。所以这个苹果大约是 150 g。',
        en: 'About **1.5 N**. So the apple has about 150 g.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['n', 'body', 'range', 'place', 'record'] },
      text: {
        de: 'Das Federmäppchen wird mit etwa 3 N nach unten gezogen. Welchen Kraftmesser nimmst du?',
        zh: '文具盒受到的拉力大约是 3 N。你应该用哪个测力计？',
        en: 'The pencil case is pulled down with about 3 N. Which spring balance do you use?'
      },
      options: [
        { de: 'Den 5-N-Kraftmesser', zh: '5 N 的测力计', en: 'The 5 N balance' },
        { de: 'Den 1-N-Kraftmesser – der ist genauer', zh: '1 N 的测力计——它更精确', en: 'The 1 N balance – it is more precise' },
        { de: 'Das ist egal.', zh: '无所谓。', en: 'It does not matter.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { body: 'case', range: 1, locked: ['n', 'place', 'record'] },
      text: {
        de: 'Hier hängt das Mäppchen am **1-N-Kraftmesser**. Was passiert? Wähle dann den passenden [[messbereich]] und lies ab.',
        zh: '这里文具盒挂在 **1 N 的测力计**上。会怎样？然后选择合适的[[messbereich]]，读出数值。',
        en: 'Here the pencil case hangs on the **1 N balance**. What happens? Then choose the right [[messbereich]] and read the value.'
      },
      goal: s => s.body === 'case' && s.range === 5,
      done: {
        de: 'Der 1-N-Kraftmesser war **überlastet** – seine Feder kann dabei kaputtgehen. Mit dem 5-N-Kraftmesser liest du **3,1 N** ab.\n\nRegel: Wähle den Messbereich so **klein wie möglich**, aber **groß genug**. Dann ist die Anzeige am genauesten.',
        zh: '1 N 的测力计**超量程**了——它的弹簧可能会被拉坏。换成 5 N 的测力计，读数是 **3.1 N**。\n\n规则：量程要**尽量小**，但又要**足够大**。这样读数最精确。',
        en: 'The 1 N balance was **overloaded** – its spring can be damaged. With the 5 N balance you read **3.1 N**.\n\nRule: choose the range **as small as possible**, but **large enough**. Then the reading is most precise.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>Kräfte erkennt man an **Verformung** oder an einer **Änderung der Bewegung**.</li><li>Einheit der Kraft: **1 Newton (1 N)**.</li><li>Ein Federkraftmesser misst Kräfte mit Hilfe einer Feder.</li><li>Erst schätzen, dann den passenden Messbereich wählen – nie überlasten.</li></ul>\n\n**Zum Schätzen:** 1 N ≈ Gewicht einer Tafel Schokolade (100 g) · 10 N ≈ 1 kg Zucker · 500 N ≈ ein Kind mit 50 kg.\n\nProbiere frei aus: Wie schwer sind die Schlüssel?',
        zh: '**小结**\n\n<ul><li>可以从物体的**形变**或**运动状态的改变**认出力。</li><li>力的单位：**1 牛顿（1 N）**。</li><li>弹簧测力计利用弹簧来测量力。</li><li>先估计，再选择合适的量程——绝不能超量程。</li></ul>\n\n**估算参考：** 1 N ≈ 一板巧克力（100 g）的重量 · 10 N ≈ 1 kg 糖 · 500 N ≈ 一个 50 kg 的孩子。\n\n自由尝试一下：那串钥匙有多重？',
        en: '**Summary**\n\n<ul><li>Forces are recognised by **deformation** or a **change of motion**.</li><li>Unit of force: **1 newton (1 N)**.</li><li>A spring balance measures forces with the help of a spring.</li><li>Estimate first, then choose the right range – never overload.</li></ul>\n\n**For estimating:** 1 N ≈ weight of a bar of chocolate (100 g) · 10 N ≈ 1 kg of sugar · 500 N ≈ a child of 50 kg.\n\nTry freely: how heavy are the keys?'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Bei welcher Beobachtung erkennst du an der Wirkung, dass eine Kraft im Spiel ist?', zh: '从下面哪一种现象，可以根据力的作用效果看出有力在起作用？', en: 'In which observation can you tell from its effect that a force is at work?' },
          options: [{ de: 'Ein rollender Ball wird langsamer.', zh: '一个滚动的球慢了下来。', en: 'A rolling ball slows down.' }, { de: 'Ein Buch ist rot.', zh: '一本书是红色的。', en: 'A book is red.' }, { de: 'Eine Lampe leuchtet.', zh: '一盏灯亮着。', en: 'A lamp is shining.' }],
          answer: 0,
          explain: { de: 'Wird ein Körper langsamer, muss eine Kraft wirken – hier die Reibung. Farbe und Leuchten haben mit Kräften nichts zu tun.', zh: '物体变慢，一定有力在作用——这里是摩擦力。颜色和发光与力无关。', en: 'If a body slows down, a force must be acting – here friction. Colour and glowing have nothing to do with forces.' }
        },
        {
          q: { de: 'Ungefähr welche Kraft braucht man, um 200 g zu halten?', zh: '托住 200 g 的东西大约需要多大的力？', en: 'Roughly what force do you need to hold 200 g?' },
          options: [{ de: '2 N', zh: '2 N', en: '2 N' }, { de: '200 N', zh: '200 N', en: '200 N' }, { de: '0,2 N', zh: '0.2 N', en: '0.2 N' }],
          answer: 0,
          explain: { de: 'Auf der Erde wirkt auf 1 kg eine Gewichtskraft von etwa 10 N (genau 9,81 N). 200 g = 0,2 kg, also etwa 0,2 · 10 N = 2 N.', zh: '在地球上，1 kg 物体受到的重力约为 10 N（准确值 9.81 N）。200 g = 0.2 kg，所以约为 0.2 × 10 N = 2 N。', en: 'On Earth, 1 kg has a weight of about 10 N (exactly 9.81 N). 200 g = 0.2 kg, so about 0.2 × 10 N = 2 N.' }
        },
        {
          q: { de: 'Du erwartest etwa 0,7 N. Welcher Kraftmesser ist am besten?', zh: '你估计大约是 0.7 N。用哪个测力计最合适？', en: 'You expect about 0.7 N. Which balance is best?' },
          options: [{ de: '1 N', zh: '1 N', en: '1 N' }, { de: '10 N', zh: '10 N', en: '10 N' }, { de: '5 N', zh: '5 N', en: '5 N' }],
          answer: 0,
          explain: { de: 'Groß genug und am kleinsten – also am genauesten.', zh: '量程够用而且最小，所以最精确。', en: 'Large enough and the smallest – so the most precise.' }
        }
      ]
    }
  ]
});
