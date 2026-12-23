/* R-D09 · Wissen: Geschwindigkeitsgesetz und Reaktionsordnung / 速率方程与反应级数 / Rate law and reaction order */
Lab.deep({
  id: 'R-D09',
  lead: {
    de: 'Wie schnell eine Reaktion läuft, hängt von den Konzentrationen der Stoffe ab. Das **Geschwindigkeitsgesetz** sagt, wie genau: v = k · cᵐ(A) · cⁿ(B). Die Exponenten m und n, die **Reaktionsordnungen**, muss man messen.',
    zh: '反应进行得多快，取决于各物质的浓度。**速率方程**说明具体的关系：v = k · cᵐ(A) · cⁿ(B)。指数 m 和 n 叫做**反应级数**，必须通过测量得到。',
    en: 'How fast a reaction runs depends on the concentrations of the substances. The **rate law** says exactly how: v = k · cᵐ(A) · cⁿ(B). The exponents m and n, the **reaction orders**, have to be measured.'
  },
  seen: {
    de: `**Das Modell.** Im Kasten flogen A-Teilchen (blau) und B-Teilchen (orange) umher. Der Knopf **Messen (300 s)** ließ das Modell 300 Sekunden Modellzeit rechnen und zählte die Stöße zwischen A und B. Die Anzeige nennt daraus die Stöße pro Sekunde. Jeder solche Stoß gilt als Reaktion, und die Teilchen werden dabei nicht verbraucht. Die Zahl der Stöße pro Sekunde steht deshalb für die **Anfangsgeschwindigkeit**. Das Volumen des Kastens bleibt gleich, also steht die Teilchenzahl für die [[konzentration]].

**Der Bezugswert.** Für 10 A und 10 B hast du etwa 1,8 Stöße pro Sekunde gemessen.

**Deine Vorhersage** betraf die doppelte Zahl an A-Teilchen. Danach hast du gemessen und jedes Mal eine Konzentration oder beide verändert. Die Tabelle „Messwerte“ zeigte dann die ersten drei Spalten; die letzte ist daraus berechnet:

<table><tr><th>n(A)</th><th>n(B)</th><th>Stöße/s</th><th>Vielfaches des Bezugswerts</th></tr><tr><td>10</td><td>10</td><td>1,8</td><td>1</td></tr><tr><td>20</td><td>10</td><td>3,6</td><td>2,0</td></tr><tr><td>10</td><td>20</td><td>3,4</td><td>1,9</td></tr><tr><td>20</td><td>20</td><td>7,2</td><td>4,0</td></tr></table>

Verdoppelt man nur A, verdoppelt sich die Stoßzahl. Verdoppelt man nur B, ebenfalls ungefähr: 1,9 statt 2. Verdoppelt man beide, wird sie viermal so groß. Die kleine Abweichung ist die zufällige Streuung einer Zählung, wie in einem echten Experiment. Misst du eine Einstellung ein zweites Mal, zeigt das Modell allerdings denselben Wert.`,
    zh: `**模型。** 箱子里 A 粒子（蓝色）和 B 粒子（橙色）四处飞动。按钮**测量（300 s）**让模型计算 300 秒的模型时间，并统计 A 与 B 之间的碰撞。读数由此给出每秒的碰撞次数。每次这样的碰撞都算作一次反应，而粒子并不被消耗。因此每秒碰撞次数代表**初始速率**。箱子的体积不变，所以粒子数代表[[konzentration]]。

**参照值。** 10 个 A 和 10 个 B 时，你测得每秒大约 1.8 次碰撞。

**你的预测**针对的是 A 粒子数加倍。之后你进行了测量，每次改变一种或两种浓度。“测量值”表格显示出下表的前三列；最后一列由此算出：

<table><tr><th>n(A)</th><th>n(B)</th><th>碰撞/秒</th><th>参照值的倍数</th></tr><tr><td>10</td><td>10</td><td>1.8</td><td>1</td></tr><tr><td>20</td><td>10</td><td>3.6</td><td>2.0</td></tr><tr><td>10</td><td>20</td><td>3.4</td><td>1.9</td></tr><tr><td>20</td><td>20</td><td>7.2</td><td>4.0</td></tr></table>

只把 A 加倍，碰撞次数加倍。只把 B 加倍，也大约加倍：是 1.9 而不是 2。两者都加倍，就变为四倍。这个小偏差是计数的随机波动，和真实实验一样。不过，对同一设置再测一次，模型会给出相同的数值。`,
    en: `**The model.** A particles (blue) and B particles (orange) flew about in the box. The button **Measure (300 s)** let the model compute 300 seconds of model time and counted the collisions between A and B. From this the readout gives the collisions per second. Every such collision counts as a reaction, and no particles are used up. So the number of collisions per second stands for the **initial rate**. The volume of the box stays the same, so the number of particles stands for the [[konzentration]].

**The reference value.** For 10 A and 10 B you measured about 1.8 collisions per second.

**Your prediction** was about twice the number of A particles. Then you measured, each time changing one concentration or both. The table "Measurements" then showed the first three columns; the last one is calculated from them:

<table><tr><th>n(A)</th><th>n(B)</th><th>collisions/s</th><th>multiple of the reference</th></tr><tr><td>10</td><td>10</td><td>1.8</td><td>1</td></tr><tr><td>20</td><td>10</td><td>3.6</td><td>2.0</td></tr><tr><td>10</td><td>20</td><td>3.4</td><td>1.9</td></tr><tr><td>20</td><td>20</td><td>7.2</td><td>4.0</td></tr></table>

Doubling only A doubles the number of collisions. Doubling only B does so too, roughly: 1.9 instead of 2. Doubling both makes it four times as large. The small deviation is the random scatter of a count, as in a real experiment. If you measure the same setting again, however, the model shows the same value.`
  },
  why: {
    de: `**Warum ein Produkt?** Nach der [[stosstheorie]] können zwei Teilchen nur reagieren, wenn sie zusammenstoßen. Stell dir ein einzelnes A-Teilchen vor: Sind doppelt so viele B-Teilchen im Kasten, trifft es pro Sekunde doppelt so oft auf eines. Und sind außerdem doppelt so viele A-Teilchen da, passiert das doppelt so vielen. Zusammen: 2 · 2 = 4. Die Zahl der möglichen Paare aus einem A und einem B ist n(A) · n(B): 100 bei 10 und 10, 400 bei 20 und 20. Wie bei einem Ball mit Tanzpaaren: Die Zahl der möglichen Paare wächst mit beiden Gruppen.

**Die Reaktionsgeschwindigkeit** [[reaktionsgeschwindigkeit|v]] ist die Änderung der Konzentration pro Zeit, zum Beispiel v = −Δc(A)/Δt. Das Minuszeichen macht v positiv, weil c(A) abnimmt. Während einer echten Reaktion werden die Ausgangsstoffe verbraucht, und v sinkt meist. Deshalb misst man ganz am Anfang, solange die Konzentrationen noch fast die eingewogenen sind.

**Nicht jeder Stoß führt zum Ziel.** Im Modell reagiert jedes Paar, das zusammenstößt. Echte Teilchen brauchen genug Energie, die Aktivierungsenergie, und oft auch die richtige Ausrichtung. Das steckt in der Konstante k. Sie hängt von der Temperatur und von einem Katalysator ab, aber nicht von den Konzentrationen.

**Warum nicht aus der Gleichung?** Die Reaktionsgleichung zeigt nur Anfang und Ende. Viele Reaktionen laufen in mehreren Einzelschritten ab, und ein langsamer Schritt bremst alles. Bei der SN1-Reaktion löst sich zuerst langsam das Br⁻ vom Molekül (CH₃)₃CBr. Erst danach reagiert das Teilchen schnell mit OH⁻. Mehr OH⁻ beschleunigt den langsamen Schritt nicht, deshalb kommt c(OH⁻) im Gesetz nicht vor.`,
    zh: `**为什么是乘积？** 根据[[stosstheorie]]，两个粒子只有相互碰撞才能反应。设想一个 A 粒子：箱子里的 B 粒子数加倍，它每秒碰到 B 的次数就加倍。如果 A 粒子数也加倍，经历这种情况的粒子就多一倍。合起来：2 · 2 = 4。由一个 A 和一个 B 组成的可能配对数是 n(A) · n(B)：10 和 10 时为 100，20 和 20 时为 400。就像舞会上的舞伴：可能的组合数随两组人数一起增长。

**[[reaktionsgeschwindigkeit]]** v 是单位时间内浓度的变化，例如 v = −Δc(A)/Δt。负号使 v 为正，因为 c(A) 在减小。在真实反应中反应物不断消耗，v 通常会下降。所以要在刚开始时测量，这时浓度几乎还等于配制时的浓度。

**并非每次碰撞都有效。** 模型中每一对相撞的粒子都反应。真实粒子需要足够的能量，即活化能，常常还需要合适的取向。这些都包含在常数 k 里。k 取决于温度和催化剂，但与浓度无关。

**为什么不能从方程式读出？** 反应方程式只表示开始和结束。许多反应分几步进行，其中慢的一步限制了整个反应。在 SN1 反应中，(CH₃)₃CBr 分子先缓慢地脱去 Br⁻，之后生成的粒子才很快与 OH⁻ 反应。OH⁻ 再多也不能加快慢步骤，所以 c(OH⁻) 不出现在速率方程中。`,
    en: `**Why a product?** According to [[stosstheorie|collision theory]] two particles can react only if they collide. Picture a single A particle: with twice as many B particles in the box it runs into one twice as often per second. And if there are also twice as many A particles, this happens to twice as many of them. Together: 2 · 2 = 4. The number of possible pairs of one A and one B is n(A) · n(B): 100 for 10 and 10, 400 for 20 and 20. It is like dance partners at a ball: the number of possible couples grows with both groups.

**The [[reaktionsgeschwindigkeit]]** v is the change in concentration per time, for example v = −Δc(A)/Δt. The minus sign makes v positive, because c(A) decreases. During a real reaction the reactants are used up and v usually falls. So you measure right at the start, while the concentrations are still almost the ones you prepared.

**Not every collision succeeds.** In the model every pair that collides reacts. Real particles need enough energy, the activation energy, and often the right orientation too. That is contained in the constant k. It depends on the temperature and on a catalyst, but not on the concentrations.

**Why not from the equation?** The reaction equation shows only the start and the end. Many reactions run in several single steps, and a slow step holds everything back. In the SN1 reaction Br⁻ first slowly leaves the molecule (CH₃)₃CBr. Only then does the particle react quickly with OH⁻. More OH⁻ does not speed up the slow step, so c(OH⁻) does not appear in the law.`
  },
  formula: {
    intro: {
      de: 'Das Geschwindigkeitsgesetz für eine Reaktion mit den Ausgangsstoffen A und B hat oft diese Form (m und n findet man durch Messen):',
      zh: '反应物为 A 和 B 的反应，其速率方程常有如下形式（m 和 n 通过测量确定）：',
      en: 'The rate law for a reaction with the reactants A and B often has this form (m and n are found by measuring):'
    },
    eq: 'v = k · cᵐ(A) · cⁿ(B)',
    read: {
      de: '„v gleich k mal c von A hoch m mal c von B hoch n“; die Gesamtordnung ist m + n.',
      zh: '“v 等于 k 乘以 c(A) 的 m 次方再乘以 c(B) 的 n 次方”；总反应级数为 m + n。',
      en: '"v equals k times c of A to the m times c of B to the n"; the overall order is m + n.'
    },
    symbols: [
      ['v', { de: 'Reaktionsgeschwindigkeit, in mol/(L·s)', zh: '反应速率，单位 mol/(L·s)', en: 'rate of reaction, in mol/(L·s)' }],
      ['k', { de: 'Geschwindigkeitskonstante; die Einheit hängt von der Gesamtordnung ab, bei Ordnung 2: L/(mol·s)', zh: '速率常数；单位取决于总级数，总级数为 2 时是 L/(mol·s)', en: 'rate constant; its unit depends on the overall order, for order 2: L/(mol·s)' }],
      ['c(A), c(B)', { de: 'Konzentrationen der Ausgangsstoffe, in mol/L', zh: '反应物的浓度，单位 mol/L', en: 'concentrations of the reactants, in mol/L' }],
      ['m, n', { de: 'Reaktionsordnung bezüglich A und bezüglich B (ohne Einheit)', zh: '对 A 和对 B 的反应级数（无单位）', en: 'reaction order in A and in B (no unit)' }]
    ],
    example: {
      de: 'Im Modell ist m = n = 1. Statt Konzentrationen setzt du die Teilchenzahlen ein. Aus dem Bezugswert folgt k = 1,8 / (10 · 10) = 0,018 Stöße pro Sekunde und Paar. Für 20 A und 20 B sagt das Gesetz v = 0,018 · 20 · 20 = 7,2 Stöße pro Sekunde voraus. Genau das hast du gemessen.',
      zh: '模型中 m = n = 1。用粒子数代替浓度代入。由参照值得 k = 1.8 / (10 · 10) = 0.018（每对每秒的碰撞次数）。对 20 个 A 和 20 个 B，速率方程预言 v = 0.018 · 20 · 20 = 7.2 次/秒。这正是你测到的。',
      en: 'In the model m = n = 1. Put in the particle numbers instead of concentrations. The reference value gives k = 1.8 / (10 · 10) = 0.018 collisions per second and pair. For 20 A and 20 B the law predicts v = 0.018 · 20 · 20 = 7.2 collisions per second. That is exactly what you measured.'
    },
    deeper: {
      de: `**Ordnung aus zwei Messungen.** Man ändert nur c(A). Dann kürzen sich k und cⁿ(B) heraus: v₂ / v₁ = (c₂ / c₁)ᵐ. Logarithmieren ergibt m = lg(v₂ / v₁) / lg(c₂ / c₁). Für B geht es genauso: Mit den Werten für 10 und 20 B-Teilchen (A fest) erhält man n = lg(3,4 / 1,8) / lg 2 ≈ 0,92. Das liegt bei 1; der Rest ist Streuung der Zählung. Dieses Vorgehen heißt **Methode der Anfangsgeschwindigkeiten**.`,
      zh: `**由两次测量求级数。** 只改变 c(A)。这样 k 和 cⁿ(B) 可以约去：v₂ / v₁ = (c₂ / c₁)ᵐ。取对数得 m = lg(v₂ / v₁) / lg(c₂ / c₁)。对 B 同样处理：用 10 个和 20 个 B 粒子的数值（A 不变）可得 n = lg(3.4 / 1.8) / lg 2 ≈ 0.92。这接近 1，其余是计数的波动。这种做法叫**初始速率法**。`,
      en: `**The order from two measurements.** Change only c(A). Then k and cⁿ(B) cancel: v₂ / v₁ = (c₂ / c₁)ᵐ. Taking logarithms gives m = lg(v₂ / v₁) / lg(c₂ / c₁). B works the same way: with the values for 10 and 20 B particles (A fixed) you get n = lg(3.4 / 1.8) / lg 2 ≈ 0.92. That is close to 1; the rest is scatter of the count. This procedure is called the **method of initial rates**.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Reaktionsordnungen sind die Zahlen aus der Reaktionsgleichung.“', zh: '“反应级数就是反应方程式中的系数。”', en: '"The reaction orders are the numbers in the reaction equation."' },
      fix: { de: 'Sicher ist das nur bei einem einzelnen Elementarschritt. Im Allgemeinen muss man die Ordnungen messen. Bei der SN1-Reaktion steht OH⁻ in der Gleichung, seine Ordnung ist aber 0.', zh: '只有单个基元反应才一定如此。一般情况下级数必须测量。在 SN1 反应中，OH⁻ 出现在方程式里，但它的级数是 0。', en: 'That is certain only for a single elementary step. In general the orders have to be measured. In the SN1 reaction OH⁻ is in the equation, but its order is 0.' }
    },
    {
      claim: { de: '„Verdoppelt man irgendeine Konzentration, verdoppelt sich die Geschwindigkeit.“', zh: '“任何一种浓度加倍，速率就加倍。”', en: '"Doubling any concentration doubles the rate."' },
      fix: { de: 'Das gilt nur für Ordnung 1. Bei Ordnung 2 wird v viermal so groß, bei Ordnung 0 ändert sich nichts.', zh: '这只对 1 级成立。2 级时 v 变为四倍，0 级时 v 不变。', en: 'This holds only for order 1. For order 2, v becomes four times as large; for order 0 nothing changes.' }
    },
    {
      claim: { de: '„k wird größer, wenn man die Konzentration erhöht.“', zh: '“浓度增大，k 就变大。”', en: '"k gets larger when the concentration is raised."' },
      fix: { de: 'Die Konzentration kann v ändern, aber nicht k. Bei gleicher Temperatur und gleichem Katalysator bleibt k konstant.', zh: '浓度可以改变 v，但不能改变 k。在相同温度和相同催化剂下，k 保持不变。', en: 'The concentration can change v, but not k. At the same temperature and with the same catalyst, k stays constant.' }
    },
    {
      claim: { de: '„Ein Stoff mit Ordnung 0 nimmt an der Reaktion gar nicht teil.“', zh: '“级数为 0 的物质根本不参加反应。”', en: '"A substance with order 0 does not take part in the reaction at all."' },
      fix: { de: 'Er kann sehr wohl verbraucht werden, etwa in einem schnellen Schritt nach dem langsamen. Nur seine Konzentration ändert die Geschwindigkeit nicht, solange genug davon da ist.', zh: '它完全可以被消耗，例如在慢步骤之后的快步骤中。只是只要它足够多，它的浓度就不影响速率。', en: 'It can very well be used up, for example in a fast step after the slow one. Only its concentration does not change the rate, as long as there is enough of it.' }
    }
  ],
  life: {
    de: `Die **Glimmspanprobe** zeigt den Einfluss der Konzentration: In reinem Sauerstoff flammt ein glimmender Holzspan auf, weil dort viel mehr Sauerstoffteilchen auf das Holz treffen als in Luft. In der **Industrie** braucht man Geschwindigkeitsgesetze, um Reaktoren zu planen: Wie groß muss der Behälter sein, damit genug Produkt entsteht? Und in der **Medizin** will man wissen, wie schnell der Körper einen Wirkstoff abbaut, damit man die nächste Dosis richtig wählt.

Wie lange dauert es, bis die Hälfte eines Stoffes verbraucht ist? Das hängt unter anderem von der Ordnung ab, zum Beispiel 0 oder 1, und darum geht es in der nächsten Lektion: **Halbwertszeit: Reaktionen 0. und 1. Ordnung**.`,
    zh: `**带火星木条实验**体现了浓度的影响：带火星的木条在纯氧中会复燃，因为那里撞到木头上的氧气粒子比空气中多得多。在**工业**上，设计反应器需要速率方程：容器要多大，才能得到足够的产物？在**医学**上，人们想知道身体分解药物有多快，以便正确选择下一次剂量。

一种物质消耗掉一半需要多长时间？这与反应级数有关（例如 0 级或 1 级），这正是下一课的内容：**半衰期：零级与一级反应**。`,
    en: `The **glowing splint test** shows the effect of concentration: in pure oxygen a glowing wooden splint bursts into flame, because far more oxygen particles hit the wood there than in air. In **industry** rate laws are needed to design reactors: how large must the vessel be so that enough product forms? And in **medicine** people want to know how fast the body breaks down a drug, so that the next dose is chosen correctly.

How long does it take until half of a substance has been used up? That depends, among other things, on the order, for example 0 or 1, and it is the topic of the next lesson: **Half-life: zero- and first-order reactions**.`
  },
  quiz: [
    {
      q: { de: 'Für eine Reaktion gilt v = k · c(A) · c²(B). Man verdoppelt c(A) und c(B), die Temperatur bleibt gleich. Wie ändert sich v?', zh: '某反应 v = k · c(A) · c²(B)。把 c(A) 和 c(B) 都加倍，温度不变。v 如何变化？', en: 'For a reaction v = k · c(A) · c²(B). c(A) and c(B) are both doubled, the temperature stays the same. How does v change?' },
      options: [
        { de: 'v wird 8-mal so groß.', zh: 'v 变为 8 倍。', en: 'v becomes 8 times as large.' },
        { de: 'v wird 4-mal so groß.', zh: 'v 变为 4 倍。', en: 'v becomes 4 times as large.' },
        { de: 'v wird 6-mal so groß.', zh: 'v 变为 6 倍。', en: 'v becomes 6 times as large.' }
      ],
      answer: 0,
      explain: { de: 'Faktor 2 aus c(A) und 2² = 4 aus c(B): 2 · 4 = 8.', zh: 'c(A) 带来因子 2，c(B) 带来 2² = 4：2 · 4 = 8。', en: 'A factor 2 from c(A) and 2² = 4 from c(B): 2 · 4 = 8.' }
    },
    {
      q: { de: 'Man verdoppelt nur c(A), alles andere bleibt gleich. Die Anfangsgeschwindigkeit wird 4-mal so groß. Welche Ordnung hat die Reaktion bezüglich A?', zh: '只把 c(A) 加倍，其他条件不变。初始速率变为 4 倍。反应对 A 是几级？', en: 'Only c(A) is doubled, everything else stays the same. The initial rate becomes 4 times as large. What is the order in A?' },
      options: [
        { de: '2. Ordnung', zh: '2 级', en: 'order 2' },
        { de: '1. Ordnung', zh: '1 级', en: 'order 1' },
        { de: '4. Ordnung', zh: '4 级', en: 'order 4' }
      ],
      answer: 0,
      explain: { de: '2ᵐ = 4 gilt nur für m = 2.', zh: '只有 m = 2 时 2ᵐ = 4 成立。', en: '2ᵐ = 4 holds only for m = 2.' }
    },
    {
      q: { de: 'v wird in mol/(L·s) angegeben, c in mol/L. Welche Einheit hat k in v = k · c(A) · c(B)?', zh: 'v 的单位是 mol/(L·s)，c 的单位是 mol/L。在 v = k · c(A) · c(B) 中 k 的单位是什么？', en: 'v is given in mol/(L·s), c in mol/L. What is the unit of k in v = k · c(A) · c(B)?' },
      options: [
        { de: 'L/(mol·s)', zh: 'L/(mol·s)', en: 'L/(mol·s)' },
        { de: '1/s', zh: '1/s', en: '1/s' },
        { de: 'mol/(L·s)', zh: 'mol/(L·s)', en: 'mol/(L·s)' }
      ],
      answer: 0,
      explain: { de: 'k = v / (c(A) · c(B)), also (mol/(L·s)) / (mol²/L²) = L/(mol·s).', zh: 'k = v / (c(A) · c(B))，即 (mol/(L·s)) / (mol²/L²) = L/(mol·s)。', en: 'k = v / (c(A) · c(B)), so (mol/(L·s)) / (mol²/L²) = L/(mol·s).' }
    }
  ],
  ledger: (() => {
    // same particle model as measure() in sims/kin3d.js (fixed seed per setting, 300 s, dt = 0.01)
    const RP = 0.07, cache = {};
    const rate = (nA, nB) => {
      if (cache[nA + ':' + nB] !== undefined) return cache[nA + ':' + nB];
      let seed = 1000 + nA * 37 + nB * 101;
      const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
      const P = [...Array(nA + nB)].map((_, i) => {
        const p = [0, 1, 2].map(() => (rnd() * 2 - 1) * (1 - RP));
        const v = [rnd() - 0.5, rnd() - 0.5, rnd() - 0.5], l = Math.hypot(...v);
        return { s: i < nA ? 'A' : 'B', p, v: v.map(c => c / l * 1.6) };
      });
      const dt = 0.01, d2 = (2 * RP) ** 2;
      let n = 0;
      for (let t = 0; t < 300; t += dt) {
        for (const q of P) for (let k = 0; k < 3; k++) {
          q.p[k] += q.v[k] * dt;
          if (q.p[k] > 1 - RP) { q.p[k] = 1 - RP; q.v[k] = -Math.abs(q.v[k]); }
          if (q.p[k] < -1 + RP) { q.p[k] = -1 + RP; q.v[k] = Math.abs(q.v[k]); }
        }
        for (let i = 0; i < P.length; i++) for (let j = i + 1; j < P.length; j++) {
          const a = P[i], b = P[j], d = [0, 1, 2].map(k => a.p[k] - b.p[k]);
          const l2 = d[0] * d[0] + d[1] * d[1] + d[2] * d[2];
          if (l2 >= d2) continue;
          const rv = d.reduce((x, c, k) => x + (a.v[k] - b.v[k]) * c, 0);
          if (rv >= 0) continue;
          for (let k = 0; k < 3; k++) { a.v[k] -= rv / l2 * d[k]; b.v[k] += rv / l2 * d[k]; }
          if (a.s !== b.s) n++;
        }
      }
      return (cache[nA + ':' + nB] = n / 300);
    };
    const shown = (nA, nB) => Math.round(rate(nA, nB) * 10) / 10;   // the lab shows 1 decimal
    return [
      { v: 20, calc: () => 2 * 10, note: 'doubled particle number' },
      { v: 300, calc: () => 300, note: 'model time of one measurement in s' },
      { v: 1.8, calc: () => rate(10, 10), note: 'measured collisions/s for 10 A + 10 B' },
      { v: 3.6, calc: () => rate(20, 10), note: 'measured 20 A + 10 B' },
      { v: 3.4, calc: () => rate(10, 20), note: 'measured 10 A + 20 B' },
      { v: 7.2, calc: () => rate(20, 20), note: 'measured 20 A + 20 B' },
      { v: 2.0, calc: () => shown(20, 10) / shown(10, 10), note: 'ratio to reference, 20:10' },
      { v: 1.9, calc: () => shown(10, 20) / shown(10, 10), note: 'ratio to reference, 10:20' },
      { v: 4.0, calc: () => shown(20, 20) / shown(10, 10), note: 'ratio to reference, 20:20' },
      { v: 100, calc: () => 10 * 10, note: 'possible A–B pairs, 10 and 10' },
      { v: 400, calc: () => 20 * 20, note: 'possible A–B pairs, 20 and 20' },
      { v: 0.018, calc: () => shown(10, 10) / (10 * 10), note: 'model rate constant per pair' },
      { v: 7.2, calc: () => 0.018 * 20 * 20, note: 'prediction of the rate law for 20 A + 20 B' },
      { v: 0.92, calc: () => Math.log10(shown(10, 20) / shown(10, 10)) / Math.log10(2), note: 'order in B from two measurements' }
    ];
  })()
});
