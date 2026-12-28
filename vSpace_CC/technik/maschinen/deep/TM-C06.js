/* TM-C06 · Wissen: Strahltriebwerke */
Lab.deep({
  id: 'TM-C06',
  lead: {
    de: 'Vorn geht kalte Luft hinein, hinten kommt schnelle Luft heraus. Dazwischen dreht sich eine einzige Idee im Kreis: Das Feuer treibt die Pumpe an, die das Feuer füttert.',
    zh: '冷空气从前面进去，快速的空气从后面出来。中间只有一个循环往复的点子：火带动气泵，气泵再喂养火。',
    en: 'Cold air goes in at the front, fast air comes out at the back. In between, one single idea goes round in a circle: the fire drives the pump that feeds the fire.'
  },
  seen: {
    de: '<table><tr><th>Stelle</th><th>Druck</th><th>Temperatur</th></tr><tr><td>Einlauf</td><td>1 bar</td><td>15 °C</td></tr><tr><td>hinter dem Verdichter</td><td>30 bar</td><td>570 °C</td></tr><tr><td>hinter der Brennkammer</td><td>29 bar</td><td>1500 °C</td></tr><tr><td>hinter der Turbine</td><td>3 bar</td><td>800 °C</td></tr><tr><td>Düse</td><td>1 bar</td><td>550 °C</td></tr></table>\n\nImmer 120 kN Schub: 100 kg Luft pro Sekunde brauchen 72 MW, 200 kg 36 MW, 400 kg 18 MW und 800 kg nur 9 MW. Nur mit Kerosin sprang das Triebwerk nicht an; erst der Anlasser brachte es in Gang.',
    zh: '<table><tr><th>位置</th><th>压力</th><th>温度</th></tr><tr><td>进气口</td><td>1 bar</td><td>15 °C</td></tr><tr><td>压气机后</td><td>30 bar</td><td>570 °C</td></tr><tr><td>燃烧室后</td><td>29 bar</td><td>1500 °C</td></tr><tr><td>涡轮后</td><td>3 bar</td><td>800 °C</td></tr><tr><td>喷口</td><td>1 bar</td><td>550 °C</td></tr></table>\n\n推力总是 120 kN：每秒 100 kg 空气需要 72 MW，200 kg 需 36 MW，400 kg 需 18 MW，800 kg 只需 9 MW。只喷煤油，发动机启动不了；要靠启动机带动。',
    en: '<table><tr><th>place</th><th>pressure</th><th>temperature</th></tr><tr><td>inlet</td><td>1 bar</td><td>15 °C</td></tr><tr><td>behind the compressor</td><td>30 bar</td><td>570 °C</td></tr><tr><td>behind the combustion chamber</td><td>29 bar</td><td>1500 °C</td></tr><tr><td>behind the turbine</td><td>3 bar</td><td>800 °C</td></tr><tr><td>nozzle</td><td>1 bar</td><td>550 °C</td></tr></table>\n\nAlways 120 kN of thrust: 100 kg of air per second need 72 MW, 200 kg 36 MW, 400 kg 18 MW and 800 kg only 9 MW. With fuel alone the engine did not start; only the starter got it going.'
  },
  why: {
    de: '**Woher kommt der Schub?** Das Triebwerk beschleunigt Luft nach hinten. Dafür muss es sie nach hinten drücken, und sie drückt gleich stark nach vorn zurück. Das ist [[rueckstoss|Rückstoß]]. Die Luft hinter dem Flugzeug spielt dabei keine Rolle.\n\n**Warum muss man die Luft erst verdichten?** Aus zwei Gründen. In dichter Luft steckt viel Sauerstoff auf kleinem Raum. Und nur heißes Gas unter hohem Druck kann in der [[turbine|Turbine]] Arbeit leisten: Es braucht ein Gefälle, das es hinunterströmen kann. Je höher der Druck, desto mehr Bewegung gewinnt man aus demselben Kerosin.\n\n**Warum hat der [[verdichter|Verdichter]] so viele Schaufelkränze?** Luft strömt ungern dorthin, wo der Druck höher ist. Jede Stufe schafft deshalb nur einen kleinen Schritt, etwa das 1,3-Fache. Zehn bis fünfzehn Stufen hintereinander ergeben den gewünschten Druck. Zwischen den drehenden Kränzen stehen feste, die die Luft wieder gerade richten.\n\n**Warum wird die Luft dabei heiß?** Beim Zusammenpressen wird Arbeit in sie gesteckt. Du kennst das von der Luftpumpe.\n\n**Warum steigt der Druck in der Brennkammer nicht?** Sie ist hinten offen. Das heiße Gas dehnt sich aus und strömt schneller davon, statt sich zu stauen. Der Druck sinkt sogar etwas.\n\n**Warum reichen drei Turbinenkränze gegen viele Verdichterkränze?** In der Turbine strömt das Gas dorthin, wohin es ohnehin will, vom hohen zum niedrigen Druck. Da kann jede Stufe viel mehr leisten.\n\n**Warum treibt die Turbine nicht zu viel ab?** Sie nimmt dem Gas gerade so viel Energie, wie Verdichter und Fan brauchen. In einem großen Triebwerk sind das viele zehntausend Kilowatt, mehr als hundert Sportwagen zusammen. Der Rest schießt aus der Düse.\n\n**Warum ist ein großer Fan so sparsam?** Schub ist Masse mal Geschwindigkeit, die Energie aber hängt vom Quadrat der Geschwindigkeit ab. Viel Luft ein wenig zu beschleunigen ist billiger, als wenig Luft stark zu beschleunigen. Bei modernen Triebwerken fließt darum rund zehnmal so viel Luft außen herum wie durch den heißen Kern.\n\n**Warum baut man den Fan nicht noch größer?** Er müsste unter dem Flügel Platz haben, und seine Verkleidung hätte viel Luftwiderstand. Außerdem würden die Schaufelspitzen schneller als der Schall. Manche Triebwerke setzen deshalb ein [[planetengetriebe|Planetengetriebe]] zwischen Turbine und Fan.\n\n**Was passiert, wenn der Verdichter ins Stocken gerät?** Dann reißt die Strömung an den Schaufeln ab, und die gestaute Luft schlägt nach vorn heraus, oft mit einem Knall. Eine Automatik lässt vorher Luft ab. Vor allem beim Anlassen und bei plötzlichem Gasgeben muss sie gut aufpassen.\n\n**Wie überstehen die Schaufeln die Hitze?** Durch Kühlluft, eine Keramikschicht und ein Metall, das als ein einziger Kristall gewachsen ist. An jeder zieht die Fliehkraft so stark, als hinge ein Lastwagen daran.',
    zh: '**推力从哪来？** 发动机把空气往后加速。为此它要往后推空气，空气也以同样大的力往前顶它。这就是[[rueckstoss|反冲]]。飞机后面的空气在这里不起作用。\n\n**为什么要先压缩空气？** 有两个原因。压密的空气，小空间里就有很多氧气。而且只有高压的热气体才能在[[turbine|涡轮]]里做功：它需要一个可以顺着流下去的“落差”。压力越高，同样的煤油换来的动力越多。\n\n**[[verdichter|压气机]]为什么有这么多圈叶片？** 空气不愿意往压力更高的地方流，所以每一级只能前进一小步，大约 1.3 倍。十到十五级串起来，才达到需要的压力。转动的叶片圈之间还有固定的叶片，把气流重新引直。\n\n**空气为什么会变热？** 压缩时对它做了功。你用打气筒时就体会过。\n\n**燃烧室里压力为什么不升高？** 它后面是敞开的。热气体膨胀后更快地流走，而不是堵在里面。压力甚至还略微下降。\n\n**为什么几圈涡轮就能对付那么多圈压气机？** 在涡轮里，气体从高压流向低压，正是它本来就想去的方向，所以每一级能做的功多得多。\n\n**涡轮会不会拿走太多能量？** 它拿走的正好是压气机和风扇需要的那么多。在大型发动机里，这有几万千瓦，比一百辆跑车加起来还多。剩下的从喷口冲出去。\n\n**大风扇为什么省油？** 推力是质量乘速度，能量却取决于速度的平方。把很多空气稍稍加速，比把少量空气大大加速更划算。所以现代发动机里，从外面绕过去的空气大约是穿过高温核心的十倍。\n\n**为什么不把风扇造得更大？** 它得在机翼下面放得下，外罩的空气阻力也会很大。而且叶尖会超过音速。所以有些发动机在涡轮和风扇之间装了[[planetengetriebe|行星齿轮]]。\n\n**压气机气流不顺时会怎样？** 叶片上的气流会分离，积压的空气往前冲出来，常伴着一声巨响。自动装置会提前放掉一些空气，启动和突然加大推力时尤其要当心。\n\n**叶片怎样扛住高温？** 靠冷却空气、陶瓷涂层，以及整个长成一块单晶的金属。每片叶片受到的离心力，就像挂着一辆卡车。',
    en: '**Where does the thrust come from?** The engine accelerates air backwards. For this it has to push it backwards, and the air pushes forwards just as strongly. This is [[rueckstoss|recoil]]. The air behind the aircraft plays no part in it.\n\n**Why does the air have to be compressed first?** For two reasons. In dense air there is a lot of oxygen in a small space. And only hot gas under high pressure can do work in the [[turbine|turbine]]: it needs a slope that it can flow down. The higher the pressure, the more motion is gained from the same fuel.\n\n**Why does the [[verdichter|compressor]] have so many rings of blades?** Air does not like to flow to where the pressure is higher. So every stage manages only a small step, about 1.3 times. Ten to fifteen stages one behind the other give the pressure wanted. Between the turning rings stand fixed ones that straighten the air again.\n\n**Why does the air get hot in the process?** Compressing puts work into it. You know this from a bicycle pump.\n\n**Why does the pressure not rise in the combustion chamber?** It is open at the back. The hot gas expands and flows away faster instead of building up. The pressure even falls a little.\n\n**Why are a few turbine rings enough against many compressor rings?** In the turbine the gas flows where it wants to go anyway, from high to low pressure. There every stage can do much more.\n\n**Why does the turbine not take away too much?** It takes just as much energy from the gas as the compressor and fan need. In a large engine this is many tens of thousands of kilowatts, more than a hundred sports cars together. The rest shoots out of the nozzle.\n\n**Why is a large fan so economical?** Thrust is mass times speed, but the energy depends on the square of the speed. Accelerating a lot of air a little is cheaper than accelerating a little air a lot. So in modern engines about ten times as much air flows round the outside as through the hot core.\n\n**Why is the fan not built even larger?** It would have to fit under the wing, and its casing would have a lot of air resistance. Besides, the tips of the blades would become faster than sound. That is why some engines put a [[planetengetriebe|planetary gear]] between turbine and fan.\n\n**What happens if the compressor falters?** Then the flow separates from the blades, and the dammed-up air shoots out at the front, often with a bang. An automatic system lets off air beforehand. It has to be especially careful during starting and when the thrust is suddenly increased.\n\n**How do the blades survive the heat?** Through cooling air, a ceramic layer and a metal that has grown as one single crystal. On each of them the centrifugal force pulls as if a lorry were hanging on it.'
  },
  formula: {
    intro: { de: 'Schub und Leistung im Stand', zh: '静止时的推力和功率', en: 'Thrust and power at rest' },
    eq: { de: 'F = m · v,  P = F · v : 2', zh: 'F = m · v,  P = F · v : 2', en: 'F = m · v,  P = F · v : 2' },
    read: {
      de: 'Schub ist Luftmasse pro Sekunde mal Strahlgeschwindigkeit. Die Leistung, die im Strahl steckt, ist Schub mal halbe Strahlgeschwindigkeit.',
      zh: '推力等于每秒的空气质量乘以喷流速度。喷流带走的功率等于推力乘以喷流速度的一半。',
      en: 'Thrust is the mass of air per second times the speed of the jet. The power in the jet is the thrust times half the speed of the jet.'
    },
    symbols: [
      ['F', { de: 'Schub, in N', zh: '推力，单位 N', en: 'thrust, in N' }],
      ['m', { de: 'Luftmasse pro Sekunde, in kg', zh: '每秒的空气质量，单位 kg', en: 'mass of air per second, in kg' }],
      ['v', { de: 'Geschwindigkeit des Strahls, in m/s', zh: '喷流速度，单位 m/s', en: 'speed of the jet, in m/s' }],
      ['P', { de: 'Leistung im Strahl, in W', zh: '喷流的功率，单位 W', en: 'power in the jet, in W' }]
    ],
    example: {
      de: 'Ein Triebwerk stößt 500 kg Luft pro Sekunde mit 300 m/s aus.\n\n1. Schub: 500 · 300 = 150 000 N = 150 kN\n\n2. Leistung im Strahl: 150 000 · 300 : 2 = 22 500 000 W = 22,5 MW\n\n3. Ein anderes schafft denselben Schub mit 1000 kg: v = 150 000 : 1000 = 150 m/s\n\n4. Leistung: 150 000 · 150 : 2 = 11,25 MW, genau die Hälfte',
      zh: '一台发动机每秒以 300 m/s 喷出 500 kg 空气。\n\n1. 推力：500 · 300 = 150 000 N = 150 kN\n\n2. 喷流功率：150 000 · 300 : 2 = 22 500 000 W = 22.5 MW\n\n3. 另一台用 1000 kg 空气达到同样推力：v = 150 000 : 1000 = 150 m/s\n\n4. 功率：150 000 · 150 : 2 = 11.25 MW，正好一半',
      en: 'An engine expels 500 kg of air per second at 300 m/s.\n\n1. Thrust: 500 · 300 = 150,000 N = 150 kN\n\n2. Power in the jet: 150,000 · 300 : 2 = 22,500,000 W = 22.5 MW\n\n3. Another one manages the same thrust with 1000 kg: v = 150,000 : 1000 = 150 m/s\n\n4. Power: 150,000 · 150 : 2 = 11.25 MW, exactly half'
    }
  },
  mistakes: [
    {
      claim: { de: '„Der Strahl drückt gegen die Luft hinter dem Flugzeug.“', zh: '“喷流推着飞机后面的空气。”', en: '"The jet pushes against the air behind the aircraft."' },
      fix: {
        de: 'Der Schub entsteht im Triebwerk selbst, beim Beschleunigen der Luft. Was danach mit ihr geschieht, ist gleichgültig.',
        zh: '推力产生在发动机内部，在加速空气的时候。空气喷出后怎样都无所谓。',
        en: 'The thrust arises in the engine itself, when the air is accelerated. What happens to it afterwards does not matter.'
      }
    },
    {
      claim: { de: '„In der Brennkammer explodiert das Kerosin.“', zh: '“煤油在燃烧室里爆炸。”', en: '"The fuel explodes in the combustion chamber."' },
      fix: {
        de: 'Es brennt ruhig und ununterbrochen, wie die Flamme eines Gasbrenners.',
        zh: '它稳定地持续燃烧，就像煤气灶的火焰。',
        en: 'It burns steadily and without interruption, like the flame of a gas burner.'
      }
    },
    {
      claim: { de: '„Den meisten Schub liefert der heiße Strahl.“', zh: '“大部分推力来自高温喷流。”', en: '"Most of the thrust comes from the hot jet."' },
      fix: {
        de: 'Bei Verkehrsflugzeugen kommt der größte Teil vom Fan, also von kalter Luft.',
        zh: '在客机上，大部分推力来自风扇，也就是冷空气。',
        en: 'In airliners the greatest part comes from the fan, that is, from cold air.'
      }
    },
    {
      claim: { de: '„Je schneller der Strahl, desto besser.“', zh: '“喷流越快越好。”', en: '"The faster the jet, the better."' },
      fix: {
        de: 'Ein schneller Strahl nimmt viel Energie mit, die dem Flugzeug nichts nützt.',
        zh: '快速的喷流带走很多能量，对飞机没有用处。',
        en: 'A fast jet carries off a lot of energy that is of no use to the aircraft.'
      }
    }
  ],
  life: {
    de: '**Luftballon.** Blase ihn auf und lass ihn los. Er hat Druckluft und eine Düse, aber keinen Verdichter: Darum ist nach zwei Sekunden Schluss.\n\n**Am Flughafen.** Schau auf die Nabe des Fans: Dort ist oft eine weiße Spirale aufgemalt. Sie zeigt dem Bodenpersonal, dass sich das Triebwerk dreht.\n\n**Anlassen hören.** Vor dem Start hörst du erst ein ansteigendes Pfeifen, dann ein dumpfes Rauschen: Anlasser, dann Zündung.\n\n**Kraftwerk.** In Gaskraftwerken steht fast dieselbe Maschine. Statt eines Strahls treibt sie einen Generator an.',
    zh: '**气球。** 吹起来再松手。它有压缩空气和喷口，却没有压气机：所以两秒钟就结束了。\n\n**在机场。** 看看风扇中心：那里常画着一条白色螺旋线，告诉地勤人员发动机正在转。\n\n**听启动声。** 起飞前，你先听到越来越高的啸声，然后是低沉的轰鸣：先是启动机，再是点火。\n\n**发电厂。** 燃气发电厂里几乎是同样的机器，只是它不喷气流，而是带动发电机。',
    en: '**Balloon.** Blow it up and let it go. It has compressed air and a nozzle but no compressor: that is why it is over after two seconds.\n\n**At the airport.** Look at the hub of the fan: a white spiral is often painted there. It shows the ground staff that the engine is turning.\n\n**Hearing the start.** Before take-off you first hear a rising whistle, then a dull roar: starter, then ignition.\n\n**Power station.** In gas power stations there is almost the same machine. Instead of a jet it drives a generator.'
  },
  quiz: [
    {
      q: {
        de: 'Bei gleichem Schub wird die Luftmasse pro Sekunde verdreifacht. Die Leistung im Strahl …',
        zh: '推力不变，每秒空气质量变成三倍。喷流功率……',
        en: 'With the same thrust the mass of air per second is tripled. The power in the jet …'
      },
      options: [
        { de: 'verdreifacht sich', zh: '变成三倍', en: 'triples' },
        { de: 'sinkt auf ein Drittel', zh: '降到三分之一', en: 'falls to a third' },
        { de: 'bleibt gleich', zh: '不变', en: 'stays the same' }
      ],
      answer: 1,
      explain: {
        de: 'Der Strahl ist nur noch ein Drittel so schnell, und P = F · v : 2.',
        zh: '喷流速度只剩三分之一，而 P = F · v : 2。',
        en: 'The jet is only a third as fast, and P = F · v : 2.'
      }
    },
    {
      q: { de: 'Warum braucht ein Triebwerk einen Anlasser?', zh: '发动机为什么需要启动机？', en: 'Why does an engine need a starter?' },
      options: [
        { de: 'Damit das Kerosin warm wird.', zh: '为了让煤油变热。', en: 'So that the fuel becomes warm.' },
        { de: 'Damit sich das Fahrwerk bewegt.', zh: '为了让起落架动起来。', en: 'So that the undercarriage moves.' },
        {
          de: 'Damit der Verdichter schon Druck liefert, bevor es brennt.',
          zh: '让压气机在点火前就先提供压力。',
          en: 'So that the compressor already supplies pressure before it burns.'
        }
      ],
      answer: 2,
      explain: { de: 'Ohne Druckluft kommt der Kreislauf nicht in Gang.', zh: '没有压缩空气，循环就启动不了。', en: 'Without compressed air the cycle does not get going.' }
    },
    {
      q: { de: 'Wo hat das Gas die höchste Temperatur?', zh: '气体在哪里温度最高？', en: 'Where does the gas have the highest temperature?' },
      options: [
        { de: 'am Ende der Brennkammer', zh: '燃烧室末端', en: 'at the end of the combustion chamber' },
        { de: 'in der Düse', zh: '喷口', en: 'in the nozzle' },
        { de: 'hinter dem Verdichter', zh: '压气机后面', en: 'behind the compressor' }
      ],
      answer: 0,
      explain: {
        de: 'In der Turbine und in der Düse kühlt es sich schon wieder ab.',
        zh: '到了涡轮和喷口，它已经在降温了。',
        en: 'In the turbine and in the nozzle it is already cooling down again.'
      }
    }
  ],
  ledger: [
    { v: 72, calc: () => 120000 * 1200 / 2 / 1e6, note: '' },
    { v: 36, calc: () => 120000 * 600 / 2 / 1e6, note: '' },
    { v: 18, calc: () => 120000 * 300 / 2 / 1e6, note: '' },
    { v: 9, calc: () => 120000 * 150 / 2 / 1e6, note: '' },
    { v: 150, calc: () => 500 * 300 / 1000, note: '' },
    { v: 22.5, calc: () => 150000 * 300 / 2 / 1e6, note: '' },
    { v: 11.25, calc: () => 150000 * 150 / 2 / 1e6, note: '' },
    { v: 572, calc: () => 288 * (1 + (30 ** 0.2857 - 1) / 0.85) - 273, note: 'text: rounded to 570' },
    { v: 30, calc: () => 1.3 ** 13, note: 'text: ten to fifteen stages of about 1.3' }
  ]
});
