/* W-B01 · Das Teilchenmodell / 粒子模型 / The particle model */
Lab.lesson({
  id: 'W-B01',
  requires: ['sims/particles.js', { src: 'sims/particles3d.js', module: true }],
  sim: () => Sims.particles3d({ mode: 'diffuse' }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'diffuse', reset: true, locked: ['mode', 'run', 'reset'] },
      text: {
        de: 'Alle Stoffe bestehen aus unvorstellbar kleinen **Teilchen** (Atomen und Molekülen). Ein Wassertropfen enthält etwa 1,7 Trilliarden davon – sehen kann man sie nicht, nicht einmal mit dem besten Lichtmikroskop.\n\nDas [[teilchenmodell]] sagt außerdem: Die Teilchen sind **ständig in Bewegung**. Wie kann man das nachweisen, ohne sie zu sehen?\n\nIn zwei Bechern steht Wasser, links kaltes (10 °C), rechts heißes (70 °C). In beide kommt ein Tropfen Tinte.',
        zh: '所有物质都是由极其微小的**粒子**（原子和分子）组成的。一滴水中大约有 1.7 × 10²¹ 个水分子——我们看不到它们，即使用最好的光学显微镜也看不到。\n\n[[teilchenmodell]]还认为：粒子在**不停地运动**。看不见它们，怎样证明这一点呢？\n\n两个烧杯里装着水，左边是冷水（10 °C），右边是热水（70 °C）。各滴入一滴墨水。',
        en: 'All substances are made of unimaginably small **particles** (atoms and molecules). A drop of water contains about 1.7 sextillion of them – you cannot see them, not even with the best light microscope.\n\nThe [[teilchenmodell]] also says: the particles are **always moving**. How can you show that without seeing them?\n\nTwo beakers hold water, cold (10 °C) on the left, hot (70 °C) on the right. A drop of ink goes into each.'
      }
    },
    {
      type: 'predict',
      text: {
        de: 'Niemand rührt um. In welchem Becher verteilt sich die Tinte schneller?',
        zh: '没有人搅拌。墨水在哪个烧杯里散开得更快？',
        en: 'Nobody stirs. In which beaker does the ink spread faster?'
      },
      options: [
        { de: 'Im heißen Wasser', zh: '热水中', en: 'In the hot water' },
        { de: 'Im kalten Wasser', zh: '冷水中', en: 'In the cold water' },
        { de: 'Ohne Umrühren verteilt sie sich gar nicht.', zh: '不搅拌就根本不会散开。', en: 'Without stirring it does not spread at all.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode'] },
      text: {
        de: 'Starte den Versuch und beobachte mindestens **2 Minuten** lang (der Zeitraffer läuft 6-mal schneller).',
        zh: '开始实验，至少观察 **2 分钟**（快进速度是实际的 6 倍）。',
        en: 'Start the experiment and watch for at least **2 minutes** (the time-lapse runs 6 times faster).'
      },
      goal: s => s.mode === 'diffuse' && s.t >= 120,
      done: {
        de: 'Nach 2 Minuten hat sich die Tinte im kalten Wasser etwa 1,5 cm weit ausgebreitet, im heißen schon rund 3 cm. Die Tinte verteilt sich **von selbst** – das heißt [[diffusion]]. Die Wasserteilchen stoßen die Tintenteilchen ständig an; im heißen Wasser bewegen sie sich schneller.',
        zh: '2 分钟后，冷水中的墨水大约扩散了 1.5 cm，热水中已经扩散了大约 3 cm。墨水**自己**散开了——这叫做[[diffusion]]。水分子不停地撞击墨水粒子；热水中的分子运动得更快。',
        en: 'After 2 minutes the ink in the cold water has spread about 1.5 cm, in the hot water already about 3 cm. The ink spreads **by itself** – this is called [[diffusion]]. The water particles keep bumping into the ink particles; in hot water they move faster.'
      }
    },
    {
      type: 'task',
      sim: { mode: 'brown', tempB: 10, molecules: false, locked: ['mode'] },
      text: {
        de: 'Ein Blick durchs Mikroskop: Ein winziges Körnchen aus dem Inneren eines Pollenkorns schwimmt in Wasser. Starte und beobachte es. Stelle dann **70 °C** ein und beobachte mindestens 15 Sekunden. Mit dem Schalter kannst du die (in Wirklichkeit unsichtbaren) Wasserteilchen einblenden.',
        zh: '用显微镜观察：一颗从花粉粒里释放出来的微小颗粒浮在水中。开始并观察它。然后调到 **70 °C**，至少观察 15 秒。打开开关，可以显示水分子（实际上是看不见的）。',
        en: 'A look through the microscope: a tiny particle from inside a pollen grain floats in water. Start and watch it. Then set **70 °C** and watch for at least 15 seconds. The switch shows the water particles (invisible in reality).'
      },
      goal: s => s.mode === 'brown' && s.tempB === 70 && s.t >= 15,
      done: {
        de: 'Das Körnchen zittert unregelmäßig hin und her, im heißen Wasser heftiger. Robert Brown sah das 1827 zum ersten Mal ([[brownsche_bewegung]]). Erklärt hat es Albert Einstein 1905: Das Korn wird von allen Seiten von den unsichtbaren Wasserteilchen angestoßen – mal mehr von links, mal mehr von rechts.',
        zh: '这颗微粒不规则地来回颤动，在热水中更剧烈。罗伯特·布朗在 1827 年第一次看到这种现象（[[brownsche_bewegung]]）。爱因斯坦在 1905 年解释了它：微粒从各个方向受到看不见的水分子的撞击——有时左边撞得多，有时右边撞得多。',
        en: 'The particle jiggles irregularly to and fro, more violently in hot water. Robert Brown first saw this in 1827 ([[brownsche_bewegung]]). Albert Einstein explained it in 1905: the grain is bumped from all sides by the invisible water particles – sometimes more from the left, sometimes more from the right.'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode'] },
      text: {
        de: '**Das Teilchenmodell**\n\n<ul><li>Alle Stoffe bestehen aus kleinsten Teilchen. Teilchen eines Stoffes sind gleich, verschiedene Stoffe haben verschiedene Teilchen.</li><li>Zwischen den Teilchen ist leerer Raum.</li><li>Die Teilchen bewegen sich ständig. **Je höher die Temperatur, desto schneller.** Die Temperatur ist ein Maß für die Bewegung der Teilchen.</li><li>Zwischen den Teilchen wirken Anziehungskräfte – stark in festen Stoffen, schwächer in Flüssigkeiten, fast keine in Gasen.</li></ul>\n\nEin weiterer Hinweis: Mischt man 50 ml Alkohol mit 50 ml Wasser, erhält man nur etwa 96 ml. Die kleineren Teilchen schlüpfen in die Lücken zwischen den größeren.',
        zh: '**粒子模型**\n\n<ul><li>所有物质都由极小的粒子组成。同一种物质的粒子相同，不同物质的粒子不同。</li><li>粒子之间有空隙。</li><li>粒子在不停地运动。**温度越高，运动越快。**温度是粒子运动剧烈程度的量度。</li><li>粒子之间存在引力——固体中很强，液体中较弱，气体中几乎没有。</li></ul>\n\n另一个证据：50 ml 酒精和 50 ml 水混合，总体积只有大约 96 ml。较小的粒子钻进了较大粒子之间的空隙。',
        en: '**The particle model**\n\n<ul><li>All substances consist of tiny particles. The particles of one substance are the same; different substances have different particles.</li><li>Between the particles there is empty space.</li><li>The particles are always moving. **The higher the temperature, the faster.** Temperature is a measure of the particles\' motion.</li><li>Attractive forces act between the particles – strong in solids, weaker in liquids, almost none in gases.</li></ul>\n\nAnother clue: mixing 50 ml of alcohol with 50 ml of water gives only about 96 ml. The smaller particles slip into the gaps between the larger ones.'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[teilchenmodell]]: Stoffe bestehen aus kleinsten Teilchen, die sich ständig bewegen.</li><li>[[diffusion]]: Stoffe vermischen sich von selbst, in warmen Stoffen schneller.</li><li>[[brownsche_bewegung]]: Sichtbare Körnchen zittern durch die Stöße unsichtbarer Teilchen.</li><li>Höhere Temperatur bedeutet schnellere Teilchen.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[teilchenmodell]]：物质由极小的粒子组成，粒子不停地运动。</li><li>[[diffusion]]：不同物质会自己混合在一起，温度越高越快。</li><li>[[brownsche_bewegung]]：看得见的小颗粒受到看不见的粒子撞击而颤动。</li><li>温度越高，粒子运动越快。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[teilchenmodell]]: substances consist of tiny particles that are always moving.</li><li>[[diffusion]]: substances mix by themselves, faster when warm.</li><li>[[brownsche_bewegung]]: visible grains jiggle because invisible particles bump into them.</li><li>Higher temperature means faster particles.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Warum riecht man Parfüm nach kurzer Zeit im ganzen Zimmer?', zh: '为什么香水的气味很快就充满整个房间？', en: 'Why can you soon smell perfume all over the room?' },
          options: [{ de: 'Die Duftteilchen bewegen sich und verteilen sich durch Diffusion.', zh: '香味粒子在运动，通过扩散散布开来。', en: 'The scent particles move and spread out by diffusion.' }, { de: 'Der Duft ist schwerer als Luft.', zh: '香味比空气重。', en: 'The scent is heavier than air.' }, { de: 'Das Parfüm verdampft nicht.', zh: '香水不会汽化。', en: 'The perfume does not evaporate.' }],
          answer: 0,
          explain: { de: 'Das Parfüm verdunstet, und seine Duftteilchen werden von den sich ständig bewegenden Luftteilchen hin und her gestoßen. So verteilen sie sich von selbst im ganzen Raum: Diffusion.', zh: '香水挥发后，香味粒子被不停运动的空气粒子撞来撞去。这样它们会自动分布到整个房间：这就是扩散。', en: 'The perfume evaporates, and its scent particles are knocked back and forth by the constantly moving air particles. So they spread through the whole room by themselves: diffusion.' }
        },
        {
          q: { de: 'Was bedeutet es im Teilchenmodell, wenn ein Stoff wärmer wird?', zh: '用粒子模型解释，物质变热意味着什么？', en: 'In the particle model, what does it mean when a substance gets warmer?' },
          options: [{ de: 'Seine Teilchen bewegen sich schneller.', zh: '它的粒子运动得更快。', en: 'Its particles move faster.' }, { de: 'Seine Teilchen werden größer.', zh: '它的粒子变大了。', en: 'Its particles get bigger.' }, { de: 'Es kommen neue Teilchen dazu.', zh: '增加了新的粒子。', en: 'New particles are added.' }],
          answer: 0,
          explain: { de: 'Temperatur ist ein Maß für die Bewegung der Teilchen: Je wärmer, desto schneller bewegen sie sich. Größer werden die Teilchen nicht, und es kommen keine neuen dazu – sie brauchen nur etwas mehr Platz.', zh: '温度是粒子运动剧烈程度的量度：温度越高，粒子运动越快。粒子本身不会变大，也不会多出新的粒子——它们只是需要多一点空间。', en: 'Temperature is a measure of how the particles move: the warmer, the faster they move. The particles do not get bigger, and no new ones are added – they just need a little more room.' }
        },
        {
          q: { de: 'Wer erklärte die brownsche Bewegung mit Teilchenstößen?', zh: '谁用粒子的撞击解释了布朗运动？', en: 'Who explained Brownian motion with particle collisions?' },
          options: [{ de: 'Albert Einstein', zh: '爱因斯坦', en: 'Albert Einstein' }, { de: 'Isaac Newton', zh: '牛顿', en: 'Isaac Newton' }, { de: 'Robert Brown selbst', zh: '布朗本人', en: 'Robert Brown himself' }],
          answer: 0,
          explain: { de: 'Robert Brown beobachtete das Zittern 1827, konnte es aber nicht erklären. Albert Einstein deutete es 1905: Das Körnchen wird von den unsichtbaren Wasserteilchen von allen Seiten unregelmäßig angestoßen.', zh: '罗伯特·布朗在 1827 年观察到这种颤动，但无法解释。爱因斯坦在 1905 年给出了解释：微粒被看不见的水分子从四面八方不规则地撞击。', en: 'Robert Brown observed the jiggling in 1827 but could not explain it. Albert Einstein explained it in 1905: the particle is knocked irregularly from all sides by the invisible water particles.' }
        }
      ]
    }
  ]
});
