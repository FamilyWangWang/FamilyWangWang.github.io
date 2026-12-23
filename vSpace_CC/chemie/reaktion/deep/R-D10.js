/* R-D10 · Wissen: Halbwertszeit, Reaktionen 0. und 1. Ordnung / 半衰期：零级与一级反应 / Half-life: zero- and first-order reactions */
/** first-order run as in kin3d.js: life time -ln(u)/k per particle, Lehmer generator (seed 167186, 9 draws skipped), k = 0.10 /s */
function labRun(n0, part) {
  let seed = 167186;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 9; i++) rnd();
  return Array.from({ length: n0 }, () => -Math.log(rnd()) / 0.10).sort((a, b) => a - b)[n0 - n0 / part - 1];
}
Lab.deep({
  id: 'R-D10',
  lead: {
    de: 'Die [[halbwertszeit]] t½ ist die Zeit, in der die Hälfte eines Stoffes umgesetzt wird. Bei einer Reaktion **erster Ordnung** ist sie immer gleich lang. Bei einer Reaktion **nullter Ordnung** wird sie mit sinkender [[konzentration]] kürzer. Daran kann man die beiden unterscheiden.',
    zh: '[[halbwertszeit]] t½ 是一种物质消耗掉一半所用的时间。**一级反应**的半衰期始终一样长。**零级反应**的半衰期则随[[konzentration]]降低而变短。由此可以区分这两种反应。',
    en: 'The [[halbwertszeit]] t½ is the time in which half of a substance is converted. For a **first-order** reaction it is always equally long. For a **zero-order** reaction it gets shorter as the [[konzentration]] falls. This is how you can tell the two apart.'
  },
  seen: {
    de: `**Das Modell.** Im Kasten fliegen blaue A-Teilchen. Wandelt sich eines um, wird es grau und heißt B. Der Graph trägt die Zahl der A-Teilchen gegen die Zeit auf. Gestrichelte Linien markieren die Hälfte und ein Viertel der Anfangszahl; sobald die Kurve sie erreicht, erscheint dort die gemessene Zeit. Unter dem Graphen liest du t, A und B ab.

**Erste Ordnung mit 80 Teilchen.** Du hast auf **▶ Start** gedrückt. Die Kurve fiel zuerst steil und dann immer flacher. Nach 6,7 s waren noch 40 A übrig, nach 13,6 s noch 20. Die zweite Halbierung dauerte also ähnlich lange wie die erste.

**Deine Vorhersage** betraf 40 Teilchen. Hier war die Hälfte nach 7,3 s umgewandelt. Das ist ungefähr so lange wie bei 80 Teilchen und nicht etwa nur halb so lange, obwohl nur halb so viele umzuwandeln waren.

**Nullte Ordnung mit 80 Teilchen.** Jetzt wandelten sich immer 4 Teilchen pro Sekunde um. Die Kurve war eine Gerade: die Hälfte nach 10 s, ein Viertel übrig nach 15 s.

<table><tr><th>Ordnung</th><th>Start</th><th>Hälfte nach</th><th>Viertel übrig nach</th></tr><tr><td>erste</td><td>80</td><td>6,7 s</td><td>13,6 s</td></tr><tr><td>erste</td><td>40</td><td>7,3 s</td><td>14,1 s</td></tr><tr><td>nullte</td><td>80</td><td>10 s</td><td>15 s</td></tr></table>

**Zufall.** Bei erster Ordnung entscheidet der Zufall, welches Teilchen wann reagiert. Im Mittel vieler Versuche wäre die Hälfte nach 6,9 s umgewandelt, drei Viertel nach 13,9 s. Deine Läufe weichen davon etwas ab; bei so wenigen Teilchen ist das normal. Das Labor benutzt jedes Mal dieselben Zufallszahlen, deshalb bringt **↺ Von vorn** mit neuem Start wieder dieselben Zeiten (bis auf etwa 0,1 s).`,
    zh: `**模型。** 箱子里飞动着蓝色的 A 粒子。某个粒子一旦转化，就变成灰色，称为 B。图像画出 A 粒子数随时间的变化。虚线标出初始数目的一半和四分之一；曲线一到达虚线，那里就显示测得的时间。图下方可读出 t、A 和 B。

**80 个粒子的一级反应。** 你按下了 **▶ 开始**。曲线起初下降很陡，之后越来越平缓。6.7 s 后还剩 40 个 A，13.6 s 后还剩 20 个。可见第二次减半所用的时间与第一次差不多。

**你的预测**针对的是 40 个粒子。这次 7.3 s 后转化了一半。这与 80 个粒子时差不多长，而不是只用一半时间，尽管要转化的粒子只有一半那么多。

**80 个粒子的零级反应。** 这次每秒总是转化 4 个粒子。曲线是一条直线：10 s 后剩一半，15 s 后剩四分之一。

<table><tr><th>级数</th><th>初始数</th><th>剩一半</th><th>剩四分之一</th></tr><tr><td>一级</td><td>80</td><td>6.7 s</td><td>13.6 s</td></tr><tr><td>一级</td><td>40</td><td>7.3 s</td><td>14.1 s</td></tr><tr><td>零级</td><td>80</td><td>10 s</td><td>15 s</td></tr></table>

**偶然性。** 一级反应中，哪个粒子在什么时候反应由偶然决定。多次实验平均来看，6.9 s 时转化一半，13.9 s 时转化四分之三。你这几次与此略有偏差；粒子这么少时，这很正常。实验室每次使用同一组随机数，因此按 **↺ 重新开始** 再运行一次，得到的时间仍然相同（最多差约 0.1 s）。`,
    en: `**The model.** Blue A particles fly about in the box. When one changes, it turns grey and is called B. The graph plots the number of A particles against time. Dashed lines mark half and a quarter of the starting number; as soon as the curve reaches one, the measured time appears there. Below the graph you read t, A and B.

**First order with 80 particles.** You pressed **▶ Start**. The curve fell steeply at first and then ever more gently. After 6.7 s 40 A were left, after 13.6 s 20. So the second halving took about as long as the first.

**Your prediction** was about 40 particles. Here half had changed after 7.3 s. That is about as long as with 80 particles and not just half as long, although only half as many had to change.

**Zero order with 80 particles.** Now 4 particles changed every second. The curve was a straight line: half left after 10 s, a quarter left after 15 s.

<table><tr><th>order</th><th>start</th><th>half left after</th><th>quarter left after</th></tr><tr><td>first</td><td>80</td><td>6.7 s</td><td>13.6 s</td></tr><tr><td>first</td><td>40</td><td>7.3 s</td><td>14.1 s</td></tr><tr><td>zero</td><td>80</td><td>10 s</td><td>15 s</td></tr></table>

**Chance.** In first order chance decides which particle reacts when. Averaged over many experiments, half would have changed after 6.9 s, three quarters after 13.9 s. Your runs differ slightly from that; with so few particles this is normal. The lab uses the same random numbers every time, so **↺ From the start** followed by a new start gives the same times again (to within about 0.1 s).`
  },
  why: {
    de: `**Erste Ordnung: Jedes Teilchen für sich.** Jedes A-Teilchen hat in jedem Augenblick dieselbe Chance, sich umzuwandeln, egal wie viele andere da sind. Sind viele A da, wandeln sich pro Sekunde viele um; sind nur noch halb so viele da, auch nur halb so viele (im Mittel). Die [[reaktionsgeschwindigkeit]] ist also zur Konzentration proportional: v = k · c(A). Weil jedes Mal derselbe **Anteil** wegfällt, dauert jede Halbierung gleich lang.

Das ist wie beim Würfeln mit vielen Würfeln: Nach jedem Wurf legst du alle Sechser weg. Mit vielen Würfeln sind das viele, mit wenigen wenige, aber im Mittel immer ein Sechstel. Kein Würfel „weiß“, wie viele noch im Spiel sind.

**Was heißt k = 0,10 s⁻¹?** In jedem sehr kurzen Zeitschritt Δt wandelt sich ein Teilchen mit der Wahrscheinlichkeit k · Δt um, also mit etwa 10 % je Sekunde. Über eine ganze Sekunde sind es genau genommen nur rund 9,5 % der Anfangsmenge, weil die Zahl der A schon während dieser Sekunde sinkt.

**Nullte Ordnung: ein Engpass.** Hier bestimmt nicht die Zahl der A das Tempo, sondern etwas anderes, das begrenzt ist. Beispiel: Ammoniak zerfällt an heißem Wolfram. Die Plätze auf der Oberfläche sind alle besetzt. Sobald ein Platz frei wird, rückt ein neues Teilchen nach. Mehr Teilchen im Gas ändern daran nichts, deshalb ist v = k. Stell dir eine lange Schlange vor zwei Kassen vor: Wie viele Kunden pro Minute fertig werden, hängt von den Kassen ab, nicht von der Länge der Schlange. Gilt das nicht mehr, weil zu wenig Teilchen die Plätze füllen, ist auch die nullte Ordnung zu Ende.`,
    zh: `**一级反应：每个粒子各自为政。** 每个 A 粒子在任一时刻发生转化的机会都相同，与还有多少其他粒子无关。A 多时，每秒转化的就多；A 只剩一半时，每秒转化的平均也只有一半。所以[[reaktionsgeschwindigkeit]]与浓度成正比：v = k · c(A)。由于每次减少的是相同的**比例**，每一次减半所用的时间都一样。

这就像掷很多颗骰子：每掷一次，就把掷出六点的拿走。骰子多时拿走的多，少时拿走的少，但平均总是六分之一。没有哪颗骰子“知道”还有多少颗在场。

**k = 0.10 s⁻¹ 是什么意思？** 在每个很短的时间间隔 Δt 内，一个粒子以 k · Δt 的概率发生转化，即大约每秒 10%。严格地说，经过整整一秒，转化的只是初始量的约 9.5%，因为在这一秒之内 A 的数目已经在减少。

**零级反应：存在瓶颈。** 这里决定速度的不是 A 的数目，而是别的有限的东西。例如氨在炽热的钨表面分解。表面上的位置全部被占满。一有位置空出来，新的分子马上补上。气体中分子再多也改变不了这一点，所以 v = k。想象两个收银台前排着长队：每分钟结完账的顾客数取决于收银台，而不取决于队伍多长。如果分子太少、占不满这些位置，零级规律也就不再成立。`,
    en: `**First order: every particle on its own.** Every A particle has the same chance of changing at any moment, no matter how many others there are. With many A, many change per second; with only half as many left, only half as many change (on average). So the [[reaktionsgeschwindigkeit]] is proportional to the concentration: v = k · c(A). Because the same **fraction** disappears each time, every halving takes equally long.

It is like rolling many dice: after each throw you remove all the sixes. With many dice that is many, with few it is few, but on average always one sixth. No die "knows" how many are still in the game.

**What does k = 0.10 s⁻¹ mean?** In every very short time step Δt a particle changes with the probability k · Δt, that is about 10 % per second. Strictly speaking, over a whole second only about 9.5 % of the starting amount changes, because the number of A already falls during that second.

**Zero order: a bottleneck.** Here the pace is set not by the number of A but by something else that is limited. Example: ammonia decomposes on hot tungsten. All places on the surface are occupied. As soon as one becomes free, a new molecule moves in. More molecules in the gas change nothing, so v = k. Picture a long queue at two checkouts: how many customers are served per minute depends on the checkouts, not on the length of the queue. Once there are too few molecules to fill the places, the zero order ends too.`
  },
  formula: {
    intro: {
      de: 'Aus dem Geschwindigkeitsgesetz folgt, wie viel nach der Zeit t noch da ist und wie groß die Halbwertszeit ist. Die Formeln für die nullte Ordnung gelten nur, solange noch Stoff da ist (t ≤ c₀ / k):',
      zh: '由速率方程可以得出经过时间 t 后还剩多少，以及半衰期有多长。零级反应的公式只在还有物质时成立（t ≤ c₀ / k）：',
      en: 'From the rate law follows how much is left after the time t and how long the half-life is. The zero-order formulas hold only while some substance is left (t ≤ c₀ / k):'
    },
    eq: {
      de: 'Erste Ordnung:    c(t) = c₀ · e^(−k·t)    t½ = ln 2 / k    Nullte Ordnung:    c(t) = c₀ − k·t    t½ = c₀ / (2k)',
      zh: '一级：    c(t) = c₀ · e^(−k·t)    t½ = ln 2 / k    零级：    c(t) = c₀ − k·t    t½ = c₀ / (2k)',
      en: 'First order:    c(t) = c₀ · e^(−k·t)    t½ = ln 2 / k    Zero order:    c(t) = c₀ − k·t    t½ = c₀ / (2k)'
    },
    read: {
      de: '„c von t gleich c null mal e hoch minus k mal t“ und „t einhalb gleich Logarithmus naturalis von 2 durch k“.',
      zh: '“c(t) 等于 c₀ 乘以 e 的负 kt 次方”，“t½ 等于 ln 2 除以 k”。',
      en: '"c of t equals c nought times e to the minus k t" and "t half equals natural log of 2 over k".'
    },
    symbols: [
      ['c₀, c(t)', { de: 'Konzentration am Anfang und zur Zeit t, in mol/L (im Modell: Teilchenzahl)', zh: '初始浓度和 t 时刻的浓度，单位 mol/L（模型中为粒子数）', en: 'concentration at the start and at time t, in mol/L (in the model: particle number)' }],
      ['k', { de: 'Geschwindigkeitskonstante; erste Ordnung: s⁻¹, nullte Ordnung: mol/(L·s)', zh: '速率常数；一级：s⁻¹，零级：mol/(L·s)', en: 'rate constant; first order: s⁻¹, zero order: mol/(L·s)' }],
      ['t', { de: 'Zeit, in s', zh: '时间，单位 s', en: 'time, in s' }],
      ['t½', { de: 'Halbwertszeit, in s', zh: '半衰期，单位 s', en: 'half-life, in s' }]
    ],
    example: {
      de: 'Modell, erste Ordnung: t½ = ln 2 / 0,10 s⁻¹ ≈ 6,9 s. Nach 10 s erwartet man 80 · e^(−1) ≈ 29 A-Teilchen. Modell, nullte Ordnung: k = 4 Teilchen/s, also t½ = 80 / (2 · 4) s = 10 s. Mit 40 Teilchen wären es nur 5 s. Nach 20 s sind alle 80 Teilchen umgewandelt.',
      zh: '模型，一级：t½ = ln 2 / 0.10 s⁻¹ ≈ 6.9 s。10 s 后预计还有 80 · e^(−1) ≈ 29 个 A 粒子。模型，零级：k = 4 个粒子/s，所以 t½ = 80 / (2 · 4) s = 10 s。如果只有 40 个粒子，则只要 5 s。20 s 后 80 个粒子全部转化完。',
      en: 'Model, first order: t½ = ln 2 / 0.10 s⁻¹ ≈ 6.9 s. After 10 s you expect 80 · e^(−1) ≈ 29 A particles. Model, zero order: k = 4 particles/s, so t½ = 80 / (2 · 4) s = 10 s. With 40 particles it would be only 5 s. After 20 s all 80 particles have changed.'
    },
    deeper: {
      de: `**Herleitung, erste Ordnung.** v = −dc/dt = k · c. Man trennt: dc / c = −k · dt. Integrieren von 0 bis t ergibt ln c(t) − ln c₀ = −k · t, also c(t) = c₀ · e^(−k·t). Setzt man c(t) = c₀ / 2 ein, folgt ln(1/2) = −k · t½ und damit t½ = ln 2 / k. c₀ fällt heraus.

**Herleitung, nullte Ordnung.** −dc/dt = k ergibt c(t) = c₀ − k · t. Aus c₀ / 2 = c₀ − k · t½ folgt t½ = c₀ / (2k).

**Ordnung aus Messwerten.** Bei erster Ordnung ergibt ln c gegen t eine Gerade mit der Steigung −k, bei nullter Ordnung ist c gegen t selbst eine Gerade.`,
      zh: `**一级反应的推导。** v = −dc/dt = k · c。分离变量：dc / c = −k · dt。从 0 到 t 积分得 ln c(t) − ln c₀ = −k · t，即 c(t) = c₀ · e^(−k·t)。代入 c(t) = c₀ / 2，得 ln(1/2) = −k · t½，所以 t½ = ln 2 / k。c₀ 消去了。

**零级反应的推导。** −dc/dt = k 给出 c(t) = c₀ − k · t。由 c₀ / 2 = c₀ − k · t½ 得 t½ = c₀ / (2k)。

**从测量数据判断级数。** 一级反应中 ln c 对 t 作图是斜率为 −k 的直线；零级反应中 c 对 t 作图本身就是直线。`,
      en: `**Derivation, first order.** v = −dc/dt = k · c. Separate: dc / c = −k · dt. Integrating from 0 to t gives ln c(t) − ln c₀ = −k · t, so c(t) = c₀ · e^(−k·t). Putting in c(t) = c₀ / 2 gives ln(1/2) = −k · t½ and hence t½ = ln 2 / k. c₀ cancels.

**Derivation, zero order.** −dc/dt = k gives c(t) = c₀ − k · t. From c₀ / 2 = c₀ − k · t½ follows t½ = c₀ / (2k).

**The order from data.** For first order, ln c against t is a straight line with slope −k; for zero order, c against t is itself a straight line.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Nach zwei Halbwertszeiten ist alles umgesetzt.“', zh: '“经过两个半衰期，物质就全部反应完了。”', en: '"After two half-lives everything has reacted."' },
      fix: { de: 'Jede Halbwertszeit halbiert den **Rest**. Bei erster Ordnung bleibt nach zwei Halbwertszeiten ein Viertel übrig, nach drei ein Achtel.', zh: '每个半衰期把**剩余量**减半。一级反应经过两个半衰期剩四分之一，经过三个剩八分之一。', en: 'Each half-life halves what is **left**. For first order a quarter remains after two half-lives, an eighth after three.' }
    },
    {
      claim: { de: '„Halb so viel Stoff, also auch halb so lange bis zur Hälfte.“', zh: '“物质少一半，半衰期也就短一半。”', en: '"Half as much substance, so half the time to reach half."' },
      fix: { de: 'Bei erster Ordnung nicht: Mit halb so vielen Teilchen reagieren auch pro Sekunde halb so viele, beides hebt sich auf. Bei nullter Ordnung stimmt es, weil immer gleich viele pro Sekunde reagieren.', zh: '对一级反应不对：粒子数减半，每秒反应的粒子也减半，两者抵消。对零级反应则是对的，因为每秒反应的数目始终相同。', en: 'Not for first order: with half as many particles, half as many react per second, and the two cancel. For zero order it is true, because the same number reacts every second.' }
    },
    {
      claim: { de: '„Ein Teilchen, das schon lange nicht reagiert hat, ist jetzt bald dran.“', zh: '“一个很久没反应的粒子，很快就该轮到它了。”', en: '"A particle that has not reacted for a long time is due soon."' },
      fix: { de: 'Ein Teilchen hat kein Alter. Im Modell erster Ordnung ist seine Chance in der nächsten Sekunde immer dieselbe, egal wie lange es schon wartet.', zh: '粒子没有“年龄”。在一级反应模型中，无论已经等了多久，它在下一秒反应的机会总是一样的。', en: 'A particle has no age. In the first-order model its chance in the next second is always the same, however long it has waited.' }
    },
    {
      claim: { de: '„Die Reaktionsordnung kann man an der Reaktionsgleichung ablesen.“', zh: '“反应级数可以从反应方程式直接读出。”', en: '"The reaction order can be read from the reaction equation."' },
      fix: { de: 'Sie muss gemessen werden. Beim Zerfall 2 N₂O₅ → 4 NO₂ + O₂ steht vor N₂O₅ eine 2, die Reaktion ist trotzdem erster Ordnung.', zh: '级数必须靠测量确定。分解反应 2 N₂O₅ → 4 NO₂ + O₂ 中 N₂O₅ 的系数是 2，但它仍是一级反应。', en: 'It has to be measured. In the decomposition 2 N₂O₅ → 4 NO₂ + O₂ there is a 2 in front of N₂O₅, yet the reaction is first order.' }
    }
  ],
  life: {
    de: `Der [[radioaktiver_zerfall|radioaktive Zerfall]] ist ein Vorgang erster Ordnung. Kohlenstoff-14 hat eine Halbwertszeit von rund 5730 Jahren; damit bestimmt man das Alter von Holz oder Knochen. Viele **Medikamente** baut der Körper ungefähr nach erster Ordnung ab, sodass sich für sie eine Halbwertszeit angeben lässt. **Alkohol** dagegen wird im üblichen Bereich annähernd nach nullter Ordnung abgebaut: Die Enzyme der Leber sind ausgelastet, pro Stunde verschwindet etwa dieselbe Menge.

Die Konstante k gilt nur bei fester Temperatur. Wie stark sie beim Erwärmen wächst, zeigt die nächste Lektion: **Temperatur und Geschwindigkeit: die Arrhenius-Gleichung**.`,
    zh: `[[radioaktiver_zerfall]]是一级过程。碳-14 的半衰期约为 5730 年，人们用它测定木头或骨头的年代。许多**药物**在体内大致按一级规律代谢，因此可以给出它们的半衰期。而**酒精**在常见的浓度范围内近似按零级规律代谢：肝脏中的酶已经满负荷，每小时消除的量大致相同。

常数 k 只在温度固定时不变。加热时它增大多少，下一课会讲：**温度与速率：阿伦尼乌斯方程**。`,
    en: `[[radioaktiver_zerfall|Radioactive decay]] is a first-order process. Carbon-14 has a half-life of about 5,730 years; it is used to date wood or bones. The body breaks down many **medicines** roughly by first order, so a half-life can be given for them. **Alcohol**, by contrast, is broken down nearly by zero order in the usual range: the liver enzymes are working at full capacity, and about the same amount disappears each hour.

The constant k holds only at a fixed temperature. How much it grows on heating is shown in the next lesson: **Temperature and rate: the Arrhenius equation**.`
  },
  quiz: [
    {
      q: { de: 'Eine Reaktion erster Ordnung hat t½ = 20 s und startet mit c₀ = 0,80 mol/L. Wie groß ist die Konzentration nach 60 s (Temperatur konstant)?', zh: '某一级反应 t½ = 20 s，初始浓度 c₀ = 0.80 mol/L。60 s 后浓度是多少（温度不变）？', en: 'A first-order reaction has t½ = 20 s and starts at c₀ = 0.80 mol/L. What is the concentration after 60 s (constant temperature)?' },
      options: [
        { de: '0,10 mol/L', zh: '0.10 mol/L', en: '0.10 mol/L' },
        { de: '0,27 mol/L', zh: '0.27 mol/L', en: '0.27 mol/L' },
        { de: '0 mol/L', zh: '0 mol/L', en: '0 mol/L' }
      ],
      answer: 0,
      explain: { de: '60 s sind drei Halbwertszeiten: 0,80 → 0,40 → 0,20 → 0,10 mol/L.', zh: '60 s 是三个半衰期：0.80 → 0.40 → 0.20 → 0.10 mol/L。', en: '60 s are three half-lives: 0.80 → 0.40 → 0.20 → 0.10 mol/L.' }
    },
    {
      q: { de: 'Eine Reaktion nullter Ordnung hat c₀ = 0,60 mol/L und k = 0,010 mol/(L·s). Wie groß ist die erste Halbwertszeit?', zh: '某零级反应 c₀ = 0.60 mol/L，k = 0.010 mol/(L·s)。第一个半衰期是多少？', en: 'A zero-order reaction has c₀ = 0.60 mol/L and k = 0.010 mol/(L·s). What is the first half-life?' },
      options: [
        { de: '30 s', zh: '30 s', en: '30 s' },
        { de: '60 s', zh: '60 s', en: '60 s' },
        { de: '69 s', zh: '69 s', en: '69 s' }
      ],
      answer: 0,
      explain: { de: 't½ = c₀ / (2k) = 0,60 / 0,020 s = 30 s. 60 s wäre die Zeit, bis alles umgesetzt ist.', zh: 't½ = c₀ / (2k) = 0.60 / 0.020 s = 30 s。60 s 是全部反应完所需的时间。', en: 't½ = c₀ / (2k) = 0.60 / 0.020 s = 30 s. 60 s would be the time until everything has reacted.' }
    },
    {
      q: { de: 'Die Konzentration sinkt von 100 % auf 50 % in 8 min, von 50 % auf 25 % in 4 min und von 25 % auf 12,5 % in 2 min. Welche Ordnung passt dazu?', zh: '浓度从 100% 降到 50% 用了 8 min，从 50% 降到 25% 用了 4 min，从 25% 降到 12.5% 用了 2 min。哪个反应级数与之相符？', en: 'The concentration falls from 100 % to 50 % in 8 min, from 50 % to 25 % in 4 min and from 25 % to 12.5 % in 2 min. Which order fits?' },
      options: [
        { de: 'nullte Ordnung', zh: '零级', en: 'zero order' },
        { de: 'erste Ordnung', zh: '一级', en: 'first order' },
        { de: 'zweite Ordnung', zh: '二级', en: 'second order' }
      ],
      answer: 0,
      explain: { de: 'Die Halbwertszeit halbiert sich mit der Konzentration: t½ = c₀ / (2k). Die Geschwindigkeit ist konstant. Bei erster Ordnung wären alle drei Zeiten gleich, bei zweiter Ordnung würden sie länger.', zh: '半衰期随浓度一起减半：t½ = c₀ / (2k)，即速率恒定。一级反应三段时间应相等，二级反应则会越来越长。', en: 'The half-life halves along with the concentration: t½ = c₀ / (2k), so the rate is constant. For first order all three times would be equal, for second order they would grow.' }
    }
  ],
  ledger: [
    { v: 40, calc: () => 80 / 2, note: 'half of 80 particles' },
    { v: 20, calc: () => 80 / 4, note: 'quarter of 80 particles' },
    { v: 6.7, calc: () => labRun(80, 2), note: 'lab run, 80 particles: 1/2 left' },
    { v: 13.6, calc: () => labRun(80, 4), note: 'lab run, 80 particles: 1/4 left' },
    { v: 7.3, calc: () => labRun(40, 2), note: 'lab run, 40 particles: 1/2 left' },
    { v: 14.1, calc: () => labRun(40, 4), note: 'lab run, 40 particles: 1/4 left' },
    { v: 14, calc: () => Math.round(2 * Math.log(2) / 0.10), note: 'expected time to a quarter in s' },
    { v: 10, calc: () => 80 / (2 * 4), note: 'zero order: half-life for 80 particles (Z0 = 4)' },
    { v: 15, calc: () => (80 - 80 / 4) / 4, note: 'zero order: time to a quarter' },
    { v: 9.5, calc: () => (1 - Math.exp(-0.10)) * 100, note: 'per cent converted after 1 s' },
    { v: 6.9, calc: () => Math.log(2) / 0.10, note: 'first-order half-life in s' },
    { v: 29, calc: () => 80 * Math.exp(-1), note: 'expected A after 10 s' },
    { v: 5, calc: () => 40 / (2 * 4), note: 'zero order half-life for 40 particles' },
    { v: 20, calc: () => 80 / 4, note: 'zero order: time until all 80 converted, s' },
    { v: 0.10, calc: () => 0.80 / 2 ** (60 / 20), note: 'quiz 1' },
    { v: 30, calc: () => 0.60 / (2 * 0.010), note: 'quiz 2' },
    { v: 60, calc: () => 0.60 / 0.010, note: 'quiz 2: time to completion' }
  ]
});
