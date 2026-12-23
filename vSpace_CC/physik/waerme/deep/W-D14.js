/* W-D14 · Wissen: Die Feuerspritze: adiabatische Verdichtung / 打火活塞：绝热压缩 / The fire syringe: adiabatic compression */
Lab.deep({
  id: 'W-D14',
  lead: {
    de: 'Drückst du Luft sehr schnell und kräftig zusammen, wird sie heiß – so heiß, dass Zunder ganz ohne Flamme zu brennen beginnt. Die Verdichtung ist dann [[adiabatisch]]: Es wird keine Wärme ausgetauscht, und die ganze [[arbeit]] bleibt als [[innere_energie]] in der Luft.',
    zh: '把空气非常快、非常用力地压缩，它会变得很热——热到火绒不用任何火焰就能燃起来。这时的压缩是[[adiabatisch]]的：没有热交换，全部的[[arbeit]]都以[[innere_energie]]的形式留在空气里。',
    en: 'If you squeeze air very quickly and strongly, it gets hot – so hot that tinder starts to burn without any flame. The compression is then [[adiabatisch|adiabatic]]: no heat is exchanged, and all the [[arbeit]] stays in the air as [[innere_energie]].'
  },
  seen: {
    de: `Vor dir stand ein Glaszylinder mit einem Kolben, unten ein wenig Zunder, darüber Luft von 20 °C. Mit dem Regler **Verdichtung V₁ / V₂** hast du eingestellt, wie stark die Luft zusammengedrückt wird: 6 bedeutet, dass nur noch ein Sechstel des Anfangsvolumens übrig ist. Der Anfangsdruck ist 1 bar.

Zuerst hast du schnell (adiabatisch) verdichtet und die Stelle gesucht, ab der der Zunder brennt. Die Anzeige zeigt zum Beispiel:

<table><tr><th>V₁ / V₂</th><th>Temperatur</th><th>Druck</th></tr><tr><td>2</td><td>114 °C</td><td>2,6 bar</td></tr><tr><td>5</td><td>285 °C</td><td>9,5 bar</td></tr><tr><td>6</td><td>327 °C</td><td>12,3 bar</td></tr></table>

Im Modell zündet der Zunder bei 300 °C. Bei 5 reicht es noch nicht, bei 6 glüht er auf. Der Regler geht in ganzen Schritten; rechnerisch läge die Schwelle im Modell bei etwa 5,3.

Dann hast du auf **langsam verdichten (isotherm)** umgeschaltet, wieder auf ein Sechstel. Jetzt blieb die Temperatur bei 20 °C, der Druck war nur 6,0 bar, und der Zunder blieb dunkel.

Schließlich hast du schnell auf ein Achtzehntel verdichtet, etwa wie in einem Dieselmotor: 658 °C und 57,2 bar, also rund 660 °C und 57 bar. Im p-V-Diagramm liegt der Punkt dabei weit links oben auf der roten Kurve.`,
    zh: `你面前是一个带活塞的玻璃圆筒，底部放着一点火绒，上面是 20 °C 的空气。用**压缩比 V₁ / V₂** 滑块可以设定空气被压缩的程度：6 表示只剩下原体积的六分之一。初始压强是 1 bar。

你先做快速（绝热）压缩，寻找火绒开始燃烧的位置。读数例如：

<table><tr><th>V₁ / V₂</th><th>温度</th><th>压强</th></tr><tr><td>2</td><td>114 °C</td><td>2.6 bar</td></tr><tr><td>5</td><td>285 °C</td><td>9.5 bar</td></tr><tr><td>6</td><td>327 °C</td><td>12.3 bar</td></tr></table>

在模型里，火绒在 300 °C 时点燃。压缩到 5 还不够，到 6 它就亮了起来。滑块只能取整数；按模型计算，临界值大约是 5.3。

然后你切换到**缓慢压缩（等温）**，同样压到六分之一。这次温度保持 20 °C，压强只有 6.0 bar，火绒没有点燃。

最后你快速压缩到十八分之一，大致像柴油机里那样：658 °C 和 57.2 bar，即约 660 °C、57 bar。在 p-V 图上，这时的点位于红色曲线左上方很高处。`,
    en: `In front of you stood a glass cylinder with a piston, a little tinder at the bottom and air at 20 °C above it. With the slider **Compression V₁ / V₂** you set how strongly the air is squeezed: 6 means that only a sixth of the starting volume is left. The starting pressure is 1 bar.

First you compressed quickly (adiabatically) and looked for the point where the tinder burns. The readout shows, for example:

<table><tr><th>V₁ / V₂</th><th>temperature</th><th>pressure</th></tr><tr><td>2</td><td>114 °C</td><td>2.6 bar</td></tr><tr><td>5</td><td>285 °C</td><td>9.5 bar</td></tr><tr><td>6</td><td>327 °C</td><td>12.3 bar</td></tr></table>

In the model the tinder ignites at 300 °C. At 5 it is not enough yet; at 6 it glows. The slider moves in whole steps; by calculation the threshold in the model is about 5.3.

Then you switched to **compress slowly (isothermal)**, again to a sixth. Now the temperature stayed at 20 °C, the pressure was only 6.0 bar, and the tinder stayed dark.

Finally you compressed quickly to an eighteenth, roughly as in a diesel engine: 658 °C and 57.2 bar, so about 660 °C and 57 bar. In the p-V diagram the point then lies far up on the left on the red curve.`
  },
  why: {
    de: `Der [[erster_hauptsatz|erste Hauptsatz der Thermodynamik]] ist eine Energiebilanz:

**ΔU = Q + W**

Die innere Energie U der Luft ändert sich durch zugeführte Wärme Q und durch Arbeit W, die am Gas verrichtet wird. Beim Verdichten schiebst du den Kolben gegen den [[druck]] der Luft, also ist W positiv.

**Schnell:** Wärme braucht Zeit, um durch das Glas zu wandern. Diese Zeit gibt es nicht, also ist Q ≈ 0 und damit ΔU = W. Die ganze Arbeit bleibt in der Luft. Beim idealen Gas heißt mehr innere Energie höhere [[temperatur]]. „Schnell“ ist dabei immer relativ gemeint: schnell im Vergleich dazu, wie lange die Wärme braucht, um zu entweichen.

**Im Teilchenbild:** Die Moleküle prallen auf den Kolben, der ihnen entgegenkommt. Wie ein Tennisball, den ein Schläger trifft, fliegen sie danach schneller weg als vorher. Schnellere Teilchen bedeuten höhere Temperatur.

**Langsam:** Jetzt fließt die Wärme ständig durch das Glas ab, und die Luft bleibt bei Zimmertemperatur. Die innere Energie ändert sich nicht: ΔU = 0, also Q = −W. Du gibst zwar auch Arbeit hinein, aber sie verlässt das Gas sofort wieder als Wärme.

**Warum steigt der Druck unterschiedlich?** Langsam wächst er nur, weil die Teilchen dichter sitzen. Schnell kommt dazu, dass sie auch schneller werden und heftiger gegen die Wände prallen. Deshalb verläuft die Adiabate im p-V-Diagramm steiler als die Isotherme. Beide Fälle sind Grenzfälle: In Wirklichkeit geht meist auch beim schnellen Drücken ein wenig Wärme an die Wände verloren, sodass die gemessene Temperatur etwas niedriger ist als berechnet.`,
    zh: `[[erster_hauptsatz|热力学第一定律]]是一份能量账：

**ΔU = Q + W**

空气的内能 U 因吸收的热量 Q 和外界对气体做的功 W 而改变。压缩时，你顶着空气的[[druck]]推动活塞，所以 W 是正的。

**快速压缩：**热量穿过玻璃需要时间。这里没有这个时间，所以 Q ≈ 0，于是 ΔU = W。全部的功都留在空气里。对理想气体来说，内能增加就意味着[[temperatur]]升高。这里的“快”总是相对的：是指比热量逸出所需的时间快。

**从粒子角度看：**分子撞到迎面压来的活塞上。就像网球被球拍击中一样，弹回后飞得比原来更快。粒子越快，温度越高。

**缓慢压缩：**热量不断通过玻璃散出去，空气保持室温。内能不变：ΔU = 0，即 Q = −W。你同样做了功，但它立即又以热量的形式离开了气体。

**为什么两种情况压强升得不一样？**缓慢压缩时，压强增大只是因为粒子更密集。快速压缩时，粒子还变得更快，撞击器壁更猛烈。所以在 p-V 图中绝热线比等温线更陡。这两种情况都是理想的极限：实际上即使快速压缩，也总有少量热量传给器壁，所以实测温度会比计算值略低。`,
    en: `The [[erster_hauptsatz|first law of thermodynamics]] is an energy balance:

**ΔU = Q + W**

The internal energy U of the air changes through heat Q supplied to it and through work W done on the gas. When compressing, you push the piston against the [[druck]] of the air, so W is positive.

**Quickly:** heat needs time to pass through the glass. There is no such time, so Q ≈ 0 and therefore ΔU = W. All the work stays in the air. For an ideal gas, more internal energy means a higher [[temperatur]]. "Quickly" is always relative here: quick compared with the time heat needs to escape.

**In the particle picture:** the molecules hit a piston that is coming towards them. Like a tennis ball struck by a racket, they fly off faster than before. Faster particles mean a higher temperature.

**Slowly:** now heat keeps flowing out through the glass, and the air stays at room temperature. The internal energy does not change: ΔU = 0, so Q = −W. You still put work in, but it leaves the gas again at once as heat.

**Why does the pressure rise differently?** Slowly, it grows only because the particles are packed more closely. Quickly, they also become faster and hit the walls harder. That is why the adiabat runs steeper in the p-V diagram than the isotherm. Both cases are limiting cases: in reality a little heat is usually lost to the walls even when pushing quickly, so the measured temperature is somewhat lower than calculated.`
  },
  formula: {
    intro: {
      de: 'Für eine schnelle (adiabatische) Verdichtung von Luft, als ideales Gas betrachtet, gilt:',
      zh: '把空气看作理想气体，快速（绝热）压缩时有：',
      en: 'For a quick (adiabatic) compression of air, treated as an ideal gas:'
    },
    eq: { de: 'T₂ = T₁ · (V₁/V₂)^0,4    p₂ = p₁ · (V₁/V₂)^1,4', zh: 'T₂ = T₁ · (V₁/V₂)^0.4    p₂ = p₁ · (V₁/V₂)^1.4', en: 'T₂ = T₁ · (V₁/V₂)^0.4    p₂ = p₁ · (V₁/V₂)^1.4' },
    read: {
      de: '„T zwei ist T eins mal das Volumenverhältnis hoch null Komma vier.“',
      zh: '“T 二等于 T 一乘以体积比的零点四次方。”',
      en: '"T two equals T one times the volume ratio to the power of zero point four."'
    },
    symbols: [
      ['T₁, T₂', { de: '[[absolute_temperatur]] vorher und nachher, in Kelvin (K)', zh: '压缩前后的[[absolute_temperatur]]，单位 K', en: '[[absolute_temperatur]] before and after, in kelvin (K)' }],
      ['V₁, V₂', { de: 'Volumen vorher und nachher (gleiche Einheit)', zh: '压缩前后的体积（单位相同）', en: 'volume before and after (same unit)' }],
      ['p₁, p₂', { de: '[[druck]] vorher und nachher, in bar', zh: '压缩前后的[[druck]]，单位 bar', en: '[[druck]] before and after, in bar' }],
      ['0,4 / 1,4', { de: 'gelten für Luft (γ = 1,4 und γ − 1 = 0,4)', zh: '适用于空气（γ = 1.4，γ − 1 = 0.4）', en: 'valid for air (γ = 1.4 and γ − 1 = 0.4)' }]
    ],
    example: {
      de: `Verdichtung auf ein Sechstel, Start bei 20 °C und 1 bar:

1. In Kelvin umrechnen: T₁ = 293,15 K.
2. Potenz berechnen: 6^0,4 ≈ 2,048.
3. T₂ = 293,15 K · 2,048 ≈ 600 K, also rund 327 °C.
4. p₂ = 1 bar · 6^1,4 ≈ 12,3 bar.

Wichtig: Rechnest du fälschlich mit °C, kommt 20 · 2,048 ≈ 41 °C heraus – völlig falsch.`,
      zh: `压缩到六分之一，起始为 20 °C、1 bar：

1. 换算成开尔文：T₁ = 293.15 K。
2. 计算幂：6^0.4 ≈ 2.048。
3. T₂ = 293.15 K · 2.048 ≈ 600 K，即约 327 °C。
4. p₂ = 1 bar · 6^1.4 ≈ 12.3 bar。

注意：如果错用摄氏度计算，会得到 20 · 2.048 ≈ 41 °C——完全错误。`,
      en: `Compression to a sixth, starting at 20 °C and 1 bar:

1. Convert to kelvin: T₁ = 293.15 K.
2. Work out the power: 6^0.4 ≈ 2.048.
3. T₂ = 293.15 K · 2.048 ≈ 600 K, so about 327 °C.
4. p₂ = 1 bar · 6^1.4 ≈ 12.3 bar.

Important: if you wrongly use °C, you get 20 · 2.048 ≈ 41 °C – completely wrong.`
    },
    deeper: {
      de: `**Woher kommt die 0,4?** Luft besteht vor allem aus zweiatomigen Molekülen. Bei Zimmertemperatur gilt ΔU = (5/2) · n · R · ΔT. Für einen winzigen Schritt ohne Wärmeaustausch ist dU = −p · dV. Mit p = n · R · T / V folgt:

(5/2) · dT / T = −dV / V, also dT / T = −0,4 · dV / V.

Integrieren liefert ln T = −0,4 · ln V + konstant, also T · V^0,4 = konstant. Mit p = n · R · T / V folgt daraus p · V^1,4 = konstant.

Bei hohen Temperaturen schwingen die Moleküle zusätzlich, dann ist der Exponent etwas kleiner. Die Werte des Modells sind deshalb idealisiert.`,
      zh: `**0.4 从哪里来？**空气主要由双原子分子组成。室温下 ΔU = (5/2) · n · R · ΔT。对一个没有热交换的微小步骤，dU = −p · dV。代入 p = n · R · T / V 得：

(5/2) · dT / T = −dV / V，即 dT / T = −0.4 · dV / V。

积分得 ln T = −0.4 · ln V + 常数，即 T · V^0.4 = 常数。再用 p = n · R · T / V，可得 p · V^1.4 = 常数。

温度很高时，分子还会振动，指数会稍小一些。所以模型给出的数值是理想化的。`,
      en: `**Where does the 0.4 come from?** Air consists mainly of diatomic molecules. At room temperature ΔU = (5/2) · n · R · ΔT. For a tiny step without heat exchange, dU = −p · dV. With p = n · R · T / V it follows that:

(5/2) · dT / T = −dV / V, so dT / T = −0.4 · dV / V.

Integrating gives ln T = −0.4 · ln V + constant, so T · V^0.4 = constant. With p = n · R · T / V this gives p · V^1.4 = constant.

At high temperatures the molecules also vibrate, and the exponent is then a little smaller. So the values of the model are idealised.`
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Luft wird heiß, weil der Kolben an der Wand reibt.“', zh: '“空气变热是因为活塞与筒壁摩擦。”', en: '"The air gets hot because the piston rubs against the wall."' },
      fix: { de: 'Reibung gibt es, sie spielt aber nur eine Nebenrolle. Die Erwärmung stammt von der Arbeit, die das Gas verdichtet. Ziehst du den Kolben schnell heraus, reibt er ebenfalls, und doch kühlt sich die Luft ab.', zh: '摩擦确实存在，但只起次要作用。升温来自压缩气体所做的功。快速拉出活塞时同样有摩擦，空气却反而变冷。', en: 'Friction exists but plays only a minor part. The heating comes from the work that compresses the gas. If you pull the piston out quickly, it rubs as well, and yet the air cools down.' }
    },
    {
      claim: { de: '„Adiabatisch heißt: Die Temperatur bleibt gleich.“', zh: '“绝热就是温度保持不变。”', en: '"Adiabatic means the temperature stays the same."' },
      fix: { de: 'Umgekehrt: Adiabatisch heißt, es wird keine **Wärme** ausgetauscht. Beim Verdichten ändert sich die Temperatur sehr wohl. Gleiche Temperatur heißt [[isotherm]].', zh: '恰恰相反：绝热是指没有**热量**交换，压缩时温度会明显变化。温度不变叫作[[isotherm]]。', en: 'The other way round: adiabatic means no **heat** is exchanged. In a compression the temperature certainly changes. Constant temperature is called [[isotherm|isothermal]].' }
    },
    {
      claim: { de: '„Halbes Volumen gibt immer doppelten Druck.“', zh: '“体积减半，压强总是加倍。”', en: '"Half the volume always gives double the pressure."' },
      fix: { de: 'Das gilt nur bei gleicher Temperatur (Gesetz von Boyle und Mariotte). Bei schneller Verdichtung wird die Luft heißer, und der Druck steigt stärker: bei V₁/V₂ = 2 von 1 bar auf 2,6 bar statt auf 2 bar.', zh: '这只在温度不变时成立（玻意耳定律）。快速压缩时空气变热，压强升得更多：V₁/V₂ = 2 时从 1 bar 升到 2.6 bar，而不是 2 bar。', en: 'This holds only at constant temperature (Boyle\'s law). In a quick compression the air gets hotter and the pressure rises more: at V₁/V₂ = 2 from 1 bar to 2.6 bar instead of to 2 bar.' }
    },
    {
      claim: { de: '„Verdichtet man dreimal so stark, wird die Luft auch dreimal so heiß.“', zh: '“压缩比增大到三倍，空气的温度也升到三倍。”', en: '"Compress three times as strongly and the air gets three times as hot."' },
      fix: { de: 'Die Temperatur wächst viel langsamer als die Verdichtung, nämlich mit der Potenz 0,4. Von V₁/V₂ = 2 zu 6 steigt die [[absolute_temperatur|absolute Temperatur]] nur von etwa 387 K auf etwa 600 K, also auf gut das Anderthalbfache. Verhältnisse von Temperaturen vergleicht man immer in Kelvin, nicht in °C.', zh: '温度比压缩比增长得慢得多：它按 0.4 次方增长。V₁/V₂ 从 2 增加到 6，[[absolute_temperatur]]只从约 387 K 升到约 600 K，约为原来的 1.5 倍多一点。比较温度的倍数时必须用开尔文，不能用 °C。', en: 'The temperature grows much more slowly than the compression, namely with the power 0.4. From V₁/V₂ = 2 to 6 the [[absolute_temperatur]] rises only from about 387 K to about 600 K, so to a good one and a half times. Ratios of temperatures are always compared in kelvin, not in °C.' }
    }
  ],
  life: {
    de: `**Feuerkolben:** In Südostasien benutzten Menschen solche Kolben als Feuerzeug: ein kräftiger Schlag auf den Stempel, und der Zunder glimmt.

**Dieselmotor:** Er verdichtet Luft, noch ohne Kraftstoff, so stark, dass der eingespritzte Kraftstoff sich von selbst entzündet. Eine Zündkerze braucht er nicht. Beim Kaltstart helfen allerdings oft Glühkerzen, die den Brennraum vorwärmen.

**Luftpumpe:** Beim kräftigen Pumpen wird das untere Ende warm, vor allem, weil die Luft dort verdichtet wird.

**Wolken:** Steigt Luft auf, dehnt sie sich bei sinkendem Druck aus und kühlt fast adiabatisch ab. Wird sie kalt genug, kondensiert Wasserdampf an winzigen Staubteilchen zu Tröpfchen.

Ob Wärme schnell oder langsam fließt, ist auch beim Hausbau wichtig. Darum geht es als Nächstes: **Wärmedämmung: der U-Wert einer Wand**.`,
    zh: `**打火活塞：**东南亚的人们曾用这种活塞取火：用力一击活塞杆，火绒就阴燃起来。

**柴油机：**它先把不含燃油的空气压缩得极厉害，喷入的燃油因此自行着火，不需要火花塞。不过冷启动时常常靠电热塞预热燃烧室。

**打气筒：**用力打气时，下端会发热，主要是因为空气在那里被压缩。

**云：**空气上升时，随着气压降低而膨胀，几乎绝热地降温。当它足够冷时，水蒸气就在微小的尘粒上凝结成小水滴。

热量流得快还是慢，对盖房子也很重要。下一课讲的就是：**墙体保温：U 值**。`,
    en: `**Fire piston:** in Southeast Asia people used such pistons as lighters: a sharp blow on the plunger, and the tinder starts to glow.

**Diesel engine:** it compresses air, still without fuel, so strongly that the injected fuel ignites by itself. It needs no spark plug. For cold starts, however, glow plugs often help by preheating the combustion chamber.

**Air pump:** when you pump hard, the lower end gets warm, mainly because the air is compressed there.

**Clouds:** when air rises, it expands as the pressure falls and cools almost adiabatically. If it gets cold enough, water vapour condenses into droplets on tiny dust particles.

Whether heat flows quickly or slowly also matters when building houses. That is what comes next: **Thermal insulation: the U-value of a wall**.`
  },
  quiz: [
    {
      q: { de: 'Luft wird ohne Wärmeaustausch verdichtet. Was geschieht mit der Arbeit am Kolben?', zh: '空气在没有热交换的情况下被压缩。活塞做的功到哪里去了？', en: 'Air is compressed without any heat exchange. What happens to the work done by the piston?' },
      options: [
        { de: 'Sie erhöht die innere Energie der Luft.', zh: '它使空气的内能增加。', en: 'It increases the internal energy of the air.' },
        { de: 'Sie wird vollständig als Wärme an das Glas abgegeben.', zh: '它全部以热量形式传给了玻璃。', en: 'It is all given off to the glass as heat.' },
        { de: 'Sie verschwindet, weil nur das Volumen kleiner wird.', zh: '它消失了，因为只是体积变小而已。', en: 'It disappears, because only the volume gets smaller.' }
      ],
      answer: 0,
      explain: { de: 'Mit Q = 0 folgt aus dem ersten Hauptsatz ΔU = W. Energie geht nicht verloren.', zh: 'Q = 0 时，由热力学第一定律得 ΔU = W。能量不会消失。', en: 'With Q = 0 the first law gives ΔU = W. Energy is not lost.' }
    },
    {
      q: { de: 'Luft von 20 °C wird adiabatisch auf die Hälfte verdichtet (V₁/V₂ = 2, Modell mit Exponent 0,4). Welche Temperatur hat sie ungefähr?', zh: '20 °C 的空气绝热压缩到一半（V₁/V₂ = 2，模型指数 0.4）。温度大约是多少？', en: 'Air at 20 °C is compressed adiabatically to half its volume (V₁/V₂ = 2, model with exponent 0.4). Roughly what is its temperature?' },
      options: [
        { de: '114 °C', zh: '114 °C', en: '114 °C' },
        { de: '26 °C', zh: '26 °C', en: '26 °C' },
        { de: '40 °C', zh: '40 °C', en: '40 °C' }
      ],
      answer: 0,
      explain: { de: 'T₂ = 293,15 K · 2^0,4 ≈ 387 K, also etwa 114 °C. Man muss in Kelvin rechnen.', zh: 'T₂ = 293.15 K · 2^0.4 ≈ 387 K，即约 114 °C。必须用开尔文计算。', en: 'T₂ = 293.15 K · 2^0.4 ≈ 387 K, so about 114 °C. You must calculate in kelvin.' }
    },
    {
      q: { de: 'Ein Gas dehnt sich schnell und ohne Wärmeaustausch gegen einen Kolben aus und schiebt ihn. Was geschieht mit seiner Temperatur?', zh: '气体在没有热交换的情况下迅速膨胀，推动活塞。它的温度会怎样？', en: 'A gas expands quickly against a piston without heat exchange and pushes it. What happens to its temperature?' },
      options: [
        { de: 'Sie sinkt.', zh: '下降。', en: 'It falls.' },
        { de: 'Sie steigt.', zh: '升高。', en: 'It rises.' },
        { de: 'Sie bleibt gleich.', zh: '保持不变。', en: 'It stays the same.' }
      ],
      answer: 0,
      explain: { de: 'Das Gas verrichtet Arbeit am Kolben. Ohne zugeführte Wärme kommt diese Energie aus seiner inneren Energie.', zh: '气体对活塞做功。没有热量输入，这部分能量只能来自它的内能。', en: 'The gas does work on the piston. With no heat supplied, this energy comes from its internal energy.' }
    }
  ],
  ledger: [
    { v: 114, calc: () => 293.15 * Math.pow(2, 0.4) - 273.15, note: 'T in °C bei r = 2' },
    { v: 2.6, calc: () => Math.pow(2, 1.4), note: 'p in bar bei r = 2' },
    { v: 285, calc: () => 293.15 * Math.pow(5, 0.4) - 273.15, note: 'T in °C bei r = 5' },
    { v: 9.5, calc: () => Math.pow(5, 1.4), note: 'p in bar bei r = 5' },
    { v: 327, calc: () => 293.15 * Math.pow(6, 0.4) - 273.15, note: 'T in °C bei r = 6' },
    { v: 12.3, calc: () => Math.pow(6, 1.4), note: 'p in bar bei r = 6' },
    { v: 6.0, calc: () => 6, note: 'isothermer Druck in bar bei r = 6' },
    { v: 658, calc: () => 293.15 * Math.pow(18, 0.4) - 273.15, note: 'T in °C bei r = 18' },
    { v: 57.2, calc: () => Math.pow(18, 1.4), note: 'p in bar bei r = 18' },
    { v: 660, calc: () => Math.round((293.15 * Math.pow(18, 0.4) - 273.15) / 10) * 10, note: 'T gerundet, r = 18' },
    { v: 57, calc: () => Math.round(Math.pow(18, 1.4)), note: 'p gerundet, r = 18' },
    { v: 293.15, calc: () => 20 + 273.15, note: 'T₁ in K' },
    { v: 2.048, calc: () => Math.pow(6, 0.4), note: '6 hoch 0,4' },
    { v: 600, calc: () => 293.15 * Math.pow(6, 0.4), note: 'T₂ in K bei r = 6' },
    { v: 41, calc: () => 20 * Math.pow(6, 0.4), note: 'falsche Rechnung mit °C' },
    { v: 387, calc: () => 293.15 * Math.pow(2, 0.4), note: 'T₂ in K bei r = 2 (Quiz)' },
    { v: 5.3, calc: () => Math.pow(573.15 / 293.15, 2.5), note: 'Zündschwelle V₁/V₂ im Modell' }
  ]
});
