/* M-C04 · Die newtonschen Gesetze / 牛顿运动定律 / Newton's laws */
Lab.lesson({
  id: 'M-C04',
  requires: ['sims/track.js', { src: 'sims/track3d.js', module: true }],
  sim: () => Sims.track3d({ mode: 'pull', n: 1, load: 0, s: 50 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'pull', n: 1, load: 0, s: 50, records: [], locked: ['mode', 'n', 'load', 's', 'start', 'record'] },
      text: {
        de: 'Warum wird ein Körper schneller? Weil eine [[kraft]] auf ihn wirkt. Aber wie hängen Kraft und Beschleunigung zusammen?\n\nDer Wagen steht auf einer waagerechten Fahrbahn. Ein Faden läuft über eine Rolle am Ende der Bahn; daran hängen Massestücke zu je **10 g**. Ihre Gewichtskraft zieht – je Stück **F = 0,098 N**.\n\nWagen und alle vier Massestücke wiegen zusammen **m = 250 g**. Stücke, die nicht am Faden hängen, liegen auf dem Wagen. Die Zugkraft beschleunigt alles, was sich bewegt: Wagen und Massestücke. Die Reibung ist so klein, dass wir sie vernachlässigen.',
        zh: '物体为什么会变快？因为有[[kraft]]作用在它上面。那么力和加速度之间有什么关系呢？\n\n小车放在水平轨道上。一根细线绕过轨道末端的滑轮，下面挂着钩码，每个 **10 g**。钩码的重力拉动小车——每个钩码 **F = 0.098 N**。\n\n小车和全部四个钩码的总质量是 **m = 250 g**。没有挂在细线上的钩码放在小车上。拉力使所有运动的物体加速：小车和钩码一起。摩擦很小，可以忽略不计。',
        en: 'Why does a body get faster? Because a [[kraft]] acts on it. But how are force and acceleration related?\n\nThe cart stands on a level track. A thread runs over a pulley at the end of the track; 10 g pieces hang on it. Their weight pulls – **F = 0.098 N** per piece.\n\nThe cart and all four pieces together have a mass of **m = 250 g**. Pieces not hanging on the thread ride on the cart. The pulling force accelerates everything that moves: the cart and the pieces. Friction is so small that we neglect it.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'n', 'load', 's'] },
      text: {
        de: 'Ein Massestück hängt am Faden, Lichtschranke 2 steht bei s = 50 cm. Starte den Wagen und trage die Messwerte ein.',
        zh: '细线上挂一个钩码，光电门 2 在 s = 50 cm 处。让小车开始运动，并记录数据。',
        en: 'One piece hangs on the thread, gate 2 stands at s = 50 cm. Start the cart and record the values.'
      },
      goal: s => s.records.some(r => r.mode === 'pull' && r.n === 1 && r.load === 0 && r.s === 50),
      done: {
        de: 'Der Wagen braucht 1,596 s. Wie in der letzten Lektion: **a = 2s / t² ≈ 39,3 cm/s²**.',
        zh: '小车用了 1.596 s。和上一课一样：**a = 2s / t² ≈ 39.3 cm/s²**。',
        en: 'The cart needs 1.596 s. As in the last lesson: **a = 2s / t² ≈ 39.3 cm/s²**.'
      }
    },
    {
      type: 'predict',
      sim: { n: 2, locked: ['mode', 'n', 'load', 's', 'start', 'record'] },
      text: {
        de: 'Jetzt hängt ein zweites Stück vom Wagen an den Faden. Die Zugkraft ist doppelt so groß, die Gesamtmasse bleibt 250 g. Was passiert mit der Beschleunigung?',
        zh: '现在把小车上的一个钩码移到细线上。拉力变成两倍，总质量仍然是 250 g。加速度会怎样？',
        en: 'Now a second piece is moved from the cart to the thread. The pulling force is twice as large, the total mass stays 250 g. What happens to the acceleration?'
      },
      options: [
        { de: 'Sie verdoppelt sich.', zh: '变成两倍。', en: 'It doubles.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' },
        { de: 'Sie vervierfacht sich.', zh: '变成四倍。', en: 'It quadruples.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'load', 's'] },
      text: {
        de: 'Miss mit **2, 3 und 4** Massestücken am Faden und trage alle Werte ein. Sieh dir das rechte Diagramm an.',
        zh: '分别用 **2、3、4** 个钩码测量，把数据都记录下来。看看右边的图像。',
        en: 'Measure with **2, 3 and 4** pieces on the thread and record all values. Look at the right-hand graph.'
      },
      goal: s => [2, 3, 4].every(n => s.records.some(r => r.mode === 'pull' && r.load === 0 && r.n === n)),
      done: {
        de: 'Doppelte Kraft – doppelte Beschleunigung (78,5 cm/s²), vierfache Kraft – vierfache Beschleunigung (157 cm/s²). Die Punkte im a-F-Diagramm liegen auf einer Geraden durch den Ursprung:\n\n<span class="formula">a ~ F    (bei gleicher Masse)</span>',
        zh: '力加倍，加速度也加倍（78.5 cm/s²）；力变成四倍，加速度也变成四倍（157 cm/s²）。a–F 图像中的点落在一条过原点的直线上：\n\n<span class="formula">a ∝ F    （质量不变时）</span>',
        en: 'Twice the force – twice the acceleration (78.5 cm/s²), four times the force – four times the acceleration (157 cm/s²). The points in the a–F graph lie on a straight line through the origin:\n\n<span class="formula">a ∝ F    (for the same mass)</span>'
      }
    },
    {
      type: 'predict',
      sim: { n: 2, load: 250, locked: ['mode', 'n', 'load', 's', 'start', 'record'] },
      text: {
        de: 'Auf den Wagen kommt ein Zusatzklotz von 250 g. Die Gesamtmasse ist jetzt **doppelt** so groß (500 g), am Faden hängen wieder 2 Stücke. Wie groß ist die Beschleunigung im Vergleich zu vorher (2 Stücke, 250 g)?',
        zh: '在小车上加一个 250 g 的附加块。总质量变成原来的**两倍**（500 g），细线上仍挂 2 个钩码。和之前（2 个钩码，250 g）相比，加速度是多少？',
        en: 'A 250 g block is put on the cart. The total mass is now **twice** as large (500 g), and again 2 pieces hang on the thread. How large is the acceleration compared with before (2 pieces, 250 g)?'
      },
      options: [
        { de: 'Halb so groß', zh: '是原来的一半', en: 'Half as large' },
        { de: 'Genauso groß', zh: '和原来一样', en: 'Just as large' },
        { de: 'Doppelt so groß', zh: '是原来的两倍', en: 'Twice as large' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 's'] },
      text: {
        de: 'Miss mit **500 g** Gesamtmasse (Zusatzmasse 250 g) bei zwei verschiedenen Zugkräften und mit **750 g** (Zusatzmasse 500 g) mindestens einmal. Vergleiche die Geraden im a-F-Diagramm.',
        zh: '在总质量 **500 g**（附加质量 250 g）时，用两种不同的拉力测量；在 **750 g**（附加质量 500 g）时至少测量一次。比较 a–F 图像中的几条直线。',
        en: 'Measure with a total mass of **500 g** (extra mass 250 g) at two different pulling forces, and with **750 g** (extra mass 500 g) at least once. Compare the lines in the a–F graph.'
      },
      goal: s => new Set(s.records.filter(r => r.mode === 'pull' && r.load === 250).map(r => r.n)).size >= 2 &&
        s.records.some(r => r.mode === 'pull' && r.load === 500),
      done: {
        de: 'Mit 500 g und 2 Stücken ist a ≈ 39,3 cm/s² – halb so groß wie mit 250 g. Bei größerer Masse ist die Gerade flacher: Doppelte Masse – halbe Beschleunigung, dreifache Masse – ein Drittel.\n\n<span class="formula">a ~ 1 / m    (bei gleicher Kraft)</span>\n\nSieh dir die letzte Zeile der Tabelle an: **m · a** ist jedes Mal (bis auf Rundung) so groß wie die Zugkraft F.',
        zh: '500 g、2 个钩码时 a ≈ 39.3 cm/s²——是 250 g 时的一半。质量越大，直线越平缓：质量加倍，加速度减半；质量变成三倍，加速度变成三分之一。\n\n<span class="formula">a ∝ 1 / m    （力不变时）</span>\n\n看看表格的最后一行：**m · a** 每次都等于拉力 F（舍入误差除外）。',
        en: 'With 500 g and 2 pieces a ≈ 39.3 cm/s² – half as large as with 250 g. With a larger mass the line is flatter: twice the mass – half the acceleration, three times the mass – a third.\n\n<span class="formula">a ∝ 1 / m    (for the same force)</span>\n\nLook at the last row of the table: **m · a** is each time (apart from rounding) as large as the pulling force F.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode'] },
      text: {
        de: 'Beides zusammen ist das **zweite newtonsche Gesetz**, das [[grundgesetz]]:\n\n<span class="formula">F = m · a</span>\n\nDaraus kommt auch die Einheit der Kraft: **1 N = 1 kg · m/s²**. Ein Newton beschleunigt 1 kg um 1 m/s².\n\nProbe mit dem ersten Versuch: m = 0,25 kg, a = 0,393 m/s² → F = 0,25 kg · 0,393 m/s² ≈ 0,098 N. Das ist genau die Gewichtskraft eines 10-g-Stücks.\n\nAuch die Gewichtskraft passt dazu: Beim freien Fall ist a = g, also G = m · g. Deshalb heißt g = 9,81 N/kg auch Fallbeschleunigung 9,81 m/s².',
        zh: '两者合在一起就是**[[grundgesetz]]**：\n\n<span class="formula">F = m · a</span>\n\n力的单位也由此而来：**1 N = 1 kg · m/s²**。1 牛顿的力能使 1 kg 的物体获得 1 m/s² 的加速度。\n\n用第一次实验验证：m = 0.25 kg，a = 0.393 m/s² → F = 0.25 kg × 0.393 m/s² ≈ 0.098 N。这正好是一个 10 g 钩码的重力。\n\n重力也符合这个规律：自由落体时 a = g，所以 G = m · g。因此 g = 9.81 N/kg 同时也是重力加速度 9.81 m/s²。',
        en: 'Both together make up **[[grundgesetz]]**:\n\n<span class="formula">F = m · a</span>\n\nThis also gives the unit of force: **1 N = 1 kg · m/s²**. One newton accelerates 1 kg by 1 m/s².\n\nCheck with the first experiment: m = 0.25 kg, a = 0.393 m/s² → F = 0.25 kg · 0.393 m/s² ≈ 0.098 N. That is exactly the weight of a 10 g piece.\n\nWeight fits as well: in free fall a = g, so G = m · g. That is why g = 9.81 N/kg is also the acceleration due to gravity, 9.81 m/s².'
      }
    },
    {
      type: 'predict',
      sim: { n: 1, load: 0, s: 50, locked: ['mode', 'n', 'load', 's', 'start', 'record'] },
      text: {
        de: 'Nach 80 cm setzt das Massestück auf dem Boden auf, der Faden wird locker. Von da an zieht keine Kraft mehr am Wagen (die Reibung ist so klein, dass wir sie vernachlässigen). Was macht der Wagen auf den letzten 40 cm? (Du kannst ihn danach starten und zusehen.)',
        zh: '小车走过 80 cm 后，钩码落到地面，细线变松。从这时起，再也没有力拉小车了（摩擦力很小，可以忽略不计）。在最后 40 cm 上小车会怎样？（之后你可以让它运动起来观察。）',
        en: 'After 80 cm the piece touches the floor and the thread goes slack. From then on no force pulls the cart any more (friction is so small that we neglect it). What does the cart do over the last 40 cm? (You can start it afterwards and watch.)'
      },
      options: [
        { de: 'Er fährt mit gleicher Geschwindigkeit weiter.', zh: '以同样的速度继续运动。', en: 'It carries on at the same speed.' },
        { de: 'Er wird langsamer und bleibt stehen.', zh: '逐渐变慢，最后停下来。', en: 'It slows down and stops.' },
        { de: 'Er bleibt sofort stehen.', zh: '立刻停下来。', en: 'It stops at once.' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { locked: ['mode'] },
      text: {
        de: 'Ohne Kraft fährt der Wagen gleichförmig weiter (hier mit etwa 79 cm/s), bis er auf den Puffer trifft. Das ist das **erste newtonsche Gesetz**, das [[traegheitsgesetz]]:\n\n*Ein Körper bleibt in Ruhe oder bewegt sich gleichförmig geradeaus, solange keine Kraft auf ihn wirkt oder sich die Kräfte auf ihn aufheben.*\n\nDiese Eigenschaft heißt [[traegheit]]. Dass ein Fahrrad ohne Treten langsamer wird, liegt an der Reibung und am Luftwiderstand – das sind Kräfte. Wenn ein Auto plötzlich bremst, bewegt sich dein Körper weiter nach vorn. Darum gibt es Sicherheitsgurte.',
        zh: '没有力的作用，小车会匀速地继续运动（这里约 79 cm/s），直到撞上缓冲块。这就是**牛顿第一定律**，即[[traegheitsgesetz]]：\n\n*物体在不受力或所受的力相互平衡时，总保持静止状态或匀速直线运动状态。*\n\n物体的这种性质叫做[[traegheit]]。自行车不蹬就会变慢，是因为有摩擦和空气阻力——它们都是力。汽车急刹车时，你的身体会继续向前冲，所以要系安全带。',
        en: 'Without a force the cart carries on uniformly (here at about 79 cm/s) until it hits the bumper. That is **Newton\'s first law**, the [[traegheitsgesetz]]:\n\n*A body stays at rest or moves uniformly in a straight line as long as no force acts on it or the forces on it cancel.*\n\nThis property is called [[traegheit]]. A bicycle slows down without pedalling because of friction and air resistance – those are forces. When a car brakes suddenly, your body keeps moving forwards. That is why there are seat belts.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode'] },
      text: {
        de: '**Das dritte newtonsche Gesetz**, das [[wechselwirkung]]:\n\n*Übt ein Körper A eine Kraft auf einen Körper B aus, so übt B eine gleich große, entgegengesetzte Kraft auf A aus.*\n\n<span class="formula">F<sub>A→B</sub> = −F<sub>B→A</sub></span>\n\nDer Faden zieht den Wagen nach vorn – und der Wagen zieht den Faden genauso stark zurück. Weitere Beispiele: Stößt du dich auf dem Skateboard von einer Wand ab, rollst du rückwärts. Eine Rakete stößt Gas nach hinten aus, das Gas drückt die Rakete nach vorn. Kräfte treten immer paarweise auf – an zwei **verschiedenen** Körpern.',
        zh: '**牛顿第三定律**，即[[wechselwirkung]]：\n\n*物体 A 对物体 B 施加一个力时，B 也同时对 A 施加一个大小相等、方向相反的力。*\n\n<span class="formula">F<sub>A→B</sub> = −F<sub>B→A</sub></span>\n\n细线向前拉小车——小车也以同样大小的力向后拉细线。其他例子：站在滑板上推墙，你会向后滑。火箭向后喷出燃气，燃气向前推火箭。力总是成对出现的——分别作用在两个**不同的**物体上。',
        en: '**Newton\'s third law**, the [[wechselwirkung]]:\n\n*If a body A exerts a force on a body B, then B exerts a force of the same size in the opposite direction on A.*\n\n<span class="formula">F<sub>A→B</sub> = −F<sub>B→A</sub></span>\n\nThe thread pulls the cart forwards – and the cart pulls the thread back just as hard. More examples: if you push yourself off a wall on a skateboard, you roll backwards. A rocket pushes gas out backwards, and the gas pushes the rocket forwards. Forces always come in pairs – on two **different** bodies.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung – die drei newtonschen Gesetze**\n\n<ul><li>**1. [[traegheitsgesetz]]:** Ohne Kraft bleibt ein Körper in Ruhe oder bewegt sich gleichförmig geradeaus.</li><li>**2. [[grundgesetz]]:** F = m · a. Doppelte Kraft → doppelte Beschleunigung; doppelte Masse → halbe Beschleunigung.</li><li>**3. [[wechselwirkung]]:** Kraft und Gegenkraft sind gleich groß und entgegengesetzt; sie wirken auf verschiedene Körper.</li><li>1 N = 1 kg · m/s².</li></ul>',
        zh: '**小结——牛顿三大定律**\n\n<ul><li>**牛顿第一定律（[[traegheitsgesetz]]）：** 物体不受力时，保持静止或匀速直线运动。</li><li>**[[grundgesetz]]：** F = m · a。力加倍 → 加速度加倍；质量加倍 → 加速度减半。</li><li>**牛顿第三定律（[[wechselwirkung]]）：** 作用力和反作用力大小相等、方向相反，作用在不同的物体上。</li><li>1 N = 1 kg · m/s²。</li></ul>',
        en: '**Summary – Newton\'s three laws**\n\n<ul><li>**1. [[traegheitsgesetz]]:** without a force a body stays at rest or moves uniformly in a straight line.</li><li>**2. [[grundgesetz]]:** F = m · a. Twice the force → twice the acceleration; twice the mass → half the acceleration.</li><li>**3. [[wechselwirkung]]:** force and counter-force are equal in size and opposite; they act on different bodies.</li><li>1 N = 1 kg · m/s².</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Auto (1200 kg) beschleunigt mit 2 m/s². Wie groß ist die beschleunigende Kraft?', zh: '一辆汽车（1200 kg）以 2 m/s² 的加速度加速。使它加速的力有多大？', en: 'A car (1200 kg) accelerates at 2 m/s². How large is the accelerating force?' },
          options: [{ de: '2400 N', zh: '2400 N', en: '2400 N' }, { de: '600 N', zh: '600 N', en: '600 N' }, { de: '1202 N', zh: '1202 N', en: '1202 N' }],
          answer: 0,
          explain: { de: 'F = m · a = 1200 kg · 2 m/s² = 2400 N.', zh: 'F = m · a = 1200 kg × 2 m/s² = 2400 N。', en: 'F = m · a = 1200 kg × 2 m/s² = 2400 N.' }
        },
        {
          q: { de: 'Die Kraft auf einen Wagen wird verdoppelt, seine Masse auch. Wie ändert sich die Beschleunigung?', zh: '作用在小车上的力加倍，小车的质量也加倍。加速度怎样变化？', en: 'The force on a cart is doubled, and so is its mass. How does the acceleration change?' },
          options: [{ de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }, { de: 'Sie verdoppelt sich.', zh: '加倍。', en: 'It doubles.' }, { de: 'Sie vervierfacht sich.', zh: '变成四倍。', en: 'It quadruples.' }],
          answer: 0,
          explain: { de: 'a = F / m: Werden Kraft und Masse beide verdoppelt, kürzt sich der Faktor 2 heraus – die Beschleunigung bleibt gleich.', zh: 'a = F / m：力和质量都加倍，因子 2 约掉了——加速度不变。', en: 'a = F / m: if force and mass are both doubled, the factor 2 cancels – the acceleration stays the same.' }
        },
        {
          q: { de: 'Warum schützt ein Sicherheitsgurt bei einer Vollbremsung?', zh: '紧急刹车时，安全带为什么能起保护作用？', en: 'Why does a seat belt protect you when a car brakes hard?' },
          options: [{ de: 'Wegen der Trägheit bewegt sich der Körper weiter nach vorn; der Gurt bremst ihn.', zh: '由于惯性，身体会继续向前运动；安全带使它减速。', en: 'Because of inertia the body keeps moving forwards; the belt slows it down.' }, { de: 'Der Gurt macht das Auto leichter.', zh: '安全带使汽车变轻。', en: 'The belt makes the car lighter.' }, { de: 'Ohne Gurt würde der Körper sofort mit dem Auto stehen bleiben.', zh: '没有安全带，身体也会和汽车一起立刻停下来。', en: 'Without a belt the body would stop together with the car at once.' }],
          answer: 0,
          explain: { de: 'Beim Bremsen wirkt die Bremskraft auf das Auto, nicht auf deinen Körper. Wegen seiner Trägheit bewegt er sich mit der alten Geschwindigkeit weiter nach vorn – bis ihn etwas aufhält. Der Gurt bremst ihn rechtzeitig und über eine größere Fläche.', zh: '刹车时制动力作用在汽车上，而不是你的身体上。由于惯性，身体会以原来的速度继续向前——直到被什么东西挡住。安全带及时地、并通过较大的面积使身体减速。', en: 'When braking, the braking force acts on the car, not on your body. Because of its inertia, your body moves on forward at the old speed – until something stops it. The belt slows it down in time and over a larger area.' }
        },
        {
          q: { de: 'Du ziehst mit 50 N an einem Seil, das an einer Wand befestigt ist. Mit welcher Kraft zieht das Seil an dir?', zh: '你用 50 N 的力拉一根拴在墙上的绳子。绳子用多大的力拉你？', en: 'You pull with 50 N on a rope tied to a wall. With what force does the rope pull on you?' },
          options: [{ de: '50 N', zh: '50 N', en: '50 N' }, { de: '0 N', zh: '0 N', en: '0 N' }, { de: '100 N', zh: '100 N', en: '100 N' }],
          answer: 0,
          explain: { de: 'Wechselwirkung: Kraft und Gegenkraft sind gleich groß und entgegengesetzt. Ziehst du mit 50 N am Seil, zieht das Seil mit 50 N an dir.', zh: '相互作用：作用力与反作用力大小相等、方向相反。你用 50 N 拉绳子，绳子就用 50 N 拉你。', en: 'Interaction: force and counterforce are equal in size and opposite in direction. If you pull the rope with 50 N, the rope pulls you with 50 N.' }
        }
      ]
    }
  ]
});
