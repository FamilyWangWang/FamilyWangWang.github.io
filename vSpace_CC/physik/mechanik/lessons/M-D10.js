/* M-D10 · Lichtuhr und Zeitdilatation / 光钟与时间膨胀 / Light clock and time dilation */
Lab.lesson({
  id: 'M-D10',
  requires: [{ src: 'sims/rel3d.js', module: true }],
  sim: () => Sims.rel3d({ mode: 'clock', b: 0 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'clock', b: 0, frame: 'earth', locked: ['b', 'frame', 'run'] },
      text: {
        de: 'Eine **Lichtuhr** besteht aus zwei Spiegeln im Abstand von 1,5 m. Ein Lichtblitz läuft zwischen ihnen hin und her. Jedes Mal, wenn er unten ankommt, macht die Uhr einen „Tick“. Ein Tick dauert:\n\n<span class="formula">Δt₀ = 2 · 1,5 m / c = 3 m / (3 · 10⁸ m/s) = 10 ns</span>\n\nEine Lichtuhr steht auf einer Station, eine zweite ist in eine Rakete eingebaut. Beide Uhren sind gleich gebaut. Grundlage von allem, was folgt, ist eine Erfahrungstatsache: Licht hat in jedem [[inertialsystem]] dieselbe Geschwindigkeit c, egal wie schnell sich die Lichtquelle oder der Beobachter bewegt.\n\nDie Animation läuft in extremer Zeitlupe.',
        zh: '**光钟**由两面相距 1.5 m 的镜子组成。一个光脉冲在两镜之间来回跑。每当它回到下面的镜子，钟就“滴答”一下。一下所需的时间为：\n\n<span class="formula">Δt₀ = 2 × 1.5 m / c = 3 m / (3 × 10⁸ m/s) = 10 ns</span>\n\n一台光钟放在站台上，另一台装在火箭里。两台钟构造相同。下面所有内容都基于一个实验事实：在任何[[inertialsystem]]中，光速都是同一个值 c，与光源或观察者运动得多快无关。\n\n动画是极慢的慢动作。',
        en: 'A **light clock** consists of two mirrors 1.5 m apart. A flash of light runs back and forth between them. Each time it arrives at the bottom, the clock makes a "tick". One tick takes:\n\n<span class="formula">Δt₀ = 2 × 1.5 m / c = 3 m / (3 × 10⁸ m/s) = 10 ns</span>\n\nOne light clock stands on a station, a second one is built into a rocket. Both clocks are built in the same way. Everything that follows is based on an experimental fact: light has the same speed c in every [[inertialsystem]], no matter how fast the light source or the observer moves.\n\nThe animation runs in extreme slow motion.'
      }
    },
    {
      type: 'task',
      sim: { b: 0, frame: 'earth', locked: ['b', 'frame'] },
      text: {
        de: 'Die Rakete steht zunächst still (v = 0). Starte die Uhren und vergleiche die Ticks.',
        zh: '火箭先静止不动（v = 0）。启动两台钟，比较它们走的下数。',
        en: 'At first the rocket stands still (v = 0). Start the clocks and compare the ticks.'
      },
      goal: s => s.seen.includes('c:earth:0'),
      done: {
        de: 'Beide Uhren machen 10 Ticks. Ruhen sie relativ zueinander, gehen sie gleich.',
        zh: '两台钟都走了 10 下。它们相对静止时，走得一样快。',
        en: 'Both clocks make 10 ticks. At rest relative to each other, they run at the same rate.'
      }
    },
    {
      type: 'predict',
      sim: { b: 0.6, frame: 'earth', hideT: true, locked: ['b', 'frame', 'run'] },
      text: {
        de: 'Jetzt fliegt die Rakete mit v = 0,6 · c an der Station vorbei. Von der Station aus gesehen läuft das Licht in der Raketenuhr nicht senkrecht, sondern schräg (Zickzack), weil sich die Spiegel während des Lichtwegs weiterbewegen. Licht ist auch auf diesem Weg mit c unterwegs.\n\nWie lange dauert ein Tick der Raketenuhr, **von der Station aus gemessen**?',
        zh: '现在火箭以 v = 0.6 · c 从站台旁飞过。从站台上看，火箭钟里的光不是竖直地走，而是斜着走（之字形），因为在光传播的过程中镜子向前移动了。在这条路径上光的速度也是 c。\n\n**从站台上测量**，火箭钟走一下需要多长时间？',
        en: 'Now the rocket flies past the station with v = 0.6 · c. Seen from the station, the light in the rocket clock does not travel straight up and down but diagonally (zigzag), because the mirrors move on while the light is on its way. On this path, too, light travels at c.\n\nHow long does one tick of the rocket clock take, **measured from the station**?'
      },
      options: [
        { de: 'Länger als 10 ns', zh: '比 10 ns 长', en: 'Longer than 10 ns' },
        { de: 'Genau 10 ns', zh: '正好 10 ns', en: 'Exactly 10 ns' },
        { de: 'Kürzer als 10 ns', zh: '比 10 ns 短', en: 'Shorter than 10 ns' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { b: 0.6, frame: 'earth', locked: ['b', 'frame'] },
      text: {
        de: 'Starte die Uhren bei v = 0,6 · c. Die Animation hält an, wenn die Stationsuhr 10 Ticks gemacht hat. Wie viele Ticks hat die Raketenuhr dann gemacht?',
        zh: '在 v = 0.6 · c 时启动两台钟。站台的钟走满 10 下时动画停止。这时火箭钟走了几下？',
        en: 'Start the clocks at v = 0.6 · c. The animation stops when the station clock has made 10 ticks. How many ticks has the rocket clock made by then?'
      },
      goal: s => s.seen.includes('c:earth:60'),
      done: {
        de: 'Die Raketenuhr hat nur **8 Ticks** gemacht. Der schräge Lichtweg ist länger als 2 · 1,5 m, und das Licht ist darauf auch nur mit c unterwegs. Darum dauert ein Tick der bewegten Uhr Δt = 12,5 ns statt 10 ns. Die bewegte Uhr geht langsamer: Das ist die [[zeitdilatation]]. Der Faktor ist γ = 12,5 ns / 10 ns = 1,25.',
        zh: '火箭钟只走了 **8 下**。斜着的光路比 2 × 1.5 m 长，而光在上面也只以 c 传播。所以运动的钟走一下需要 Δt = 12.5 ns，而不是 10 ns。运动的钟走得慢：这就是[[zeitdilatation]]。倍数为 γ = 12.5 ns / 10 ns = 1.25。',
        en: 'The rocket clock has made only **8 ticks**. The diagonal light path is longer than 2 × 1.5 m, and the light travels on it at just c. So one tick of the moving clock takes Δt = 12.5 ns instead of 10 ns. The moving clock runs slow: this is [[zeitdilatation]]. The factor is γ = 12.5 ns / 10 ns = 1.25.'
      }
    },
    {
      type: 'explain',
      sim: { b: 0.6, frame: 'earth', locked: ['b', 'frame'] },
      text: {
        de: 'Die Skizze zeigt einen halben Tick der bewegten Uhr als rechtwinkliges Dreieck. Das Licht läuft in der Zeit Δt/2 die schräge Strecke c · Δt/2, die Rakete fährt dabei v · Δt/2 weiter, und der Spiegelabstand ist c · Δt₀/2. Pythagoras:\n\n<span class="formula">(c · Δt)² = (c · Δt₀)² + (v · Δt)²</span>\n\nAufgelöst nach Δt:\n\n<span class="formula">Δt = Δt₀ / √(1 − v²/c²) = γ · Δt₀</span>\n\nγ heißt [[lorentzfaktor]]. Für v = 0,6 · c ist γ = 1 / √(1 − 0,36) = 1 / 0,8 = 1,25. Δt₀ ist die Zeit, die eine Uhr misst, die sich mitbewegt (hier die Raketenuhr selbst). Man nennt sie **Eigenzeit**.',
        zh: '示意图把运动的钟走半下的过程画成一个直角三角形。在 Δt/2 时间内，光走过斜边 c · Δt/2，火箭同时前进 v · Δt/2，镜子间距是 c · Δt₀/2。由勾股定理：\n\n<span class="formula">(c · Δt)² = (c · Δt₀)² + (v · Δt)²</span>\n\n解出 Δt：\n\n<span class="formula">Δt = Δt₀ / √(1 − v²/c²) = γ · Δt₀</span>\n\nγ 叫做[[lorentzfaktor]]。v = 0.6 · c 时，γ = 1 / √(1 − 0.36) = 1 / 0.8 = 1.25。Δt₀ 是随物体一起运动的钟（这里就是火箭钟本身）测得的时间，叫做**固有时**。',
        en: 'The sketch shows half a tick of the moving clock as a right-angled triangle. In the time Δt/2 the light travels the diagonal c · Δt/2, the rocket moves on by v · Δt/2, and the mirror distance is c · Δt₀/2. Pythagoras:\n\n<span class="formula">(c · Δt)² = (c · Δt₀)² + (v · Δt)²</span>\n\nSolved for Δt:\n\n<span class="formula">Δt = Δt₀ / √(1 − v²/c²) = γ · Δt₀</span>\n\nγ is called the [[lorentzfaktor]]. For v = 0.6 · c, γ = 1 / √(1 − 0.36) = 1 / 0.8 = 1.25. Δt₀ is the time measured by a clock that moves along (here the rocket clock itself). It is called **proper time**.'
      }
    },
    {
      type: 'task',
      sim: { b: 0.8, frame: 'earth', locked: ['frame'] },
      text: {
        de: 'Miss auch bei v = 0,8 · c und bei v = 0,866 · c, wie viele Ticks die Raketenuhr macht, während die Stationsuhr 10 Ticks macht.',
        zh: '再分别在 v = 0.8 · c 和 v = 0.866 · c 时测量：站台的钟走 10 下时，火箭钟走几下。',
        en: 'Also measure at v = 0.8 · c and at v = 0.866 · c how many ticks the rocket clock makes while the station clock makes 10 ticks.'
      },
      goal: s => s.seen.includes('c:earth:80') && s.seen.includes('c:earth:87'),
      done: {
        de: 'Bei 0,8 · c sind es 6 Ticks (γ = 1,67), bei 0,866 · c nur noch 5 Ticks (γ = 2): Die Raketenuhr geht halb so schnell. Je näher v an c kommt, desto größer wird γ. Bei Alltagsgeschwindigkeiten ist γ dagegen praktisch 1: Ein Flugzeug mit 250 m/s hat γ − 1 ≈ 3,5 · 10⁻¹³.',
        zh: '0.8 · c 时是 6 下（γ = 1.67），0.866 · c 时只有 5 下（γ = 2）：火箭钟只走一半的快慢。v 越接近 c，γ 越大。而在日常速度下 γ 几乎就是 1：以 250 m/s 飞行的飞机，γ − 1 ≈ 3.5 × 10⁻¹³。',
        en: 'At 0.8 · c it is 6 ticks (γ = 1.67), at 0.866 · c only 5 ticks (γ = 2): the rocket clock runs at half the rate. The closer v gets to c, the larger γ becomes. At everyday speeds, on the other hand, γ is practically 1: for a plane at 250 m/s, γ − 1 ≈ 3.5 × 10⁻¹³.'
      }
    },
    {
      type: 'predict',
      sim: { b: 0.6, frame: 'earth', locked: ['b', 'frame', 'run'] },
      text: {
        de: 'Eine Astronautin sitzt in der Rakete, die mit konstanter Geschwindigkeit 0,6 · c fliegt. Für sie ruht die Rakete, und die Station fliegt mit 0,6 · c an ihr vorbei. Welche Uhr geht **für sie** langsamer?',
        zh: '一名宇航员坐在以恒定速度 0.6 · c 飞行的火箭里。对她来说火箭是静止的，站台以 0.6 · c 从她旁边飞过。**对她来说**哪台钟走得慢？',
        en: 'An astronaut sits in the rocket, which flies at a constant 0.6 · c. For her the rocket is at rest and the station flies past her at 0.6 · c. Which clock runs slow **for her**?'
      },
      options: [
        { de: 'Die Stationsuhr', zh: '站台的钟', en: 'The station clock' },
        { de: 'Die Raketenuhr', zh: '火箭里的钟', en: 'The rocket clock' },
        { de: 'Keine, beide gehen für sie gleich schnell', zh: '都不慢，对她来说两台钟一样快', en: 'Neither, for her both run at the same rate' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { b: 0.6, frame: 'ship', locked: ['b', 'frame'] },
      text: {
        de: 'Jetzt ist das Bezugssystem der Rakete eingestellt: Die Rakete ruht, die Station fliegt nach links. Starte die Uhren.',
        zh: '现在选的是火箭的参考系：火箭静止，站台向左飞去。启动两台钟。',
        en: 'Now the frame of the rocket is selected: the rocket is at rest, the station flies to the left. Start the clocks.'
      },
      goal: s => s.seen.includes('c:ship:60'),
      done: {
        de: 'Jetzt läuft das Licht in der **Stationsuhr** im Zickzack, und die Stationsuhr macht nur 8 Ticks, während die Raketenuhr 10 macht. Die Lage ist völlig symmetrisch: Jeder misst, dass die Uhr des anderen langsamer geht. Das ist kein Widerspruch, denn „gleichzeitig“ bedeutet in den beiden Bezugssystemen nicht dasselbe: Die beiden Messungen vergleichen jeweils andere Ereignisse.',
        zh: '现在走之字形的是**站台钟**里的光：火箭钟走 10 下时，站台钟只走 8 下。情况完全对称：双方都测得对方的钟走得慢。这并不矛盾，因为“同时”在两个参考系中含义不同：两次测量比较的是不同的事件。',
        en: 'Now the light in the **station clock** runs in a zigzag, and the station clock makes only 8 ticks while the rocket clock makes 10. The situation is completely symmetric: each one measures that the other one\'s clock runs slow. This is not a contradiction, because "at the same time" does not mean the same thing in the two frames: the two measurements compare different events.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'Die [[zeitdilatation]] ist vielfach gemessen:\n\n<ul><li>1971 flogen Atomuhren in Linienflugzeugen um die Erde. Nach der Landung wichen sie um einige zehn bis einige hundert Nanosekunden von gleichen Uhren am Boden ab, wie berechnet (dabei spielt auch die Gravitation eine Rolle).</li><li>Die Uhren der GPS-Satelliten (etwa 3,9 km/s) gehen durch ihre Geschwindigkeit pro Tag um etwa 7 μs nach. Ohne Korrektur wären GPS-Positionen schnell um Kilometer falsch.</li><li>Instabile Teilchen leben länger, wenn sie sich schnell bewegen. Das zeigt die nächste Lektion mit Myonen.</li></ul>\n\n**Zusammenfassung**\n\n<ul><li>Licht hat in jedem [[inertialsystem]] die Geschwindigkeit c.</li><li>Eine bewegte Uhr geht langsamer: Δt = γ · Δt₀ mit γ = 1 / √(1 − v²/c²).</li><li>Der Effekt ist symmetrisch und erst nahe c groß.</li></ul>',
        zh: '[[zeitdilatation]]已经被多次测量证实：\n\n<ul><li>1971 年，人们把原子钟放在民航飞机上绕地球飞行。落地后，它们与留在地面的同样的钟相差几十到几百纳秒，与计算一致（其中引力也起作用）。</li><li>GPS 卫星（约 3.9 km/s）上的钟由于速度，每天慢约 7 μs。如果不修正，GPS 定位很快就会偏差好几千米。</li><li>不稳定的粒子在高速运动时寿命更长。下一课用 μ 子来说明这一点。</li></ul>\n\n**小结**\n\n<ul><li>在任何[[inertialsystem]]中光速都是 c。</li><li>运动的钟走得慢：Δt = γ · Δt₀，γ = 1 / √(1 − v²/c²)。</li><li>这个效应是对称的，只有接近 c 时才明显。</li></ul>',
        en: '[[zeitdilatation]] has been measured many times:\n\n<ul><li>In 1971 atomic clocks were flown around the Earth in airliners. After landing they differed from identical clocks on the ground by some tens to a few hundred nanoseconds, as calculated (gravity also plays a part).</li><li>The clocks of the GPS satellites (about 3.9 km/s) lose about 7 μs per day because of their speed. Without correction, GPS positions would soon be wrong by kilometres.</li><li>Unstable particles live longer when they move fast. The next lesson shows this with muons.</li></ul>\n\n**Summary**\n\n<ul><li>Light has the speed c in every [[inertialsystem]].</li><li>A moving clock runs slow: Δt = γ · Δt₀ with γ = 1 / √(1 − v²/c²).</li><li>The effect is symmetric and only large near c.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Ein Raumschiff fliegt mit 0,8 · c zu einem Stern. An Bord vergehen dabei 3 Jahre. Wie viel Zeit vergeht in dieser Zeit im System der Erde?', zh: '一艘飞船以 0.8 · c 飞向一颗恒星。飞船上经过了 3 年。在地球的参考系中经过了多长时间？', en: 'A spaceship flies to a star at 0.8 · c. On board 3 years pass. How much time passes in the frame of the Earth?' },
          options: [{ de: '5 Jahre', zh: '5 年', en: '5 years' }, { de: '1,8 Jahre', zh: '1.8 年', en: '1.8 years' }, { de: '3 Jahre', zh: '3 年', en: '3 years' }],
          answer: 0,
          explain: { de: 'Die Bordzeit ist die Eigenzeit Δt₀ = 3 Jahre. γ = 1 / √(1 − 0,64) = 1 / 0,6 = 5/3, also Δt = 5/3 · 3 Jahre = 5 Jahre.', zh: '飞船上的时间是固有时 Δt₀ = 3 年。γ = 1 / √(1 − 0.64) = 1 / 0.6 = 5/3，所以 Δt = 5/3 × 3 年 = 5 年。', en: 'The time on board is the proper time Δt₀ = 3 years. γ = 1 / √(1 − 0.64) = 1 / 0.6 = 5/3, so Δt = 5/3 × 3 years = 5 years.' }
        },
        {
          q: { de: 'Wie groß ist der Lorentzfaktor γ bei v = 0,1 · c (gerundet)?', zh: 'v = 0.1 · c 时，洛伦兹因子 γ 约为多少？', en: 'How large is the Lorentz factor γ at v = 0.1 · c (rounded)?' },
          options: [{ de: '1,005', zh: '1.005', en: '1.005' }, { de: '1,1', zh: '1.1', en: '1.1' }, { de: '10', zh: '10', en: '10' }],
          answer: 0,
          explain: { de: 'γ = 1 / √(1 − 0,01) = 1 / √0,99 ≈ 1,005. Selbst bei 30 000 km/s gehen bewegte Uhren nur um ein halbes Prozent langsamer.', zh: 'γ = 1 / √(1 − 0.01) = 1 / √0.99 ≈ 1.005。即使速度达到 30 000 km/s，运动的钟也只慢千分之五。', en: 'γ = 1 / √(1 − 0.01) = 1 / √0.99 ≈ 1.005. Even at 30 000 km/s, moving clocks run only half a percent slow.' }
        },
        {
          q: { de: 'Anna steht auf der Station, Ben fliegt mit konstanter Geschwindigkeit in der Rakete vorbei. Anna misst: Bens Uhr geht langsamer. Ben misst: Annas Uhr geht langsamer. Was stimmt?', zh: '安娜站在站台上，本坐火箭以恒定速度飞过。安娜测得：本的钟走得慢。本测得：安娜的钟走得慢。哪种说法正确？', en: 'Anna stands on the station, Ben flies past in the rocket at constant speed. Anna measures: Ben\'s clock runs slow. Ben measures: Anna\'s clock runs slow. What is true?' },
          options: [{ de: 'Beide haben recht, jeweils in ihrem eigenen Bezugssystem.', zh: '两人都对，各自在自己的参考系中成立。', en: 'Both are right, each in their own frame.' }, { de: 'Nur Anna hat recht, weil die Station ruht.', zh: '只有安娜对，因为站台是静止的。', en: 'Only Anna is right, because the station is at rest.' }, { de: 'Nur Ben hat recht, weil er sich bewegt.', zh: '只有本对，因为他在运动。', en: 'Only Ben is right, because he is moving.' }],
          answer: 0,
          explain: { de: 'Beide Bezugssysteme sind gleichberechtigte Inertialsysteme; keines ruht „absolut“. Jeder misst die Uhr des anderen als langsamer, wie im Versuch mit beiden Bezugssystemen.', zh: '两个参考系都是地位相同的惯性系，没有哪个是“绝对”静止的。双方都测得对方的钟慢，就像在两个参考系中做的实验那样。', en: 'Both frames are equally valid inertial frames; neither is "absolutely" at rest. Each measures the other\'s clock as slow, as in the experiment with both frames.' }
        },
        {
          q: { de: 'Auf welcher Tatsache beruht die Herleitung mit der Lichtuhr?', zh: '用光钟进行的推导以哪个事实为基础？', en: 'Which fact is the derivation with the light clock based on?' },
          options: [{ de: 'Licht hat in jedem Inertialsystem dieselbe Geschwindigkeit c.', zh: '在任何惯性系中光速都相同，都是 c。', en: 'Light has the same speed c in every inertial frame.' }, { de: 'In der fliegenden Rakete ist das Licht schneller als c.', zh: '在飞行的火箭里光比 c 快。', en: 'In the flying rocket, light is faster than c.' }, { de: 'Die Spiegel der bewegten Uhr rücken zusammen.', zh: '运动的钟的两面镜子靠近了。', en: 'The mirrors of the moving clock move closer together.' }],
          answer: 0,
          explain: { de: 'Weil das Licht auch auf dem längeren, schrägen Weg nur mit c läuft, braucht es dafür länger. Der Spiegelabstand quer zur Bewegung ändert sich nicht.', zh: '光在较长的斜路径上也只以 c 传播，所以需要更长的时间。垂直于运动方向的镜子间距不变。', en: 'Because light travels at only c on the longer diagonal path too, it needs more time. The mirror distance across the direction of motion does not change.' }
        }
      ]
    }
  ]
});
