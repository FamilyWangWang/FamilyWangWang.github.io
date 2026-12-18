/* W-C09 · Wissen: Der Heißluftballon / 热气球 / The hot-air balloon */
Lab.deep({
  id: 'W-C09',
  lead: {
    de: 'Ein Heißluftballon steigt, weil die Luft in der Hülle erwärmt und dadurch weniger [[dichte|dicht]] ist als die kalte Luft draußen. Die [[tragfaehigkeit|Tragfähigkeit]] ist das Volumen mal der Dichtedifferenz: **m = V · (ρ außen − ρ innen)**. Der Ballon hebt ab, sobald sie größer ist als seine Gesamtmasse.',
    zh: '热气球能上升，是因为球囊里的空气被加热后，[[dichte|密度]]比外面的冷空气小。[[tragfaehigkeit|载重能力]]等于体积乘以密度差：**m = V · (ρ外 − ρ内)**。载重能力大于气球的总质量时，气球就升空。',
    en: 'A hot-air balloon rises because the air in the envelope is heated and so is less [[dichte|dense]] than the cold air outside. The [[tragfaehigkeit|lift]] is the volume times the difference in density: **m = V · (ρ outside − ρ inside)**. The balloon takes off as soon as this is greater than its total mass.'
  },
  seen: {
    de: `Am Anfang hast du den Ballon mit einer Hülle von 2500 m³ gesehen. Die Außenluft hat 10 °C und eine Dichte von 1,25 kg/m³. Hülle, Korb, Brenner und zwei Personen wiegen zusammen **550 kg** – im Diagramm ist das die gestrichelte Linie.

Dann hast du die Innentemperatur verändert und jedes Mal abgelesen, wie viel Masse die Luft tragen kann:

<table><tr><th>Hülle</th><th>Innen</th><th>Dichte innen</th><th>Tragfähigkeit</th><th>Ballon (550 kg)</th></tr><tr><td>2500 m³</td><td>70 °C</td><td>1,03 kg/m³</td><td>547 kg</td><td>bleibt unten</td></tr><tr><td>2500 m³</td><td>80 °C</td><td>1,00 kg/m³</td><td>620 kg</td><td>steigt</td></tr><tr><td>3000 m³</td><td>70 °C</td><td>1,03 kg/m³</td><td>656 kg</td><td>steigt</td></tr></table>

Bei 70 °C fehlen der kleinen Hülle also nur 3 kg. Eine Stufe heißer sind es 70 kg Überschuss.

Bei der Vorhersage hast du eine Hülle von 4000 m³ bei 70 °C betrachtet (die Anzeige war dort noch verdeckt). Die Dichte der Luft bleibt dieselbe, nur das Volumen ist 1,6-mal so groß (4000 : 2500). Darum ist auch die Tragfähigkeit 1,6-mal so groß: etwa 875 kg statt 547 kg.

Im dritten Teil war der Brenner auf 70 °C begrenzt. Dann hat erst die Hülle mit 3000 m³ genug Tragfähigkeit. Jeder Kubikmeter warme Luft trägt bei 70 °C nur etwa 0,22 kg.`,
    zh: `一开始你看到的是容积 2500 m³ 的球囊。外面的空气是 10 °C，密度为 1.25 kg/m³。球囊、吊篮、燃烧器和两个人合计重 **550 kg**——在图中就是那条虚线。

然后你改变内部温度，每次都读出空气能承载多少质量：

<table><tr><th>球囊</th><th>内部</th><th>内部密度</th><th>载重能力</th><th>气球（550 kg）</th></tr><tr><td>2500 m³</td><td>70 °C</td><td>1.03 kg/m³</td><td>547 kg</td><td>留在地面</td></tr><tr><td>2500 m³</td><td>80 °C</td><td>1.00 kg/m³</td><td>620 kg</td><td>上升</td></tr><tr><td>3000 m³</td><td>70 °C</td><td>1.03 kg/m³</td><td>656 kg</td><td>上升</td></tr></table>

所以在 70 °C 时，小球囊只差 3 kg。再热一档，就多出 70 kg。

做预测时你看的是 4000 m³ 的球囊、70 °C（读数当时还被遮住）。空气密度不变，只是体积变成 1.6 倍（4000 : 2500）。所以载重能力也是 1.6 倍：约 875 kg，而不是 547 kg。

第三部分里燃烧器只能加热到 70 °C。这时只有 3000 m³ 的球囊才有足够的载重能力。70 °C 时每立方米热空气只能承载约 0.22 kg。`,
    en: `At the start you saw the balloon with a 2500 m³ envelope. The outside air is at 10 °C and has a density of 1.25 kg/m³. Envelope, basket, burner and two people weigh **550 kg** together – in the diagram that is the dashed line.

Then you changed the inside temperature and read each time how much mass the air can carry:

<table><tr><th>Envelope</th><th>Inside</th><th>Density inside</th><th>Lift</th><th>Balloon (550 kg)</th></tr><tr><td>2500 m³</td><td>70 °C</td><td>1.03 kg/m³</td><td>547 kg</td><td>stays down</td></tr><tr><td>2500 m³</td><td>80 °C</td><td>1.00 kg/m³</td><td>620 kg</td><td>rises</td></tr><tr><td>3000 m³</td><td>70 °C</td><td>1.03 kg/m³</td><td>656 kg</td><td>rises</td></tr></table>

At 70 °C the small envelope is short by just 3 kg. One step hotter it has 70 kg to spare.

For the prediction you looked at a 4000 m³ envelope at 70 °C (the readout was still hidden). The density of the air stays the same, only the volume is 1.6 times as large (4000 : 2500). So the lift is 1.6 times as large too: about 875 kg instead of 547 kg.

In the third part the burner was limited to 70 °C. Then only the 3000 m³ envelope has enough lift. At 70 °C each cubic metre of warm air carries only about 0.22 kg.`
  },
  why: {
    de: `Wird Luft erwärmt, bewegen sich ihre Teilchen schneller und prallen heftiger gegeneinander und an die Wände. Bei gleichem Druck braucht die Luft deshalb mehr Platz ([[waermeausdehnung]]). Eine Ballonhülle ist unten offen, der Druck innen ist also gleich dem Druck draußen. Beim Heizen strömt ein Teil der Luft unten hinaus. Im selben Hüllenvolumen sind dann weniger Teilchen, und die Masse darin ist kleiner. Nur die [[dichte]] ist gesunken, nicht die Masse der Teilchen.

Nun kommt der [[auftrieb]]: Die Hülle verdrängt 2500 m³ kalte Außenluft. Deren Gewichtskraft ist das, was den Ballon nach oben drückt (Archimedes). Die Hülle ist aber nicht mit kalter Luft gefüllt, sondern mit leichterer warmer. Vom Auftrieb muss man also die Masse der warmen Füllung abziehen:

Masse der verdrängten Luft − Masse der warmen Luft = V · ρ außen − V · ρ innen = V · (ρ außen − ρ innen).

Das ist die Tragfähigkeit. Sie sagt, wie viel Masse die warme Luft insgesamt tragen kann. Hülle, Korb, Brenner und Menschen machen zusammen 550 kg aus. Ist die Tragfähigkeit größer, steigt der Ballon; ist sie kleiner, bleibt er unten.

Wie dicht die warme Luft ist, hängt von der Temperatur ab – aber in **Kelvin**, nicht in °C. Bei gleichem Druck ist die Dichte umgekehrt proportional zur absoluten Temperatur. Zum Beispiel: 10 °C sind 283 K, 70 °C sind 343 K. Die Temperatur wird also nur 1,21-mal so groß, nicht siebenmal. Darum muss man ziemlich stark heizen, um die Dichte merklich zu senken.

Ein Vergleich: Ein Korken schwimmt auf Wasser, weil er weniger dicht ist als Wasser. Die Luft im Ballon ist wie ein „Korken“ im Luftmeer – nur ist der Dichteunterschied winzig, deshalb braucht man so viele Kubikmeter.`,
    zh: `空气被加热时，粒子运动得更快，相互之间以及对器壁的碰撞更猛烈。压强相同时，空气因此需要更大的空间（[[waermeausdehnung]]）。热气球的球囊下方是敞开的，所以里面的压强和外面相同。加热时，一部分空气从下面流出去。同样的球囊容积里粒子变少了，里面空气的质量也变小。降低的只是[[dichte]]，不是粒子的质量。

接着是[[auftrieb]]：球囊排开了 2500 m³ 的冷的外部空气。这些空气的重力就是把气球向上顶的力（阿基米德原理）。但球囊里装的不是冷空气，而是更轻的热空气。所以要从浮力中减去热空气填充物的质量：

排开的空气的质量 − 热空气的质量 = V · ρ外 − V · ρ内 = V · (ρ外 − ρ内)。

这就是载重能力。它表示热空气总共能托起多少质量。球囊、吊篮、燃烧器和人合计 550 kg。载重能力更大，气球就上升；更小，就留在地面。

热空气的密度取决于温度——但要用**开尔文**，而不是 °C。压强相同时，密度与热力学温度成反比。例如：10 °C 是 283 K，70 °C 是 343 K。所以温度只变成 1.21 倍，而不是七倍。因此要加热得相当厉害，才能让密度明显下降。

打个比方：软木塞能浮在水面，是因为它的密度比水小。球囊里的空气就像空气海洋里的“软木塞”——只是密度差非常小，所以需要那么多立方米。`,
    en: `When air is heated, its particles move faster and collide harder with each other and with the walls. At the same pressure the air therefore needs more room ([[waermeausdehnung]]). A balloon envelope is open at the bottom, so the pressure inside equals the pressure outside. While heating, part of the air flows out at the bottom. Fewer particles are then left in the same envelope volume, and the mass inside is smaller. Only the [[dichte]] has dropped, not the mass of the particles.

Now the [[auftrieb]]: the envelope displaces 2500 m³ of cold outside air. The weight of that air is what pushes the balloon up (Archimedes). But the envelope is not filled with cold air, it is filled with lighter warm air. So the mass of the warm filling has to be subtracted from the buoyancy:

mass of displaced air − mass of warm air = V · ρ outside − V · ρ inside = V · (ρ outside − ρ inside).

That is the lift. It says how much mass the warm air can carry in total. Envelope, basket, burner and people make 550 kg together. If the lift is greater, the balloon rises; if it is smaller, it stays down.

How dense the warm air is depends on the temperature – but in **kelvin**, not °C. At the same pressure the density is inversely proportional to the absolute temperature. For example: 10 °C is 283 K, 70 °C is 343 K. So the temperature grows by a factor of only 1.21, not seven. That is why you have to heat quite strongly to lower the density noticeably.

A comparison: a cork floats on water because it is less dense than water. The air in the balloon is like a "cork" in the ocean of air – but the difference in density is tiny, so you need so many cubic metres.`
  },
  formula: {
    intro: {
      de: 'Zuerst rechnest du aus, wie dicht die warme Luft ist. Danach bildest du die Differenz zur Außenluft und multiplizierst mit dem Volumen der Hülle.',
      zh: '先算出热空气的密度，再求它与外部空气的密度差，最后乘以球囊的体积。',
      en: 'First you work out how dense the warm air is. Then you take the difference from the outside air and multiply by the volume of the envelope.'
    },
    eq: 'ρ_i = ρ_a · 283 K / (T + 273 K)    m = V · (ρ_a − ρ_i)',
    read: {
      de: 'Dichte innen gleich Dichte außen mal 283 Kelvin durch (Temperatur in °C plus 273) Kelvin. Tragfähigkeit gleich Volumen mal (Dichte außen minus Dichte innen).',
      zh: '内部密度等于外部密度乘以 283 K 再除以（摄氏温度加 273）K。载重能力等于体积乘以（外部密度减内部密度）。',
      en: 'inside density equals outside density times 283 kelvin divided by (temperature in °C plus 273) kelvin. Lift equals volume times (outside density minus inside density).'
    },
    symbols: [
      ['ρ_a', { de: 'Dichte der Außenluft: 1,25 kg/m³ bei 10 °C (283 K)', zh: '外部空气的密度：10 °C（283 K）时为 1.25 kg/m³', en: 'density of the outside air: 1.25 kg/m³ at 10 °C (283 K)' }],
      ['ρ_i', { de: 'Dichte der Luft in der Hülle in kg/m³', zh: '球囊内空气的密度，单位 kg/m³', en: 'density of the air in the envelope in kg/m³' }],
      ['T', { de: 'Innentemperatur in °C (die Außentemperatur beträgt 10 °C)', zh: '内部温度，单位 °C（外部温度为 10 °C）', en: 'inside temperature in °C (the outside temperature is 10 °C)' }],
      ['V', { de: 'Volumen der Hülle in m³', zh: '球囊的体积，单位 m³', en: 'volume of the envelope in m³' }],
      ['m', { de: 'Tragfähigkeit in kg: Masse, die die warme Luft insgesamt tragen kann', zh: '载重能力，单位 kg：热空气总共能托起的质量', en: 'lift in kg: the total mass the warm air can carry' }]
    ],
    example: {
      de: `Hülle 2500 m³, Innentemperatur 70 °C:

ρ_i = 1,25 kg/m³ · 283 K / 343 K = **1,031 kg/m³**

Dichtedifferenz: 1,25 − 1,031 = **0,219 kg/m³**

m = 2500 m³ · 0,2187 kg/m³ ≈ 546,6 kg. Das Programm rechnet mit ungerundeten Werten (mit 0,219 kg/m³ käme man auf 547,5 kg) und zeigt **547 kg**. Das ist weniger als die 550 kg, die der Ballon wiegt: Er bleibt unten.

Bei 80 °C: ρ_i = 1,25 · 283 / 353 = 1,002 kg/m³, Differenz 0,248 kg/m³, m = **620 kg** – das reicht.`,
      zh: `球囊 2500 m³，内部温度 70 °C：

ρ_i = 1.25 kg/m³ · 283 K / 343 K = **1.031 kg/m³**

密度差：1.25 − 1.031 = **0.219 kg/m³**

m = 2500 m³ · 0.2187 kg/m³ ≈ 546.6 kg。程序用未取整的数值计算（用 0.219 kg/m³ 会得到 547.5 kg），显示的是 **547 kg**。这比气球自重 550 kg 小：它留在地面。

80 °C 时：ρ_i = 1.25 · 283 / 353 = 1.002 kg/m³，密度差 0.248 kg/m³，m = **620 kg**——够了。`,
      en: `Envelope 2500 m³, inside temperature 70 °C:

ρ_i = 1.25 kg/m³ · 283 K / 343 K = **1.031 kg/m³**

Difference in density: 1.25 − 1.031 = **0.219 kg/m³**

m = 2500 m³ · 0.2187 kg/m³ ≈ 546.6 kg. The program calculates with unrounded values (with 0.219 kg/m³ you would get 547.5 kg) and shows **547 kg**. That is less than the 550 kg the balloon weighs: it stays down.

At 80 °C: ρ_i = 1.25 · 283 / 353 = 1.002 kg/m³, difference 0.248 kg/m³, m = **620 kg** – that is enough.`
    },
    deeper: {
      de: 'Woher kommt der Faktor 283 K / (T + 273 K)? Für ein ideales Gas bei gleichem Druck gilt: Das Volumen ist proportional zur absoluten Temperatur. Dieselbe Luftmasse braucht bei 343 K also 343 / 283 = 1,21-mal so viel Raum wie bei 283 K – ihre Dichte ist durch 1,21 geteilt: 1,25 / 1,212 = 1,031 kg/m³. Das gilt für trockene Luft in guter Näherung.',
      zh: '因数 283 K / (T + 273 K) 从哪里来？对理想气体，在压强相同时体积与热力学温度成正比。同样质量的空气在 343 K 时所占的空间是 283 K 时的 343 / 283 = 1.21 倍，所以密度要除以 1.21：1.25 / 1.212 = 1.031 kg/m³。对干燥空气来说，这是很好的近似。',
      en: 'Where does the factor 283 K / (T + 273 K) come from? For an ideal gas at the same pressure the volume is proportional to the absolute temperature. The same mass of air needs 343 / 283 = 1.21 times as much room at 343 K as at 283 K – its density is divided by 1.21: 1.25 / 1.212 = 1.031 kg/m³. For dry air this is a good approximation.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Teilchen der warmen Luft sind leichter.“', zh: '“热空气的粒子更轻。”', en: '"The particles of warm air are lighter."' },
      fix: {
        de: 'Jedes Luftteilchen hat dieselbe Masse, ob warm oder kalt. Weil die Luft bei gleichem Druck mehr Raum einnimmt, sind in einem Kubikmeter weniger Teilchen. Die Dichte ist kleiner, nicht die Teilchen.',
        zh: '每个空气粒子的质量都一样，不论热冷。空气在压强相同时占据更大的空间，所以每立方米里的粒子更少。变小的是密度，不是粒子。',
        en: 'Every air particle has the same mass, warm or cold. Because the air takes up more room at the same pressure, there are fewer particles in a cubic metre. The density is smaller, not the particles.'
      }
    },
    {
      claim: { de: '„Bei gleicher Innentemperatur trägt jede Hülle gleich viel.“', zh: '“内部温度相同，每个球囊的载重能力都一样。”', en: '"At the same inside temperature every envelope lifts the same."' },
      fix: {
        de: 'Die Dichtedifferenz ist dieselbe, aber die Tragfähigkeit ist V mal diese Differenz. Bei 70 °C trägt jeder Kubikmeter etwa 0,22 kg – 4000 m³ tragen also deutlich mehr als 2500 m³.',
        zh: '密度差相同，但载重能力是 V 乘以这个差。70 °C 时每立方米约承载 0.22 kg——所以 4000 m³ 比 2500 m³ 承载得多得多。',
        en: 'The difference in density is the same, but the lift is V times that difference. At 70 °C each cubic metre carries about 0.22 kg – so 4000 m³ carry clearly more than 2500 m³.'
      }
    },
    {
      claim: { de: '„547 kg – das reicht fast, der Ballon schwebt also.“', zh: '“547 kg——差不多够了，所以气球会悬浮。”', en: '"547 kg – almost enough, so the balloon hovers."' },
      fix: {
        de: 'Die Tragfähigkeit muss größer sein als die Masse von 550 kg. Bei 547 kg ist sie kleiner, der Ballon hebt nicht ab. Er schwebt erst, wenn beide Werte gleich sind, und steigt, wenn die Tragfähigkeit größer ist.',
        zh: '载重能力必须大于 550 kg 的质量。547 kg 比它小，气球不会升空。只有两者相等时才悬停，载重能力更大时才上升。',
        en: 'The lift has to be greater than the mass of 550 kg. 547 kg is smaller, so the balloon does not take off. It hovers only when both values are equal and rises when the lift is greater.'
      }
    },
    {
      claim: { de: '„Von 10 °C auf 70 °C wird die Luft siebenmal so heiß – also siebenmal so dünn.“', zh: '“从 10 °C 到 70 °C，空气热了七倍——所以变稀了七倍。”', en: '"From 10 °C to 70 °C the air gets seven times as hot – so seven times as thin."' },
      fix: {
        de: 'Verhältnisse gelten nur für Kelvin: 283 K → 343 K ist der Faktor 1,21. Die Dichte sinkt von 1,25 auf 1,03 kg/m³ – etwa um ein Sechstel, nicht auf ein Siebtel.',
        zh: '倍数只适用于开尔文：283 K → 343 K 的倍数是 1.21。密度从 1.25 降到 1.03 kg/m³——大约减少六分之一，而不是变成七分之一。',
        en: 'Ratios only work in kelvin: 283 K → 343 K is a factor of 1.21. The density falls from 1.25 to 1.03 kg/m³ – by about a sixth, not to a seventh.'
      }
    }
  ],
  life: {
    de: `**Fahren im Winter:** Kalte Außenluft ist dichter. Bei gleicher Innentemperatur trägt ein Ballon dann mehr – und im Sommer weniger. Das ist ein Grund (neben dem meist ruhigeren Wind), warum Ballonfahrer gern früh am Morgen starten.

**Steigen und Sinken:** Der Pilot steuert mit dem Brenner. Heizt er, sinkt die Dichte innen und der Ballon steigt. Lässt er die Luft abkühlen oder oben warme Luft ab, sinkt er.

**Auch ohne Ballon:** Warme Luft steigt über der Heizung oder dem Kamin auf. Auch das ist Auftrieb in einem Luftmeer mit ungleicher Dichte. Wie die Wärme sich dabei verteilt, ist ein Thema für die [[waermestroemung]], die du später in der Lektion „Wärmeströmung“ kennenlernst.

**Als Nächstes:** In der folgenden Lektion „Wärmeleitung“ geht es um einen ganz anderen Weg der Wärme: Sie wandert durch einen festen Körper, ohne dass Material mitströmt.`,
    zh: `**冬天飞行：** 冷的外部空气密度更大。内部温度相同时，气球承载得更多——夏天则更少。这是热气球驾驶员喜欢在清晨起飞的原因之一（另一个是清晨风通常较小）。

**上升与下降：** 飞行员用燃烧器操纵。加热时内部密度下降，气球上升；让空气冷却或从顶部放出热空气，气球就下降。

**没有气球也一样：** 暖空气会在暖气片或烟囱上方升起。这同样是浮力，发生在密度不均的空气海洋中。热量在这种情况下怎样传播，是[[waermestroemung]]的主题，你以后会在“热对流”一课中学到。

**下一课：** 在接下来的“热传导”一课里，你会看到热量的一条完全不同的路径：它在固体中传递，而没有物质随之流动。`,
    en: `**Flying in winter:** cold outside air is denser. At the same inside temperature a balloon then lifts more – and less in summer. That is one reason (besides the usually calmer wind) why balloonists like to start early in the morning.

**Rising and descending:** the pilot steers with the burner. Heating lowers the density inside and the balloon rises. Letting the air cool or letting warm air out at the top makes it descend.

**Even without a balloon:** warm air rises above a radiator or a chimney. That too is buoyancy in an ocean of air with uneven density. How heat spreads in that case is a topic for [[waermestroemung]], which you will meet later in the lesson "Convection".

**Next:** in the following lesson "Conduction" you meet a completely different route of heat: it travels through a solid body without any material flowing along.`
  },
  quiz: [
    {
      q: { de: 'Ein Ballon hat eine Hülle von 2000 m³. Die Luft darin ist 0,22 kg/m³ weniger dicht als die Außenluft. Welche Masse kann er tragen?', zh: '一个气球的球囊容积为 2000 m³。里面的空气比外部空气的密度小 0.22 kg/m³。它能承载多大的质量？', en: 'A balloon has an envelope of 2000 m³. The air inside is 0.22 kg/m³ less dense than the outside air. What mass can it carry?' },
      options: [
        { de: '440 kg', zh: '440 kg', en: '440 kg' },
        { de: '9091 kg', zh: '9091 kg', en: '9091 kg' },
        { de: '2000 kg', zh: '2000 kg', en: '2000 kg' }
      ],
      answer: 0,
      explain: { de: 'm = V · Δρ = 2000 m³ · 0,22 kg/m³ = 440 kg. Wer 2000 : 0,22 rechnet, kommt auf 9091 – die Formel verlangt aber eine Multiplikation.', zh: 'm = V · Δρ = 2000 m³ · 0.22 kg/m³ = 440 kg。算 2000 : 0.22 会得到 9091——但公式要求的是乘法。', en: 'm = V · Δρ = 2000 m³ · 0.22 kg/m³ = 440 kg. Calculating 2000 : 0.22 gives 9091 – but the formula requires a multiplication.' }
    },
    {
      q: { de: 'Ein Ballon (Gesamtmasse 550 kg, Hülle 2500 m³) hat bei 80 °C eine Tragfähigkeit von 620 kg. Wie viel Masse darf er höchstens zusätzlich laden, ohne am Boden zu bleiben (Steigen oder Schweben)?', zh: '一个气球（总质量 550 kg，球囊 2500 m³）在 80 °C 时载重能力为 620 kg。它最多还能再装多少质量，才不会留在地面（上升或悬停）？', en: 'A balloon (total mass 550 kg, envelope 2500 m³) has a lift of 620 kg at 80 °C. What is the most extra mass it can take on without staying on the ground (rising or hovering)?' },
      options: [
        { de: '70 kg', zh: '70 kg', en: '70 kg' },
        { de: '620 kg', zh: '620 kg', en: '620 kg' },
        { de: '1170 kg', zh: '1170 kg', en: '1170 kg' }
      ],
      answer: 0,
      explain: { de: 'Die 550 kg sind schon abgerechnet: 620 − 550 = 70 kg Spielraum. Mit mehr als 70 kg zusätzlich läge die Gesamtmasse über der Tragfähigkeit, der Ballon bliebe unten.', zh: '550 kg 已经计入：620 − 550 = 70 kg 的余量。再加超过 70 kg，总质量就超过载重能力，气球就留在地面。', en: 'The 550 kg are already counted: 620 − 550 = 70 kg to spare. With more than 70 kg extra the total mass would exceed the lift and the balloon would stay down.' }
    },
    {
      q: { de: 'Die Hülle ist unten offen. Warum sinkt beim Heizen die Masse der Luft in der Hülle?', zh: '球囊下方是敞开的。加热时，为什么球囊里空气的质量会减小？', en: 'The envelope is open at the bottom. Why does the mass of the air inside the envelope fall while heating?' },
      options: [
        { de: 'Die Luft dehnt sich aus, ein Teil strömt unten hinaus; im selben Volumen bleiben weniger Teilchen.', zh: '空气膨胀，一部分从下面流出；同样的容积里留下的粒子变少。', en: 'The air expands and part of it flows out at the bottom; fewer particles stay in the same volume.' },
        { de: 'Die Teilchen verlieren beim Erwärmen Masse.', zh: '粒子受热时质量减小。', en: 'The particles lose mass when heated.' },
        { de: 'Die Luft in der Hülle wird komprimiert und ist deshalb leichter.', zh: '球囊里的空气被压缩，所以更轻。', en: 'The air in the envelope is compressed and is therefore lighter.' }
      ],
      answer: 0,
      explain: { de: 'Der Druck innen bleibt gleich dem Druck außen. Mehr Raum pro Teilchen heißt: weniger Teilchen im Volumen der Hülle. Komprimieren würde die Dichte erhöhen.', zh: '里面的压强始终等于外面的压强。每个粒子占的空间更大，就意味着球囊容积里的粒子更少。压缩反而会使密度增大。', en: 'The pressure inside stays equal to the pressure outside. More room per particle means fewer particles in the volume of the envelope. Compressing would raise the density.' }
    }
  ],
  ledger: [
    { v: 1.031, calc: () => 1.25 * 283 / 343, note: 'rho inside at 70 °C' },
    { v: 1.03, calc: () => 1.25 * 283 / 343, note: 'rho inside at 70 °C, 2 decimals' },
    { v: 1.002, calc: () => 1.25 * 283 / 353, note: 'rho inside at 80 °C' },
    { v: 1.0, calc: () => 1.25 * 283 / 353, note: 'rho inside at 80 °C, 2 decimals' },
    { v: 0.219, calc: () => 1.25 - 1.25 * 283 / 343, note: 'density difference at 70 °C' },
    { v: 0.248, calc: () => 1.25 - 1.25 * 283 / 353, note: 'density difference at 80 °C' },
    { v: 0.22, calc: () => 1.25 - 1.25 * 283 / 343, note: 'lift per m3 at 70 °C (about)' },
    { v: 547, calc: () => 2500 * (1.25 - 1.25 * 283 / 343), note: 'lift 2500 m3 at 70 °C (sim rounds)' },
    { v: 547.5, calc: () => 2500 * 0.219, note: 'lift with rounded difference' },
    { v: 0.2187, calc: () => Math.round((1.25 - 1.25 * 283 / 343) * 1e4) / 1e4, note: 'unrounded density difference at 70 °C' },
    { v: 546.6, calc: () => Math.round(10 * 2500 * (1.25 - 1.25 * 283 / 343)) / 10, note: 'lift 2500 m3 at 70 °C unrounded' },
    { v: 620, calc: () => 2500 * (1.25 - 1.25 * 283 / 353), note: 'lift 2500 m3 at 80 °C' },
    { v: 656, calc: () => 3000 * (1.25 - 1.25 * 283 / 343), note: 'lift 3000 m3 at 70 °C' },
    { v: 875, calc: () => 4000 * (1.25 - 1.25 * 283 / 343), note: 'lift 4000 m3 at 70 °C' },
    { v: 1.6, calc: () => 4000 / 2500, note: 'volume ratio' },
    { v: 3, calc: () => 550 - 2500 * (1.25 - 1.25 * 283 / 343), note: 'shortfall at 70 °C (rounded)' },
    { v: 70, calc: () => 620 - 550, note: 'surplus at 80 °C' },
    { v: 343, calc: () => 70 + 273, note: '70 °C in K' },
    { v: 353, calc: () => 80 + 273, note: '80 °C in K' },
    { v: 283, calc: () => 10 + 273, note: '10 °C in K' },
    { v: 1.21, calc: () => 343 / 283, note: 'temperature ratio in K' },
    { v: 1.212, calc: () => 343 / 283, note: 'temperature ratio in K, 3 decimals' },
    { v: 7, calc: () => 70 / 10, note: 'wrong ratio in °C' },
    { v: 440, calc: () => 2000 * 0.22, note: 'quiz 1' },
    { v: 9091, calc: () => 2000 / 0.22, note: 'quiz 1 wrong option' },
    { v: 1170, calc: () => 620 + 550, note: 'quiz 2 wrong option' }
  ]
});
