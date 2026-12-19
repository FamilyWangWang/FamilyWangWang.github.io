/* W-C08 · Wissen: Wirkungsgrad und Energieflussdiagramm / 效率与能流图 / Efficiency and energy flow diagram */
Lab.deep({
  id: 'W-C08',
  lead: {
    de: 'Kein Gerät macht aus der zugeführten Energie nur das, was wir wollen. Der [[wirkungsgrad]] **η = genutzte Energie : zugeführte Energie** sagt, welcher Anteil nützlich ankommt. Der Rest verschwindet nicht, sondern wird zu [[waerme]] in der Umgebung – das zeigt das [[energieflussdiagramm|Energieflussdiagramm]].',
    zh: '没有哪个设备能把输入的能量全部变成我们想要的形式。[[wirkungsgrad|效率]] **η = 有用的能量 ÷ 输入的能量** 说明有多大一部分有用。其余的并没有消失，而是变成周围环境中的[[waerme|热]]——[[energieflussdiagramm|能流图]]把这一点画了出来。',
    en: 'No device turns the energy supplied into only what we want. The [[wirkungsgrad|efficiency]] **η = useful energy ÷ energy supplied** tells you which share arrives usefully. The rest does not vanish but becomes [[waerme|heat]] in the surroundings – the [[energieflussdiagramm|energy flow diagram]] shows this.'
  },
  seen: {
    de: `Im Labor siehst du links einen grauen Block „zugeführt“, rechts einen gelben Pfeil (das Nutzbare) und einen orangefarbenen Pfeil nach unten (die Wärme). Die Breite der Pfeile entspricht der Energie. Mit „Gerät“ wählst du Glühlampe, LED-Lampe, Automotor oder Elektromotor, mit „zugeführte Energie“ stellst du 100 J bis 1000 J ein. Unter dem Bild steht jeweils die Rechnung für η.

Beim **Elektromotor** mit 100 J war der gelbe Pfeil fast so breit wie der Block: 90 J Bewegung, nur 10 J Wärme.

Bei der **Vorhersage** war die Anzeige noch verdeckt. Du solltest schätzen, wie viel von 100 J bei der Glühlampe zu Licht wird. Danach hast du gesehen: nur 5 J, die übrigen 95 J sind Wärme. Der gelbe Pfeil ist hier ein dünner Streifen.

<table><tr><th>Gerät</th><th>zugeführt</th><th>nutzbar</th><th>Wärme</th><th>η</th></tr><tr><td>Glühlampe</td><td>100 J</td><td>5 J Licht</td><td>95 J</td><td>5 %</td></tr><tr><td>LED-Lampe</td><td>100 J</td><td>30 J Licht</td><td>70 J</td><td>30 %</td></tr><tr><td>Automotor</td><td>100 J</td><td>25 J Bewegung</td><td>75 J</td><td>25 %</td></tr><tr><td>Elektromotor</td><td>100 J</td><td>90 J Bewegung</td><td>10 J</td><td>90 %</td></tr></table>

Beim **Automotor** hast du 1000 J eingestellt: 250 J Bewegung, 750 J Wärme. Bei 500 J LED waren es 150 J Licht und 350 J Wärme. Der Wirkungsgrad blieb dabei gleich: Mehr Energie hineinzustecken macht ein Gerät nicht besser, es vergrößert nur beide Pfeile im selben Verhältnis.

So liest du das Diagramm: Erst schaust du auf den grauen Block und liest die zugeführte Energie ab. Dann misst du den gelben Pfeil – das ist das, wofür du das Gerät benutzt. Der orangefarbene Pfeil ist der Rest. Teilst du die gelbe Zahl durch die graue, hast du η; ziehst du sie von der grauen ab, hast du die Wärme. Die Probe gelingt immer: gelb plus orange ergibt grau.`,
    zh: `在实验室里，左边是一个灰色的“输入”方块，右边是一支黄色箭头（有用的部分）和一支向下的橙色箭头（热）。箭头的宽度对应能量。用“设备”可以选白炽灯、LED 灯、汽车发动机或电动机，用“输入的能量”可以在 100 J 到 1000 J 之间调节。图下面总会显示 η 的算式。

**电动机**输入 100 J 时，黄色箭头几乎和方块一样宽：90 J 变成运动，只有 10 J 变成热。

在**预测题**里，显示被遮住了。你要估计白炽灯的 100 J 中有多少变成光。之后你看到：只有 5 J，其余 95 J 是热。这里的黄色箭头只是细细的一条。

<table><tr><th>设备</th><th>输入</th><th>有用</th><th>热</th><th>η</th></tr><tr><td>白炽灯</td><td>100 J</td><td>5 J 光</td><td>95 J</td><td>5 %</td></tr><tr><td>LED 灯</td><td>100 J</td><td>30 J 光</td><td>70 J</td><td>30 %</td></tr><tr><td>汽车发动机</td><td>100 J</td><td>25 J 运动</td><td>75 J</td><td>25 %</td></tr><tr><td>电动机</td><td>100 J</td><td>90 J 运动</td><td>10 J</td><td>90 %</td></tr></table>

对**汽车发动机**你调到了 1000 J：250 J 变成运动，750 J 变成热。LED 灯输入 500 J 时，是 150 J 光和 350 J 热。效率始终不变：多输入能量并不会让设备变好，只会让两支箭头按同样的比例变宽。

怎样读这张图：先看灰色方块，读出输入的能量。再看黄色箭头——这是你使用设备想要的部分。橙色箭头是其余的。用黄色的数除以灰色的数，就得到 η；用灰色的数减去黄色的数，就得到热。检验总是成立：黄色加橙色等于灰色。`,
    en: `In the lab you see a grey block "supplied" on the left, a yellow arrow on the right (the useful part) and an orange arrow pointing down (the heat). The width of the arrows matches the energy. With "Device" you choose filament bulb, LED lamp, car engine or electric motor, and with "Energy supplied" you set 100 J to 1000 J. Below the picture the calculation for η is always shown.

For the **electric motor** with 100 J the yellow arrow was almost as wide as the block: 90 J of motion, only 10 J of heat.

At the **prediction** the display was still hidden. You were to estimate how much of 100 J becomes light in the filament bulb. Then you saw: only 5 J, the other 95 J is heat. The yellow arrow here is just a thin strip.

<table><tr><th>Device</th><th>supplied</th><th>useful</th><th>heat</th><th>η</th></tr><tr><td>Filament bulb</td><td>100 J</td><td>5 J light</td><td>95 J</td><td>5 %</td></tr><tr><td>LED lamp</td><td>100 J</td><td>30 J light</td><td>70 J</td><td>30 %</td></tr><tr><td>Car engine</td><td>100 J</td><td>25 J motion</td><td>75 J</td><td>25 %</td></tr><tr><td>Electric motor</td><td>100 J</td><td>90 J motion</td><td>10 J</td><td>90 %</td></tr></table>

For the **car engine** you set 1000 J: 250 J of motion, 750 J of heat. With 500 J for the LED it was 150 J of light and 350 J of heat. The efficiency stayed the same: putting in more energy does not make a device better, it only widens both arrows in the same ratio.

How to read the diagram: first look at the grey block and read off the energy supplied. Then take the yellow arrow – that is what you use the device for. The orange arrow is the rest. Divide the yellow number by the grey one and you have η; subtract the yellow one from the grey one and you have the heat. The check always works: yellow plus orange gives grey.`
  },
  why: {
    de: `Jedes Gerät wandelt Energie von einer Form in eine andere um: Strom in Licht, Wärme in Bewegung, Strom in Bewegung. Dabei gilt immer die [[energieerhaltung|Energieerhaltung]]: Die Summe der Energien nach der Umwandlung ist so groß wie die Energie davor. Im Diagramm heißt das: Die Breite des Eingangs ist gleich der Breite von gelbem plus orangefarbenem Pfeil.

Warum wird immer ein Teil zu Wärme? In der Glühlampe erhitzt der Strom einen dünnen Draht, bis er glüht; die meiste Energie bleibt als Wärme im Draht und in der Luft. Im Automotor verbrennt Kraftstoff, und nur ein Teil der Wärme lässt sich in Bewegung verwandeln; der Rest strömt mit dem Abgas hinaus oder wird vom Kühler abgeführt. Im Elektromotor erwärmen Reibung und elektrischer Widerstand die Bauteile ein wenig.

Die Wärme ist nicht weg, aber sie verteilt sich in der Umgebung und ist dort kaum noch zu gebrauchen. In diesem Sinn ist sie „verloren“. Genau deshalb ist der Wirkungsgrad wichtig: Er zeigt, wie viel von der bezahlten Energie wirklich nützt.

Der Wirkungsgrad ist ein **Anteil**, also eine Zahl zwischen 0 und 1 (oder 0 % bis 100 %). Über 100 % würde heißen, das Gerät gibt mehr Energie ab, als es bekommt – das widerspräche der Energieerhaltung.

Wichtig ist: Ob Wärme „nützlich“ oder „Verlust“ ist, hängt vom Zweck ab. Bei der Glühlampe und beim Automotor wollen wir Licht und Bewegung, die Wärme ist unerwünscht. Der Wirkungsgrad bezieht sich immer auf das, was wir mit dem Gerät erreichen wollen – darum gehört zur Angabe η = 25 % immer dazu, wofür die Energie genutzt wird.

Ein Vergleich: Du füllst Wasser in einen Eimer mit Löchern. Was unten herausläuft, ist die Wärme; was oben ankommt, das Nützliche. Je weniger Löcher, desto höher der Wirkungsgrad – aber kein Eimer ist ganz dicht.`,
    zh: `每个设备都把能量从一种形式转化成另一种：电变成光，热变成运动，电变成运动。这时总是遵守[[energieerhaltung|能量守恒]]：转化后各种能量之和等于转化前的能量。在图上就是：输入方块的宽度等于黄色箭头加橙色箭头的宽度。

为什么总有一部分变成热？白炽灯里，电流把一根细丝加热到发光；大部分能量以热的形式留在灯丝和空气里。汽车发动机里燃料燃烧，但只有一部分热能变成运动；其余随尾气排出，或由散热器带走。电动机里，摩擦和电阻会使部件稍微发热。

热并没有消失，但它散布到周围环境中，在那里几乎无法再利用。从这个意义上说，它“损失”了。正因如此效率才重要：它表明你付费的能量中有多少真正有用。

效率是一个**比例**，即 0 到 1（或 0 % 到 100 %）之间的数。超过 100 % 就意味着设备输出的能量比得到的还多——这违背能量守恒。

重要的是：热是“有用”还是“损失”，取决于用途。白炽灯和汽车发动机，我们想要光和运动，热是多余的。效率总是针对我们想用设备达到的目的——所以说 η = 25 % 时，总要说明能量用来做什么。

打个比方：你往一个有洞的桶里倒水。从下面漏掉的是热，留在桶里、到达上面的是有用的部分。洞越少，效率越高——但没有哪个桶是完全不漏的。`,
    en: `Every device converts energy from one form into another: electricity into light, heat into motion, electricity into motion. In doing so the [[energieerhaltung|conservation of energy]] always holds: the energies after the conversion add up to the energy before it. In the diagram this means: the width of the input equals the width of the yellow plus the orange arrow.

Why does part always become heat? In the filament bulb the current heats a thin wire until it glows; most of the energy stays as heat in the wire and the air. In the car engine fuel burns, and only part of the heat can be turned into motion; the rest streams out with the exhaust or is carried away by the radiator. In the electric motor, friction and electrical resistance warm the parts a little.

The heat is not gone, but it spreads into the surroundings and can hardly be used there. In that sense it is "lost". That is exactly why efficiency matters: it shows how much of the energy you pay for really helps.

Efficiency is a **share**, a number between 0 and 1 (or 0 % to 100 %). Above 100 % would mean the device gives out more energy than it gets – that would contradict conservation of energy.

What matters: whether heat is "useful" or a "loss" depends on the purpose. With the filament bulb and the car engine we want light and motion, the heat is unwanted. Efficiency always refers to what we want to achieve with the device – so η = 25 % always comes with what the energy is used for.

A comparison: you pour water into a bucket with holes. What runs out at the bottom is the heat; what arrives at the top is the useful part. The fewer holes, the higher the efficiency – but no bucket is completely tight.`
  },
  formula: {
    intro: {
      de: 'Der Wirkungsgrad vergleicht zwei Energien in derselben Einheit (hier Joule). Er hat deshalb keine Einheit.',
      zh: '效率比较的是同一单位（这里是焦耳）的两个能量，所以它没有单位。',
      en: 'Efficiency compares two energies in the same unit (here joules). It therefore has no unit.'
    },
    eq: 'η = E_nutz / E_zu',
    read: {
      de: 'Eta gleich genutzte Energie durch zugeführte Energie. Mit 100 multipliziert ergibt sich der Wert in Prozent.',
      zh: 'η 等于有用的能量除以输入的能量。乘以 100 就得到百分数。',
      en: 'Eta equals useful energy divided by energy supplied. Multiplied by 100 it gives the value in percent.'
    },
    symbols: [
      ['η', { de: 'Wirkungsgrad (ohne Einheit, als Bruch oder in %)', zh: '效率（无单位，可写成分数或百分数）', en: 'efficiency (no unit, as a fraction or in %)' }],
      ['E_nutz', { de: 'genutzte Energie in J', zh: '有用的能量，单位 J', en: 'useful energy in J' }],
      ['E_zu', { de: 'zugeführte Energie in J', zh: '输入的能量，单位 J', en: 'energy supplied in J' }]
    ],
    example: {
      de: `**Quizaufgabe:** Ein Gerät bekommt 400 J und gibt 300 J nutzbar ab. η = 300 J : 400 J = 0,75 = **75 %**. Die Wärme beträgt 400 J − 300 J = **100 J**.

**Automotor:** Bei 1000 J ist η = 25 % = 0,25, also E_nutz = 0,25 · 1000 J = **250 J**. Die Wärme: 1000 J − 250 J = **750 J**.

**Lampen im Vergleich:** Eine Glühlampe macht aus 100 J nur 5 J Licht. Eine LED-Lampe mit η = 30 % braucht für 5 J Licht E_zu = 5 J : 0,30 ≈ **16,7 J**. Das ist etwa ein Sechstel der 100 J.`,
      zh: `**小测题：** 一个设备获得 400 J，输出 300 J 有用的能量。η = 300 J ÷ 400 J = 0.75 = **75 %**。热是 400 J − 300 J = **100 J**。

**汽车发动机：** 输入 1000 J 时，η = 25 % = 0.25，所以 E_nutz = 0.25 · 1000 J = **250 J**。热：1000 J − 250 J = **750 J**。

**灯的比较：** 白炽灯把 100 J 只变成 5 J 光。效率 η = 30 % 的 LED 灯要得到 5 J 光，需要 E_zu = 5 J ÷ 0.30 ≈ **16.7 J**。这大约是 100 J 的六分之一。`,
      en: `**Quiz question:** A device receives 400 J and delivers 300 J of useful energy. η = 300 J ÷ 400 J = 0.75 = **75 %**. The heat is 400 J − 300 J = **100 J**.

**Car engine:** With 1000 J, η = 25 % = 0.25, so E_nutz = 0.25 · 1000 J = **250 J**. The heat: 1000 J − 250 J = **750 J**.

**Lamps compared:** A filament bulb turns 100 J into only 5 J of light. An LED lamp with η = 30 % needs E_zu = 5 J ÷ 0.30 ≈ **16.7 J** for 5 J of light. That is about a sixth of the 100 J.`
    },
    deeper: {
      de: 'Hintereinandergeschaltete Geräte (Kette) multiplizieren ihre Wirkungsgrade: η_gesamt = η₁ · η₂. Ein Elektromotor mit 0,90, der eine Anlage mit 0,50 antreibt, bringt es zusammen nur auf 0,45.',
      zh: '串联的设备，效率相乘：η_总 = η₁ · η₂。一台效率 0.90 的电动机带动一台效率 0.50 的装置，合起来只有 0.45。',
      en: 'Devices in a chain multiply their efficiencies: η_total = η₁ · η₂. An electric motor with 0.90 driving a machine with 0.50 gives only 0.45 together.'
    }
  },
  mistakes: [
    {
      claim: { de: '„Die Energie, die nicht genutzt wird, geht verloren.“', zh: '“没被利用的能量就丢失了。”', en: '"The energy that is not used is lost."' },
      fix: {
        de: 'Sie geht nicht verloren, sondern wird zu Wärme in der Umgebung. Die Summe bleibt gleich: 25 J + 75 J = 100 J beim Automotor. Nur ist die verteilte Wärme kaum noch nutzbar.',
        zh: '它没有丢失，而是变成了周围环境中的热。总量不变：汽车发动机 25 J + 75 J = 100 J。只是分散开的热几乎无法再利用。',
        en: 'It is not lost but becomes heat in the surroundings. The total stays the same: 25 J + 75 J = 100 J for the car engine. Only the spread-out heat can hardly be used any more.'
      }
    },
    {
      claim: { de: '„Mit mehr zugeführter Energie wird der Wirkungsgrad besser.“', zh: '“输入的能量越多，效率越高。”', en: '"With more energy supplied the efficiency gets better."' },
      fix: {
        de: 'Im Labor ändert sich η nicht, wenn du E von 100 J auf 1000 J stellst. Der Automotor bleibt bei 25 %. Es werden nur beide Pfeile entsprechend breiter.',
        zh: '在实验室里，把 E 从 100 J 调到 1000 J，η 并不改变。汽车发动机始终是 25 %。只是两支箭头按比例变宽。',
        en: 'In the lab η does not change when you set E from 100 J to 1000 J. The car engine stays at 25 %. Only both arrows get wider accordingly.'
      }
    },
    {
      claim: { de: '„Ein Wirkungsgrad von 30 % bedeutet, dass 30 J verloren gehen.“', zh: '“效率 30 % 意味着损失了 30 J。”', en: '"An efficiency of 30 % means 30 J are lost."' },
      fix: {
        de: 'Es ist umgekehrt: 30 % ist der genutzte Anteil. Bei der LED-Lampe mit 100 J sind 30 J Licht, die 70 J Wärme sind der Anteil, der nicht genutzt wird.',
        zh: '恰好相反：30 % 是被利用的那部分。LED 灯输入 100 J 时，30 J 是光，70 J 的热才是未被利用的部分。',
        en: 'It is the other way round: 30 % is the used share. For the LED lamp with 100 J, 30 J is light and the 70 J of heat is the part that is not used.'
      }
    },
    {
      claim: { de: '„Ein kleiner Wirkungsgrad heißt, das Gerät ist kaputt.“', zh: '“效率低说明设备坏了。”', en: '"A low efficiency means the device is broken."' },
      fix: {
        de: 'Nein, die 25 % des Automotors sind im Labor ein grober Richtwert, kein Defekt. Der Wirkungsgrad hängt davon ab, wie das Gerät Energie umwandelt: Ein Benzinmotor liegt (je nach Bauart und Betrieb) deutlich unter einem Elektromotor.',
        zh: '不是。汽车发动机的 25 % 在实验室里只是一个粗略的参考值，并非故障。效率取决于设备怎样转化能量：汽油发动机（视结构和工况而定）明显低于电动机。',
        en: 'No, the 25 % of the car engine is a rough guide value in the lab, not a defect. Efficiency depends on how the device converts energy: a petrol engine (depending on design and operation) is clearly below an electric motor.'
      }
    }
  ],
  life: {
    de: `Nach den (gerundeten) Laborwerten braucht eine LED-Lampe für dieselbe Lichtmenge nur etwa ein Sechstel der Energie einer Glühlampe – deshalb sind Glühlampen weitgehend vom Markt verschwunden. Auch beim Auto zählt der Wirkungsgrad: Der Benzinmotor nutzt grob nur ein Viertel der Kraftstoffenergie, der Elektromotor grob neun Zehntel der elektrischen Energie (echte Werte schwanken je nach Gerät und Betrieb). Energielabel auf Geräten zeigen, wie sparsam ein Gerät mit Energie umgeht.

Wie ein Benzinmotor Wärme in Bewegung verwandelt, schaust du dir in der nächsten Stunde an: **Der Viertaktmotor**.`,
    zh: `按实验室（取整后）的数值，LED 灯发出同样多的光，只需要白炽灯约六分之一的能量——所以白炽灯基本退出了市场。汽车上效率同样重要：汽油发动机大致只利用了燃料能量的四分之一，电动机大致利用了电能的十分之九（真实数值因设备和工况而异）。设备上的能效标识则表明设备用能是否节省。

汽油发动机怎样把热变成运动，你会在下一课里看到：**四冲程发动机**。`,
    en: `By the (rounded) lab values, an LED lamp needs only about a sixth of the energy of a filament bulb for the same amount of light – which is why filament bulbs have largely disappeared from the market. In cars, too, efficiency counts: the petrol engine uses roughly only a quarter of the fuel energy, the electric motor roughly nine tenths of the electrical energy (real values vary with device and operation). Energy labels on appliances show how economical a device is with energy.

How a petrol engine turns heat into motion you will look at in the next lesson: **The four-stroke engine**.`
  },
  quiz: [
    {
      q: { de: 'Ein Elektromotor (η = 90 %) bekommt 200 J. Wie viel davon wird zu Wärme?', zh: '一台电动机（η = 90 %）获得 200 J。其中多少变成热？', en: 'An electric motor (η = 90 %) receives 200 J. How much of it becomes heat?' },
      options: [
        { de: '20 J', zh: '20 J', en: '20 J' },
        { de: '180 J', zh: '180 J', en: '180 J' },
        { de: '90 J', zh: '90 J', en: '90 J' },
        { de: '110 J', zh: '110 J', en: '110 J' }
      ],
      answer: 0,
      explain: { de: 'Nutzbar sind 0,9 · 200 J = 180 J. Der Rest ist Wärme: 200 J − 180 J = 20 J.', zh: '有用的是 0.9 · 200 J = 180 J。其余是热：200 J − 180 J = 20 J。', en: 'Useful is 0.9 · 200 J = 180 J. The rest is heat: 200 J − 180 J = 20 J.' }
    },
    {
      q: { de: 'Eine LED-Lampe (η = 30 %) soll 60 J Licht abgeben. Wie viel Energie muss sie dafür bekommen?', zh: '一盏 LED 灯（η = 30 %）要发出 60 J 的光。它需要获得多少能量？', en: 'An LED lamp (η = 30 %) is to give out 60 J of light. How much energy must it receive?' },
      options: [
        { de: '200 J', zh: '200 J', en: '200 J' },
        { de: '18 J', zh: '18 J', en: '18 J' },
        { de: '60 J', zh: '60 J', en: '60 J' },
        { de: '90 J', zh: '90 J', en: '90 J' }
      ],
      answer: 0,
      explain: { de: 'E_zu = E_nutz : η = 60 J : 0,30 = 200 J. Mit nur 18 J wäre das Licht größer als die zugeführte Energie – das geht nicht.', zh: 'E_zu = E_nutz ÷ η = 60 J ÷ 0.30 = 200 J。只输入 18 J 的话，光的能量就会比输入还多。', en: 'E_zu = E_nutz ÷ η = 60 J ÷ 0.30 = 200 J. With only 18 J the light would carry more energy than was supplied.' }
    },
    {
      q: { de: 'Was zeigt im Energieflussdiagramm die Breite eines Pfeils?', zh: '在能流图中，箭头的宽度表示什么？', en: 'What does the width of an arrow show in the energy flow diagram?' },
      options: [
        { de: 'Die Energie, die auf diesem Weg fließt.', zh: '沿这条路径流动的能量。', en: 'The energy flowing along that path.' },
        { de: 'Die Temperatur des Geräts.', zh: '设备的温度。', en: 'The temperature of the device.' },
        { de: 'Die Zeit, die der Vorgang dauert.', zh: '过程持续的时间。', en: 'The time the process takes.' }
      ],
      answer: 0,
      explain: { de: 'Die Pfeilbreite entspricht der Energie: Der Eingang ist so breit wie die beiden Ausgänge zusammen.', zh: '箭头宽度对应能量：输入的宽度等于两个输出的宽度之和。', en: 'The arrow width matches the energy: the input is as wide as the two outputs together.' }
    }
  ],
  ledger: [
    { v: 90, calc: () => 0.9 * 100, note: 'electric motor useful J at 100 J' },
    { v: 10, calc: () => 100 - 0.9 * 100, note: 'electric motor heat J at 100 J' },
    { v: 5, calc: () => 0.05 * 100, note: 'filament bulb light J at 100 J' },
    { v: 95, calc: () => 100 - 0.05 * 100, note: 'filament bulb heat J' },
    { v: 30, calc: () => 0.3 * 100, note: 'LED light J at 100 J' },
    { v: 70, calc: () => 100 - 0.3 * 100, note: 'LED heat J at 100 J' },
    { v: 25, calc: () => 0.25 * 100, note: 'car engine useful J at 100 J' },
    { v: 75, calc: () => 100 - 0.25 * 100, note: 'car engine heat J at 100 J' },
    { v: 250, calc: () => 0.25 * 1000, note: 'car engine useful J at 1000 J' },
    { v: 750, calc: () => 1000 - 0.25 * 1000, note: 'car engine heat J at 1000 J' },
    { v: 150, calc: () => 0.3 * 500, note: 'LED light J at 500 J' },
    { v: 350, calc: () => 500 - 0.3 * 500, note: 'LED heat J at 500 J' },
    { v: 0.75, calc: () => 300 / 400, note: 'quiz eta' },
    { v: 75, calc: () => 100 * 300 / 400, note: 'quiz eta %' },
    { v: 100, calc: () => 400 - 300, note: 'quiz heat J' },
    { v: 16.7, calc: () => Math.round(5 / 0.3 * 10) / 10, note: 'LED energy for 5 J light' },
    { v: 0.45, calc: () => 0.9 * 0.5, note: 'chain efficiency' },
    { v: 180, calc: () => 0.9 * 200, note: 'quiz1 useful' },
    { v: 20, calc: () => 200 - 0.9 * 200, note: 'quiz1 heat' },
    { v: 200, calc: () => 60 / 0.3, note: 'quiz2 energy' }
  ]
});
