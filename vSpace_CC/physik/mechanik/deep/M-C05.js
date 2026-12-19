/* M-C05 · Wissen: Arbeit, Energie, Leistung / 功、能量与功率 / Work, energy and power */
Lab.deep({
  id: 'M-C05',
  lead: {
    de: 'In der Physik verrichtest du [[arbeit]] nur, wenn eine Kraft einen Körper ein Stück weit in ihrer Richtung bewegt: **W = F · s**. Gespeicherte Arbeit ist [[energie]], und die [[leistung]] **P = W / t** sagt, wie schnell die Arbeit verrichtet wird.',
    zh: '在物理学中，只有当一个力使物体沿力的方向移动了一段距离时，才做了[[arbeit]]：**W = F · s**。储存起来的功就是[[energie]]；[[leistung]] **P = W / t** 则表示做功有多快。',
    en: 'In physics you only do [[arbeit]] when a force moves a body some distance in the direction of the force: **W = F · s**. Stored work is [[energie]], and the [[leistung]] **P = W / t** tells how fast the work is done.'
  },
  seen: {
    de: `Eine Motorwinde hat eine Last von 200 g um h = 50 cm angehoben. Der Kraftsensor zeigte die Zugkraft im Faden: **F = 1,96 N**, so groß wie die Gewichtskraft der Last. Die Winde wickelte dabei s = 0,50 m Faden auf. Im Diagramm (Kraft nach oben, Weg nach rechts) ist F · s die Fläche eines Rechtecks.

Dann hing die Last an einer [[lose_rolle|losen Rolle]]. Jetzt maßen die Messgeräte etwas Überraschendes:

<table><tr><th>Aufbau</th><th>F</th><th>s</th><th>F · s</th></tr><tr><td>direkt</td><td>1,96 N</td><td>0,50 m</td><td>0,98 J</td></tr><tr><td>lose Rolle</td><td>0,98 N</td><td>1,00 m</td><td>0,98 J</td></tr></table>

Die Kraft halbierte sich, der Weg verdoppelte sich, das Produkt blieb gleich: ein flaches, breites Rechteck mit derselben Fläche. Das ist die [[goldene_regel]].

Danach hast du andere Massen und andere Höhen gewählt. Jedes Mal war F · s gleich G · h; doppelte Masse oder doppelte Höhe ergab doppelte Arbeit.

Zuletzt hast du dieselbe Hubarbeit auf Stufe 1 und auf Stufe 3 verrichtet. Beide Male kam W = 0,98 J heraus, aber auf Stufe 1 dauerte es 5,00 s, auf Stufe 3 nur 1,25 s. Die Leistung war daher 0,196 W gegen 0,784 W.`,
    zh: `电动绞车把 200 g 的重物提升了 h = 50 cm。力传感器显示细线中的拉力：**F = 1.96 N**，和重物的重力一样大。绞车同时收进了 s = 0.50 m 的细线。在图中（力向上，距离向右），F · s 就是一个长方形的面积。

然后重物挂在[[lose_rolle|动滑轮]]上。这时测量仪器给出了让人意外的结果：

<table><tr><th>装置</th><th>F</th><th>s</th><th>F · s</th></tr><tr><td>直接提升</td><td>1.96 N</td><td>0.50 m</td><td>0.98 J</td></tr><tr><td>动滑轮</td><td>0.98 N</td><td>1.00 m</td><td>0.98 J</td></tr></table>

力减半，距离加倍，乘积不变：图中是一个又扁又宽、面积相同的长方形。这就是[[goldene_regel]]。

之后你选了别的质量和别的高度。每次 F · s 都等于 G · h；质量加倍或高度加倍，功也加倍。

最后你在第 1 挡和第 3 挡做了同样的提升功。两次都得到 W = 0.98 J，但第 1 挡用了 5.00 s，第 3 挡只用了 1.25 s。所以功率是 0.196 W 对 0.784 W。`,
    en: `A motor winch lifted a 200 g load by h = 50 cm. The force sensor showed the pulling force in the thread: **F = 1.96 N**, as large as the weight of the load. The winch wound in s = 0.50 m of thread. In the graph (force up, distance to the right) F · s is the area of a rectangle.

Then the load hung on a [[lose_rolle|movable pulley]]. Now the instruments showed something surprising:

<table><tr><th>Set-up</th><th>F</th><th>s</th><th>F · s</th></tr><tr><td>direct</td><td>1.96 N</td><td>0.50 m</td><td>0.98 J</td></tr><tr><td>movable pulley</td><td>0.98 N</td><td>1.00 m</td><td>0.98 J</td></tr></table>

The force halved, the distance doubled, the product stayed the same: a flat, wide rectangle with the same area. That is the [[goldene_regel]].

After that you chose other masses and other heights. Each time F · s equalled G · h; twice the mass or twice the height gave twice the work.

Finally you did the same lifting work on setting 1 and on setting 3. Both times W = 0.98 J, but on setting 1 it took 5.00 s, on setting 3 only 1.25 s. So the power was 0.196 W against 0.784 W.`
  },
  why: {
    de: `**Arbeit.** Das Wort hat in der Physik eine engere Bedeutung als im Alltag. Arbeit verrichtest du nur, wenn eine Kraft wirkt **und** sich der Körper dabei in Richtung dieser Kraft bewegt. Steht der Körper still oder steht die Bewegung quer zur Kraft, ist die Arbeit dieser Kraft null. Beim Heben ist die Kraft die Gewichtskraft G = m · g, der Weg die Höhe h – daraus folgt die [[hubarbeit]] W = m · g · h.

**Die lose Rolle.** Sie verteilt die Last auf zwei Fadenstücke, jedes trägt die Hälfte. Darum reicht die halbe Kraft. Aber um die Last um 50 cm anzuheben, muss auf beiden Seiten je 50 cm Faden kürzer werden, die Winde holt also 1,00 m ein. Man kann Kraft gegen Weg tauschen, die Arbeit aber nicht kleiner machen (ohne Reibung und Rollengewicht, wie im Versuch).

**Energie.** Die gehobene Last kann beim Sinken selbst wieder Arbeit verrichten. Die Hubarbeit ist also nicht verschwunden, sie steckt als [[lageenergie]] E_pot = m · g · h in der Last. Energie wird in Joule gemessen, genau wie Arbeit: Arbeit ist Energie, die von einem Körper auf einen anderen übertragen wird.

**Leistung.** Der Motor auf Stufe 3 verrichtet nicht mehr Arbeit, er ist nur schneller. Die Leistung P = W / t vergleicht, wie viel Arbeit pro Sekunde verrichtet wird. Bei gleicher Arbeit und einem Viertel der Zeit (Stufe 3 gegenüber Stufe 1) ist die Leistung viermal so groß.`,
    zh: `**功。** 这个词在物理学中的含义比日常生活中更窄。只有当有力作用，**并且**物体沿这个力的方向移动时，才做了功。物体静止，或者运动方向与力垂直，这个力做的功就是零。提升时，力是重力 G = m · g，距离是高度 h——由此得到[[hubarbeit]] W = m · g · h。

**动滑轮。** 它把重物分给两段细线，每段承担一半，所以只需要一半的力。但要把重物提高 50 cm，两边的细线各要缩短 50 cm，绞车就要收进 1.00 m。力和距离可以互相交换，但功不会因此变小（忽略摩擦和滑轮重力，实验中就是这样）。

**能量。** 被提起的重物在下降时自己又能做功。所以提升功并没有消失，而是以[[lageenergie]] E_pot = m · g · h 的形式储存在重物里。能量和功一样用焦耳计量：功就是从一个物体传给另一个物体的能量。

**功率。** 第 3 挡的电机并没有做更多的功，只是更快。功率 P = W / t 比较的是每秒做了多少功。功相同、时间只有四分之一时（第 3 挡与第 1 挡相比），功率就是四倍。`,
    en: `**Work.** In physics the word is narrower than in everyday speech. You only do work when a force acts **and** the body moves in the direction of that force. If the body stands still, or moves at right angles to the force, the work of that force is zero. When lifting, the force is the weight G = m · g and the distance is the height h – so the [[hubarbeit]] is W = m · g · h.

**The movable pulley.** It shares the load between two pieces of thread, each carrying half. That is why half the force is enough. But to raise the load by 50 cm, each side has to get 50 cm shorter, so the winch pulls in 1.00 m. You can trade force for distance, but you cannot make the work smaller (without friction and pulley weight, as in the experiment).

**Energy.** The lifted load can do work itself when it sinks again. So the lifting work has not vanished; it is stored in the load as [[lageenergie]] E_pot = m · g · h. Energy is measured in joules, just like work: work is energy that is transferred from one body to another.

**Power.** The motor on setting 3 does not do more work, it is only faster. The power P = W / t compares how much work is done per second. With the same work in a quarter of the time (setting 3 compared with setting 1), the power is four times as large.`
  },
  formula: {
    intro: {
      de: 'Drei Gleichungen reichen: die Arbeit, die Hubarbeit als Sonderfall und die Leistung.',
      zh: '三个公式就够了：功、作为特例的提升功，以及功率。',
      en: 'Three equations are enough: work, lifting work as a special case, and power.'
    },
    eq: 'W = F · s     W = m · g · h     P = W / t',
    read: {
      de: 'Arbeit gleich Kraft mal Weg (beide in dieselbe Richtung). Hubarbeit gleich Masse mal Ortsfaktor mal Höhe. Leistung gleich Arbeit durch Zeit.',
      zh: '功等于力乘距离（两者方向相同）。提升功等于质量乘 g 乘高度。功率等于功除以时间。',
      en: 'work equals force times distance (both in the same direction). Lifting work equals mass times g times height. Power equals work divided by time.'
    },
    symbols: [
      ['W', { de: 'Arbeit (oder Energie) in Joule (J): 1 J = 1 N · m', zh: '功（或能量），单位焦耳（J）：1 J = 1 N · m', en: 'work (or energy) in joules (J): 1 J = 1 N · m' }],
      ['F', { de: 'Kraft in Newton (N), in Richtung des Weges', zh: '力，单位牛顿（N），沿移动方向', en: 'force in newtons (N), along the direction of motion' }],
      ['s', { de: 'Weg in Metern (m), den der Körper in Kraftrichtung zurücklegt', zh: '距离，单位米（m），物体沿力的方向移动的距离', en: 'distance in metres (m) the body moves along the force' }],
      ['m, g, h', { de: 'Masse in kg, Ortsfaktor g = 9,81 N/kg, Höhe in m', zh: '质量（kg）、g = 9.81 N/kg、高度（m）', en: 'mass in kg, g = 9.81 N/kg, height in m' }],
      ['P, t', { de: 'Leistung in Watt (W): 1 W = 1 J/s; Zeit in Sekunden (s)', zh: '功率，单位瓦特（W）：1 W = 1 J/s；时间，单位秒（s）', en: 'power in watts (W): 1 W = 1 J/s; time in seconds (s)' }]
    ],
    example: {
      de: `Die Last war 200 g = 0,2 kg schwer und wurde 0,5 m hoch gehoben:

W = 0,2 kg · 9,81 N/kg · 0,5 m ≈ **0,98 J**. Das ist der Wert aus der Tabelle.

Auf Stufe 3 dauerte die Hebung 1,25 s: P = 0,98 J / 1,25 s ≈ **0,784 W**. Auf Stufe 1 waren es 5,00 s: P = 0,98 J / 5,00 s ≈ **0,196 W**.

Umgekehrt: Ein Motor mit 500 W leistet in 1 Minute W = 500 W · 60 s = **30 000 J**. Erst die Zeit in Sekunden umrechnen, dann einsetzen.`,
      zh: `重物重 200 g = 0.2 kg，被提高了 0.5 m：

W = 0.2 kg × 9.81 N/kg × 0.5 m ≈ **0.98 J**。这就是表格里的值。

第 3 挡提升用了 1.25 s：P = 0.98 J ÷ 1.25 s ≈ **0.784 W**。第 1 挡用了 5.00 s：P = 0.98 J ÷ 5.00 s ≈ **0.196 W**。

反过来：500 W 的电机在 1 分钟内做的功 W = 500 W × 60 s = **30 000 J**。先把时间换算成秒，再代入。`,
      en: `The load weighed 200 g = 0.2 kg and was lifted 0.5 m:

W = 0.2 kg × 9.81 N/kg × 0.5 m ≈ **0.98 J**. That is the value in the table.

On setting 3 the lift took 1.25 s: P = 0.98 J / 1.25 s ≈ **0.784 W**. On setting 1 it took 5.00 s: P = 0.98 J / 5.00 s ≈ **0.196 W**.

The other way round: a 500 W motor does W = 500 W · 60 s = **30,000 J** in 1 minute. Convert the time to seconds first, then put it in.`
    },
    deeper: {
      de: 'Wirkt die Kraft schräg zum Weg, zählt nur der Anteil in Wegrichtung. Steht die Kraft genau senkrecht zum Weg, ist ihre Arbeit null – wie bei der Tasche, die du waagerecht trägst: Die Haltekraft zeigt nach oben, der Weg geht zur Seite.',
      zh: '如果力与移动方向成斜角，只有沿移动方向的分力才算。力与移动方向恰好垂直时，它做的功为零——就像水平提着书包：托力向上，移动却是水平的。',
      en: 'If the force acts at an angle to the path, only the part along the path counts. If the force is exactly at right angles to the path, its work is zero – like the bag you carry horizontally: the holding force points up, the motion goes sideways.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Mit der losen Rolle spare ich Arbeit.“', zh: '“用动滑轮可以省功。”', en: '"With the movable pulley I save work."' },
      fix: {
        de: 'Du sparst Kraft, nicht Arbeit. Die Kraft halbiert sich, der Weg verdoppelt sich, F · s bleibt 0,98 J. Genau das sagt die goldene Regel.',
        zh: '省的是力，不是功。力减半，距离加倍，F · s 仍是 0.98 J。这正是“金科玉律”。',
        en: 'You save force, not work. The force halves, the distance doubles, F · s stays 0.98 J. That is exactly what the golden rule says.'
      }
    },
    {
      claim: { de: '„Wer eine schwere Tasche waagerecht trägt, verrichtet Hubarbeit.“', zh: '“水平提着重书包走，就做了提升功。”', en: '"Carrying a heavy bag horizontally means doing lifting work."' },
      fix: {
        de: 'Die Kraft zeigt nach oben, der Weg geht zur Seite. Auf die Tasche wirkt dann keine Hubarbeit. Dass du trotzdem müde wirst, liegt daran, dass deine Muskeln Kraft halten, und das kostet Energie – aber im Sinn von W = F · s ist es keine Hubarbeit.',
        zh: '力向上，移动方向却是水平的，所以对书包并没有做提升功。你仍然会累，是因为肌肉要持续用力，这要消耗能量——但按 W = F · s 来说，这不是提升功。',
        en: 'The force points up, the motion goes sideways, so no lifting work is done on the bag. You still get tired because your muscles have to keep up the force, which costs energy – but in the sense of W = F · s it is not lifting work.'
      }
    },
    {
      claim: { de: '„Der schnellere Motor verrichtet mehr Arbeit.“', zh: '“更快的电机做的功更多。”', en: '"The faster motor does more work."' },
      fix: {
        de: 'Bei gleicher Last und Höhe ist die Arbeit gleich, hier 0,98 J. Der schnellere Motor schafft sie nur in kürzerer Zeit; seine Leistung ist größer.',
        zh: '重物和高度相同，功就相同，这里是 0.98 J。更快的电机只是用时更短，它的功率更大。',
        en: 'With the same load and height the work is the same, here 0.98 J. The faster motor only needs less time; its power is greater.'
      }
    },
    {
      claim: { de: '„Eine Kilowattstunde ist eine Leistung, weil ‚kW‘ drinsteckt.“', zh: '“千瓦时是功率，因为里面有‘kW’。”', en: '"A kilowatt hour is a power, because it contains ‘kW’."' },
      fix: {
        de: 'Leistung mal Zeit ist Arbeit, also Energie: 1 kWh = 1000 W · 3600 s = 3 600 000 J = 3,6 MJ. Der Stromzähler zählt Energie.',
        zh: '功率乘时间等于功，也就是能量：1 kWh = 1000 W × 3600 s = 3 600 000 J = 3.6 MJ。电能表计的是能量。',
        en: 'Power times time is work, that is energy: 1 kWh = 1000 W · 3600 s = 3,600,000 J = 3.6 MJ. The electricity meter counts energy.'
      }
    }
  ],
  life: {
    de: `**Treppe:** Wer mit 50 kg in 6 s eine 3 m hohe Treppe hinaufläuft, verrichtet etwa 1470 J Hubarbeit und leistet dabei ungefähr 245 W. Auf Dauer schafft ein Mensch nur etwa 100 W – Sprinten geht also nur kurz.

**Kran und Flaschenzug:** Eine Rolle mit mehreren Fadenstücken verteilt die Last, die Zugkraft sinkt, dafür ist der Seilweg entsprechend länger. Die Arbeit bleibt dieselbe, nur die Kraft ist kleiner.

**Stromrechnung:** Du zahlst für Energie in Kilowattstunden. Ein Gerät mit 1 kW, das 1 Stunde läuft, braucht 1 kWh. Auch die PS-Angabe beim Auto ist eine Leistung, etwa 735 W pro PS.

**Nächstes Thema:** Auch dein Körper wandelt Energie um. In der nächsten Lektion „Energie aus der Nahrung: ein Schokoriegel als Treibstoff“ vergleichst du, wie viel Energie in einem Riegel steckt und wie viel Arbeit du damit verrichten kannst.`,
    zh: `**楼梯：** 50 kg 的人用 6 s 跑上 3 m 高的楼梯，大约做了 1470 J 的提升功，功率约为 245 W。人长时间只能保持约 100 W，所以冲刺只能很短。

**起重机和滑轮组：** 有几段绳子的滑轮组把重物分摊开，拉力变小，绳子要拉的距离相应变长。功不变，只是力变小了。

**电费：** 你为千瓦时计量的能量付费。1 kW 的电器工作 1 小时，用掉 1 kWh。汽车的“马力”也是功率，每马力约 735 W。

**下一个主题：** 你的身体同样在转化能量。在下一课“食物中的能量：巧克力棒当燃料”里，你要比较一根巧克力棒里有多少能量，以及用它能做多少功。`,
    en: `**Stairs:** someone of 50 kg running up a 3 m high staircase in 6 s does about 1470 J of lifting work at roughly 245 W. A person can only keep up about 100 W for a long time – so sprinting is only possible briefly.

**Crane and block and tackle:** a pulley system with several pieces of rope shares the load; the pull gets smaller, but the rope has to be pulled correspondingly further. The work stays the same, only the force is smaller.

**Electricity bill:** you pay for energy in kilowatt hours. An appliance of 1 kW running for 1 hour uses 1 kWh. The horsepower of a car is also a power, about 735 W per horsepower.

**Next topic:** your body also converts energy. In the next lesson, "Energy from food: a chocolate bar as fuel", you compare how much energy a bar holds and how much work you can do with it.`
  },
  quiz: [
    {
      q: { de: 'Du hebst einen Eimer mit 4 kg (g = 9,81 N/kg) langsam um 2 m an. Welche Hubarbeit verrichtest du am Eimer?', zh: '你把 4 kg 的水桶（g = 9.81 N/kg）缓慢提高 2 m。你对水桶做的提升功是多少？', en: 'You slowly lift a 4 kg bucket (g = 9.81 N/kg) by 2 m. How much lifting work do you do on the bucket?' },
      options: [
        { de: 'etwa 78 J', zh: '约 78 J', en: 'about 78 J' },
        { de: '8 J', zh: '8 J', en: '8 J' },
        { de: 'etwa 39 J', zh: '约 39 J', en: 'about 39 J' },
        { de: 'etwa 20 J', zh: '约 20 J', en: 'about 20 J' }
      ],
      answer: 0,
      explain: { de: 'W = m · g · h = 4 kg · 9,81 N/kg · 2 m ≈ 78 J. 39 J würde zu einer Höhe von nur 1 m gehören.', zh: 'W = m · g · h = 4 kg × 9.81 N/kg × 2 m ≈ 78 J。39 J 对应的高度只有 1 m。', en: 'W = m · g · h = 4 kg × 9.81 N/kg × 2 m ≈ 78 J. 39 J would belong to a height of only 1 m.' }
    },
    {
      q: { de: 'Eine Last wird einmal direkt und einmal an einer losen Rolle um 1 m angehoben (Reibung und Rollengewicht vernachlässigt). Was ist bei der losen Rolle richtig?', zh: '同一重物分别直接提升和用动滑轮提升 1 m（忽略摩擦和滑轮重力）。用动滑轮时，哪种说法正确？', en: 'A load is lifted by 1 m once directly and once with a movable pulley (friction and pulley weight neglected). What is correct for the movable pulley?' },
      options: [
        { de: 'Die Kraft ist halb so groß, der Fadenweg doppelt so lang, die Arbeit gleich.', zh: '力是一半，细线的距离是两倍，功相同。', en: 'The force is half as large, the thread path twice as long, the work the same.' },
        { de: 'Die Kraft und die Arbeit sind halb so groß.', zh: '力和功都是一半。', en: 'The force and the work are both half as large.' },
        { de: 'Die Kraft ist halb so groß, die Arbeit doppelt so groß.', zh: '力是一半，功是两倍。', en: 'The force is half as large, the work twice as large.' }
      ],
      answer: 0,
      explain: { de: 'Die halbe Kraft wirkt über den doppelten Weg: F · s bleibt gleich. Mit Reibung wäre es sogar etwas mehr, aber nie weniger.', zh: '一半的力作用在两倍的距离上：F · s 不变。有摩擦时反而会稍多，但绝不会更少。', en: 'Half the force acts over twice the distance: F · s stays the same. With friction it would even be a bit more, but never less.' }
    },
    {
      q: { de: 'Ein Motor hebt in 10 s eine Last und verrichtet dabei 200 J Arbeit. Welche mittlere Leistung hat er dabei?', zh: '一台电机用 10 s 提起一个重物，在此过程中做功 200 J。它的平均功率是多少？', en: 'A motor lifts a load in 10 s and does 200 J of work in the process. What is its average power?' },
      options: [
        { de: '20 W', zh: '20 W', en: '20 W' },
        { de: '2000 W', zh: '2000 W', en: '2000 W' },
        { de: '0,05 W', zh: '0.05 W', en: '0.05 W' },
        { de: '210 W', zh: '210 W', en: '210 W' }
      ],
      answer: 0,
      explain: { de: 'P = W / t = 200 J / 10 s = 20 W. 2000 W käme von W · t; 0,05 W von t / W.', zh: 'P = W / t = 200 J ÷ 10 s = 20 W。2000 W 是把 W 和 t 相乘得到的；0.05 W 是 t ÷ W。', en: 'P = W / t = 200 J / 10 s = 20 W. 2000 W comes from W · t; 0.05 W from t / W.' }
    }
  ],
  ledger: [
    { v: 1.96, calc: () => 0.2 * 9.81, approx: true, note: 'F = G for 200 g, in N' },
    { v: 0.5, calc: () => 50 / 100, note: 's direct in m (h = 50 cm)' },
    { v: 0.98, calc: () => 1.96 * 0.5, note: 'F·s direct in J' },
    { v: 1.0, calc: () => 2 * 0.5, note: 's loose pulley in m' },
    { v: 0.98, calc: () => 0.98 * 1.0, note: 'F·s loose pulley' },
    { v: 5, calc: () => 5, note: 'time setting 1 in s (sim)' },
    { v: 1.25, calc: () => 5 / 4, note: 'time setting 3 in s (sim)' },
    { v: 0.196, calc: () => 0.98 / 5, note: 'P setting 1 in W' },
    { v: 0.784, calc: () => 0.98 / 1.25, note: 'P setting 3 in W' },
    { v: 0.2, calc: () => 200 / 1000, note: '200 g in kg' },
    { v: 1470, calc: () => 50 * 9.81 * 3, approx: true, note: 'staircase work in J' },
    { v: 245, calc: () => 1470 / 6, approx: true, note: 'staircase power in W' },
    { v: 30000, calc: () => 500 * 60, note: '500 W for 60 s in J' },
    { v: 3600000, calc: () => 1000 * 3600, note: '1 kWh in J' },
    { v: 3.6, calc: () => 1000 * 3600 / 1e6, note: '1 kWh in MJ' },
    { v: 78, calc: () => 4 * 9.81 * 2, approx: true, note: 'quiz 1' },
    { v: 39, calc: () => 4 * 9.81 * 1, approx: true, note: 'quiz 1 wrong option (1 m)' },
    { v: 20, calc: () => 200 / 10, note: 'quiz 3' },
    { v: 2000, calc: () => 200 * 10, note: 'quiz 3 wrong option' },
    { v: 735, calc: () => 735, note: 'given: 1 PS in W' },
    { v: 100, calc: () => 100, note: 'given: sustained human power' },
    { v: 0.05, calc: () => 10 / 200, note: 'quiz 3 wrong option' }
  ]
});
