/* R-D12 · Wissen: Reaktionsmechanismus und geschwindigkeitsbestimmender Schritt / 反应机理与决速步 / Reaction mechanism and the rate-determining step */
Lab.deep({
  id: 'R-D12',
  lead: {
    de: 'Viele Reaktionen laufen nicht auf einmal ab, sondern in mehreren **Elementarreaktionen** nacheinander. Diese Abfolge heißt **Reaktionsmechanismus**. Wie schnell das Produkt entsteht, bestimmt vor allem der langsamste Schritt, der **geschwindigkeitsbestimmende Schritt**.',
    zh: '许多反应不是一步完成的，而是由若干个**基元反应**先后进行。这个先后顺序叫做**反应机理**。产物生成得多快，主要由最慢的一步决定，它叫做**决速步**。',
    en: 'Many reactions do not happen all at once but in several **elementary reactions** one after another. This sequence is called the **reaction mechanism**. How fast the product forms is decided mainly by the slowest step, the **rate-determining step**.'
  },
  seen: {
    de: `**Das Modell.** Die Reaktion lief in zwei Schritten ab: A → I → P. Im Kasten waren die Teilchen blau (A), orange (das **Zwischenprodukt** I) oder grau (Produkt P). Das Diagramm zeigte die Anteile in Prozent über der Zeit, die Anzeige darunter die Werte t, A, I und P. Jeder Schritt hatte eine eigene Geschwindigkeitskonstante: „langsam“ bedeutet 0,05 pro Sekunde, „schnell“ 0,5 pro Sekunde.

**Fall 1: erst langsam, dann schnell.** Nach dem Start sank A allmählich und P stieg. Das orange I blieb immer klein: höchstens etwa 8 %. Kaum war es entstanden, reagierte es weiter.

**Fall 2: erst schnell, dann langsam.** Vorher hast du vorhergesagt, was mit I geschieht. Dann war A rasch verbraucht, I stieg auf über drei Viertel und nahm danach langsam ab. Es staute sich vor dem langsamen Schritt 2.

Beide Läufe endeten, sobald 95 % Produkt erreicht waren, nach etwa 62 Sekunden Modellzeit. Zum Vergleich berechnete Werte in Prozent (wegen des Rundens ist die Summe nicht immer genau 100):

<table><tr><th>t in s</th><th>Fall 1: A / I / P</th><th>Fall 2: A / I / P</th></tr><tr><td>5</td><td>78 / 8 / 14</td><td>8 / 77 / 14</td></tr><tr><td>20</td><td>37 / 4 / 59</td><td>0 / 41 / 59</td></tr><tr><td>40</td><td>14 / 2 / 85</td><td>0 / 15 / 85</td></tr></table>

Die P-Spalte ist in beiden Fällen gleich. Entscheidend ist, dass je ein Schritt langsam ist. Ob er der erste oder der zweite ist, ändert in diesem Modell nur, wo sich der Stoff staut.

**Das Beispiel danach** war die SN1-Reaktion von (CH₃)₃CBr mit OH⁻.`,
    zh: `**模型。** 反应分两步进行：A → I → P。箱子里的粒子分别是蓝色（A）、橙色（**中间产物** I）和灰色（生成物 P）。图像给出各物质所占百分比随时间的变化，下面的读数给出 t、A、I 和 P。每一步有自己的速率常数：“慢”表示每秒 0.05，“快”表示每秒 0.5。

**情况 1：先慢后快。** 开始后，A 逐渐减少，P 上升。橙色的 I 一直很少：最多约 8%。它一生成就立刻继续反应。

**情况 2：先快后慢。** 事先你预测了 I 会怎样。随后 A 很快耗尽，I 升到四分之三以上，之后慢慢减少。它在慢的第 2 步之前堆积起来。

两次运行都在产物达到 95% 时结束，模型时间约 62 秒。下表是计算值（百分数取整；由于取整，总和不一定正好是 100）：

<table><tr><th>t / s</th><th>情况 1：A / I / P</th><th>情况 2：A / I / P</th></tr><tr><td>5</td><td>78 / 8 / 14</td><td>8 / 77 / 14</td></tr><tr><td>20</td><td>37 / 4 / 59</td><td>0 / 41 / 59</td></tr><tr><td>40</td><td>14 / 2 / 85</td><td>0 / 15 / 85</td></tr></table>

两种情况下 P 这一栏完全相同。关键在于各有一步是慢的。在这个模型里，慢的是第 1 步还是第 2 步，只改变物质在哪里堆积。

**之后的例子**是 (CH₃)₃CBr 与 OH⁻ 的 SN1 反应。`,
    en: `**The model.** The reaction ran in two steps: A → I → P. In the box the particles were blue (A), orange (the **intermediate** I) or grey (product P). The diagram showed the shares in percent over time, and the readout below gave t, A, I and P. Each step had its own rate constant: "slow" means 0.05 per second, "fast" means 0.5 per second.

**Case 1: first slow, then fast.** After the start A fell gradually and P rose. The orange I always stayed small: at most about 8 %. As soon as it had formed, it reacted on.

**Case 2: first fast, then slow.** Before that you predicted what would happen to I. Then A was used up quickly, I rose to more than three quarters and afterwards decreased slowly. It piled up before the slow step 2.

Both runs ended as soon as 95 % product was reached, after about 62 seconds of model time. For comparison, here are calculated values in percent (because of rounding the sum is not always exactly 100):

<table><tr><th>t in s</th><th>case 1: A / I / P</th><th>case 2: A / I / P</th></tr><tr><td>5</td><td>78 / 8 / 14</td><td>8 / 77 / 14</td></tr><tr><td>20</td><td>37 / 4 / 59</td><td>0 / 41 / 59</td></tr><tr><td>40</td><td>14 / 2 / 85</td><td>0 / 15 / 85</td></tr></table>

The P column is the same in both cases. What matters is that one step is slow. Whether it is the first or the second changes, in this model, only where the material piles up.

**The example after that** was the SN1 reaction of (CH₃)₃CBr with OH⁻.`
  },
  why: {
    de: `**Elementarreaktion.** Eine Elementarreaktion ist ein einzelner Vorgang auf Teilchenebene: ein Teilchen zerfällt, oder zwei Teilchen stoßen zusammen und reagieren. Nur für solche Einzelschritte darf man das Geschwindigkeitsgesetz direkt aus der Gleichung ablesen. Die Gesamtgleichung sagt nur, was am Anfang da ist und was am Ende herauskommt. Das Zwischenprodukt I taucht in ihr nicht auf, weil es erst entsteht und dann wieder verbraucht wird.

**Der Flaschenhals.** Denk an eine Schlange vor zwei Schaltern. Ist der erste Schalter langsam und der zweite schnell, wartet niemand vor dem zweiten: Er wird nur so schnell beliefert, wie der erste arbeitet. Ist es umgekehrt, bildet sich vor dem zweiten Schalter eine lange Schlange. In beiden Fällen kommt am Ausgang nur so viel heraus, wie der langsame Schalter schafft. Die Schlange ist das Zwischenprodukt.

**Warum ist ein Schritt langsam?** Jeder Schritt hat seine eigene [[aktivierungsenergie]]. Meist ist der Schritt mit der hohen Energiebarriere der langsame: Nur wenige Teilchen haben genug Energie. Bei der SN1-Reaktion ist das die Ablösung von Br⁻, weil dabei eine Bindung aufbricht und zwei Ionen entstehen. Das Carbenium-Ion (CH₃)₃C⁺ ist sehr reaktiv und wird sofort vom [[nukleophil|Nukleophil]] OH⁻ angegriffen.

**Vom Gesetz zum Mechanismus.** Misst man, dass die OH⁻-Konzentration die Geschwindigkeit nicht ändert, kann OH⁻ am langsamen Schritt nicht beteiligt sein. Ein Ein-Schritt-Mechanismus, in dem OH⁻ das Molekül angreift, ist damit ausgeschlossen. Beim SN2-Fall, etwa CH₃Br mit OH⁻, ändern beide Konzentrationen die [[reaktionsgeschwindigkeit]]: Beide Teilchen treffen sich in dem einen Schritt.`,
    zh: `**基元反应。** 基元反应是粒子层面上的一个单独过程：一个粒子分解，或两个粒子相撞并反应。只有对这样的单步，才可以直接从方程式写出速率方程。总反应方程式只说明开始时有什么、最后得到什么。中间产物 I 不出现在总方程式中，因为它先生成、后又被消耗掉。

**瓶颈。** 想象两个窗口前排队办事。第一个窗口慢、第二个快时，第二个窗口前没有人等候：它只能按第一个窗口的速度接到人。反过来，第二个窗口前就排起长队。两种情况下，出口处出来的人数都只取决于慢的那个窗口。长队就相当于中间产物。

**为什么某一步慢？** 每一步都有自己的[[aktivierungsenergie]]。通常能量势垒高的那一步慢：只有少数粒子能量足够。在 SN1 反应中，这一步是 Br⁻ 的脱离，因为要断开一根化学键并生成两个离子。碳正离子 (CH₃)₃C⁺ 非常活泼，立刻受到[[nukleophil]] OH⁻ 的进攻。

**从速率方程推断机理。** 如果测得 OH⁻ 浓度不影响速率，OH⁻ 就不可能参与慢步骤。这样，由 OH⁻ 直接进攻分子的一步机理就被排除了。在 SN2 的情况下，例如 CH₃Br 与 OH⁻，两种浓度都影响[[reaktionsgeschwindigkeit]]：两种粒子在那唯一的一步中相遇。`,
    en: `**Elementary reaction.** An elementary reaction is a single event at the particle level: one particle breaks up, or two particles collide and react. Only for such single steps may you read the rate law straight from the equation. The overall equation only says what is there at the start and what comes out at the end. The intermediate I does not appear in it, because it first forms and is then used up again.

**The bottleneck.** Think of a queue at two counters. If the first counter is slow and the second fast, nobody waits at the second: it is supplied only as fast as the first one works. The other way round, a long queue builds up at the second counter. In both cases only as much comes out at the exit as the slow counter manages. The queue is the intermediate.

**Why is one step slow?** Each step has its own [[aktivierungsenergie|activation energy]]. Usually the step with the high energy barrier is the slow one: only few particles have enough energy. In the SN1 reaction this is Br⁻ leaving, because a bond breaks and two ions form. The carbocation (CH₃)₃C⁺ is very reactive and is attacked at once by the [[nukleophil|nucleophile]] OH⁻.

**From the law to the mechanism.** If you measure that the OH⁻ concentration does not change the rate, OH⁻ cannot take part in the slow step. A one-step mechanism in which OH⁻ attacks the molecule is thus ruled out. In the SN2 case, for example CH₃Br with OH⁻, both concentrations change the [[reaktionsgeschwindigkeit|rate]]: both particles meet in that one step.`
  },
  formula: {
    intro: {
      de: 'Im Modell ist jeder Schritt eine Elementarreaktion erster Ordnung. Für die Geschwindigkeiten der beiden Schritte gilt:',
      zh: '模型中每一步都是一级基元反应。两步的速率为：',
      en: 'In the model each step is a first-order elementary reaction. The rates of the two steps are:'
    },
    eq: 'v₁ = k₁ · c(A)    v₂ = k₂ · c(I)',
    read: {
      de: '„v eins gleich k eins mal c von A, v zwei gleich k zwei mal c von I“. Mit v₂ entsteht das Produkt P.',
      zh: '“v₁ 等于 k₁ 乘以 c(A)，v₂ 等于 k₂ 乘以 c(I)”。产物 P 以速率 v₂ 生成。',
      en: '"v one equals k one times c of A, v two equals k two times c of I". The product P forms with v₂.'
    },
    symbols: [
      ['v₁, v₂', { de: 'Geschwindigkeit von Schritt 1 und Schritt 2', zh: '第 1 步和第 2 步的速率', en: 'rate of step 1 and step 2' }],
      ['k₁, k₂', { de: 'Geschwindigkeitskonstanten der Schritte, in 1/s', zh: '各步的速率常数，单位 1/s', en: 'rate constants of the steps, in 1/s' }],
      ['c(A), c(I)', { de: 'Konzentration von A und vom Zwischenprodukt I, im Modell als Anteil in Prozent', zh: 'A 和中间产物 I 的浓度，模型中用所占百分比表示', en: 'concentration of A and of the intermediate I, in the model as a share in percent' }]
    ],
    example: {
      de: `Zum Zeitpunkt t = 20 s, mit den berechneten Werten (genauer als in der Tabelle):

Fall 1: A = 36,8 %, I = 4,09 %. v₁ = 0,05 · 36,8 = 1,84 Prozentpunkte pro Sekunde, v₂ = 0,5 · 4,09 ≈ 2,04 Prozentpunkte pro Sekunde. Schritt 2 verarbeitet ungefähr das, was Schritt 1 liefert.

Fall 2: A ist praktisch verbraucht, v₁ ist fast null, I = 40,87 %. v₂ = 0,05 · 40,87 ≈ 2,04 Prozentpunkte pro Sekunde. P wächst also genauso schnell wie im Fall 1.`,
      zh: `在 t = 20 s 时，用比表格更精确的计算值：

情况 1：A 为 36.8%，I 为 4.09%。v₁ = 0.05 · 36.8 = 1.84（每秒百分点），v₂ = 0.5 · 4.09 ≈ 2.04（每秒百分点）。第 2 步处理掉的量与第 1 步提供的量大致相同。

情况 2：A 几乎耗尽，v₁ 接近零，I 为 40.87%。v₂ = 0.05 · 40.87 ≈ 2.04（每秒百分点）。所以 P 的增长速度和情况 1 一样。`,
      en: `At time t = 20 s, with calculated values (more precise than in the table):

Case 1: A = 36.8 %, I = 4.09 %. v₁ = 0.05 · 36.8 = 1.84 percentage points per second, v₂ = 0.5 · 4.09 ≈ 2.04 percentage points per second. Step 2 processes roughly what step 1 delivers.

Case 2: A is practically used up, v₁ is almost zero, I = 40.87 %. v₂ = 0.05 · 40.87 ≈ 2.04 percentage points per second. So P grows just as fast as in case 1.`
    },
    deeper: {
      de: `**Quasistationarität.** Ist k₂ viel größer als k₁, bleibt c(I) klein und ändert sich nach der kurzen Anlaufzeit nur langsam. Dann darf man v₁ ≈ v₂ setzen: c(I) ≈ (k₁ / k₂) · c(A). Für t = 20 s ergibt das 0,1 · 36,8 % ≈ 3,7 %, nahe an den 4,09 % des Modells. Die Näherung wird umso besser, je größer k₂ / k₁ ist. Damit gilt für das Produkt v ≈ k₁ · c(A): k₂ kommt darin nicht mehr vor.`,
      zh: `**准稳态近似。** 当 k₂ 远大于 k₁ 时，c(I) 很小，并且在短暂的起始阶段之后只缓慢变化。这时可以令 v₁ ≈ v₂：c(I) ≈ (k₁ / k₂) · c(A)。在 t = 20 s 得 0.1 · 36.8% ≈ 3.7%，接近模型给出的 4.09%。k₂ / k₁ 越大，近似越好。于是产物的速率 v ≈ k₁ · c(A)：其中不再含有 k₂。`,
      en: `**Steady-state approximation.** If k₂ is much larger than k₁, c(I) stays small and, after the short start-up time, changes only slowly. Then you may set v₁ ≈ v₂: c(I) ≈ (k₁ / k₂) · c(A). At t = 20 s this gives 0.1 · 36.8 % ≈ 3.7 %, close to the 4.09 % of the model. The approximation gets better the larger k₂ / k₁ is. So for the product v ≈ k₁ · c(A): k₂ no longer appears in it.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Der geschwindigkeitsbestimmende Schritt ist immer der erste.“', zh: '“决速步总是第一步。”', en: '"The rate-determining step is always the first one."' },
      fix: { de: 'Es ist der langsamste Schritt, egal an welcher Stelle. Im Fall 2 war es Schritt 2. Vor ihm staute sich das Zwischenprodukt.', zh: '决速步是最慢的一步，无论它排在第几位。情况 2 中是第 2 步，中间产物就堆积在它前面。', en: 'It is the slowest step, wherever it stands. In case 2 it was step 2. The intermediate piled up before it.' }
    },
    {
      claim: { de: '„Ein Zwischenprodukt ist dasselbe wie ein Übergangszustand.“', zh: '“中间产物和过渡态是一回事。”', en: '"An intermediate is the same as a transition state."' },
      fix: { de: 'Ein Zwischenprodukt ist ein echtes Teilchen in einem Energietal, es existiert eine Weile und kann sich anreichern. Ein Übergangszustand liegt auf dem Gipfel der Energiebarriere und lässt sich nicht sammeln.', zh: '中间产物是处于能量低谷的真实粒子，能存在一段时间，也可能积累。过渡态位于能量势垒的顶端，无法积聚起来。', en: 'An intermediate is a real particle in an energy valley; it exists for a while and can build up. A transition state sits at the top of the energy barrier and cannot be collected.' }
    },
    {
      claim: { de: '„OH⁻ ist bei der SN1-Reaktion unwichtig, weil es im Geschwindigkeitsgesetz fehlt.“', zh: '“速率方程里没有 OH⁻，所以它在 SN1 反应中无关紧要。”', en: '"OH⁻ does not matter in the SN1 reaction, because it is missing from the rate law."' },
      fix: { de: 'Im zweiten Schritt wird OH⁻ gebraucht, damit der Alkohol entsteht. Es wird also verbraucht, nur erst nach dem langsamen Schritt. Deshalb beschleunigt mehr OH⁻ nichts.', zh: '第二步需要 OH⁻ 才能生成醇。所以它确实被消耗，只是在慢步骤之后，因此 OH⁻ 再多也不能加快反应。', en: 'OH⁻ is needed in the second step to form the alcohol. So it is used up, only after the slow step. That is why more OH⁻ speeds nothing up.' }
    },
    {
      claim: { de: '„Passt das Geschwindigkeitsgesetz zum Mechanismus, ist der Mechanismus bewiesen.“', zh: '“速率方程与机理相符，就证明了这个机理。”', en: '"If the rate law fits the mechanism, the mechanism is proven."' },
      fix: { de: 'Ein passendes Gesetz stützt den Vorschlag, mehr nicht: Verschiedene Mechanismen können dasselbe Gesetz liefern. Ein unpassendes Gesetz widerlegt ihn dagegen. Weitere Hinweise liefert etwa der Nachweis eines Zwischenprodukts.', zh: '速率方程相符只能支持这一设想：不同的机理可能给出相同的速率方程。反之，不相符就能推翻它。检测到中间产物等方法可以提供更多证据。', en: 'A fitting law supports the proposal, no more: different mechanisms can give the same law. A law that does not fit, however, disproves it. Further clues come, for example, from detecting an intermediate.' }
    }
  ],
  life: {
    de: `In der **Industrie** lohnt es sich, gezielt den langsamen Schritt zu beschleunigen. Beim Haber-Bosch-Verfahren ist das die Spaltung der sehr festen Bindung im Stickstoffmolekül an der Oberfläche des Eisenkatalysators. Ein [[katalysator|Katalysator]] eröffnet dabei einen Weg mit niedrigeren Energiebarrieren.

Auch in der **Atmosphäre** laufen Reaktionen in mehreren Elementarschritten ab. Chlorradikale spalten Ozon und werden in einem zweiten Schritt wieder frei; das Zwischenprodukt dabei ist ClO. Darum geht es in der nächsten Lektion: **Die Ozonschicht und das FCKW-Problem**.`,
    zh: `在**工业**上，有针对性地加快慢步骤很划算。哈伯-博施法中，这一步是氮分子中非常牢固的化学键在铁催化剂表面上断裂。[[katalysator]]在这里开辟了一条能量势垒更低的途径。

**大气**中的反应也分成几个基元步骤进行。氯自由基分解臭氧，又在第二步中重新释放出来；其中的中间产物是 ClO。这正是下一课的内容：**臭氧层与氟氯烃问题**。`,
    en: `In **industry** it pays to speed up the slow step on purpose. In the Haber–Bosch process this is the splitting of the very strong bond in the nitrogen molecule on the surface of the iron catalyst. A [[katalysator|catalyst]] opens up a path with lower energy barriers there.

In the **atmosphere**, too, reactions run in several elementary steps. Chlorine radicals break down ozone and are released again in a second step; the intermediate here is ClO. This is the topic of the next lesson: **The ozone layer and the CFC problem**.`
  },
  quiz: [
    {
      q: { de: 'In A → I → P ist k₁ = 0,5 1/s und k₂ = 0,05 1/s. Welche Änderung verkürzt die Zeit bis 95 % P am stärksten?', zh: 'A → I → P 中 k₁ = 0.5 1/s，k₂ = 0.05 1/s。哪种改变使达到 95% P 的时间缩短得最多？', en: 'In A → I → P, k₁ = 0.5 1/s and k₂ = 0.05 1/s. Which change shortens the time to 95 % P the most?' },
      options: [
        { de: 'k₂ verdoppeln', zh: '把 k₂ 加倍', en: 'doubling k₂' },
        { de: 'k₁ verdoppeln', zh: '把 k₁ 加倍', en: 'doubling k₁' },
        { de: 'Beide Änderungen wirken gleich stark.', zh: '两种改变效果一样。', en: 'Both changes have the same effect.' }
      ],
      answer: 0,
      explain: { de: 'Schritt 2 ist der Flaschenhals. Ihn zu beschleunigen halbiert fast die Zeit. Ein noch schnellerer Schritt 1 ändert kaum etwas.', zh: '第 2 步是瓶颈。加快它几乎使时间减半。让本来就快的第 1 步更快几乎没有效果。', en: 'Step 2 is the bottleneck. Speeding it up almost halves the time. Making step 1 even faster changes hardly anything.' }
    },
    {
      q: { de: 'Bei der SN1-Reaktion von (CH₃)₃CBr mit OH⁻ wird nur c(OH⁻) verdreifacht, die Temperatur bleibt gleich. Wie ändert sich die Geschwindigkeit nach dem SN1-Modell?', zh: '在 (CH₃)₃CBr 与 OH⁻ 的 SN1 反应中，只把 c(OH⁻) 增大到三倍，温度不变。按 SN1 模型，速率如何变化？', en: 'In the SN1 reaction of (CH₃)₃CBr with OH⁻ only c(OH⁻) is tripled, the temperature stays the same. How does the rate change according to the SN1 model?' },
      options: [
        { de: 'Sie bleibt gleich.', zh: '速率不变。', en: 'It stays the same.' },
        { de: 'Sie wird dreimal so groß.', zh: '变为三倍。', en: 'It becomes three times as large.' },
        { de: 'Sie wird neunmal so groß.', zh: '变为九倍。', en: 'It becomes nine times as large.' }
      ],
      answer: 0,
      explain: { de: 'v = k · c((CH₃)₃CBr). OH⁻ reagiert erst nach dem langsamen Schritt.', zh: 'v = k · c((CH₃)₃CBr)。OH⁻ 在慢步骤之后才反应。', en: 'v = k · c((CH₃)₃CBr). OH⁻ reacts only after the slow step.' }
    },
    {
      q: { de: 'Für 2 NO₂ + F₂ → 2 NO₂F misst man v = k · c(NO₂) · c(F₂). Welcher Mechanismus passt dazu?', zh: '对于 2 NO₂ + F₂ → 2 NO₂F，测得 v = k · c(NO₂) · c(F₂)。哪种机理与之相符？', en: 'For 2 NO₂ + F₂ → 2 NO₂F one measures v = k · c(NO₂) · c(F₂). Which mechanism fits?' },
      options: [
        { de: 'Langsam: NO₂ + F₂ → NO₂F + F; schnell: NO₂ + F → NO₂F', zh: '慢：NO₂ + F₂ → NO₂F + F；快：NO₂ + F → NO₂F', en: 'Slow: NO₂ + F₂ → NO₂F + F; fast: NO₂ + F → NO₂F' },
        { de: 'Ein Elementarschritt: 2 NO₂ + F₂ → 2 NO₂F', zh: '一个基元步骤：2 NO₂ + F₂ → 2 NO₂F', en: 'One elementary step: 2 NO₂ + F₂ → 2 NO₂F' },
        { de: 'Langsam: NO₂ + NO₂ → N₂O₄; schnell: N₂O₄ + F₂ → 2 NO₂F', zh: '慢：NO₂ + NO₂ → N₂O₄；快：N₂O₄ + F₂ → 2 NO₂F', en: 'Slow: NO₂ + NO₂ → N₂O₄; fast: N₂O₄ + F₂ → 2 NO₂F' }
      ],
      answer: 0,
      explain: { de: 'Im langsamen Schritt treffen sich ein NO₂ und ein F₂. Die beiden anderen Vorschläge ergäben v = k · c²(NO₂) · c(F₂) bzw. v = k · c²(NO₂).', zh: '慢步骤中是一个 NO₂ 与一个 F₂ 相遇。另外两种设想分别给出 v = k · c²(NO₂) · c(F₂) 和 v = k · c²(NO₂)。', en: 'In the slow step one NO₂ and one F₂ meet. The other two proposals would give v = k · c²(NO₂) · c(F₂) and v = k · c²(NO₂) respectively.' }
    }
  ],
  ledger: (() => {
    // exact solution of A → I → P (the sim integrates the same rate equations with Euler steps)
    const at = (k1, k2, t) => {
      const a = Math.exp(-k1 * t), i = k1 / (k2 - k1) * (Math.exp(-k1 * t) - Math.exp(-k2 * t));
      return { a: a * 100, i: i * 100, p: (1 - a - i) * 100 };
    };
    const s = t => at(0.05, 0.5, t), f = t => at(0.5, 0.05, t);
    const t95 = () => { let t = 0; while (s(t).p < 95) t += 0.01; return t; };
    const iMax = () => s(Math.log(10) / 0.45).i;
    const rows = [];
    [5, 20, 40].forEach(t => ['a', 'i', 'p'].forEach(k => {
      rows.push({ v: Math.round(s(t)[k]), calc: () => s(t)[k], note: 'case 1, ' + k + ' in % at ' + t + ' s' });
      rows.push({ v: Math.round(f(t)[k]), calc: () => f(t)[k], note: 'case 2, ' + k + ' in % at ' + t + ' s' });
    }));
    return [
      { v: 0.05, calc: () => 0.05, note: 'slow rate constant' },
      { v: 0.5, calc: () => 0.5, note: 'fast rate constant' },
      { v: 8, calc: () => iMax(), note: 'maximum of I in case 1, %' },
      { v: 95, calc: () => 95, note: 'end of the run, % P' },
      { v: 62, calc: () => t95(), note: 'model time to 95 % P' },
      ...rows,
      { v: 36.8, calc: () => s(20).a, note: 'A at 20 s, case 1' },
      { v: 4.09, calc: () => s(20).i, note: 'I at 20 s, case 1' },
      { v: 40.87, calc: () => f(20).i, note: 'I at 20 s, case 2' },
      { v: 1.84, calc: () => 0.05 * 36.8, note: 'v1 at 20 s' },
      { v: 2.04, calc: () => 0.05 * f(20).i, note: 'v2 at 20 s, both cases' },
      { v: 0.1, calc: () => 0.05 / 0.5, note: 'k1/k2' },
      { v: 3.7, calc: () => 0.1 * 36.8, note: 'steady-state c(I) at 20 s' }
    ];
  })()
});
