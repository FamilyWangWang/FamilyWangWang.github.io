/* M-C16 · Wissen: Der Flaschentaucher / 浮沉子 / The Cartesian diver */
Lab.deep({
  id: 'M-C16',
  lead: {
    de: 'Der Taucher schwimmt, solange das Wasser, das er verdrängt, mehr wiegt als er selbst. Drückt man die Flasche, wird die **Luftblase** im Taucher kleiner, er verdrängt weniger Wasser – und sinkt. Das Wasser selbst lässt sich dabei fast nicht zusammendrücken, die Luft sehr wohl.',
    zh: '只要浮沉子排开的水比它自己重，它就浮着。捏瓶子时，浮沉子里的**气泡**变小，它排开的水变少——于是下沉。水本身几乎压不动，空气却很容易被压缩。',
    en: 'The diver floats as long as the water it displaces weighs more than the diver itself. When you squeeze the bottle, the **air bubble** in the diver gets smaller, it displaces less water – and it sinks. The water itself can hardly be compressed, the air easily.'
  },
  seen: {
    de: `In der Simulation schwimmt in einer verschlossenen Flasche ein kleiner Glastaucher. Er wiegt **5,0 g**. Das Glas verdrängt 1,5 cm³ Wasser, die Luftblase darin zunächst 4,0 cm³. Weil 1 cm³ Wasser 1 g wiegt, verdrängt der Taucher ganz untergetaucht 1,5 g + 4,0 g = **5,5 g** Wasser. Das ist mehr als sein eigenes Gewicht von 5,0 g, also steigt er nach oben und schwimmt.

Beim „Drücken“ hast du den Überdruck Δp in Schritten von 0,05 bar erhöht. Die Simulation rechnet die Blase dabei so aus: V = V₀ / (1 + Δp). Du hast zuerst die Blase von 4,0 cm³ untersucht:

<table><tr><th>Δp</th><th>Luftblase</th><th>verdrängtes Wasser</th><th>Ergebnis</th></tr><tr><td>0 bar</td><td>4,0 cm³</td><td>5,5 g</td><td>schwimmt</td></tr><tr><td>0,10 bar</td><td>3,64 cm³</td><td>5,14 g</td><td>schwimmt</td></tr><tr><td>0,15 bar</td><td>3,48 cm³</td><td>4,98 g</td><td>sinkt</td></tr></table>

Bei 0,10 bar ist die Blase schon kleiner, der Taucher aber immer noch oben. Erst bei 0,15 bar sind es 4,98 g – weniger als 5,0 g. Dann hast du eine größere Blase von 4,5 cm³ eingestellt. Bei 0,25 bar schwimmt der Taucher noch (5,1 g), erst bei 0,30 bar sinkt er (4,96 g). Mit mehr Luft muss man also stärker drücken.

Vorhersage und Beobachtung passen zusammen: Wer die Flasche stark drückt, sieht den Taucher sinken. Lässt man los, geht der Überdruck zurück und die Blase hat wieder ihre 4,0 cm³.`,
    zh: `模拟里，一个密封的瓶子中浮着一个小玻璃浮沉子。它重 **5.0 g**。玻璃排开 1.5 cm³ 的水，里面的气泡起初排开 4.0 cm³。因为 1 cm³ 水重 1 g，浮沉子完全浸没时排开 1.5 g + 4.0 g = **5.5 g** 水。这比它自己的 5.0 g 重，所以它会上升并浮着。

“捏瓶子”时，你以 0.05 bar 为一档增大附加压强 Δp。模拟这样计算气泡：V = V₀ / (1 + Δp)。你先研究了 4.0 cm³ 的气泡：

<table><tr><th>Δp</th><th>气泡</th><th>排开的水</th><th>结果</th></tr><tr><td>0 bar</td><td>4.0 cm³</td><td>5.5 g</td><td>浮着</td></tr><tr><td>0.10 bar</td><td>3.64 cm³</td><td>5.14 g</td><td>浮着</td></tr><tr><td>0.15 bar</td><td>3.48 cm³</td><td>4.98 g</td><td>下沉</td></tr></table>

0.10 bar 时气泡已经变小，浮沉子却仍在上面。直到 0.15 bar，排开的水才是 4.98 g——小于 5.0 g。然后你把气泡改成更大的 4.5 cm³。0.25 bar 时浮沉子还浮着（5.1 g），要到 0.30 bar 才下沉（4.96 g）。气泡越大，就要捏得越用力。

预测和观察一致：用力捏瓶子，就会看到浮沉子下沉。松手后附加压强消失，气泡又回到 4.0 cm³。`,
    en: `In the simulation a small glass diver floats in a closed bottle. It weighs **5.0 g**. The glass displaces 1.5 cm³ of water, the air bubble inside it at first 4.0 cm³. Because 1 cm³ of water weighs 1 g, the diver displaces 1.5 g + 4.0 g = **5.5 g** of water when fully submerged. That is more than its own weight of 5.0 g, so it rises and floats.

When "squeezing", you raised the extra pressure Δp in steps of 0.05 bar. The simulation works out the bubble like this: V = V₀ / (1 + Δp). You first examined the 4.0 cm³ bubble:

<table><tr><th>Δp</th><th>Air bubble</th><th>Displaced water</th><th>Result</th></tr><tr><td>0 bar</td><td>4.0 cm³</td><td>5.5 g</td><td>floats</td></tr><tr><td>0.10 bar</td><td>3.64 cm³</td><td>5.14 g</td><td>floats</td></tr><tr><td>0.15 bar</td><td>3.48 cm³</td><td>4.98 g</td><td>sinks</td></tr></table>

At 0.10 bar the bubble is already smaller, but the diver is still at the top. Only at 0.15 bar is it 4.98 g – less than 5.0 g. Then you set a bigger bubble of 4.5 cm³. At 0.25 bar the diver still floats (5.1 g), and only at 0.30 bar does it sink (4.96 g). With more air you have to squeeze harder.

Prediction and observation agree: if you squeeze the bottle hard, you see the diver sink. When you let go, the extra pressure disappears and the bubble is back to 4.0 cm³.`
  },
  why: {
    de: `Zwei Kräfte entscheiden. Nach unten zieht die [[gewichtskraft]] des Tauchers (5,0 g). Nach oben wirkt der [[auftrieb]]. Nach dem Prinzip des Archimedes ist er so groß wie das Gewicht des verdrängten Wassers. Der Taucher steigt, wenn der Auftrieb größer ist als sein Gewicht, und sinkt, wenn er kleiner ist. Alles hängt also davon ab, wie viel Wasser er verdrängt.

Das Glas verdrängt immer 1,5 cm³. Nur die Luftblase kann ihr Volumen ändern. Beim Drücken der Flasche steigt der [[druck]] im Wasser – und zwar in der ganzen Flasche gleich, weil sich der Druck im Wasser nach allen Seiten fortpflanzt. Das Wasser selbst gibt kaum nach, denn zwischen seinen Teilchen ist fast kein freier Platz. Die Luft dagegen besteht aus Teilchen mit viel Raum dazwischen, sie wird zusammengedrückt.

Wie stark, sagt das [[boyle_mariotte]]: Bei gleicher Temperatur und gleicher Luftmenge ist das Produkt aus Druck und Volumen konstant. Das Wasser hat ohne Drücken den Außendruck von etwa 1 bar. Steigt der Druck auf (1 + Δp) bar, schrumpft das Volumen der Blase auf V₀ / (1 + Δp). Die Luft ist nicht entwichen – es ist dieselbe Menge Luft auf kleinerem Raum.

Die Simulation vereinfacht: Sie rechnet mit festen 1,5 cm³ Glas und 5,0 g Gewicht. Ein echter Taucher ist unten offen, beim Drücken drückt Wasser in ihn hinein und verkleinert die Blase. Zählt man nur Glas und Luft, ändert sich nichts an der Rechnung. Die Zahlen sind außerdem für die Aufgabe gewählt: Ein echter Taucher schwimmt meist nur knapp und reagiert schon auf viel kleineren Überdruck.

Wo liegt die Grenze? Der Taucher sinkt, sobald er weniger als 5,0 g Wasser verdrängt, also 1,5 cm³ + V < 5,0 cm³. Das ist der Fall für V < 3,5 cm³. Bei V₀ = 4,0 cm³ liegt diese Schwelle bei Δp = 4,0 / 3,5 − 1 ≈ 0,14 bar. Weil die Simulation nur in 0,05-bar-Schritten arbeitet, siehst du das Sinken erst bei 0,15 bar. Bei V₀ = 4,5 cm³ liegt die Schwelle bei etwa 0,29 bar, sichtbar bei 0,30 bar. Der Taucher sinkt also nicht langsam, sondern kippt an einem Punkt von „schwimmt“ zu „sinkt“.`,
    zh: `有两个力起决定作用。向下的是浮沉子的[[gewichtskraft]]（5.0 g 的重量）。向上的是[[auftrieb]]。根据阿基米德原理，它等于排开的水的重量。浮力大于它的重量时浮沉子上升，小于时下沉。所以一切取决于它排开多少水。

玻璃始终排开 1.5 cm³。只有气泡的体积会变化。捏瓶子时，水中的[[druck]]增大，而且瓶内各处一样大，因为水中的压强向各个方向传递。水本身几乎不让步，它的粒子之间几乎没有空隙。空气的粒子之间空隙很大，所以会被压缩。

压缩多少，由[[boyle_mariotte]]决定：温度和气体量不变时，压强与体积的乘积是常数。不捏时，水里的压强是约 1 bar 的外界压强。压强升到 (1 + Δp) bar 时，气泡的体积缩小到 V₀ / (1 + Δp)。空气并没有跑掉——只是同样多的空气挤在更小的空间里。

模拟做了简化：玻璃固定为 1.5 cm³，重量固定为 5.0 g。真正的浮沉子下面是开口的，捏瓶子时水会被压进去，使气泡变小。只算玻璃和空气的话，计算不变。这里的数字也是为了做题而选的：真实的浮沉子通常只是勉强浮着，很小的附加压强就会让它下沉。

临界点在哪里？浮沉子排开的水少于 5.0 g 时下沉，即 1.5 cm³ + V < 5.0 cm³，也就是 V < 3.5 cm³。V₀ = 4.0 cm³ 时，这个临界点在 Δp = 4.0 / 3.5 − 1 ≈ 0.14 bar。模拟只按 0.05 bar 一档变化，所以你到 0.15 bar 才看到下沉。V₀ = 4.5 cm³ 时临界点约为 0.29 bar，在 0.30 bar 时看到下沉。浮沉子不是慢慢下沉，而是在一个点上从“浮着”翻到“下沉”。`,
    en: `Two forces decide. Downwards pulls the [[gewichtskraft]] of the diver (5.0 g). Upwards acts the [[auftrieb]]. According to Archimedes' principle it is as large as the weight of the displaced water. The diver rises if the buoyancy is greater than its weight and sinks if it is smaller. So everything depends on how much water it displaces.

The glass always displaces 1.5 cm³. Only the air bubble can change its volume. When you squeeze the bottle, the [[druck]] in the water rises – and equally in the whole bottle, because pressure in water spreads in all directions. The water itself hardly gives way, because there is almost no free space between its particles. Air, on the other hand, has a lot of room between its particles, so it is compressed.

How much is given by [[boyle_mariotte]]: at constant temperature and constant amount of air, the product of pressure and volume is constant. Without squeezing, the water is at the outside pressure of about 1 bar. When the pressure rises to (1 + Δp) bar, the volume of the bubble shrinks to V₀ / (1 + Δp). The air has not escaped – it is the same amount of air in a smaller space.

The simulation simplifies: it uses a fixed 1.5 cm³ of glass and a fixed weight of 5.0 g. A real diver is open at the bottom; when you squeeze, water is pushed into it and makes the bubble smaller. If you count only glass and air, the calculation stays the same. The numbers are also chosen for the exercise: a real diver usually floats only just, and reacts to a much smaller extra pressure.

Where is the limit? The diver sinks as soon as it displaces less than 5.0 g of water, i.e. 1.5 cm³ + V < 5.0 cm³. That is the case for V < 3.5 cm³. For V₀ = 4.0 cm³ this threshold lies at Δp = 4.0 / 3.5 − 1 ≈ 0.14 bar. Because the simulation works only in 0.05 bar steps, you see the sinking only at 0.15 bar. For V₀ = 4.5 cm³ the threshold is about 0.29 bar, visible at 0.30 bar. So the diver does not sink slowly but tips at one point from "floats" to "sinks".`
  },
  formula: {
    intro: {
      de: 'Die Luftblase folgt dem Gesetz von Boyle-Mariotte. Mit ihr rechnest du, ob der Taucher noch schwimmt (Wasser: 1 cm³ wiegt 1 g, konstante Temperatur, gleiche Luftmenge).',
      zh: '气泡遵循玻意耳定律。用它可以算出浮沉子是否还浮着（水：1 cm³ 重 1 g，温度不变，空气量不变）。',
      en: 'The air bubble follows Boyle\'s law. With it you can work out whether the diver still floats (water: 1 cm³ weighs 1 g, constant temperature, same amount of air).'
    },
    eq: 'V = V₀ / (1 + Δp)   ·   schwimmt, wenn 1,5 + V > 5,0',
    read: {
      de: 'V ist gleich V null geteilt durch eins plus Delta p, Delta p in bar. Der Taucher schwimmt, wenn 1,5 cm³ plus V mehr Gramm Wasser sind als sein Gewicht von 5,0 g.',
      zh: 'V 等于 V₀ 除以一加 Δp，Δp 以 bar 为单位。当 1.5 cm³ 加 V 对应的水重超过浮沉子自重 5.0 g 时，它浮着。',
      en: 'V equals V zero divided by one plus delta p (delta p in bar). The diver floats if 1.5 cm³ plus V corresponds to more grams of water than its weight of 5.0 g.'
    },
    symbols: [
      ['V₀', { de: 'Volumen der Luftblase ohne Überdruck, in cm³', zh: '无附加压强时气泡的体积，单位 cm³', en: 'volume of the air bubble without extra pressure, in cm³' }],
      ['Δp', { de: 'Überdruck durch das Drücken (Außendruck 1 bar), in bar', zh: '捏瓶子增加的压强（外界压强 1 bar），单位 bar', en: 'extra pressure from squeezing (outside pressure 1 bar), in bar' }],
      ['V', { de: 'Volumen der Luftblase beim Überdruck Δp, in cm³', zh: '附加压强为 Δp 时气泡的体积，单位 cm³', en: 'volume of the air bubble at extra pressure Δp, in cm³' }],
      ['1,5', { de: 'Volumen des Glases (verdrängt 1,5 g Wasser), in cm³', zh: '玻璃的体积（排开 1.5 g 水），单位 cm³', en: 'volume of the glass (displaces 1.5 g of water), in cm³' }]
    ],
    example: {
      de: `V₀ = 4,0 cm³, Δp = 0,15 bar:

V = 4,0 cm³ / (1 + 0,15) = 4,0 cm³ / 1,15 ≈ **3,48 cm³**.

Verdrängtes Wasser: 1,5 g + 3,48 g = **4,98 g**. Das ist kleiner als 5,0 g – der Taucher sinkt.

Zum Vergleich Δp = 0,10 bar: V = 4,0 cm³ / 1,10 ≈ 3,64 cm³, verdrängt werden 5,14 g, der Taucher schwimmt noch.`,
      zh: `V₀ = 4.0 cm³，Δp = 0.15 bar：

V = 4.0 cm³ / (1 + 0.15) = 4.0 cm³ / 1.15 ≈ **3.48 cm³**。

排开的水：1.5 g + 3.48 g = **4.98 g**。这小于 5.0 g——浮沉子下沉。

对比 Δp = 0.10 bar：V = 4.0 cm³ / 1.10 ≈ 3.64 cm³，排开 5.14 g，浮沉子仍然浮着。`,
      en: `V₀ = 4.0 cm³, Δp = 0.15 bar:

V = 4.0 cm³ / (1 + 0.15) = 4.0 cm³ / 1.15 ≈ **3.48 cm³**.

Displaced water: 1.5 g + 3.48 g = **4.98 g**. That is less than 5.0 g – the diver sinks.

For comparison Δp = 0.10 bar: V = 4.0 cm³ / 1.10 ≈ 3.64 cm³, 5.14 g are displaced, the diver still floats.`
    },
    deeper: {
      de: `Schwelle ausrechnen: Der Taucher kippt, wenn V = 3,5 cm³ ist. Aus V = V₀ / (1 + Δp) folgt Δp = V₀ / V − 1. Für V₀ = 4,0 cm³: Δp = 4,0 / 3,5 − 1 ≈ 0,14 bar. Für V₀ = 4,5 cm³: Δp = 4,5 / 3,5 − 1 ≈ 0,29 bar.`,
      zh: `算出临界点：当 V = 3.5 cm³ 时浮沉子翻转。由 V = V₀ / (1 + Δp) 得 Δp = V₀ / V − 1。V₀ = 4.0 cm³ 时：Δp = 4.0 / 3.5 − 1 ≈ 0.14 bar。V₀ = 4.5 cm³ 时：Δp = 4.5 / 3.5 − 1 ≈ 0.29 bar。`,
      en: `Calculating the threshold: the diver tips when V = 3.5 cm³. From V = V₀ / (1 + Δp) it follows that Δp = V₀ / V − 1. For V₀ = 4.0 cm³: Δp = 4.0 / 3.5 − 1 ≈ 0.14 bar. For V₀ = 4.5 cm³: Δp = 4.5 / 3.5 − 1 ≈ 0.29 bar.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Beim Drücken wird der Taucher schwerer.“', zh: '“捏瓶子时浮沉子变重了。”', en: '"When squeezing, the diver gets heavier."' },
      fix: {
        de: 'Sein Gewicht bleibt 5,0 g. Was sich ändert, ist der Auftrieb: Die Blase wird kleiner, der Taucher verdrängt weniger Wasser.',
        zh: '它的重量始终是 5.0 g。变化的是浮力：气泡变小，浮沉子排开的水变少。',
        en: 'Its weight stays 5.0 g. What changes is the buoyancy: the bubble gets smaller, so the diver displaces less water.'
      }
    },
    {
      claim: { de: '„Das Wasser wird zusammengedrückt, deshalb sinkt der Taucher.“', zh: '“水被压缩了，所以浮沉子下沉。”', en: '"The water is compressed, that is why the diver sinks."' },
      fix: {
        de: 'Wasser lässt sich fast nicht zusammendrücken. Zusammengedrückt wird die Luft in der Blase; erst dadurch verdrängt der Taucher weniger Wasser.',
        zh: '水几乎压不动。被压缩的是气泡里的空气；浮沉子因此排开的水才变少。',
        en: 'Water can hardly be compressed. It is the air in the bubble that is compressed; only that makes the diver displace less water.'
      }
    },
    {
      claim: { de: '„Beim Drücken entweicht Luft aus dem Taucher.“', zh: '“捏瓶子时空气从浮沉子里跑出去了。”', en: '"When squeezing, air escapes from the diver."' },
      fix: {
        de: 'Die Luftmenge bleibt gleich, nur ihr Volumen ist kleiner. Darum wird die Blase beim Loslassen wieder so groß wie vorher.',
        zh: '空气的量不变，只是体积变小。所以松手后气泡又恢复成原来的大小。',
        en: 'The amount of air stays the same, only its volume is smaller. That is why the bubble gets as large as before when you let go.'
      }
    },
    {
      claim: { de: '„Schon bei kleinem Überdruck sinkt der Taucher ein bisschen.“', zh: '“稍微加一点压强，浮沉子就会下沉一点。”', en: '"Even with a small extra pressure the diver sinks a little."' },
      fix: {
        de: 'Nicht in der Simulation: Bei 0,10 bar ist die Blase schon kleiner, der Taucher verdrängt aber noch 5,14 g und bleibt oben. Er sinkt erst, wenn das verdrängte Wasser unter 5,0 g fällt – bei 4,0 cm³ Luft zwischen 0,10 und 0,15 bar.',
        zh: '在模拟里不是这样：0.10 bar 时气泡已经变小，但浮沉子仍排开 5.14 g，留在上面。只有排开的水少于 5.0 g 时才下沉——4.0 cm³ 空气时在 0.10 到 0.15 bar 之间。',
        en: 'Not in the simulation: at 0.10 bar the bubble is already smaller, but the diver still displaces 5.14 g and stays at the top. It sinks only when the displaced water falls below 5.0 g – with 4.0 cm³ of air, between 0.10 and 0.15 bar.'
      }
    }
  ],
  life: {
    de: `**U-Boote:** Ein U-Boot taucht ab, indem es Tanks mit Wasser füllt und damit schwerer wird. Zum Auftauchen drückt es mit Pressluft das Wasser wieder hinaus. So ändert es sein Gewicht im Verhältnis zum verdrängten Wasser, der Taucher dagegen das verdrängte Wasser selbst.

**Fische:** Viele Knochenfische haben eine Schwimmblase. Sie können ihr Gas vermehren oder vermindern und so in verschiedenen Wassertiefen schweben, ohne zu schwimmen.

**Tarierweste:** Ein Sporttaucher füllt seine Tarierweste mit Luft oder lässt Luft ab. Dasselbe Prinzip: mehr Luft, mehr Volumen, mehr Auftrieb. Je tiefer er kommt, desto mehr wird die Luft in der Weste zusammengedrückt, und umso mehr muss er nachfüllen.

Im Experiment hast du den Druck von außen erhöht. Wie der Druck im Wasser von der Tiefe abhängt und warum er schon in 10 m Tiefe um etwa 1 bar zunimmt, erfährst du in der nächsten Lektion: **Schweredruck in Flüssigkeiten**.`,
    zh: `**潜艇：**潜艇通过向水舱注水变重而下潜。上浮时用压缩空气把水排出去。它改变的是自己的重量与排开的水的比值，而浮沉子改变的是排开的水本身。

**鱼：**很多硬骨鱼有鱼鳔。它们可以增加或减少鱼鳔里的气体，从而悬停在不同深度的水中，而不必一直游动。

**潜水背心：**休闲潜水员向浮力背心充气或放气。原理相同：空气越多，体积越大，浮力越大。他潜得越深，背心里的空气被压得越小，就越需要补充。

实验里你是从外面增大压强的。水中的压强如何随深度变化，为什么只要下潜 10 m 压强就增加约 1 bar，下一课会讲：**液体压强**。`,
    en: `**Submarines:** A submarine dives by filling tanks with water and becoming heavier. To surface it blows the water out again with compressed air. So it changes its weight relative to the displaced water, while the diver changes the displaced water itself.

**Fish:** Many bony fish have a swim bladder. They can increase or decrease the gas in it and so hover at different depths without having to swim.

**Buoyancy jacket:** A scuba diver fills the buoyancy jacket with air or lets air out. Same principle: more air in the volume, more buoyancy. The deeper the diver goes, the more the air in the jacket is compressed, and the more has to be added.

In the experiment you raised the pressure from outside. How the pressure in water depends on depth, and why it already rises by about 1 bar at a depth of 10 m, you will learn in the next lesson: **Pressure in liquids**.`
  },
  quiz: [
    {
      q: { de: 'Ein Taucher wie in der Simulation (Glas 1,5 cm³, Gewicht 5,0 g, Luftblase V₀ = 4,0 cm³) steht bei 1 bar Außendruck, konstanter Temperatur. Man erhöht den Druck um 0,10 bar. Was geschieht?', zh: '一个与模拟中相同的浮沉子（玻璃 1.5 cm³，重 5.0 g，气泡 V₀ = 4.0 cm³），外界压强 1 bar，温度不变。把压强增加 0.10 bar。会怎样？', en: 'A diver as in the simulation (glass 1.5 cm³, weight 5.0 g, air bubble V₀ = 4.0 cm³) at 1 bar outside pressure and constant temperature. The pressure is raised by 0.10 bar. What happens?' },
      options: [
        { de: 'Er schwimmt weiter, denn er verdrängt noch 5,14 g Wasser.', zh: '它仍浮着，因为还排开 5.14 g 水。', en: 'It keeps floating, because it still displaces 5.14 g of water.' },
        { de: 'Er sinkt, denn die Blase ist kleiner geworden.', zh: '它下沉，因为气泡变小了。', en: 'It sinks, because the bubble has become smaller.' },
        { de: 'Er sinkt, denn das Wasser wird schwerer.', zh: '它下沉，因为水变重了。', en: 'It sinks, because the water gets heavier.' }
      ],
      answer: 0,
      explain: { de: 'V = 4,0 / 1,10 ≈ 3,64 cm³, verdrängt werden 1,5 + 3,64 = 5,14 g > 5,0 g. Die Blase ist kleiner, aber noch nicht klein genug.', zh: 'V = 4.0 / 1.10 ≈ 3.64 cm³，排开 1.5 + 3.64 = 5.14 g > 5.0 g。气泡变小了，但还不够小。', en: 'V = 4.0 / 1.10 ≈ 3.64 cm³, displaced is 1.5 + 3.64 = 5.14 g > 5.0 g. The bubble is smaller, but not small enough yet.' }
    },
    {
      q: { de: 'Wie groß ist die Luftblase (V₀ = 4,0 cm³ bei 1 bar) bei einem Überdruck von 0,50 bar, konstante Temperatur und Luftmenge?', zh: '温度和空气量不变，气泡在 1 bar 时 V₀ = 4.0 cm³。附加压强为 0.50 bar 时，气泡多大？', en: 'How large is the air bubble (V₀ = 4.0 cm³ at 1 bar) at an extra pressure of 0.50 bar, constant temperature and amount of air?' },
      options: [
        { de: '2,67 cm³', zh: '2.67 cm³', en: '2.67 cm³' },
        { de: '2,0 cm³', zh: '2.0 cm³', en: '2.0 cm³' },
        { de: '6,0 cm³', zh: '6.0 cm³', en: '6.0 cm³' },
        { de: '3,5 cm³', zh: '3.5 cm³', en: '3.5 cm³' }
      ],
      answer: 0,
      explain: { de: 'V = V₀ / (1 + Δp) = 4,0 / 1,5 ≈ 2,67 cm³. Der Druck steigt von 1 auf 1,5 bar, also das 1,5-Fache, das Volumen sinkt auf zwei Drittel.', zh: 'V = V₀ / (1 + Δp) = 4.0 / 1.5 ≈ 2.67 cm³。压强从 1 bar 升到 1.5 bar，变为 1.5 倍，体积减为三分之二。', en: 'V = V₀ / (1 + Δp) = 4.0 / 1.5 ≈ 2.67 cm³. The pressure rises from 1 to 1.5 bar, 1.5 times as much, so the volume falls to two thirds.' }
    },
    {
      q: { de: 'Ein zweiter Taucher hat dasselbe Glas und dasselbe Gewicht (5,0 g), aber nur 3,6 cm³ Luft bei 1 bar (er schwimmt, 5,1 g). Muss man ihn zum Sinken stärker oder schwächer drücken als den Taucher mit 4,0 cm³ (gleiche Temperatur)?', zh: '第二个浮沉子玻璃和重量相同（5.0 g），但在 1 bar 时只有 3.6 cm³ 空气（它浮着，5.1 g）。与有 4.0 cm³ 空气的浮沉子相比（温度相同），要让它下沉，捏得更用力还是更轻？', en: 'A second diver has the same glass and the same weight (5.0 g), but only 3.6 cm³ of air at 1 bar (it floats, 5.1 g). Compared with the diver with 4.0 cm³ (same temperature), do you have to squeeze it harder or more gently to make it sink?' },
      options: [
        { de: 'schwächer, denn er ist näher am Kipppunkt', zh: '更轻，因为它离临界点更近', en: 'more gently, because it is closer to the tipping point' },
        { de: 'stärker, denn er hat weniger Luft', zh: '更用力，因为它的空气更少', en: 'harder, because it has less air' },
        { de: 'genauso stark', zh: '一样用力', en: 'just as hard' },
        { de: 'Er kann überhaupt nicht sinken.', zh: '它根本不会下沉。', en: 'It cannot sink at all.' }
      ],
      answer: 0,
      explain: { de: 'Er sinkt bei V < 3,5 cm³. Von 3,6 cm³ bis dahin ist es nur ein kleiner Schritt (Δp ≈ 0,03 bar), bei 4,0 cm³ sind es ≈ 0,14 bar. Weniger Luft heißt weniger Reserve.', zh: '气泡 V < 3.5 cm³ 时下沉。从 3.6 cm³ 到这里只差一小步（Δp ≈ 0.03 bar），而 4.0 cm³ 时需要 ≈ 0.14 bar。空气越少，余量越小。', en: 'It sinks for V < 3.5 cm³. From 3.6 cm³ it is only a small step (Δp ≈ 0.03 bar), while from 4.0 cm³ it is ≈ 0.14 bar. Less air means less reserve.' }
    }
  ],
  ledger: [
    { v: 0.05, calc: () => 0.05, note: 'step' },
    { v: 0.1, calc: () => 0.1, note: 'dp' },
    { v: 0.15, calc: () => 0.15, note: 'dp' },
    { v: 4.5, calc: () => 4.5, note: 'V0' },
    { v: 0.25, calc: () => 0.25, note: 'dp' },
    { v: 0.3, calc: () => 0.3, note: 'dp' },
    { v: 1.5, calc: () => 1.5, note: 'glass volume' },
    { v: 3.5, calc: () => 5.0 - 1.5, note: 'threshold bubble' },
    { v: 1.15, calc: () => 1 + 0.15, note: '1+dp' },
    { v: 1.1, calc: () => 1 + 0.1, note: '1+dp' },
    { v: 0.5, calc: () => 0.5, note: 'quiz dp' },
    { v: 3.6, calc: () => 3.6, note: 'quiz V0' },
    { v: 5.5, calc: () => 1.5 + 4.0, note: 'displaced water at dp=0, V0=4' },
    { v: 3.64, calc: () => 4 / 1.1, note: 'bubble at dp=0.10' },
    { v: 5.14, calc: () => 1.5 + 4 / 1.1, note: 'displaced at 0.10' },
    { v: 3.48, calc: () => 4 / 1.15, note: 'bubble at 0.15' },
    { v: 4.98, calc: () => 1.5 + 4 / 1.15, note: 'displaced at 0.15' },
    { v: 5.1, calc: () => 1.5 + 4.5 / 1.25, note: 'displaced at V0=4.5, dp=0.25' },
    { v: 4.96, calc: () => 1.5 + 4.5 / 1.3, note: 'displaced at V0=4.5, dp=0.30' },
    { v: 0.14, calc: () => 4 / 3.5 - 1, note: 'threshold dp for V0=4' },
    { v: 0.29, calc: () => 4.5 / 3.5 - 1, note: 'threshold dp for V0=4.5' },
    { v: 2.67, calc: () => 4 / 1.5, note: 'bubble at 0.5 bar' },
    { v: 0.03, calc: () => 3.6 / 3.5 - 1, note: 'threshold dp for V0=3.6' },
    { v: 5.1, calc: () => 1.5 + 3.6, note: 'displaced for V0=3.6' }
  ]
});
