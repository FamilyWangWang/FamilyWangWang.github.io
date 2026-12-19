/* M-D11 · Wissen: Längenkontraktion und Myonen / 长度收缩与 μ 子 / Length contraction and muons */
Lab.deep({
  id: 'M-D11',
  lead: {
    de: 'Ein Körper, der sich relativ zu einem Beobachter bewegt, ist für diesen Beobachter in Bewegungsrichtung verkürzt: **L = L₀ / γ**. Diese [[laengenkontraktion]] erklärt, warum [[myon|Myonen]] aus der Höhenstrahlung den Boden erreichen, obwohl sie nach klassischer Rechnung längst zerfallen wären.',
    zh: '相对观察者运动的物体，在该观察者看来沿运动方向缩短了：**L = L₀ / γ**。这种[[laengenkontraktion]]解释了为什么宇宙射线中的 [[myon]] 能到达地面，尽管按经典计算它们早就衰变了。',
    en: 'A body that moves relative to an observer is contracted in the direction of motion for that observer: **L = L₀ / γ**. This [[laengenkontraktion|length contraction]] explains why [[myon|muons]] from cosmic rays reach the ground, although by classical calculation they would long since have decayed.'
  },
  seen: {
    de: `Die Ausgangslage: Myonen entstehen in etwa 10 km Höhe und fliegen mit v = 0,995 · c nach unten. Ihre [[halbwertszeit]] beträgt 1,5 μs – gemessen an ruhenden Myonen. Das Experiment verfolgt 1000 Myonen und zeigt drei Rechnungen für dieselbe Flugstrecke:

<table><tr><th>Rechnung</th><th>Flugzeit (Uhr, die gilt)</th><th>Halbwertszeiten</th><th>kommen an</th></tr><tr><td>Newton</td><td>33,5 μs</td><td>22,3</td><td>0,00002 %</td></tr><tr><td>Erdsystem</td><td>3,35 μs</td><td>2,23</td><td>21 %</td></tr><tr><td>Myonsystem</td><td>3,35 μs</td><td>2,23</td><td>21 %</td></tr></table>

**Newton:** Die Strecke von 10 km braucht bei 0,995 · c etwa 33,5 μs. Das sind 22,3 Halbwertszeiten, und von 1000 Myonen bliebe praktisch keines übrig. Am Boden misst man aber viele. Also stimmt die Rechnung nicht.

**Erdsystem:** Für den Beobachter auf der Erde ist das Myon eine bewegte Uhr. Mit γ ≈ 10 geht sie 10-mal langsamer ([[zeitdilatation]]): Von den 33,5 μs Erdzeit vergehen für das Myon nur 3,35 μs, also 2,23 Halbwertszeiten. Übrig bleiben 21 %, etwa 210 von 1000.

**Myonsystem:** Hier ruht das Myon, seine Halbwertszeit ist wirklich 1,5 μs, und die Erde kommt ihm entgegen. Die bewegte Atmosphäre ist in Flugrichtung auf 10 km / γ = 999 m verkürzt. Der Boden legt diese Strecke in 3,35 μs zurück – wieder 2,23 Halbwertszeiten, wieder 21 %.

Danach hast du das Modell mit Rakete und Bahnsteig (beide 100 m Eigenlänge) untersucht: Bei 0,6 · c ist die Rakete von der Station aus 80 m lang, bei 0,8 · c nur 60 m. Im System der Rakete ist es umgekehrt: Sie ist 100 m lang, der Bahnsteig nur 80 m.`,
    zh: `出发点：μ 子在约 10 km 高处产生，以 v = 0.995 · c 向下飞。它们的[[halbwertszeit]]是 1.5 μs——这是在静止的 μ 子上测得的。实验跟踪 1000 个 μ 子，对同一段飞行距离给出三种计算：

<table><tr><th>计算方式</th><th>飞行时间（所用的钟）</th><th>半衰期数</th><th>到达比例</th></tr><tr><td>牛顿力学</td><td>33.5 μs</td><td>22.3</td><td>0.00002 %</td></tr><tr><td>地球参考系</td><td>3.35 μs</td><td>2.23</td><td>21 %</td></tr><tr><td>μ 子参考系</td><td>3.35 μs</td><td>2.23</td><td>21 %</td></tr></table>

**牛顿力学：** 10 km 的路程在 0.995 · c 下约需 33.5 μs，即 22.3 个半衰期，1000 个 μ 子里几乎一个也剩不下。但在地面上却测到了很多。所以这种计算不对。

**地球参考系：** 对地球上的观察者来说，μ 子是一只运动的钟。γ ≈ 10，它走得慢 10 倍（[[zeitdilatation]]）：地球上的 33.5 μs，对 μ 子只过去 3.35 μs，即 2.23 个半衰期。剩下 21 %，1000 个中约 210 个。

**μ 子参考系：** 在这里 μ 子静止，它的半衰期确实是 1.5 μs，地球迎面而来。运动的大气层沿飞行方向缩短为 10 km / γ = 999 m。地面在 3.35 μs 内走完这段路——又是 2.23 个半衰期，又是 21 %。

之后你研究了火箭和站台的模型（固有长度都是 100 m）：0.6 · c 时，从站台上看火箭长 80 m，0.8 · c 时只有 60 m。在火箭的参考系中则相反：火箭长 100 m，站台只有 80 m。`,
    en: `The starting point: muons are created at about 10 km altitude and fly downwards at v = 0.995 · c. Their [[halbwertszeit|half-life]] is 1.5 μs – measured on muons at rest. The experiment follows 1000 muons and shows three calculations for the same flight path:

<table><tr><th>Calculation</th><th>Flight time (clock that counts)</th><th>Half-lives</th><th>arrive</th></tr><tr><td>Newton</td><td>33.5 μs</td><td>22.3</td><td>0.00002 %</td></tr><tr><td>Earth frame</td><td>3.35 μs</td><td>2.23</td><td>21 %</td></tr><tr><td>Muon frame</td><td>3.35 μs</td><td>2.23</td><td>21 %</td></tr></table>

**Newton:** the 10 km take about 33.5 μs at 0.995 · c. That is 22.3 half-lives, and of 1000 muons practically none would be left. Yet at the ground many are measured. So the calculation is wrong.

**Earth frame:** for the observer on Earth the muon is a moving clock. With γ ≈ 10 it runs 10 times slower ([[zeitdilatation|time dilation]]): of the 33.5 μs of Earth time only 3.35 μs pass for the muon, that is 2.23 half-lives. 21 % remain, about 210 of 1000.

**Muon frame:** here the muon is at rest, its half-life really is 1.5 μs, and the Earth comes towards it. The moving atmosphere is contracted in the direction of flight to 10 km / γ = 999 m. The ground covers this distance in 3.35 μs – again 2.23 half-lives, again 21 %.

Then you studied the model with rocket and platform (both with proper length 100 m): at 0.6 · c the rocket is 80 m long seen from the station, at 0.8 · c only 60 m. In the frame of the rocket it is the other way round: it is 100 m long, the platform only 80 m.`
  },
  why: {
    de: `Die entscheidende Einsicht: Zeit und Strecke hängen vom Bezugssystem ab, die Ereignisse selbst nicht. Zwei Ereignisse – „Myon entsteht oben“ und „Myon trifft den Boden“ – haben ein eindeutiges Ergebnis: Das Myon ist entweder noch da oder nicht. Das Messergebnis (21 %) muss deshalb in jedem Bezugssystem dasselbe sein. Nur die Erklärung ist eine andere.

Im Erdsystem sitzen beide Ereignisse an verschiedenen Orten, 10 km auseinander. Die Erde misst die Zeit dazwischen mit zwei Uhren, aber das Myon trägt nur **eine** Uhr bei sich – und die geht, von der Erde aus gesehen, langsam. Im Myonsystem passieren beide Ereignisse am selben Ort, nämlich beim Myon. Dort misst eine einzige Uhr die Zeit 3,35 μs; das ist die kürzeste Zeit, die man zwischen diesen Ereignissen messen kann. Die Strecke dagegen ist dort nicht mehr 10 km: Der Boden bewegt sich, und die Länge eines bewegten Maßstabs ist verkürzt.

Die [[eigenlaenge]] L₀ ist die Länge im Ruhesystem des Körpers – dort ist sie am größten. Wer sich relativ zu ihm bewegt, misst L = L₀ / γ, also weniger. Das gilt **nur in Bewegungsrichtung**; quer dazu bleibt alles unverändert (wie schon bei der Lichtuhr: Der Spiegelabstand ändert sich nicht).

Die Lage ist symmetrisch: Jeder hält die Länge des anderen für verkürzt. Das ist kein Widerspruch, denn „die Länge eines bewegten Körpers“ heißt: die Positionen von Anfang und Ende **gleichzeitig** im eigenen System messen. Die Gleichzeitigkeit hängt aber vom Bezugssystem ab. Erde und Rakete messen also nicht dasselbe, und beide haben recht.

Der Zahlenvergleich passt zusammen: Zeitdilatation und Längenkontraktion benutzen denselben Faktor γ. Im Erdsystem wird die Zeit durch γ geteilt, im Myonsystem die Strecke – beides ergibt 3,35 μs.`,
    zh: `关键的认识：时间和距离取决于参考系，而事件本身不取决于参考系。两个事件——“μ 子在高处产生”和“μ 子到达地面”——有确定的结果：μ 子要么还在，要么已经没了。所以测量结果（21 %）在任何参考系里都必须相同，不同的只是解释。

在地球参考系中，两个事件发生在不同地点，相距 10 km。地球用两只钟测量其间的时间，而 μ 子身上只带**一只**钟——从地球上看，它走得慢。在 μ 子参考系中，两个事件发生在同一地点，即 μ 子所在处。那里一只钟就测出时间 3.35 μs；这是这两个事件之间能测到的最短时间。而路程在那里不再是 10 km：地面在运动，运动的尺子长度缩短了。

[[eigenlaenge]] L₀ 是物体静止系中的长度——在那里它最大。相对它运动的人测得 L = L₀ / γ，即更小。这**只发生在运动方向上**；垂直方向保持不变（就像光钟里镜子的间距不变）。

情况是对称的：每个人都认为对方的长度缩短了。这不矛盾，因为“运动物体的长度”指的是：在自己的参考系中**同时**测量首尾的位置。而同时性取决于参考系。所以地球和火箭测的并不是同一件事，双方都是对的。

数字也吻合：时间膨胀和长度收缩用的是同一个因子 γ。在地球参考系中时间除以 γ，在 μ 子参考系中路程除以 γ——两者都得到 3.35 μs。`,
    en: `The key insight: time and distance depend on the frame, the events themselves do not. Two events – "muon is created up there" and "muon hits the ground" – have an unambiguous outcome: the muon is either still there or not. So the measured result (21 %) must be the same in every frame. Only the explanation differs.

In the Earth frame the two events happen at different places, 10 km apart. Earth measures the time in between with two clocks, but the muon carries only **one** clock – and seen from Earth it runs slow. In the muon frame both events happen at the same place, at the muon. There a single clock measures the time 3.35 μs; this is the shortest time one can measure between these events. The distance, however, is no longer 10 km there: the ground is moving, and the length of a moving rod is contracted.

The [[eigenlaenge|proper length]] L₀ is the length in the rest frame of the body – there it is greatest. Whoever moves relative to it measures L = L₀ / γ, which is less. This holds **only in the direction of motion**; across it everything stays unchanged (as with the light clock: the mirror distance does not change).

The situation is symmetric: each one regards the length of the other as contracted. This is no contradiction, because "the length of a moving body" means: measure the positions of its two ends **at the same time** in your own frame. But simultaneity depends on the frame. So Earth and rocket do not measure the same thing, and both are right.

The numbers fit together: time dilation and length contraction use the same factor γ. In the Earth frame the time is divided by γ, in the muon frame the distance – both give 3.35 μs.`
  },
  formula: {
    intro: {
      de: 'Die Längenkontraktion folgt aus der Zeitdilatation. Der Lorentzfaktor γ ist derselbe wie dort; er hängt nur von β = v / c ab.',
      zh: '长度收缩由时间膨胀推出。洛伦兹因子 γ 与那里相同，只取决于 β = v / c。',
      en: 'Length contraction follows from time dilation. The Lorentz factor γ is the same as there; it depends only on β = v / c.'
    },
    eq: 'L = L₀ / γ = L₀ · √(1 − v²/c²)    mit    γ = 1 / √(1 − v²/c²)',
    read: {
      de: 'L gleich L null durch Gamma; Gamma gleich eins durch Wurzel aus eins minus v Quadrat durch c Quadrat.',
      zh: 'L 等于 L₀ 除以 γ；γ 等于一除以根号下（一减 v² 除以 c²）。',
      en: 'L equals L-zero divided by gamma; gamma equals one over the square root of one minus v squared over c squared.'
    },
    symbols: [
      ['L', { de: 'Länge des bewegten Körpers in Bewegungsrichtung, im Bezugssystem des Beobachters, in m', zh: '运动物体沿运动方向的长度（在观察者的参考系中），单位 m', en: 'length of the moving body in the direction of motion, in the observer\'s frame, in m' }],
      ['L₀', { de: 'Eigenlänge: Länge im Ruhesystem des Körpers, in m', zh: '固有长度：物体静止系中的长度，单位 m', en: 'proper length: length in the rest frame of the body, in m' }],
      ['v', { de: 'Geschwindigkeit des Körpers relativ zum Beobachter, in m/s', zh: '物体相对观察者的速度，单位 m/s', en: 'speed of the body relative to the observer, in m/s' }],
      ['c', { de: 'Lichtgeschwindigkeit, c = 3,00 · 10⁸ m/s', zh: '光速，c = 3.00 · 10⁸ m/s', en: 'speed of light, c = 3.00 · 10⁸ m/s' }],
      ['γ', { de: 'Lorentzfaktor (ohne Einheit), immer ≥ 1', zh: '洛伦兹因子（无单位），总是 ≥ 1', en: 'Lorentz factor (no unit), always ≥ 1' }]
    ],
    example: {
      de: `**Rakete bei 0,6 · c:** γ = 1 / √(1 − 0,36) = 1 / 0,8 = 1,25. Also L = 100 m / 1,25 = **80 m**.

**Rakete bei 0,8 · c:** γ = 1 / √(1 − 0,64) = 1 / 0,6 ≈ 1,67. Also L = 100 m / 1,67 = **60 m**.

**Myon bei 0,995 · c:** γ = 1 / √(1 − 0,990) ≈ 10,01 (gerundet 10). Strecke im Myonsystem: 10 km / 10,01 ≈ **999 m**, also etwa 1 km. Flugzeit im Myonsystem: 999 m / (0,995 · 3,00 · 10⁸ m/s) ≈ 3,35 μs. Das sind 3,35 μs / 1,5 μs = 2,23 Halbwertszeiten, und der Anteil der Überlebenden ist 0,5²·²³ ≈ **0,21**.`,
      zh: `**0.6 · c 的火箭：** γ = 1 / √(1 − 0.36) = 1 / 0.8 = 1.25。所以 L = 100 m / 1.25 = **80 m**。

**0.8 · c 的火箭：** γ = 1 / √(1 − 0.64) = 1 / 0.6 ≈ 1.67。所以 L = 100 m / 1.67 = **60 m**。

**0.995 · c 的 μ 子：** γ = 1 / √(1 − 0.990) ≈ 10.01（取整为 10）。μ 子参考系中的路程：10 km / 10.01 ≈ **999 m**，即约 1 km。μ 子参考系中的飞行时间：999 m / (0.995 · 3.00 · 10⁸ m/s) ≈ 3.35 μs。即 3.35 μs / 1.5 μs = 2.23 个半衰期，存活比例为 0.5²·²³ ≈ **0.21**。`,
      en: `**Rocket at 0.6 · c:** γ = 1 / √(1 − 0.36) = 1 / 0.8 = 1.25. So L = 100 m / 1.25 = **80 m**.

**Rocket at 0.8 · c:** γ = 1 / √(1 − 0.64) = 1 / 0.6 ≈ 1.67. So L = 100 m / 1.67 = **60 m**.

**Muon at 0.995 · c:** γ = 1 / √(1 − 0.990) ≈ 10.01 (rounded 10). Distance in the muon frame: 10 km / 10.01 ≈ **999 m**, so about 1 km. Flight time in the muon frame: 999 m / (0.995 · 3.00 · 10⁸ m/s) ≈ 3.35 μs. That is 3.35 μs / 1.5 μs = 2.23 half-lives, and the surviving fraction is 0.5²·²³ ≈ **0.21**.`
    },
    deeper: {
      de: 'Wie kommt 1/γ zustande? Im Myonsystem ist die Flugzeit τ (Eigenzeit des Myons), im Erdsystem t = γ · τ. Die Erde sagt: Strecke = v · t = v · γ · τ = L₀. Das Myon sagt: Strecke = v · τ = L. Teilt man beide Gleichungen, folgt L = L₀ / γ. Die Längenkontraktion ist also nichts Zusätzliches, sondern die Zeitdilatation, von der anderen Seite gerechnet.',
      zh: '1/γ 是怎么来的？在 μ 子参考系中飞行时间是 τ（μ 子的固有时间），在地球参考系中是 t = γ · τ。地球说：路程 = v · t = v · γ · τ = L₀。μ 子说：路程 = v · τ = L。两式相除得 L = L₀ / γ。所以长度收缩不是额外的东西，而是从另一边来算的时间膨胀。',
      en: 'Where does 1/γ come from? In the muon frame the flight time is τ (proper time of the muon), in the Earth frame it is t = γ · τ. Earth says: distance = v · t = v · γ · τ = L₀. The muon says: distance = v · τ = L. Dividing the two gives L = L₀ / γ. So length contraction is nothing extra, but time dilation counted from the other side.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Rakete wird wirklich zusammengedrückt, sie ist eine Schicht dünner geworden.“', zh: '“火箭真的被压扁了，变薄了一层。”', en: '"The rocket is really squashed, it has become thinner."' },
      fix: {
        de: 'Es wirkt keine Kraft, und im Ruhesystem der Rakete ist sie weiterhin 100 m lang. Die Verkürzung ist eine Eigenschaft der Messung von einem System aus, relativ zu dem sich die Rakete bewegt. Sie betrifft außerdem nur die Länge in Bewegungsrichtung, nicht den Durchmesser.',
        zh: '这里没有任何力作用，在火箭自己的静止系中它仍然长 100 m。缩短是从一个相对火箭运动的参考系来测量时的性质。它还只涉及运动方向上的长度，不涉及直径。',
        en: 'No force acts, and in the rest frame of the rocket it is still 100 m long. The contraction is a property of the measurement from a frame relative to which the rocket moves. It also concerns only the length in the direction of motion, not the diameter.'
      }
    },
    {
      claim: { de: '„Entweder verlängert sich die Lebensdauer des Myons oder die Strecke verkürzt sich – nur eines davon ist wahr.“', zh: '“要么 μ 子的寿命变长，要么路程变短——只有一个是真的。”', en: '"Either the muon\'s lifetime gets longer or the distance gets shorter – only one of them is true."' },
      fix: {
        de: 'Beides ist richtig, aber in verschiedenen Bezugssystemen. Im Erdsystem wird die Zeit gedehnt, im Myonsystem die Strecke verkürzt. Man darf nicht beides im selben System anwenden – das würde den Effekt doppelt zählen (es kämen deutlich mehr als 21 % an). Das Messergebnis ist in beiden Systemen gleich.',
        zh: '两者都对，但在不同的参考系中。在地球参考系中时间被拉长，在 μ 子参考系中路程缩短。不能在同一个参考系里两个都用——那样效应就算了两遍（到达的就会远多于 21 %）。测量结果在两个参考系中相同。',
        en: 'Both are right, but in different frames. In the Earth frame the time is stretched, in the muon frame the distance is contracted. One must not apply both in the same frame – that would count the effect twice (far more than 21 % would arrive). The measured result is the same in both frames.'
      }
    },
    {
      claim: { de: '„Bewegte Körper werden länger, schließlich haben sie mehr Energie.“', zh: '“运动的物体会变长，毕竟它们有更多能量。”', en: '"Moving bodies get longer, after all they have more energy."' },
      fix: {
        de: 'Es ist umgekehrt: L = L₀ / γ ist wegen γ ≥ 1 nie größer als L₀. Die Eigenlänge L₀ ist die **größte** Länge, die ein Beobachter messen kann. Die Energie spielt für diese Formel keine Rolle.',
        zh: '恰好相反：因为 γ ≥ 1，L = L₀ / γ 永远不会大于 L₀。固有长度 L₀ 是观察者能测到的**最大**长度。这个公式与能量无关。',
        en: 'It is the other way round: because γ ≥ 1, L = L₀ / γ is never greater than L₀. The proper length L₀ is the **greatest** length an observer can measure. Energy plays no role in this formula.'
      }
    },
    {
      claim: { de: '„Die Besatzung der Rakete merkt, dass ihre Rakete kürzer wird.“', zh: '“火箭上的乘员能感觉到自己的火箭变短了。”', en: '"The crew of the rocket notices that their rocket gets shorter."' },
      fix: {
        de: 'Die Besatzung ruht relativ zur Rakete und misst immer die Eigenlänge L₀ = 100 m. Verkürzt sieht sie stattdessen den vorbeifliegenden Bahnsteig: nur 80 m bei 0,6 · c.',
        zh: '乘员相对火箭静止，测得的永远是固有长度 L₀ = 100 m。他们看到缩短的是飞过的站台：0.6 · c 时只有 80 m。',
        en: 'The crew is at rest relative to the rocket and always measures the proper length L₀ = 100 m. What it sees contracted is the platform flying past: only 80 m at 0.6 · c.'
      }
    }
  ],
  life: {
    de: `**Höhenstrahlung:** Auf jeden Quadratzentimeter Erdoberfläche treffen pro Minute etwa ein Myon. Dass sie so weit kommen, ist ein Alltagsbeweis der Relativitätstheorie – man kann sie mit einfachen Detektoren nachweisen. Wichtig: Die Myonen haben in Wirklichkeit unterschiedliche Geschwindigkeiten und entstehen in verschiedenen Höhen; die 21 % gelten nur für das vereinfachte Modell im Experiment.

**Teilchenbeschleuniger:** In Ringbeschleunigern wie dem LHC im CERN fliegen Protonen mit γ von mehreren Tausend. Für sie ist der 27 km lange Ring im Ruhesystem winzig kurz; für die Techniker ist er 27 km lang. Instabile Teilchen wie Myonen werden in Speicherringen länger „am Leben“ gehalten, genau wie es die Zeitdilatation vorhersagt.

**GPS:** Auch hier spielt die Relativitätstheorie hinein, allerdings über Zeitdilatation der Satellitenuhren (und die Gravitation), nicht über Längenkontraktion.

Im nächsten Abschnitt der Mechanik wechseln wir von sehr schnellen Teilchen zu strömenden Stoffen: Die nächste Lektion heißt „Strömungen: Kontinuität und Bernoulli“.`,
    zh: `**宇宙射线：** 每分钟大约有一个 μ 子落在地表每平方厘米上。它们能走这么远，是相对论在日常中的证据——用简单的探测器就能测到它们。要注意：真实的 μ 子速度各不相同，产生的高度也不同；21 % 只适用于实验里的简化模型。

**粒子加速器：** 在 CERN 的 LHC 这样的环形加速器中，质子的 γ 达到几千。对它们来说，27 km 长的环在自己的静止系中极短；对技术人员来说它则是 27 km 长。像 μ 子这样的不稳定粒子在储存环里能“活”得更久，正如时间膨胀所预言的。

**GPS：** 这里也涉及相对论，但是通过卫星钟的时间膨胀（以及引力），而不是长度收缩。

在力学的下一部分，我们从极快的粒子转向流动的物质：下一节课是“流体：连续性方程与伯努利原理”。`,
    en: `**Cosmic rays:** about one muon per minute hits each square centimetre of the Earth's surface. That they get this far is an everyday proof of relativity – they can be detected with simple detectors. Important: real muons have different speeds and are created at different altitudes; the 21 % holds only for the simplified model in the experiment.

**Particle accelerators:** in ring accelerators such as the LHC at CERN protons fly with γ of several thousand. For them the 27 km ring is tiny in their rest frame; for the technicians it is 27 km long. Unstable particles such as muons are kept "alive" longer in storage rings, exactly as time dilation predicts.

**GPS:** relativity matters here too, but through time dilation of the satellite clocks (and gravity), not through length contraction.

In the next part of mechanics we move from very fast particles to flowing matter: the next lesson is called "Flow: continuity and Bernoulli".`
  },
  quiz: [
    {
      q: { de: 'Ein Stab hat die Eigenlänge 10 m und fliegt in Längsrichtung mit 0,6 · c (γ = 1,25) an dir vorbei. Welche Länge misst du?', zh: '一根棍子固有长度 10 m，沿长度方向以 0.6 · c（γ = 1.25）从你身旁飞过。你测得多长？', en: 'A rod has proper length 10 m and flies past you along its length at 0.6 · c (γ = 1.25). What length do you measure?' },
      options: [
        { de: '8 m', zh: '8 m', en: '8 m' },
        { de: '12,5 m', zh: '12.5 m', en: '12.5 m' },
        { de: '10 m', zh: '10 m', en: '10 m' }
      ],
      answer: 0,
      explain: { de: 'L = L₀ / γ = 10 m / 1,25 = 8 m. Bewegte Körper sind in Bewegungsrichtung kürzer, nie länger als die Eigenlänge.', zh: 'L = L₀ / γ = 10 m / 1.25 = 8 m。运动的物体沿运动方向变短，绝不会比固有长度更长。', en: 'L = L₀ / γ = 10 m / 1.25 = 8 m. Moving bodies are shorter in the direction of motion, never longer than the proper length.' }
    },
    {
      q: { de: 'Im Modell des Experiments (v = 0,995 · c, 10 km Atmosphäre im Erdsystem): Wie dick ist die Atmosphäre im Ruhesystem des Myons?', zh: '在实验的模型中（v = 0.995 · c，地球参考系中大气层 10 km）：在 μ 子的静止系中大气层有多厚？', en: 'In the model of the experiment (v = 0.995 · c, 10 km atmosphere in the Earth frame): how thick is the atmosphere in the rest frame of the muon?' },
      options: [
        { de: 'Etwa 1 km', zh: '约 1 km', en: 'About 1 km' },
        { de: '10 km', zh: '10 km', en: '10 km' },
        { de: 'Etwa 100 km', zh: '约 100 km', en: 'About 100 km' }
      ],
      answer: 0,
      explain: { de: 'Die 10 km sind die Länge im System, in dem die Atmosphäre ruht (Eigenlänge). Das Myon bewegt sich relativ dazu, also misst es L = 10 km / 10 ≈ 1 km.', zh: '10 km 是大气层静止的参考系中的长度（固有长度）。μ 子相对它运动，所以测得 L = 10 km / 10 ≈ 1 km。', en: 'The 10 km is the length in the frame in which the atmosphere is at rest (proper length). The muon moves relative to it, so it measures L = 10 km / 10 ≈ 1 km.' }
    },
    {
      q: { de: 'Warum darf man bei der Myonen-Rechnung nicht im Erdsystem zugleich die Zeit dehnen und die Strecke verkürzen?', zh: '为什么在 μ 子的计算中，不能在地球参考系里同时拉长时间又缩短路程？', en: 'Why must one not, in the muon calculation, both stretch the time and contract the distance in the Earth frame?' },
      options: [
        { de: 'Im Erdsystem ruht die Atmosphäre, ihre 10 km sind dort die Eigenlänge; nur die Uhr des Myons geht langsam. Beides zugleich würde den Effekt doppelt zählen.', zh: '在地球参考系中大气层静止，它的 10 km 就是固有长度；只有 μ 子的钟走得慢。两者同时用会把效应算两遍。', en: 'In the Earth frame the atmosphere is at rest, its 10 km are the proper length there; only the muon\'s clock runs slow. Doing both would count the effect twice.' },
        { de: 'Weil die Längenkontraktion nur für Körper gilt, die schneller als das Licht fliegen.', zh: '因为长度收缩只对比光速更快的物体成立。', en: 'Because length contraction only applies to bodies that fly faster than light.' },
        { de: 'Weil die Zeitdilatation im Erdsystem nur bei Teilchen unter 0,5 · c auftritt.', zh: '因为在地球参考系中，时间膨胀只出现在低于 0.5 · c 的粒子上。', en: 'Because time dilation in the Earth frame only occurs for particles below 0.5 · c.' }
      ],
      answer: 0,
      explain: { de: 'Länge und Zeit werden immer im selben Bezugssystem betrachtet. Im Erdsystem: Zeit gedehnt, Strecke 10 km. Im Myonsystem: Zeit 3,35 μs ohne Dehnung, Strecke verkürzt. Beide Wege führen auf 21 %.', zh: '长度和时间必须在同一个参考系中考虑。地球参考系：时间膨胀，路程 10 km。μ 子参考系：时间 3.35 μs 无需膨胀，路程缩短。两条路都得到 21 %。', en: 'Length and time are always considered in the same frame. Earth frame: time stretched, distance 10 km. Muon frame: time 3.35 μs without stretching, distance contracted. Both ways lead to 21 %.' }
    }
  ],
  ledger: [
    { v: 33.5, calc: () => 1e4 / (0.995 * 3e8) * 1e6, note: 'flight time in Earth frame in μs (10 km at 0.995 c)' },
    { v: 22.3, calc: () => (1e4 / (0.995 * 3e8) * 1e6) / 1.5, note: 'half-lives in Newtonian calc' },
    { v: 0.00002, calc: () => 0.5 ** 22.3 * 100, approx: true, note: 'Newtonian survival fraction in %' },
    { v: 3.35, calc: () => 1e4 / (0.995 * 3e8) * 1e6 / 10, note: 'muon proper flight time in μs (γ = 10)' },
    { v: 2.23, calc: () => 3.35 / 1.5, note: 'half-lives with dilation' },
    { v: 21, calc: () => 0.5 ** 2.23 * 100, approx: true, note: 'survival fraction in %' },
    { v: 0.21, calc: () => 0.5 ** 2.23, approx: true, note: 'survival fraction' },
    { v: 210, calc: () => 1000 * 0.21, note: 'about 210 of 1000 muons' },
    { v: 999, calc: () => 1e4 / 10.01, approx: true, note: 'contracted atmosphere in m' },
    { v: 80, calc: () => 100 / 1.25, note: 'rocket at 0.6 c in m' },
    { v: 60, calc: () => 100 / (1 / 0.6), approx: true, note: 'rocket at 0.8 c in m' },
    { v: 1.25, calc: () => 1 / Math.sqrt(1 - 0.36), note: 'γ at 0.6 c' },
    { v: 1.67, calc: () => 1 / Math.sqrt(1 - 0.64), approx: true, note: 'γ at 0.8 c' },
    { v: 0.8, calc: () => Math.sqrt(1 - 0.36), note: 'sqrt(1-0.36)' },
    { v: 0.6, calc: () => Math.sqrt(1 - 0.64), note: 'sqrt(1-0.64)' },
    { v: 0.36, calc: () => 0.6 ** 2, note: 'β² at 0.6' },
    { v: 0.64, calc: () => 0.8 ** 2, note: 'β² at 0.8' },
    { v: 10, calc: () => 1 / Math.sqrt(1 - 0.995 ** 2), approx: true, note: 'γ at 0.995 c' },
    { v: 10.01, calc: () => 1 / Math.sqrt(1 - 0.995 ** 2), approx: true, note: 'γ at 0.995 c, exact' },
    { v: 0.99, calc: () => 0.995 ** 2, approx: true, note: 'β² at 0.995' },
    { v: 8, calc: () => 10 / 1.25, note: 'quiz 1: rod length' },
    { v: 12.5, calc: () => 10 * 1.25, note: 'quiz 1 wrong option' }
  ]
});
