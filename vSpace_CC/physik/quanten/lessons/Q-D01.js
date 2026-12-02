/* Q-D01 · Photonen / 光子 / Photons */
Lab.lesson({
  id: 'Q-D01',
  requires: ['../optik/sims/photo.js', { src: '../optik/sims/photo3d.js', module: true }],
  sim: () => Sims.photo3d({ mode: 'count', modes: ['count'] }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'count', modes: ['count'], k: 1, records: [], locked: ['k', 'gate', 'record'] },
      text: {
        de: 'Der Photoeffekt hat gezeigt: Licht gibt seine Energie nur in Portionen ab. Eine solche Portion heißt [[photon]]. Ein Photon des Lichts mit der Frequenz f trägt die Energie\n\n<span class="formula">E = h · f = h · c / λ     h = 6,63 · 10⁻³⁴ J·s</span>\n\nGrünes Licht (546 nm): E = 3,6 · 10⁻¹⁹ J = 2,27 eV.\n\nIn dem lichtdichten Kasten fällt sehr schwaches grünes Licht auf einen Photonendetektor (einen Photomultiplier). Er gibt bei jedem Photon, das er registriert, einen kurzen Impuls ab: Die LED am Zähler blinkt, rechts erscheint ein Strich.',
        zh: '光电效应表明：光只能一份一份地传递能量。这样的一份叫做[[photon]]。频率为 f 的光的一个光子携带的能量为\n\n<span class="formula">E = h · f = h · c / λ     h = 6.63 × 10⁻³⁴ J·s</span>\n\n绿光（546 nm）：E = 3.6 × 10⁻¹⁹ J = 2.27 eV。\n\n在不透光的箱子里，非常微弱的绿光照射到一个光子探测器（光电倍增管）上。它每探测到一个光子，就发出一个短脉冲：计数器上的 LED 闪一下，右边出现一条竖线。',
        en: 'The photoelectric effect has shown: light gives off its energy only in portions. Such a portion is called a [[photon]]. A photon of light with the frequency f carries the energy\n\n<span class="formula">E = h · f = h · c / λ     h = 6.63 × 10⁻³⁴ J·s</span>\n\nGreen light (546 nm): E = 3.6 × 10⁻¹⁹ J = 2.27 eV.\n\nInside the light-tight box, very weak green light falls on a photon detector (a photomultiplier). For every photon it detects, it gives a short pulse: the LED on the counter flashes, and a tick appears on the right.'
      }
    },
    {
      type: 'task',
      sim: { cols: ['k', 'N'], locked: ['k'] },
      text: {
        de: 'Beobachte die Striche eine Weile. Starte dann eine Zählung über 10 Sekunden und trage das Ergebnis ein.',
        zh: '先观察一会儿这些竖线。然后开始 10 秒的计数，并记录结果。',
        en: 'Watch the ticks for a while. Then start a 10-second count and record the result.'
      },
      goal: s => s.records.some(r => r.mode === 'count' && r.k === 1),
      done: {
        de: 'Ungefähr 400 Photonen in 10 s – aber die Striche kommen nicht gleichmäßig. Wann das nächste Photon registriert wird, lässt sich nicht vorhersagen; man kann nur die **mittlere Rate** angeben (hier 40 pro Sekunde). Zählt man noch einmal, erhält man eine etwas andere Zahl.',
        zh: '10 s 内大约 400 个光子——但这些竖线并不是均匀出现的。下一个光子什么时候被探测到，是无法预言的；只能给出**平均计数率**（这里是每秒 40 个）。再数一次，得到的数会稍有不同。',
        en: 'About 400 photons in 10 s – but the ticks do not come evenly. When the next photon will be detected cannot be predicted; you can only give the **average rate** (here 40 per second). If you count again, you get a slightly different number.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['k', 'gate', 'record'] },
      text: {
        de: 'Jetzt wird das Licht mit grauen Filtern auf **10 %** abgeschwächt (Farbe weiterhin grün). Was ändert sich?',
        zh: '现在用灰色滤光片把光减弱到 **10 %**（颜色仍是绿色）。什么会改变？',
        en: 'Now the light is weakened to **10 %** with grey filters (still green). What changes?'
      },
      options: [
        { de: 'Es kommen weniger Photonen an; jedes hat dieselbe Energie wie vorher.', zh: '到达的光子变少了；每个光子的能量与之前相同。', en: 'Fewer photons arrive; each has the same energy as before.' },
        { de: 'Es kommen gleich viele Photonen an, aber jedes hat nur noch 10 % der Energie.', zh: '到达的光子数目相同，但每个光子只有原来能量的 10 %。', en: 'Just as many photons arrive, but each has only 10 % of the energy.' },
        { de: 'Es kommen gar keine Photonen mehr an.', zh: '再也没有光子到达了。', en: 'No photons arrive at all any more.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { cols: ['k', 'N'], locked: [] },
      text: {
        de: 'Zähle jeweils 10 s lang bei **10 %** und bei **1 %** und trage die Ergebnisse ein.',
        zh: '分别在 **10 %** 和 **1 %** 时计数 10 s，并记录结果。',
        en: 'Count for 10 s each at **10 %** and at **1 %** and record the results.'
      },
      goal: s => [0.1, 0.01].every(k => s.records.some(r => r.mode === 'count' && r.k === k)),
      done: {
        de: 'Etwa 40 und nur noch einige wenige Photonen (im Mittel 4). Schwächeres Licht bedeutet **weniger** Photonen pro Sekunde, nicht schwächere Photonen. Die Energie eines Photons hängt nur von der Farbe ab. Bei 1 % sieht man besonders deutlich: Licht kommt in einzelnen Portionen an.',
        zh: '大约 40 个，以及只有寥寥几个光子（平均 4 个）。光变弱意味着每秒的光子**更少**，而不是光子变弱。一个光子的能量只取决于光的颜色。在 1 % 时尤其清楚：光是一份一份到达的。',
        en: 'About 40, and only a handful of photons (4 on average). Weaker light means **fewer** photons per second, not weaker photons. The energy of one photon depends only on the colour. At 1 % you see it especially clearly: light arrives in single portions.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['k', 'gate', 'record'] },
      text: {
        de: 'Ein roter Laserpointer (λ = 650 nm) sendet eine Lichtleistung von 1 mW aus, also 0,001 Joule pro Sekunde. Ein Photon dieses Lichts hat die Energie 3,1 · 10⁻¹⁹ J. Wie viele Photonen sendet der Pointer pro Sekunde aus?',
        zh: '一支红色激光笔（λ = 650 nm）发出的光功率为 1 mW，即每秒 0.001 J。这种光的一个光子的能量是 3.1 × 10⁻¹⁹ J。激光笔每秒发出多少个光子？',
        en: 'A red laser pointer (λ = 650 nm) emits a light power of 1 mW, i.e. 0.001 joules per second. One photon of this light has an energy of 3.1 × 10⁻¹⁹ J. How many photons does the pointer emit per second?'
      },
      options: [
        { de: 'etwa 3 · 10¹⁵', zh: '约 3 × 10¹⁵ 个', en: 'about 3 × 10¹⁵' },
        { de: 'etwa 3 · 10⁻¹⁶', zh: '约 3 × 10⁻¹⁶ 个', en: 'about 3 × 10⁻¹⁶' },
        { de: 'etwa 1000', zh: '约 1000 个', en: 'about 1000' }
      ],
      answer: 0
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: 'N = 0,001 J/s / 3,1 · 10⁻¹⁹ J ≈ 3 · 10¹⁵ Photonen pro Sekunde. Bei so vielen Photonen merkt man von den Portionen nichts – das Licht wirkt wie ein gleichmäßiger Strom. Erst bei ganz schwachem Licht werden die einzelnen Photonen sichtbar.\n\n**Zusammenfassung**\n\n<ul><li>Licht besteht aus Photonen ([[photon]]) mit der Energie E = h · f.</li><li>Bei gleicher Farbe bestimmt die Lichtintensität, wie viele Photonen pro Sekunde ankommen – nicht, wie viel Energie ein Photon hat.</li><li>Wann ein Photon registriert wird, ist zufällig; vorhersagbar ist nur die Wahrscheinlichkeit (die mittlere Rate).</li><li>Licht zeigt Wellenverhalten (Beugung, Interferenz) **und** Teilchenverhalten (Photoeffekt, einzelne Zählimpulse).</li></ul>',
        zh: 'N = 0.001 J/s ÷ 3.1 × 10⁻¹⁹ J ≈ 每秒 3 × 10¹⁵ 个光子。光子这么多，人们根本察觉不到一份一份的能量——光就像一股连续的流。只有在非常弱的光中，单个光子才显现出来。\n\n**小结**\n\n<ul><li>光由[[photon]]组成，每个光子的能量为 E = h · f。</li><li>颜色相同时，光强决定每秒到达的光子有多少——而不是一个光子有多少能量。</li><li>光子什么时候被探测到是随机的；能预言的只有概率（平均计数率）。</li><li>光既表现出波动性（衍射、干涉），**又**表现出粒子性（光电效应、一个个计数脉冲）。</li></ul>',
        en: 'N = 0.001 J/s ÷ 3.1 × 10⁻¹⁹ J ≈ 3 × 10¹⁵ photons per second. With so many photons you notice nothing of the portions – the light seems like a smooth stream. Only in very weak light do the single photons become visible.\n\n**Summary**\n\n<ul><li>Light consists of photons ([[photon]]) with the energy E = h · f.</li><li>For one colour, the light intensity determines how many photons arrive per second – not how much energy one photon has.</li><li>When a photon is detected is random; only the probability (the average rate) can be predicted.</li><li>Light shows wave behaviour (diffraction, interference) **and** particle behaviour (photoelectric effect, single counts).</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Welches Photon hat die größere Energie?', zh: '哪种光子的能量更大？', en: 'Which photon has more energy?' },
          options: [{ de: 'ein Photon von violettem Licht (400 nm)', zh: '紫光（400 nm）的光子', en: 'a photon of violet light (400 nm)' }, { de: 'ein Photon von rotem Licht (700 nm)', zh: '红光（700 nm）的光子', en: 'a photon of red light (700 nm)' }, { de: 'Beide haben gleich viel Energie.', zh: '两者能量相同。', en: 'Both have the same energy.' }],
          answer: 0,
          explain: { de: 'E = h · c / λ: kürzere Wellenlänge, größere Energie.', zh: 'E = h · c / λ：波长越短，能量越大。', en: 'E = h · c / λ: shorter wavelength, more energy.' }
        },
        {
          q: { de: 'Wie groß ist die Energie eines Photons mit der Frequenz 5 · 10¹⁴ Hz?', zh: '频率为 5 × 10¹⁴ Hz 的光子的能量是多少？', en: 'What is the energy of a photon with the frequency 5 × 10¹⁴ Hz?' },
          options: [{ de: 'etwa 3,3 · 10⁻¹⁹ J', zh: '约 3.3 × 10⁻¹⁹ J', en: 'about 3.3 × 10⁻¹⁹ J' }, { de: 'etwa 3,3 · 10⁻⁴⁸ J', zh: '约 3.3 × 10⁻⁴⁸ J', en: 'about 3.3 × 10⁻⁴⁸ J' }, { de: 'etwa 7,5 · 10¹⁹ J', zh: '约 7.5 × 10¹⁹ J', en: 'about 7.5 × 10¹⁹ J' }],
          answer: 0,
          explain: { de: 'E = h · f = 6,63 · 10⁻³⁴ J·s · 5 · 10¹⁴ Hz ≈ 3,3 · 10⁻¹⁹ J.', zh: 'E = h · f = 6.63 × 10⁻³⁴ J·s × 5 × 10¹⁴ Hz ≈ 3.3 × 10⁻¹⁹ J。', en: 'E = h · f = 6.63 × 10⁻³⁴ J·s × 5 × 10¹⁴ Hz ≈ 3.3 × 10⁻¹⁹ J.' }
        },
        {
          q: { de: 'Ein Detektor zählt bei sehr schwachem Licht im Mittel 4 Photonen pro Sekunde. Was kann man über die nächste Sekunde sicher sagen?', zh: '在非常弱的光照下，探测器平均每秒数到 4 个光子。关于下一秒，可以肯定地说什么？', en: 'In very weak light a detector counts 4 photons per second on average. What can you say for certain about the next second?' },
          options: [{ de: 'Nur, dass im Mittel 4 kommen – die genaue Zahl ist zufällig.', zh: '只能说平均来 4 个——确切的数目是随机的。', en: 'Only that 4 come on average – the exact number is random.' }, { de: 'Es kommen genau 4 Photonen.', zh: '正好来 4 个光子。', en: 'Exactly 4 photons come.' }, { de: 'Es kommen genau 4 Photonen, in gleichen Abständen.', zh: '正好来 4 个光子，而且间隔相等。', en: 'Exactly 4 photons come, evenly spaced.' }],
          answer: 0,
          explain: { de: 'Die Photonen kommen zufällig an. Man kennt nur die mittlere Rate; in einer bestimmten Sekunde können es auch 2 oder 7 sein, und die Abstände sind unregelmäßig.', zh: '光子到达是随机的。我们只知道平均速率；在某一秒里也可能是 2 个或 7 个，时间间隔也不规则。', en: 'The photons arrive at random. Only the mean rate is known; in a particular second there may also be 2 or 7, and the gaps are irregular.' }
        }
      ]
    }
  ]
});
