/* P-D08 · Wissen: Irrfahrt im Raum: Findet sie heim? / 空间中的随机游走：能回家吗？ / Random walk in space */
Lab.deep({
  id: 'P-D08',
  lead: {
    de: 'Eine [[irrfahrt|Irrfahrt]] auf dem Gitter kehrt auf der Geraden und in der Ebene mit [[wahrscheinlichkeit|Wahrscheinlichkeit]] 1 zum Start zurück, im Raum aber nur mit etwa 34 %. Entscheidend ist, ob man **im Mittel unendlich oft** wieder am Start erwartet wird.',
    zh: '格点上的[[irrfahrt]]在直线和平面上回到起点的[[wahrscheinlichkeit]]是 1，在空间中却只有约 34 %。关键在于：回到起点的次数，**平均来说是不是无穷多**。',
    en: 'A [[irrfahrt|random walk]] on a grid returns to the start with [[wahrscheinlichkeit|probability]] 1 on a line and in a plane, but only with about 34 % in space. What decides it is whether **on average** you expect to be at the start **infinitely often**.'
  },
  seen: {
    de: `Zuerst hast du die Irrfahrt auf der Geraden gesehen: Jeder Münzwurf ist ein Schritt nach links oder rechts. In der Raumansicht läuft die Zeit nach unten. Bei 100 Schritten stand dort: Mit 92,0 % ist man schon einmal zum Start zurückgekehrt.

Dann hast du mit dem Regler **Anzahl der Schritte** bis 1000 erhöht, zuerst auf der Geraden, dann in der Ebene (4 Richtungen), zuletzt im Raum (6 Richtungen). Der Regler kennt die Werte 10, 30, 100, 300 und 1000. Die angezeigte Zahl ist die Wahrscheinlichkeit, **nach höchstens** so vielen Schritten mindestens einmal zurück gewesen zu sein:

<table><tr><th>Schritte</th><th>10</th><th>30</th><th>100</th><th>300</th><th>1000</th></tr><tr><td>Gerade</td><td>75,4 %</td><td>85,6 %</td><td>92,0 %</td><td>95,4 %</td><td>97,5 %</td></tr><tr><td>Ebene</td><td>42,1 %</td><td>51,0 %</td><td>58,3 %</td><td>63,4 %</td><td>67,8 %</td></tr><tr><td>Raum</td><td>25,3 %</td><td>28,9 %</td><td>31,2 %</td><td>32,4 %</td><td>33,2 %</td></tr></table>

Daneben nennt die Anzeige den [[grenzwert|Grenzwert]] für unendlich viele Schritte: 100,0 % für Gerade und Ebene, 34,1 % (genauer 34,05 %) für den Raum.

Der rote Weg in der Raumansicht ist nur **ein** Beispiel. Die Prozentzahlen stammen nicht aus diesem einen Weg, sondern sind für alle möglichen Wege berechnet.`,
    zh: `首先你看到的是直线上的随机游走：每掷一次硬币就向左或向右走一步。在立体视图中时间向下走。走 100 步时，读数显示：已经回到过起点的概率是 92.0 %。

然后你用滑块**步数**把步数增加到 1000，先在直线上，再在平面上（4 个方向），最后在空间中（6 个方向）。滑块可取的值是 10、30、100、300 和 1000。显示的数是**在最多**这么多步内至少回到过起点一次的概率：

<table><tr><th>步数</th><th>10</th><th>30</th><th>100</th><th>300</th><th>1000</th></tr><tr><td>直线</td><td>75.4 %</td><td>85.6 %</td><td>92.0 %</td><td>95.4 %</td><td>97.5 %</td></tr><tr><td>平面</td><td>42.1 %</td><td>51.0 %</td><td>58.3 %</td><td>63.4 %</td><td>67.8 %</td></tr><tr><td>空间</td><td>25.3 %</td><td>28.9 %</td><td>31.2 %</td><td>32.4 %</td><td>33.2 %</td></tr></table>

读数旁边还给出步数趋于无穷时的[[grenzwert]]：直线和平面是 100.0 %，空间是 34.1 %（更精确地说是 34.05 %）。

立体视图中的红色路径只是**一个**例子。这些百分数不是从这一条路径得来的，而是对所有可能的路径计算出来的。`,
    en: `First you saw the random walk on a line: each coin toss is one step to the left or right. In the spatial view time runs downwards. At 100 steps the readout said: with 92.0 % you have already returned to the start once.

Then you used the slider **Number of steps** to go up to 1000, first on the line, then in the plane (4 directions), finally in space (6 directions). The slider offers the values 10, 30, 100, 300 and 1000. The number shown is the probability of having been back at least once **within at most** that many steps:

<table><tr><th>steps</th><th>10</th><th>30</th><th>100</th><th>300</th><th>1000</th></tr><tr><td>line</td><td>75.4 %</td><td>85.6 %</td><td>92.0 %</td><td>95.4 %</td><td>97.5 %</td></tr><tr><td>plane</td><td>42.1 %</td><td>51.0 %</td><td>58.3 %</td><td>63.4 %</td><td>67.8 %</td></tr><tr><td>space</td><td>25.3 %</td><td>28.9 %</td><td>31.2 %</td><td>32.4 %</td><td>33.2 %</td></tr></table>

The readout also gives the [[grenzwert|limit]] for infinitely many steps: 100.0 % for the line and the plane, 34.1 % (more precisely 34.05 %) for space.

The red path in the spatial view is just **one** example. The percentages do not come from this one path; they are calculated over all possible paths.`
  },
  why: {
    de: `**Zwei verschiedene Wahrscheinlichkeiten.** uₙ ist die Wahrscheinlichkeit, **genau** nach n Schritten am Start zu stehen. p ist die Wahrscheinlichkeit, **irgendwann** zurückzukehren. Am Start kann man nur nach gerade vielen Schritten stehen, denn jeder Schritt braucht einen Gegenschritt.

**Besuche zählen.** Jedes Mal, wenn die Irrfahrt wieder am Start ist, beginnt alles von vorn, ohne Gedächtnis: Mit Wahrscheinlichkeit p kommt sie noch einmal. Die Anzahl der Besuche (der Start zählt mit) hat deshalb den [[erwartungswert|Erwartungswert]] 1 + p + p² + … Für p < 1 ist das die geometrische Reihe 1 / (1 − p). Für p = 1 wird die Summe unendlich.

Man kann die Besuche auch anders zählen: Zu jedem Zeitpunkt n gibt es mit Wahrscheinlichkeit uₙ einen Besuch. Also ist der Erwartungswert auch u₀ + u₂ + u₄ + … Damit gilt: **Die Rückkehr ist genau dann sicher, wenn diese Summe über alle Grenzen wächst.**

**Wie schnell wird uₙ klein?** Schreibe n = 2m. Für große m gilt näherungsweise:

<ul><li>Gerade: u₂ₘ ≈ 1 / √(πm)</li><li>Ebene: u₂ₘ ≈ 1 / (πm), das Quadrat davon. Denn dreht man das Koordinatensystem um 45°, zerfällt die Irrfahrt in zwei unabhängige Irrfahrten auf Geraden.</li><li>Raum: u₂ₘ fällt wie 1 / m^1,5. Anschaulich (kein Beweis): Drei Koordinaten müssen gleichzeitig passen, jede kostet einen Faktor von etwa 1 / √m.</li></ul>

**Welche Summen wachsen ohne Ende?** Ein fester Faktor wie 1/π ändert nichts daran, ob eine Summe unendlich wird. 1/√m ist mindestens so groß wie 1/m, also reicht es, 1 + 1/2 + 1/3 + … zu untersuchen. Darin ist 1/3 + 1/4 größer als 1/2, ebenso 1/5 + … + 1/8 und so weiter: Immer wieder kommt mehr als ein Halbes dazu. Die Summe wächst unbegrenzt, wenn auch sehr langsam. Die Summe der 1 / m^1,5 bleibt dagegen unter 3. Darum kehrt man auf Gerade und Ebene sicher heim, im Raum nicht.

Stell dir vor, du läufst ziellos umher: In einem endlos langen Flur kommst du sicher irgendwann wieder an deiner Tür vorbei. In einem endlos großen Gebäude mit endlos vielen Stockwerken kannst du sie für immer verfehlen.`,
    zh: `**两种不同的概率。**uₙ 是**恰好**走 n 步后位于起点的概率。p 是**最终某一时刻**回到起点的概率。只有走了偶数步才可能位于起点，因为每一步都需要一个反向的步来抵消。

**数一数来访次数。**每当游走回到起点，一切从头开始，没有记忆：它再回来一次的概率仍是 p。所以来访次数（出发也算一次）的[[erwartungswert]]是 1 + p + p² + … 当 p < 1 时，这是几何级数，等于 1 / (1 − p)；当 p = 1 时，和是无穷大。

来访次数还可以换一种数法：在每个时刻 n，有概率 uₙ 发生一次来访。所以这个期望也等于 u₀ + u₂ + u₄ + … 由此得到：**当且仅当这个和无限增大时，回到起点是必然的。**

**uₙ 变小得有多快？**记 n = 2m。当 m 很大时，近似地有：

<ul><li>直线：u₂ₘ ≈ 1 / √(πm)</li><li>平面：u₂ₘ ≈ 1 / (πm)，即前者的平方。因为把坐标系旋转 45° 后，这个游走分解成两个相互独立的直线游走。</li><li>空间：u₂ₘ 按 1 / m^1.5 下降。直观地看（这不是证明）：三个坐标要同时对上，每个大约要付出因子 1 / √m。</li></ul>

**哪些和会无限增大？**像 1/π 这样的固定因子不会改变一个和是否为无穷大。1/√m 不小于 1/m，所以只需研究 1 + 1/2 + 1/3 + … 其中 1/3 + 1/4 大于 1/2，1/5 + … + 1/8 也是，依此类推：总能再加上超过一半。所以这个和无限增大，尽管非常慢。而各项 1 / m^1.5 的和始终小于 3。因此在直线和平面上必定回家，在空间中则不一定。

想象你漫无目的地乱走：在一条无限长的走廊里，你迟早一定会再经过自己的房门；在一栋无限大、有无限多层的大楼里，你可能永远再也碰不到它。`,
    en: `**Two different probabilities.** uₙ is the probability of being at the start after **exactly** n steps. p is the probability of returning **at some time**. You can only be at the start after an even number of steps, because every step needs a step back.

**Counting visits.** Each time the walk is back at the start, everything begins again, with no memory: with probability p it comes once more. So the number of visits (the start counts) has the [[erwartungswert|expected value]] 1 + p + p² + … For p < 1 this is the geometric series 1 / (1 − p). For p = 1 the sum is infinite.

You can also count the visits another way: at each time n there is a visit with probability uₙ. So the expected value is also u₀ + u₂ + u₄ + … Hence: **the return is certain exactly when this sum grows beyond all bounds.**

**How fast does uₙ get small?** Write n = 2m. For large m, approximately:

<ul><li>line: u₂ₘ ≈ 1 / √(πm)</li><li>plane: u₂ₘ ≈ 1 / (πm), the square of that. If you turn the coordinate system by 45°, the walk splits into two independent walks on lines.</li><li>space: u₂ₘ falls like 1 / m^1.5. Intuitively (not a proof): three coordinates must match at the same time, each costing a factor of about 1 / √m.</li></ul>

**Which sums grow for ever?** A fixed factor such as 1/π does not change whether a sum is infinite. 1/√m is at least as big as 1/m, so it is enough to study 1 + 1/2 + 1/3 + … In it, 1/3 + 1/4 is bigger than 1/2, so is 1/5 + … + 1/8, and so on: again and again more than a half is added. The sum grows without bound, though very slowly. The sum of the terms 1 / m^1.5, however, stays below 3. That is why you get home for certain on the line and in the plane, but not in space.

Imagine wandering about aimlessly: in an endlessly long corridor you are certain to pass your door again some time. In an endlessly large building with endlessly many floors you may miss it for ever.`
  },
  formula: {
    intro: {
      de: 'Aus den beiden Arten, die Besuche zu zählen, folgt eine Formel für die Rückkehrwahrscheinlichkeit. Ist die Summe unendlich, so ist p = 1.',
      zh: '由两种数来访次数的方法，得到回到起点概率的公式。如果和是无穷大，则 p = 1。',
      en: 'The two ways of counting visits give a formula for the return probability. If the sum is infinite, then p = 1.'
    },
    eq: { de: 'p = 1 − 1 / (u₀ + u₂ + u₄ + …)    Gerade: u₂ₘ = (2m über m) / 4ᵐ', zh: 'p = 1 − 1 / (u₀ + u₂ + u₄ + …)    直线：u₂ₘ = C(2m, m) / 4ᵐ', en: 'p = 1 − 1 / (u₀ + u₂ + u₄ + …)    line: u₂ₘ = C(2m, m) / 4ᵐ' },
    read: {
      de: 'p ist eins minus eins durch die Summe der Wahrscheinlichkeiten, am Start zu stehen. Auf der Geraden: von 2m Schritten genau m nach rechts.',
      zh: 'p 等于一减去“位于起点的概率之和”分之一。在直线上：2m 步中恰好有 m 步向右。',
      en: 'p is one minus one over the sum of the probabilities of being at the start. On the line: exactly m of the 2m steps go to the right.'
    },
    symbols: [
      ['p', { de: 'Wahrscheinlichkeit, irgendwann zum Start zurückzukehren', zh: '最终回到起点的概率', en: 'probability of returning to the start at some time' }],
      ['u₂ₘ', { de: 'Wahrscheinlichkeit, nach genau 2m Schritten am Start zu stehen; u₀ = 1', zh: '恰好走 2m 步后位于起点的概率；u₀ = 1', en: 'probability of being at the start after exactly 2m steps; u₀ = 1' }],
      ['m', { de: 'halbe Schrittzahl', zh: '步数的一半', en: 'half the number of steps' }]
    ],
    example: {
      de: `Gerade: u₂ = 2/4 = 0,5 und u₄ = 6/16 = 0,375. Die Wahrscheinlichkeit, **erstmals** nach 4 Schritten zurück zu sein, ist u₄ minus die Fälle, die schon nach 2 Schritten da waren: 0,375 − 0,5 · 0,5 = 0,125. Höchstens 4 Schritte: 0,5 + 0,125 = 0,625, also 62,5 %. Nach diesem Prinzip, Schritt für Schritt, sind auch die Werte im Labor berechnet.

Nach 1000 Schritten: u₁₀₀₀ ≈ 0,0252. Auf der Geraden gilt außerdem: „noch nie zurück“ hat genau die Wahrscheinlichkeit u₁₀₀₀. Also 1 − 0,0252 = 0,9748, das sind die **97,5 %** der Anzeige.

Raum: Mit p ≈ 0,3405 ist die Summe 1 / (1 − 0,3405) ≈ **1,52**. Im Mittel ist man also nur etwa 1,52-mal am Start, den Beginn mitgezählt.`,
      zh: `直线：u₂ = 2/4 = 0.5，u₄ = 6/16 = 0.375。第 4 步**首次**回到起点的概率，等于 u₄ 减去第 2 步就已经回来过的情形：0.375 − 0.5 · 0.5 = 0.125。最多 4 步：0.5 + 0.125 = 0.625，即 62.5 %。实验室里的数值也是按这个原理一步一步算出来的。

1000 步后：u₁₀₀₀ ≈ 0.0252。在直线上还有：“从未回来过”的概率恰好等于 u₁₀₀₀。所以 1 − 0.0252 = 0.9748，即读数中的 **97.5 %**。

空间：由 p ≈ 0.3405，和为 1 / (1 − 0.3405) ≈ **1.52**。也就是说，平均只有大约 1.52 次位于起点（出发那次算在内）。`,
      en: `Line: u₂ = 2/4 = 0.5 and u₄ = 6/16 = 0.375. The probability of being back **for the first time** after 4 steps is u₄ minus the cases that were already back after 2 steps: 0.375 − 0.5 · 0.5 = 0.125. At most 4 steps: 0.5 + 0.125 = 0.625, that is 62.5 %. The values in the lab are calculated on this principle, step by step.

After 1000 steps: u₁₀₀₀ ≈ 0.0252. On the line it is also true that "never back so far" has exactly the probability u₁₀₀₀. So 1 − 0.0252 = 0.9748, the **97.5 %** of the readout.

Space: with p ≈ 0.3405 the sum is 1 / (1 − 0.3405) ≈ **1.52**. So on average you are at the start only about 1.52 times, counting the beginning.`
    },
    deeper: {
      de: 'Sicher zurück heißt nicht schnell zurück: Auf der Geraden und in der Ebene kehrt man mit Wahrscheinlichkeit 1 zurück, aber der Erwartungswert der Schrittzahl bis zur ersten Rückkehr ist **unendlich**. Und „Wahrscheinlichkeit 1“ heißt nicht „bei jedem denkbaren Weg“: Immer nur nach rechts zu gehen ist möglich, hat aber bei unendlich vielen Schritten die Wahrscheinlichkeit 0.',
      zh: '必定回来并不等于很快回来：在直线和平面上回到起点的概率是 1，但首次回到起点所需步数的期望是**无穷大**。另外，“概率为 1”并不意味着“每一条可以想象的路径都如此”：一直向右走是可能的路径，但走无穷多步时它的概率是 0。',
      en: 'Certain to return does not mean quick to return: on the line and in the plane you return with probability 1, but the expected number of steps until the first return is **infinite**. And "probability 1" does not mean "on every conceivable path": going right every time is possible, but over infinitely many steps it has probability 0.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Im Raum kehrt die Irrfahrt nie zurück.“', zh: '“在空间中随机游走永远回不到起点。”', en: '"In space the random walk never returns."' },
      fix: {
        de: 'Sie kehrt mit etwa 34 % zurück, schon nach 2 Schritten mit 1/6. Nur ist die Rückkehr nicht sicher: Mit etwa 66 % sieht sie den Start nie wieder.',
        zh: '它回来的概率约为 34 %，单是第 2 步就回来的概率就有 1/6。只是回来并非必然：约有 66 % 的概率再也见不到起点。',
        en: 'It returns with about 34 %, and already after 2 steps with 1/6. The return is just not certain: with about 66 % it never sees the start again.'
      }
    },
    {
      claim: { de: '„In der Ebene sind es nach 1000 Schritten 68 %, also ist der Grenzwert etwa 70 %.“', zh: '“平面上 1000 步后是 68 %，所以极限大约是 70 %。”', en: '"In the plane it is 68 % after 1000 steps, so the limit is about 70 %."' },
      fix: {
        de: 'Eine langsam steigende Kurve kann trotzdem weit über ihre bisherigen Werte hinauswachsen. Der Grenzwert ist 100 %. Zahlen aus endlich vielen Schritten beweisen keinen Grenzwert; dafür braucht man das Argument mit der unendlichen Summe.',
        zh: '一条上升缓慢的曲线，仍然可以远远超过目前达到的数值。极限是 100 %。有限步数的数据不能证明极限是多少；要靠无穷和的论证。',
        en: 'A slowly rising curve can still grow far beyond the values it has reached. The limit is 100 %. Numbers from finitely many steps do not prove a limit; for that you need the argument with the infinite sum.'
      }
    },
    {
      claim: { de: '„Wer lange nicht am Start war, wird jetzt bald zurückgezogen.“', zh: '“很久没回起点了，接下来就会被拉回去。”', en: '"After a long time away, the walk will soon be pulled back."' },
      fix: {
        de: 'Nichts zieht die Irrfahrt zum Start zurück. Jeder Schritt wird unabhängig von der Vergangenheit ausgelost. Wer weit weg ist, braucht sogar mindestens so viele Schritte, wie der Weg zurück lang ist.',
        zh: '没有任何东西把游走拉回起点。每一步都与过去无关地随机决定。走得越远，回去至少就需要越多的步数。',
        en: 'Nothing pulls the walk back to the start. Every step is drawn independently of the past. The farther away you are, the more steps you need at least to get back.'
      }
    },
    {
      claim: { de: '„uₙ geht gegen 0, also wird die Rückkehr immer unmöglicher.“', zh: '“uₙ 趋于 0，所以回到起点越来越不可能。”', en: '"uₙ tends to 0, so returning becomes more and more impossible."' },
      fix: {
        de: 'uₙ betrifft einen **einzelnen** Zeitpunkt. Die Rückkehr darf irgendwann geschehen, und es gibt unendlich viele Zeitpunkte. Auf der Geraden und in der Ebene geht uₙ gegen 0, aber so langsam, dass die Summe unendlich wird.',
        zh: 'uₙ 只涉及**某一个**时刻。回到起点可以发生在任何时刻，而时刻有无穷多个。在直线和平面上 uₙ 虽然趋于 0，却慢到使总和为无穷大。',
        en: 'uₙ concerns a **single** point in time. The return may happen at any time, and there are infinitely many times. On the line and in the plane uₙ tends to 0, but so slowly that the sum is infinite.'
      }
    }
  ],
  life: {
    de: `**Ein Spruch:** Man sagt, ein Betrunkener findet heim, ein betrunkener Vogel vielleicht nie. Das gilt für das Modell mit unendlich großem Gitter und unendlich viel Zeit. Den Satz dahinter bewies George Pólya 1921.

**Diffusion:** Ein Duftmolekül wird ständig von Luftmolekülen angestoßen. Seinen Zickzackweg beschreibt man näherungsweise als Irrfahrt im Raum.

**Internet:** Das Verfahren PageRank von Google geht von einem Surfer aus, der zufällig auf Links klickt und ab und zu auf eine beliebige Seite springt, also von einer Art Irrfahrt auf einem Netz von Seiten.

Solche Zufallswege, bei denen nur der jetzige Ort für den nächsten Schritt zählt, heißen Markow-Ketten. Darum geht es in der nächsten Lektion „Markow-Ketten: das Wetter von morgen“.`,
    zh: `**一种说法：**醉汉能找到回家的路，醉鸟却可能永远找不到。它说的是无限大的格点和无限长时间的模型。背后的定理由乔治·波利亚在 1921 年证明。

**扩散：**一个气味分子不断被空气分子撞击。它曲折的路径可以近似地看作空间中的随机游走。

**互联网：**Google 的 PageRank 方法设想一个随机点击链接、偶尔跳到任意网页的上网者，也就是网页网络上的一种随机游走。

这类下一步只取决于当前位置的随机路径叫作马尔可夫链。下一课“马尔可夫链：明天的天气”讲的就是它。`,
    en: `**A saying:** a drunk man finds his way home, a drunk bird may never. It refers to the model with an infinitely large grid and unlimited time. George Pólya proved the theorem behind it in 1921.

**Diffusion:** a scent molecule is constantly hit by air molecules. Its zigzag path is described approximately as a random walk in space.

**Internet:** Google's PageRank method imagines a surfer who clicks links at random and now and then jumps to any page, that is, a kind of random walk on a network of pages.

Random paths like these, where only the present place counts for the next step, are called Markov chains. That is the topic of the next lesson, "Markov chains: tomorrow's weather".`
  },
  quiz: [
    {
      q: { de: 'Irrfahrt auf der Geraden: Wie wahrscheinlich ist es, **erstmals** nach genau 4 Schritten wieder am Start zu sein?', zh: '直线上的随机游走：恰好在第 4 步**首次**回到起点的概率是多少？', en: 'Random walk on a line: how likely is it to be back at the start **for the first time** after exactly 4 steps?' },
      options: [
        { de: '1/8', zh: '1/8', en: '1/8' },
        { de: '3/8', zh: '3/8', en: '3/8' },
        { de: '1/2', zh: '1/2', en: '1/2' },
        { de: '1/16', zh: '1/16', en: '1/16' }
      ],
      answer: 0,
      explain: { de: 'Von 16 gleich wahrscheinlichen Wegen sind nur RRLL und LLRR erstmals nach 4 Schritten zurück: 2/16 = 1/8. 3/8 ist u₄, darin stecken auch Wege, die schon nach 2 Schritten da waren.', zh: '16 条等可能的路径中，只有“右右左左”和“左左右右”在第 4 步首次回来：2/16 = 1/8。3/8 是 u₄，其中还包括第 2 步就回来过的路径。', en: 'Of 16 equally likely paths only RRLL and LLRR are back for the first time after 4 steps: 2/16 = 1/8. 3/8 is u₄, which also contains paths that were back after 2 steps.' }
    },
    {
      q: { de: 'Bei einer anderen Irrfahrt, die nach jedem Besuch am Start ohne Gedächtnis neu beginnt, ist u₀ + u₁ + u₂ + … = 4. Wie groß ist die Rückkehrwahrscheinlichkeit p?', zh: '另一个随机游走，每次回到起点后都没有记忆地重新开始，且 u₀ + u₁ + u₂ + … = 4。回到起点的概率 p 是多少？', en: 'In another random walk, which starts afresh without memory after each visit to the start, u₀ + u₁ + u₂ + … = 4. What is the return probability p?' },
      options: [
        { de: '3/4', zh: '3/4', en: '3/4' },
        { de: '1/4', zh: '1/4', en: '1/4' },
        { de: '1', zh: '1', en: '1' }
      ],
      answer: 0,
      explain: { de: 'Aus 1 / (1 − p) = 4 folgt 1 − p = 1/4, also p = 3/4. 1/4 ist die Wahrscheinlichkeit, nie zurückzukehren.', zh: '由 1 / (1 − p) = 4 得 1 − p = 1/4，所以 p = 3/4。1/4 是永远不回来的概率。', en: 'From 1 / (1 − p) = 4 we get 1 − p = 1/4, so p = 3/4. 1/4 is the probability of never returning.' }
    },
    {
      q: { de: 'Warum ist die Rückkehr in der Ebene sicher?', zh: '为什么在平面上回到起点是必然的？', en: 'Why is the return certain in the plane?' },
      options: [
        { de: 'u₂ₘ ist etwa 1 / (πm), und die Summe dieser Werte wächst unbegrenzt.', zh: 'u₂ₘ 约为 1 / (πm)，这些值的和无限增大。', en: 'u₂ₘ is about 1 / (πm), and the sum of these values grows without bound.' },
        { de: 'u₂ₘ wird für große m nicht kleiner.', zh: 'm 很大时 u₂ₘ 不再变小。', en: 'u₂ₘ does not get smaller for large m.' },
        { de: 'Nach 1000 Schritten sind schon 100 % erreicht.', zh: '走 1000 步后就已经达到 100 %。', en: 'After 1000 steps 100 % is already reached.' }
      ],
      answer: 0,
      explain: { de: 'Die Summe u₀ + u₂ + u₄ + … zählt die erwarteten Besuche. Ist sie unendlich, so ist p = 1. Nach 1000 Schritten sind es erst 67,8 %.', zh: '和 u₀ + u₂ + u₄ + … 是来访次数的期望。它是无穷大时，p = 1。走 1000 步后只有 67.8 %。', en: 'The sum u₀ + u₂ + u₄ + … is the expected number of visits. If it is infinite, then p = 1. After 1000 steps it is only 67.8 %.' }
    }
  ],
  ledger: [
    { v: 92.0, calc: () => 92.04, approx: true, note: 'sim FRET line, 100 steps' },
    { v: 75.4, calc: () => (1 - 252 / 1024) * 100, approx: true, note: 'line, 10 steps' },
    { v: 85.6, calc: () => { let u = 1; for (let m = 1; m <= 15; m++) u *= (2 * m - 1) / (2 * m); return (1 - u) * 100; }, approx: true, note: 'line, 30 steps' },
    { v: 95.4, calc: () => { let u = 1; for (let m = 1; m <= 150; m++) u *= (2 * m - 1) / (2 * m); return (1 - u) * 100; }, approx: true, note: 'line, 300 steps' },
    { v: 97.5, calc: () => { let u = 1; for (let m = 1; m <= 500; m++) u *= (2 * m - 1) / (2 * m); return (1 - u) * 100; }, approx: true, note: 'line, 1000 steps' },
    { v: 42.1, calc: () => 42.08, approx: true, note: 'sim FRET plane, 10' },
    { v: 51.0, calc: () => 50.97, approx: true, note: 'plane, 30' },
    { v: 58.3, calc: () => 58.32, approx: true, note: 'plane, 100' },
    { v: 63.4, calc: () => 63.44, approx: true, note: 'plane, 300' },
    { v: 67.8, calc: () => 67.82, approx: true, note: 'plane, 1000' },
    { v: 25.3, calc: () => 25.28, approx: true, note: 'space, 10' },
    { v: 28.9, calc: () => 28.87, approx: true, note: 'space, 30' },
    { v: 31.2, calc: () => 31.19, approx: true, note: 'space, 100' },
    { v: 32.4, calc: () => 32.40, approx: true, note: 'space, 300' },
    { v: 33.2, calc: () => 33.15, approx: true, note: 'space, 1000' },
    { v: 34.1, calc: () => 34.05, approx: true, note: 'limit as displayed' },
    { v: 34.05, calc: () => 34.05, note: 'Pólya limit in space' },
    { v: 0.5, calc: () => 2 / 4, note: 'u2 line' },
    { v: 0.375, calc: () => 6 / 16, note: 'u4 line' },
    { v: 0.125, calc: () => 0.375 - 0.5 * 0.5, note: 'first return at 4' },
    { v: 0.625, calc: () => 0.5 + 0.125, note: 'return within 4' },
    { v: 62.5, calc: () => 62.5, note: 'same in %' },
    { v: 0.0252, calc: () => { let u = 1; for (let m = 1; m <= 500; m++) u *= (2 * m - 1) / (2 * m); return u; }, approx: true, note: 'u1000' },
    { v: 0.9748, calc: () => 1 - 0.0252, note: '1 - u1000' },
    { v: 1.52, calc: () => 1 / (1 - 0.3405), approx: true, note: 'expected visits in space' },
    { v: 66, calc: () => 100 - 34, note: 'never return in space' }
  ]
});
