/* M-B01 · Wissen: Kraft und Federkraftmesser / 力与弹簧测力计 / Force and spring balance */
Lab.deep({
  id: 'M-B01',
  lead: {
    de: 'Eine [[kraft]] siehst du nie selbst – du siehst nur, was sie bewirkt: Etwas wird **verformt** oder ändert seine **Bewegung**. Gemessen wird sie in [[newton]] (N), und ein [[federkraftmesser]] macht daraus eine Länge: Je größer die Kraft, desto weiter dehnt sich seine Feder.',
    zh: '[[kraft]]本身是看不见的，你只能看到它的作用：物体被**改变形状**，或者**运动状态**发生改变。力的单位是[[newton]]（N）。[[federkraftmesser]]把力变成长度：力越大，弹簧被拉得越长。',
    en: 'You never see a [[kraft]] itself – you only see what it does: something is **deformed** or changes its **motion**. It is measured in [[newton]] (N), and a [[federkraftmesser]] turns it into a length: the bigger the force, the further its spring stretches.'
  },
  seen: {
    de: `Am Stativ hing ein Federkraftmesser mit dem Messbereich 5 N. Du hast nacheinander vier Dinge angehängt und jedes Mal die Anzeige abgelesen. Die Erde zieht dabei jeden Körper nach unten; der Kraftmesser zeigt, wie stark.

<table><tr><th>Gegenstand</th><th>Masse</th><th>Anzeige</th></tr><tr><td>ein Massestück</td><td>50 g</td><td>0,49 N</td></tr><tr><td>Apfel</td><td>150 g</td><td>1,47 N</td></tr><tr><td>Federmäppchen</td><td>320 g</td><td>3,14 N</td></tr><tr><td>Schlüsselbund (freier Versuch)</td><td>180 g</td><td>1,77 N</td></tr></table>

Beim Mäppchen hast du erst den **1-N-Kraftmesser** erwischt: Die Anzeige sprang über die Skala hinaus und das Gerät meldete „Überlastet!“. Eine Kraft von über 3 N ist für einen Kraftmesser, der nur bis 1 N geht, viel zu groß – seine Feder kann dauerhaft verbogen werden. Erst mit dem 5-N-Kraftmesser konntest du die Kraft ablesen. Die Skala dieses Kraftmessers ist in Schritten von 0,1 N unterteilt.`,
    zh: `铁架台上挂着一个量程为 5 N 的弹簧测力计。你依次挂上四样东西，每次都读出示数。地球把每个物体往下拉，测力计显示这个力有多大。

<table><tr><th>物体</th><th>质量</th><th>示数</th></tr><tr><td>一个钩码</td><td>50 g</td><td>0.49 N</td></tr><tr><td>苹果</td><td>150 g</td><td>1.47 N</td></tr><tr><td>文具盒</td><td>320 g</td><td>3.14 N</td></tr><tr><td>一串钥匙（自由尝试）</td><td>180 g</td><td>1.77 N</td></tr></table>

挂文具盒时，你一开始用的是 **1 N 的测力计**：指针冲出了刻度，仪器提示“超量程了！”。3 N 多的力对只能测到 1 N 的测力计来说太大了——它的弹簧可能被永久拉坏。换成 5 N 的测力计后才能读数。这个测力计的刻度每小格是 0.1 N。`,
    en: `A spring balance with a range of 5 N hung on the stand. You hung four things on it one after the other and read the display each time. The Earth pulls every body downwards; the balance shows how strongly.

<table><tr><th>Object</th><th>Mass</th><th>Reading</th></tr><tr><td>one weight</td><td>50 g</td><td>0.49 N</td></tr><tr><td>apple</td><td>150 g</td><td>1.47 N</td></tr><tr><td>pencil case</td><td>320 g</td><td>3.14 N</td></tr><tr><td>bunch of keys (free trial)</td><td>180 g</td><td>1.77 N</td></tr></table>

For the pencil case you first got the **1 N balance**: the reading ran off the scale and the device said "Overloaded!". A force of over 3 N is far too big for a balance that only goes up to 1 N – its spring can be bent for good. Only with the 5 N balance could you read the force. The scale of this balance is divided in steps of 0.1 N.`
  },
  why: {
    de: `Eine Kraft kann man nicht anfassen, aber man kann zusehen, was sie tut. Drückst du Knete zusammen, wird sie verformt. Trittst du gegen einen Ball, ändert er seine Bewegung: Er wird schneller oder fliegt in eine andere Richtung. Ein rollender Ball, der langsamer wird, zeigt ebenfalls eine Kraft – die Reibung.

Der Federkraftmesser nutzt die erste Wirkung. Zieht unten eine Kraft, wird die Feder im Rohr länger, und die rote Marke wandert an der Skala nach unten. Die Skala wurde vorher mit bekannten Kräften beschriftet. Du liest also keine Länge ab, sondern gleich die Kraft in Newton.

Warum zieht ein angehängter Körper an der Feder? Weil die Erde ihn nach unten zieht. Diese Kraft heißt Gewichtskraft, und sie hängt von der Masse ab: Am selben Ort bedeutet doppelte Masse doppelte Kraft. Vergleichen kannst du es mit dem Zug am Gummiband: Zieh stärker, und es wird länger. Wie genau die Verlängerung von der Kraft abhängt, untersuchst du in der nächsten Lektion.

Und der **Messbereich**? Er ist die größte Kraft, die der Kraftmesser anzeigen darf. Ein 1-N-Kraftmesser hat eine zarte Feder und eine fein unterteilte Skala – er liest kleine Kräfte genau ab, hält aber keine großen aus. Ein 10-N-Kraftmesser hat eine kräftigere Feder, seine Skala ist gröber. Deshalb gilt die Regel aus dem Experiment: den Messbereich **so klein wie möglich, aber groß genug** wählen.`,
    zh: `力摸不着，但可以看它做了什么。你把橡皮泥捏扁，它就发生形变。你踢一脚球，球的运动状态就改变：变快，或者飞向另一个方向。滚动的球慢下来，同样说明有力在作用——这个力是摩擦力。

弹簧测力计利用的是第一种效果。下面有力拉，管里的弹簧就变长，红色标记沿刻度向下移动。刻度事先用已知的力标好。所以你读到的不是长度，而是直接以牛顿为单位的力。

挂上的物体为什么会拉弹簧？因为地球把它往下拉。这个力叫重力，它取决于质量：在同一地点，质量加倍，力也加倍。你可以和拉橡皮筋类比：拉得越用力，它就越长。伸长量与力究竟是什么关系，下一课再研究。

那**量程**呢？它是测力计允许显示的最大的力。1 N 的测力计弹簧很细软，刻度分得很细——测小的力读得准，却承受不了大的力。10 N 的测力计弹簧更结实，刻度更粗。所以才有实验里的规则：量程要**尽量小，但要足够大**。`,
    en: `You cannot touch a force, but you can watch what it does. Squeeze modelling clay and it is deformed. Kick a ball and it changes its motion: it speeds up or flies in another direction. A rolling ball that slows down also shows a force – friction.

The spring balance uses the first effect. When a force pulls at the bottom, the spring in the tube gets longer and the red mark moves down the scale. The scale was labelled beforehand using known forces. So you do not read a length but the force in newtons straight away.

Why does a hung object pull on the spring? Because the Earth pulls it down. This force is called weight, and it depends on the mass: at the same place, double the mass means double the force. Compare it with pulling a rubber band: pull harder and it gets longer. Exactly how the extension depends on the force is what you investigate in the next lesson.

And the **range**? It is the largest force the balance may show. A 1 N balance has a delicate spring and a finely divided scale – it reads small forces precisely but cannot take large ones. A 10 N balance has a stronger spring and a coarser scale. That is why the rule from the experiment says: choose the range **as small as possible, but large enough**.`
  },
  formula: {
    intro: {
      de: 'Zum Schätzen brauchst du keinen Kraftmesser: Aus der Masse folgt die Kraft, mit der die Erde einen Körper nach unten zieht.',
      zh: '估算时不需要测力计：由质量就能得出地球向下拉物体的力。',
      en: 'For estimating you do not need a balance: the mass gives you the force with which the Earth pulls a body down.'
    },
    eq: 'F = m · g',
    read: {
      de: 'Kraft gleich Masse mal Ortsfaktor. Auf der Erde ist g = 9,81 N/kg, zum Schätzen nimmst du 10 N/kg.',
      zh: '力等于质量乘以 g。在地球上 g = 9.81 N/kg，估算时取 10 N/kg。',
      en: 'force equals mass times g. On Earth g = 9.81 N/kg; for estimating use 10 N/kg.'
    },
    symbols: [
      ['F', { de: 'Kraft in Newton (N)', zh: '力，单位牛顿（N）', en: 'force in newtons (N)' }],
      ['m', { de: 'Masse in Kilogramm (kg)', zh: '质量，单位千克（kg）', en: 'mass in kilograms (kg)' }],
      ['g', { de: 'Ortsfaktor in N/kg: Auf der Erde zieht jedes Kilogramm mit 9,81 N nach unten', zh: 'g，单位 N/kg：在地球上每千克物体受到 9.81 N 的向下拉力', en: 'g in N/kg: on Earth every kilogram is pulled down with 9.81 N' }]
    ],
    example: {
      de: `Ein Massestück hat 50 g = 0,05 kg. Dann ist F = 0,05 kg · 9,81 N/kg = **0,49 N** – genau die Anzeige im Experiment.

Das Federmäppchen: 320 g = 0,32 kg, also F = 0,32 · 9,81 N = **3,14 N**. Zum Schätzen reicht 0,32 · 10 N = 3,2 N. Das liegt klar über 1 N und klar unter 5 N – deshalb brauchtest du den 5-N-Kraftmesser.

Wichtig: Die Masse muss in **Kilogramm** stehen. 320 g muss man erst in 0,32 kg umrechnen.`,
      zh: `一个钩码是 50 g = 0.05 kg。于是 F = 0.05 kg · 9.81 N/kg = **0.49 N**——正是实验里的示数。

文具盒：320 g = 0.32 kg，所以 F = 0.32 · 9.81 N = **3.14 N**。估算时 0.32 · 10 N = 3.2 N 就够了。这明显大于 1 N，又明显小于 5 N——所以你需要 5 N 的测力计。

注意：质量必须用**千克**。320 g 要先换算成 0.32 kg。`,
      en: `One weight has 50 g = 0.05 kg. Then F = 0.05 kg · 9.81 N/kg = **0.49 N** – exactly the reading in the experiment.

The pencil case: 320 g = 0.32 kg, so F = 0.32 · 9.81 N = **3.14 N**. For estimating, 0.32 · 10 N = 3.2 N is enough. That is clearly above 1 N and clearly below 5 N – that is why you needed the 5 N balance.

Important: the mass must be in **kilograms**. 320 g must first be converted to 0.32 kg.`
    },
    deeper: {
      de: 'Der Wert 9,81 N/kg gilt für die Erde. Auf dem Mond ist g nur etwa 1,62 N/kg, auf Jupiter etwa 24,79 N/kg. Derselbe Apfel zöge den Kraftmesser dort sehr verschieden weit. Mehr dazu in der Lektion „Gewichtskraft und Masse“.',
      zh: '9.81 N/kg 是地球上的数值。月球上 g 只有约 1.62 N/kg，木星上约 24.79 N/kg。同一个苹果在那里会把测力计拉得很不一样。更多内容见“重力与质量”一课。',
      en: 'The value 9.81 N/kg holds for the Earth. On the Moon g is only about 1.62 N/kg, on Jupiter about 24.79 N/kg. The same apple would stretch the balance very differently there. More in the lesson "Weight and mass".'
    }
  },
  mistakes: [
    {
      claim: { de: '„Eine Kraft erkennt man daran, dass etwas schwer ist.“', zh: '“东西很重，就说明有力在作用。”', en: '"You recognise a force by the fact that something is heavy."' },
      fix: {
        de: 'Schwer sein ist keine Wirkung einer Kraft. Eine Kraft erkennt man an einer Verformung oder einer Änderung der Bewegung. Auch ein leichter Ball, den du wegschießt, erfährt eine Kraft, und ein Fußtritt ist keine „Gewichtskraft“.',
        zh: '“重”并不是力的作用效果。判断有没有力，看的是形变或运动状态的改变。你踢出去的轻球同样受到力，而且脚踢的力并不是“重力”。',
        en: 'Being heavy is not an effect of a force. You recognise a force by a deformation or a change of motion. A light ball you kick also experiences a force, and a kick is not a "weight".'
      }
    },
    {
      claim: { de: '„Der 1-N-Kraftmesser ist genauer, also nehme ich ihn immer.“', zh: '“1 N 的测力计更精确，所以我总是用它。”', en: '"The 1 N balance is more precise, so I always use it."' },
      fix: {
        de: 'Nur wenn die Kraft kleiner als 1 N ist. Bei 3,14 N wird er überlastet, und die Feder kann dauerhaft verbogen werden. Der Messbereich muss größer als die erwartete Kraft sein, dann den kleinsten nehmen.',
        zh: '只有当力小于 1 N 时才行。3.14 N 会使它超量程，弹簧可能被永久拉坏。量程必须大于预期的力，然后在够用的里面选最小的。',
        en: 'Only if the force is below 1 N. At 3.14 N it is overloaded and the spring can be bent for good. The range must be above the expected force; then take the smallest one that is enough.'
      }
    },
    {
      claim: { de: '„Ein Apfel hat 1,5 N.“ (statt 150 g)', zh: '“苹果有 1.5 N。”（而不是 150 g）', en: '"An apple has 1.5 N." (instead of 150 g)' },
      fix: {
        de: 'Man verwechselt Masse und Kraft. Der Apfel hat die **Masse** 150 g; die **Kraft**, mit der die Erde ihn nach unten zieht, beträgt 1,47 N. Masse in kg und g, Kraft in N – das sind verschiedene Größen.',
        zh: '这是把质量和力搞混了。苹果的**质量**是 150 g；地球向下拉它的**力**是 1.47 N。质量用 kg、g，力用 N——它们是不同的量。',
        en: 'This mixes up mass and force. The apple has a **mass** of 150 g; the **force** with which the Earth pulls it down is 1.47 N. Mass in kg and g, force in N – they are different quantities.'
      }
    }
  ],
  life: {
    de: `**Federwaagen:** Viele einfache Federwaagen für Koffer oder Fisch arbeiten genau wie dein Kraftmesser: Eine Feder dehnt sich, und eine Skala zeigt es an. Beschriftet sind sie meist in Gramm oder Kilogramm – sie rechnen die Kraft für dich um.

**Schätzen:** 1 N entspricht ungefähr dem Zug einer Tafel Schokolade (100 g), 10 N dem von 1 kg Zucker. Wenn du einen Rucksack hochhebst, spürst du diese Kräfte in deinen Armen.

**Ein Kind mit 50 kg** wird von der Erde mit etwa 500 N nach unten gezogen.

Wie genau die Feder dabei länger wird, klärst du in der nächsten Lektion „Das hookesche Gesetz“.`,
    zh: `**弹簧秤：** 很多旅行箱挂秤或钓鱼挂秤的原理和你的测力计一样：弹簧伸长，刻度显示出来。它们的刻度一般标成克或千克——是替你把力换算好了。

**估算：** 1 N 大约是一板巧克力（100 g）的拉力，10 N 大约是 1 kg 糖。提起背包时，你的手臂就能感受到这样的力。

**一个 50 kg 的孩子**受到的向下拉力约为 500 N。

弹簧究竟是怎样变长的，下一课“胡克定律”会讲清楚。`,
    en: `**Spring scales:** many simple spring scales for suitcases or fish work exactly like your balance: a spring stretches and a scale shows it. They are usually labelled in grams or kilograms – they convert the force for you.

**Estimating:** 1 N is roughly the pull of a bar of chocolate (100 g), 10 N that of 1 kg of sugar. When you lift a rucksack you feel such forces in your arms.

**A child of 50 kg** is pulled down with about 500 N.

How exactly the spring gets longer is what you work out in the next lesson, "Hooke's law".`
  },
  quiz: [
    {
      q: { de: 'Bei welcher Beobachtung wirkt sicher eine Kraft auf den Körper?', zh: '下面哪种观察说明物体一定受到了力？', en: 'In which observation is a force certainly acting on the body?' },
      options: [
        { de: 'Ein Stück Knete wird mit der Hand flachgedrückt.', zh: '一块橡皮泥被手压扁。', en: 'A piece of clay is pressed flat by a hand.' },
        { de: 'Ein Stein ist grau.', zh: '一块石头是灰色的。', en: 'A stone is grey.' },
        { de: 'Ein Becher ist leer.', zh: '一个杯子是空的。', en: 'A cup is empty.' },
        { de: 'Ein Schrank ist 2 m hoch.', zh: '一个柜子高 2 m。', en: 'A cupboard is 2 m high.' }
      ],
      answer: 0,
      explain: { de: 'Verformung ist eine Wirkung der Kraft. Farbe, Inhalt und Höhe sind keine Wirkungen einer Kraft.', zh: '形变是力的作用效果。颜色、内容和高度都不是力的作用效果。', en: 'Deformation is an effect of a force. Colour, content and height are not effects of a force.' }
    },
    {
      q: { de: 'Ein Schlüsselbund mit 180 g wird am Kraftmesser (auf der Erde, in Ruhe) gemessen. Zur Wahl stehen 1 N, 5 N und 10 N. Welcher ist am besten?', zh: '用测力计（在地球上、静止）测量 180 g 的一串钥匙。可选 1 N、5 N 和 10 N。哪个最合适？', en: 'A bunch of keys of 180 g is measured with a spring balance (on Earth, at rest). The choices are 1 N, 5 N and 10 N. Which is best?' },
      options: [
        { de: '5 N', zh: '5 N', en: '5 N' },
        { de: '1 N', zh: '1 N', en: '1 N' },
        { de: '10 N', zh: '10 N', en: '10 N' }
      ],
      answer: 0,
      explain: { de: 'Die Kraft beträgt etwa 1,77 N. Das ist mehr als 1 N, daher wäre der 1-N-Kraftmesser überlastet. Der 5-N-Kraftmesser ist groß genug und kleiner (genauer) als der 10-N-Kraftmesser.', zh: '力大约是 1.77 N，比 1 N 大，所以 1 N 的测力计会超量程。5 N 的量程够用，而且比 10 N 的小（更精确）。', en: 'The force is about 1.77 N. That is more than 1 N, so the 1 N balance would be overloaded. The 5 N balance is large enough and smaller (more precise) than the 10 N one.' }
    },
    {
      q: { de: 'Wie groß ist etwa die Kraft, mit der die Erde 0,5 kg Zucker nach unten zieht? (Rechne mit 10 N/kg.)', zh: '地球向下拉 0.5 kg 糖的力大约是多少？（按 10 N/kg 计算。）', en: 'About how large is the force with which the Earth pulls 0.5 kg of sugar down? (Use 10 N/kg.)' },
      options: [
        { de: '5 N', zh: '5 N', en: '5 N' },
        { de: '0,5 N', zh: '0.5 N', en: '0.5 N' },
        { de: '50 N', zh: '50 N', en: '50 N' }
      ],
      answer: 0,
      explain: { de: 'F = m · g = 0,5 kg · 10 N/kg = 5 N.', zh: 'F = m · g = 0.5 kg · 10 N/kg = 5 N。', en: 'F = m · g = 0.5 kg · 10 N/kg = 5 N.' }
    }
  ],
  ledger: [
    { v: 0.49, calc: () => 0.05 * 9.81, note: 'reading for one 50 g weight (N, 2 decimals)' },
    { v: 1.47, calc: () => 0.15 * 9.81, note: 'apple reading (N)' },
    { v: 1.77, calc: () => 0.18 * 9.81, note: 'keys reading (N)' },
    { v: 3.14, calc: () => 0.32 * 9.81, note: 'pencil case reading (N)' },
    { v: 0.05, calc: () => 50 / 1000, note: '50 g in kg' },
    { v: 0.32, calc: () => 320 / 1000, note: '320 g in kg' },
    { v: 3.2, calc: () => 0.32 * 10, note: 'estimate with 10 N/kg' },
    { v: 5, calc: () => 0.5 * 10, note: 'quiz 3: 0.5 kg sugar' },
    { v: 500, calc: () => 50 * 10, note: '50 kg person' },
    { v: 10, calc: () => 1 * 10, note: '1 kg sugar ≈ 10 N' },
    { v: 1.5, calc: () => Math.round(0.15 * 9.81 * 10) / 10, note: 'apple force rounded (mistake claim)' },
    { v: 1, calc: () => 0.1 * 10, note: '100 g chocolate ≈ 1 N' }
  ]
});
