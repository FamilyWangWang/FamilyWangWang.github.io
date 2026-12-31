/* M-C35 · Wissen: Kräfte bei zwei verbundenen Kugeln */
Lab.deep({
  id: 'M-C35',
  lead: {
    de: 'Bei gleichbleibender Geschwindigkeit ist an jedem Körper die Summe der Kräfte null. Erst beide zusammen betrachten, dann einen allein.',
    zh: '速度不变时，每个物体所受合力为零。先看整体，再看其中一个。',
    en: 'At constant speed the sum of the forces on each body is zero. First look at both together, then at one alone.'
  },
  seen: {
    de: 'Zwei Kugeln mit je 100 cm³, untere 180 g, Wasser, 10 N je kg:\n\n<table><tr><th>obere Kugel</th><th>Widerstand je Kugel</th><th>Faden</th></tr><tr><td>40 g</td><td>0,1 N</td><td>0,7 N</td></tr><tr><td>100 g</td><td>0,4 N</td><td>0,4 N</td></tr><tr><td>140 g</td><td>0,6 N</td><td>0,2 N</td></tr><tr><td>180 g</td><td>0,8 N</td><td>0 N</td></tr></table>\n\n**Dichtere Flüssigkeit** (100 g und 180 g): Der Faden bleibt bei 0,4 N.\n\n**Faden durchgeschnitten:** 80 g steigt, 100 g schwebt, 140 g sinkt langsamer. Die untere sinkt mit 1,15 m/s (Modell).',
    zh: '两个球各 100 cm³，下球 180 g，水，每千克 10 N：\n\n<table><tr><th>上球</th><th>每球阻力</th><th>细线</th></tr><tr><td>40 g</td><td>0.1 N</td><td>0.7 N</td></tr><tr><td>100 g</td><td>0.4 N</td><td>0.4 N</td></tr><tr><td>140 g</td><td>0.6 N</td><td>0.2 N</td></tr><tr><td>180 g</td><td>0.8 N</td><td>0 N</td></tr></table>\n\n**密度更大的液体**（100 g 和 180 g）：细线始终是 0.4 N。\n\n**剪断细线：** 80 g 上升，100 g 悬浮，140 g 沉得更慢。下球以 1.15 m/s 下沉（模型值）。',
    en: 'Two balls of 100 cm³ each, lower one 180 g, water, 10 N per kg:\n\n<table><tr><th>upper ball</th><th>drag per ball</th><th>thread</th></tr><tr><td>40 g</td><td>0.1 N</td><td>0.7 N</td></tr><tr><td>100 g</td><td>0.4 N</td><td>0.4 N</td></tr><tr><td>140 g</td><td>0.6 N</td><td>0.2 N</td></tr><tr><td>180 g</td><td>0.8 N</td><td>0 N</td></tr></table>\n\n**Denser liquid** (100 g and 180 g): the thread stays at 0.4 N.\n\n**Thread cut:** 80 g rises, 100 g hovers, 140 g sinks more slowly. The lower one sinks at 1.15 m/s (model).'
  },
  why: {
    de: '**Warum wird die Geschwindigkeit überhaupt gleichbleibend?** Am Anfang ruhen die Kugeln, und das Wasser bremst noch nicht. Sie werden schneller. Mit der Geschwindigkeit wächst der Widerstand, bis er zusammen mit dem Auftrieb das Gewicht ausgleicht. Ab dann ändert sich nichts mehr. In Wasser dauert das nur einen kurzen Augenblick.\n\n**Was bedeutet das für die Kräfte?** Ein Körper, dessen Geschwindigkeit sich nicht ändert, hat in der Summe keine Kraft. Das sagt der Trägheitssatz von Newton. Es gilt für die obere Kugel, für die untere und für beide zusammen. Aus dieser einen Regel folgt die ganze Lösung.\n\n**Warum betrachtet man erst beide zusammen?** Der Faden zieht die untere Kugel nach oben und die obere genauso stark nach unten. Nimmt man beide als ein Paket, heben sich diese Kräfte auf. Übrig bleiben die Gewichte, die Auftriebe und die Widerstände. Zwei gleiche Widerstände sind unbekannt, und eine Gleichung reicht, um sie zu finden.\n\n**Warum haben beide denselben Widerstand?** Er hängt von Größe, Form, Oberfläche und Geschwindigkeit ab. All das ist gleich, denn der Faden zwingt beide zum selben Tempo. Das Gewicht spielt dafür keine Rolle. In Wirklichkeit schwimmt die obere Kugel ein wenig im Wirbel der unteren. Dann ist ihr Widerstand etwas kleiner. Bei langem Faden stört das wenig.\n\n**Warum zählt für den Faden nur der Unterschied?** Stell dir zuerst zwei genau gleiche Kugeln vor. Sie sinken von selbst gleich schnell, auch ohne Faden. Er hat nichts zu tun. Nun nimm etwas Gewicht von der oberen weg. Allein wäre sie jetzt langsamer als die untere. Der Faden muss die eine beschleunigen und die andere bremsen, bis beide gleich schnell sind. Er verteilt das Gewicht so um, dass jede die Hälfte trägt. Daher kommt der halbe Unterschied.\n\n**Warum ändert die Flüssigkeit nichts daran?** Mehr Dichte heißt mehr Auftrieb, aber an beiden Kugeln gleich viel. Der Widerstand passt sich an, wieder an beiden gleich. Was an beiden gleich ist, kann der Faden nicht spüren. Das gilt sogar für Honig oder für den freien Fall mit Luftwiderstand, solange die Kugeln gleich groß sind und gleichmäßig sinken.\n\n**Wann funktioniert die Formel nicht?** Wenn das Paar gar nicht sinkt. Dazu müssen beide zusammen mehr wiegen als das verdrängte Wasser, hier mehr als 200 g. Mit einer oberen Kugel von 20 g schwebt das Paar gerade. Wird sie noch leichter, treibt es nach oben. Auch dann hilft dieselbe Methode, nur zeigt der Widerstand nach unten.\n\n**Und wenn die Kugeln verschieden groß sind?** Dann sind Auftrieb und Widerstand verschieden, und der einfache halbe Unterschied gilt nicht mehr. Die Methode bleibt: zuerst das Paket, dann eine Kugel. Man braucht nur zusätzlich das Verhältnis der Widerstände. Bei gleicher Geschwindigkeit ist es bei größeren Kugeln ungefähr das Verhältnis der Querschnitte.\n\n**Was passiert beim Durchschneiden?** Im ersten Moment haben die Kugeln noch ihre alte Geschwindigkeit, nur der Faden fehlt. Die untere spürt nun 0,5 N zu viel nach unten, wenn die obere 80 g hat, und wird schneller. Die obere spürt 0,5 N zu viel nach oben. Sie wird langsamer, hält kurz an und steigt dann auf.',
    zh: '**速度为什么会变得不变？** 开始时小球静止，水还没有阻力，它们越来越快。速度越大，阻力越大，直到阻力和浮力合起来与重力平衡。从此不再变化。在水中，这只需要很短的时间。\n\n**这对力意味着什么？** 速度不变的物体，所受合力为零。这就是牛顿的惯性定律。它对上球、下球以及两球整体都成立。整个解答就从这一条规则得出。\n\n**为什么先看整体？** 细线向上拉下球，同时以同样大小向下拉上球。把两者当作一个整体，这两个力就抵消了。剩下的是重力、浮力和阻力。未知的只有两个相等的阻力，一个方程就能求出。\n\n**为什么两球阻力相同？** 阻力取决于大小、形状、表面和速度。这些都一样，因为细线迫使两球速度相同。重量在这里不起作用。实际上，上球会稍稍处在下球的尾流中，阻力略小。细线够长时，影响不大。\n\n**为什么对细线来说只有差别起作用？** 先设想两个完全相同的球。即使没有细线，它们也下沉得一样快，细线无事可做。现在从上球拿走一些重量。单独下沉时，它就会比下球慢。细线必须让一个加快、另一个减慢，直到两者一样快。它把重量重新分配，使每个球各承担一半。所以是差的一半。\n\n**为什么液体不影响结果？** 密度大，浮力就大，但两球增加得一样多。阻力随之调整，两球也一样。两球都相同的东西，细线感觉不到。即使换成蜂蜜，或者在空气中匀速下落，只要两球一样大、匀速下沉，结论都成立。\n\n**什么时候公式不适用？** 当这一对根本不下沉时。要下沉，两球总质量必须大于排开的水，这里要大于 200 g。上球为 20 g 时，这一对正好悬浮。再轻一些，就会向上浮。这时同样的方法仍然可用，只是阻力朝下。\n\n**如果两球大小不同呢？** 那么浮力和阻力都不同，简单的“差的一半”不再成立。方法不变：先整体，再单个。只是还要知道两个阻力的比。速度相同时，对较大的球来说，它大约等于横截面积之比。\n\n**剪断时发生了什么？** 最初一瞬间，两球还保持原来的速度，只是没有了细线的力。如果上球是 80 g，下球就受到 0.5 N 多余的向下的力，越来越快。上球受到 0.5 N 多余的向上的力，它变慢，停一下，然后上升。',
    en: '**Why does the speed become constant at all?** At first the balls are at rest, and the water does not slow them yet. They get faster. The drag grows with the speed until together with the buoyancy it balances the weight. From then on nothing changes any more. In water that takes only a brief moment.\n\n**What does that mean for the forces?** A body whose velocity does not change has no force in total. That is Newton\'s law of inertia. It holds for the upper ball, for the lower one and for both together. The whole solution follows from this one rule.\n\n**Why do you look at both together first?** The thread pulls the lower ball up and the upper one down just as strongly. If you take both as one parcel, these forces cancel. What remains are the weights, the buoyancies and the drags. Two equal drags are unknown, and one equation is enough to find them.\n\n**Why do both have the same drag?** It depends on size, shape, surface and speed. All of that is the same, because the thread forces both to the same speed. The weight plays no part in it. In reality the upper ball moves a little in the wake of the lower one. Then its drag is slightly smaller. With a long thread this matters little.\n\n**Why does only the difference count for the thread?** First imagine two exactly equal balls. They sink equally fast by themselves, even without a thread. It has nothing to do. Now take some weight off the upper one. Alone it would now be slower than the lower one. The thread must speed up the one and slow down the other until both are equally fast. It redistributes the weight so that each carries half. That is where half the difference comes from.\n\n**Why does the liquid change nothing about it?** More density means more buoyancy, but equally much on both balls. The drag adjusts, again equally on both. What is the same on both cannot be felt by the thread. This even holds for honey or for falling through air at constant speed, as long as the balls are equally large and sink steadily.\n\n**When does the formula not work?** When the pair does not sink at all. For sinking, both together must weigh more than the displaced water, here more than 200 g. With an upper ball of 20 g the pair just hovers. If it gets even lighter, the pair drifts upwards. The same method still helps then, only the drag points downwards.\n\n**And if the balls have different sizes?** Then buoyancy and drag are different, and the simple half difference no longer holds. The method stays: first the parcel, then one ball. You only need the ratio of the drags in addition. At the same speed it is, for larger balls, roughly the ratio of the cross-sections.\n\n**What happens when the thread is cut?** In the first moment the balls still have their old speed, only the thread is missing. If the upper one has 80 g, the lower one now feels 0.5 N too much downwards and gets faster. The upper one feels 0.5 N too much upwards. It slows down, stops briefly and then rises.'
  },
  formula: {
    intro: { de: 'Für gleich große Kugeln, die gleichmäßig sinken:', zh: '两球一样大、匀速下沉时：', en: 'For equally large balls that sink steadily:' },
    eq: 'F_Faden = (G₁ − G₂) / 2',
    read: {
      de: 'Die Kraft im Faden ist der halbe Unterschied der beiden Gewichte.',
      zh: '细线的拉力等于两个重力之差的一半。',
      en: 'The force in the thread is half the difference of the two weights.'
    },
    symbols: [
      ['G₁', { de: 'Gewicht der unteren Kugel', zh: '下球的重力', en: 'weight of the lower ball' }],
      ['G₂', { de: 'Gewicht der oberen Kugel', zh: '上球的重力', en: 'weight of the upper ball' }],
      ['F_Faden', { de: 'Zugkraft im Faden', zh: '细线的拉力', en: 'pull in the thread' }]
    ],
    example: { de: '180 g und 100 g: (1,8 N − 1 N) : 2 = 0,4 N.', zh: '180 g 和 100 g：(1.8 N − 1 N) ÷ 2 = 0.4 N。', en: '180 g and 100 g: (1.8 N − 1 N) : 2 = 0.4 N.' },
    deeper: {
      de: 'Mit A für den Auftrieb und W für den Widerstand gilt an der unteren Kugel: G₁ = A + W + F. An der oberen gilt: G₂ + F = A + W. Rechts steht beide Male A + W. Zieht man die zweite Gleichung von der ersten ab, fällt A + W weg: G₁ − G₂ − F = F, also F = (G₁ − G₂) : 2. So sieht man ohne Zahlen, dass die Flüssigkeit keine Rolle spielt.',
      zh: '用 A 表示浮力，W 表示阻力。下球：G₁ = A + W + F。上球：G₂ + F = A + W。两式都含有 A + W。用第一式减去第二式，A + W 就消去了：G₁ − G₂ − F = F，所以 F = (G₁ − G₂) ÷ 2。不用数字就能看出，液体不起作用。',
      en: 'With A for buoyancy and W for drag, on the lower ball: G₁ = A + W + F. On the upper one: G₂ + F = A + W. Both contain A + W. If you subtract the second equation from the first, A + W drops out: G₁ − G₂ − F = F, so F = (G₁ − G₂) : 2. So you see without numbers that the liquid plays no part.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Sie sinkt, also zeigt die Gesamtkraft nach unten.“', zh: '“它在下沉，所以合力向下。”', en: '“It is sinking, so the total force points downwards.”' },
      fix: {
        de: 'Nur solange sie schneller wird. Bei gleichbleibender Geschwindigkeit ist die Summe null.',
        zh: '只有在加速时才是这样。速度不变时合力为零。',
        en: 'Only while it gets faster. At constant speed the sum is zero.'
      }
    },
    {
      claim: { de: '„Der Faden trägt das Gewicht der unteren Kugel.“', zh: '“细线承担下球的全部重力。”', en: '“The thread carries the weight of the lower ball.”' },
      fix: {
        de: 'Das wäre in Luft und in Ruhe so. Hier helfen Auftrieb und Widerstand.',
        zh: '在空气中静止时才是这样。这里还有浮力和阻力帮忙。',
        en: 'That would be so in air and at rest. Here buoyancy and drag help.'
      }
    },
    {
      claim: { de: '„Was untergeht, ist schwerer als Wasser.“', zh: '“下沉的东西都比水重。”', en: '“What goes under is heavier than water.”' },
      fix: {
        de: 'Die 80-g-Kugel sinkt nur, weil sie gezogen wird. Allein steigt sie auf.',
        zh: '80 g 的球只是因为被拉着才下沉，单独时会上升。',
        en: 'The 80 g ball sinks only because it is pulled. Alone it rises.'
      }
    }
  ],
  life: {
    de: '**Angeln:** Das Blei zieht den leichten Köder nach unten. Reißt die Schnur dazwischen, treibt er wieder hoch.\n\n**Taucher:** Mit Bleigewichten sinkt man trotz des auftreibenden Anzugs. Im Notfall wirft man sie ab.\n\n**Meeresforschung:** Messgeräte sinken mit einem Ballast auf den Grund. Ein Signal löst ihn, und das Gerät steigt von selbst auf.\n\n**Zum Ausprobieren:** Zwei gleiche kleine Dosen mit Deckel, verschieden mit Münzen gefüllt, durch einen Faden verbunden, in einer hohen Regentonne. Lass die Tonne nicht unbeaufsichtigt, wenn kleine Kinder in der Nähe sind.',
    zh: '**钓鱼：** 铅坠把轻的鱼饵往下拉。如果中间的线断了，鱼饵又会浮上来。\n\n**潜水员：** 潜水服有浮力，加上铅块才能下沉。紧急时就把铅块扔掉。\n\n**海洋研究：** 仪器带着压载物沉到海底。收到信号后松开压载，仪器自己浮上来。\n\n**动手试试：** 两个相同的带盖小罐，装上不同数量的硬币，用细线连起来，放进高高的雨水桶。附近有小小孩时，水桶边一定要有人看着。',
    en: '**Fishing:** the lead pulls the light bait down. If the line between them breaks, it drifts up again.\n\n**Divers:** with lead weights you sink in spite of the buoyant suit. In an emergency you drop them.\n\n**Ocean research:** measuring instruments sink to the bottom with ballast. A signal releases it, and the instrument rises by itself.\n\n**Try it out:** two identical small tins with lids, filled with different numbers of coins, joined by a thread, in a tall rain barrel. Do not leave the barrel unattended when small children are around.'
  },
  quiz: [
    {
      q: {
        de: 'Zwei Kugeln mit je 200 cm³ sinken am Faden gleichmäßig in Wasser. Gewichte: 2,6 N und 2,2 N. Wie groß ist der Widerstand an jeder? (Auftrieb je 2 N)',
        zh: '两个 200 cm³ 的球用细线连着在水中匀速下沉，重力 2.6 N 和 2.2 N。每个球的阻力多大？（浮力各 2 N）',
        en: 'Two balls of 200 cm³ each sink steadily in water on a thread. Weights: 2.6 N and 2.2 N. How large is the drag on each? (buoyancy 2 N each)'
      },
      options: [{ de: '0,8 N', zh: '0.8 N', en: '0.8 N' }, { de: '0,2 N', zh: '0.2 N', en: '0.2 N' }, { de: '0,4 N', zh: '0.4 N', en: '0.4 N' }],
      answer: 2,
      explain: { de: '(4,8 N − 4 N) : 2 = 0,4 N.', zh: '(4.8 N − 4 N) ÷ 2 = 0.4 N。', en: '(4.8 N − 4 N) : 2 = 0.4 N.' }
    },
    {
      q: {
        de: 'Das Paar 180 g und 100 g wird so umgehängt, dass die leichte Kugel anfangs **unten** hängt. Beide sind gleich groß. Was geschieht beim Sinken?',
        zh: '把 180 g 和 100 g 这一对倒过来，开始时轻球在**下面**。两球一样大。下沉时会怎样？',
        en: 'The pair 180 g and 100 g is turned round so that the light ball is **at the bottom** at first. Both are equally large. What happens while sinking?'
      },
      options: [
        { de: 'Die schwere sinkt schneller und zieht bald wieder unten.', zh: '重球沉得更快，不久又到下面拉着。', en: 'The heavy one sinks faster and soon pulls from below again.' },
        { de: 'Der Faden bleibt gespannt, die leichte bleibt unten.', zh: '细线一直绷紧，轻球一直在下面。', en: 'The thread stays taut, the light one stays at the bottom.' },
        { de: 'Beide bleiben stehen.', zh: '两球都停住。', en: 'Both stay where they are.' }
      ],
      answer: 0,
      explain: { de: 'Ein Faden kann nicht schieben. Zuerst wird er schlaff.', zh: '细线不能推，只会先松下来。', en: 'A thread cannot push. First it goes slack.' }
    },
    {
      q: {
        de: 'Zwei gleich große Fallschirmpuppen, durch eine lange Schnur verbunden, fallen gleichmäßig. Gewichte 5 N unten und 3 N oben. Wie stark zieht die Schnur? (gleicher Luftwiderstand)',
        zh: '两个一样大的降落伞玩偶用长绳相连，匀速下落。下面 5 N，上面 3 N。绳子拉力多大？（空气阻力相同）',
        en: 'Two equally large parachute dolls joined by a long string fall steadily. Weights 5 N below and 3 N above. How strongly does the string pull? (same air resistance)'
      },
      options: [{ de: '2 N', zh: '2 N', en: '2 N' }, { de: '1 N', zh: '1 N', en: '1 N' }, { de: '8 N', zh: '8 N', en: '8 N' }],
      answer: 1,
      explain: { de: 'Halber Unterschied, auch in Luft.', zh: '在空气中也是差的一半。', en: 'Half the difference, in air too.' }
    }
  ],
  ledger: [
    { v: 0.1, calc: () => (1.8 + 0.4 - 2) / 2, note: 'N' },
    { v: 0.7, calc: () => (1.8 - 0.4) / 2, note: 'N' },
    { v: 0.4, calc: () => (1.8 - 1) / 2, note: 'N' },
    { v: 0.6, calc: () => (1.8 + 1.4 - 2) / 2, note: 'N' },
    { v: 0.2, calc: () => (1.8 - 1.4) / 2, note: 'N' },
    { v: 0.8, calc: () => (1.8 + 1.8 - 2) / 2, note: 'N' },
    { v: 1.15, calc: () => Math.sqrt(0.8 / 0.6), note: 'm/s' },
    { v: 200, calc: () => 2 * 100, note: 'g' },
    { v: 20, calc: () => 200 - 180, note: 'g' },
    { v: 0.5, calc: () => (1.8 - 0.8) / 2, note: 'N' },
    { v: 4.8, calc: () => 2.6 + 2.2, note: 'N' },
    { v: 1, calc: () => (5 - 3) / 2, note: 'N' }
  ]
});
