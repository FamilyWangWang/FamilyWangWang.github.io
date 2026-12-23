/* S-D13 · Wissen: Tsunami: Flachwasserwellen / 海啸：浅水波 / Tsunami: shallow-water waves */
Lab.deep({
  id: 'S-D13',
  lead: {
    de: 'Ein [[tsunami]] ist eine Welle, die viel länger ist als das Meer tief. Seine Geschwindigkeit hängt deshalb nur von der Wassertiefe h ab: **v = √(g · h)**. Auf dem offenen Ozean ist er schnell und flach, an der Küste langsam und hoch.',
    zh: '[[tsunami]]是一种波长远大于海深的波。因此它的速度只取决于水深 h：**v = √(g · h)**。在开阔大洋上它又快又低，到了海岸则又慢又高。',
    en: 'A [[tsunami]] is a wave that is much longer than the sea is deep. So its speed depends only on the water depth h: **v = √(g · h)**. On the open ocean it is fast and low, at the coast slow and high.'
  },
  seen: {
    de: `Im Labor siehst du einen Schnitt durch das Meer: links tiefes Wasser, rechts die Küste, dazwischen 1000 km. Bis zur Hälfte des Wegs bleibt die Tiefe gleich, danach steigt der Boden an, bis das Wasser an der Küste nur noch 10 m tief ist. Die Wellenberge sind im Bild nicht maßstäblich gezeichnet.

Zuerst solltest du schätzen, wie schnell die Welle über 4000 m Tiefe ist: etwa so schnell wie ein Verkehrsflugzeug. Dann hast du mit dem Regler **Tiefe des offenen Meeres** nachgeprüft. Bei 4000 m zeigt die Anzeige 713 km/h und eine Wellenlänge von 178 km, bei 1000 m nur 357 km/h und 89 km. Die Wellenhöhe ist beide Male 1,0 m.

Danach hast du mit dem Regler **Position der Welle** die Welle zur Küste geschoben (Tiefe draußen: 4000 m):

<table><tr><th>Position</th><th>Tiefe</th><th>Tempo</th><th>Höhe</th><th>Wellenlänge</th></tr><tr><td>0 %</td><td>4000 m</td><td>713 km/h</td><td>1,0 m</td><td>178 km</td></tr><tr><td>75 %</td><td>200 m</td><td>159 km/h</td><td>2,1 m</td><td>40 km</td></tr><tr><td>100 %</td><td>10 m</td><td>36 km/h</td><td>4,5 m</td><td>9 km</td></tr></table>

Die Welle wird also langsamer, kürzer und höher.`,
    zh: `实验室里显示的是海洋的剖面：左边是深水，右边是海岸，相距 1000 km。前一半路程水深不变，之后海底逐渐抬高，到海岸处水深只剩 10 m。图中的波峰没有按比例画。

首先你要估计水深 4000 m 时波有多快：大约和客机一样快。然后你用滑块**开阔海洋的深度**做了验证。4000 m 时读数是 713 km/h，波长 178 km；1000 m 时只有 357 km/h 和 89 km。两次波高都是 1.0 m。

接着你用滑块**波的位置**把波推向海岸（外海水深 4000 m）：

<table><tr><th>位置</th><th>水深</th><th>速度</th><th>波高</th><th>波长</th></tr><tr><td>0 %</td><td>4000 m</td><td>713 km/h</td><td>1.0 m</td><td>178 km</td></tr><tr><td>75 %</td><td>200 m</td><td>159 km/h</td><td>2.1 m</td><td>40 km</td></tr><tr><td>100 %</td><td>10 m</td><td>36 km/h</td><td>4.5 m</td><td>9 km</td></tr></table>

可见波变慢、变短、变高了。`,
    en: `The lab shows a slice through the sea: deep water on the left, the coast on the right, 1000 km between them. For the first half of the way the depth stays the same, then the floor rises until the water at the coast is only 10 m deep. The wave crests are not drawn to scale.

First you were asked to guess how fast the wave is over 4000 m of water: about as fast as an airliner. Then you checked with the slider **Depth of the open ocean**. At 4000 m the readout shows 713 km/h and a wavelength of 178 km, at 1000 m only 357 km/h and 89 km. The wave height is 1.0 m both times.

Next you pushed the wave towards the coast with the slider **Position of the wave** (depth out at sea: 4000 m):

<table><tr><th>position</th><th>depth</th><th>speed</th><th>height</th><th>wavelength</th></tr><tr><td>0 %</td><td>4000 m</td><td>713 km/h</td><td>1.0 m</td><td>178 km</td></tr><tr><td>75 %</td><td>200 m</td><td>159 km/h</td><td>2.1 m</td><td>40 km</td></tr><tr><td>100 %</td><td>10 m</td><td>36 km/h</td><td>4.5 m</td><td>9 km</td></tr></table>

So the wave gets slower, shorter and higher.`
  },
  why: {
    de: `**Warum so eine lange Welle?** Bei einem starken Seebeben kann sich ein großes Stück Meeresboden fast auf einmal heben oder senken, und mit ihm die ganze Wassersäule darüber. Weil das Gebiet sehr groß ist, wird auch die Welle sehr lang. Bei 4000 m Tiefe ist sie mit 178 km rund 45-mal so lang wie das Meer tief. Dann bewegt sich das Wasser von der Oberfläche bis zum Boden fast gleich, und zwar vor allem **waagerecht** hin und her.

**Warum zählt nur die Tiefe?** Stell dir einen flachen Wellenberg der Höhe a vor, der mit der Geschwindigkeit v nach rechts läuft. Unter ihm strömt das Wasser langsam mit der Geschwindigkeit u.

1. Damit der Berg weiterrückt, muss vorne Wasser angehäuft werden. Was durch die Tiefe h nachströmt, füllt den vorrückenden Berg: h · u = v · a.
2. Angetrieben wird das Wasser durch den Höhenunterschied a. Aus dem Newtonschen Gesetz folgt für diese Welle: v · u = g · a.
3. Löse die zweite Gleichung nach u auf, u = g · a / v, und setze in die erste ein: h · g · a / v = v · a.
4. Die Höhe a kürzt sich heraus: v² = g · h.

Das gilt, solange die Welle viel länger als die Tiefe und viel niedriger als die Tiefe ist. Auch die Dichte des Wassers kommt nicht vor: Dichteres Wasser würde stärker drücken, wäre aber im gleichen Maß träger. Wichtig ist, was h bewirkt: Durch einen tiefen Querschnitt kommt schon bei kleiner Strömung viel Wasser nach.

**Warum wird sie an der Küste höher?** Die [[periodendauer|Periodendauer]] bleibt gleich (im Labor 15 min): So oft, wie Berge draußen ankommen, müssen sie auch weiterlaufen. Wird die Welle langsamer, wird deshalb auch die [[wellenlaenge]] kleiner. Wie in einer Kolonne von Autos, die vor einer Baustelle bremsen: Die Abstände schrumpfen. Die Energie einer Welle steckt nun in einer viel kürzeren Strecke, also muss das Wasser höher stehen.`,
    zh: `**为什么波会这么长？** 强烈的海底地震可能让一大片海底几乎同时抬升或下沉，上面的整个水柱也跟着移动。由于这片区域非常大，波也就非常长。水深 4000 m 时，波长 178 km，大约是水深的 45 倍。这时从海面到海底的水运动得几乎一样，而且主要是**水平地**来回运动。

**为什么只和深度有关？** 设想一个高度为 a 的平缓波峰，以速度 v 向右传播。它下面的水以较小的速度 u 流动。

1. 波峰要向前移动，前面就必须堆起水来。通过深度 h 流过来的水正好填满前进的波峰：h · u = v · a。
2. 推动水的是高度差 a。对这种波，由牛顿定律可得：v · u = g · a。
3. 从第二个方程解出 u = g · a / v，代入第一个：h · g · a / v = v · a。
4. 高度 a 被约掉：v² = g · h。

只要波长远大于水深、波高远小于水深，这个结果就成立。式子里也没有水的密度：密度更大的水压力更大，但惯性也按同样的比例增大。h 的作用在于：横截面越深，很小的流速就能输送来大量的水。

**为什么到海岸处变高？** [[periodendauer]]保持不变（实验中是 15 min）：外面多久来一个波峰，这里就得多久传走一个。因此波变慢，[[wellenlaenge]]也就变短。这就像车队在施工路段前减速，车距缩短了。一个波的能量现在挤在短得多的距离里，所以水面必须升得更高。`,
    en: `**Why is the wave so long?** In a strong seaquake a large piece of sea floor can rise or sink almost all at once, and with it the whole column of water above. Because the area is very large, the wave is very long too. At a depth of 4000 m its 178 km are about 45 times the depth. Then the water moves almost the same way from the surface down to the floor, mainly **horizontally**, back and forth.

**Why does only the depth count?** Picture a flat wave crest of height a running to the right with speed v. Below it the water flows slowly with speed u.

1. For the crest to move on, water has to pile up in front of it. What flows in through the depth h fills the advancing crest: h · u = v · a.
2. The water is driven by the height difference a. For this wave, Newton's law gives: v · u = g · a.
3. Solve the second equation for u, u = g · a / v, and put it into the first: h · g · a / v = v · a.
4. The height a cancels: v² = g · h.

This holds as long as the wave is much longer than the depth and much lower than the depth. The density of the water does not appear either: denser water would push harder, but would be just as much more sluggish. What h does is this: through a deep cross-section even a gentle current brings in a lot of water.

**Why does it get higher at the coast?** The [[periodendauer|period]] stays the same (15 min in the lab): as often as crests arrive from outside, they have to move on. So when the wave slows down, the [[wellenlaenge|wavelength]] shrinks too. It is like a line of cars braking before roadworks: the gaps close up. The energy of one wave now sits in a much shorter stretch, so the water has to stand higher.`
  },
  formula: {
    intro: {
      de: 'Mit zwei Formeln kannst du alle Werte der Anzeige nachrechnen: die Geschwindigkeit aus der Tiefe, daraus die Wellenlänge, und die Höhe nach dem Green’schen Gesetz. Dieses Gesetz ist eine Näherung für allmählich flacher werdendes Wasser ohne Verluste und Reflexion.',
      zh: '用三个公式就能算出读数中的所有数值：由水深求速度，再求波长，并用格林定律求波高。格林定律是一种近似，适用于水深缓慢变浅、没有损失和反射的情况。',
      en: 'With three formulas you can recalculate all the readout values: the speed from the depth, from that the wavelength, and the height from Green\'s law. That law is an approximation for water that gets shallower gradually, without losses or reflection.'
    },
    eq: 'v = √(g · h)    λ = v · T    A₂ / A₁ = (h₁ / h₂)^(1/4)',
    read: {
      de: 'v gleich Wurzel aus g mal h. Lambda gleich v mal T. Die Höhen verhalten sich wie die vierte Wurzel aus dem umgekehrten Verhältnis der Tiefen.',
      zh: 'v 等于根号下 g 乘 h。λ 等于 v 乘 T。波高之比等于水深反比的四次方根。',
      en: 'v equals the square root of g times h. Lambda equals v times T. The heights go as the fourth root of the inverse ratio of the depths.'
    },
    symbols: [
      ['v', { de: 'Geschwindigkeit der Welle in m/s (mal 3,6 ergibt km/h)', zh: '波速，单位 m/s（乘 3.6 得 km/h）', en: 'speed of the wave in m/s (times 3.6 gives km/h)' }],
      ['g', { de: 'Fallbeschleunigung, 9,81 m/s²', zh: '重力加速度，9.81 m/s²', en: 'acceleration due to gravity, 9.81 m/s²' }],
      ['h', { de: 'Wassertiefe in m', zh: '水深，单位 m', en: 'water depth in m' }],
      ['λ, T', { de: 'Wellenlänge in m und Periodendauer in s', zh: '波长（m）和周期（s）', en: 'wavelength in m and period in s' }],
      ['A', { de: 'Wellenhöhe in m', zh: '波高，单位 m', en: 'wave height in m' }]
    ],
    example: {
      de: `**Draußen (4000 m):** v = √(9,81 · 4000) m/s ≈ 198 m/s ≈ 713 km/h. Mit T = 15 min = 900 s folgt λ = 198 m/s · 900 s ≈ 178 000 m = 178 km.

**An der Küste (10 m):** v = √(9,81 · 10) m/s ≈ 9,9 m/s ≈ 36 km/h und λ ≈ 9 km.

**Höhe:** Die Tiefe sinkt auf den 400. Teil, also A₂ = 1 m · 400^(1/4) ≈ 4,5 m.

**Laufzeit:** Für 1000 km über 4000 m tiefem Wasser braucht die Welle 1000 km / (713 km/h) ≈ 1,4 h.`,
      zh: `**外海（4000 m）：** v = √(9.81 · 4000) m/s ≈ 198 m/s ≈ 713 km/h。T = 15 min = 900 s，所以 λ = 198 m/s · 900 s ≈ 178 000 m = 178 km。

**海岸（10 m）：** v = √(9.81 · 10) m/s ≈ 9.9 m/s ≈ 36 km/h，λ ≈ 9 km。

**波高：** 水深减为原来的 400 分之一，所以 A₂ = 1 m · 400^(1/4) ≈ 4.5 m。

**传播时间：** 在 4000 m 深的水上走 1000 km，需要 1000 km / (713 km/h) ≈ 1.4 h。`,
      en: `**Out at sea (4000 m):** v = √(9.81 · 4000) m/s ≈ 198 m/s ≈ 713 km/h. With T = 15 min = 900 s we get λ = 198 m/s · 900 s ≈ 178,000 m = 178 km.

**At the coast (10 m):** v = √(9.81 · 10) m/s ≈ 9.9 m/s ≈ 36 km/h and λ ≈ 9 km.

**Height:** the depth falls to a 400th, so A₂ = 1 m · 400^(1/4) ≈ 4.5 m.

**Travel time:** for 1000 km over water 4000 m deep the wave needs 1000 km / (713 km/h) ≈ 1.4 h.`
    },
    deeper: {
      de: `Woher kommt die vierte Wurzel? Die Energie pro Meter Wellenstrecke wächst mit A². Geht nichts verloren, steckt die Energie einer ganzen Welle vorher wie nachher in einer Wellenlänge: A² · λ bleibt gleich. Wegen λ ∝ √h folgt A ∝ h^(−1/4). Von 4000 m auf 10 m wird λ 20-mal kleiner und A² also 20-mal größer.

Das ist eine Näherung: Sie setzt voraus, dass sich die Tiefe nur allmählich ändert, nichts reflektiert wird, nichts durch Reibung verloren geht und die Welle nicht seitlich gebündelt wird. In sehr flachem Wasser, wenn die Höhe nicht mehr klein gegen die Tiefe ist, liefert sie nur noch eine grobe Schätzung.`,
      zh: `四次方根是怎么来的？每米波程上的能量随 A² 增大。如果没有损失，一个完整波的能量前后都分布在一个波长里：A² · λ 保持不变。由 λ ∝ √h 得 A ∝ h^(−1/4)。从 4000 m 到 10 m，λ 缩小到 20 分之一，因此 A² 增大到 20 倍。

这是一种近似：它假定水深只是缓慢变化，没有反射，没有摩擦损失，波也没有从侧面被汇聚。在很浅的水中，当波高与水深相比不再很小时，它只能给出粗略的估计。`,
      en: `Where does the fourth root come from? The energy per metre of wave grows with A². If nothing is lost, the energy of one whole wave sits in one wavelength, before and after: A² · λ stays the same. Since λ ∝ √h, it follows that A ∝ h^(−1/4). From 4000 m to 10 m, λ becomes 20 times smaller and so A² 20 times bigger.

This is an approximation: it assumes that the depth changes only gradually, nothing is reflected, nothing is lost by friction and the wave is not focused from the sides. In very shallow water, when the height is no longer small compared with the depth, it gives only a rough estimate.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim Tsunami rast das Wasser mit 700 km/h über den Ozean.“', zh: '“海啸就是海水以 700 km/h 的速度冲过大洋。”', en: '"In a tsunami the water races across the ocean at 700 km/h."' },
      fix: {
        de: 'So schnell läuft nur die Welle, also die Störung und ihre Energie. Das Wasser selbst bewegt sich draußen sehr langsam: u = v · a / h. Bei einer Höhe von 1 m über 4000 m Tiefe sind das nur etwa 5 cm/s. In flachem Wasser an der Küste strömt es dagegen viel schneller und kann Menschen und Autos mitreißen.',
        zh: '这么快的只是波，也就是扰动和它携带的能量。海水本身在外海运动得很慢：u = v · a / h。水深 4000 m、波高 1 m 时，只有大约 5 cm/s。到了海岸的浅水区，水流则快得多，能把人和汽车卷走。',
        en: 'Only the wave moves that fast, that is, the disturbance and its energy. Out at sea the water itself moves very slowly: u = v · a / h. For a height of 1 m over 4000 m of water this is only about 5 cm/s. In the shallow water at the coast, however, it flows much faster and can sweep away people and cars.'
      }
    },
    {
      claim: { de: '„Viermal so tiefes Wasser macht die Welle viermal so schnell.“', zh: '“水深变为四倍，波速也变为四倍。”', en: '"Four times deeper water makes the wave four times faster."' },
      fix: {
        de: 'Die Tiefe steht unter der Wurzel. √4 = 2, also nur doppelt so schnell: 357 km/h bei 1000 m, 713 km/h bei 4000 m.',
        zh: '深度在根号里。√4 = 2，所以只快到两倍：1000 m 时 357 km/h，4000 m 时 713 km/h。',
        en: 'The depth is under the square root. √4 = 2, so it is only twice as fast: 357 km/h at 1000 m, 713 km/h at 4000 m.'
      }
    },
    {
      claim: { de: '„An der Küste bekommt die Welle zusätzliche Energie, sonst könnte sie nicht wachsen.“', zh: '“到了海岸，波得到了额外的能量，否则它不可能长高。”', en: '"At the coast the wave gains extra energy, otherwise it could not grow."' },
      fix: {
        de: 'Es kommt keine Energie dazu. Weil die Welle bremst, drängt sich dieselbe Energie auf eine kürzere Strecke zusammen, und die Wellenhöhe steigt.',
        zh: '并没有增加能量。由于波减速，同样的能量挤到更短的距离里，波高就增大了。',
        en: 'No energy is added. Because the wave slows down, the same energy is squeezed into a shorter stretch, and the wave height grows.'
      }
    },
    {
      claim: { de: '„Zuerst kommt immer ein hoher Wellenberg.“', zh: '“最先到达的一定是高高的波峰。”', en: '"A high crest always arrives first."' },
      fix: {
        de: 'Es kann auch zuerst ein Wellental ankommen. Dann zieht sich das Meer ungewöhnlich weit zurück, und erst danach kommt der Berg. Wer das sieht, muss sofort höher gelegenes Gelände aufsuchen. Aber auch ohne Rückzug kann ein Tsunami kommen: Darauf warten darf man nicht.',
        zh: '也可能先到达的是波谷。这时海水会异常地退得很远，之后波峰才来。看到这种现象，必须立即跑向高处。但海水不后退时，海啸也可能到来，所以千万不能等着看它退。',
        en: 'A trough can arrive first. Then the sea draws back unusually far, and only afterwards does the crest come. Anyone who sees this must head for higher ground at once. But a tsunami can also arrive without the sea drawing back first, so never wait for that sign.'
      }
    }
  ],
  life: {
    de: `**Warnsysteme:** Die Erdbebenwellen sind viel schneller als der Tsunami. Seismometer melden das Beben deshalb, lange bevor die Welle eine ferne Küste erreicht. Drucksensoren am Meeresboden, die ihre Daten über Bojen weitergeben, prüfen, ob wirklich ein Tsunami unterwegs ist.

**Naturwarnung:** Liegt die Küste nahe am Bebenherd, bleiben vielleicht nur Minuten. Nach einem starken oder langen Beben am Meer soll man nicht auf eine Durchsage warten, sondern sofort höher gelegenes Gelände aufsuchen und dort bleiben, bis Entwarnung kommt. Oft folgen mehrere Wellen, und die erste ist nicht unbedingt die höchste.

**Ausblick:** Trifft eine Welle auf eine Mauer, läuft sie zurück. Wie sich Wellen dabei verhalten, untersuchst du in der nächsten Lektion „Reflexion am festen und am losen Ende“.`,
    zh: `**预警系统：** 地震波比海啸快得多。因此早在波到达远处海岸之前，地震仪就已经报告了地震。海底的压力传感器通过浮标传回数据，用来确认是否真的有海啸正在传播。

**大自然的警告：** 如果海岸离震源很近，可能只有几分钟时间。在海边感到强烈或持续很久的地震后，不要等广播通知，应立即前往高处，并一直待到警报解除。海啸往往有好几个波，第一个不一定最高。

**预告：** 波遇到墙壁会反射回来。波在反射时怎样变化，你将在下一课“固定端与自由端的反射”中研究。`,
    en: `**Warning systems:** earthquake waves are much faster than the tsunami. So seismometers report the quake long before the wave reaches a distant coast. Pressure sensors on the sea floor, which pass their data on via buoys, check whether a tsunami really is on its way.

**Nature's warning:** if the coast is close to the source of the quake, there may be only minutes. After a strong or long quake by the sea, do not wait for an announcement; go to higher ground at once and stay there until the all-clear. Often several waves follow, and the first is not necessarily the highest.

**Looking ahead:** when a wave hits a wall, it runs back. You will study how waves behave then in the next lesson, "Reflection at a fixed and a free end".`
  },
  quiz: [
    {
      q: { de: 'Wie schnell ist eine sehr lange Welle in 100 m tiefem Wasser (g = 9,81 m/s²)?', zh: '在 100 m 深的水中，很长的波有多快（g = 9.81 m/s²）？', en: 'How fast is a very long wave in water 100 m deep (g = 9.81 m/s²)?' },
      options: [
        { de: 'etwa 31 m/s', zh: '约 31 m/s', en: 'about 31 m/s' },
        { de: 'etwa 981 m/s', zh: '约 981 m/s', en: 'about 981 m/s' },
        { de: 'etwa 10 m/s', zh: '约 10 m/s', en: 'about 10 m/s' },
        { de: 'etwa 198 m/s', zh: '约 198 m/s', en: 'about 198 m/s' }
      ],
      answer: 0,
      explain: { de: 'v = √(9,81 · 100) m/s ≈ 31 m/s, rund 113 km/h. Bei 981 m/s fehlt die Wurzel.', zh: 'v = √(9.81 · 100) m/s ≈ 31 m/s，约 113 km/h。得到 981 m/s 是忘了开方。', en: 'v = √(9.81 · 100) m/s ≈ 31 m/s, about 113 km/h. 981 m/s forgets the square root.' }
    },
    {
      q: { de: 'Ein Tsunami läuft in flacheres Wasser. Welche Größe bleibt dabei gleich?', zh: '海啸进入较浅的水域。哪个量保持不变？', en: 'A tsunami runs into shallower water. Which quantity stays the same?' },
      options: [
        { de: 'die Periodendauer', zh: '周期', en: 'the period' },
        { de: 'die Wellenlänge', zh: '波长', en: 'the wavelength' },
        { de: 'die Geschwindigkeit', zh: '波速', en: 'the speed' },
        { de: 'die Wellenhöhe', zh: '波高', en: 'the wave height' }
      ],
      answer: 0,
      explain: { de: 'Die Berge folgen überall im selben Zeitabstand. Geschwindigkeit und Wellenlänge nehmen ab, die Höhe nimmt zu.', zh: '各处相邻波峰到来的时间间隔相同。波速和波长减小，波高增大。', en: 'Crests follow each other after the same time everywhere. Speed and wavelength decrease, height increases.' }
    },
    {
      q: { de: 'Die Tiefe nimmt allmählich von 4000 m auf 250 m ab. Verluste und Reflexion sind vernachlässigbar, die Welle wird nicht seitlich gebündelt. Wie ändert sich die Höhe nach dem Green’schen Gesetz?', zh: '水深从 4000 m 逐渐减到 250 m。损失和反射可忽略，波没有从侧面汇聚。按格林定律，波高怎样变化？', en: 'The depth decreases gradually from 4000 m to 250 m. Losses and reflection are negligible and the wave is not focused from the sides. How does the height change according to Green\'s law?' },
      options: [
        { de: 'Sie verdoppelt sich.', zh: '变为两倍。', en: 'It doubles.' },
        { de: 'Sie vervierfacht sich.', zh: '变为四倍。', en: 'It quadruples.' },
        { de: 'Sie wird 16-mal so groß.', zh: '变为 16 倍。', en: 'It becomes 16 times as great.' },
        { de: 'Sie halbiert sich.', zh: '减半。', en: 'It halves.' }
      ],
      answer: 0,
      explain: { de: 'Die Tiefe wird 16-mal kleiner, und die vierte Wurzel aus 16 ist 2.', zh: '水深减为 16 分之一，16 的四次方根是 2。', en: 'The depth becomes 16 times smaller, and the fourth root of 16 is 2.' }
    }
  ],
  ledger: [
    { v: 713, calc: () => Math.sqrt(9.81 * 4000) * 3.6, note: 'speed at 4000 m, km/h (sim rounds)' },
    { v: 178, calc: () => Math.sqrt(9.81 * 4000) * 900 / 1000, note: 'wavelength at 4000 m, km' },
    { v: 357, calc: () => Math.sqrt(9.81 * 1000) * 3.6, note: 'speed at 1000 m' },
    { v: 89, calc: () => Math.sqrt(9.81 * 1000) * 900 / 1000, note: 'wavelength at 1000 m' },
    { v: 1.0, calc: () => 1, note: 'deep-water height, m' },
    { v: 200, calc: () => 4000 * Math.pow(10 / 4000, 0.5), note: 'depth at 75 %' },
    { v: 159, calc: () => Math.sqrt(9.81 * 200) * 3.6, note: 'speed at 75 %' },
    { v: 2.1, calc: () => Math.pow(4000 / 200, 0.25), note: 'height at 75 %' },
    { v: 40, calc: () => Math.sqrt(9.81 * 200) * 900 / 1000, note: 'wavelength at 75 %' },
    { v: 36, calc: () => Math.sqrt(9.81 * 10) * 3.6, note: 'speed at 10 m' },
    { v: 4.5, calc: () => Math.pow(400, 0.25), note: 'height at 10 m' },
    { v: 9, calc: () => Math.sqrt(9.81 * 10) * 900 / 1000, note: 'wavelength at 10 m' },
    { v: 45, calc: () => Math.sqrt(9.81 * 4000) * 900 / 4000, note: 'wavelength / depth' },
    { v: 198, calc: () => Math.sqrt(9.81 * 4000), note: 'speed in m/s' },
    { v: 900, calc: () => 15 * 60, note: 'period in s' },
    { v: 178000, calc: () => 198 * 900, approx: true, note: 'wavelength in m' },
    { v: 9.9, calc: () => Math.sqrt(9.81 * 10), note: 'speed at 10 m, m/s' },
    { v: 400, calc: () => 4000 / 10, note: 'depth ratio' },
    { v: 1.4, calc: () => 1000 / (Math.sqrt(9.81 * 4000) * 3.6), note: 'hours for 1000 km' },
    { v: 20, calc: () => Math.sqrt(4000 / 10), note: 'wavelength ratio' },
    { v: 5, calc: () => Math.sqrt(9.81 * 4000) * 1 / 4000 * 100, approx: true, note: 'water speed cm/s' },
    { v: 31, calc: () => Math.sqrt(9.81 * 100), note: 'quiz 1' },
    { v: 981, calc: () => 9.81 * 100, note: 'quiz 1 wrong option' },
    { v: 113, calc: () => Math.sqrt(9.81 * 100) * 3.6, note: 'quiz 1 km/h' },
    { v: 16, calc: () => 4000 / 250, note: 'quiz 3 depth ratio' },
    { v: 2, calc: () => Math.pow(16, 0.25), note: 'quiz 3' }
  ]
});
