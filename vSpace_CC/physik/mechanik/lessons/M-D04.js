/* M-D04 · Gravitation / 万有引力 / Gravitation */
Lab.lesson({
  id: 'M-D04',
  requires: ['sims/orbit.js', { src: 'sims/orbit3d.js', module: true }],
  sim: () => Sims.orbit3d({ mode: 'cannon', r0: 1, v0: 5 }),
  steps: [
    {
      type: 'explain',
      sim: { mode: 'cannon', r0: 1, v0: 5, rs: [1, 2, 4, 6.6, 60], speed: 1, reset: true, records: [], cols: ['r0', 'g0', 'gr2'], locked: ['mode', 'r0', 'v0', 'speed', 'fire', 'record'] },
      text: {
        de: 'Ein Apfel fällt vom Baum, der Mond kreist um die Erde. Isaac Newton erkannte: Beides hat **dieselbe Ursache** – die [[gravitation]]. Jeder Körper zieht jeden anderen an.\n\nIm Bild steht eine Kanone auf einem sehr hohen Berg (Luftwiderstand lassen wir weg). Zuerst untersuchen wir, wie stark die Erde einen 1-kg-Körper anzieht, wenn er **weiter weg** ist. r₀ ist der Abstand vom **Erdmittelpunkt**, gemessen in Erdradien R (1 R = 6371 km).',
        zh: '苹果从树上落下，月球绕着地球转。牛顿认识到：两者的**原因相同**——[[gravitation]]。任何两个物体之间都相互吸引。\n\n画面中，一门大炮架在一座非常高的山上（不考虑空气阻力）。我们先研究：当一个 1 kg 的物体离地球**更远**时，地球对它的引力有多大。r₀ 是到**地心**的距离，用地球半径 R 作单位（1 R = 6371 km）。',
        en: 'An apple falls from a tree, the Moon circles the Earth. Isaac Newton realised: both have **the same cause** – [[gravitation]]. Every body attracts every other body.\n\nIn the picture a cannon stands on a very high mountain (we leave out air resistance). First we investigate how strongly the Earth pulls on a 1 kg body when it is **further away**. r₀ is the distance from the **centre of the Earth**, measured in Earth radii R (1 R = 6371 km).'
      }
    },
    {
      type: 'task',
      sim: { rs: [1, 2, 4], locked: ['mode', 'v0', 'speed', 'fire'] },
      text: {
        de: 'Stelle nacheinander **r₀ = 1 R, 2 R und 4 R** ein und trage jedes Mal die Gewichtskraft auf 1 kg ein.',
        zh: '依次选择 **r₀ = 1 R、2 R 和 4 R**，每次都记录 1 kg 物体受到的重力。',
        en: 'Set **r₀ = 1 R, 2 R and 4 R** in turn and record the weight of 1 kg each time.'
      },
      goal: s => [1, 2, 4].every(r => s.records.some(x => x.r0 === r)),
      done: {
        de: '1 R: **9,82 N**, 2 R: **2,46 N**, 4 R: **0,61 N**. Doppelter Abstand – ein Viertel der Kraft, vierfacher Abstand – ein Sechzehntel. Die letzte Zeile zeigt: g · r² ist immer gleich. Also **F ~ 1 / r²**.',
        zh: '1 R：**9.82 N**，2 R：**2.46 N**，4 R：**0.61 N**。距离加倍，引力变为四分之一；距离变为四倍，引力变为十六分之一。最后一行表明：g · r² 始终相同。所以 **F ∝ 1 / r²**。',
        en: '1 R: **9.82 N**, 2 R: **2.46 N**, 4 R: **0.61 N**. Twice the distance – a quarter of the force; four times the distance – a sixteenth. The last row shows that g · r² is always the same. So **F ∝ 1 / r²**.'
      }
    },
    {
      type: 'predict',
      sim: { locked: ['mode', 'r0', 'v0', 'speed', 'fire', 'record'] },
      text: {
        de: 'Der Mond ist etwa **60 R** von der Erde entfernt. Mit welcher Kraft würde die Erde dort an 1 kg ziehen?',
        zh: '月球离地球大约 **60 R**。地球在那里对 1 kg 物体的引力有多大？',
        en: 'The Moon is about **60 R** from the Earth. With what force would the Earth pull on 1 kg there?'
      },
      options: [
        { de: 'etwa 0,0027 N (1/3600 von 9,82 N)', zh: '大约 0.0027 N（9.82 N 的 1/3600）', en: 'about 0.0027 N (1/3600 of 9.82 N)' },
        { de: 'etwa 0,16 N (1/60 von 9,82 N)', zh: '大约 0.16 N（9.82 N 的 1/60）', en: 'about 0.16 N (1/60 of 9.82 N)' },
        { de: 'gar keine – so weit reicht die Schwerkraft nicht', zh: '没有——引力达不到那么远', en: 'none at all – gravity does not reach that far' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { rs: [1, 2, 4, 60], locked: ['mode', 'v0', 'speed', 'fire'] },
      text: {
        de: 'Stelle **r₀ = 60 R** ein (dort ist der Mond) und trage den Wert ein.',
        zh: '选择 **r₀ = 60 R**（月球所在的地方），并记录数据。',
        en: 'Set **r₀ = 60 R** (where the Moon is) and record the value.'
      },
      goal: s => s.records.some(x => x.r0 === 60),
      done: {
        de: '**0,0027 N** pro kg. Newton prüfte: Genau diese Beschleunigung braucht der Mond, um in 27,3 Tagen auf seiner Kreisbahn mit r = 384 000 km zu bleiben: a = 4π² r / T² = 0,0027 m/s². Der Apfel und der Mond gehorchen demselben Gesetz!',
        zh: '每千克 **0.0027 N**。牛顿检验过：月球要在 27.3 天内沿半径 r = 384 000 km 的圆轨道运动，正好需要这么大的加速度：a = 4π² r / T² = 0.0027 m/s²。苹果和月球遵循同一个规律！',
        en: '**0.0027 N** per kg. Newton checked: this is exactly the acceleration the Moon needs to stay on its circular path with r = 384,000 km in 27.3 days: a = 4π² r / T² = 0.0027 m/s². The apple and the Moon obey the same law!'
      }
    },
    {
      type: 'explain',
      sim: { locked: ['mode', 'r0', 'v0', 'speed', 'fire', 'record'] },
      text: {
        de: 'Newtons [[gravitationsgesetz]]: Zwei Massen m₁ und m₂ im Abstand r ziehen sich an mit\n\n<span class="formula">F = G · m₁ · m₂ / r²</span>\n\nDie [[gravitationskonstante]] G = 6,674 · 10⁻¹¹ N·m²/kg² ist winzig – deshalb merkt man die Anziehung zwischen Alltagsgegenständen nicht. Henry Cavendish hat sie 1798 mit einer empfindlichen **Drehwaage** gemessen: Bleikugeln zogen kleine Kugeln an einem dünnen Draht ein wenig zur Seite.\n\nMit G kann man die Erde „wiegen“: Aus g = G · M / R² folgt M = g · R² / G = 6,0 · 10²⁴ kg.',
        zh: '牛顿的[[gravitationsgesetz]]：相距 r 的两个质量 m₁ 和 m₂ 相互吸引，引力为\n\n<span class="formula">F = G · m₁ · m₂ / r²</span>\n\n[[gravitationskonstante]] G = 6.674 × 10⁻¹¹ N·m²/kg² 非常小——所以我们感觉不到日常物体之间的引力。卡文迪许在 1798 年用灵敏的**扭秤**测出了它：大铅球把悬挂在细丝上的小球吸引得稍稍偏转。\n\n知道了 G，就可以“称量”地球：由 g = G · M / R² 得到 M = g · R² / G = 6.0 × 10²⁴ kg。',
        en: 'Newton\'s [[gravitationsgesetz]]: two masses m₁ and m₂ a distance r apart attract each other with\n\n<span class="formula">F = G · m₁ · m₂ / r²</span>\n\nThe [[gravitationskonstante]] G = 6.674 × 10⁻¹¹ N·m²/kg² is tiny – that is why you do not notice the attraction between everyday objects. Henry Cavendish measured it in 1798 with a sensitive **torsion balance**: lead balls pulled small balls on a thin wire slightly sideways.\n\nWith G you can "weigh" the Earth: from g = G · M / R² it follows that M = g · R² / G = 6.0 × 10²⁴ kg.'
      }
    },
    {
      type: 'predict',
      sim: { r0: 1, v0: 6, rs: [1], records: [], cols: ['r0', 'v0', 'Tm'], locked: ['mode', 'r0', 'v0', 'speed', 'fire', 'record'] },
      text: {
        de: 'Nun zu **Newtons Kanone**: Sie schießt waagerecht vom Berg (r₀ = 1 R). Je schneller die Kugel, desto weiter fliegt sie. Newton behauptete: Bei einer bestimmten Geschwindigkeit (etwa 8 km/s) kommt die Kugel **nicht mehr herunter, sondern fliegt um die ganze Erde herum** und kommt von hinten wieder am Berg an. Wie ist das möglich?',
        zh: '现在来看**牛顿大炮**：大炮从山顶（r₀ = 1 R）水平发射。炮弹越快，飞得越远。牛顿断言：当速度达到某个值（约 8 km/s）时，炮弹**不再落回地面，而是绕整个地球飞一圈**，从后面回到山顶。这怎么可能呢？',
        en: 'Now for **Newton\'s cannon**: it fires horizontally from the mountain (r₀ = 1 R). The faster the ball, the further it flies. Newton claimed: at a certain speed (about 8 km/s) the ball **no longer comes down but flies all the way round the Earth** and arrives back at the mountain from behind. How is that possible?'
      },
      options: [
        { de: 'Sie fällt zwar ständig, aber die gekrümmte Erde „fällt“ unter ihr genauso schnell weg – deshalb umkreist sie die Erde.', zh: '它一直在下落，但地球表面是弯曲的，地面也以同样的程度“下降”——所以它绕着地球转。', en: 'It keeps falling, but the curved Earth "falls away" beneath it just as fast – so it circles the Earth.' },
        { de: 'Bei dieser Geschwindigkeit wirkt die Schwerkraft nicht mehr auf die Kugel.', zh: '在这个速度下，重力不再作用在炮弹上。', en: 'At this speed gravity no longer acts on the ball.' },
        { de: 'Das ist unmöglich – eine Kugel fällt immer irgendwo herunter.', zh: '这不可能——炮弹总会在某个地方落下来。', en: 'That is impossible – a ball always comes down somewhere.' }
      ],
      answer: 0
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'r0', 'speed'] },
      text: {
        de: 'Schieße mit **6 km/s** ab. Erhöhe dann v₀ schrittweise und finde die kleinste Geschwindigkeit, bei der die Kugel **nicht mehr herunterfällt**, sondern die Erde umrundet. Trage diesen Schuss ein.',
        zh: '先以 **6 km/s** 发射。然后逐步增大 v₀，找出炮弹**不再落回地面**、而是绕地球运行的最小速度。记录这次发射。',
        en: 'Fire at **6 km/s**. Then raise v₀ step by step and find the smallest speed at which the ball **no longer comes down** but goes round the Earth. Record that shot.'
      },
      goal: s => s.records.some(x => x.r0 === 1 && x.Tm != null && x.v0 < 9),
      done: {
        de: 'Ab **8,0 km/s** kommt die Kugel nicht mehr herunter; nach 87 Minuten ist sie wieder am Berg. Auf einer genauen Kreisbahn direkt über dem Boden wären es **7,9 km/s** – die [[kreisbahngeschwindigkeit]]. Dort liefert die Gravitation genau die nötige Zentripetalkraft: m · v² / r = G · m · M / r², also **v = √(G · M / r)**.',
        zh: '从 **8.0 km/s** 起炮弹就不再落下来；87 分钟后它又回到山顶。紧贴地面的圆轨道所需的速度是 **7.9 km/s**——这就是[[kreisbahngeschwindigkeit]]。这时万有引力正好提供所需的向心力：m · v² / r = G · m · M / r²，所以 **v = √(G · M / r)**。',
        en: 'From **8.0 km/s** on the ball no longer comes down; after 87 minutes it is back at the mountain. For an exact circular orbit just above the ground it would be **7.9 km/s** – the [[kreisbahngeschwindigkeit]]. There gravity supplies exactly the centripetal force needed: m · v² / r = G · m · M / r², so **v = √(G · M / r)**.'
      }
    },
    {
      type: 'task',
      sim: { locked: ['mode', 'r0', 'speed'] },
      text: {
        de: 'Und noch schneller? Probiere **10 km/s** und dann **11,2 km/s** oder mehr.',
        zh: '再快一些呢？试试 **10 km/s**，再试试 **11.2 km/s** 或更快。',
        en: 'And even faster? Try **10 km/s** and then **11.2 km/s** or more.'
      },
      goal: s => s.r0 === 1 && s.status === 'escape',
      done: {
        de: 'Mit 10 km/s fliegt die Kugel auf einer langgestreckten **Ellipse** bis fast 4 R hinaus und kommt nach 5,5 Stunden zurück. Ab **11,2 km/s** – der [[fluchtgeschwindigkeit]] – kehrt sie nie mehr zurück: Die Gravitation wird mit der Entfernung so schnell schwächer, dass sie die Kugel nicht mehr aufhalten kann.',
        zh: '以 10 km/s 发射时，炮弹沿着一个细长的**椭圆**飞到将近 4 R 远，5.5 小时后回来。从 **11.2 km/s**——[[fluchtgeschwindigkeit]]——起，它再也不会回来：万有引力随距离减弱得很快，再也拉不住它了。',
        en: 'At 10 km/s the ball flies out on a long **ellipse** to almost 4 R and comes back after 5.5 hours. From **11.2 km/s** – the [[fluchtgeschwindigkeit]] – it never returns: gravity weakens so quickly with distance that it can no longer hold the ball back.'
      }
    },
    {
      type: 'explain',
      sim: { r0: 6.6, v0: 3.1, rs: [1, 2, 4, 6.6, 60], speed: 2, locked: ['mode', 'record'] },
      text: {
        de: 'Ein [[satellit]] fliegt nach demselben Prinzip – er fällt ständig um die Erde herum. Je weiter außen, desto langsamer und desto länger die Umlaufzeit:\n\n<ul><li>Die ISS in 400 km Höhe: 7,7 km/s, ein Umlauf in 92 Minuten.</li><li>In 6,6 R (36 000 km über dem Boden) braucht ein Satellit genau einen Tag. Er steht scheinbar still über einem Punkt am Äquator: ein [[geostationaer]], z. B. für Fernsehen und Wetterbilder.</li><li>Der Mond in 60 R: 1,0 km/s, 27,3 Tage.</li></ul>\n\nEingestellt sind 6,6 R und 3,1 km/s – schieße ab und miss die Umlaufzeit. (Genau auf der Kreisbahn wären es 3,08 km/s; mit 3,1 km/s wird die Bahn eine leichte Ellipse und dauert etwa 24,3 h.)',
        zh: '[[satellit]]的道理也一样——它一直在绕着地球“下落”。轨道越高，速度越小，周期越长：\n\n<ul><li>400 km 高的国际空间站：7.7 km/s，92 分钟绕一圈。</li><li>在 6.6 R（离地面 36 000 km）处，卫星正好一天绕一圈。它好像静止在赤道上某一点的上空：这就是[[geostationaer]]，例如用于电视和气象云图。</li><li>60 R 处的月球：1.0 km/s，27.3 天。</li></ul>\n\n现在设置的是 6.6 R 和 3.1 km/s——发射并测量周期吧。（精确的圆轨道需要 3.08 km/s；以 3.1 km/s 发射时轨道是略扁的椭圆，周期约 24.3 h。）',
        en: 'A [[satellit]] works the same way – it keeps falling around the Earth. The further out, the slower they are and the longer the period:\n\n<ul><li>The ISS at 400 km altitude: 7.7 km/s, one orbit in 92 minutes.</li><li>At 6.6 R (36,000 km above the ground) a satellite needs exactly one day. It seems to stand still above one point on the equator: a [[geostationaer]], e.g. for TV and weather pictures.</li><li>The Moon at 60 R: 1.0 km/s, 27.3 days.</li></ul>\n\n6.6 R and 3.1 km/s are set – fire and measure the period. (An exact circle would need 3.08 km/s; with 3.1 km/s the orbit is a slight ellipse and takes about 24.3 h.)'
      }
    },
    {
      type: 'explain',
      sim: { locked: [] },
      text: {
        de: '**Zusammenfassung**\n\n<ul><li>[[gravitation]]: Alle Massen ziehen sich an. [[gravitationsgesetz]]: **F = G · m₁ · m₂ / r²**, G = 6,674 · 10⁻¹¹ N·m²/kg².</li><li>Doppelter Abstand – ein Viertel der Kraft. In 60 R (beim Mond) ist sie 3600-mal kleiner als am Boden.</li><li>Kreisbahn: Gravitation = Zentripetalkraft, **v = √(G · M / r)**; dicht an der Erde 7,9 km/s.</li><li>Ab 11,2 km/s ([[fluchtgeschwindigkeit]]) verlässt ein Körper die Erde für immer.</li></ul>',
        zh: '**小结**\n\n<ul><li>[[gravitation]]：一切物体都相互吸引。[[gravitationsgesetz]]：**F = G · m₁ · m₂ / r²**，G = 6.674 × 10⁻¹¹ N·m²/kg²。</li><li>距离加倍，引力变为四分之一。在 60 R 处（月球所在处），引力只有地面处的 1/3600。</li><li>圆轨道：万有引力 = 向心力，**v = √(G · M / r)**；贴近地面时为 7.9 km/s。</li><li>从 11.2 km/s（[[fluchtgeschwindigkeit]]）起，物体会永远离开地球。</li></ul>',
        en: '**Summary**\n\n<ul><li>[[gravitation]]: all masses attract each other. [[gravitationsgesetz]]: **F = G · m₁ · m₂ / r²**, G = 6.674 × 10⁻¹¹ N·m²/kg².</li><li>Twice the distance – a quarter of the force. At 60 R (at the Moon) it is 3600 times weaker than at the ground.</li><li>Circular orbit: gravity = centripetal force, **v = √(G · M / r)**; close to the Earth 7.9 km/s.</li><li>From 11.2 km/s ([[fluchtgeschwindigkeit]]) a body leaves the Earth for good.</li></ul>'
      }
    },
    {
      type: 'quiz',
      questions: [
        {
          q: { de: 'Wie ändert sich die Anziehungskraft zweier Körper, wenn man ihren Abstand verdreifacht?', zh: '两个物体之间的距离变为三倍时，引力怎样变化？', en: 'How does the attraction between two bodies change if their distance is tripled?' },
          options: [{ de: 'Sie wird 9-mal kleiner.', zh: '变为原来的 1/9。', en: 'It becomes 9 times smaller.' }, { de: 'Sie wird 3-mal kleiner.', zh: '变为原来的 1/3。', en: 'It becomes 3 times smaller.' }, { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }],
          answer: 0,
          explain: { de: 'Gravitationsgesetz: F ∝ 1/r². Dreifacher Abstand → 1/3² = 1/9 der Kraft.', zh: '万有引力定律：F ∝ 1/r²。距离变为三倍 → 力变为 1/3² = 1/9。', en: 'Law of gravitation: F ∝ 1/r². Three times the distance → 1/3² = 1/9 of the force.' }
        },
        {
          q: { de: 'Wie groß ist die Gewichtskraft eines 70-kg-Astronauten in 2 R vom Erdmittelpunkt (am Boden 687 N)?', zh: '一名 70 kg 的宇航员在离地心 2 R 处受到的重力是多少（在地面上为 687 N）？', en: 'What is the weight of a 70 kg astronaut 2 R from the centre of the Earth (687 N at the ground)?' },
          options: [{ de: 'etwa 172 N', zh: '大约 172 N', en: 'about 172 N' }, { de: 'etwa 344 N', zh: '大约 344 N', en: 'about 344 N' }, { de: '0 N', zh: '0 N', en: '0 N' }],
          answer: 0,
          explain: { de: 'Doppelter Abstand vom Erdmittelpunkt → ein Viertel der Kraft: 687 N : 4 ≈ 172 N. Null wird die Gewichtskraft nie.', zh: '到地心的距离加倍 → 力变为四分之一：687 N ÷ 4 ≈ 172 N。重力永远不会变为零。', en: 'Twice the distance from the Earth\'s centre → a quarter of the force: 687 N ÷ 4 ≈ 172 N. The weight never becomes zero.' }
        },
        {
          q: { de: 'Warum „schweben“ Astronauten in der ISS?', zh: '为什么国际空间站里的宇航员会“飘浮”？', en: 'Why do astronauts "float" in the ISS?' },
          options: [{ de: 'Sie fallen zusammen mit der Station ständig um die Erde herum.', zh: '他们和空间站一起不停地绕地球“下落”。', en: 'They keep falling around the Earth together with the station.' }, { de: 'In 400 km Höhe gibt es keine Schwerkraft mehr.', zh: '在 400 km 高处已经没有重力了。', en: 'There is no gravity at 400 km altitude.' }, { de: 'Die Station schirmt die Schwerkraft ab.', zh: '空间站屏蔽了重力。', en: 'The station shields them from gravity.' }],
          answer: 0,
          explain: { de: 'In 400 km Höhe ist die Gewichtskraft noch etwa 90 % so groß wie am Boden. Die ISS und die Astronauten fallen aber gemeinsam ständig um die Erde herum – nichts drückt sie gegeneinander. Darum fühlen sie sich schwerelos.', zh: '在 400 km 高处，重力仍约为地面上的 90%。但空间站和宇航员一起不停地绕地球“下落”——彼此之间没有挤压。所以他们感觉失重。', en: 'At 400 km altitude the weight is still about 90 % of its value on the ground. But the ISS and the astronauts are constantly falling round the Earth together – nothing presses them against each other. That is why they feel weightless.' }
        },
        {
          q: { de: 'Ein Satellit soll auf einer höheren Kreisbahn fliegen. Wie muss seine Geschwindigkeit dort sein?', zh: '一颗卫星要在更高的圆轨道上运行。它在那里的速度应该怎样？', en: 'A satellite is to fly on a higher circular orbit. What must its speed be there?' },
          options: [{ de: 'Kleiner', zh: '更小', en: 'Smaller' }, { de: 'Größer', zh: '更大', en: 'Larger' }, { de: 'Gleich', zh: '一样', en: 'The same' }],
          answer: 0,
          explain: { de: 'Auf einer Kreisbahn liefert die Gravitation die Zentripetalkraft: G·m·M/r² = m·v²/r, also v = √(G·M/r). Weiter draußen ist die Anziehung schwächer, und der Satellit muss langsamer fliegen.', zh: '在圆轨道上，引力提供向心力：G·m·M/r² = m·v²/r，所以 v = √(G·M/r)。轨道越高，引力越弱，卫星的速度就必须越小。', en: 'On a circular orbit gravity supplies the centripetal force: G·m·M/r² = m·v²/r, so v = √(G·M/r). Further out the attraction is weaker, and the satellite must fly more slowly.' }
        }
      ]
    }
  ]
});
