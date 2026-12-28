/* TM-C07 · Wissen: Mehrstufige Raketen */
Lab.deep({
  id: 'TM-C07',
  lead: {
    de: 'Eine Rakete ist ein fliegender Tank, der sich selbst wegwirft. Nur so kommt überhaupt etwas im Weltall an.',
    zh: '火箭是一只会飞的燃料箱，边飞边把自己扔掉。只有这样，才有东西能到达太空。',
    en: 'A rocket is a flying tank that throws itself away. Only in this way does anything arrive in space at all.'
  },
  seen: {
    de: 'Startmasse immer 100 t, Strahl 3,3 km/s, nötig sind 9,4 km/s:\n\n<table><tr><th>Stufen</th><th>Nutzlast</th><th>Endgeschwindigkeit</th></tr><tr><td>1</td><td>4 t</td><td>6,6 km/s</td></tr><tr><td>1</td><td>0 t</td><td>7,6 km/s</td></tr><tr><td>1</td><td>2 t</td><td>7,1 km/s</td></tr><tr><td>2</td><td>2 t</td><td>9,8 km/s</td></tr><tr><td>3</td><td>2 t</td><td>10,6 km/s</td></tr><tr><td>2</td><td>3 t</td><td>9,0 km/s</td></tr><tr><td>3</td><td>3 t</td><td>9,6 km/s</td></tr></table>',
    zh: '起飞质量总是 100 t，喷流 3.3 km/s，需要 9.4 km/s：\n\n<table><tr><th>级数</th><th>有效载荷</th><th>最终速度</th></tr><tr><td>1</td><td>4 t</td><td>6.6 km/s</td></tr><tr><td>1</td><td>0 t</td><td>7.6 km/s</td></tr><tr><td>1</td><td>2 t</td><td>7.1 km/s</td></tr><tr><td>2</td><td>2 t</td><td>9.8 km/s</td></tr><tr><td>3</td><td>2 t</td><td>10.6 km/s</td></tr><tr><td>2</td><td>3 t</td><td>9.0 km/s</td></tr><tr><td>3</td><td>3 t</td><td>9.6 km/s</td></tr></table>',
    en: 'Mass at launch always 100 t, jet 3.3 km/s, 9.4 km/s are needed:\n\n<table><tr><th>stages</th><th>payload</th><th>final speed</th></tr><tr><td>1</td><td>4 t</td><td>6.6 km/s</td></tr><tr><td>1</td><td>0 t</td><td>7.6 km/s</td></tr><tr><td>1</td><td>2 t</td><td>7.1 km/s</td></tr><tr><td>2</td><td>2 t</td><td>9.8 km/s</td></tr><tr><td>3</td><td>2 t</td><td>10.6 km/s</td></tr><tr><td>2</td><td>3 t</td><td>9.0 km/s</td></tr><tr><td>3</td><td>3 t</td><td>9.6 km/s</td></tr></table>'
  },
  why: {
    de: '**Wie wird eine Rakete schneller?** Sie wirft Gas nach hinten und bekommt dafür einen Schub nach vorn, wie jemand, der auf einem Skateboard einen schweren Ball wegwirft. Das ist [[rueckstoss|Rückstoß]]. Luft braucht sie dazu nicht.\n\n**Was bestimmt die Endgeschwindigkeit?** Nur zwei Dinge: wie schnell das Gas ausströmt und wie viel leichter die Rakete dabei wird. Ist sie am Ende halb so schwer, gewinnt sie das 0,69-Fache der Strahlgeschwindigkeit. Halbiert sie ihre Masse noch einmal, kommt derselbe Betrag wieder dazu.\n\n**Warum lohnt mehr Treibstoff immer weniger?** Weil der Treibstoff selbst mitgeschleppt werden muss. Die ersten Tonnen werden fast nur dafür verbraucht, die späteren Tonnen zu heben. Um die Geschwindigkeit zu verdoppeln, braucht man nicht doppelt so viel, sondern das Massenverhältnis im Quadrat.\n\n**Warum scheitert die einstufige Rakete?** Ihre leere Hülle wiegt 10 t. Selbst ohne [[nutzlast|Nutzlast]] kann sie deshalb höchstens zehnmal leichter werden. Das reicht für 7,6 km/s, und da hilft kein größerer Tank: Ein größerer Tank ist auch schwerer.\n\n**Was ändert der Abwurf?** Die zweite Stufe fängt mit einer neuen Rechnung an. Sie hat nur 14 t und kann davon wieder auf ein Viertel schrumpfen. Beide Gewinne addieren sich, während sich die Massenverhältnisse multiplizieren.\n\n**Warum bringt die dritte Stufe weniger?** Der größte Ballast war schon weg. Könnte man jede leere Tankhälfte sofort abwerfen, wäre bei unserer Rakete irgendwo bei 11,6 km/s Schluss. Zwei Stufen erreichen davon schon 84 Prozent.\n\n**Was kostet eine Stufe mehr?** Ein eigenes Triebwerk, eine Trennvorrichtung, eine Zündung im Flug. Jede Trennung kann schiefgehen. Früher gingen viele Raketen genau in diesem Augenblick verloren.\n\n**Warum 9,4 statt 7,8 km/s?** Auf der [[umlaufbahn|Umlaufbahn]] in 200 bis 400 km Höhe sind etwa 7,8 km/s nötig. Solange die Rakete senkrecht steigt, zieht die Schwerkraft aber jede Sekunde fast 10 m/s davon ab. Dazu kommt der Luftwiderstand. Beides zusammen kostet rund 1,6 km/s.\n\n**Warum fliegt sie dann nicht gleich waagerecht?** Unten ist die Luft zu dicht. Also steigt sie erst steil und legt sich dann immer flacher. Um oben zu bleiben, zählt nur das Tempo zur Seite.\n\n**Warum hat die obere Stufe oft anderen Treibstoff?** Wasserstoff mit Sauerstoff strömt mit 4,5 km/s aus, viel schneller als Kerosin mit Sauerstoff. Er braucht aber riesige, schwere Tanks. Oben, wo jede Tonne zählt und die Stufe klein ist, lohnt er sich am meisten.\n\n**Warum stehen manche Stufen nebeneinander?** Viele Raketen haben seitliche Zusatzraketen, sogenannte Booster. Sie zünden gleichzeitig mit der Hauptstufe, brennen schneller aus und werden zuerst abgeworfen. Das ist dieselbe Idee, nur in der Breite: Beim Start hilft möglichst viel Schub, danach stört jedes leere Gehäuse. Außerdem lässt sich so aus einem Grundmodell eine kleine oder eine große Rakete bauen.\n\n**Was ist mit Raketen, die landen?** Die untere Stufe hebt sich einige Prozent Treibstoff auf, bremst damit und setzt auf ihren Beinen auf. Man verliert etwas Nutzlast und gewinnt eine Stufe, die man Dutzende Male verwenden kann.',
    zh: '**火箭怎样加速？** 它把气体往后抛，自己就得到向前的推力，就像站在滑板上的人扔出一个重球。这就是[[rueckstoss|反冲]]，不需要空气。\n\n**最终速度由什么决定？** 只有两件事：气体喷得多快，火箭变轻了多少。如果最后只剩一半重，速度就增加喷流速度的 0.69 倍。质量再减半，又增加同样多。\n\n**为什么燃料越多，收益越小？** 因为燃料本身也得带着飞。最初的许多吨几乎都用来托起后面的那些吨。要让速度加倍，不是两倍燃料，而是质量比要平方。\n\n**单级火箭为什么失败？** 它的空壳重 10 t。即使没有[[nutzlast|有效载荷]]，最多也只能变轻到十分之一。这只够 7.6 km/s，燃料箱造大一点也没用：大的箱子也更重。\n\n**扔掉空壳改变了什么？** 第二级重新开始计算。它只有 14 t，又能减到四分之一。两次的收获相加，而质量比则相乘。\n\n**第三级为什么带来的少？** 最大的包袱已经扔掉了。就算每用空一截燃料箱都能马上扔掉，我们的火箭大约到 11.6 km/s 也就到头了。两级已经达到它的 84 %。\n\n**多一级要付出什么？** 一台新的发动机、一套分离装置、一次空中点火。每次分离都可能出错。早年许多火箭正是在这一刻失败的。\n\n**为什么是 9.4，而不是 7.8 km/s？** 在 200 到 400 km 高的[[umlaufbahn|轨道]]上，大约需要 7.8 km/s。但火箭竖直上升时，重力每秒要扣掉将近 10 m/s，再加上空气阻力。两者一共大约损失 1.6 km/s。\n\n**那为什么不一开始就横着飞？** 低处空气太稠密。所以它先陡直上升，再逐渐放平。要留在天上，只有横向的速度才算数。\n\n**上面级为什么常用不同的燃料？** 氢和氧的喷流速度达 4.5 km/s，比煤油和氧快得多，但需要又大又重的燃料箱。在上面，每一吨都很关键，级又小，用它最划算。\n\n**为什么有些级并排放？** 许多火箭两侧带着附加火箭，叫助推器。它们和芯级同时点火，更早烧完，最先扔掉。道理一样，只是横着排：起飞时推力越大越好，之后每个空壳都碍事。而且用同一个基本型，就能组合出小火箭或大火箭。\n\n**能着陆的火箭是怎么回事？** 下面级留下百分之几的燃料，用来减速，再用支腿落地。损失一点有效载荷，换来一个能用几十次的火箭级。',
    en: '**How does a rocket become faster?** It throws gas backwards and gets a push forwards in return, like someone on a skateboard throwing away a heavy ball. This is [[rueckstoss|recoil]]. It needs no air for this.\n\n**What determines the final speed?** Only two things: how fast the gas streams out and how much lighter the rocket becomes in the process. If it is half as heavy in the end, it gains 0.69 times the speed of the jet. If it halves its mass once more, the same amount is added again.\n\n**Why does more fuel pay off less and less?** Because the fuel itself has to be carried along. The first tonnes are used almost only to lift the later tonnes. To double the speed you need not twice as much but the square of the mass ratio.\n\n**Why does the single-stage rocket fail?** Its empty shell weighs 10 t. So even without any [[nutzlast|payload]] it can become at most ten times lighter. That is enough for 7.6 km/s, and no larger tank helps: a larger tank is also heavier.\n\n**What does dropping change?** The second stage starts with a new calculation. It has only 14 t and can shrink to a quarter of that again. The two gains add up while the mass ratios multiply.\n\n**Why does the third stage bring less?** The greatest dead weight was already gone. If every emptied piece of tank could be dropped at once, our rocket would reach its limit somewhere around 11.6 km/s. Two stages already reach 84 per cent of that.\n\n**What does one more stage cost?** An engine of its own, a separation device, an ignition in flight. Every separation can go wrong. In the early days many rockets were lost at exactly this moment.\n\n**Why 9.4 instead of 7.8 km/s?** In an [[umlaufbahn|orbit]] at a height of 200 to 400 km about 7.8 km/s are needed. But as long as the rocket climbs vertically, gravity takes away almost 10 m/s every second. Air resistance is added to this. Together they cost about 1.6 km/s.\n\n**Why does it not fly horizontally at once then?** Low down the air is too dense. So it first climbs steeply and then tilts over more and more. To stay up, only the sideways speed counts.\n\n**Why does the upper stage often have different fuel?** Hydrogen with oxygen streams out at 4.5 km/s, much faster than kerosene with oxygen. But it needs huge, heavy tanks. At the top, where every tonne counts and the stage is small, it pays off most.\n\n**Why do some stages stand side by side?** Many rockets have additional rockets at their sides, so-called boosters. They ignite at the same time as the main stage, burn out sooner and are dropped first. It is the same idea, only sideways: at launch as much thrust as possible helps, after that every empty casing is in the way. Besides, a small or a large rocket can be built from one basic model in this way.\n\n**What about rockets that land?** The lower stage keeps back a few per cent of its fuel, brakes with it and touches down on its legs. You lose some payload and gain a stage that can be used dozens of times.'
  },
  formula: {
    intro: { de: 'Die Raketengleichung von Konstantin Ziolkowski', zh: '齐奥尔科夫斯基火箭方程', en: 'The rocket equation of Konstantin Tsiolkovsky' },
    eq: { de: 'Δv = w · ln(m₀ : m₁)', zh: 'Δv = w · ln(m₀ : m₁)', en: 'Δv = w · ln(m₀ : m₁)' },
    read: {
      de: 'Teile die Masse vorher durch die Masse nachher. Die Taste „ln“ am Taschenrechner macht daraus eine Zahl, mit der du die Strahlgeschwindigkeit multiplizierst.',
      zh: '用之前的质量除以之后的质量，按计算器上的“ln”键得出一个数，再乘以喷流速度。',
      en: 'Divide the mass before by the mass after. The "ln" key of your calculator turns this into a number by which you multiply the speed of the jet.'
    },
    symbols: [
      ['Δv', { de: 'Gewinn an Geschwindigkeit', zh: '速度的增加量', en: 'gain in speed' }],
      ['w', { de: 'Geschwindigkeit des Gasstrahls', zh: '喷流速度', en: 'speed of the gas jet' }],
      ['m₀', { de: 'Masse vor dem Brennen', zh: '点火前的质量', en: 'mass before burning' }],
      ['m₁', { de: 'Masse, wenn der Tank leer ist', zh: '燃料烧完时的质量', en: 'mass when the tank is empty' }]
    ],
    example: {
      de: 'Unsere Rakete mit zwei Stufen und 2 t Nutzlast, w = 3,3 km/s.\n\n1. Stufe 1 wiegt voll 85,9 t und leer 8,6 t. Darüber sitzen 14,1 t. Beim Brennschluss sind noch 8,6 + 14,1 = 22,7 t übrig\n\n2. Verhältnis: 100 : 22,7 = 4,4 und ln 4,4 = 1,48\n\n3. Gewinn: 3,3 · 1,48 = 4,9 km/s\n\n4. Stufe 2 beginnt mit 14,1 t und endet mit 3,2 t, das ist wieder 4,4. Gewinn: noch einmal 4,9 km/s\n\n5. Zusammen: 4,9 + 4,9 = 9,8 km/s',
      zh: '我们的两级火箭，有效载荷 2 t，w = 3.3 km/s。\n\n1. 第一级满载 85.9 t，空壳 8.6 t，上面还有 14.1 t。烧完时剩 8.6 + 14.1 = 22.7 t\n\n2. 比值：100 : 22.7 = 4.4，ln 4.4 = 1.48\n\n3. 增加：3.3 · 1.48 = 4.9 km/s\n\n4. 第二级从 14.1 t 开始，到 3.2 t 结束，比值又是 4.4。再增加 4.9 km/s\n\n5. 合计：4.9 + 4.9 = 9.8 km/s',
      en: 'Our rocket with two stages and 2 t of payload, w = 3.3 km/s.\n\n1. Stage 1 weighs 85.9 t full and 8.6 t empty. Above it sit 14.1 t. At burnout 8.6 + 14.1 = 22.7 t are left\n\n2. Ratio: 100 : 22.7 = 4.4 and ln 4.4 = 1.48\n\n3. Gain: 3.3 · 1.48 = 4.9 km/s\n\n4. Stage 2 begins with 14.1 t and ends with 3.2 t, that is 4.4 again. Gain: another 4.9 km/s\n\n5. Together: 4.9 + 4.9 = 9.8 km/s'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Rakete stößt sich vom Boden ab.“', zh: '“火箭是蹬着地面起飞的。”', en: '"The rocket pushes off from the ground."' },
      fix: {
        de: 'Sie stößt sich von ihrem eigenen Gas ab. Im leeren Raum arbeitet sie sogar besser.',
        zh: '它推的是自己喷出的气体。在真空中，它的效果甚至更好。',
        en: 'It pushes off from its own gas. In empty space it even works better.'
      }
    },
    {
      claim: { de: '„Doppelt so viel Treibstoff, doppelt so schnell.“', zh: '“燃料加倍，速度加倍。”', en: '"Twice the fuel, twice the speed."' },
      fix: {
        de: 'Der Gewinn wächst nur mit dem Logarithmus des Massenverhältnisses, also immer langsamer.',
        zh: '速度只随质量比的对数增长，越来越慢。',
        en: 'The gain grows only with the logarithm of the mass ratio, that is, more and more slowly.'
      }
    },
    {
      claim: { de: '„Im Weltall gibt es keine Schwerkraft, darum bleibt man oben.“', zh: '“太空里没有重力，所以掉不下来。”', en: '"There is no gravity in space, so you stay up."' },
      fix: {
        de: 'In 400 km Höhe ist sie noch 89 Prozent so stark. Man bleibt oben, weil man schnell genug um die Erde herumfällt.',
        zh: '在 400 km 高处，重力还有 89 %。能留在上面，是因为绕着地球“下落”得足够快。',
        en: 'At a height of 400 km it is still 89 per cent as strong. You stay up because you fall round the Earth fast enough.'
      }
    },
    {
      claim: { de: '„Die Stufen sind gleich groß.“', zh: '“各级一样大。”', en: '"The stages are equally large."' },
      fix: {
        de: 'Die untere ist viel größer, denn sie muss alles andere mitheben. In unserer Rakete sind es 86 t gegen 12 t.',
        zh: '下面一级大得多，因为它要托起其他一切。在我们的火箭里是 86 t 对 12 t。',
        en: 'The lower one is much larger, for it has to lift everything else. In our rocket it is 86 t against 12 t.'
      }
    }
  ],
  life: {
    de: '**Ballonrakete.** Fädle einen Strohhalm auf eine lange Schnur, klebe einen Luftballon daran und lass ihn sausen. Mit zwei Ballons, von denen der zweite erst später aufgeht, hast du zwei Stufen.\n\n**Rucksack.** Auf einer langen Wanderung wird der Rucksack leichter, wenn du isst. Die leeren Dosen aber schleppst du weiter. Eine Rakete würde sie wegwerfen.\n\n**Start im Video.** Achte auf den Augenblick der Trennung: Das Feuer geht aus, eine kurze Pause, dann leuchtet das nächste Triebwerk auf.\n\n**Weltraumschrott.** Abgeworfene Oberstufen kreisen manchmal jahrelang. Heute lässt man sie möglichst gezielt über dem Meer abstürzen.',
    zh: '**气球火箭。** 在一根长线上穿一截吸管，粘上一只气球，放手让它飞。用两只气球，让第二只晚一点放气，就是两级火箭。\n\n**背包。** 长途徒步时，边走边吃，背包越来越轻。可空罐头你还得背着。火箭就会把它们扔掉。\n\n**看发射视频。** 注意分离的那一刻：火焰熄灭，短暂停顿，然后下一台发动机亮起来。\n\n**太空垃圾。** 扔掉的上面级有时会绕地球转好多年。现在人们尽量让它们有控制地落进海里。',
    en: '**Balloon rocket.** Thread a straw onto a long string, tape a balloon to it and let it whizz. With two balloons, the second of which opens only later, you have two stages.\n\n**Rucksack.** On a long hike your rucksack becomes lighter as you eat. But you go on carrying the empty tins. A rocket would throw them away.\n\n**Launch on video.** Watch the moment of separation: the fire goes out, a short pause, then the next engine lights up.\n\n**Space debris.** Dropped upper stages sometimes circle for years. Today they are brought down over the sea in a controlled way if possible.'
  },
  quiz: [
    {
      q: {
        de: 'Eine Stufe schrumpft beim Brennen von 60 t auf 20 t. Mit welchem Verhältnis rechnest du?',
        zh: '一级火箭燃烧后，质量从 60 t 降到 20 t。计算时用什么比值？',
        en: 'A stage shrinks from 60 t to 20 t while burning. With which ratio do you calculate?'
      },
      options: [{ de: '3', zh: '3', en: '3' }, { de: '40', zh: '40', en: '40' }, { de: '0,33', zh: '0.33', en: '0.33' }],
      answer: 0,
      explain: { de: 'm₀ : m₁ = 60 : 20 = 3', zh: 'm₀ : m₁ = 60 : 20 = 3', en: 'm₀ : m₁ = 60 : 20 = 3' }
    },
    {
      q: {
        de: 'Zwei Stufen bringen je 4 km/s. Wie schnell ist die Nutzlast am Ende (ohne Verluste)?',
        zh: '两级各增加 4 km/s。有效载荷最终多快（不计损失）？',
        en: 'Two stages bring 4 km/s each. How fast is the payload in the end (without losses)?'
      },
      options: [{ de: '4 km/s', zh: '4 km/s', en: '4 km/s' }, { de: '16 km/s', zh: '16 km/s', en: '16 km/s' }, { de: '8 km/s', zh: '8 km/s', en: '8 km/s' }],
      answer: 2,
      explain: { de: 'Die Gewinne werden addiert.', zh: '各级的增量相加。', en: 'The gains are added.' }
    },
    {
      q: { de: 'Welche Änderung macht unsere einstufige Rakete schneller?', zh: '哪种改变能让我们的单级火箭更快？', en: 'Which change makes our single-stage rocket faster?' },
      options: [
        { de: 'dickere Tankwände', zh: '更厚的箱壁', en: 'thicker tank walls' },
        { de: 'ein schnellerer Gasstrahl', zh: '更快的喷流', en: 'a faster gas jet' },
        { de: 'mehr Nutzlast', zh: '更多有效载荷', en: 'more payload' }
      ],
      answer: 1,
      explain: { de: 'Δv ist proportional zur Strahlgeschwindigkeit w.', zh: 'Δv 与喷流速度 w 成正比。', en: 'Δv is proportional to the speed w of the jet.' }
    }
  ],
  ledger: [
    { v: 7.6, calc: () => 3.3 * Math.log(10), note: 'rounded' },
    { v: 7.1, calc: () => 3.3 * Math.log(100 / 11.8), note: 'rounded' },
    { v: 6.6, calc: () => 3.3 * Math.log(100 / 13.6), note: 'rounded' },
    { v: 0.69, calc: () => Math.log(2), note: 'rounded' },
    { v: 22.7, calc: () => 8.6 + 14.1, note: '' },
    { v: 4.4, calc: () => 100 / 22.7, note: 'rounded' },
    { v: 1.48, calc: () => Math.log(4.4), note: 'rounded' },
    { v: 4.9, calc: () => 3.3 * 1.48, note: 'rounded' },
    { v: 9.8, calc: () => 4.9 * 2, note: '' },
    { v: 11.6, calc: () => 3.3 * 0.9 * Math.log(50), note: 'rounded, limit of infinitely many stages' },
    { v: 84, calc: () => 9.78 / 11.62 * 100, note: 'rounded' },
    { v: 1.6, calc: () => 9.4 - 7.8, note: '' },
    { v: 89, calc: () => (6371 / 6771) ** 2 * 100, note: 'rounded' },
    { v: 3, calc: () => 60 / 20, note: '' }
  ]
});
