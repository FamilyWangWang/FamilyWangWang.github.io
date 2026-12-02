/* Q-D03 · Wellenfunktion und Wahrscheinlichkeit / 波函数与概率 / Wave function and probability */
Lab.lesson({
  id: 'Q-D03',
  requires: ['sims/quantum.js', { src: 'sims/quantum3d.js', module: true }],
  sim: () => Sims.quantum3d({ mode: 'double', modes: ['double'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'double', modes: ['double'], rate: 'slow', which: false, hits: [], run: false, reset: true, locked: ['rate', 'which', 'run', 'clear'] },
      text: {
        de: 'Claus Jönsson schickte 1961 Elektronen durch einen winzigen Doppelspalt. Wir machen den Versuch so, wie man ihn heute mit einzelnen Elektronen durchführen kann: Die Quelle ist so schwach, dass immer nur **ein** Elektron unterwegs ist. Ein Detektorschirm registriert jedes ankommende Elektron als Punkt.',
        zh: '1961 年，克劳斯·约恩松让电子通过一个微小的双缝。我们按今天能用单个电子做实验的方式来做这个实验：电子源非常弱，任何时候都只有**一个**电子在飞行。探测屏把每个到达的电子记录为一个点。',
        en: 'In 1961 Claus Jönsson sent electrons through a tiny double slit. We do the experiment the way it can be done today with single electrons: the source is so weak that only **one** electron is on its way at any time. A detector screen registers every electron that arrives as a dot.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['rate', 'which'] },
      text: {
        de: 'Schalte die Quelle ein und beobachte die ersten **20 Elektronen**.',
        zh: '打开电子源，观察最初的 **20 个电子**。',
        en: 'Switch the source on and watch the first **20 electrons**.'
      },
      goal: s => s.seen.includes('dbl|20'),
      done: {
        de: 'Jedes Elektron landet an **einer** Stelle, als ganzes Teilchen – nie verschmiert. Wo das nächste ankommt, lässt sich nicht vorhersagen; die Punkte scheinen wild verstreut.',
        zh: '每个电子都作为一个完整的粒子落在**一个**位置上——从不弥散开来。下一个电子落在哪里，是无法预言的；这些点看上去杂乱无章地分散着。',
        en: 'Every electron lands at **one** place, as a whole particle – never smeared out. Where the next one arrives cannot be predicted; the dots seem scattered at random.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['rate', 'which', 'run', 'clear'] },
      text: {
        de: 'Was wird man sehen, wenn sehr viele Elektronen angekommen sind (alle einzeln, eins nach dem anderen)?',
        zh: '当到达的电子非常多时（全部是一个一个单独到达的），会看到什么？',
        en: 'What will you see once very many electrons have arrived (all singly, one after another)?'
      },
      options: [
        { de: 'Streifen wie beim Doppelspaltversuch mit Licht', zh: '像光的双缝实验那样的条纹', en: 'stripes as in the double-slit experiment with light' },
        { de: 'zwei helle Flecken hinter den beiden Spalten', zh: '两个缝后面各有一个亮斑', en: 'two bright spots behind the two slits' },
        { de: 'eine gleichmäßig gefüllte Fläche', zh: '一片均匀分布的区域', en: 'an evenly filled area' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['which'] },
      text: {
        de: 'Lass weiterlaufen, bis mindestens **2000 Elektronen** registriert sind (mit „viele“ geht es schneller – die Elektronen kommen trotzdem einzeln an).',
        zh: '继续运行，直到至少记录到 **2000 个电子**（选“很多”会更快——电子仍然是一个一个到达的）。',
        en: 'Keep it running until at least **2000 electrons** have been registered (with “many” it is quicker – the electrons still arrive one at a time).'
      },
      goal: s => s.seen.includes('dbl|2000'),
      done: {
        de: 'Aus vielen einzelnen Punkten entsteht ein **Interferenzmuster** mit hellen und dunklen Streifen. An den dunklen Stellen kommt fast nie ein Elektron an – obwohl jedes Elektron allein unterwegs war. Jedes einzelne Elektron „interferiert mit sich selbst“: Es ist irgendwie durch beide Spalte gegangen.',
        zh: '许多单独的点组成了明暗相间的**干涉图样**。在暗处几乎从来没有电子到达——尽管每个电子都是单独飞行的。每个电子都在“自己与自己干涉”：它以某种方式同时通过了两条缝。',
        en: 'Many single dots build up an **interference pattern** of bright and dark stripes. At the dark places hardly any electron ever arrives – although every electron travelled alone. Each single electron “interferes with itself”: somehow it went through both slits.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['rate', 'which', 'run', 'clear'] },
      text: {
        de: 'Die Quantenphysik beschreibt das Elektron durch eine [[wellenfunktion]] ψ. Sie breitet sich wie eine Welle aus, geht durch beide Spalte und interferiert. Messbar ist ψ selbst nicht. Das Quadrat |ψ|² an einer Stelle gibt aber die **[[wahrscheinlichkeit]]** an, das Elektron dort zu finden (Max Born, 1926).\n\nFür ein einzelnes Elektron kann man also nur Wahrscheinlichkeiten angeben. Erst die Verteilung vieler Elektronen zeigt das Muster |ψ|² – so wie bei den Photonen im schwachen Licht.',
        zh: '量子物理用[[wellenfunktion]] ψ 来描述电子。它像波一样传播，通过两条缝并发生干涉。ψ 本身是测量不到的。但在某一点 ψ 的平方 |ψ|² 给出在那里找到电子的**[[wahrscheinlichkeit]]**（马克斯·玻恩，1926 年）。\n\n所以对单个电子，只能说出概率。只有大量电子的分布才显示出 |ψ|² 的图样——就像弱光中的光子一样。',
        en: 'Quantum physics describes the electron by a [[wellenfunktion]] ψ. It spreads out like a wave, goes through both slits and interferes. ψ itself cannot be measured. But its square |ψ|² at a place gives the **[[wahrscheinlichkeit]]** of finding the electron there (Max Born, 1926).\n\nFor a single electron, then, you can only state probabilities. Only the distribution of many electrons shows the pattern |ψ|² – just as with the photons in weak light.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['rate', 'which', 'run', 'clear'] },
      text: {
        de: 'Jetzt baut man an den Spalten einen Detektor ein, der bei jedem Elektron feststellt, **durch welchen Spalt** es gegangen ist. Was passiert mit dem Muster?',
        zh: '现在在缝旁安装一个探测器，对每个电子都测出它**通过了哪条缝**。图样会怎样？',
        en: 'Now a detector is fitted at the slits that finds out, for every electron, **which slit** it went through. What happens to the pattern?'
      },
      options: [
        { de: 'Die Streifen verschwinden.', zh: '条纹消失。', en: 'The stripes disappear.' },
        { de: 'Die Streifen bleiben unverändert.', zh: '条纹保持不变。', en: 'The stripes stay unchanged.' },
        { de: 'Die Streifen werden schärfer.', zh: '条纹变得更清晰。', en: 'The stripes get sharper.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { rate: 'fast', locked: [] },
      text: {
        de: 'Schalte den Detektor „durch welchen Spalt?“ ein (der Schirm wird dabei gelöscht) und sammle wieder mindestens **2000 Elektronen**.',
        zh: '打开“通过哪条缝？”探测器（屏幕会被清除），再收集至少 **2000 个电子**。',
        en: 'Switch on the “which slit?” detector (this clears the screen) and collect at least **2000 electrons** again.'
      },
      goal: s => s.seen.includes('which|2000'),
      done: {
        de: 'Die Streifen sind weg – es bleibt nur ein breiter Buckel. Sobald man weiß, durch welchen Spalt ein Elektron ging, gibt es keine Interferenz mehr. Man kann Teilchen- und Welleneigenschaft nicht gleichzeitig beobachten: Die Messung verändert den Zustand.',
        zh: '条纹消失了——只剩下一个宽宽的鼓包。一旦知道了电子通过的是哪条缝，干涉就不存在了。粒子性和波动性不能同时被观察到：测量改变了状态。',
        en: 'The stripes are gone – only a broad hump is left. As soon as you know which slit an electron went through, there is no interference any more. You cannot observe the particle and the wave property at the same time: the measurement changes the state.'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Was gibt |ψ|² an einer Stelle des Schirms an?', zh: '屏上某一点的 |ψ|² 表示什么？', en: 'What does |ψ|² at a point of the screen tell you?' },
          options: [{ de: 'die Wahrscheinlichkeit, dass ein Elektron dort registriert wird', zh: '电子在那里被探测到的概率', en: 'the probability that an electron is registered there' }, { de: 'wie viel Ladung ein Elektron dort hat', zh: '电子在那里带有多少电荷', en: 'how much charge an electron has there' }, { de: 'die genaue Stelle, an der das nächste Elektron ankommt', zh: '下一个电子到达的确切位置', en: 'the exact place where the next electron arrives' }],
          answer: 0,
          explain: { de: 'Nach Max Born gibt |ψ|² die Wahrscheinlichkeit an, das Elektron an dieser Stelle zu finden. Wo das nächste Elektron landet, lässt sich nicht vorhersagen; erst viele Elektronen zeigen die Verteilung |ψ|².', zh: '根据玻恩的解释，|ψ|² 表示在该处找到电子的概率。下一个电子落在哪里无法预言；只有大量电子才显示出 |ψ|² 的分布。', en: 'According to Max Born, |ψ|² gives the probability of finding the electron at that place. Where the next electron lands cannot be predicted; only many electrons show the distribution |ψ|².' }
        },
        {
          q: { de: 'Die Elektronen kommen einzeln an. Trotzdem entstehen Interferenzstreifen. Was folgt daraus?', zh: '电子是一个一个到达的，但仍然形成了干涉条纹。由此可以得出什么结论？', en: 'The electrons arrive one at a time, and yet interference stripes appear. What follows from this?' },
          options: [{ de: 'Jedes einzelne Elektron verhält sich auf dem Weg wie eine Welle, die durch beide Spalte geht.', zh: '每一个电子在途中都表现得像一列通过两条缝的波。', en: 'Each single electron behaves on its way like a wave that goes through both slits.' }, { de: 'Die Elektronen stoßen sich gegenseitig an.', zh: '电子之间相互碰撞。', en: 'The electrons bump into each other.' }, { de: 'Der Schirm ist ungleichmäßig empfindlich.', zh: '屏幕各处的灵敏度不均匀。', en: 'The screen is unevenly sensitive.' }],
          answer: 0,
          explain: { de: 'Weil immer nur ein Elektron unterwegs ist, kann es nicht mit anderen zusammenstoßen. Die Streifen entstehen, weil jedes Elektron auf dem Weg als Welle durch beide Spalte geht und mit sich selbst interferiert. Erst am Schirm wird es als Punkt registriert.', zh: '因为每次只有一个电子在飞行，它不可能和别的电子相撞。条纹的产生是因为每个电子在途中都像波一样同时穿过两条缝，并与自身发生干涉。直到落到屏上，它才被记录为一个点。', en: 'Because only one electron is on its way at a time, it cannot collide with others. The stripes appear because each electron passes through both slits as a wave on its way and interferes with itself. Only at the screen is it registered as a dot.' }
        },
        {
          q: { de: 'Was passiert mit dem Interferenzmuster, wenn man misst, durch welchen Spalt jedes Elektron fliegt?', zh: '如果测量每个电子通过的是哪条缝，干涉图样会怎样？', en: 'What happens to the interference pattern if you measure which slit each electron flies through?' },
          options: [{ de: 'Es verschwindet.', zh: '消失。', en: 'It disappears.' }, { de: 'Es bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }, { de: 'Es wird doppelt so hell.', zh: '亮度加倍。', en: 'It becomes twice as bright.' }],
          answer: 0,
          explain: { de: 'Sobald man weiß, durch welchen Spalt ein Elektron ging, gibt es keine Interferenz mehr: Übrig bleibt ein breiter Buckel ohne Streifen. Die Messung verändert den Zustand.', zh: '一旦知道电子是从哪条缝通过的，就不再有干涉：只剩下一个没有条纹的宽峰。测量改变了状态。', en: 'As soon as you know which slit an electron went through, there is no more interference: only a broad hump without stripes is left. The measurement changes the state.' }
        }
      ]
    }
  ]
});
