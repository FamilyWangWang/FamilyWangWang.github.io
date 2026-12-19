/* M-C23 · Wissen: Der Bungee-Sprung / 蹦极 / The bungee jump */
const bu = (m, k) => { const mg = m * 9.81, x = (mg + Math.sqrt(mg * mg + 2 * k * mg * 20)) / k; return { x, tief: 20 + x, rest: 25 - x }; };
Lab.deep({
  id: 'M-C23',
  lead: {
    de: 'Beim Sprung wird [[lageenergie|Lageenergie]] zuerst zu [[bewegungsenergie|Bewegungsenergie]] und dann zu Spannenergie im gedehnten Seil. Am tiefsten Punkt steht die Person kurz still, und die ganze Lageenergie steckt im Seil: **m · g · (L + x) = ½ · k · x²**. Daraus folgt, wie tief man fällt.',
    zh: '跳下时，[[lageenergie]]先变成[[bewegungsenergie]]，再变成被拉长的绳子里的弹性势能。在最低点人短暂静止，全部重力势能都储存在绳中：**m · g · (L + x) = ½ · k · x²**。由此可以算出会落多深。',
    en: 'In the jump, [[lageenergie|gravitational energy]] first becomes [[bewegungsenergie|kinetic energy]] and then elastic energy in the stretched rope. At the lowest point the person is briefly at rest and all the gravitational energy is stored in the rope: **m · g · (L + x) = ½ · k · x²**. From this you get how deep the fall goes.'
  },
  seen: {
    de: `Die Brücke ist 45 m hoch, das Seil 20 m lang. In der Simulation fällt die Person die ersten 20 m frei; danach dehnt sich das Seil um die Strecke x. Der tiefste Punkt liegt also 20 m + x unter der Brücke, und der Abstand zum Wasser ist 25 m − x. Mindestens 7 m sollen es sein.

Du hast die Masse m und die „Federhärte des Seils“ k ([[federkonstante]]) verändert. Das Gerät zeigt diese Werte:

<table><tr><th>m</th><th>k</th><th>Dehnung x</th><th>tiefster Punkt</th><th>Abstand zum Wasser</th></tr><tr><td>80 kg</td><td>200 N/m</td><td>17,05 m</td><td>37,05 m</td><td>7,95 m</td></tr><tr><td>80 kg</td><td>150 N/m</td><td>20,62 m</td><td>40,62 m</td><td>4,38 m</td></tr><tr><td>100 kg</td><td>200 N/m</td><td>19,75 m</td><td>39,75 m</td><td>5,25 m</td></tr><tr><td>100 kg</td><td>250 N/m</td><td>17,05 m</td><td>37,05 m</td><td>7,95 m</td></tr></table>

Für 80 kg reicht also 200 N/m, 150 N/m ist zu weich. Wird die Person schwerer (100 kg), fällt sie mit demselben Seil tiefer; erst 250 N/m bringt sie wieder auf 37,05 m. Mit nur 100 N/m und 80 kg würde die Rechnung sogar 47,23 m ergeben – tiefer als die 45 m Brückenhöhe, die Person käme im Wasser an.

Auffällig ist die Zeile mit 100 kg und 250 N/m: Sie liefert genau dieselben Werte wie 80 kg und 200 N/m. Das Verhältnis m : k ist beide Male 0,4 kg · m / N.`,
    zh: `桥高 45 m，绳长 20 m。模拟中人先自由下落 20 m；之后绳子被拉长 x。所以最低点在桥下 20 m + x 处，离水面的距离是 25 m − x。要求至少 7 m。

你改变了质量 m 和“绳子的劲度系数”k（[[federkonstante]]）。仪器显示的数值如下：

<table><tr><th>m</th><th>k</th><th>伸长 x</th><th>最低点</th><th>离水面</th></tr><tr><td>80 kg</td><td>200 N/m</td><td>17.05 m</td><td>37.05 m</td><td>7.95 m</td></tr><tr><td>80 kg</td><td>150 N/m</td><td>20.62 m</td><td>40.62 m</td><td>4.38 m</td></tr><tr><td>100 kg</td><td>200 N/m</td><td>19.75 m</td><td>39.75 m</td><td>5.25 m</td></tr><tr><td>100 kg</td><td>250 N/m</td><td>17.05 m</td><td>37.05 m</td><td>7.95 m</td></tr></table>

所以对 80 kg 的人，200 N/m 够用，150 N/m 太软。人变重（100 kg），同一根绳子会落得更深；要到 250 N/m 才又回到 37.05 m。如果 80 kg 的人只配 100 N/m，计算结果是 47.23 m——比 45 m 的桥高还深，人会落进水里。

引人注意的是 100 kg、250 N/m 这一行：它和 80 kg、200 N/m 的结果完全相同。两次的比值 m ÷ k 都是 0.4 kg · m / N。`,
    en: `The bridge is 45 m high, the rope 20 m long. In the simulation the person falls freely for the first 20 m; after that the rope stretches by the distance x. So the lowest point is 20 m + x below the bridge, and the distance to the water is 25 m − x. At least 7 m should remain.

You changed the mass m and the rope stiffness k (“Stiffness of the rope”, [[federkonstante]]). The device shows these values:

<table><tr><th>m</th><th>k</th><th>stretch x</th><th>lowest point</th><th>above the water</th></tr><tr><td>80 kg</td><td>200 N/m</td><td>17.05 m</td><td>37.05 m</td><td>7.95 m</td></tr><tr><td>80 kg</td><td>150 N/m</td><td>20.62 m</td><td>40.62 m</td><td>4.38 m</td></tr><tr><td>100 kg</td><td>200 N/m</td><td>19.75 m</td><td>39.75 m</td><td>5.25 m</td></tr><tr><td>100 kg</td><td>250 N/m</td><td>17.05 m</td><td>37.05 m</td><td>7.95 m</td></tr></table>

So for 80 kg, 200 N/m is enough and 150 N/m is too soft. A heavier person (100 kg) falls deeper with the same rope; only 250 N/m brings them back to 37.05 m. With just 100 N/m and 80 kg the calculation would even give 47.23 m – deeper than the 45 m height of the bridge, so the person would end up in the water.

The row with 100 kg and 250 N/m stands out: it gives exactly the same values as 80 kg and 200 N/m. The ratio m : k is 0.4 kg · m / N both times.`
  },
  why: {
    de: `Beim Fall wirkt nur die [[gewichtskraft]], solange das Seil schlaff ist: Die Person erreicht nach 20 m eine Geschwindigkeit von rund 19,8 m/s (etwa 71 km/h). Das ist [[freier_fall]]; die Masse spielt dafür keine Rolle.

Dann spannt sich das Seil und zieht nach oben. Die Seilkraft wächst mit der Dehnung ([[hooke]]): F = k · x. Zuerst ist sie noch kleiner als die Gewichtskraft von 784,8 N (bei 80 kg), die Person wird weiter schneller. Erst bei x = m · g / k = 3,92 m sind beide Kräfte gleich – dort ist die Person am schnellsten. Danach bremst das Seil sie ab, bis sie am tiefsten Punkt stillsteht.

Mit der Energie rechnet man das einfacher als mit Kräften ([[energieerhaltung]]). Am Start und am tiefsten Punkt ist die Bewegungsenergie null. Also muss die verlorene Lageenergie m · g · (L + x) genau in der Seilspannung stecken. Beim Dehnen einer Feder wächst die Kraft von 0 bis k · x, im Mittel ist sie ½ · k · x; mal die Strecke x ergibt die Spannenergie ½ · k · x².

Am tiefsten Punkt ist die Seilkraft k · x sehr viel größer als die Gewichtskraft; sie zieht die Person wieder nach oben, und das Auf und Ab beginnt. Das Seil in der Rechnung ist ideal: Es verhält sich genau wie eine Feder, hat keine Masse, und die Luftreibung fehlt. Ein echtes Seil weicht davon etwas ab, deshalb gibt es feste Sicherheitsabstände.

Ein Vergleich: Eine schwere Kugel fällt auf ein Trampolin. Je schwerer sie ist, desto tiefer drückt sie es ein; je straffer das Trampolin, desto weniger tief.`,
    zh: `绳子松弛时，只有[[gewichtskraft]]在起作用：下落 20 m 后，速度约为 19.8 m/s（约 71 km/h）。这就是[[freier_fall]]，与质量无关。

然后绳子绷紧并向上拉。绳子的拉力随伸长增大（[[hooke]]）：F = k · x。一开始它还小于重力（80 kg 时为 784.8 N），人继续加速。直到 x = m · g / k = 3.92 m 时两个力才相等——人在这里速度最大。之后绳子使人减速，直到最低点停下。

用能量计算比用力简单（[[energieerhaltung]]）。起点和最低点的动能都是零。所以减少的重力势能 m · g · (L + x) 必定全部储存在绳子的拉伸中。拉伸弹簧时，力从 0 增大到 k · x，平均为 ½ · k · x；再乘以距离 x，就得到弹性势能 ½ · k · x²。

在最低点，绳子的拉力 k · x 远大于重力；它把人重新向上拉，上下往复就开始了。计算中的绳子是理想的：它的行为恰像弹簧，没有质量，并且忽略空气阻力。真实的绳子会有些偏差。这也是为什么要留出固定的安全距离。

打个比方：一个重球落到蹦床上。球越重，把蹦床压得越深；蹦床越绷紧，压得越浅。`,
    en: `While the rope is slack only the [[gewichtskraft|weight]] acts: after 20 m the person reaches about 19.8 m/s (roughly 71 km/h). This is [[freier_fall|free fall]]; the mass plays no role in it.

Then the rope tightens and pulls upwards. The rope force grows with the stretch ([[hooke|Hooke's law]]): F = k · x. At first it is still smaller than the weight of 784.8 N (for 80 kg), so the person keeps speeding up. Only at x = m · g / k = 3.92 m are the two forces equal – there the person is fastest. After that the rope slows them down until they stop at the lowest point.

Energy makes the calculation simpler than forces ([[energieerhaltung|conservation of energy]]). At the start and at the lowest point the kinetic energy is zero. So the gravitational energy lost, m · g · (L + x), must be stored entirely in the stretched rope. When a spring is stretched the force grows from 0 to k · x, on average ½ · k · x; times the distance x this gives the elastic energy ½ · k · x².

At the lowest point the rope force k · x is much larger than the weight; it pulls the person up again and the bouncing begins. The rope in the calculation is an ideal one: it behaves exactly like a spring, has no mass, and air resistance is neglected. A real rope deviates a little. That is one reason for fixed safety margins.

A comparison: a heavy ball falls onto a trampoline. The heavier the ball, the deeper it presses the trampoline in; the tighter the trampoline, the less deep.`
  },
  formula: {
    intro: {
      de: 'Setze die Energie am Start (Lageenergie) gleich der Energie am tiefsten Punkt (Spannenergie), mit g = 9,81 m/s². Das ist eine quadratische Gleichung für die Dehnung x. Du musst sie nicht selbst lösen: Das Gerät rechnet, oder du probierst Werte aus. Die Lösungsformel steht hier nur zum Nachrechnen.',
      zh: '把起点的能量（重力势能）等于最低点的能量（弹性势能），取 g = 9.81 m/s²。这是关于伸长 x 的一元二次方程。你不必自己解它：仪器会算，或者你试几个值。这里的求解公式只是用来验算。',
      en: 'Set the energy at the start (gravitational energy) equal to the energy at the lowest point (elastic energy), with g = 9.81 m/s². This is a quadratic equation for the stretch x. You need not solve it yourself: the device does it, or you try values. The solution formula is only here for checking.'
    },
    eq: 'm · g · (L + x) = ½ · k · x²   →   x = (m · g + √((m · g)² + 2 · k · m · g · L)) / k',
    read: {
      de: 'Masse mal g mal (Seillänge plus Dehnung) gleich ein halb k mal x zum Quadrat. Die Lösung mit dem Pluszeichen ist die richtige, die andere ergäbe eine negative Dehnung.',
      zh: '质量乘 g 乘（绳长加伸长）等于二分之一 k 乘 x 的平方。取正号的解才是对的，另一个解会得到负的伸长。',
      en: 'mass times g times (rope length plus stretch) equals a half k times x squared. The solution with the plus sign is the right one; the other would give a negative stretch.'
    },
    symbols: [
      ['m', { de: 'Masse der Person in kg', zh: '人的质量，单位 kg', en: 'mass of the person in kg' }],
      ['g', { de: 'Fallbeschleunigung, 9,81 m/s² (= N/kg)', zh: '重力加速度，9.81 m/s²（= N/kg）', en: 'acceleration due to gravity, 9.81 m/s² (= N/kg)' }],
      ['L', { de: 'ungedehnte Seillänge in m (hier 20 m)', zh: '未拉伸的绳长，单位 m（这里 20 m）', en: 'unstretched rope length in m (here 20 m)' }],
      ['x', { de: 'Dehnung des Seils in m', zh: '绳子的伸长，单位 m', en: 'stretch of the rope in m' }],
      ['k', { de: 'Seilhärte (Federkonstante) in N/m', zh: '绳子的硬度（劲度系数），单位 N/m', en: 'rope stiffness (spring constant) in N/m' }]
    ],
    example: {
      de: `80 kg, k = 200 N/m: Zuerst m · g = 80 kg · 9,81 N/kg = 784,8 N.

Dann: 2 · k · m · g · L = 2 · 200 · 784,8 · 20 = 6 278 400 und (m · g)² = 615 899. Die Summe 6 894 299 hat die Wurzel 2 625,7.

x = (784,8 + 2 625,7) / 200 = **17,05 m**. Der tiefste Punkt liegt bei 20 m + 17,05 m = **37,05 m**, bis zum Wasser bleiben 45 m − 37,05 m = **7,95 m**.

Probe mit Energien: Die Lageenergie 784,8 N · 37,05 m ≈ 29 077 J gleicht der Spannenergie ½ · 200 N/m · (17,05 m)² ≈ 29 070 J (der kleine Unterschied kommt vom Runden von x).`,
      zh: `80 kg，k = 200 N/m：先算 m · g = 80 kg · 9.81 N/kg = 784.8 N。

然后：2 · k · m · g · L = 2 · 200 · 784.8 · 20 = 6 278 400，(m · g)² = 615 899。两项之和 6 894 299 的平方根是 2 625.7。

x = (784.8 + 2 625.7) / 200 = **17.05 m**。最低点在 20 m + 17.05 m = **37.05 m**，离水面还剩 45 m − 37.05 m = **7.95 m**。

用能量检验：重力势能 784.8 N · 37.05 m ≈ 29 077 J，等于弹性势能 ½ · 200 N/m · (17.05 m)² ≈ 29 070 J（微小差别来自 x 的四舍五入）。`,
      en: `80 kg, k = 200 N/m: first m · g = 80 kg · 9.81 N/kg = 784.8 N.

Then: 2 · k · m · g · L = 2 · 200 · 784.8 · 20 = 6,278,400 and (m · g)² = 615,899. The sum 6,894,299 has the root 2,625.7.

x = (784.8 + 2,625.7) / 200 = **17.05 m**. The lowest point is at 20 m + 17.05 m = **37.05 m**, leaving 45 m − 37.05 m = **7.95 m** to the water.

Check with energies: the gravitational energy 784.8 N · 37.05 m ≈ 29,077 J equals the elastic energy ½ · 200 N/m · (17.05 m)² ≈ 29,070 J (the small difference comes from rounding x).`
    },
    deeper: {
      de: 'Warum hängt das Ergebnis nur von m : k ab? Teile die Gleichung durch k und setze r = m · g / k (die Dehnung, bei der Seilkraft und Gewichtskraft gleich sind): x² − 2 · r · x − 2 · r · L = 0. Die Dehnung hängt nur von r und L ab. Für 80 kg und 200 N/m ist r = 3,92 m, für 100 kg und 250 N/m ebenfalls.',
      zh: '为什么结果只取决于 m ÷ k？把方程除以 k，并令 r = m · g / k（绳子拉力等于重力时的伸长）：x² − 2 · r · x − 2 · r · L = 0。伸长只取决于 r 和 L。80 kg、200 N/m 时 r = 3.92 m，100 kg、250 N/m 时也是。',
      en: 'Why does the result depend only on m : k? Divide the equation by k and put r = m · g / k (the stretch at which rope force and weight are equal): x² − 2 · r · x − 2 · r · L = 0. The stretch depends only on r and L. For 80 kg and 200 N/m r = 3.92 m, and for 100 kg and 250 N/m too.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Am tiefsten Punkt ist die Person am schnellsten, weil sie am längsten gefallen ist.“', zh: '“最低点人的速度最大，因为下落时间最长。”', en: '"At the lowest point the person is fastest, because they have fallen longest."' },
      fix: {
        de: 'Am tiefsten Punkt steht sie still (v = 0). Am schnellsten ist sie dort, wo Seilkraft und Gewichtskraft gleich sind – bei 80 kg und 200 N/m bei etwa 3,92 m Dehnung, also etwas unterhalb von 20 m Fall.',
        zh: '在最低点人是静止的（v = 0）。速度最大的地方是绳子拉力等于重力之处——80 kg、200 N/m 时在伸长约 3.92 m 处，即比下落 20 m 稍低一点。',
        en: 'At the lowest point they are at rest (v = 0). They are fastest where rope force and weight are equal – for 80 kg and 200 N/m at about 3.92 m of stretch, a little below 20 m of fall.'
      }
    },
    {
      claim: { de: '„Das Seil dehnt sich um 17,05 m, also ist die Person 17,05 m tief gefallen.“', zh: '“绳子伸长 17.05 m，所以人下落了 17.05 m。”', en: '"The rope stretches 17.05 m, so the person fell 17.05 m."' },
      fix: {
        de: 'Die ersten 20 m fällt sie frei, bevor das Seil überhaupt zieht. Der tiefste Punkt ist 20 m + x = 37,05 m unter der Brücke.',
        zh: '在绳子开始拉之前，人先自由下落了 20 m。最低点在桥下 20 m + x = 37.05 m 处。',
        en: 'The first 20 m are free fall, before the rope pulls at all. The lowest point is 20 m + x = 37.05 m below the bridge.'
      }
    },
    {
      claim: { de: '„Eine schwerere Person fällt gleich tief, denn alle Körper fallen gleich schnell.“', zh: '“较重的人落得一样深，因为所有物体下落一样快。”', en: '"A heavier person falls equally deep, because all bodies fall equally fast."' },
      fix: {
        de: 'Gleich schnell fallen sie nur im freien Fall: Nach 20 m haben beide rund 19,8 m/s. Danach bremst das Seil, und eine größere Masse hat mehr Energie abzugeben: Mit 200 N/m kommen 80 kg auf 37,05 m, 100 kg aber auf 39,75 m.',
        zh: '只有在自由落体阶段才一样快：下落 20 m 后两人都约为 19.8 m/s。之后绳子才起制动作用，而质量大的人要释放更多能量：200 N/m 时，80 kg 落到 37.05 m，100 kg 却落到 39.75 m。',
        en: 'They only fall equally fast in free fall: after 20 m both have about 19.8 m/s. After that the rope brakes, and a bigger mass has more energy to give up: with 200 N/m, 80 kg reaches 37.05 m but 100 kg reaches 39.75 m.'
      }
    },
    {
      claim: { de: '„Ein härteres Seil ist immer sicherer.“', zh: '“绳子越硬越安全。”', en: '"A stiffer rope is always safer."' },
      fix: {
        de: 'Für den Abstand zum Wasser ja: Es fällt weniger tief. Aber die Seilkraft k · x am tiefsten Punkt ist dann größer, der Ruck also härter. Man wählt das Seil passend zur Masse der Person.',
        zh: '就离水面的距离而言是对的：落得更浅。但此时最低点的拉力 k · x 更大，冲击也更猛。所以要根据人的质量来选绳子。',
        en: 'For the distance to the water, yes: the fall is less deep. But the rope force k · x at the lowest point is then larger, so the jerk is harder. The rope is chosen to match the mass of the person.'
      }
    }
  ],
  life: {
    de: `**Bungee-Anbieter:** Sie wiegen jede Person vor dem Sprung, denn das Seil muss zur Masse passen: ein zu weiches Seil für eine schwere Person bringt sie zu tief, wie deine Tabelle zeigt.

**Kräfte am Körper:** Bei 80 kg und 200 N/m zieht das Seil am tiefsten Punkt mit k · x = 3 411 N, rund das 4,3-Fache der Gewichtskraft. Darum sind Gurt und Befestigung so wichtig.

**Federn überall:** Dieselbe Energierechnung gilt für jede ideale Feder, die gedehnt oder gestaucht wird: näherungsweise auch für Autofederungen oder Trampoline.

**Nächste Lektion:** In „Stabhochsprung: Tempo wird Höhe“ verwandelt sich die Bewegungsenergie des Anlaufs über die gebogene Stange in Lageenergie.`,
    zh: `**蹦极公司：** 他们在跳之前会给每个人称重，因为绳子必须和人的质量匹配：对重的人来说，太软的绳子会让他落得太深，就像你的表格显示的那样。

**身体受的力：** 80 kg、200 N/m 时，在最低点绳子的拉力是 k · x = 3 411 N，约为重力的 4.3 倍。所以安全带和固定点非常重要。

**到处都有弹簧：** 同样的能量计算适用于任何理想的、被拉伸或压缩的弹簧：近似地也适用于汽车悬挂弹簧或蹦床。

**下一节课：** 在“撑竿跳：速度变高度”中，助跑的动能通过弯曲的撑竿变成重力势能。`,
    en: `**Bungee operators:** they weigh each person before the jump, because the rope has to match the mass: a rope that is too soft for a heavy person lets them fall too deep, as your table shows.

**Forces on the body:** with 80 kg and 200 N/m the rope pulls at the lowest point with k · x = 3,411 N, about 4.3 times the weight. That is why harness and anchor points are so important.

**Springs everywhere:** the same energy calculation holds for any ideal spring that is stretched or compressed, and roughly also for car suspension springs or trampolines.

**Next lesson:** in "Pole vault: speed becomes height" the kinetic energy of the run-up turns into gravitational energy by way of the bent pole.`
  },
  quiz: [
    {
      q: { de: 'Ein Seil (L = 20 m, k = 150 N/m) trägt eine Person mit 60 kg. Ideales Seil, keine Luftreibung, g = 9,81 m/s². Um wie viel dehnt es sich am tiefsten Punkt?', zh: '一根绳子（L = 20 m，k = 150 N/m）挂着 60 kg 的人。理想绳子，无空气阻力，g = 9.81 m/s²。在最低点绳子伸长多少？', en: 'A rope (L = 20 m, k = 150 N/m) carries a person of 60 kg. Ideal rope, no air resistance, g = 9.81 m/s². By how much does it stretch at the lowest point?' },
      options: [
        { de: '17,05 m', zh: '17.05 m', en: '17.05 m' },
        { de: '3,92 m', zh: '3.92 m', en: '3.92 m' },
        { de: '37,05 m', zh: '37.05 m', en: '37.05 m' },
        { de: '8,53 m', zh: '8.53 m', en: '8.53 m' }
      ],
      answer: 0,
      explain: { de: 'm : k = 0,4 kg · m / N, genau wie bei 80 kg und 200 N/m: x = 17,05 m. 3,92 m wäre nur die Dehnung, bei der Seilkraft und Gewichtskraft gleich sind, 37,05 m ist der tiefste Punkt unter der Brücke (20 m + x).', zh: 'm ÷ k = 0.4 kg · m / N，和 80 kg、200 N/m 时一样：x = 17.05 m。3.92 m 只是绳子拉力等于重力时的伸长，37.05 m 是桥下的最低点（20 m + x）。', en: 'm : k = 0.4 kg · m / N, just like with 80 kg and 200 N/m: x = 17.05 m. 3.92 m would only be the stretch at which rope force and weight are equal, and 37.05 m is the lowest point below the bridge (20 m + x).' }
    },
    {
      q: { de: 'Wie schnell ist eine Person, wenn sich das Seil (L = 20 m) gerade strafft? Freier Fall ohne Luftreibung, g = 9,81 m/s².', zh: '绳子（L = 20 m）刚刚绷紧时，人的速度是多少？自由落体，无空气阻力，g = 9.81 m/s²。', en: 'How fast is a person when the rope (L = 20 m) just becomes taut? Free fall without air resistance, g = 9.81 m/s².' },
      options: [
        { de: 'etwa 19,8 m/s, unabhängig von der Masse', zh: '约 19.8 m/s，与质量无关', en: 'about 19.8 m/s, independent of the mass' },
        { de: 'etwa 9,9 m/s', zh: '约 9.9 m/s', en: 'about 9.9 m/s' },
        { de: 'etwa 39,6 m/s', zh: '约 39.6 m/s', en: 'about 39.6 m/s' },
        { de: 'schwerere Personen sind schneller', zh: '较重的人更快', en: 'heavier persons are faster' }
      ],
      answer: 0,
      explain: { de: 'Aus m · g · L = ½ · m · v² folgt v = √(2 · g · L) = √(2 · 9,81 · 20) ≈ 19,8 m/s. Die Masse kürzt sich heraus.', zh: '由 m · g · L = ½ · m · v² 得 v = √(2 · g · L) = √(2 · 9.81 · 20) ≈ 19.8 m/s。质量被约掉了。', en: 'From m · g · L = ½ · m · v² follows v = √(2 · g · L) = √(2 · 9.81 · 20) ≈ 19.8 m/s. The mass cancels out.' }
    },
    {
      q: { de: 'Dieselbe Person (80 kg) springt von derselben Brücke erst mit einem 200-N/m-Seil, dann mit einem 400-N/m-Seil (beide 20 m lang, ideal, keine Luftreibung). Was gilt am tiefsten Punkt des zweiten Sprungs?', zh: '同一个人（80 kg）从同一座桥跳，先用 200 N/m 的绳子，再用 400 N/m 的绳子（都是 20 m 长，理想，无空气阻力）。第二次跳在最低点会怎样？', en: 'The same person (80 kg) jumps from the same bridge, first with a 200 N/m rope, then with a 400 N/m rope (both 20 m long, ideal, no air resistance). What holds at the lowest point of the second jump?' },
      options: [
        { de: 'Er liegt höher, die Seilkraft ist aber größer.', zh: '位置更高，但绳子拉力更大。', en: 'It is higher, but the rope force is larger.' },
        { de: 'Er liegt tiefer, weil das Seil mehr Spannenergie speichern kann.', zh: '位置更低，因为绳子能储存更多弹性势能。', en: 'It is lower, because the rope can store more elastic energy.' },
        { de: 'Er liegt gleich tief, weil die Masse gleich ist.', zh: '深度相同，因为质量相同。', en: 'It is equally deep, because the mass is the same.' }
      ],
      answer: 0,
      explain: { de: 'Das Verhältnis m : k halbiert sich, also wird die Dehnung kleiner. Weil die Dehnung aber nur etwas schrumpft, k aber verdoppelt wird, ist die Seilkraft k · x am tiefsten Punkt größer.', zh: '比值 m ÷ k 减半，所以伸长变小。但伸长只减小一些，k 却翻倍，所以最低点的拉力 k · x 更大。', en: 'The ratio m : k is halved, so the stretch gets smaller. But the stretch shrinks only somewhat while k is doubled, so the rope force k · x at the lowest point is larger.' }
    }
  ],
  ledger: [
    { v: 25, calc: () => 45 - 20, note: 'distance below rope length to water' },
    { v: 17.05, calc: () => bu(80, 200).x, note: 'x 80 kg 200' },
    { v: 37.05, calc: () => bu(80, 200).tief, note: 'depth 80/200' },
    { v: 7.95, calc: () => bu(80, 200).rest, note: 'rest 80/200' },
    { v: 20.62, calc: () => bu(80, 150).x, note: 'x 80/150' },
    { v: 40.62, calc: () => bu(80, 150).tief, note: 'depth 80/150' },
    { v: 4.38, calc: () => bu(80, 150).rest, note: 'rest 80/150' },
    { v: 19.75, calc: () => bu(100, 200).x, note: 'x 100/200' },
    { v: 39.75, calc: () => bu(100, 200).tief, note: 'depth 100/200' },
    { v: 5.25, calc: () => bu(100, 200).rest, note: 'rest 100/200' },
    { v: 47.23, calc: () => bu(80, 100).tief, note: 'depth 80/100' },
    { v: 0.4, calc: () => 80 / 200, note: 'm:k' },
    { v: 784.8, calc: () => 80 * 9.81, note: 'weight 80 kg' },
    { v: 19.8, calc: () => Math.sqrt(2 * 9.81 * 20), approx: true, note: 'speed after 20 m' },
    { v: 71, calc: () => Math.sqrt(2 * 9.81 * 20) * 3.6, approx: true, note: 'km/h' },
    { v: 3.92, calc: () => 784.8 / 200, note: 'mg/k' },
    { v: 6278400, calc: () => 2 * 200 * 784.8 * 20, note: '2kmgL' },
    { v: 615899, calc: () => 784.8 * 784.8, approx: true, note: '(mg)^2' },
    { v: 6894299, calc: () => 784.8 * 784.8 + 2 * 200 * 784.8 * 20, approx: true, note: 'sum' },
    { v: 2625.7, calc: () => Math.sqrt(784.8 * 784.8 + 2 * 200 * 784.8 * 20), approx: true, note: 'root' },
    { v: 29077, calc: () => 784.8 * 37.05, approx: true, note: 'E_pot' },
    { v: 29070, calc: () => 0.5 * 200 * 17.05 * 17.05, approx: true, note: 'E_el' },
    { v: 3411, calc: () => 200 * bu(80, 200).x, approx: true, note: 'rope force at lowest point' },
    { v: 4.3, calc: () => 200 * bu(80, 200).x / 784.8, approx: true, note: 'force / weight' },
    { v: 8.53, calc: () => bu(60, 150).x / 2, approx: true, note: 'quiz wrong option (half)' },
    { v: 39.6, calc: () => 2 * Math.sqrt(2 * 9.81 * 20), approx: true, note: 'quiz wrong option (double)' },
    { v: 9.9, calc: () => Math.sqrt(2 * 9.81 * 20) / 2, approx: true, note: 'quiz wrong option (half)' }
  ]
});
