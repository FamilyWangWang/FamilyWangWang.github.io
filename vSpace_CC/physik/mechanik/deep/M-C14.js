/* M-C14 · Wissen: Knautschzone, Gurt und Airbag / 溃缩区、安全带和气囊 / Crumple zone, belt and airbag */
Lab.deep({
  id: 'M-C14',
  lead: {
    de: 'Bei einem Aufprall muss ein Körper von seinem Tempo auf null abgebremst werden – das lässt sich nicht vermeiden. Man kann aber den **Weg** verlängern, auf dem das geschieht. Je länger dieser Bremsweg, desto kleiner die [[beschleunigung|Verzögerung]] und desto kleiner die mittlere [[kraft|Kraft]] auf den Körper: **F = m · v² : (2s)**.',
    zh: '撞击时，物体必须从当前速度减速到零——这一点无法避免。但我们可以延长减速所经过的**距离**。这个停止距离越长，[[beschleunigung|减速度]]越小，作用在身体上的平均[[kraft|力]]也越小：**F = m · v² ÷ (2s)**。',
    en: 'In a crash a body must be slowed from its speed to zero – that cannot be avoided. But the **distance** over which it happens can be made longer. The longer this stopping distance, the smaller the deceleration and the smaller the average force on the body: **F = m · v² ÷ (2s)**.'
  },
  seen: {
    de: `Im Labor sitzt eine Person mit 75 kg im Auto, das mit 50 km/h gegen ein Hindernis fährt. Unten zeigt das Labor eine Zeile mit Verzögerung, dem Vielfachen der Fallbeschleunigung und der Kraft, dazu ein Diagramm „Kraft und Bremsweg (gleiche Geschwindigkeit)“ mit den Marken „Aufprall ohne Gurt“ (5 cm), „Gurt“ (20 cm) und „Gurt und Airbag“ (50 cm).

Zuerst war s = 5 cm: Ohne Gurt prallt der Körper nach wenigen Zentimetern auf Lenkrad oder Scheibe. Dann hast du vorhergesagt, was bei 10 cm passiert, und die Kraft halbiert sich tatsächlich. Danach hast du s selbst verstellt und gesucht, ab welchem Weg die Kraft unter 15 kN bleibt. Das Labor zeigt für 50 km/h:

<table><tr><th>Weg s</th><th>Verzögerung a</th><th>a in g</th><th>Kraft F</th></tr><tr><td>5 cm</td><td>1929 m/s²</td><td>197</td><td>144,7 kN</td></tr><tr><td>10 cm</td><td>965 m/s²</td><td>98</td><td>72,3 kN</td></tr><tr><td>20 cm</td><td>482 m/s²</td><td>49</td><td>36,2 kN</td></tr><tr><td>50 cm</td><td>193 m/s²</td><td>20</td><td>14,5 kN</td></tr></table>

Mit 50 cm bleibt die Kraft unter 15 kN. Zum Vergleich: Die Gewichtskraft der Person beträgt 75 kg · 9,81 m/s² ≈ 0,74 kN. Bei 5 cm wirkt also etwa das 197-Fache der Gewichtskraft, bei 50 cm das 20-Fache.

Im zweiten Versuch war der Weg fest bei 50 cm, und du hast das Tempo verglichen: bei 30 km/h wirken 5,2 kN, bei 60 km/h 20,8 kN. Doppeltes Tempo – vierfache Kraft.`,
    zh: `在实验室里，一个 75 kg 的人坐在以 50 km/h 撞向障碍物的汽车里。下方一行显示减速度、重力加速度的倍数和力，另有一张“力与停止距离（速度相同）”图，标出“无安全带撞击”（5 cm）、“安全带”（20 cm）和“安全带和气囊”（50 cm）。

一开始距离是 s = 5 cm：不系安全带时，身体在几厘米内就撞上方向盘或挡风玻璃。接着你预测了 10 cm 时会怎样，力确实减半了。然后你自己调节 s，寻找距离多长时力才低于 15 kN。实验室在 50 km/h 时显示：

<table><tr><th>距离 s</th><th>减速度 a</th><th>a（以 g 计）</th><th>力 F</th></tr><tr><td>5 cm</td><td>1929 m/s²</td><td>197</td><td>144.7 kN</td></tr><tr><td>10 cm</td><td>965 m/s²</td><td>98</td><td>72.3 kN</td></tr><tr><td>20 cm</td><td>482 m/s²</td><td>49</td><td>36.2 kN</td></tr><tr><td>50 cm</td><td>193 m/s²</td><td>20</td><td>14.5 kN</td></tr></table>

距离取 50 cm 时，力低于 15 kN。作为对比：这个人的重力是 75 kg · 9.81 m/s² ≈ 0.74 kN。所以 5 cm 时作用的力约为重力的 197 倍，50 cm 时约为 20 倍。

第二个实验把距离固定在 50 cm，比较了速度：30 km/h 时是 5.2 kN，60 km/h 时是 20.8 kN。速度加倍——力变为四倍。`,
    en: `In the lab a 75 kg person sits in a car that drives into an obstacle at 50 km/h. A line below shows the deceleration, its multiple of the free-fall acceleration and the force, plus a diagram "Force and stopping distance (same speed)" with the marks "impact without belt" (5 cm), "belt" (20 cm) and "belt and airbag" (50 cm).

First the distance was s = 5 cm: without a belt the body hits the steering wheel or windscreen after a few centimetres. Then you predicted what happens at 10 cm, and the force really does halve. After that you changed s yourself and looked for the distance above which the force stays below 15 kN. At 50 km/h the lab shows:

<table><tr><th>distance s</th><th>deceleration a</th><th>a in g</th><th>force F</th></tr><tr><td>5 cm</td><td>1929 m/s²</td><td>197</td><td>144.7 kN</td></tr><tr><td>10 cm</td><td>965 m/s²</td><td>98</td><td>72.3 kN</td></tr><tr><td>20 cm</td><td>482 m/s²</td><td>49</td><td>36.2 kN</td></tr><tr><td>50 cm</td><td>193 m/s²</td><td>20</td><td>14.5 kN</td></tr></table>

With 50 cm the force stays below 15 kN. For comparison: the weight of the person is 75 kg · 9.81 m/s² ≈ 0.74 kN. So at 5 cm about 197 times the weight acts, at 50 cm about 20 times.

In the second experiment the distance was fixed at 50 cm and you compared the speed: at 30 km/h 5.2 kN act, at 60 km/h 20.8 kN. Double the speed – four times the force.`
  },
  why: {
    de: `Ein Körper, der sich bewegt, will wegen seiner [[traegheit|Trägheit]] weiterfliegen. Zum Abbremsen braucht er eine Kraft, und die ist umso größer, je schneller er abgebremst werden muss. Bremst die Kraft gleichmäßig, dann legt der Körper bis zum Stillstand genau den Weg s zurück. Aus dieser Überlegung folgt a = v² : (2s) – die Rechnung steht gleich darunter.

Tempo und Masse stehen fest, nur den Weg kann man beeinflussen. Genau das tun die drei Schutzsysteme:

• Die **Knautschzone** verformt sich und bremst das Auto über viele Dezimeter ab.
• Der **Gurt** hält die Person im Sitz, sodass sie mit dem Auto abgebremst wird und nicht ungebremst weiterfliegt. Er gibt außerdem ein Stück nach.
• Der **Airbag** füllt den Raum vor dem Körper und verlängert den Weg, auf dem Kopf und Brust gestoppt werden.

Die Kraft wächst mit v², weil ein schnelleres Auto mehr [[energie|Energie]] mitbringt, die in der Verformung „vernichtet“ werden muss. Bei doppeltem Tempo ist der nötige Bremsweg bei gleicher Kraft viermal so lang – oder bei gleichem Weg ist die Kraft viermal so groß.

Ein Vergleich: Ein Ei zerbricht auf Stein, bleibt in einem dicken Kissen aber heil – gleiche Fallhöhe, doch das Kissen bremst auf viel längerem Weg.`,
    zh: `运动的物体由于[[traegheit]]总想继续向前。要让它停下来需要一个力，而且必须停得越快，这个力就越大。如果力使物体均匀减速，那么物体从开始减速到停止恰好走过距离 s。由此得出 a = v² ÷ (2s)——计算就在下面。

这就是说：速度和质量是定的，只有距离可以改变。三种保护装置做的正是这件事：

• **溃缩区**会变形，让汽车在几十厘米的距离上减速。
• **安全带**把人固定在座位上，使人随汽车一起减速，而不是不受阻地继续向前飞。它自己也会略微伸长。
• **气囊**填满身体前方的空间，延长头部和胸部被拦停的距离。

力随 v² 增大，是因为速度更快的汽车不只是更快，它带来的[[energie]]也更多，这些能量必须在变形中被“消耗掉”。速度加倍时，若要力保持不变，所需停止距离是原来的四倍；若距离不变，力就是原来的四倍。

一个日常对比：鸡蛋掉到石头地面上会碎，掉进厚厚的垫子里却完好无损——下落高度相同，但垫子在长得多的距离上使它减速。`,
    en: `A moving body wants to keep flying because of its [[traegheit|inertia]]. To slow it down you need a force, and the faster it has to be stopped, the larger the force. If the force brakes steadily, the body covers exactly the distance s until it stands still. From this follows a = v² ÷ (2s) – the calculation is just below.

That means: speed and mass are fixed, only the distance can be influenced. This is exactly what the three protection systems do:

• The **crumple zone** deforms and slows the car over many decimetres.
• The **belt** holds the person in the seat, so that they are slowed down with the car instead of flying on unchecked. It also stretches a little.
• The **airbag** fills the space in front of the body and lengthens the distance over which head and chest are stopped.

The force grows with v² because a faster car does not only move faster, it also brings more [[energie|energy]] that has to be "used up" in the deformation. At double the speed the stopping distance needed for the same force is four times as long – or, over the same distance, the force is four times as large.

An everyday comparison: an egg that falls on a stone floor breaks. If it falls into a thick cushion it stays whole – same height of fall, but the cushion slows it over a much longer distance.`
  },
  formula: {
    intro: {
      de: 'Zwei Bausteine genügen: Bei gleichmäßigem Abbremsen von v auf null über den Weg s gilt v² = 2 · a · s. Nach a umgestellt ergibt das a = v² : (2s). Die mittlere Kraft folgt aus F = m · a.',
      zh: '只需要两个已知的关系：从 v 均匀减速到零、经过距离 s 时，v² = 2 · a · s。解出 a，得 a = v² ÷ (2s)。平均力由 F = m · a 得到。',
      en: 'Two known building blocks are enough: for steady braking from v to zero over the distance s, v² = 2 · a · s. Solved for a this gives a = v² ÷ (2s). The average force follows from F = m · a.'
    },
    eq: 'F = m · v² / (2 · s)',
    read: {
      de: 'Kraft gleich Masse mal Tempo zum Quadrat, geteilt durch zwei mal Bremsweg. Das Tempo muss in m/s und der Weg in m eingesetzt werden.',
      zh: '力等于质量乘速度的平方，再除以两倍的停止距离。速度要以 m/s、距离要以 m 代入。',
      en: 'force equals mass times speed squared, divided by two times the stopping distance. Speed must be put in in m/s and the distance in m.'
    },
    symbols: [
      ['F', { de: 'Kraft auf den Körper in Newton (N); 1 kN = 1000 N', zh: '作用在身体上的力，单位牛顿（N）；1 kN = 1000 N', en: 'force on the body in newtons (N); 1 kN = 1000 N' }],
      ['m', { de: 'Masse des Körpers in Kilogramm (kg); im Labor 75 kg', zh: '身体的质量，单位千克（kg）；实验中为 75 kg', en: 'mass of the body in kilograms (kg); 75 kg in the lab' }],
      ['v', { de: 'Tempo beim Aufprall in m/s (km/h : 3,6)', zh: '撞击时的速度，单位 m/s（km/h ÷ 3.6）', en: 'speed at impact in m/s (km/h ÷ 3.6)' }],
      ['s', { de: 'Bremsweg des Körpers in Metern (m); cm : 100', zh: '身体的停止距离，单位米（m）；cm ÷ 100', en: 'stopping distance of the body in metres (m); cm ÷ 100' }]
    ],
    example: {
      de: `50 km/h in m/s: 50 : 3,6 ≈ 13,9 m/s. Weg s = 50 cm = 0,5 m.

Verzögerung: a = v² : (2s) = (13,9 m/s)² : (2 · 0,5 m) ≈ 193 m/s². Das ist etwa das 20-Fache von g.

Kraft: F = 75 kg · 193 m/s² ≈ 14 500 N = **14,5 kN** – der Wert aus dem Labor.

Zur Probe mit s = 5 cm = 0,05 m: a = 192,9 m/s² · 10 = 1929 m/s², F ≈ 144,7 kN. Zehnmal kürzerer Weg, zehnmal größere Kraft.

Wie lang muss der Weg mindestens sein, damit F unter 15 kN bleibt? Umstellen nach s: s = m · v² : (2F) = 75 · 193 : 30 000 m ≈ 0,48 m = **48 cm**. Deshalb klappte es bei 50 cm.`,
      zh: `50 km/h 换成 m/s：50 ÷ 3.6 ≈ 13.9 m/s。距离 s = 50 cm = 0.5 m。

减速度：a = v² ÷ (2s) = (13.9 m/s)² ÷ (2 · 0.5 m) ≈ 193 m/s²。约为 g 的 20 倍。

力：F = 75 kg · 193 m/s² ≈ 14 500 N = **14.5 kN**——这就是实验室里的值。

用 s = 5 cm = 0.05 m 检验：a = 192.9 m/s² · 10 = 1929 m/s²，F ≈ 144.7 kN。距离缩短到十分之一，力变为十倍。

距离至少要多长，F 才低于 15 kN？解出 s：s = m · v² ÷ (2F) = 75 · 193 ÷ 30 000 m ≈ 0.48 m = **48 cm**。所以 50 cm 就够了。`,
      en: `50 km/h in m/s: 50 ÷ 3.6 ≈ 13.9 m/s. Distance s = 50 cm = 0.5 m.

Deceleration: a = v² ÷ (2s) = (13.9 m/s)² ÷ (2 · 0.5 m) ≈ 193 m/s². That is about 20 times g.

Force: F = 75 kg · 193 m/s² ≈ 14,500 N = **14.5 kN** – the value from the lab.

Check with s = 5 cm = 0.05 m: a = 192.9 m/s² · 10 = 1929 m/s², F ≈ 144.7 kN. Ten times shorter distance, ten times larger force.

How long must the distance be at least for F to stay below 15 kN? Solve for s: s = m · v² ÷ (2F) = 75 · 193 ÷ 30,000 m ≈ 0.48 m = **48 cm**. That is why 50 cm worked.`
    },
    deeper: {
      de: 'Die Formel nimmt an, dass die Kraft während des ganzen Wegs gleich groß ist. In Wirklichkeit steigt sie beim Eindrücken meist an und fällt wieder ab; die Spitze kann deutlich höher sein als der Mittelwert, den das Labor berechnet. Gute Knautschzonen und Airbags sind so gebaut, dass die Kraft früh ansteigt und dann möglichst gleichmäßig bleibt – das nutzt den Weg am besten aus.',
      zh: '这个公式假设力在整个距离上大小不变。实际上，力在挤压过程中通常先升高再下降；峰值可能明显高于实验室算出的平均值。好的溃缩区和气囊的设计目标是让力早早升起，然后尽量保持平稳——这样最能充分利用这段距离。',
      en: 'The formula assumes that the force is the same over the whole distance. In reality it usually rises during the crushing and falls again; the peak can be clearly higher than the average value the lab calculates. Good crumple zones and airbags are built so that the force rises early and then stays as even as possible – that uses the distance best.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Eine weiche Knautschzone ist gefährlich – ein stabiles, starres Auto schützt besser.“', zh: '“柔软的溃缩区很危险——坚固、刚性的汽车保护得更好。”', en: '"A soft crumple zone is dangerous – a rigid, sturdy car protects better."' },
      fix: {
        de: 'Ein starres Auto bremst auf sehr kurzem Weg: s ist klein, die Kraft auf die Insassen groß. Die Fahrgastzelle soll stabil sein, davor aber soll sich das Auto verformen und so den Weg verlängern.',
        zh: '刚性的汽车在很短的距离内停下——s 很小，乘员受的力就很大。乘员舱应当坚固，但它前面的部分要变形，从而延长距离。',
        en: 'A rigid car stops over a very short distance – then s is small and the force on the occupants is large. The passenger cell should be sturdy, but in front of it the car should deform and so lengthen the distance.'
      }
    },
    {
      claim: { de: '„Doppeltes Tempo bedeutet doppelte Kraft.“', zh: '“速度加倍，力也加倍。”', en: '"Double the speed means double the force."' },
      fix: {
        de: 'Das Tempo geht quadratisch ein. Bei gleichem Bremsweg ergeben 30 km/h 5,2 kN und 60 km/h 20,8 kN: vierfache Kraft.',
        zh: '速度以平方出现。距离相同时，30 km/h 是 5.2 kN，60 km/h 是 20.8 kN：力变为四倍。',
        en: 'The speed enters squared. With the same stopping distance 30 km/h gives 5.2 kN and 60 km/h gives 20.8 kN: four times the force.'
      }
    },
    {
      claim: { de: '„Der Gurt schützt, weil er die Bewegung ganz verhindert.“', zh: '“安全带之所以起保护作用，是因为它完全阻止了运动。”', en: '"The belt protects because it prevents the movement completely."' },
      fix: {
        de: 'Der Gurt verbindet die Person mit dem Auto, sodass sie über die Knautschzone mitgebremst wird. Er gibt zudem etwas nach. Ohne Gurt fliegt der Körper weiter und wird erst am Lenkrad auf wenigen Zentimetern gestoppt.',
        zh: '安全带把人固定在座位上，与汽车连为一体，使人借助溃缩区一起减速。它自己也会略微伸长。不系安全带时，身体继续向前飞，直到撞上方向盘才在几厘米内被拦停。',
        en: 'The belt holds the person in the seat and ties them to the car, so that they are slowed along with it over the crumple zone. It also stretches a little. Without a belt the body flies on and is only stopped at the steering wheel over a few centimetres.'
      }
    },
    {
      claim: { de: '„Bei gleichem Tempo hängt die Kraft nur von der Masse ab.“', zh: '“速度相同时，力只取决于质量。”', en: '"At the same speed the force depends only on the mass."' },
      fix: {
        de: 'Bei gleicher Masse und gleichem Tempo hängt die Kraft noch vom Bremsweg ab: F = m · v² : (2s). Im Labor wird s von 5 cm auf 50 cm vergrößert, m und v bleiben gleich – und die Kraft sinkt von 144,7 kN auf 14,5 kN.',
        zh: '质量和速度相同时，力还取决于停止距离：F = m · v² ÷ (2s)。实验里 s 从 5 cm 增加到 50 cm，m 和 v 不变——力从 144.7 kN 降到 14.5 kN。',
        en: 'With the same mass and the same speed the force still depends on the stopping distance: F = m · v² ÷ (2s). In the lab s is increased from 5 cm to 50 cm while m and v stay the same – and the force falls from 144.7 kN to 14.5 kN.'
      }
    }
  ],
  life: {
    de: `**Auto:** Knautschzone, Gurt und Airbag arbeiten zusammen. Gurtstraffer ziehen den Gurt im Moment des Aufpralls straff, damit die Person sofort mit dem Auto mitgebremst wird. Der Airbag verlängert den Weg für den Kopf.

**Helm:** Der Schaumstoff im Fahrradhelm wird beim Aufprall zusammengedrückt und verlängert so den Bremsweg des Kopfes – dasselbe Prinzip.

**Sport:** Wer von einer Mauer springt, geht in die Knie und verlängert so den Weg; Torhüter ziehen die Hände beim Fangen zurück. Weichbodenmatten und Sprunggruben mit Sand dienen ebenso dem langen Bremsweg.

**Verkehr:** Weil das Tempo quadratisch eingeht, ist Tempo 30 vor Schulen so wirksam.

Fällt ein Körper dagegen frei, wirkt auf ihn nur die Gewichtskraft (ohne Luftwiderstand). Im nächsten Thema „Der [[fallbeschleunigung|freie Fall]]“ untersuchst du genau diese Bewegung.`,
    zh: `**汽车：** 溃缩区、安全带和气囊共同起作用。安全带预紧器在撞击瞬间把安全带拉紧，使人立刻随汽车一起减速。气囊则延长头部的减速距离。

**头盔：** 自行车头盔里的泡沫在撞击时被压缩，从而延长头部的停止距离——原理相同。

**运动与日常：** 从墙上跳下时屈膝，是为了延长距离；守门员接球时把手向后收。跳高用的软垫和跳远的沙坑，同样是为了让停止距离长一些。

**交通：** 由于速度以平方出现，学校门口限速 30 这么有效。

物体自由下落时（不计空气阻力），只受重力作用。下一个主题“[[fallbeschleunigung|自由落体]]”研究的正是这种运动。`,
    en: `**Car:** crumple zone, belt and airbag work together. Belt tensioners pull the belt tight at the moment of impact so that the person is slowed with the car at once. The airbag lengthens the distance for the head.

**Helmet:** the foam in a bicycle helmet is compressed in an impact and so lengthens the stopping distance of the head – the same principle.

**Sport and everyday life:** if you jump off a wall you bend your knees and so lengthen the distance; goalkeepers pull their hands back when they catch. Soft landing mats in the high jump and sand in the long-jump pit also serve a long stopping distance.

**Traffic:** because the speed enters squared, a 30 km/h limit in front of schools is so effective.

If a body instead falls freely, only its weight acts on it (without air resistance). In the next topic, "[[fallbeschleunigung|Free fall]]", you investigate exactly this movement.`
  },
  quiz: [
    {
      q: { de: 'Eine Person (75 kg) wird aus 36 km/h (10 m/s) gleichmäßig auf einem Weg von 50 cm abgebremst. Wie groß ist die mittlere Kraft?', zh: '一个人（75 kg）从 36 km/h（10 m/s）均匀减速，停止距离 50 cm。平均力有多大？', en: 'A person (75 kg) is slowed steadily from 36 km/h (10 m/s) over a distance of 50 cm. How large is the average force?' },
      options: [
        { de: '7,5 kN', zh: '7.5 kN', en: '7.5 kN' },
        { de: '15 kN', zh: '15 kN', en: '15 kN' },
        { de: '3,75 kN', zh: '3.75 kN', en: '3.75 kN' },
        { de: '750 N', zh: '750 N', en: '750 N' }
      ],
      answer: 0,
      explain: { de: 'F = m · v² : (2s) = 75 kg · (10 m/s)² : (2 · 0,5 m) = 7500 N = 7,5 kN. Wer den Weg nicht verdoppelt (2s), kommt auf 15 kN.', zh: 'F = m · v² ÷ (2s) = 75 kg · (10 m/s)² ÷ (2 · 0.5 m) = 7500 N = 7.5 kN。如果漏掉分母里的 2，就会得到 15 kN。', en: 'F = m · v² ÷ (2s) = 75 kg · (10 m/s)² ÷ (2 · 0.5 m) = 7500 N = 7.5 kN. Forgetting the 2 in 2s gives 15 kN.' }
    },
    {
      q: { de: 'Bei gleichem Tempo und gleicher Masse wird der Bremsweg von 5 cm auf 25 cm verlängert. Was passiert mit der Kraft?', zh: '速度和质量不变，停止距离从 5 cm 延长到 25 cm。力会怎样？', en: 'With the same speed and the same mass the stopping distance is lengthened from 5 cm to 25 cm. What happens to the force?' },
      options: [
        { de: 'Sie wird fünfmal kleiner.', zh: '变为原来的五分之一。', en: 'It becomes five times smaller.' },
        { de: 'Sie wird fünfmal größer.', zh: '变为原来的五倍。', en: 'It becomes five times larger.' },
        { de: 'Sie wird 25-mal kleiner.', zh: '变为原来的 25 分之一。', en: 'It becomes 25 times smaller.' },
        { de: 'Sie bleibt gleich.', zh: '不变。', en: 'It stays the same.' }
      ],
      answer: 0,
      explain: { de: 'F ist umgekehrt proportional zu s: Der Weg wird 25 : 5 = 5-mal so lang, also wird F 5-mal kleiner. Die 25 steckt nicht quadratisch in der Formel – nur das Tempo wird quadriert.', zh: 'F 与 s 成反比：距离变为 25 ÷ 5 = 5 倍，所以 F 变为五分之一。s 在公式里不是平方——只有速度要平方。', en: 'F is inversely proportional to s: the distance becomes 25 ÷ 5 = 5 times as long, so F becomes 5 times smaller. s does not enter squared – only the speed is squared.' }
    },
    {
      q: { de: 'Ein Auto prallt mit 50 km/h auf ein Hindernis. Was bleibt gleich, wenn der Bremsweg der Insassen von 5 cm auf 50 cm verlängert wird?', zh: '汽车以 50 km/h 撞上障碍物。乘员的停止距离从 5 cm 延长到 50 cm，什么保持不变？', en: 'A car hits an obstacle at 50 km/h. What stays the same when the stopping distance of the occupants is lengthened from 5 cm to 50 cm?' },
      options: [
        { de: 'Das Tempo, aus dem abgebremst werden muss (50 km/h).', zh: '必须从中减速的速度（50 km/h）。', en: 'The speed from which the occupants must be slowed (50 km/h).' },
        { de: 'Die Kraft auf die Insassen.', zh: '作用在乘员上的力。', en: 'The force on the occupants.' },
        { de: 'Die Verzögerung der Insassen.', zh: '乘员的减速度。', en: 'The deceleration of the occupants.' },
        { de: 'Die Zahl der g, die auf sie wirken.', zh: '作用在他们身上的 g 的倍数。', en: 'The number of g acting on them.' }
      ],
      answer: 0,
      explain: { de: 'Das Tempo vor dem Aufprall ist vorgegeben. Verzögerung, Kraft und das Vielfache von g sinken auf ein Zehntel (von 144,7 kN auf 14,5 kN).', zh: '撞击前的速度是给定的。减速度、力和 g 的倍数都降为原来的十分之一（144.7 kN 降到 14.5 kN）。', en: 'The speed before the impact is given. Deceleration, force and the multiple of g all fall to a tenth (from 144.7 kN to 14.5 kN).' }
    }
  ],
  ledger: [
    { v: 13.9, calc: () => 50 / 3.6, approx: true, note: '50 km/h in m/s' },
    { v: 1929, calc: () => Math.round((50 / 3.6) ** 2 / (2 * 5 / 100)), note: 'a at s = 5 cm (lab rounds to integer)' },
    { v: 965, calc: () => Math.round((50 / 3.6) ** 2 / (2 * 10 / 100)), note: 'a at s = 10 cm' },
    { v: 482, calc: () => Math.round((50 / 3.6) ** 2 / (2 * 20 / 100)), note: 'a at s = 20 cm' },
    { v: 193, calc: () => Math.round((50 / 3.6) ** 2 / (2 * 50 / 100)), note: 'a at s = 50 cm' },
    { v: 192.9, calc: () => (50 / 3.6) ** 2 / (2 * 50 / 100), approx: true, note: 'a at s = 50 cm, unrounded' },
    { v: 197, calc: () => Math.round((50 / 3.6) ** 2 / 0.1 / 9.81), note: 'a in g at 5 cm' },
    { v: 98, calc: () => Math.round((50 / 3.6) ** 2 / 0.2 / 9.81), note: 'a in g at 10 cm' },
    { v: 49, calc: () => Math.round((50 / 3.6) ** 2 / 0.4 / 9.81), note: 'a in g at 20 cm' },
    { v: 20, calc: () => Math.round((50 / 3.6) ** 2 / 1 / 9.81), note: 'a in g at 50 cm' },
    { v: 144.7, calc: () => 75 * (50 / 3.6) ** 2 / 0.1 / 1000, note: 'F at 5 cm in kN' },
    { v: 72.3, calc: () => 75 * (50 / 3.6) ** 2 / 0.2 / 1000, note: 'F at 10 cm in kN' },
    { v: 36.2, calc: () => 75 * (50 / 3.6) ** 2 / 0.4 / 1000, note: 'F at 20 cm in kN' },
    { v: 14.5, calc: () => 75 * (50 / 3.6) ** 2 / 1 / 1000, note: 'F at 50 cm in kN' },
    { v: 14500, calc: () => 75 * (50 / 3.6) ** 2 / 1, approx: true, note: 'F at 50 cm in N' },
    { v: 0.74, calc: () => 75 * 9.81 / 1000, approx: true, note: 'weight of 75 kg in kN' },
    { v: 5.2, calc: () => 75 * (30 / 3.6) ** 2 / 1 / 1000, note: 'F at 30 km/h, 50 cm in kN' },
    { v: 20.8, calc: () => 75 * (60 / 3.6) ** 2 / 1 / 1000, note: 'F at 60 km/h, 50 cm in kN' },
    { v: 0.48, calc: () => 75 * (50 / 3.6) ** 2 / (2 * 15000), approx: true, note: 'minimum s for F < 15 kN in m' },
    { v: 48, calc: () => 75 * (50 / 3.6) ** 2 / (2 * 15000) * 100, approx: true, note: 'minimum s in cm' },
    { v: 7500, calc: () => 75 * 10 ** 2 / (2 * 0.5), note: 'quiz 1 force in N' },
    { v: 7.5, calc: () => 75 * 10 ** 2 / (2 * 0.5) / 1000, note: 'quiz 1 force in kN' },
    { v: 15, calc: () => 75 * 10 ** 2 / 0.5 / 1000, note: 'quiz 1 wrong option' },
    { v: 3.75, calc: () => 75 * 10 ** 2 / (4 * 0.5) / 1000, note: 'quiz 1 wrong option' },
    { v: 5, calc: () => 25 / 5, note: 'quiz 2 distance ratio' }
  ]
});
